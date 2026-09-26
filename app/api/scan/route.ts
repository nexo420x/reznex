import { authenticated, sameOrigin, limit, failure } from '@/lib/security';
import { uploadForm, requireCleanHash } from '@/lib/upload-security';
export async function POST(request: Request) {
  try { sameOrigin(request); const { user } = await authenticated(); await limit(request, 'scan', 5, 60000, user.id); await limit(request, 'scan-global', 1000, 86400000, 'all'); const { buffer } = await uploadForm(request); await requireCleanHash(buffer); return Response.json({ safe: true }); }
  catch (error) { return failure(error); }
}
