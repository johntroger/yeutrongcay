import test from 'node:test';
import assert from 'node:assert/strict';
import { NOTE_LIMIT, REPORT_SCHEMA, buildReportRequest, parseReport } from '../src/engines/report/deepReport.ts';
import { GEMINI_MODELS, OPENAI_MODELS, aiErrorText, callUserAI, currentModel, errorKindOf, keyOwner, readGemini, readOpenAI } from '../src/services/aiProviders.ts';

const REPORT = {
  title: 'T',
  summary: 'S',
  findings: [{ point: 'p', evidence: 'e' }],
  scenarios: [{ name: 'n', assumption: 'a', result: 'r', response: 'x' }],
  risks: [{ risk: 'r', sign: 's', action: 'a' }],
  actions: [{ when: 'w', what: 'x', why: 'y' }],
  missing: ['m'],
};
const answer = (body, status = 200) => async () => new Response(JSON.stringify(body), { status });

async function withFetch(fake, run) {
  const real = globalThis.fetch;
  globalThis.fetch = fake;
  try {
    return await run();
  } finally {
    globalThis.fetch = real;
  }
}

test('report schema meets OpenAI strict mode: every object is closed and every field required', () => {
  const walk = (s) => {
    if (s.type === 'object') {
      assert.equal(s.additionalProperties, false);
      assert.deepEqual([...s.required].sort(), Object.keys(s.properties).sort());
      Object.values(s.properties).forEach(walk);
    }
    if (s.type === 'array') walk(s.items);
  };
  walk(REPORT_SCHEMA);
});

test('prompt carries the figures and note, skips empty groups and caps the note', () => {
  const { system, prompt } = buildReportRequest({ topic: 'Topic', today: '2026-12-23', lang: 'zh', note: 'x'.repeat(NOTE_LIMIT + 50), facts: [{ title: 'A', lines: ['price: 5'] }, { title: 'Empty', lines: [] }] });
  assert.match(system, /Simplified Chinese/);
  assert.match(prompt, /## A\n- price: 5/);
  assert.doesNotMatch(prompt, /Empty/);
  assert.equal(prompt.match(/x{100,}/)[0].length, NOTE_LIMIT);
});

test('parseReport accepts good answers, rejects junk and drops items naming banned chemicals', () => {
  assert.deepEqual(parseReport(JSON.stringify(REPORT)), { report: REPORT, filtered: false });
  assert.ok(parseReport('```json\n' + JSON.stringify(REPORT) + '\n```'));
  for (const bad of ['', 'null', '[]', '{"title":1}', 'sorry', JSON.stringify({ ...REPORT, findings: [null] })]) assert.equal(parseReport(bad), null, bad);
  const dirty = parseReport(JSON.stringify({ ...REPORT, actions: [...REPORT.actions, { when: 'now', what: 'Spray Glyphosate', why: '' }] }));
  assert.equal(dirty.filtered, true);
  assert.equal(dirty.report.actions.length, 1);
});

test('retired models move to a current one and never leave the chosen provider', () => {
  assert.equal(currentModel('gemini', 'gemini-2.5-flash'), 'gemini-3.5-flash-lite');
  assert.equal(currentModel('gemini', 'gemini-4-neon'), 'gemini-4-neon');
  assert.equal(currentModel('openai', 'gpt-4o'), OPENAI_MODELS[0].id);
  assert.equal(currentModel('openai', 'gemini-helium'), OPENAI_MODELS[0].id);
  assert.equal(currentModel('gemini', null), GEMINI_MODELS[0].id);
  assert.equal(keyOwner(' sk-test'), 'openai');
  assert.equal(keyOwner('AIzaTest'), 'gemini');
});

test('each key goes only to its own provider, in a header and never in the address', async () => {
  const sent = [];
  const spy = (body) => async (url, init) => (sent.push({ url, init, body: JSON.parse(init.body) }), new Response(JSON.stringify(body)));
  const req = { system: 'sys', prompt: 'hi', schema: REPORT_SCHEMA, effort: 'medium' };
  const g = await withFetch(spy({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: 'thinking', thought: true }, { text: 'a' }, { text: 'b' }] } }] }), () => callUserAI({ provider: 'gemini', apiKey: 'test-g' }, req));
  const o = await withFetch(spy({ choices: [{ finish_reason: 'stop', message: { content: 'ok' } }] }), () => callUserAI({ provider: 'openai', apiKey: 'test-o' }, req));
  assert.deepEqual([g, o], [{ ok: true, text: 'ab' }, { ok: true, text: 'ok' }]);
  assert.match(sent[0].url, /^https:\/\/generativelanguage\.googleapis\.com\//);
  assert.equal(sent[0].init.headers['x-goog-api-key'], 'test-g');
  assert.deepEqual(sent[0].body.generationConfig.responseJsonSchema, REPORT_SCHEMA);
  assert.match(sent[1].url, /^https:\/\/api\.openai\.com\//);
  assert.equal(sent[1].init.headers.Authorization, 'Bearer test-o');
  assert.equal(sent[1].body.response_format.json_schema.strict, true);
  for (const s of sent) assert.doesNotMatch(s.url + JSON.stringify(s.body), /test-[go]"?/);
});

test('failures are sorted into kinds the page can explain', async () => {
  assert.equal(errorKindOf(400, 'API key not valid. Please pass a valid API key.'), 'key');
  assert.equal(errorKindOf(401, ''), 'key');
  assert.equal(errorKindOf(429, ''), 'quota');
  assert.equal(errorKindOf(404, ''), 'model');
  assert.equal(errorKindOf(503, ''), 'busy');
  assert.equal(readGemini({ promptFeedback: { blockReason: 'SAFETY' } }).error.kind, 'refused');
  assert.equal(readGemini({ candidates: [{ finishReason: 'MAX_TOKENS', content: { parts: [{ text: '{' }] } }] }).error.kind, 'cut');
  assert.equal(readOpenAI({ choices: [{ finish_reason: 'length', message: { content: '{' } }] }).error.kind, 'cut');
  assert.equal(readOpenAI({ choices: [{ finish_reason: 'stop', message: { refusal: 'no' } }] }).error.kind, 'refused');
  const cfg = { provider: 'openai', apiKey: 'test' };
  const res = await withFetch(answer({ error: { message: 'Rate limit' } }, 429), () => callUserAI(cfg, { prompt: 'x', effort: 'low' }));
  assert.deepEqual(res, { ok: false, error: { kind: 'quota', detail: 'Rate limit' } });
  const hang = (_u, { signal }) => new Promise((_, no) => (signal.aborted ? no(new Error('x')) : signal.addEventListener('abort', () => no(new Error('x')))));
  assert.equal((await withFetch(hang, () => callUserAI(cfg, { prompt: 'x', effort: 'low', timeoutMs: 10 }))).error.kind, 'timeout');
  assert.equal((await withFetch(hang, () => callUserAI(cfg, { prompt: 'x', effort: 'low', signal: AbortSignal.abort() }))).error.kind, 'cancelled');
  assert.equal((await withFetch(async () => { throw new TypeError('net'); }, () => callUserAI(cfg, { prompt: 'x', effort: 'low' }))).error.kind, 'network');
  for (const kind of ['key', 'quota', 'model', 'busy', 'network', 'refused', 'cut', 'timeout', 'unknown']) assert.ok(aiErrorText({ kind }).length > 10);
});

test('model labels are in the right language', () => {
  for (const { label } of [...GEMINI_MODELS, ...OPENAI_MODELS]) {
    assert.doesNotMatch(label.en, /[^\x00-\x7F]/);
    assert.match(label.zh, /[\u4e00-\u9fff]/);
  }
});
