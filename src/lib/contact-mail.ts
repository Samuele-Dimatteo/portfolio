import { createTransport } from 'nodemailer';
import type { Mail, SmtpConfig } from './contact.ts';

export const sendMail = ({ host, port, secure, requireTLS, user, pass }: SmtpConfig, mail: Mail) =>
  createTransport({
    host,
    port,
    secure,
    requireTLS,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  }).sendMail(mail);
