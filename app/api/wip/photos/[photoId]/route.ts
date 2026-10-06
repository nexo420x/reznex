import { supabaseAdmin } from "@/lib/supabase-admin";
import { failure, sameOrigin, uuid, HttpError, limit } from "@/lib/security";
import { wipAccess, wipJson, wipSession } from "@/lib/wip-server";
type Context = { params: Promise<{ photoId: string }> };

export async function GET(_request: Request, { params }: Context) {
  try {
    const { photoId } = await params;
    if (!uuid(photoId)) throw new HttpError(404, "Photo unavailable.");
    const { client } = await wipSession();
    // Read through RLS on every request. No public URL or persistent signed link.
    const { data: photo, error } = await client.from("wip_photos").select("path").eq("id", photoId).maybeSingle();
    if (error) throw error;
    if (!photo) throw new HttpError(404, "Photo unavailable.");
    const { data, error: downloadError } = await supabaseAdmin.storage.from("wip-photos").download(photo.path);
    if (downloadError || !data) throw new HttpError(404, "Photo unavailable.");
    return new Response(data, { headers: { "Content-Type": "image/png", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Cross-Origin-Resource-Policy": "same-origin" } });
  } catch (error) { return failure(error); }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    sameOrigin(request);
    const { photoId } = await params;
    if (!uuid(photoId)) throw new HttpError(404, "Photo unavailable.");
    const { client, user } = await wipSession();
    await limit(request, "wip-photo-delete", 30, 60000, user.id);
    const { data: photo, error } = await client.from("wip_photos").select("project_id,path").eq("id", photoId).maybeSingle();
    if (error) throw error;
    if (!photo) throw new HttpError(404, "Photo unavailable.");
    await wipAccess(photo.project_id, true);
    const { error: deleteError } = await supabaseAdmin.from("wip_photos").delete().eq("id", photoId);
    if (deleteError) throw deleteError;
    // Once the row is removed, the authenticated image endpoint can no longer
    // serve the object even if a storage cleanup attempt fails.
    await supabaseAdmin.storage.from("wip-photos").remove([photo.path]);
    return wipJson({ ok: true });
  } catch (error) { return failure(error); }
}
