import 'server-only';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
export function newConfirmation() {
  const token = randomBytes(32).toString('hex');
  return { token, hash: confirmationHash(token), expires: new Date(Date.now() + 3600000).toISOString() };
}
export function confirmationHash(token: string) { return createHash('sha256').update(token).digest('hex'); }
function sign(id: string) {
  const key = process.env.NEWSLETTER_SIGNING_KEY;
  if (!key || key.length < 64) throw new Error('Newsletter signing key unavailable');
  return createHmac('sha256', key).update('unsubscribe:v2:' + id).digest('hex');
}
export function unsubscribeToken(id: string) { return `v2.${id}.${sign(id)}`; }
export function verifyUnsubscribe(token: string) {
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v2' || !/^[a-zA-Z0-9-]{1,64}$/.test(parts[1]) || !/^[a-f0-9]{64}$/.test(parts[2])) return null;
  return timingSafeEqual(Buffer.from(parts[2], 'hex'), Buffer.from(sign(parts[1]), 'hex')) ? parts[1] : null;
}
