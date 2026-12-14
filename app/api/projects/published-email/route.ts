import { authenticated, sameOrigin, json, text, limit, failure, HttpError } from "@/lib/security";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sendFirstProjectPublishedEmail } from "@/lib/auth-security-email";

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const { user } = await authenticated();
    await limit(request, "project-published-email", 5, 60 * 1000, user.id);

    const body = await json(request, 1024);
    const projectId = text(body.projectId, 128);
    if (!projectId) {
      throw new HttpError(400, "ID proiect lipsă.");
    }
    const locale = body.locale === "en" ? "en" : "ro";
    if (!user.email) return Response.json({ success: true, sent: false });

    const { data: project, error: projectError } = await supabaseAdmin
      .from("projects")
      .select("id, user_id, title, slug, image_url, category, difficulty, duration")
      .eq("id", projectId)
      .maybeSingle();

    if (projectError || !project || project.user_id !== user.id) {
      throw new HttpError(404, "Proiect inexistent.");
    }

    const { count, error: countError } = await supabaseAdmin
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id);

    if (countError || (count !== null && count > 1)) {
      return Response.json(
        { success: true, sent: false },
        { headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const result = await sendFirstProjectPublishedEmail({
      userId: user.id,
      recipient: user.email,
      locale,
      project: {
        id: String(project.id),
        title: project.title,
        slug: project.slug,
        imageUrl: project.image_url,
        category: project.category,
        difficulty: project.difficulty,
        duration: project.duration,
      },
    });

    return Response.json(
      { success: true, ...result },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    return failure(error);
  }
}
