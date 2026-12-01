"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, FileText, Layers, Loader2, Plus, Save, ShieldCheck, Sparkles, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useConfirm } from "@/components/ConfirmDialog";
import { useContentTranslations } from "@/lib/use-content-translations";
import { createPortfolioDraft, exportedSkills, projectTechnologies, readDrafts, reconcileDraft, suggestActivities, suggestSkills, type PortfolioDraft, type PortfolioProject, type PortfolioSkill } from "@/lib/portfolio";
import { portfolioMessages, type PortfolioMessageKey } from "@/lib/portfolio-messages";
import type { UserProfile } from "./PortfolioPDF";
import DownloadPortfolioButton from "./DownloadPortfolioButton";

const input = "mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-[#facc15]/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white";
const secondary = "inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-xs font-semibold transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 disabled:opacity-35 dark:border-zinc-700 dark:hover:bg-zinc-800";
const panel = "rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950";

export default function PortfolioStudio({ user }: { user: UserProfile }) {
  const { locale } = useLocale();
  // A locale/account switch gets a separate editor and cannot carry another draft into export.
  return <PortfolioStudioSession key={`${user.id}:${locale}`} user={user} />;
}

function PortfolioStudioSession({ user }: { user: UserProfile }) {
  const { locale } = useLocale();
  const t = useTranslations();
  const confirm = useConfirm();
  const p = (key: PortfolioMessageKey) => t(`portfolioStudio.${key}`, portfolioMessages[key][0]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [draft, setDraft] = useState<PortfolioDraft>(() => createPortfolioDraft([], p("defaultName")));
  const [variants, setVariants] = useState<PortfolioDraft[]>([]);
  const [notice, setNotice] = useState<PortfolioMessageKey | null>(null);
  const [dirty, setDirty] = useState(false);
  const [step, setStep] = useState(0);
  const storageKey = `reznex:portfolio:v1:${user.id}:${locale}`;

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(false);
      try {
        // Paginate rather than silently losing projects at the Data API row limit.
        const rows: PortfolioProject[] = [];
        for (let offset = 0; ; offset += 100) {
          const { data, error: queryError } = await supabase.from("projects")
            .select("id,title,description,slug,category,difficulty,tools,languages,libraries")
            .eq("user_id", user.id).order("created_at", { ascending: false }).order("id")
            .range(offset, offset + 99).abortSignal(controller.signal);
          if (queryError) throw queryError;
          rows.push(...(data || []).map(row => ({ ...row, id: String(row.id) })));
          if (!data || data.length < 100) break;
        }
        if (controller.signal.aborted) return;
        setProjects(rows);
        let saved: PortfolioDraft[] = [];
        try { saved = readDrafts(localStorage.getItem(storageKey)).map(value => reconcileDraft(value, rows)); }
        catch { setNotice("storageError"); }
        setVariants(saved);
        let working: PortfolioDraft | undefined;
        try { working = readDrafts(localStorage.getItem(`${storageKey}:working`))[0]; }
        catch { setNotice("storageError"); }
        setDraft(working ? reconcileDraft(working, rows) : saved[0] || createPortfolioDraft(rows, locale === "en" ? "My portfolio" : "Portofoliul meu"));
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    void load();
    return () => controller.abort();
  }, [user.id, storageKey, locale, retry]);

  useEffect(() => {
    if (loading || error) return;
    const timer = window.setTimeout(() => {
      try { localStorage.setItem(`${storageKey}:working`, JSON.stringify([draft])); }
      catch { setNotice("storageError"); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [draft, storageKey, loading, error]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const translations = useContentTranslations("projects", draft.selectedIds, locale, JSON.stringify(projects));
  const localizedProjects = useMemo(() => projects.map(project => ({ ...project,
    title: translations[project.id]?.title || project.title,
    description: translations[project.id]?.description || project.description,
    category: translations[project.id]?.category || project.category,
    difficulty: translations[project.id]?.difficulty || project.difficulty,
  })), [projects, translations]);
  const selected = draft.selectedIds.flatMap(id => localizedProjects.find(project => project.id === id) || []);
  const confirmed = exportedSkills(draft);
  const update = useCallback((change: Partial<PortfolioDraft>) => {
    setDraft(current => ({ ...current, ...change })); setDirty(true); setNotice(null);
  }, []);
  const editSkill = (id: string, change: Partial<PortfolioSkill>) => update({ skills: draft.skills.map(skill => skill.id === id ? { ...skill, ...change } : skill) });
  const updateNote = (id: string, field: "contribution" | "outcome", value: string) => update({ notes: { ...draft.notes, [id]: { ...(draft.notes[id] || { contribution: "", outcome: "" }), [field]: value } } });
  function move(id: string, direction: number) {
    const ids = [...draft.selectedIds];
    const index = ids.indexOf(id);
    if (index < 0 || index + direction < 0 || index + direction >= ids.length) return;
    [ids[index], ids[index + direction]] = [ids[index + direction], ids[index]];
    update({ selectedIds: ids });
  }
  function suggest() {
    const source = projects.filter(project => draft.selectedIds.includes(project.id));
    const suggestions = [...suggestActivities(source, p), ...suggestSkills(source, technology => {
      const key = /^(c|c\+\+|c#|python|rust|javascript|typescript|java|micropython|lua|verilog|vhdl)$/i.test(technology) ? "programming"
        : /^(kicad|eagle|altium(?: designer)?|easyeda)$/i.test(technology) ? "pcb"
        : /^(fusion 360|solidworks|freecad|autocad|onshape)$/i.test(technology) ? "cad"
        : /^(esp32|esp8266|arduino|stm32|platformio|esp-idf)$/i.test(technology) ? "embedded" : "useTechnology";
      return p(key).replace("{technology}", technology);
    })];
    update({ skills: [...draft.skills, ...suggestions.filter(skill => !draft.skills.some(existing => existing.id === skill.id))] });
  }
  function save() {
    if (!draft.name.trim() || (variants.length >= 20 && !variants.some(v => v.name === draft.name.trim()))) { setNotice("nameRequired"); return; }
    const clean = reconcileDraft({ ...draft, name: draft.name.trim() }, projects);
    const next = [clean, ...variants.filter(value => value.name !== clean.name)];
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setVariants(next); setDraft(clean); setDirty(false); setNotice("saved"); }
    catch { setNotice("storageError"); }
  }
  async function loadVariant(value: PortfolioDraft) {
    if (dirty && !(await confirm({ description: p("unsaved") }))) return;
    setDraft(reconcileDraft(value, projects)); setDirty(false); setNotice(null);
  }
  async function deleteVariant(name: string) {
    if (!(await confirm({ description: p("deleteConfirm"), tone: "danger" }))) return;
    const next = variants.filter(value => value.name !== name);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setVariants(next); }
    catch { setNotice("storageError"); }
  }

  if (loading) return <div role="status" className={`${panel} flex items-center justify-center gap-3 py-16`}><Loader2 className="animate-spin" size={20} />{t("pdf.loadingData", "Se încarcă datele...")}</div>;
  if (error) return <div className={panel}><p role="alert">{t("pdf.projectsError", "Proiectele nu s-au încărcat. Verifică sesiunea și încearcă din nou.")}</p><button type="button" className={`${secondary} mt-4`} onClick={() => setRetry(value => value + 1)}>{t("pdf.retryProjects", "Reîncearcă încărcarea proiectelor")}</button></div>;
  if (!projects.length) return <div className={`${panel} text-center`}><Layers size={32} className="mx-auto mb-4 text-zinc-400" /><p>{p("empty")}</p><Link className={`${secondary} mt-5`} href="/projects/new"><Plus size={16} />{p("publish")}</Link></div>;

  const steps: PortfolioMessageKey[] = ["profile", "projects", "skills", "finish"];
  return <div className="w-full text-left">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs font-semibold tracking-[0.18em] text-zinc-500">{p("eyebrow")}</p><p className="mt-2 text-lg font-semibold">{user.full_name || user.username || p("member")}</p></div>
      <button type="button" onClick={save} className={secondary}><Save size={15} />{p("save")}{dirty && <span className="h-2 w-2 rounded-full bg-yellow-500" />}</button>
    </div>
    <nav aria-label={p("open")} className="mb-6 grid grid-cols-2 gap-2 lg:grid-cols-4">
      {steps.map((key, index) => <button key={key} type="button" aria-current={step === index ? "step" : undefined} onClick={() => setStep(index)} className={`flex min-h-16 items-center gap-3 rounded-2xl px-4 text-left text-sm font-medium transition ${step === index ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-white text-zinc-500 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-800"}`}><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${step === index ? "bg-[#facc15] text-zinc-950" : "border border-zinc-200 dark:border-zinc-700"}`}>{index + 1}</span>{p(key)}</button>)}
    </nav>
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 space-y-6">
        <section className={panel} aria-labelledby="portfolio-step-title">
          <h2 id="portfolio-step-title" className="mb-2 text-2xl font-semibold tracking-tight">{p(steps[step])}</h2>
          {step === 0 && <div className="mt-6 space-y-5">
            <label className="block text-sm font-medium">{p("headline")}<input className={input} value={draft.headline} maxLength={120} placeholder={p("headlineHint")} onChange={e => update({ headline: e.target.value })} /></label>
            <label className="block text-sm font-medium">{p("summary")}<textarea className={input} rows={5} maxLength={1200} value={draft.summary} placeholder={p("summaryHint")} onChange={e => update({ summary: e.target.value })} /></label>
            <label className="block text-sm font-medium">{p("contact")}<input className={input} value={draft.contact} maxLength={240} placeholder={p("contactHint")} onChange={e => update({ contact: e.target.value })} /></label>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{p("languageNote")}</p>
          </div>}
          {step === 1 && <div className="space-y-5">
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{p("projectHelp")}</p>
            <div className="flex flex-wrap gap-2"><button type="button" className={secondary} onClick={() => update({ selectedIds: [...draft.selectedIds, ...projects.filter(project => !draft.selectedIds.includes(project.id)).map(project => project.id)] })}>{p("all")}</button><button type="button" className={secondary} onClick={() => update({ selectedIds: [] })}>{p("none")}</button></div>
            {[...selected, ...localizedProjects.filter(project => !draft.selectedIds.includes(project.id))].map(project => {
              const index = draft.selectedIds.indexOf(project.id);
              return <article key={project.id} className={`rounded-2xl border p-4 sm:p-5 ${index >= 0 ? "border-zinc-300 dark:border-zinc-600" : "border-zinc-100 dark:border-zinc-800"}`}>
                <div className="flex items-start justify-between gap-3">
                  <label className="flex min-w-0 items-start gap-3 text-sm font-semibold"><input type="checkbox" className="mt-1 h-4 w-4 accent-yellow-500" checked={index >= 0} onChange={e => update({ selectedIds: e.target.checked ? [...draft.selectedIds, project.id] : draft.selectedIds.filter(id => id !== project.id) })} /><span className="break-words">{project.title || p("untitled")}</span></label>
                  {index >= 0 && <div className="flex shrink-0 gap-1"><button className="rounded-lg p-2 hover:bg-zinc-100 disabled:opacity-25 dark:hover:bg-zinc-800" type="button" aria-label={`${p("up")}: ${project.title}`} disabled={index === 0} onClick={() => move(project.id, -1)}><ArrowUp size={16} /></button><button className="rounded-lg p-2 hover:bg-zinc-100 disabled:opacity-25 dark:hover:bg-zinc-800" type="button" aria-label={`${p("down")}: ${project.title}`} disabled={index === selected.length - 1} onClick={() => move(project.id, 1)}><ArrowDown size={16} /></button></div>}
                </div>
                {index >= 0 && <div className="mt-4 space-y-4">
                  <details className="text-xs text-zinc-500 dark:text-zinc-400"><summary className="cursor-pointer">{p("sourceText")}</summary><p className="mt-2 whitespace-pre-wrap leading-relaxed">{project.description || p("noDescription")}</p></details>
                  <div className="flex flex-wrap gap-1.5">{projectTechnologies(project).map(tech => <span className="rounded-md bg-zinc-100 px-2 py-1 text-[11px] dark:bg-zinc-800" key={tech}>{tech}</span>)}</div>
                  <label className="block text-xs font-medium">{p("contribution")}<textarea rows={2} maxLength={900} className={input} value={draft.notes[project.id]?.contribution || ""} placeholder={p("contributionHint")} onChange={e => updateNote(project.id, "contribution", e.target.value)} /></label>
                  <label className="block text-xs font-medium">{p("outcome")}<textarea rows={2} maxLength={700} className={input} value={draft.notes[project.id]?.outcome || ""} placeholder={p("outcomeHint")} onChange={e => updateNote(project.id, "outcome", e.target.value)} /></label>
                  {project.slug && <Link href={`/projects/${encodeURIComponent(project.slug)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs underline underline-offset-4">{p("source")}<ArrowUpRight size={13} /></Link>}
                </div>}
              </article>;
            })}
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{p("fallback")}</p>
          </div>}
          {step === 2 && <div className="space-y-5">
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{p("skillHelp")}</p>
            <div className="flex flex-wrap gap-2"><button type="button" className={secondary} disabled={!selected.length} onClick={suggest}><Sparkles size={15} />{p("suggest")}</button><button type="button" className={secondary} disabled={!selected.length} onClick={() => update({ skills: [...draft.skills, { id: crypto.randomUUID(), text: "", projectIds: [], confirmed: false }] })}><Plus size={15} />{p("addSkill")}</button></div>
            {!draft.skills.length && <p className="rounded-2xl bg-zinc-50 p-6 text-sm text-zinc-500 dark:bg-zinc-900">{p(selected.length ? "noSkills" : "noSelection")}</p>}
            {draft.skills.map(skill => <div className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-700" key={skill.id}>
              <label className="block text-sm font-medium">{p("skillLabel")}<textarea rows={2} maxLength={300} className={input} value={skill.text} placeholder={p("skillHint")} onChange={e => editSkill(skill.id, { text: e.target.value, confirmed: false })} /></label>
              <fieldset className="mt-4"><legend className="mb-2 text-xs font-semibold text-zinc-500">{p("evidence")}</legend><div className="space-y-2">{selected.map(project => <label key={project.id} className="flex items-start gap-2 text-xs"><input type="checkbox" className="mt-0.5 accent-yellow-500" checked={skill.projectIds.includes(project.id)} onChange={e => editSkill(skill.id, { projectIds: e.target.checked ? [...skill.projectIds, project.id] : skill.projectIds.filter(id => id !== project.id), confirmed: false })} />{project.title}</label>)}</div></fieldset>
              <label className="mt-4 flex items-start gap-2 border-t border-zinc-100 pt-4 text-xs leading-relaxed dark:border-zinc-800"><input type="checkbox" className="mt-0.5 accent-yellow-500" checked={skill.confirmed} disabled={!skill.text.trim() || !skill.projectIds.some(id => draft.selectedIds.includes(id))} onChange={e => editSkill(skill.id, { confirmed: e.target.checked })} />{p("confirm")}</label>
              <button type="button" className="mt-3 inline-flex min-h-9 items-center gap-1 text-xs text-zinc-500 hover:text-red-600" onClick={() => update({ skills: draft.skills.filter(value => value.id !== skill.id) })}><Trash2 size={13} />{p("remove")}</button>
            </div>)}
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{p("pending")}</p>
          </div>}
          {step === 3 && <div className="mt-6 space-y-7">
            <fieldset className="space-y-3"><legend className="mb-3 text-sm font-semibold">{p("settings")}</legend>{(["showSkills", "showDescriptions", "showStack", "showLinks"] as const).map(key => <label key={key} className="flex items-center gap-3 text-sm"><input type="checkbox" className="h-4 w-4 accent-yellow-500" checked={draft[key]} onChange={e => update({ [key]: e.target.checked })} />{p(key)}</label>)}</fieldset>
            <DownloadPortfolioButton user={user} projects={selected} draft={reconcileDraft(draft, projects)} />
          </div>}
        </section>
        <section className={panel}>
          <h2 className="text-lg font-semibold">{p("variants")}</h2>
          <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-0 flex-1 text-xs font-medium">{p("variantName")}<input maxLength={80} className={input} value={draft.name} onChange={e => update({ name: e.target.value })} /></label><button type="button" className={secondary} onClick={save}><Save size={15} />{p("save")}</button><button type="button" className={secondary} onClick={() => loadVariant(createPortfolioDraft(projects, p("defaultName")))}><Plus size={15} />{p("new")}</button></div>
          <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{p("localNote")}</p>
          {notice && <p role="status" className="mt-3 text-sm">{p(notice)}</p>}
          <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">{variants.map(value => <li key={value.name} className="flex items-center justify-between gap-2 py-3 text-sm"><span className="min-w-0 break-words">{value.name}</span><div className="flex shrink-0 gap-2"><button className={secondary} type="button" onClick={() => loadVariant(value)}>{p("load")}</button><button type="button" className="rounded-lg p-2 text-zinc-500 hover:text-red-600" aria-label={`${p("remove")}: ${value.name}`} onClick={() => deleteVariant(value.name)}><Trash2 size={16} /></button></div></li>)}</ul>
        </section>
      </div>
      <aside className="space-y-4 xl:sticky xl:top-24">
        <div className="rounded-3xl bg-zinc-950 p-6 text-white dark:bg-zinc-800"><FileText className="mb-5 text-[#facc15]" size={25} /><h2 className="text-lg font-semibold">{p("included")}</h2><div className="mt-5 space-y-4">{[[selected.length, "projectCount"], [confirmed.length, "confirmedCount"], [selected.filter(project => draft.notes[project.id]?.contribution.trim()).length, "authoredCount"]].map(([count, label]) => <div key={label} className="flex items-baseline gap-3"><span className="text-3xl font-semibold tracking-tight">{count}</span><span className="text-xs text-zinc-400">{p(label as PortfolioMessageKey)}</span></div>)}</div>{draft.headline && <p className="mt-6 border-t border-white/15 pt-4 text-sm leading-relaxed">{draft.headline}</p>}{confirmed.length > 0 && <ul className="mt-4 space-y-3">{confirmed.slice(0, 5).map(skill => <li key={skill.id} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"><Check size={13} className="mt-0.5 shrink-0 text-[#facc15]" />{skill.text}</li>)}</ul>}</div>
        <div className="rounded-3xl border border-zinc-200 p-6 dark:border-zinc-800"><ShieldCheck size={22} className="mb-3 text-zinc-500" /><p className="text-xs font-semibold leading-relaxed">{p("security")}</p><p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{p("securityNote")}</p></div>
      </aside>
    </div>
  </div>;
}
