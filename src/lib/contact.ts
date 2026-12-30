import { z } from 'astro/zod';
import { fields, problemIn, type Field } from './contact-fields.ts';

export type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  user: string;
  pass: string;
  to: string;
};

export type Mail = {
  from: string;
  to: string;
  replyTo: { name: string; address: string };
  subject: string;
  text: string;
};

type Env = Record<string, string | undefined>;

type Dependencies = {
  env: () => Env;
  send: (config: SmtpConfig, mail: Mail) => Promise<unknown>;
  now?: () => number;
  log?: (line: string) => void;
};

const maxBodyBytes = 40_000;
const windowMs = 10 * 60_000;
const sendsPerWindow = 5;

const accepted = (field: Field) => (value: unknown) => !problemIn(field, value);
const schema = z.object({
  name: z.string().trim().refine(accepted('name')),
  email: z.string().trim().refine(accepted('email')),
  message: z.string().trim().refine(accepted('message')),
  privacy: z.literal(true),
});

export function readSmtpConfig(env: Env): SmtpConfig | undefined {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass, MAIL_TO: to } = env;
  const port = Number(env.SMTP_PORT);
  if (!host || !user || !pass || !to || !Number.isInteger(port) || port < 1 || port > 65535) return;
  const secure = port === 465;
  const loopback = ['localhost', '127.0.0.1', '::1'].includes(host);
  return { host, port, secure, requireTLS: !secure && !loopback, user, pass, to };
}

function createRateLimiter(now: () => number) {
  const sends = new Map<string, number[]>();
  return (ip: string): number => {
    const time = now();
    for (const [key, times] of sends) {
      if (times[times.length - 1] <= time - windowMs) sends.delete(key);
    }
    const recent = (sends.get(ip) ?? []).filter((at) => at > time - windowMs);
    if (recent.length >= sendsPerWindow) return Math.ceil((recent[0] + windowMs - time) / 1000);
    sends.set(ip, [...recent, time]);
    return 0;
  };
}

async function readText(request: Request): Promise<string | undefined> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > maxBodyBytes) return;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

const reply = (status: number, body: object = {}, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });

export function createContactHandler({ env, send, now = Date.now, log = console.error }: Dependencies) {
  const limit = createRateLimiter(now);

  return async (request: Request, ip: string): Promise<Response> => {
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return reply(415);
    }

    const raw = await readText(request);
    if (raw === undefined) return reply(413);

    const body = parseJson(raw);
    if (typeof body !== 'object' || body === null || Array.isArray(body)) return reply(400, { fields });
    if ('website' in body && body.website) return reply(200);

    const result = schema.safeParse(body);
    if (!result.success) {
      return reply(400, { fields: [...new Set(result.error.issues.map((issue) => issue.path[0]))] });
    }

    const config = readSmtpConfig(env());
    if (!config) {
      log('contact: SMTP variables are missing or invalid');
      return reply(502);
    }

    const retryAfter = limit(ip);
    if (retryAfter) return reply(429, {}, { 'retry-after': String(retryAfter) });

    const { name, email, message } = result.data;
    try {
      await send(config, {
        from: config.user.includes('@') ? config.user : config.to,
        to: config.to,
        replyTo: { name, address: email },
        subject: `Messaggio dal sito: ${name}`,
        text: `Nome: ${name}\nEmail: ${email}\n\n${message}\n`,
      });
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? String(error.code) : 'unknown';
      log(`contact: delivery failed (${code})`);
      return reply(502);
    }
    return reply(200);
  };
}
