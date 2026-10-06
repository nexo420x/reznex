import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, limit, failure, json, uuid, HttpError } from "@/lib/security";
import { wipJson, wipPayload, wipSession } from "@/lib/wip-server";

export async function GET(request: Request) {
  try {
    const { client, user } = await wipSession();
    const url = new URL(request.url);
    const page = Math.floor(Math.max(0, Math.min(10000, Number(url.searchParams.get("page")) || 0)));
    let query = client.from("wip_projects").select("*, wip_photos(id,project_id,update_id,caption,created_at)").is("wip_photos.update_id", null).order("created_at", { referencedTable: "wip_photos" }).limit(1, { referencedTable: "wip_photos" }).order("updated_at", { ascending: false }).order("id").range(page * 12, page * 12 + 12);
    if (url.searchParams.get("mine") === "1") query = query.eq("user_id", user.id);
    else query = query.eq("visibility", "members");
    const { data, error } = await query;
    if (error) throw error;
    return wipJson({ projects: data?.slice(0, 12) || [], hasMore: (data?.length || 0) > 12 });
  } catch (error) { return failure(error); }
}

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const { user } = await wipSession();
    await limit(request, "wip-create", 10, 86400000, user.id);
    const body = await json(request, 16000);
    if (!uuid(body.id)) throw new HttpError(400, "Invalid ID.");
    // New projects start private; photos can be added before sharing with members.
    const payload = wipPayload({ ...body, visibility: "draft" });
    const { data, error } = await supabaseAdmin.from("wip_projects").insert({ ...payload, id: body.id, user_id: user.id }).select("id").single();
    if (error?.code === "23505") {
      const { data: existing } = await supabaseAdmin.from("wip_projects").select("id").eq("id", body.id).eq("user_id", user.id).maybeSingle();
      if (existing) return wipJson(existing);
    }
    if (error) throw error;
    return wipJson(data, 201);
  } catch (error) { return failure(error); }
}
