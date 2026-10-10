import "server-only";
import { HttpError, uuid } from "@/lib/security";
import { wipMaterials } from "@/lib/wip";

export async function publicBuildClient() {
  const { createClient } = await import("@supabase/supabase-js");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export async function publicBuildSource(id: string) {
  if (!uuid(id)) throw new HttpError(404, "Project unavailable.");
  const client = await publicBuildClient();
  const { data, error } = await client.from("projects")
    .select("id,slug,title,user_id,category,electronic_components,materials,components,origin_project_id,origin_title,origin_author")
    .eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data || !data.slug) throw new HttpError(404, "Project unavailable.");
  return { client, project: data };
}

export function sourceMaterials(...values: unknown[]) {
  const labels = values.flatMap(value => {
    if (typeof value === "string") return wipMaterials(value);
    if (!Array.isArray(value)) return [];
    return value.flatMap(item => typeof item === "string" ? [item] : item && typeof item.name === "string" ? [item.name] : []);
  });
  const result: string[] = [];
  for (const label of wipMaterials(labels.join("\n"))) {
    if ([...result, label].join("\n").length <= 1500) result.push(label);
  }
  return result.join("\n");
}
