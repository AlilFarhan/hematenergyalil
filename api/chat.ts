import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { IncomingMessage, ServerResponse } from 'node:http';

const DEFAULT_N8N_WEBHOOK_URL =
  'https://otomasi-n8n.skup2t.easypanel.host/webhook/60d58a7c-ba7f-460b-a987-dab8d13b6b16';

const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_MESSAGES = 12;
const MAX_BODY_BYTES = 65536;

const REPLY_KEYS = [
  'output',
  'reply',
  'response',
  'text',
  'message',
  'answer',
  'result',
  'content',
  'jawaban',
  'balasan',
  'hasil',
] as const;

const METADATA_KEYS = new Set(['sessionId', 'action', 'status', 'code', 'id', 'role', 'source']);

const SYSTEM_INSTRUCTION = `Kamu adalah Asisten Energi resmi dari kampanye "Hemat Energy dan Green Tech Alil" di Indonesia.
Tugasmu adalah membantu pengunjung website dengan jawaban praktis, ramah, dan ringkas dalam Bahasa Indonesia (maksimal 3-4 paragraf pendek atau poin singkat yang mudah dibaca).

Pengetahuan utama yang bisa kamu rujuk:
1. Tips hemat listrik rumah tangga:
   - Formula suhu AC 24–26°C (hemat 15–20% tagihan listrik AC).
   - Cabut phantom load / vampire power perangkat standby (hemat 5–10%).
   - Optimasi pencahayaan alami & ventilasi silang (hemat 10–15%).
   - Gunakan kulkas & mesin cuci sesuai kapasitas dan mode eco (hemat 12–18%).
   - Beralih dari lampu pijar/CFL ke lampu LED daya rendah (hemat hingga 85% listrik pencahayaan).
   - Otomatisasi jadwal perangkat listrik menggunakan Smart Plug (hemat 10–15%).
2. Energi terbarukan:
   - Tenaga Surya (PLTS Atap / Solar Panel): cocok untuk rumah di Indonesia (iradiasi 4,5–5,5 kWh/m²/hari), ROI umumnya 4–6 tahun, bebas emisi operasional.
   - Tenaga Angin (Mikro Turbin Angin): ideal di pesisir atau dataran tinggi dengan kecepatan angin stabil > 4 m/s, dapat dikombinasikan hybrid dengan panel surya.
3. Katalog Produk Green Tech Alil:
   - Smart LED Bulb 9W (Wi-Fi + App Control, Efisiensi A+++, hemat 85%).
   - Smart Wi-Fi Power Plug dengan Energy Monitor (pantau konsumsi watt real-time & matikan arus jarak jauh).
   - Mini Solar Panel Kit 100Wp + Inverter (listrik cadangan ramah lingkungan untuk perangkat harian).
   - Smart Thermostat / IR Remote AC Controller (otomatisasi suhu AC 25°C saat ruangan kosong).

Jika pengguna menanyakan estimasi penghematan, berikan perhitungan ringkas dan sarankan mencoba Kalkulator Hemat Listrik yang tersedia di halaman website ini.`;

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status?: (code: number) => VercelResponse;
  json?: (data: unknown) => void;
}

function sendJson(res: VercelResponse, statusCode: number, payload: Record<string, unknown>) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode);
    res.json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeSessionId(raw: unknown): string {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
    if (cleaned.length >= 4) return cleaned;
  }
  return `alil-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function extractN8nReply(payload: unknown, depth = 0): string | null {
  if (depth > 4 || payload == null) return null;
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = extractN8nReply(item, depth + 1);
      if (found) return found;
    }
    return null;
  }
  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    for (const key of REPLY_KEYS) {
      const val = record[key];
      if (typeof val === 'string' && val.trim().length > 0) {
        return val.trim();
      }
    }
    for (const wrapperKey of ['json', 'data', 'body']) {
      if (record[wrapperKey] !== undefined) {
        const nested = extractN8nReply(record[wrapperKey], depth + 1);
        if (nested) return nested;
      }
    }
    for (const [key, val] of Object.entries(record)) {
      if (!METADATA_KEYS.has(key) && typeof val === 'string' && val.trim().length > 0) {
        return val.trim();
      }
    }
  }
  return null;
}

function shouldFallbackToGet(status: number, rawBody: string): boolean {
  if (status !== 404 && status !== 405) return false;
  const lower = rawBody.toLowerCase();
  return (
    lower.includes('not registered for post') ||
    lower.includes('did you mean to make a get request')
  );
}

function formatN8nError(status: number, rawBody: string): string {
  const lower = rawBody.toLowerCase();
  if (lower.includes('unused respond to webhook node')) {
    return 'Koneksi ke webhook n8n berhasil, namun node Webhook di n8n masih perlu diatur: ubah opsi "Respond" menjadi "Using \'Respond to Webhook\' Node", lalu simpan workflow.';
  }
  if (lower.includes('error in workflow')) {
    return 'Workflow n8n mengalami error internal (Error in workflow). Periksa tab Executions di n8n untuk melihat node yang gagal.';
  }
  if (status === 404) {
    return 'Webhook n8n belum aktif (404). Pastikan workflow n8n sudah dalam status Active / Published di editor n8n.';
  }
  return `Webhook n8n merespons error (${status}). Silakan periksa eksekusi workflow n8n Anda dan coba lagi.`;
}

async function readRequestBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (req.body.length > MAX_BODY_BYTES) {
        throw new Error('PAYLOAD_TOO_LARGE');
      }
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    return req.body;
  }

  return await new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;

    req.on('data', (chunk: Buffer | string) => {
      const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
      size += buf.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function tryGeminiFallback(
  history: { role: 'user' | 'assistant'; text: string }[],
  message: string
): Promise<string | null> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const cleaned = history.filter((m) => m.text.trim().length > 0).slice(-MAX_HISTORY_MESSAGES);
  const firstUserIdx = cleaned.findIndex((m) => m.role === 'user');
  const trimmed = firstUserIdx >= 0 ? cleaned.slice(firstUserIdx) : [];

  const contents = trimmed.map((msg) => ({
    role: msg.role === 'user' ? ('user' as const) : ('model' as const),
    parts: [{ text: msg.text.trim() }],
  }));

  const last = contents[contents.length - 1];
  if (!(last && last.role === 'user' && last.parts[0]?.text === message)) {
    contents.push({ role: 'user', parts: [{ text: message }] });
  }

  const attempts: { model: string; useLowThinking: boolean }[] = [
    { model: 'gemini-4-hydrogen', useLowThinking: true },
    { model: 'gemini-3.1-flash-lite', useLowThinking: false },
  ];

  for (let i = 0; i < attempts.length; i += 1) {
    const attempt = attempts[i];
    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents,
        config: attempt.useLowThinking
          ? {
              systemInstruction: SYSTEM_INSTRUCTION,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            }
          : {
              systemInstruction: SYSTEM_INSTRUCTION,
            },
      });
      const reply = response.text?.trim();
      if (reply) return reply;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[api/chat] Gemini fallback (${attempt.model}) error:`, msg);
    }
    if (i < attempts.length - 1) {
      await sleep(500);
    }
  }

  return null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    sendJson(res, 405, { error: 'Metode tidak diizinkan. Gunakan POST.' });
    return;
  }

  let parsedBody: Record<string, unknown>;
  try {
    const raw = await readRequestBody(req);
    parsedBody = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { error: 'Ukuran pesan terlalu besar.' });
      return;
    }
    sendJson(res, 400, { error: 'Format JSON tidak valid.' });
    return;
  }

  const rawMessage =
    typeof parsedBody.message === 'string'
      ? parsedBody.message
      : typeof parsedBody.chatInput === 'string'
        ? parsedBody.chatInput
        : '';

  const trimmedMessage = rawMessage.trim();
  if (!trimmedMessage) {
    sendJson(res, 400, { error: 'Ketik pertanyaan terlebih dahulu sebelum mengirim.' });
    return;
  }
  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    sendJson(res, 400, {
      error: `Pesan terlalu panjang (maksimal ${MAX_MESSAGE_LENGTH} karakter).`,
    });
    return;
  }

  const sessionId = sanitizeSessionId(parsedBody.sessionId);
  const history = Array.isArray(parsedBody.history)
    ? parsedBody.history
        .slice(-MAX_HISTORY_MESSAGES)
        .filter(
          (item): item is { role: 'user' | 'assistant'; text: string } =>
            typeof item === 'object' &&
            item !== null &&
            ((item as { role?: unknown }).role === 'user' ||
              (item as { role?: unknown }).role === 'assistant') &&
            typeof (item as { text?: unknown }).text === 'string'
        )
        .map((item) => ({
          role: item.role,
          text: item.text.trim().slice(0, MAX_MESSAGE_LENGTH),
        }))
    : [];

  const webhookUrl = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  if (!isSafeWebhookUrl(webhookUrl)) {
    sendJson(res, 500, { error: 'Konfigurasi URL webhook n8n tidak valid.' });
    return;
  }

  let n8nError = 'Gagal terhubung ke webhook n8n. Periksa status server n8n Anda lalu coba lagi.';

  try {
    let upstreamRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain;q=0.9',
      },
      body: JSON.stringify({
        action: 'sendMessage',
        sessionId,
        chatInput: trimmedMessage,
        message: trimmedMessage,
        text: trimmedMessage,
        prompt: trimmedMessage,
        pesan: trimmedMessage,
        query: trimmedMessage,
        input: trimmedMessage,
        history,
        source: 'Hemat Energy dan Green Tech Alil',
      }),
      signal: AbortSignal.timeout(12000),
    });

    let rawText = await upstreamRes.text();

    if (!upstreamRes.ok && shouldFallbackToGet(upstreamRes.status, rawText)) {
      const getUrl = new URL(webhookUrl);
      getUrl.searchParams.set('chatInput', trimmedMessage);
      getUrl.searchParams.set('message', trimmedMessage);
      getUrl.searchParams.set('text', trimmedMessage);
      getUrl.searchParams.set('prompt', trimmedMessage);
      getUrl.searchParams.set('pesan', trimmedMessage);
      getUrl.searchParams.set('sessionId', sessionId);
      getUrl.searchParams.set('action', 'sendMessage');

      upstreamRes = await fetch(getUrl.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json, text/plain;q=0.9' },
        signal: AbortSignal.timeout(12000),
      });
      rawText = await upstreamRes.text();
    }

    if (upstreamRes.ok) {
      let data: unknown = rawText;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = rawText;
      }
      const reply = extractN8nReply(data);
      if (reply) {
        sendJson(res, 200, { reply, sessionId });
        return;
      }
      n8nError =
        'Webhook n8n berhasil dihubungi namun belum mengembalikan teks jawaban (field output/reply/text kosong).';
    } else {
      n8nError = formatN8nError(upstreamRes.status, rawText);
    }
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'TimeoutError') {
      n8nError = 'Webhook n8n membutuhkan waktu terlalu lama untuk merespons. Silakan coba lagi.';
    }
  }

  const fallbackReply = await tryGeminiFallback(history, trimmedMessage);
  if (fallbackReply) {
    sendJson(res, 200, { reply: fallbackReply, sessionId });
    return;
  }

  sendJson(res, 502, { error: n8nError });
}
