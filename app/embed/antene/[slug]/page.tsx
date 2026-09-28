import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";
import { getCachedContentTranslation } from "@/lib/content-translations";
import { Radio, User, ExternalLink, MapPin, Zap } from "lucide-react";

interface EmbedAntennaProps {
  params: Promise<{ slug: string }>;
}

export default async function EmbedAntennaPage({ params }: EmbedAntennaProps) {
  const { slug } = await params;
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";

  const { data: antenna } = await supabase
    .from("antennas")
    .select('*')
    .eq("slug", slug)
    .maybeSingle();

  if (!antenna) {
    return (
      <div className="p-4 bg-zinc-900 text-white rounded-2xl text-xs font-sans text-center">
        {isEnglish ? "This Reznex antenna could not be found." : "Antena Reznex nu a fost găsită."}
      </div>
    );
  }

  const translation = isEnglish ? await getCachedContentTranslation("antennas", antenna.id, {
    ...(typeof antenna.title === "string" && antenna.title.trim() ? { title: antenna.title.trim().slice(0, 5000) } : {}),
    ...(typeof antenna.description === "string" && antenna.description.trim() ? { description: antenna.description.trim().slice(0, 5000) } : {}),
    ...(typeof antenna.location === "string" && antenna.location.trim() ? { location: antenna.location.trim().slice(0, 5000) } : {}),
    ...(typeof antenna.antenna_type === "string" && antenna.antenna_type.trim() ? { antenna_type: antenna.antenna_type.trim().slice(0, 5000) } : {}),
  }) : {};
  const displayTitle = translation.title || antenna.title;
  const displayDescription = translation.description || antenna.description;
  const displayAntennaType = translation.antenna_type || antenna.antenna_type;

  const { data: author } = await supabase.from('public_profiles').select('username').eq('id', antenna.user_id).maybeSingle();
  const authorName = author?.username || antenna.author_name || "Membru Reznex";
  const coverImage = Array.isArray(antenna.images) && antenna.images.length > 0 ? antenna.images[0] : "";
  const antennaUrl = `https://reznex.ro/antene/${antenna.slug}`;
  const profileUrl = `https://reznex.ro/profile/${authorName}`;

  return (
    <div className="h-full w-full bg-zinc-950 text-white font-sans p-4 rounded-2xl border border-zinc-800 flex items-center gap-4 overflow-hidden select-none">
      {coverImage && (
        <div className="w-32 h-32 shrink-0 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coverImage} alt={displayTitle} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5 space-y-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-md bg-amber-400 text-zinc-950 font-black text-[10px]">
              REZNEX RF
            </span>
            {displayAntennaType && (
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                {displayAntennaType}
              </span>
            )}
            {antenna.band && (
              <span className="text-[10px] font-extrabold text-zinc-400">
                • {antenna.band}
              </span>
            )}
          </div>

          <h2 className="text-sm font-black text-white truncate leading-tight mb-1">
            {displayTitle}
          </h2>

          <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
            {displayDescription}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800 pt-2 text-[11px] text-zinc-400">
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
            href={antennaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black text-xs transition-colors shadow-xs shrink-0"
          >
            <span>{isEnglish ? "View antenna" : "Vezi antena"}</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
