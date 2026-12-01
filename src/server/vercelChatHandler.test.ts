import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import handler from '../../api/chat';

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: unknown = null;

  const res = {
    get statusCode() {
      return statusCode;
    },
    set statusCode(code: number) {
      statusCode = code;
    },
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      body = payload;
    },
    end(raw?: string) {
      if (raw) {
        try {
          body = JSON.parse(raw);
        } catch {
          body = raw;
        }
      }
    },
    getResult() {
      return { statusCode, headers, body };
    },
  };

  return res;
}

test('Vercel /api/chat handler rejects non-POST with 405', async () => {
  const req = Object.assign(new EventEmitter(), { method: 'GET' });
  const res = createMockRes();
  await handler(req as never, res as never);
  const result = res.getResult();
  assert.equal(result.statusCode, 405);
});

test('Vercel /api/chat handler validates empty message with 400', async () => {
  const req = Object.assign(new EventEmitter(), {
    method: 'POST',
    body: { message: '   ' },
  });
  const res = createMockRes();
  await handler(req as never, res as never);
  const result = res.getResult();
  assert.equal(result.statusCode, 400);
});

test('Vercel /api/chat handler rejects invalid JSON string with 400', async () => {
  const req = Object.assign(new EventEmitter(), {
    method: 'POST',
    body: '{invalid-json',
  });
  const res = createMockRes();
  await handler(req as never, res as never);
  const result = res.getResult();
  assert.equal(result.statusCode, 400);
});

test('Vercel /api/chat handler forwards POST to production n8n webhook and returns reply', async () => {
  const originalFetch = globalThis.fetch;
  let calledUrl = '';
  let calledMethod = '';

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calledUrl = String(input);
    calledMethod = init?.method ?? 'GET';
    return new Response(JSON.stringify([{ output: 'Setel AC ke 25°C untuk hemat 20%!' }]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const req = Object.assign(new EventEmitter(), {
      method: 'POST',
      body: { message: 'Cara hemat AC?', sessionId: 'vercel-prod-1' },
    });
    const res = createMockRes();
    await handler(req as never, res as never);
    const result = res.getResult();

    assert.equal(
      calledUrl,
      'https://otomasi-n8n.skup2t.easypanel.host/webhook/60d58a7c-ba7f-460b-a987-dab8d13b6b16'
    );
    assert.equal(calledMethod, 'POST');
    assert.equal(result.statusCode, 200);
    assert.deepEqual(result.body, {
      reply: 'Setel AC ke 25°C untuk hemat 20%!',
      sessionId: 'vercel-prod-1',
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
