import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, limit, failure, json, text, uuid, HttpError } from "@/lib/security";
import { wipAccess, wipJson, wipPayload } from "@/lib/wip-server";
import { publicBuildClient } from "@/lib/project-build-server";
type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  try {
    const { id: reference } = await params;
    const { project, client } = await wipAccess(reference, false, true);
    const id = project.id;
    const before = new URL(request.url).searchParams.get("before");
    let updatesQuery = client.from("wip_updates").select("*").eq("project_id", id).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(21);
    if (before) {
      if (!uuid(before)) throw new HttpError(400, "Invalid cursor.");
      const { data: cursor } = await client.from("wip_updates").select("created_at").eq("project_id", id).eq("id", before).maybeSingle();
      if (!cursor) throw new HttpError(400, "Invalid cursor.");
      updatesQuery = updatesQuery.or(`created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${before})`);
    }
    const { data: updates, error } = await updatesQuery;
    if (error) throw error;
    const page = updates?.slice(0, 20) || [];
    const ids = page.map(row => row.id);
    let photoQuery = client.from("wip_photos").select("id,project_id,update_id,caption,created_at").eq("project_id", id).order("created_at");
    photoQuery = ids.length ? photoQuery.or(`update_id.is.null,update_id.in.(${ids.join(",")})`) : photoQuery.is("update_id", null);
    const { data: photos, error: photoError } = await photoQuery;
    if (photoError) throw photoError;
    const { data: author } = await client.from("public_profiles").select("username").eq("id", project.user_id).maybeSingle();
    const publicClient = await publicBuildClient();
    const [source, published] = await Promise.all([
      project.origin_project_id ? publicClient.from("projects").select("id,slug,title").eq("id", project.origin_project_id).maybeSingle() : null,
      project.published_project_id ? publicClient.from("projects").select("id,slug").eq("id", project.published_project_id).maybeSingle() : null,
    ]);
    if (source?.error) throw source.error;
    if (published?.error) throw published.error;
    const origin = project.origin_title ? { id: source?.data?.id || null, slug: source?.data?.slug || null, title: source?.data?.title || project.origin_title, author: project.origin_author } : null;
    return wipJson({ project, origin, published: published?.data || null, updates: page, photos: photos || [], author: author?.username || null, hasMore: (updates?.length || 0) > 20 });
  } catch (error) { return failure(error); }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    sameOrigin(request);
    const { id } = await params;
    const { user } = await wipAccess(id, true);
    await limit(request, "wip-edit", 30, 60000, user.id);
    const payload = wipPayload(await json(request, 16000));
    const { data, error } = await supabaseAdmin.from("wip_projects").update(payload).eq("id", id).eq("user_id", user.id).select("*").single();
    if (error) throw error;
    return wipJson({ project: data });
  } catch (error) { return failure(error); }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    sameOrigin(request);
    const { id } = await params;
    const { user } = await wipAccess(id, true);
    await limit(request, "wip-delete", 10, 60000, user.id);
    const paths: string[] = [];
    for (let offset = 0; ; offset += 500) {
      const { data, error } = await supabaseAdmin.from("wip_photos").select("path").eq("project_id", id).order("id").range(offset, offset + 499);
      if (error) throw error;
      paths.push(...(data || []).map(photo => photo.path));
      if (!data || data.length < 500) break;
    }
    const { error } = await supabaseAdmin.from("wip_projects").delete().eq("id", id).eq("user_id", user.id);
    if (error) throw error;
    for (let offset = 0; offset < paths.length; offset += 100) await supabaseAdmin.storage.from("wip-photos").remove(paths.slice(offset, offset + 100));
    return wipJson({ ok: true });
  } catch (error) { return failure(error); }
}

export async function POST(request: Request, { params }: Context) {
  try {
    sameOrigin(request);
    const { id } = await params;
    const { user } = await wipAccess(id, true);
    await limit(request, "wip-update", 30, 86400000, user.id);
    const body = await json(request, 12000);
    if (!uuid(body.id)) throw new HttpError(400, "Invalid ID.");
    const content = text(body.body, 4000);
    if (content.length < 5) throw new HttpError(400, "Update too short.");
    const { data, error } = await supabaseAdmin.from("wip_updates").insert({ id: body.id, project_id: id, body: content }).select("*").single();
    if (error?.code === "23505") {
      const { data: existing } = await supabaseAdmin.from("wip_updates").select("*").eq("id", body.id).eq("project_id", id).single();
      if (existing) return wipJson({ update: existing });
    }
    if (error) throw error;
    return wipJson({ update: data }, 201);
  } catch (error) { return failure(error); }
}
