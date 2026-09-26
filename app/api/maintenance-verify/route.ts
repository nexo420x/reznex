import { NextResponse } from 'next/server';
import { sameOrigin, json, text, limit, failure, HttpError } from '@/lib/security';
import { issueBypass, verifyMaintenancePassword } from '@/lib/maintenance';
import { supabaseAdmin } from '@/lib/supabase-admin';
export async function POST(request: Request) {
  try {
    sameOrigin(request); await limit(request, 'maintenance', 5, 900000);
    const body = await json(request, 1024); const password = text(body.password || body.pass, 256);
    const { data, error } = await supabaseAdmin.from('site_settings').select('maintenance_password').eq('id', 'global').single();
    if (error) throw error;
    if (!data || !verifyMaintenancePassword(password, data.maintenance_password || '')) throw new HttpError(401, 'Cod invalid.');
    const response = NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set('maintenance_bypass', issueBypass(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 3600, path: '/' });
    return response;
  } catch (error) { return failure(error); }
}
