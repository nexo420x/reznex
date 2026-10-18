"use client";
/* Private images require cookies and cannot use the public image optimizer. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, CircuitBoard, LockKeyhole, Wrench, MessageCircle, Check, GitBranch } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useAuth } from "@/context/AuthContext";
import { useWipCopy } from "@/lib/wip-copy";
import { wipRequest, wipImage, wipMaterials, wipHref, type WipBuild as WipProject } from "@/lib/wip";
import { useBuildCopy } from "@/lib/build-copy";
import HeroTraces from "@/components/HeroTraces";
import { useContentTranslations } from "@/lib/use-content-translations";
import { WIP_BUTTON } from "@/components/wip/WipShell";

export default function WipFeed() {
  const c = useWipCopy();
  const buildCopy = useBuildCopy();
  const { locale } = useLocale();
  const { user, loading: authLoading } = useAuth();
  const canRead = !authLoading && !!user && !user.is_anonymous;
  const [mine, setMine] = useState(false);
  const [page, setPage] = useState(0);
  const [retry, setRetry] = useState(0);
  const [projects, setProjects] = useState<WipProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const translations = useContentTranslations("wip_projects", projects.map(p => p.id), locale);
  useEffect(() => {
    if (!canRead) return;
    let active = true;
    void wipRequest<{ projects: WipProject[]; hasMore: boolean }>(`/api/wip?mine=${mine ? 1 : 0}&page=${page}`).then(result => {
      if (!active) return;
      setError(false);
      setProjects(current => page === 0 ? result.projects : Array.from(new Map([...current, ...result.projects].map(p => [p.id, p])).values()));
      setHasMore(result.hasMore);
    }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [canRead, mine, page, retry]);

  return <>
    <header className="relative isolate mb-10 overflow-hidden rounded-[32px] bg-white dark:bg-[#121215] px-6 py-10 text-center shadow-[0_16px_60px_rgba(24,24,27,0.035)] ring-1 ring-black/[0.03] dark:ring-white/[0.08] sm:mb-12 sm:rounded-[40px] sm:px-12 sm:py-14">
      <HeroTraces />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#facc15]/10 blur-3xl" />
      <div className="relative mx-auto max-w-3xl">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/[0.06] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" />REZNEX · WORK IN PROGRESS</p>
        <h1 className="text-[clamp(2.3rem,5.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] [text-wrap:balance]">{c("title")}</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg dark:text-zinc-400">{c("intro")}</p>
        <Link href="/projects/wip/new" className={`${WIP_BUTTON} mt-7`}><Plus size={17} className="text-[#facc15]" />{c("new")}</Link>
        <div className="mx-auto mt-8 flex max-w-lg flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-zinc-100 dark:border-white/[0.08] pt-6 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-2"><Wrench size={15} className="text-amber-700 dark:text-amber-300 " />{c("prototypes")}</span>
          <span className="inline-flex items-center gap-2"><MessageCircle size={15} />{c("feedback")}</span>
          <span className="inline-flex items-center gap-2"><Check size={15} />{c("timeline")}</span>
        </div>
      </div>
    </header>
    {canRead ? <>
    <div className="mb-7 flex gap-2" role="group" aria-label={c("projects")}>
      {[false, true].map(value => <button type="button" key={String(value)} aria-pressed={mine === value} onClick={() => { if (mine !== value) { setLoading(true); setError(false); setProjects([]); setPage(0); setMine(value); } }} className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${mine === value ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950" : "bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-white/10"}`}>{c(value ? "mine" : "community")}</button>)}
    </div>
    {error && <div role="alert" className="mb-6 rounded-2xl bg-amber-50 p-5 text-sm dark:bg-amber-950/30 ">{c("error")} <button onClick={() => { setLoading(true); setError(false); setRetry(r => r + 1); }} className="ml-2 underline">{c("retry")}</button></div>}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map(project => {
        const copy = translations[project.id] || {};
        const photo = project.wip_photos?.[0];
        const components = wipMaterials(copy.materials || project.materials);
        return <Link href={wipHref(project)} key={project.id} className="group flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-white dark:bg-[#121215] ring-1 ring-black/[0.04] dark:ring-white/[0.08] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(0,0,0,0.07)] focus-visible:outline-2 focus-visible:outline-offset-4">
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#f1f1f4] dark:bg-[#18181b]">
            {photo ? <img src={wipImage(photo.id)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none" /> : <CircuitBoard size={58} strokeWidth={1} className="text-zinc-300" aria-hidden="true" />}
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-[#18181b]/95 dark:text-white dark:border dark:border-white/10 px-3 py-1.5 text-xs font-semibold shadow-sm">{project.visibility === "draft" && <LockKeyhole size={12} />}{c(project.visibility === "draft" ? "draft" : project.status)}</span>
          </div>
          <div className="flex flex-1 flex-col p-6"><p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{project.category === "Other" ? c("other") : project.category === "Robotics" ? c("robotics") : project.category}</p><h2 className="mt-2 break-words text-xl font-semibold tracking-tight">{copy.title || project.title}</h2><p className="mt-2 line-clamp-3 break-words text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{copy.description || project.description}</p>
            {project.origin_title && <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 dark:text-amber-300 "><GitBranch size={14} aria-hidden="true" />{buildCopy("publicationTitle")}</span>}
            {!!components.length && <ul aria-label={c("materials")} className="mt-4 flex flex-wrap gap-1.5">{components.slice(0, 3).map(item => <li key={item} className="max-w-full truncate rounded-lg bg-[#f5f5f7] dark:bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">{item}</li>)}{components.length > 3 && <li className="rounded-lg bg-[#f5f5f7] dark:bg-white/[0.06] px-2.5 py-1.5 text-xs text-zinc-500 dark:text-zinc-400" aria-label={`${components.length - 3} ${c("moreComponents")}`}>+{components.length - 3}</li>}</ul>}
            <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-zinc-500 dark:text-zinc-400"><span>{c("updated")} {new Date(project.updated_at).toLocaleDateString(locale === "en" ? "en-GB" : "ro-RO")}</span><ArrowRight size={17} className="text-zinc-900 dark:text-white" /></div></div>
        </Link>;
      })}
      {loading && Array.from({ length: projects.length ? 1 : 3 }, (_, i) => <div key={i} aria-label={c("loading")} role="status" className="h-80 animate-pulse rounded-[28px] bg-zinc-100 motion-reduce:animate-none dark:bg-zinc-800" />)}
    </div>
    {!loading && !error && !projects.length && <section className="rounded-[32px] bg-white dark:bg-[#121215] dark:border dark:border-white/[0.08] px-6 py-16 text-center"><CircuitBoard className="mx-auto mb-5 text-zinc-400" size={34} /><h2 className="text-2xl font-semibold tracking-tight">{c("empty")}</h2><p className="mx-auto mt-3 max-w-md leading-relaxed text-zinc-500 dark:text-zinc-400">{c("emptyHint")}</p><Link href="/projects/wip/new" className={`${WIP_BUTTON} mt-6`}>{c("new")}</Link></section>}
    {hasMore && !loading && !error && <div className="mt-9 text-center"><button className={WIP_BUTTON} onClick={() => { setLoading(true); setPage(value => value + 1); }}>{c("more")}</button></div>}
    </> : <>
      <section aria-label={c("publicIntro")} className="mb-8 grid gap-6 sm:grid-cols-3">
        {([['photos', 'publicPhotos'], ['materials', 'publicComponents'], ['timeline', 'publicJournal']] as const).map(([title, description]) => <article key={title} className="rounded-3xl bg-white dark:bg-[#121215] p-6 ring-1 ring-black/[0.04] dark:ring-white/[0.08]"><h2 className="text-lg font-semibold tracking-tight">{c(title)}</h2><p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c(description)}</p></article>)}
      </section>
      <section className="rounded-[28px] bg-zinc-100 dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-6 sm:p-8"><h2 className="text-xl font-semibold tracking-tight">{c("loginTitle")}</h2><p className="mb-5 mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{c("loginHint")}</p><Link href="/login?next=%2Fprojects%2Fwip" className={WIP_BUTTON}>{c("login")}<ArrowRight size={16} /></Link></section>
    </>}
  </>;
}
