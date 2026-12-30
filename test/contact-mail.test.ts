import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, type AddressInfo } from 'node:net';
import { createContactHandler } from '../src/lib/contact.ts';
import { sendMail } from '../src/lib/contact-mail.ts';

async function fakeSmtp() {
  const received: string[] = [];
  const server = createServer((socket) => {
    let buffer = '';
    let data = false;
    socket.write('220 fake\r\n');
    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      let end;
      while ((end = buffer.indexOf(data ? '\r\n.\r\n' : '\r\n')) !== -1) {
        const part = buffer.slice(0, end);
        buffer = buffer.slice(end + (data ? 5 : 2));
        if (data) {
          received.push(part);
          data = false;
          socket.write('250 queued\r\n');
          continue;
        }
        received.push(part);
        if (/^EHLO/i.test(part)) socket.write('250-fake\r\n250 AUTH PLAIN\r\n');
        else if (/^AUTH/i.test(part)) socket.write('235 ok\r\n');
        else if (/^DATA/i.test(part)) {
          data = true;
          socket.write('354 go\r\n');
        } else if (/^QUIT/i.test(part)) socket.end('221 bye\r\n');
        else socket.write('250 ok\r\n');
      }
    });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { port: (server.address() as AddressInfo).port, received, close: () => server.close() };
}

test('a message reaches an SMTP server as plain text', async () => {
  const smtp = await fakeSmtp();
  const handle = createContactHandler({
    env: () => ({
      SMTP_HOST: '127.0.0.1',
      SMTP_PORT: String(smtp.port),
      SMTP_USER: 'sender@example.test',
      SMTP_PASS: 'not-a-real-password',
      MAIL_TO: 'owner@example.test',
    }),
    send: sendMail,
  });
  const response = await handle(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'Mario "Bcc: x@example.test" <y@example.test>',
        email: 'mario@example.test',
        message: '<b>Ciao</b> a tutti\n.\nfine',
        privacy: true,
      }),
    }),
    '203.0.113.9',
  );
  smtp.close();
  assert.equal(response.status, 200);
  assert.deepEqual(
    smtp.received.filter((line) => line.startsWith('RCPT')),
    ['RCPT TO:<owner@example.test>'],
  );
  const mail = smtp.received.find((part) => part.includes('Subject:'))!.replace(/\r\n[ \t]+/g, ' ');
  assert.match(mail, /^Content-Type: text\/plain/m);
  assert.match(mail, /^Reply-To: .*<mario@example\.test>/m);
  assert.doesNotMatch(mail, /^Bcc:/m);
  assert.match(mail, /<b>Ciao<\/b> a tutti/);
});
