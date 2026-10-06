import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, limit, failure, uuid, HttpError } from "@/lib/security";
import { wipAccess, wipJson } from "@/lib/wip-server";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string; updateId: string }> }) {
  try {
    sameOrigin(request);
    const { id, updateId } = await params;
    const { user } = await wipAccess(id, true);
    if (!uuid(updateId)) throw new HttpError(404, "Update unavailable.");
    await limit(request, "wip-update-delete", 30, 60000, user.id);
    const { data: photos, error: photoError } = await supabaseAdmin.from("wip_photos").select("path").eq("project_id", id).eq("update_id", updateId);
    if (photoError) throw photoError;
    const { error } = await supabaseAdmin.from("wip_updates").delete().eq("id", updateId).eq("project_id", id);
    if (error) throw error;
    if (photos?.length) await supabaseAdmin.storage.from("wip-photos").remove(photos.map(photo => photo.path));
    return wipJson({ ok: true });
  } catch (error) { return failure(error); }
}
