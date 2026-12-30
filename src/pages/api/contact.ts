import type { APIRoute } from 'astro';
import { sendMail } from '../../lib/contact-mail.ts';
import { createContactHandler } from '../../lib/contact.ts';

export const prerender = false;

const handle = createContactHandler({ env: () => process.env, send: sendMail });

export const POST: APIRoute = ({ request, clientAddress }) => handle(request, clientAddress);
