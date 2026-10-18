"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CircuitBoard, LoaderCircle, Users } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { useBuildCopy } from "@/lib/build-copy";
import { authHref } from "@/lib/auth-navigation";
import { wipHref, wipRequest, type BuildOrigin } from "@/lib/wip";
import BuildAttribution from "./BuildAttribution";

type BuildState = { count: number; mine: { id: string; slug?: string } | null; origin: BuildOrigin | null };
const button = "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 px-5 py-3 text-sm font-semibold transition-[background-color,transform] duration-200 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50";

export default function BuildProjectButton({ projectId, slug }: { projectId: string; slug: string }) {
  const { user, loading } = useAuth(); const { locale } = useLocale(); const c = useBuildCopy(); const router = useRouter();
  const [state, setState] = useState<{ key: string; data: BuildState } | null>(null);
  const [busy, setBusy] = useState(false); const [error, setError] = useState(false); const running = useRef(false);
  const key = `${projectId}:${user?.id || "guest"}`;
  const data = state?.key === key ? state.data : null;
  useEffect(() => {
    let active = true;
    void wipRequest<BuildState>(`/api/projects/${projectId}/build`).then(data => { if (active) setState({ key, data }); }).catch(() => {});
    return () => { active = false; };
  }, [projectId, key]);

  async function start() {
    if (running.current) return;
    running.current = true; setBusy(true); setError(false);
    try {
      const result = await wipRequest<{ project: { id: string; slug?: string } }>(`/api/projects/${projectId}/build`, "POST", { locale });
      router.push(wipHref(result.project));
    } catch (reason) {
      if (reason instanceof Error && reason.message === "auth") router.push(authHref(`/projects/${slug}`));
      else setError(true);
    } finally { setBusy(false); running.current = false; }
  }

  return <div className="mb-5 space-y-4">
    {data?.origin && <BuildAttribution origin={data.origin} />}
    <section className="relative overflow-hidden rounded-[28px] border border-black/[0.04] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#121215] p-5 sm:p-6 shadow-sm">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm border border-black/[0.04] dark:border-white/[0.06]"><CircuitBoard size={22} strokeWidth={1.5} aria-hidden="true" /></div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{c("eyebrow")}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-zinc-950 dark:text-white">{c("title")}</h2>
      <p className="mb-5 mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{c("intro")}</p>
      {data?.mine ? <Link className={button} href={wipHref(data.mine)}>{c("resume")}<ArrowUpRight size={16} /></Link> : !loading && (!user || user.is_anonymous) ? <Link className={button} href={authHref(`/projects/${slug}`)}>{c("login")}<ArrowUpRight size={16} /></Link> : <button type="button" className={button} disabled={busy || loading} onClick={() => void start()}>{busy && <LoaderCircle size={16} className="animate-spin motion-reduce:animate-none" />}{c(busy ? "creating" : "start")}{!busy && <ArrowUpRight size={16} />}</button>}
      <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{c("private")}</p>
      {!!data?.count && <div className="mt-5 border-t border-zinc-200 dark:border-white/[0.08] pt-4"><p className="flex items-start gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"><Users size={15} className="shrink-0" />{data.count === 1 ? c("countOne") : `${data.count.toLocaleString(locale === "en" ? "en-GB" : "ro-RO")} ${c("countMany")}`}</p><p className="mt-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">{c("countHint")}</p></div>}
      {error && <p role="alert" className="mt-3 text-sm text-rose-700 dark:text-rose-300 ">{c("error")}</p>}
    </section>
  </div>;
}
