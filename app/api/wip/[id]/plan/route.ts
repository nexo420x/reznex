import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, limit, failure, json, text, uuid, HttpError } from "@/lib/security";
import { wipAccess, wipJson } from "@/lib/wip-server";
import { wipMaterials } from "@/lib/wip";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    sameOrigin(request);
    const { id } = await params;
    const { user, project } = await wipAccess(id, true);
    await limit(request, "wip-plan", 60, 60000, user.id);
    const body = await json(request, 16000);
    if (typeof body.version !== "string" || body.version !== project.updated_at) throw new HttpError(409, "Project changed. Reload before saving.");
    if (!Array.isArray(body.steps) || body.steps.length > 24 || !Array.isArray(body.owned) || body.owned.length > 100) throw new HttpError(400, "Invalid plan.");
    const steps = body.steps.map(item => {
      if (!item || typeof item !== "object" || !uuid(item.id) || typeof item.done !== "boolean") throw new HttpError(400, "Invalid step.");
      return { id: item.id, title: text(item.title, 180), done: item.done };
    });
    if (new Set(steps.map(step => step.id)).size !== steps.length) throw new HttpError(400, "Duplicate steps.");
    const available = new Set(wipMaterials(project.materials));
    const owned = [...new Set(body.owned.map(value => text(value, 1500)))];
    if (owned.some(value => !available.has(value))) throw new HttpError(400, "Invalid component.");
    const { data, error } = await supabaseAdmin.from("wip_projects").update({ build_steps: steps, owned_components: owned })
      .eq("id", id).eq("user_id", user.id).eq("updated_at", body.version).select("*").maybeSingle();
    if (error) throw error;
    if (!data) throw new HttpError(409, "Project changed. Reload before saving.");
    return wipJson({ project: data });
  } catch (error) { return failure(error); }
}
