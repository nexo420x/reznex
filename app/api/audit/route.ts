import { authenticated, sameOrigin, json, text, limit, failure } from '@/lib/security';
import { supabaseAdmin } from '@/lib/supabase-admin';
export async function POST(request: Request) {
  try {
    sameOrigin(request); const { user } = await authenticated(); await limit(request, 'client-events', 10, 60000, user.id);
    const body = await json(request, 2048); const action = text(body.action, 80);
    // Client reports are explicitly untrusted telemetry, never server security events.
    const { error } = await supabaseAdmin.from('audit_logs').insert({ user_id: user.id, actor_name: 'Client telemetry', action: 'client_report', description: JSON.stringify({ reported_action: action, reported_description: typeof body.description === 'string' ? body.description.slice(0, 500) : '' }) });
    if (error) throw error; return Response.json({ success: true });
  } catch (error) { return failure(error); }
}
