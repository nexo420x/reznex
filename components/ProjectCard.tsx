"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, CircuitBoard, Clock, Code2, Gauge } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { categoryLabel, difficultyLabel } from "@/lib/projects-shared";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

/* Difficulty can arrive in Romanian or already translated, so map both. */
const DIFFICULTY_DOT: Record<string, string> = {
  Începător: "bg-emerald-500",
  Beginner: "bg-emerald-500",
  Intermediar: "bg-amber-500",
  Intermediate: "bg-amber-500",
  Avansat: "bg-rose-500",
  Advanced: "bg-rose-500",
};

function ImageWithFallback({ src, alt }: { src?: string | null; alt: string }) {
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-200 text-zinc-400">
        <CircuitBoard size={30} strokeWidth={1.5} aria-hidden="true" />
        <span className="text-[13px] font-medium">{locale === "en" ? "No image" : "Fără imagine"}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
    />
  );
}

function Avatar({ src, label }: { src?: string | null; label: string }) {
  const [broken, setBroken] = useState(false);
  if (src && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setBroken(true)}
        className="h-6 w-6 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-300 text-[11px] font-semibold uppercase text-zinc-700"
    >
      {label.replace(/^maker\s*#?/i, "").charAt(0) || "R"}
    </span>
  );
}

export function ProjectCard({ project }: { project: any }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);

  const href = `/projects/${project.slug}`;
  const authorTarget: string | null = project.profiles?.username || project.user_id || null;
  const creatorLabel: string =
    project.profiles?.username || (project.user_id ? `Maker #${String(project.user_id).slice(0, 6)}` : "Reznex");

  const createdAt: string | null = project.created_at
    ? new Date(project.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const difficulty: string | undefined = project.difficulty || undefined;
  const duration: string | undefined = project.duration || undefined;
  const hasCode = typeof project.code === "string" && project.code.trim().length > 0;

  const components: string[] = Array.isArray(project.electronic_components) ? project.electronic_components : [];
  const materials: string[] = Array.isArray(project.materials) ? project.materials : [];
  const tags = [...components, ...materials];
  const visibleTags = tags.slice(0, 3);
  const hiddenCount = tags.length - visibleTags.length;

  const hasMeta = Boolean(difficulty || duration || hasCode);

  return (
    <article
      className={[
        "group relative flex h-full flex-col rounded-[28px] bg-[#f5f5f7] p-2.5",
        "transition-[transform,background-color] duration-200 ease-out active:scale-[0.985] active:duration-75",
        "[@media(hover:hover)]:hover:bg-[#efeff2]",
      ].join(" ")}
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-zinc-200">
        <ImageWithFallback src={project.image_url} alt={project.title || ""} />
        {project.category && (
          <span className="absolute left-3 top-3 rounded-full bg-white/75 px-3 py-1 text-[12px] font-semibold text-zinc-900 backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-white">
            {categoryLabel(locale, project.category)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3 pt-4">
        <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-zinc-950 [text-wrap:balance]">
          {/* Stretched link: the whole card is clickable, the author link stays separate. */}
          <Link
            href={href}
            className={`after:absolute after:inset-0 after:rounded-[28px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-zinc-950 focus-visible:after:ring-offset-2`}
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 min-h-[2.9em] text-[15px] leading-[1.45] text-zinc-600">
          {project.description}
        </p>

        {visibleTags.length > 0 && (
          <ul className="mt-4 flex flex-wrap items-center gap-1.5" aria-label={tr("Componente", "Components")}>
            {visibleTags.map((tag, i) => (
              <li
                key={`${tag}-${i}`}
                className="max-w-[10rem] truncate rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-zinc-700"
              >
                {tag}
              </li>
            ))}
            {hiddenCount > 0 && <li className="px-1 text-[12px] font-medium text-zinc-500">+{hiddenCount}</li>}
          </ul>
        )}

        {hasMeta && (
          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-zinc-500">
            {difficulty && (
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${DIFFICULTY_DOT[difficulty] || "bg-zinc-400"}`}
                />
                <Gauge size={14} strokeWidth={2} aria-hidden="true" />
                {difficultyLabel(locale, difficulty)}
              </li>
            )}
            {duration && (
              <li className="inline-flex items-center gap-1.5">
                <Clock size={14} strokeWidth={2} aria-hidden="true" />
                {duration}
              </li>
            )}
            {hasCode && (
              <li className="inline-flex items-center gap-1.5">
                <Code2 size={14} strokeWidth={2} aria-hidden="true" />
                {tr("Cod inclus", "Code included")}
              </li>
            )}
          </ul>
        )}

        {/* Footer is always present, so every card ends the same way. */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-200 pt-4">
          {authorTarget ? (
            <Link
              href={`/profile/${authorTarget}`}
              title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
              className={`relative z-10 -ml-1 inline-flex min-w-0 items-center gap-2 rounded-full py-1 pl-1 pr-3 text-[14px] font-medium text-zinc-900 transition-colors [@media(hover:hover)]:hover:bg-white ${FOCUS}`}
            >
              <Avatar src={project.profiles?.avatar_url} label={creatorLabel} />
              <span className="truncate">{creatorLabel}</span>
            </Link>
          ) : (
            <span className="inline-flex min-w-0 items-center gap-2 text-[14px] font-medium text-zinc-700">
              <Avatar label={creatorLabel} />
              <span className="truncate">{creatorLabel}</span>
            </span>
          )}

          {createdAt && (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-zinc-500">
              <CalendarDays size={14} strokeWidth={2} aria-hidden="true" />
              {createdAt}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col rounded-[28px] bg-[#f5f5f7] p-2.5">
      <div className="aspect-[16/10] animate-pulse rounded-[20px] bg-zinc-200 motion-reduce:animate-none" />
      <div className="space-y-3 px-3.5 pb-4 pt-5">
        <div className="h-5 w-3/4 animate-pulse rounded-md bg-zinc-200 motion-reduce:animate-none" />
        <div className="h-4 w-full animate-pulse rounded-md bg-zinc-200/80 motion-reduce:animate-none" />
        <div className="h-4 w-2/3 animate-pulse rounded-md bg-zinc-200/80 motion-reduce:animate-none" />
        <div className="h-8 w-full animate-pulse rounded-full bg-zinc-200/60 motion-reduce:animate-none" />
      </div>
    </div>
  );
}
