import { supabaseAdmin } from "@/lib/supabase-admin";
import { OG_SIZE, renderReznexOgCard } from "@/lib/og-card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Proiect Hardware | Reznex";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: project } = await supabaseAdmin
    .from("projects")
    .select("title, description, category, difficulty, duration, image_url")
    .eq("slug", slug)
    .maybeSingle();

  if (!project) {
    const fallbackTitle = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

    return renderReznexOgCard({
      badge: "Proiect Hardware",
      title: fallbackTitle || "Proiect Reznex",
      subtitle: "Descoperă proiecte hardware, scheme și cod sursă pe Reznex.",
    });
  }

  const meta = [project.category, project.difficulty, project.duration].filter(
    (v): v is string => Boolean(v && v.trim())
  );

  const rawDesc = (project.description || "").replace(/\s+/g, " ").trim();
  const shortDesc =
    rawDesc.length > 150 ? `${rawDesc.slice(0, 147)}...` : rawDesc || "Proiect hardware pe Reznex.";

  return renderReznexOgCard({
    badge: project.category || "Proiect Hardware",
    title: project.title,
    subtitle: shortDesc,
    meta: meta.slice(0, 3),
    coverImageUrl: project.image_url,
  });
}
