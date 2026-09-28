import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";
import { getCachedContentTranslation } from "@/lib/content-translations";
import Link from "next/link";
import { Gauge, Radio, Calendar, User, ExternalLink } from "lucide-react";

interface EmbedProjectProps {
  params: Promise<{ slug: string }>;
}

export default async function EmbedProjectPage({ params }: EmbedProjectProps) {
  const { slug } = await params;
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";

  const { data: project } = await supabase
    .from("projects")
    .select(`
      *,
      profiles:public_profiles (
        username,
        avatar_url
      )
    `)
    .eq("slug", slug)
    .maybeSingle();

  if (!project) {
    return (
      <div className="p-4 bg-zinc-900 text-white rounded-2xl text-xs font-sans text-center">
        {isEnglish ? "This Reznex project could not be found." : "Proiectul Reznex nu a fost găsit."}
      </div>
    );
  }

  const translation = isEnglish ? await getCachedContentTranslation("projects", project.id, {
    ...(typeof project.title === "string" && project.title.trim() ? { title: project.title.trim().slice(0, 5000) } : {}),
    ...(typeof project.description === "string" && project.description.trim() ? { description: project.description.trim().slice(0, 5000) } : {}),
    ...(typeof project.category === "string" && project.category.trim() ? { category: project.category.trim().slice(0, 5000) } : {}),
    ...(typeof project.difficulty === "string" && project.difficulty.trim() ? { difficulty: project.difficulty.trim().slice(0, 5000) } : {}),
    ...(typeof project.duration === "string" && project.duration.trim() ? { duration: project.duration.trim().slice(0, 5000) } : {}),
  }) : {};
  const displayTitle = translation.title || project.title;
  const displayDescription = translation.description || project.description;
  const displayCategory = translation.category || project.category;

  const authorName = project.profiles?.username || project.creator_name || project.author_name || "Maker Reznex";
  const projectUrl = `https://reznex.ro/projects/${project.slug}`;
  const profileUrl = `https://reznex.ro/profile/${authorName}`;

  return (
    <div className="h-full w-full bg-slate-900 text-white font-sans p-4 rounded-2xl border border-slate-800 flex items-center gap-4 overflow-hidden select-none">
      {project.image_url && (
        <div className="w-32 h-32 shrink-0 rounded-xl overflow-hidden bg-slate-800 border border-slate-700 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.image_url} alt={displayTitle} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5 space-y-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-[10px]">
              REZNEX.RO
            </span>
            {displayCategory && (
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {displayCategory}
              </span>
            )}
          </div>

          <h2 className="text-sm font-black text-white truncate leading-tight mb-1">
            {displayTitle}
          </h2>

          <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
            {displayDescription}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 text-[11px] text-slate-400">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-amber-400 font-bold truncate max-w-[140px]"
          >
            <User size={12} className="text-amber-400 shrink-0" />
            <span className="truncate">{authorName}</span>
          </a>

          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-colors shadow-xs shrink-0"
          >
            <span>{isEnglish ? "View project" : "Vezi proiectul"}</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
