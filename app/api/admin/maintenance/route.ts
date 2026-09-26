import { verifyAdminServer } from '@/lib/admin-auth';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { sameOrigin, json, text, failure, HttpError } from '@/lib/security';
import { hashMaintenancePassword } from '@/lib/maintenance';
export async function POST(request: Request) {
  try {
    sameOrigin(request); if (!(await verifyAdminServer()).isAdmin) throw new HttpError(403, 'Acces administrativ cu MFA necesar.');
    const body = await json(request, 2048); const values: Record<string, unknown> = {};
    if (typeof body.maintenance_mode === 'boolean') values.maintenance_mode = body.maintenance_mode;
    if (body.password !== undefined) {
      const password = text(body.password, 128); if (password.length < 16) throw new HttpError(400, 'Folosește minimum 16 caractere.');
      values.maintenance_password = hashMaintenancePassword(password);
    }
    if (!Object.keys(values).length) throw new HttpError(400, 'Date invalide.');
    const { error } = await supabaseAdmin.from('site_settings').update(values).eq('id', 'global');
    if (error) throw error; return Response.json({ success: true });
  } catch (error) { return failure(error); }
}
