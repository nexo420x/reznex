import { randomUUID } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { authenticated, sameOrigin, limit, failure, text, HttpError } from '@/lib/security';
import { uploadForm, cleanRaster, requireCleanHash, moderateImage } from '@/lib/upload-security';
export const runtime = 'nodejs';
export const maxDuration = 60;
const buckets = new Set(['project-images', 'project-files', 'project-attachments', 'avatars', 'memes', 'meme-images', 'antennas', 'antenna-images', 'ANTENNA_BUCKET']);
export async function POST(request: Request) {
  let quarantine: string | null = null;
  try {
    sameOrigin(request); const { user } = await authenticated();
    await limit(request, 'uploads', 15, 60000, user.id);
    await limit(request, 'uploads-daily', 50, 86400000, user.id);
    await limit(request, 'uploads-global', 1000, 86400000, 'all');
    const { form, file, buffer } = await uploadForm(request);
    const bucket = text(form.get('bucket'), 64); const path = text(form.get('path'), 240);
    if (!buckets.has(bucket) || !path.startsWith(user.id + '/') || /[\u0000-\u001f\\?#%]/.test(path) || path.split('/').some(p => !p || p === '.' || p === '..')) throw new HttpError(400, 'Destinație invalidă.');
    quarantine = `${user.id}/${randomUUID()}`;
    const { error: stagingError } = await supabaseAdmin.storage.from('upload-quarantine').upload(quarantine, buffer, { upsert: false, contentType: 'application/octet-stream' });
    if (stagingError) throw new Error('Quarantine unavailable');
    const isImage = /\.(png|jpe?g|webp|gif|avif)$/i.test(path);
    let published: Buffer; let contentType: string;
    if (isImage) {
      published = await cleanRaster(buffer); contentType = 'image/png';
      if (['memes','meme-images'].includes(bucket)) await moderateImage(published);
    } else {
      if (['avatars','memes','meme-images','antennas','antenna-images','ANTENNA_BUCKET'].includes(bucket) || !/\.(pdf|zip|txt|json|ino|c|cpp|h|py|stl|step|kicad_pcb|kicad_sch)$/i.test(path)) throw new HttpError(422, 'Tip de fișier neacceptat.');
      await requireCleanHash(buffer); published = buffer; contentType = 'application/octet-stream';
    }
    const { data, error } = await supabaseAdmin.storage.from(bucket).upload(path, published, { upsert: false, contentType, cacheControl: '3600' });
    if (error) throw error;
    const { data: publicObject } = supabaseAdmin.storage.from(bucket).getPublicUrl(data.path);
    const { error: receiptError } = await supabaseAdmin.rpc('record_approved_upload', {
      file_url: publicObject.publicUrl, owner_id: user.id, bucket_name: bucket, object_path: data.path,
    });
    if (receiptError) {
      await supabaseAdmin.storage.from(bucket).remove([data.path]);
      throw receiptError;
    }
    return Response.json({ data: { path: data.path } }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return failure(error); }
  finally { if (quarantine) await supabaseAdmin.storage.from('upload-quarantine').remove([quarantine]).catch(() => {}); }
}
