export const limits = { name: 100, email: 254, messageMin: 10, message: 5000 };

export const fields = ['name', 'email', 'message', 'privacy'] as const;
export type Field = (typeof fields)[number];
export type Values = { name: string; email: string; message: string; privacy: boolean };
export type Problem = 'name' | 'nameLong' | 'email' | 'message' | 'messageLong' | 'privacy';

const controlCharacters = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;
const address = /^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+.-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

export function problemIn(field: Field, value: unknown): Problem | undefined {
  if (field === 'privacy') return value === true ? undefined : 'privacy';
  const text = typeof value === 'string' ? value.trim() : '';
  if (field === 'name') {
    if (text.length > limits.name) return 'nameLong';
    return text && !controlCharacters.test(text) ? undefined : 'name';
  }
  if (field === 'email') return text.length <= limits.email && address.test(text) ? undefined : 'email';
  if (text.length > limits.message) return 'messageLong';
  return text.length >= limits.messageMin ? undefined : 'message';
}
