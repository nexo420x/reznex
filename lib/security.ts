import { createClient } from '@/lib/supabase/server';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function failure(error: unknown) {
  return Response.json({ error: error instanceof HttpError ? error.message : 'Serviciul nu este disponibil momentan.' }, {
    status: error instanceof HttpError ? error.status : 503, headers: { 'Cache-Control': 'private, no-store' },
  });
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) throw new HttpError(403, 'Origine invalidă.');
}
export async function bytes(request: Request, limit: number) {
  if (Number(request.headers.get('content-length')) > limit) throw new HttpError(413, 'Cererea este prea mare.');
  const reader = request.body?.getReader();
  if (!reader) throw new HttpError(400, 'Cerere lipsă.');
  let size = 0; const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      size += value.length;
      if (size > limit) { await reader.cancel(); throw new HttpError(413, 'Cererea este prea mare.'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return Buffer.concat(chunks);
}
export async function json(request: Request, limit = 16384): Promise<Record<string, unknown>> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new HttpError(415, 'Folosește JSON.');
  let value;
  try { value = JSON.parse((await bytes(request, limit)).toString('utf8')); }
  catch (error) { if (error instanceof HttpError) throw error; throw new HttpError(400, 'JSON invalid.'); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new HttpError(400, 'Cerere invalidă.');
  return value;
}
export function text(value: unknown, max: number, required = true): string {
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) throw new HttpError(400, 'Câmp invalid.');
  return value.trim();
}
export function email(value: unknown) {
  const result = text(value, 254).toLowerCase();
  if (!/^[^\s@<>"'\\]+@[^\s@<>"'\\]+\.[^\s@<>"'\\]+$/.test(result)) throw new HttpError(400, 'Adresă de e-mail invalidă.');
  return result;
}
export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
export const uuid = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
export async function authenticated() {
  const client = await createClient();
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) throw new HttpError(401, 'Conectează-te pentru a continua.');
  return { client, user };
}
export async function limit(request: Request, action: string, count: number, windowMs = 60000, userId?: string) {
  const result = await checkRateLimit(`${action}:${userId || getClientIp(request)}`, { limit: count, windowMs });
  if (!result.success) throw new HttpError(result.unavailable ? 503 : 429, result.unavailable ? 'Protecția serviciului este temporar indisponibilă.' : 'Prea multe cereri. Încearcă mai târziu.');
}
