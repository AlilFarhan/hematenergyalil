import { handleChatRequest } from '../src/server/chatService';

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Metode tidak diizinkan. Gunakan POST.' });
  }

  let parsedBody: unknown = req.body;
  if (typeof req.body === 'string') {
    if (req.body.length > 65536) {
      return res.status(413).json({ error: 'Ukuran pesan terlalu besar.' });
    }
    try {
      parsedBody = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ error: 'Format JSON tidak valid.' });
    }
  }

  const result = await handleChatRequest(parsedBody);
  return res.status(result.status).json(result.body);
}
