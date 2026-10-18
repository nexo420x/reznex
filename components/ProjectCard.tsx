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
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-400">
        <CircuitBoard size={26} strokeWidth={1.5} aria-hidden="true" />
        <span className="hidden text-[13px] font-medium sm:block">
          {locale === "en" ? "No image" : "Fără imagine"}
        </span>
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
        className="h-5 w-5 shrink-0 rounded-full object-cover sm:h-6 sm:w-6"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-300 dark:bg-zinc-800 text-[10px] font-semibold uppercase text-zinc-700 dark:text-zinc-300 sm:h-6 sm:w-6 sm:text-[11px]"
    >
      {label.replace(/^maker\s*#?/i, "").charAt(0) || "R"}
    </span>
  );
}

/**
 * One component, two layouts:
 * - phones: a compact row (square thumbnail + title + meta), ~130px tall
 * - sm and up: the full card (16:10 cover, description, components, footer)
 */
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
        "group relative flex h-full flex-row gap-3 rounded-[22px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] p-2",
        "sm:flex-col sm:gap-0 sm:rounded-[28px] sm:p-2.5",
        "transition-[transform,background-color,border-color] duration-200 ease-out active:scale-[0.985] active:duration-75",
        "[@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#18181c] dark:[@media(hover:hover)]:hover:border-white/[0.14]",
      ].join(" ")}
    >
      {/* Cover */}
      <div className="relative aspect-square w-[6.75rem] shrink-0 self-start overflow-hidden rounded-[16px] bg-zinc-200 dark:bg-zinc-800 sm:aspect-[16/10] sm:w-full sm:self-auto sm:rounded-[20px]">
        <ImageWithFallback src={project.image_url} alt={project.title || ""} />
        {project.category && (
          <span className="absolute left-3 top-3 hidden rounded-full bg-white/75 dark:bg-black/75 px-3 py-1 text-[12px] font-semibold text-zinc-900 dark:text-zinc-100 backdrop-blur-md sm:block dark:border dark:border-white/10 [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-black">
            {categoryLabel(locale, project.category)}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5 pr-1.5 sm:px-3.5 sm:pb-3 sm:pt-4">
        {project.category && (
          <p className="text-[12px] font-semibold text-zinc-500 dark:text-zinc-400 sm:hidden">
            {categoryLabel(locale, project.category)}
          </p>
        )}

        <h3 className="mt-0.5 line-clamp-2 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-zinc-950 dark:text-zinc-50 sm:mt-0 sm:line-clamp-none sm:text-[19px] sm:tracking-[-0.02em] sm:[text-wrap:balance]">
          {/* Stretched link: the whole card is clickable, the author link stays separate. */}
          <Link
            href={href}
            className="after:absolute after:inset-0 after:rounded-[22px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-zinc-950 dark:focus-visible:after:ring-white focus-visible:after:ring-offset-2 sm:after:rounded-[28px]"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1.5 hidden min-h-[2.9em] text-[15px] leading-[1.45] text-zinc-600 dark:text-zinc-400 sm:line-clamp-2">
          {project.description}
        </p>

        {visibleTags.length > 0 && (
          <ul className="mt-4 hidden flex-wrap items-center gap-1.5 sm:flex" aria-label={tr("Componente", "Components")}>
            {visibleTags.map((tag, i) => (
              <li
                key={`${tag}-${i}`}
                className="max-w-[10rem] truncate rounded-full bg-white dark:bg-[#1a1a20] px-2.5 py-1 text-[12px] font-medium text-zinc-700 dark:text-zinc-300 dark:border dark:border-white/5"
              >
                {tag}
              </li>
            ))}
            {hiddenCount > 0 && <li className="px-1 text-[12px] font-medium text-zinc-500 dark:text-zinc-400">+{hiddenCount}</li>}
          </ul>
        )}

        {hasMeta && (
          <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium text-zinc-500 dark:text-zinc-400 sm:mt-4 sm:gap-x-4 sm:gap-y-1.5 sm:text-[13px]">
            {difficulty && (
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${DIFFICULTY_DOT[difficulty] || "bg-zinc-400"}`}
                />
                <Gauge size={14} strokeWidth={2} aria-hidden="true" className="hidden sm:block" />
                {difficultyLabel(locale, difficulty)}
              </li>
            )}
            {duration && (
              <li className="inline-flex items-center gap-1">
                <Clock size={13} strokeWidth={2} aria-hidden="true" />
                {duration}
              </li>
            )}
            {hasCode && (
              <li className="inline-flex items-center gap-1">
                <Code2 size={13} strokeWidth={2} aria-hidden="true" />
                <span className="sm:hidden">{tr("Cod", "Code")}</span>
                <span className="hidden sm:inline">{tr("Cod inclus", "Code included")}</span>
              </li>
            )}
          </ul>
        )}

        {/* Footer is always present, so every card ends the same way. */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2.5 sm:border-t sm:border-zinc-200 dark:sm:border-white/[0.08] sm:pt-4">
          {authorTarget ? (
            <Link
              href={`/profile/${authorTarget}`}
              title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
              className={`relative z-10 -ml-1 inline-flex min-w-0 items-center gap-1.5 rounded-full py-0.5 pl-1 pr-2 text-[13px] font-medium text-zinc-900 dark:text-zinc-200 transition-colors sm:gap-2 sm:py-1 sm:pr-3 sm:text-[14px] [@media(hover:hover)]:hover:bg-white dark:[@media(hover:hover)]:hover:bg-zinc-800/60 ${FOCUS}`}
            >
              <Avatar src={project.profiles?.avatar_url} label={creatorLabel} />
              <span className="truncate">{creatorLabel}</span>
            </Link>
          ) : (
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300 sm:gap-2 sm:text-[14px]">
              <Avatar label={creatorLabel} />
              <span className="truncate">{creatorLabel}</span>
            </span>
          )}

          {createdAt && (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-zinc-500 dark:text-zinc-400 sm:text-[13px]">
              <CalendarDays size={14} strokeWidth={2} aria-hidden="true" className="hidden sm:block" />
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
    <div
      aria-hidden="true"
      className="flex h-full flex-row gap-3 rounded-[22px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.06] p-2 sm:flex-col sm:gap-0 sm:rounded-[28px] sm:p-2.5"
    >
      <div className="aspect-square w-[6.75rem] shrink-0 animate-pulse rounded-[16px] bg-zinc-200 dark:bg-zinc-800 motion-reduce:animate-none sm:aspect-[16/10] sm:w-full sm:rounded-[20px]" />
      <div className="min-w-0 flex-1 space-y-2.5 py-1 pr-1.5 sm:space-y-3 sm:px-3.5 sm:pb-4 sm:pt-5">
        <div className="h-3 w-1/4 animate-pulse rounded-md bg-zinc-200/80 dark:bg-zinc-800/80 motion-reduce:animate-none sm:hidden" />
        <div className="h-4 w-3/4 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800 motion-reduce:animate-none sm:h-5" />
        <div className="h-3 w-1/2 animate-pulse rounded-md bg-zinc-200/80 dark:bg-zinc-800/80 motion-reduce:animate-none sm:hidden" />
        <div className="hidden h-4 w-full animate-pulse rounded-md bg-zinc-200/80 dark:bg-zinc-800/80 motion-reduce:animate-none sm:block" />
        <div className="hidden h-4 w-2/3 animate-pulse rounded-md bg-zinc-200/80 dark:bg-zinc-800/80 motion-reduce:animate-none sm:block" />
        <div className="hidden h-8 w-full animate-pulse rounded-full bg-zinc-200/60 dark:bg-zinc-800/60 motion-reduce:animate-none sm:block" />
      </div>
    </div>
  );
}