import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler, readSmtpConfig, type Mail } from '../src/lib/contact.ts';

const env = {
  SMTP_HOST: 'smtp.example.test',
  SMTP_PORT: '465',
  SMTP_USER: 'sender@example.test',
  SMTP_PASS: 'not-a-real-password',
  MAIL_TO: 'owner@example.test',
};
const valid = { name: 'Mario Rossi', email: 'mario@example.test', message: 'Ciao, vorrei un sito.', privacy: true, website: '' };

function setup(options: { env?: Record<string, string | undefined>; fail?: boolean } = {}) {
  const sent: Mail[] = [];
  const logs: string[] = [];
  let time = 0;
  const handle = createContactHandler({
    env: () => options.env ?? env,
    now: () => time,
    log: (line) => logs.push(line),
    send: async (_config, mail) => {
      if (options.fail) throw Object.assign(new Error(`rejected ${mail.text}`), { code: 'EAUTH' });
      sent.push(mail);
    },
  });
  const post = (body: unknown, ip = '203.0.113.1', type = 'application/json') =>
    handle(
      new Request('http://localhost/api/contact', {
        method: 'POST',
        headers: { 'content-type': type },
        body: typeof body === 'string' ? body : JSON.stringify(body),
      }),
      ip,
    );
  return { post, sent, logs, wait: (ms: number) => (time += ms) };
}

test('valid data is sent once, with the visitor in Reply-To', async () => {
  const { post, sent } = setup();
  assert.equal((await post(valid)).status, 200);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].replyTo, { name: 'Mario Rossi', address: 'mario@example.test' });
  assert.equal(sent[0].to, 'owner@example.test');
  assert.equal(sent[0].from, 'sender@example.test');
  assert.match(sent[0].subject, /Mario Rossi/);
  assert.match(sent[0].text, /Ciao, vorrei un sito\./);
  assert.equal('html' in sent[0], false);
});

test('the sender falls back to MAIL_TO when the SMTP user is not an address', async () => {
  const { post, sent } = setup({ env: { ...env, SMTP_USER: 'apikey' } });
  await post(valid);
  assert.equal(sent[0].from, 'owner@example.test');
});

test('values are trimmed and the limits are inclusive', async () => {
  const { post, sent } = setup();
  const limit = { ...valid, name: ` ${'a'.repeat(100)} `, message: 'b'.repeat(5000) };
  assert.equal((await post(limit)).status, 200);
  assert.equal((await post({ ...valid, name: 'a', message: 'b'.repeat(10) })).status, 200);
  assert.equal(sent[0].replyTo.name.length, 100);
});

test('invalid fields answer 400, name them and send nothing', async () => {
  const cases: [object, string][] = [
    [{ name: '' }, 'name'],
    [{ name: '   ' }, 'name'],
    [{ name: 'a'.repeat(101) }, 'name'],
    [{ name: 'Mario\r\nBcc: x@example.test' }, 'name'],
    [{ name: 'Mario\u2028Rossi' }, 'name'],
    [{ name: 7 }, 'name'],
    [{ email: 'mario' }, 'email'],
    [{ email: 'mario@example.test\r\nBcc: x@example.test' }, 'email'],
    [{ email: 'a@example.test,b@example.test' }, 'email'],
    [{ email: `${'a'.repeat(243)}@example.test` }, 'email'],
    [{ message: 'short' }, 'message'],
    [{ message: ' '.repeat(20) }, 'message'],
    [{ message: 'b'.repeat(5001) }, 'message'],
    [{ privacy: false }, 'privacy'],
    [{ privacy: 'true' }, 'privacy'],
  ];
  const { post, sent } = setup();
  for (const [change, field] of cases) {
    const response = await post({ ...valid, ...change });
    assert.equal(response.status, 400, JSON.stringify(change));
    assert.deepEqual((await response.json()).fields, [field], JSON.stringify(change));
  }
  assert.equal(sent.length, 0);
});

test('a body that is not a JSON object answers 400', async () => {
  const { post, sent } = setup();
  for (const body of ['{', '', 'null', '[]', '"text"']) assert.equal((await post(body)).status, 400, body);
  assert.equal(sent.length, 0);
});

test('other content types are refused', async () => {
  const { post, sent } = setup();
  assert.equal((await post(JSON.stringify(valid), undefined, 'text/plain')).status, 415);
  assert.equal(sent.length, 0);
});

test('an oversized body answers 413', async () => {
  const { post, sent } = setup();
  assert.equal((await post({ ...valid, extra: 'x'.repeat(70_000) })).status, 413);
  assert.equal(sent.length, 0);
});

test('a filled honeypot answers 200 and sends nothing', async () => {
  const { post, sent } = setup();
  assert.equal((await post({ ...valid, website: 'https://spam.test' })).status, 200);
  assert.equal((await post({ website: 'x' })).status, 200);
  assert.equal(sent.length, 0);
});

test('the sixth send in ten minutes answers 429, then 200 after the window', async () => {
  const { post, sent, wait } = setup();
  for (let i = 0; i < 5; i++) assert.equal((await post(valid)).status, 200);
  const blocked = await post(valid);
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get('retry-after'), '600');
  assert.equal((await post(valid, '203.0.113.2')).status, 200);
  wait(10 * 60_000);
  assert.equal((await post(valid)).status, 200);
  assert.equal(sent.length, 7);
});

test('parallel requests cannot pass the limit', async () => {
  const { post } = setup();
  const statuses = await Promise.all(Array.from({ length: 8 }, async () => (await post(valid)).status));
  assert.equal(statuses.filter((status) => status === 200).length, 5);
});

test('invalid requests do not use up the limit', async () => {
  const { post } = setup();
  for (let i = 0; i < 10; i++) await post({ ...valid, message: '' });
  assert.equal((await post(valid)).status, 200);
});

test('a failing send answers 502 and logs only the error code', async () => {
  const { post, logs } = setup({ fail: true });
  assert.equal((await post(valid)).status, 502);
  assert.deepEqual(logs, ['contact: delivery failed (EAUTH)']);
});

test('missing or wrong variables answer 502 and send nothing', async () => {
  for (const change of [{ SMTP_HOST: undefined }, { SMTP_PASS: '' }, { MAIL_TO: undefined }, { SMTP_PORT: 'abc' }]) {
    const { post, sent, logs } = setup({ env: { ...env, ...change } });
    assert.equal((await post(valid)).status, 502);
    assert.equal(sent.length, 0);
    assert.deepEqual(logs, ['contact: SMTP variables are missing or invalid']);
  }
});

test('port 465 uses implicit TLS, other ports require STARTTLS except on loopback', () => {
  assert.equal(readSmtpConfig(env)?.secure, true);
  assert.equal(readSmtpConfig({ ...env, SMTP_PORT: '587' })?.secure, false);
  assert.equal(readSmtpConfig({ ...env, SMTP_PORT: '587' })?.requireTLS, true);
  assert.equal(readSmtpConfig({ ...env, SMTP_HOST: '127.0.0.1', SMTP_PORT: '2525' })?.requireTLS, false);
});
