import { sameOrigin, json, text, email, uuid, limit, failure, HttpError } from '@/lib/security';
import { supabaseAdmin } from '@/lib/supabase-admin';
export async function POST(request: Request) {
  try {
    sameOrigin(request); await limit(request, 'reports', 3, 3600000);
    await limit(request, 'reports-global', 500, 86400000, 'all');
    const body = await json(request, 6000);
    if (!uuid(body.project_id)) throw new HttpError(400, 'Proiect invalid.');
    const { data: project, error: projectError } = await supabaseAdmin.from('projects').select('id,title').eq('id', body.project_id).single();
    if (projectError || !project) throw new HttpError(404, 'Proiect indisponibil.');
    const { error } = await supabaseAdmin.from('project_reports').insert({ project_id: project.id, project_title: project.title, reporter_email: email(body.reporter_email), reason: text(body.reason, 150), details: text(body.details, 4000, false) });
    if (error) throw error;
    return Response.json({ success: true });
  } catch (error) { return failure(error); }
}
