import { en } from './en.ts';
import { it } from './it.ts';
import type { Lang } from './routes.ts';

export const t = (lang: Lang) => ({ it, en })[lang];
export * from './routes.ts';
