import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildN8nGetUrl,
  extractN8nReply,
  formatN8nUpstreamError,
  isSafeWebhookUrl,
  sanitizeSessionId,
  shouldFallbackToGet,
  validateChatMessage,
} from './src/utils/chatHelpers';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DEFAULT_N8N_WEBHOOK_URL =
  'https://otomasi-n8n.skup2t.easypanel.host/webhook/60d58a7c-ba7f-460b-a987-dab8d13b6b16';

interface IncomingChatBody {
  message?: unknown;
  chatInput?: unknown;
  sessionId?: unknown;
  history?: unknown;
}

function getConfiguredWebhookUrl(): string {
  const candidate = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  if (!isSafeWebhookUrl(candidate)) {
    throw new Error('Konfigurasi URL webhook n8n tidak valid.');
  }
  return candidate;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const body = (req.body ?? {}) as IncomingChatBody;
      const rawMessage =
        typeof body.message === 'string'
          ? body.message
          : typeof body.chatInput === 'string'
            ? body.chatInput
            : '';

      const validation = validateChatMessage(rawMessage);
      if (!validation.valid) {
        return res.status(400).json({
          error: validation.error ?? 'Pesan tidak boleh kosong.',
        });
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

      const webhookUrl = getConfiguredWebhookUrl();

      // Try POST first (standard n8n Chat/Webhook); automatically fall back to GET if webhook is registered for GET
      let upstreamRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9',
        },
        body: JSON.stringify({
          action: 'sendMessage',
          sessionId,
          chatInput: validation.trimmed,
          message: validation.trimmed,
          text: validation.trimmed,
          prompt: validation.trimmed,
          history,
          source: 'Hemat Energy dan Green Tech Alil',
        }),
        signal: AbortSignal.timeout(25000),
      });

      let rawText = await upstreamRes.text();

      if (!upstreamRes.ok && shouldFallbackToGet(upstreamRes.status, rawText)) {
        const getUrl = buildN8nGetUrl(webhookUrl, {
          message: validation.trimmed,
          sessionId,
        });
        upstreamRes = await fetch(getUrl, {
          method: 'GET',
          headers: {
            Accept: 'application/json, text/plain;q=0.9',
          },
          signal: AbortSignal.timeout(25000),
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
        return res.status(502).json({
          error: formatN8nUpstreamError(upstreamRes.status, rawText),
        });
      }

      const reply = extractN8nReply(parsedBody);
      if (!reply) {
        return res.status(502).json({
          error:
            'Webhook n8n berhasil dihubungi namun belum mengembalikan teks jawaban (field output/reply/text kosong).',
        });
      }

      return res.json({ reply, sessionId });
    } catch (error: unknown) {
      if (error instanceof Error && error.name === 'TimeoutError') {
        return res.status(504).json({
          error: 'Webhook n8n membutuhkan waktu terlalu lama untuk merespons. Silakan coba lagi.',
        });
      }
      return res.status(502).json({
        error: 'Gagal terhubung ke webhook n8n. Periksa status server n8n Anda lalu coba lagi.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build belum tersedia.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Gagal menjalankan server:', err);
  process.exit(1);
});
