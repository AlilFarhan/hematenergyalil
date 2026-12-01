import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildChatHistory,
  buildGeminiContents,
  buildGeminiContentsFromHistory,
  buildN8nGetUrl,
  extractN8nReply,
  formatN8nUpstreamError,
  INITIAL_ASSISTANT_MESSAGE,
  isSafeWebhookUrl,
  MAX_CHAT_MESSAGE_LENGTH,
  sanitizeSessionId,
  shouldFallbackToGet,
  validateChatMessage,
  type ChatMessage,
} from './chatHelpers';

test('validateChatMessage rejects empty, whitespace, and overly long inputs', () => {
  assert.equal(validateChatMessage('').valid, false);
  assert.equal(validateChatMessage('   ').valid, false);
  assert.equal(validateChatMessage('a'.repeat(MAX_CHAT_MESSAGE_LENGTH + 1)).valid, false);

  const ok = validateChatMessage('  Berapa watt lampu LED 9W?  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmed, 'Berapa watt lampu LED 9W?');
});

test('buildGeminiContents strips initial greeting and maps user/assistant roles accurately', () => {
  const messages: ChatMessage[] = [
    INITIAL_ASSISTANT_MESSAGE,
    { id: 'u1', role: 'user', text: 'Cara hemat AC?' },
    { id: 'a1', role: 'assistant', text: 'Setel suhu 24-26C.' },
    { id: 'u2', role: 'user', text: 'Kalau lampu LED?' },
  ];

  const contents = buildGeminiContents(messages);
  assert.equal(contents.length, 3);
  assert.equal(contents[0].role, 'user');
  assert.equal(contents[0].parts[0].text, 'Cara hemat AC?');
  assert.equal(contents[1].role, 'model');
  assert.equal(contents[2].role, 'user');
});

test('buildChatHistory excludes initial greeting and preserves user/assistant order', () => {
  const history = buildChatHistory([
    INITIAL_ASSISTANT_MESSAGE,
    { id: '1', role: 'user', text: 'Halo' },
    { id: '2', role: 'assistant', text: 'Halo juga' },
  ]);
  assert.equal(history.length, 2);
  assert.deepEqual(history[0], { role: 'user', text: 'Halo' });
  assert.deepEqual(history[1], { role: 'assistant', text: 'Halo juga' });
});

test('extractN8nReply extracts replies across common n8n response payload shapes', () => {
  assert.equal(extractN8nReply('Halo dari n8n'), 'Halo dari n8n');
  assert.equal(extractN8nReply({ output: 'Setel AC 25C' }), 'Setel AC 25C');
  assert.equal(extractN8nReply({ reply: 'Gunakan LED 9W' }), 'Gunakan LED 9W');
  assert.equal(extractN8nReply([{ output: 'Jawaban array n8n' }]), 'Jawaban array n8n');
  assert.equal(
    extractN8nReply([{ json: { text: 'Jawaban nested json' } }]),
    'Jawaban nested json'
  );
  assert.equal(
    extractN8nReply({ data: { response: 'Jawaban nested data' } }),
    'Jawaban nested data'
  );
  assert.equal(extractN8nReply({ jawaban: 'Gunakan smart plug' }), 'Gunakan smart plug');
  assert.equal(
    extractN8nReply({ sessionId: 'abc', customField: 'Balasan kustom' }),
    'Balasan kustom'
  );
  assert.equal(extractN8nReply({ sessionId: 'abc' }), null);
  assert.equal(extractN8nReply({}), null);
  assert.equal(extractN8nReply(null), null);
});

test('isSafeWebhookUrl allows public HTTPS n8n webhooks and blocks non-HTTPS or private hosts', () => {
  assert.equal(
    isSafeWebhookUrl(
      'https://otomasi-n8n.skup2t.easypanel.host/webhook/60d58a7c-ba7f-460b-a987-dab8d13b6b16'
    ),
    true
  );
  assert.equal(isSafeWebhookUrl('http://otomasi-n8n.skup2t.easypanel.host/webhook/123'), false);
  assert.equal(isSafeWebhookUrl('https://localhost:5678/webhook/123'), false);
  assert.equal(isSafeWebhookUrl('https://127.0.0.1/webhook/123'), false);
  assert.equal(isSafeWebhookUrl('https://169.254.169.254/latest/meta-data'), false);
  assert.equal(isSafeWebhookUrl('https://192.168.1.10/webhook/123'), false);
});

test('sanitizeSessionId strips invalid characters and falls back cleanly', () => {
  assert.equal(sanitizeSessionId('alil-session_01'), 'alil-session_01');
  assert.ok(sanitizeSessionId('!@#').startsWith('alil-'));
});

test('shouldFallbackToGet detects GET-only n8n webhook responses', () => {
  assert.equal(
    shouldFallbackToGet(
      404,
      '{"code":404,"message":"This webhook is not registered for POST requests. Did you mean to make a GET request?"}'
    ),
    true
  );
  assert.equal(shouldFallbackToGet(404, '{"message":"not registered"}'), false);
  assert.equal(shouldFallbackToGet(200, 'ok'), false);
});

test('buildN8nGetUrl safely encodes chatInput, message, and sessionId query params', () => {
  const url = buildN8nGetUrl(
    'https://otomasi-n8n.skup2t.easypanel.host/webhook/60d58a7c-ba7f-460b-a987-dab8d13b6b16',
    { message: 'Hemat listrik & AC?', sessionId: 'alil-123' }
  );
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('chatInput'), 'Hemat listrik & AC?');
  assert.equal(parsed.searchParams.get('message'), 'Hemat listrik & AC?');
  assert.equal(parsed.searchParams.get('text'), 'Hemat listrik & AC?');
  assert.equal(parsed.searchParams.get('prompt'), 'Hemat listrik & AC?');
  assert.equal(parsed.searchParams.get('sessionId'), 'alil-123');
});

test('formatN8nUpstreamError gives clear guidance for Unused Respond to Webhook and webhook-test 404 errors', () => {
  const unusedMsg = formatN8nUpstreamError(
    500,
    '{"code":0,"message":"Unused Respond to Webhook node found in the workflow"}'
  );
  assert.ok(unusedMsg.includes("Using 'Respond to Webhook' Node"));

  const testWaitMsg = formatN8nUpstreamError(
    404,
    '{"code":404,"message":"The requested webhook is not registered.","hint":"Click the \'Execute workflow\' button on the canvas"}'
  );
  assert.ok(testWaitMsg.includes('Execute workflow'));

  const workflowErrMsg = formatN8nUpstreamError(500, '{"message":"Error in workflow"}');
  assert.ok(workflowErrMsg.includes('Executions'));
});

test('buildGeminiContentsFromHistory avoids duplicating latest user message and starts with user role', () => {
  const contents = buildGeminiContentsFromHistory(
    [
      { role: 'assistant', text: 'Halo' },
      { role: 'user', text: 'Cara hemat AC?' },
      { role: 'assistant', text: 'Setel 25C.' },
      { role: 'user', text: 'Lampu LED?' },
    ],
    'Lampu LED?'
  );
  assert.equal(contents.length, 3);
  assert.equal(contents[0].role, 'user');
  assert.equal(contents[1].role, 'model');
  assert.equal(contents[2].parts[0].text, 'Lampu LED?');

  const appended = buildGeminiContentsFromHistory([], 'Berapa watt LED 9W?');
  assert.equal(appended.length, 1);
  assert.equal(appended[0].role, 'user');
  assert.equal(appended[0].parts[0].text, 'Berapa watt LED 9W?');
});
