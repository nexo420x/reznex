"use client";

import Link from "next/link";
import { GitBranch, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useBuildCopy } from "@/lib/build-copy";
import { useContentTranslations } from "@/lib/use-content-translations";
import type { BuildOrigin } from "@/lib/wip";

export default function BuildAttribution({ origin }: { origin: BuildOrigin }) {
  const c = useBuildCopy();
  const { locale } = useLocale();
  const translations = useContentTranslations("projects", origin.id ? [origin.id] : [], locale);
  const title = (origin.id && translations[origin.id]?.title) || origin.title;
  return <div className="flex items-start gap-3 rounded-2xl border border-zinc-200/70 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-4 text-sm text-zinc-900 dark:text-zinc-100">
    <GitBranch size={18} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
    <div className="min-w-0">
      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{c("origin")}</p>
      {origin.slug ? <Link href={`/projects/${encodeURIComponent(origin.slug)}`} className="mt-1 inline-flex items-center gap-1 font-semibold text-zinc-900 dark:text-white underline-offset-4 hover:underline"><span className="break-words">{title}</span><ArrowUpRight size={14} className="shrink-0" /></Link> : <><p className="mt-1 break-words font-semibold">{title}</p><p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{c("unavailable")}</p></>}
      {origin.author && <p className="mt-1 break-words text-xs text-zinc-500 dark:text-zinc-400">{c("by")} @{origin.author}</p>}
    </div>
  </div>;
}
