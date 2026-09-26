import { createHmac, timingSafeEqual, randomBytes, scryptSync } from 'node:crypto';
function signingKey() {
  const secret = process.env.MAINTENANCE_SIGNING_KEY;
  if (!secret || secret.length < 64) throw new Error('Maintenance signing key unavailable');
  return secret;
}
export function issueBypass(now = Date.now()) {
  const expires = String(Math.floor(now / 1000) + 3600);
  return expires + '.' + createHmac('sha256', signingKey()).update(expires).digest('hex');
}
export function validBypass(token?: string, now = Date.now()) {
  try {
    if (!token || !/^\d{10}\.[a-f0-9]{64}$/.test(token)) return false;
    const [expires, signature] = token.split('.');
    if (Number(expires) <= now / 1000 || Number(expires) > now / 1000 + 3600) return false;
    const expected = createHmac('sha256', signingKey()).update(expires).digest();
    return timingSafeEqual(Buffer.from(signature, 'hex'), expected);
  } catch { return false; }
}
export function hashMaintenancePassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return `scrypt:${salt}:${scryptSync(password, salt, 32).toString('hex')}`;
}
export function verifyMaintenancePassword(password: string, stored: string) {
  if (!/^scrypt:[a-f0-9]{32}:[a-f0-9]{64}$/.test(stored)) return false;
  const [, salt, hash] = stored.split(':');
  return timingSafeEqual(scryptSync(password, salt, 32), Buffer.from(hash, 'hex'));
}
