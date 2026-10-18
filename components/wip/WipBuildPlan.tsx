"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, ListChecks, Pencil, Plus, Trash2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useBuildCopy } from "@/lib/build-copy";
import { BUILD_STEPS, wipMaterials, wipRequest, type BuildStep, type WipBuild } from "@/lib/wip";
import { WIP_BUTTON, WIP_INPUT } from "./WipShell";

const iconButton = "flex min-h-11 min-w-11 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline-2 disabled:opacity-30";

export default function WipBuildPlan({ project, owner, translations, published, onSaved }: {
  project: WipBuild; owner: boolean; translations: Record<string, string>;
  published: { slug: string } | null; onSaved: (project: WipBuild, labelsChanged: boolean) => void;
}) {
  const c = useBuildCopy(); const { locale } = useLocale();
  const components = wipMaterials(project.materials);
  const translatedComponents = wipMaterials(translations.materials || project.materials);
  const savedOwned = (project.owned_components || []).filter(name => components.includes(name));
  const [steps, setSteps] = useState<BuildStep[]>(project.build_steps || []);
  const [owned, setOwned] = useState<string[]>(savedOwned);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false); const working = useRef(false);
  const [notice, setNotice] = useState<"saved" | "saveError" | "conflict" | null>(null);
  const [version, setVersion] = useState(project.updated_at);
  const dirty = JSON.stringify(steps) !== JSON.stringify(project.build_steps || []) || JSON.stringify(owned) !== JSON.stringify(savedOwned);
  const shownSteps = owner ? steps : project.build_steps || [];
  const shownOwned = owner ? owned : savedOwned;
  const done = shownSteps.filter(step => step.done).length;

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function reset() {
    setSteps(project.build_steps || []); setOwned(savedOwned); setVersion(project.updated_at); setEditing(false); setNotice(null);
  }
  function move(index: number, direction: number) {
    setSteps(current => {
      const next = [...current];
      [next[index], next[index + direction]] = [next[index + direction], next[index]];
      return next;
    });
  }
  function stepTitle(step: BuildStep, index: number) {
    const preset = BUILD_STEPS.find(pair => pair.some(title => title === step.title));
    if (preset) return preset[locale === "en" ? 1 : 0];
    if (locale !== "en") return step.title;
    const original = project.build_steps?.[index];
    return original?.id === step.id && original.title === step.title ? translations[`step_${index}`] || step.title : step.title;
  }
  async function save() {
    if (working.current) return;
    working.current = true; setBusy(true); setNotice(null);
    const labelsChanged = JSON.stringify(steps.map(step => step.title)) !== JSON.stringify((project.build_steps || []).map(step => step.title));
    try {
      const result = await wipRequest<{ project: WipBuild }>(`/api/wip/${project.id}/plan`, "PUT", {
        steps, owned: owned.filter(name => components.includes(name)), version: dirty ? version : project.updated_at,
      });
      setSteps(result.project.build_steps || []); setOwned(result.project.owned_components || []);
      setVersion(result.project.updated_at); setEditing(false); setNotice("saved");
      onSaved(result.project, labelsChanged);
    } catch (error) { setNotice(error instanceof Error && error.message === "conflict" ? "conflict" : "saveError"); }
    finally { working.current = false; setBusy(false); }
  }
  function beginChange() {
    if (!dirty) setVersion(project.updated_at);
    setNotice(null);
  }

  return <div className="space-y-5">
    <section className="overflow-hidden rounded-[28px] bg-white dark:bg-[#121215] ring-1 ring-black/[0.04] dark:ring-white/[0.08]">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><ListChecks size={24} strokeWidth={1.5} className="mb-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" /><h2 className="text-xl font-semibold tracking-tight">{c("plan")}</h2></div>
          {owner && <button type="button" disabled={busy} onClick={() => setEditing(value => !value)} aria-expanded={editing} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/[0.06] px-4 text-xs font-semibold focus-visible:outline-2"><Pencil size={14} />{c("customize")}</button>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c("planHint")}</p>
        <div className="mt-5 flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400"><span>{done} / {shownSteps.length} {c("complete")}</span><span className="tabular-nums">{shownSteps.length ? Math.round(done / shownSteps.length * 100) : 0}%</span></div>
        <div role="progressbar" aria-label={c("plan")} aria-valuemin={0} aria-valuemax={shownSteps.length || 1} aria-valuenow={done} className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"><div className="h-full origin-left rounded-full bg-[#c8f044] transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `scaleX(${shownSteps.length ? done / shownSteps.length : 0})` }} /></div>
      </div>
      <ol className="divide-y divide-zinc-100 dark:divide-white/[0.06] border-t border-zinc-100 dark:border-white/[0.06] px-6 sm:px-8">
        {shownSteps.map((step, index) => <li key={step.id} className="py-3">
          <div className="flex items-center gap-3">
            <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3">
              {owner ? <input type="checkbox" checked={step.done} disabled={busy} onChange={event => { beginChange(); setSteps(current => current.map(item => item.id === step.id ? { ...item, done: event.target.checked } : item)); }} aria-label={stepTitle(step, index)} className="h-5 w-5 shrink-0 accent-zinc-950" /> : <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${step.done ? "bg-[#c8f044]" : "border border-zinc-300 dark:border-white/10 "}`}>{step.done && <Check size={13} />}</span>}
              <span className={`break-words text-sm leading-relaxed ${step.done ? "text-zinc-500 dark:text-zinc-400 " : "font-medium text-zinc-900 dark:text-white"}`}>{stepTitle(step, index)}</span>
            </label>
          </div>
          {editing && owner && <div className="mb-2 pl-8">
            <input aria-label={`${c("step")} ${index + 1}`} maxLength={180} value={step.title} disabled={busy} onChange={event => { beginChange(); setSteps(current => current.map(item => item.id === step.id ? { ...item, title: event.target.value } : item)); }} className={WIP_INPUT} />
            <div className="mt-1 flex justify-end"><button type="button" disabled={busy || index === 0} aria-label={c("up")} onClick={() => { beginChange(); move(index, -1); }} className={iconButton}><ArrowUp size={16} /></button><button type="button" disabled={busy || index === steps.length - 1} aria-label={c("down")} onClick={() => { beginChange(); move(index, 1); }} className={iconButton}><ArrowDown size={16} /></button><button type="button" disabled={busy} aria-label={c("removeStep")} onClick={() => { beginChange(); setSteps(current => current.filter(item => item.id !== step.id)); }} className={iconButton}><Trash2 size={16} /></button></div>
          </div>}
        </li>)}
      </ol>
      {!shownSteps.length && <p className="px-6 pb-6 text-sm text-zinc-500 sm:px-8 dark:text-zinc-400">{c("noSteps")}</p>}
      {owner && editing && <div className="px-6 pb-6 sm:px-8"><button type="button" disabled={busy || steps.length >= 24} onClick={() => { beginChange(); setSteps(current => [...current, { id: crypto.randomUUID(), title: c("newStep"), done: false }]); }} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] px-4 text-sm font-medium disabled:opacity-50 dark:bg-zinc-900"><Plus size={16} />{c("addStep")}</button></div>}
    </section>

    <section className="rounded-[28px] bg-white dark:bg-[#121215] p-6 ring-1 ring-black/[0.04] dark:ring-white/[0.08] sm:p-8">
      <h2 className="text-xl font-semibold tracking-tight">{c("components")}</h2>
      <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c("componentsHint")}</p>
      {!!components.length && <p className="mb-4 mt-5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">{shownOwned.filter(name => components.includes(name)).length} / {components.length} {c("available")}</p>}
      <ul className="grid gap-2 sm:grid-cols-2">{components.map((name, index) => <li key={name}><label className={`flex min-h-12 h-full items-center gap-3 rounded-2xl border p-3 text-sm transition-colors ${shownOwned.includes(name) ? "border-[#c8f044]/60 bg-[#c8f044]/10" : "border-zinc-100 dark:border-white/[0.08] bg-[#fbfbfd] dark:bg-[#18181b]"}`}>
        {owner ? <input type="checkbox" className="h-4 w-4 shrink-0 accent-zinc-950" checked={owned.includes(name)} disabled={busy} onChange={event => { beginChange(); setOwned(current => event.target.checked ? [...current, name] : current.filter(item => item !== name)); }} /> : <span className="w-4 shrink-0">{shownOwned.includes(name) && <Check size={16} />}</span>}
        <span className="min-w-0 break-words">{translatedComponents.length === components.length ? translatedComponents[index] : name}</span>
      </label></li>)}</ul>
      {!components.length && <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">{c("noComponents")}</p>}
    </section>

    {owner && <div className="space-y-3">
      {(dirty || busy) && <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-900"><button type="button" disabled={busy || steps.some(step => !step.title.trim()) || notice === "conflict"} onClick={() => void save()} className={WIP_BUTTON}>{c(busy ? "saving" : "save")}</button><button type="button" disabled={busy} onClick={reset} className="min-h-11 px-3 text-sm text-zinc-500 dark:text-zinc-400">{c("cancel")}</button><p className="text-xs text-zinc-500 dark:text-zinc-400">{c("unsaved")}</p></div>}
      {notice && <p role="status" className={`rounded-2xl p-4 text-sm ${notice === "saved" ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300 " : "bg-amber-50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-300 "}`}>{c(notice)}{notice === "conflict" && <button type="button" className="mt-2 block min-h-11 font-semibold underline underline-offset-4" onClick={() => window.location.reload()}>{c("reload")}</button>}</p>}
      <section className="rounded-[28px] bg-[#f1f1f4] dark:bg-[#18181b] dark:border dark:border-white/[0.08] p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">{c("publishTitle")}</h2><p className="mb-5 mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{c("publishHint")}</p>
        {dirty ? <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{c("unsaved")}</p> : <Link href={published?.slug ? `/projects/${encodeURIComponent(published.slug)}` : `/projects/new?wip=${project.id}`} className={WIP_BUTTON}>{c(published?.slug ? "published" : "publish")}<ArrowUpRight size={16} /></Link>}
      </section>
    </div>}
    {!owner && published?.slug && <Link href={`/projects/${encodeURIComponent(published.slug)}`} className={WIP_BUTTON}>{c("published")}<ArrowUpRight size={16} /></Link>}
  </div>;
}
