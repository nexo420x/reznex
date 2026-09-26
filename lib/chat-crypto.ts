import 'server-only';
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
function key() {
  const secret = process.env.CHAT_ENCRYPTION_KEY;
  if (!secret || !/^[0-9a-f]{64}$/i.test(secret)) throw new Error('CHAT_ENCRYPTION_KEY must contain 32 random bytes encoded as hex');
  return Buffer.from(secret, 'hex');
}
export function encryptText(text: string) {
  const iv = randomBytes(12); const cipher = createCipheriv('aes-256-gcm', key(), iv);
  const ciphertext = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  return ['v2', iv.toString('hex'), cipher.getAuthTag().toString('hex'), ciphertext.toString('hex')].join(':');
}
export function decryptText(value: string) {
  if (value.startsWith('v2:')) {
    const [, iv, tag, ciphertext] = value.split(':');
    const decipher = createDecipheriv('aes-256-gcm', key(), Buffer.from(iv, 'hex'));
    decipher.setAuthTag(Buffer.from(tag, 'hex'));
    return Buffer.concat([decipher.update(Buffer.from(ciphertext, 'hex')), decipher.final()]).toString('utf8');
  }
  const legacy = process.env.CHAT_LEGACY_ENCRYPTION_KEY;
  if (!legacy) throw new Error('Legacy messages require an explicit migration key');
  const [iv, ciphertext] = value.split(':');
  if (!/^[0-9a-f]{32}$/i.test(iv) || !ciphertext) throw new Error('Invalid legacy message');
  const decipher = createDecipheriv('aes-256-cbc', createHash('sha256').update(legacy).digest(), Buffer.from(iv, 'hex'));
  return Buffer.concat([decipher.update(Buffer.from(ciphertext, 'hex')), decipher.final()]).toString('utf8');
}
// Titles from pre-v2 deployments were plaintext. Compatibility is read-only.
export function decryptTitle(value: string) {
  return value.startsWith('v2:') ? decryptText(value) : value;
}
