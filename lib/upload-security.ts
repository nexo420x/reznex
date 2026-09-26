import 'server-only';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { bytes, HttpError } from '@/lib/security';
export const MAX_UPLOAD = 8 * 1024 * 1024;
export async function uploadForm(request: Request) {
  const data = await bytes(request, MAX_UPLOAD + 16384);
  const form = await new Response(new Uint8Array(data), { headers: { 'content-type': request.headers.get('content-type') || '' } }).formData();
  const file = form.get('file');
  if (!(file instanceof File) || !file.size || file.size > MAX_UPLOAD) throw new HttpError(400, 'Fișier invalid sau mai mare de 8 MB.');
  return { form, file, buffer: Buffer.from(await file.arrayBuffer()) };
}
export async function cleanRaster(buffer: Buffer) {
  try {
    const image = sharp(buffer, { limitInputPixels: 24000000, failOn: 'warning', animated: false });
    const metadata = await image.metadata();
    if (!metadata.format || !['jpeg', 'png', 'webp', 'gif', 'avif'].includes(metadata.format)) throw new Error('Unsupported image');
    // Decode and re-encode pixels; never publish the untrusted original or metadata.
    const result = await image.rotate().resize({ width: 4096, height: 4096, fit: 'inside', withoutEnlargement: true }).png().toBuffer();
    if (result.length > MAX_UPLOAD) throw new Error('Image too large');
    return result;
  } catch { throw new HttpError(422, 'Imagine invalidă. Folosește PNG, JPEG, WebP, GIF sau AVIF, maximum 24 megapixeli.'); }
}
export async function requireCleanHash(buffer: Buffer) {
  const key = process.env.VIRUSTOTAL_API_KEY;
  if (!key) throw new HttpError(503, 'Verificarea fișierelor este indisponibilă.');
  const hash = createHash('sha256').update(buffer).digest('hex');
  const response = await fetch(`https://www.virustotal.com/api/v3/files/${hash}`, { headers: { 'x-apikey': key }, signal: AbortSignal.timeout(12000), redirect: 'error', cache: 'no-store' });
  if (response.status === 404) throw new HttpError(422, 'Fișier neverificat. Publicarea este blocată până când există un rezultat de scanare.');
  if (!response.ok) throw new HttpError(503, 'Verificarea fișierelor este indisponibilă.');
  const data = await response.json(); const attributes = data?.data?.attributes; const stats = attributes?.last_analysis_stats;
  if (!stats || typeof stats.malicious !== 'number' || typeof stats.suspicious !== 'number' || !Number.isFinite(attributes.last_analysis_date) || Date.now() / 1000 - attributes.last_analysis_date > 30 * 86400 || (stats.harmless || 0) + (stats.undetected || 0) < 5) throw new HttpError(422, 'Rezultat de scanare insuficient sau expirat.');
  if (stats.malicious !== 0 || stats.suspicious !== 0) throw new HttpError(422, 'Fișier respins de scanarea de securitate.');
}
export async function moderateImage(buffer: Buffer) {
  if (!process.env.SIGHTENGINE_API_USER || !process.env.SIGHTENGINE_API_SECRET) throw new HttpError(503, 'Moderarea este indisponibilă.');
  const form = new FormData(); form.set('media', new Blob([new Uint8Array(buffer)], { type: 'image/png' }), 'image.png');
  form.set('models', 'nudity-2.0,gore,offensive'); form.set('api_user', process.env.SIGHTENGINE_API_USER); form.set('api_secret', process.env.SIGHTENGINE_API_SECRET);
  const response = await fetch('https://api.sightengine.com/1.0/check.json', { method: 'POST', body: form, signal: AbortSignal.timeout(15000), redirect: 'error' });
  if (!response.ok) throw new HttpError(503, 'Moderarea este indisponibilă.');
  const result = await response.json(); const values = [result.nudity?.sexual_activity, result.nudity?.sexual_display, result.gore?.prob, result.offensive?.prob];
  if (result.status !== 'success' || values.some(v => typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 1)) throw new HttpError(503, 'Moderarea este indisponibilă.');
  if (values.some(v => v > 0.5)) throw new HttpError(422, 'Imagine respinsă de moderare.');
}
