import { sameOrigin, json, text, limit, failure, uuid } from '@/lib/security';
import { supabaseAdmin } from '@/lib/supabase-admin';
export async function POST(request: Request) {
  try {
    sameOrigin(request); await limit(request, 'analytics', 30, 60000);
    await limit(request, 'analytics-global', 10000, 3600000, 'all');
    const body = await json(request, 2048);
    const path = text(body.path, 300);
    if (!path.startsWith('/') || path.includes('?')) return new Response(null, { status: 400 });
    const visitorId = uuid(body.visitor_id) ? body.visitor_id : null;
    const { error } = await supabaseAdmin.from('analytics_visits').insert({ path, referrer: text(body.referrer, 253), device_type: text(body.device_type, 20), os: text(body.os, 20), country: text(body.country, 60), visitor_id: visitorId });
    if (error) throw error;
    return new Response(null, { status: 204 });
  } catch (error) { return failure(error); }
}
