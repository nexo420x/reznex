import type { SupabaseClient, User } from "@supabase/supabase-js";

/** Shared by OAuth, email and One Tap; existing profiles are never overwritten. */
export async function ensureUserProfile(client: SupabaseClient, user: User) {
  const { data: existing, error } = await client.from("profiles").select("id").eq("id", user.id).maybeSingle();
  if (error) throw error;
  if (existing) return;
  const meta = user.user_metadata || {};
  const handle = String(meta.username || meta.preferred_username || meta.user_name || "maker")
    .replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 12);
  for (let attempt = 0; attempt < 3; attempt++) {
    const suffix = attempt === 0 ? user.id.replace(/-/g, "").slice(0, 6) : crypto.randomUUID().slice(0, 6);
    const { error: insertError } = await client.from("profiles").insert({
      id: user.id, username: `${handle.length >= 3 ? handle : "maker"}_${suffix}`,
      full_name: meta.full_name || meta.name || null, avatar_url: meta.avatar_url || null,
      github_url: user.app_metadata.provider === "github" && meta.user_name ? `https://github.com/${meta.user_name}` : null,
      community_role: "Maker", is_private: true, email: user.email, role: "user",
    });
    if (!insertError) return;
    if (insertError.code !== "23505") throw insertError;
    const { data: concurrent } = await client.from("profiles").select("id").eq("id", user.id).maybeSingle();
    if (concurrent) return;
  }
  throw new Error("Profilul nu a putut fi pregătit. Încearcă din nou.");
}
