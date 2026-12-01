import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  buildGeminiContentsFromHistory,
  buildN8nGetUrl,
  extractN8nReply,
  formatN8nUpstreamError,
  isSafeWebhookUrl,
  sanitizeSessionId,
  shouldFallbackToGet,
  validateChatMessage,
} from '../utils/chatHelpers';

export const DEFAULT_N8N_WEBHOOK_URL =
  'https://otomasi-n8n.skup2t.easypanel.host/webhook/60d58a7c-ba7f-460b-a987-dab8d13b6b16';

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

export interface IncomingChatBody {
  message?: unknown;
  chatInput?: unknown;
  sessionId?: unknown;
  history?: unknown;
}

export interface ChatServiceResult {
  status: number;
  body: {
    reply?: string;
    sessionId?: string;
    error?: string;
  };
}

function getConfiguredWebhookUrl(): string {
  const candidate = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  if (!isSafeWebhookUrl(candidate)) {
    throw new Error('Konfigurasi URL webhook n8n tidak valid.');
  }
  return candidate;
}

function getGeminiApiKey(): string | null {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return null;
  return key;
}

async function tryN8nWebhook(params: {
  webhookUrl: string;
  message: string;
  sessionId: string;
  history: { role: 'user' | 'assistant'; text: string }[];
}): Promise<{ ok: true; reply: string } | { ok: false; error: string }> {
  try {
    let upstreamRes = await fetch(params.webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain;q=0.9',
      },
      body: JSON.stringify({
        action: 'sendMessage',
        sessionId: params.sessionId,
        chatInput: params.message,
        message: params.message,
        text: params.message,
        prompt: params.message,
        pesan: params.message,
        query: params.message,
        input: params.message,
        history: params.history,
        source: 'Hemat Energy dan Green Tech Alil',
      }),
      signal: AbortSignal.timeout(12000),
    });

    let rawText = await upstreamRes.text();

    if (!upstreamRes.ok && shouldFallbackToGet(upstreamRes.status, rawText)) {
      const getUrl = buildN8nGetUrl(params.webhookUrl, {
        message: params.message,
        sessionId: params.sessionId,
      });
      upstreamRes = await fetch(getUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json, text/plain;q=0.9',
        },
        signal: AbortSignal.timeout(12000),
      });
      rawText = await upstreamRes.text();
    }

    let parsedBody: unknown = rawText;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      parsedBody = rawText;
    }

    if (!upstreamRes.ok) {
      return {
        ok: false,
        error: formatN8nUpstreamError(upstreamRes.status, rawText),
      };
    }

    const reply = extractN8nReply(parsedBody);
    if (!reply) {
      return {
        ok: false,
        error:
          'Webhook n8n berhasil dihubungi namun belum mengembalikan teks jawaban (field output/reply/text kosong).',
      };
    }

    return { ok: true, reply };
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      return {
        ok: false,
        error: 'Webhook n8n membutuhkan waktu terlalu lama untuk merespons. Silakan coba lagi.',
      };
    }
    return {
      ok: false,
      error: 'Gagal terhubung ke webhook n8n. Periksa status server n8n Anda lalu coba lagi.',
    };
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function tryGeminiFallback(params: {
  message: string;
  history: { role: 'user' | 'assistant'; text: string }[];
}): Promise<{ ok: true; reply: string } | { ok: false; reason: string }> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return { ok: false, reason: 'missing_key' };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const contents = buildGeminiContentsFromHistory(params.history, params.message);
  const attempts: { model: string; useLowThinking: boolean }[] = [
    { model: 'gemini-4-hydrogen', useLowThinking: true },
    { model: 'gemini-3.1-flash-lite', useLowThinking: false },
  ];

  let lastReason = 'empty_response';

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
      if (reply && reply.length > 0) {
        return { ok: true, reply };
      }
      lastReason = 'empty_response';
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[chatService] Gemini fallback (${attempt.model}) error:`, msg);
      lastReason = msg.slice(0, 120);
    }

    if (i < attempts.length - 1) {
      await sleep(600);
    }
  }

  return { ok: false, reason: lastReason };
}

export async function handleChatRequest(rawBody: unknown): Promise<ChatServiceResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as IncomingChatBody;
  const rawMessage =
    typeof body.message === 'string'
      ? body.message
      : typeof body.chatInput === 'string'
        ? body.chatInput
        : '';

  const validation = validateChatMessage(rawMessage);
  if (!validation.valid) {
    return {
      status: 400,
      body: {
        error: validation.error ?? 'Pesan tidak boleh kosong.',
      },
    };
  }

  const sessionId = sanitizeSessionId(body.sessionId);
  const history = Array.isArray(body.history)
    ? body.history
        .slice(-12)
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
          text: item.text.trim().slice(0, 600),
        }))
    : [];

  let webhookUrl: string;
  try {
    webhookUrl = getConfiguredWebhookUrl();
  } catch (err: unknown) {
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Konfigurasi webhook tidak valid.',
      },
    };
  }

  const n8nResult = await tryN8nWebhook({
    webhookUrl,
    message: validation.trimmed,
    sessionId,
    history,
  });

  if (n8nResult.ok) {
    return {
      status: 200,
      body: { reply: n8nResult.reply, sessionId },
    };
  }

  const geminiResult = await tryGeminiFallback({
    message: validation.trimmed,
    history,
  });

  if (geminiResult.ok) {
    return {
      status: 200,
      body: { reply: geminiResult.reply, sessionId },
    };
  }

  return {
    status: 502,
    body: {
      error: n8nResult.error,
    },
  };
}
