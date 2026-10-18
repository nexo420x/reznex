"use client";

import { useState } from "react";
import { ArrowDownToLine, Check, LoaderCircle } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { useLocale } from "@/context/LocaleContext";

export type GithubDraft = { title: string; description: string; github: string; docs: string; readme: string; readmeTruncated: boolean; warning?: string };

export default function GithubProjectImport({ onImport, disabled }: { onImport: (draft: GithubDraft) => void; disabled?: boolean }) {
  const { locale } = useLocale();
  const en = locale === "en";
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<GithubDraft | null>(null);
  const [applied, setApplied] = useState(false);

  async function load() {
    setBusy(true); setError(""); setPreview(null); setApplied(false);
    try {
      const response = await fetch("/api/projects/import-github", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }), signal: AbortSignal.timeout(30000) });
      const data = await response.json();
      if (!response.ok) throw new Error(en ? "GitHub import failed. Check the repository URL and try again." : data.error || "Importul nu a reușit.");
      setPreview(data);
    } catch (caught) {
      setError(caught instanceof Error && caught.name !== "TimeoutError" ? caught.message : en ? "The import is taking too long. Please try again." : "Importul durează prea mult. Încearcă din nou.");
    } finally { setBusy(false); }
  }

  return <section className="mb-7 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#121215] p-4 sm:p-5" aria-label={en ? "Import a GitHub project" : "Import proiect GitHub"}>
    <div className="flex items-start gap-3"><span className="rounded-xl bg-zinc-950 p-2.5 text-[#c8f044]"><Github size={21}/></span><div><h3 className="text-base font-black tracking-tight text-zinc-950 dark:text-white">{en ? "Already built something?" : "Ai construit deja ceva?"}</h3><p className="mt-1 text-xs font-medium leading-relaxed text-zinc-500 dark:text-zinc-400">{en ? "Start with your public repository. Review the draft, add photos, and publish when you’re ready." : "Pornește de la repository-ul tău public. Verifici ciorna, adaugi fotografii și publici când ești pregătit."}</p></div></div>
    <label htmlFor="github-import-url" className="mb-2 mt-4 block text-xs font-bold text-zinc-700 dark:text-zinc-300">{en ? "GitHub project URL" : "Adresa proiectului pe GitHub"}</label>
    <div className="flex flex-col gap-2 sm:flex-row"><input id="github-import-url" type="url" value={url} disabled={busy || disabled} onChange={e => { setUrl(e.target.value); setPreview(null); setApplied(false); }} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); if (url.trim() && !busy && !disabled) void load(); } }} placeholder="https://github.com/owner/project" className="min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white px-3.5 py-3 text-sm font-medium outline-none focus:border-zinc-900 focus:ring-2 focus:ring-[#c8f044]/40"/><button type="button" disabled={busy || disabled || !url.trim()} onClick={load} className="flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-xs font-black text-white transition hover:bg-zinc-800 disabled:opacity-50">{busy ? <LoaderCircle size={16} className="animate-spin"/> : <ArrowDownToLine size={16} className="text-[#c8f044]"/>}{busy ? en ? "Preparing draft…" : "Pregătim ciorna…" : en ? "Prepare draft" : "Pregătește ciorna"}</button></div>
    {error && <p role="alert" className="mt-3 text-xs font-bold text-red-700 dark:text-red-300 ">{error}</p>}
    {preview && <div className="mt-4 space-y-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181b] p-4"><p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400">{en ? "Import preview" : "Previzualizare import"}</p><h4 className="break-words text-lg font-black text-zinc-950 dark:text-white">{preview.title}</h4><p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">{preview.description || (en ? "Add a description in the form." : "Adaugă o descriere în formular.")}</p>{preview.warning && !en && <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">{preview.warning}</p>}{preview.readme && <details className="text-xs text-zinc-600 dark:text-zinc-400"><summary className="cursor-pointer font-bold">{en ? "View source README" : "Vezi README-ul sursă"}{preview.readmeTruncated ? en ? " (excerpt)" : " (extras)" : ""}</summary><pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-zinc-50 dark:bg-zinc-900 p-3 font-mono text-[11px] text-zinc-800 dark:text-zinc-200">{preview.readme}</pre></details>}<p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{en ? "The import fills in the title, description, and links only when those fields are empty. The rest of your draft stays as it is." : "Importul completează titlul, descrierea și linkurile doar dacă sunt goale. Restul ciornei tale rămâne păstrat."}</p><button type="button" disabled={disabled || applied} onClick={() => { onImport(preview); setApplied(true); }} className="flex items-center gap-2 rounded-xl bg-[#c8f044] px-4 py-3 text-xs font-black text-zinc-950 hover:bg-[#b5db30] disabled:opacity-60"><Check size={15}/>{applied ? en ? "Draft updated" : "Ciorna a fost completată" : en ? "Use in my draft" : "Folosește în ciorna mea"}</button></div>}
  </section>;
}
