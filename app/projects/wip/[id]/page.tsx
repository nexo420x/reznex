"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CircuitBoard, LockKeyhole, Pencil, Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { useConfirm } from "@/components/ConfirmDialog";
import { useWipCopy } from "@/lib/wip-copy";
import { wipRequest, wipHref, type WipProject, type WipUpdate, type WipPhoto, type WipBuild, type BuildOrigin } from "@/lib/wip";
import { prefetchContentTranslation, prefetchContentTranslations, useContentTranslations } from "@/lib/use-content-translations";
import WipForm from "@/components/wip/WipForm";
import WipPhotos from "@/components/wip/WipPhotos";
import { WIP_BUTTON, WIP_INPUT } from "@/components/wip/WipShell";
import WipBuildPlan from "@/components/wip/WipBuildPlan";
import BuildAttribution from "@/components/projects/BuildAttribution";

type Detail = { project: WipBuild; origin: BuildOrigin | null; published: { slug: string } | null; updates: WipUpdate[]; photos: WipPhoto[]; author: string | null; hasMore: boolean };
export default function WipDetail() {
  const { id: reference } = useParams<{ id: string }>();
  return <WipDetailContent key={reference} reference={reference} />;
}

function WipDetailContent({ reference }: { reference: string }) {
  const router = useRouter(); const { user } = useAuth(); const { locale } = useLocale(); const c = useWipCopy(); const confirm = useConfirm();
  const [data, setData] = useState<Detail | null>(null); const [error, setError] = useState(false);
  const id = data?.project.id || "";
  const [editing, setEditing] = useState(false); const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false); const [notice, setNotice] = useState<"saved" | "updateSaved" | "saveError" | "deleteError" | null>(null);
  const [original, setOriginal] = useState(false); const requestId = useRef<string | null>(null); const mounted = useRef(true);
  const [addingPhotos, setAddingPhotos] = useState<string | null>(null);
  const [translationRevision, setTranslationRevision] = useState(0);
  const translations = useContentTranslations("wip_projects", data ? [data.project.id] : [], original ? "ro" : locale, `${data?.project.updated_at}:${translationRevision}`);
  const updateTranslations = useContentTranslations("wip_updates", data?.updates.map(u => u.id) || [], original ? "ro" : locale, String(translationRevision));
  async function load() {
    try {
      const result = await wipRequest<Detail>(`/api/wip/${encodeURIComponent(reference)}`);
      if (mounted.current) { setData(result); setError(false); }
      if (mounted.current && result.project.slug && result.project.slug !== reference) router.replace(wipHref(result.project), { scroll: false });
    } catch { if (mounted.current) setError(true); }
  }
  useEffect(() => {
    let active = true;
    mounted.current = true;
    void wipRequest<Detail>(`/api/wip/${encodeURIComponent(reference)}`).then(result => {
      if (active) {
        setData(result); setError(false);
        if (result.project.slug && result.project.slug !== reference) router.replace(wipHref(result.project), { scroll: false });
      }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; mounted.current = false; };
  }, [reference, router]);
  async function postUpdate(event: React.FormEvent) {
    event.preventDefault(); if (busy) return; setBusy(true); setNotice(null);
    try {
      requestId.current ||= crypto.randomUUID();
      const result = await wipRequest<{ update: WipUpdate }>(`/api/wip/${id}`, "POST", { id: requestId.current, body });
      requestId.current = null; setBody(""); setNotice("updateSaved"); setAddingPhotos(result.update.id);
      if (data?.project.visibility === "members") void prefetchContentTranslation("wip_updates", result.update.id).then(() => setTranslationRevision(value => value + 1));
      await load();
    } catch { setNotice("saveError"); } finally { setBusy(false); }
  }
  async function loadMore() {
    if (!data || busy) return; setBusy(true);
    try {
      const result = await wipRequest<Detail>(`/api/wip/${id}?before=${data.updates[data.updates.length - 1].id}`);
      setData(current => current ? { ...current, updates: [...current.updates, ...result.updates], photos: Array.from(new Map([...current.photos, ...result.photos].map(photo => [photo.id, photo])).values()), hasMore: result.hasMore } : result);
    } catch { setNotice("saveError"); } finally { setBusy(false); }
  }
  async function translateSharedProject(saved: WipProject, includeJournal: boolean) {
    await prefetchContentTranslation("wip_projects", saved.id);
    if (mounted.current) setTranslationRevision(value => value + 1);
    if (!includeJournal) return;
    let before = "";
    try {
      do {
        const page = await wipRequest<Detail>(`/api/wip/${saved.id}${before ? `?before=${before}` : ""}`);
        await prefetchContentTranslations("wip_updates", page.updates.map(update => update.id));
        await prefetchContentTranslations("wip_photos", page.photos.filter(photo => photo.caption).map(photo => photo.id));
        if (mounted.current) setTranslationRevision(value => value + 1);
        before = page.hasMore && page.updates.length ? page.updates[page.updates.length - 1].id : "";
      } while (before);
    } catch { /* The original remains readable; source access is checked on every request. */ }
  }
  async function shareProject() {
    if (!data || busy) return;
    setBusy(true); setNotice(null);
    try {
      const result = await wipRequest<{ project: WipProject }>(`/api/wip/${id}`, "PATCH", { ...data.project, visibility: "members" });
      setData(current => current ? { ...current, project: result.project } : current);
      setNotice("saved");
      void translateSharedProject(result.project, true);
    } catch { setNotice("saveError"); } finally { setBusy(false); }
  }
  async function remove(updateId?: string) {
    if (busy) return;
    const confirmed = await confirm({
      description: c(updateId ? "confirmUpdate" : "confirmProject"),
      tone: "danger",
    });
    if (!confirmed) return;
    setBusy(true); setNotice(null);
    try { await wipRequest(`/api/wip/${id}${updateId ? `/updates/${updateId}` : ""}`, "DELETE"); if (updateId) await load(); else router.replace("/projects/wip"); }
    catch { setNotice("deleteError"); } finally { setBusy(false); }
  }
  if (error) return <div role="alert" className="rounded-[28px] bg-white p-8 dark:bg-zinc-900"><p>{c("missing")}</p><button className={`${WIP_BUTTON} mt-5`} onClick={() => void load()}>{c("retry")}</button></div>;
  if (!data || data.project.id !== id) return <p role="status" className="py-16 text-center text-zinc-500 dark:text-zinc-400">{c("loading")}</p>;
  const { project } = data; const owner = user?.id === project.user_id; const shared = project.visibility === "members";
  const translated = translations[project.id] || {};
  const date = (value: string) => new Date(value).toLocaleDateString(locale === "en" ? "en-GB" : "ro-RO", { day: "numeric", month: "short", year: "numeric" });
  const gallery = data.photos.filter(photo => !photo.update_id);
  if (editing && owner) return <div className="mx-auto max-w-3xl">
    <h1 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">{c("editTitle")}</h1>
    <p className="mb-7 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c("editPhotosHint")}</p>
    <WipForm project={project} photos={gallery} onPhotosChange={photos => setData(current => current ? { ...current, photos: [...current.photos.filter(photo => photo.update_id !== null), ...photos] } : current)} onCancel={() => setEditing(false)} onSaved={saved => { setData(current => current ? { ...current, project: saved } : current); setEditing(false); setNotice("saved"); if (saved.visibility === "members") void translateSharedProject(saved, project.visibility === "draft"); }} />
  </div>;
  return <>
    <Link href="/projects/wip" className="mb-7 inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"><ArrowLeft size={15} />{c("back")}</Link>
    <section aria-label={c("photos")} className="mb-8 overflow-hidden rounded-[28px] bg-white dark:bg-[#121215] p-3 ring-1 ring-black/[0.04] dark:ring-white/[0.08] sm:rounded-[32px] sm:p-4">
      {gallery.length ? <WipPhotos featured projectId={id} photos={gallery} editable={false} shared={shared} translationVersion={translationRevision} onChange={() => {}} /> : <div className="flex min-h-48 flex-col items-center justify-center gap-4 rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] px-6 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400"><CircuitBoard size={44} strokeWidth={1} className="text-zinc-400" /><p>{c("noPhotos")}</p>{owner && <button type="button" onClick={() => setEditing(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 font-medium text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"><Plus size={15} />{c("addPhotos")}</button>}</div>}
    </section>
    <header className="mb-9">
      {data.origin && <div className="mb-5"><BuildAttribution origin={data.origin} /></div>}
      <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold"><span className="rounded-full bg-[#fff2bd] dark:bg-yellow-500/20 dark:text-yellow-300 px-3 py-1.5">{c(project.status)}</span><span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] px-3 py-1.5">{!shared && <LockKeyhole size={12} />}{c(shared ? "members" : "draft")}</span></div>
      <h1 className="max-w-4xl break-words text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.04em]">{translated.title || project.title}</h1>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-zinc-500 dark:text-zinc-400"><span>{c("author")}: {owner ? c("you") : data.author || c("unknownAuthor")}</span><span>{date(project.updated_at)}</span>{owner && <button onClick={() => setEditing(!editing)} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white dark:bg-[#18181b] px-4 text-zinc-900 dark:text-white ring-1 ring-zinc-200 dark:ring-white/[0.08]"><Pencil size={14} />{c(editing ? "cancel" : "edit")}</button>}{locale === "en" && <button onClick={() => setOriginal(v => !v)} className="underline underline-offset-4">{c(original ? "english" : "original")}</button>}</div>
    </header>
    {!shared && <div className="mb-6 flex flex-col items-start gap-4 rounded-2xl bg-amber-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:bg-amber-950/30 "><p className="max-w-xl text-sm leading-relaxed text-amber-950 dark:text-amber-300 ">{c("draftHint")}</p>{owner && <button type="button" disabled={busy} onClick={() => void shareProject()} className={`${WIP_BUTTON} shrink-0`}>{c(busy ? "saving" : "share")}</button>}</div>}
    {notice && <p role="status" className={`mb-5 rounded-2xl p-4 text-sm ${notice.endsWith("Error") ? "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300 " : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300 "}`}>{c(notice)}</p>}
    <div className="grid items-start gap-7 lg:grid-cols-[1fr_300px]">
      <div className="min-w-0 space-y-7">
        <section className="rounded-[28px] bg-white dark:bg-[#121215] p-6 dark:border dark:border-white/[0.08] sm:p-8"><h2 className="mb-4 text-xl font-semibold tracking-tight">{c("description")}</h2><p className="whitespace-pre-wrap break-words leading-7 text-zinc-600 dark:text-zinc-400">{translated.description || project.description}</p></section>
        <WipBuildPlan key={`${project.id}:${project.materials}`} project={project} owner={!!owner} translations={original ? {} : translated} published={data.published} onSaved={(saved, labelsChanged) => {
          setData(current => current ? { ...current, project: saved } : current);
          if (labelsChanged && saved.visibility === "members") void translateSharedProject(saved, false);
        }} />
        <section aria-labelledby="wip-timeline"><h2 id="wip-timeline" className="mb-5 text-2xl font-semibold tracking-tight">{c("timeline")}</h2>
          {owner && <form onSubmit={postUpdate} className="mb-7 rounded-[28px] bg-white dark:bg-[#121215] p-6 dark:border dark:border-white/[0.08]"><label className="block text-sm font-semibold" htmlFor="wip-update">{c("postUpdate")}</label><textarea id="wip-update" value={body} onChange={event => { setBody(event.target.value); requestId.current = null; }} required minLength={5} maxLength={4000} rows={4} placeholder={c("updateHint")} disabled={busy} className={WIP_INPUT} /><button className={`${WIP_BUTTON} mt-4`} disabled={busy}><Plus size={16} />{c(busy ? "saving" : "postUpdate")}</button></form>}
          {!data.updates.length && <div className="rounded-[28px] border border-dashed border-zinc-200 dark:border-white/[0.1] p-7"><p className="font-medium">{c("noUpdates")}</p><p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{c("noUpdatesHint")}</p></div>}
          <div className="space-y-5">{data.updates.map(update => <article key={update.id} className="relative rounded-[28px] bg-white dark:bg-[#121215] p-6 dark:border dark:border-white/[0.08] sm:p-8"><div className="mb-4 flex items-center justify-between gap-3"><time dateTime={update.created_at} className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{date(update.created_at)}</time>{owner && <button disabled={busy} onClick={() => void remove(update.id)} aria-label={c("deleteUpdate")} className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/30 dark:hover:text-rose-300 "><Trash2 size={15} /></button>}</div><p className="mb-5 whitespace-pre-wrap break-words leading-7 text-zinc-700 dark:text-zinc-200">{updateTranslations[update.id]?.body || update.body}</p><WipPhotos projectId={id} updateId={update.id} photos={data.photos.filter(p => p.update_id === update.id)} editable={owner && addingPhotos === update.id} shared={shared} translationVersion={translationRevision} onChange={photos => setData(current => current ? { ...current, photos: [...current.photos.filter(p => p.update_id !== update.id), ...photos] } : current)} />{owner && addingPhotos !== update.id && <button className="mt-3 min-h-10 text-sm font-medium underline underline-offset-4" onClick={() => setAddingPhotos(update.id)}>{c("addPhotos")}</button>}</article>)}</div>
          {data.hasMore && <button disabled={busy} onClick={() => void loadMore()} className={`${WIP_BUTTON} mt-6`}>{c("more")}</button>}
        </section>
      </div>
      <aside className="space-y-5 lg:sticky lg:top-28">
        <div className="rounded-[28px] bg-[#f1f1f4] dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-6"><p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{c("category")}</p><p className="mt-2 font-semibold">{project.category === "Other" ? c("other") : project.category === "Robotics" ? c("robotics") : project.category}</p>{project.next_step && <><h2 className="mb-2 mt-6 text-sm font-semibold">{c("next")}</h2><p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{translated.next_step || project.next_step}</p></>}{project.repository_url && <a href={project.repository_url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">{c("openRepository")}<ArrowUpRight size={16} /></a>}</div>
        {owner && <button disabled={busy} onClick={() => void remove()} className="min-h-11 rounded-full px-4 text-sm text-zinc-500 hover:bg-rose-50 hover:text-rose-700 dark:text-zinc-400 dark:hover:bg-rose-950/30 dark:hover:text-rose-300 ">{c("deleteProject")}</button>}
      </aside>
    </div>
  </>;
}
