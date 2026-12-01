export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export interface GeminiContentItem {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const MAX_CHAT_MESSAGE_LENGTH = 600;
export const MAX_HISTORY_MESSAGES = 12;

export const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome-alil',
  role: 'assistant',
  text: 'Halo! Saya Asisten Hemat Energy dan Green Tech Alil. Ada yang bisa saya bantu soal cara menurunkan tagihan listrik, simulasi PLTS Atap, atau pilihan perangkat hemat energi?',
};

export const QUICK_CHAT_PROMPTS: string[] = [
  'Bagaimana cara hemat listrik AC di rumah?',
  'Berapa estimasi biaya & ROI solar panel 2.200 VA?',
  'Produk green tech apa yang paling cepat balik modal?',
];

export function createSessionId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `alil-${Date.now().toString(36)}-${rand}`;
}

export function sanitizeSessionId(raw: unknown): string {
  if (typeof raw !== 'string') return createSessionId();
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  return cleaned.length >= 4 ? cleaned : createSessionId();
}

export function validateChatMessage(rawText: string): {
  valid: boolean;
  trimmed: string;
  error?: string;
} {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      valid: false,
      trimmed: '',
      error: 'Ketik pertanyaan terlebih dahulu sebelum mengirim.',
    };
  }
  if (trimmed.length > MAX_CHAT_MESSAGE_LENGTH) {
    return {
      valid: false,
      trimmed,
      error: `Pesan terlalu panjang (maksimal ${MAX_CHAT_MESSAGE_LENGTH} karakter).`,
    };
  }
  return { valid: true, trimmed };
}

export function buildGeminiContents(messages: ChatMessage[]): GeminiContentItem[] {
  const sanitized = messages
    .filter((m) => m.id !== INITIAL_ASSISTANT_MESSAGE.id && m.text.trim().length > 0)
    .slice(-MAX_HISTORY_MESSAGES);

  const firstUserIdx = sanitized.findIndex((m) => m.role === 'user');
  const trimmed = firstUserIdx >= 0 ? sanitized.slice(firstUserIdx) : [];

  return trimmed.map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text.trim() }],
  }));
}

export function buildChatHistory(messages: ChatMessage[]): { role: 'user' | 'assistant'; text: string }[] {
  return messages
    .filter((m) => m.id !== INITIAL_ASSISTANT_MESSAGE.id && m.text.trim().length > 0)
    .slice(-MAX_HISTORY_MESSAGES)
    .map((m) => ({ role: m.role, text: m.text.trim() }));
}

export function buildGeminiContentsFromHistory(
  history: { role: 'user' | 'assistant'; text: string }[],
  currentMessage: string
): GeminiContentItem[] {
  const cleaned = history
    .filter((m) => m.text.trim().length > 0)
    .slice(-MAX_HISTORY_MESSAGES);

  const firstUserIdx = cleaned.findIndex((m) => m.role === 'user');
  const trimmed = firstUserIdx >= 0 ? cleaned.slice(firstUserIdx) : [];

  const contents: GeminiContentItem[] = trimmed.map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text.trim() }],
  }));

  const currentTrimmed = currentMessage.trim();
  const last = contents[contents.length - 1];
  if (
    currentTrimmed.length > 0 &&
    !(last && last.role === 'user' && last.parts[0]?.text === currentTrimmed)
  ) {
    contents.push({ role: 'user', parts: [{ text: currentTrimmed }] });
  }

  return contents;
}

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

export function extractN8nReply(payload: unknown, depth = 0): string | null {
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

    // Check common nested n8n wrappers: json, data, body
    for (const wrapperKey of ['json', 'data', 'body']) {
      if (record[wrapperKey] !== undefined) {
        const nested = extractN8nReply(record[wrapperKey], depth + 1);
        if (nested) return nested;
      }
    }

    // Fallback: first non-empty string field excluding metadata keys
    for (const [key, val] of Object.entries(record)) {
      if (!METADATA_KEYS.has(key) && typeof val === 'string' && val.trim().length > 0) {
        return val.trim();
      }
    }
  }

  return null;
}

export function isSafeWebhookUrl(rawUrl: string): boolean {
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

export function shouldFallbackToGet(status: number, rawBody: string): boolean {
  if (status !== 404 && status !== 405) return false;
  const lower = rawBody.toLowerCase();
  return (
    lower.includes('not registered for post') ||
    lower.includes('did you mean to make a get request')
  );
}

export function buildN8nGetUrl(
  baseUrl: string,
  params: { message: string; sessionId: string }
): string {
  const url = new URL(baseUrl);
  url.searchParams.set('chatInput', params.message);
  url.searchParams.set('message', params.message);
  url.searchParams.set('text', params.message);
  url.searchParams.set('prompt', params.message);
  url.searchParams.set('pesan', params.message);
  url.searchParams.set('sessionId', params.sessionId);
  url.searchParams.set('action', 'sendMessage');
  return url.toString();
}

export function formatN8nUpstreamError(status: number, rawBody: string): string {
  const lower = rawBody.toLowerCase();

  if (lower.includes('unused respond to webhook node')) {
    return 'Koneksi ke webhook n8n berhasil, namun node Webhook di n8n masih perlu diatur: buka node Webhook lalu ubah opsi "Respond" menjadi "Using \'Respond to Webhook\' Node", kemudian simpan workflow.';
  }

  if (lower.includes('error in workflow')) {
    return 'Workflow n8n mengalami error internal (Error in workflow). Buka tab Executions di n8n untuk melihat node yang gagal, dan pastikan HTTP Method node Webhook diatur ke POST jika AI Agent membaca $json.body.';
  }

  if (status === 404) {
    if (lower.includes('execute workflow') || lower.includes('test')) {
      return 'Webhook test n8n belum dalam mode mendengar (404). Klik tombol "Execute workflow" di editor n8n terlebih dahulu, lalu klik Coba Lagi.';
    }
    return 'Webhook n8n belum aktif (404). Pastikan workflow n8n sudah dijalankan/diaktifkan di editor n8n, lalu coba kirim ulang pesan.';
  }

  return `Webhook n8n merespons error (${status}). Silakan periksa eksekusi workflow n8n Anda dan coba lagi.`;
}
