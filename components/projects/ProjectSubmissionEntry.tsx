"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useBuildCopy } from "@/lib/build-copy";
import { wipHref, wipRequest, type WipBuild, type BuildOrigin } from "@/lib/wip";
import NewProjectForm from "./ProjectSubmissionForm";
import BuildAttribution from "./BuildAttribution";

type Source = { project: WipBuild; origin: BuildOrigin | null; published: { slug: string } | null };

export default function ProjectSubmissionEntry({ userId }: { userId: string }) {
  const search = useSearchParams();
  const reference = search.get("wip");
  return <SubmissionSource key={`${userId}:${reference || "new"}`} userId={userId} reference={reference} />;
}

function SubmissionSource({ userId, reference }: { userId: string; reference: string | null }) {
  const c = useBuildCopy(); const router = useRouter();
  const [source, setSource] = useState<Source | null>(null);
  const [error, setError] = useState(false); const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (!reference) return;
    let active = true;
    void wipRequest<Source>(`/api/wip/${encodeURIComponent(reference)}`).then(result => {
      if (active) {
        if (result.project.user_id !== userId) setError(true);
        else { setSource(result); setError(false); }
      }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [reference, userId, retry]);

  if (reference && error) return <section role="alert" className="rounded-[28px] border border-zinc-200/80 dark:border-white/10 bg-white dark:bg-[#121215] dark:text-white p-8"><p>{c("loadError")}</p><div className="mt-4 flex flex-wrap gap-4"><button type="button" onClick={() => { setError(false); setRetry(value => value + 1); }} className="min-h-11 font-semibold underline">{c("retry")}</button><Link href="/projects/wip" className="inline-flex min-h-11 items-center gap-2"><ArrowLeft size={16} />{c("back")}</Link></div></section>;
  if (reference && !source) return <p role="status" className="py-16 text-center text-zinc-500 dark:text-zinc-400">{c("loading")}</p>;
  if (source?.published?.slug) return <section className="rounded-[28px] border border-zinc-200/80 dark:border-white/10 bg-white dark:bg-[#121215] dark:text-white p-8"><h2 className="text-2xl font-semibold tracking-tight">{c("publicationTitle")}</h2><Link href={`/projects/${encodeURIComponent(source.published.slug)}`} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white">{c("published")}<ArrowUpRight size={16} /></Link></section>;

  return <>
    {source && <section className="mb-8 rounded-[28px] border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#121215] text-zinc-950 dark:text-white p-6 sm:p-8"><Link href={wipHref(source.project)} className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"><ArrowLeft size={15} />{c("back")}</Link><h2 className="mt-2 text-2xl font-semibold tracking-tight">{c("publicationTitle")}</h2><p className="mb-5 mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{c("publicationHint")}</p>{source.origin && <BuildAttribution origin={source.origin} />}</section>}
    <NewProjectForm userId={userId} initialWip={source?.project} onCancel={() => router.push(source ? wipHref(source.project) : "/projects")} onProjectCreated={() => router.refresh()} />
  </>;
}
