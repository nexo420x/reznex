import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, limit, failure, json } from "@/lib/security";
import { wipJson, wipSession } from "@/lib/wip-server";
import { BUILD_STEPS, WIP_CATEGORIES } from "@/lib/wip";
import { publicBuildSource, sourceMaterials } from "@/lib/project-build-server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const { client, project } = await publicBuildSource(id);
    const { count, error } = await supabaseAdmin.from("wip_projects").select("id", { count: "exact", head: true })
      .eq("origin_project_id", id).eq("visibility", "members").in("status", ["building", "help"]).is("published_project_id", null);
    if (error) throw error;
    const session = await createClient();
    const { data: { user } } = await session.auth.getUser();
    let mine = null;
    if (user && !user.is_anonymous) {
      const result = await session.from("wip_projects").select("id,slug").eq("origin_project_id", id).eq("user_id", user.id).maybeSingle();
      if (result.error) throw result.error;
      mine = result.data;
    }
    let origin = null;
    if (project.origin_title) {
      const original = project.origin_project_id
        ? await client.from("projects").select("id,slug,title").eq("id", project.origin_project_id).maybeSingle()
        : null;
      if (original?.error) throw original.error;
      origin = { id: original?.data?.id || null, slug: original?.data?.slug || null, title: original?.data?.title || project.origin_title, author: project.origin_author };
    }
    return wipJson({ count: count || 0, mine, origin });
  } catch (error) { return failure(error); }
}

export async function POST(request: Request, { params }: Context) {
  try {
    sameOrigin(request);
    const { user, client } = await wipSession();
    const { id } = await params;
    const { project, client: publicClient } = await publicBuildSource(id);
    const existing = await client.from("wip_projects").select("id,slug").eq("user_id", user.id).eq("origin_project_id", id).maybeSingle();
    if (existing.error) throw existing.error;
    if (existing.data) return wipJson({ project: existing.data });
    await limit(request, "wip-create", 10, 86400000, user.id);
    const body = await json(request, 512);
    const english = body.locale === "en";
    const { data: author, error: authorError } = await publicClient.from("public_profiles").select("username").eq("id", project.user_id).maybeSingle();
    if (authorError) throw authorError;
    const category = ({ "Robotică": "Robotics", "Automatizări": "IoT" } as Record<string, string>)[project.category] || project.category;
    const { data, error } = await supabaseAdmin.from("wip_projects").insert({
      user_id: user.id, title: String(project.title).slice(0, 100),
      description: english ? "My own build of this project. I’ll document my choices, progress and results here." : "Propria mea implementare a acestui proiect. Voi documenta aici alegerile, progresul și rezultatele.",
      category: (WIP_CATEGORIES as readonly string[]).includes(category) ? category : "Other",
      materials: sourceMaterials(project.electronic_components, project.components, project.materials),
      visibility: "draft", status: "building", origin_project_id: id,
      origin_title: String(project.title).slice(0, 500), origin_author: author?.username || "",
      build_steps: BUILD_STEPS.map(step => ({ id: randomUUID(), title: step[english ? 1 : 0], done: false })),
    }).select("id,slug").single();
    if (error?.code === "23505") {
      const retry = await client.from("wip_projects").select("id,slug").eq("user_id", user.id).eq("origin_project_id", id).maybeSingle();
      if (retry.data) return wipJson({ project: retry.data });
    }
    if (error) throw error;
    return wipJson({ project: data }, 201);
  } catch (error) { return failure(error); }
}
