import { randomUUID } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, limit, failure, text, uuid, HttpError } from "@/lib/security";
import { uploadForm, cleanRaster } from "@/lib/upload-security";
import { wipAccess, wipJson } from "@/lib/wip-server";
export const runtime = "nodejs";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  let uploadedPath: string | null = null;
  try {
    sameOrigin(request);
    const { id } = await params;
    const { user } = await wipAccess(id, true);
    await limit(request, "wip-photos", 40, 86400000, user.id);
    const { form, buffer } = await uploadForm(request);
    const updateId = form.get("update_id") || null;
    if (updateId !== null && !uuid(updateId)) throw new HttpError(400, "Invalid update.");
    if (updateId) {
      const { data, error } = await supabaseAdmin.from("wip_updates").select("id").eq("id", updateId).eq("project_id", id).maybeSingle();
      if (error) throw error;
      if (!data) throw new HttpError(404, "Update unavailable.");
    }
    const caption = text(form.get("caption") || "", 240, false);
    const requestedId = form.get("id");
    if (requestedId !== null && !uuid(requestedId)) throw new HttpError(400, "Invalid photo ID.");
    const photoId = requestedId === null ? randomUUID() : String(requestedId);
    // A retried multipart request must not consume another gallery slot. Check
    // the owner above and constrain the lookup to this project and update.
    if (requestedId) {
      const { data: existing, error } = await supabaseAdmin.from("wip_photos").select("id,project_id,update_id,caption,created_at").eq("id", photoId).eq("project_id", id).maybeSingle();
      if (error) throw error;
      if (existing) {
        if (existing.update_id !== updateId) throw new HttpError(409, "Photo already exists.");
        return wipJson({ photo: existing });
      }
    }
    const published = await cleanRaster(buffer);
    const path = `${user.id}/${id}/${photoId}.png`;
    const { error: uploadError } = await supabaseAdmin.storage.from("wip-photos").upload(path, published, { contentType: "image/png", upsert: false });
    if (uploadError) throw uploadError;
    uploadedPath = path;
    const { data, error } = await supabaseAdmin.from("wip_photos").insert({ id: photoId, project_id: id, update_id: updateId, path, caption }).select("id,project_id,update_id,caption,created_at").single();
    if (error) throw error;
    uploadedPath = null;
    return wipJson({ photo: data }, 201);
  } catch (error) { return failure(error); }
  finally { if (uploadedPath) await supabaseAdmin.storage.from("wip-photos").remove([uploadedPath]).catch(() => {}); }
}
