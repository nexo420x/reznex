"use client";

import RezAILauncher from "@/components/RezAILauncher";
import AppLogo from "./AppLogo";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, Bell, Bookmark, Compass, Download, Home, WifiOff, Wrench, UserRound, Check } from "lucide-react";
import { usePWA } from "@/context/PWAContext";
import { isReadingPath, saveReading } from "@/lib/workshop-db";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

export const APP_TABS = [
  { id: "home", label: "Acasă", Icon: Home }, { id: "explore", label: "Explorează", Icon: Compass },
  { id: "tools", label: "Unelte", Icon: Wrench }, { id: "saved", label: "Salvate", Icon: Bookmark }, { id: "profile", label: "Profil", Icon: UserRound },
] as const;
const APP_VIEWS = new Set([...APP_TABS.map(({ id }) => id), "notebook"]);

export default function AppChrome() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const { appMode, online, update } = usePWA();
  const { user } = useAuth();
  const path = usePathname();
  const [tab, setTab] = useState("home");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const activeAppTab = path === "/atelier"
    ? tab === "notebook" ? "home" : tab
    : /^\/(account|profile|notifications)(\/|$)/.test(path)
      ? "profile"
      : /^\/(tools|pinouts|dictionar|calculator|calculatoare)(\/|$)/.test(path)
        ? "tools"
        : "explore";
  useEffect(() => {
    const refresh = () => { const requested = new URLSearchParams(location.search).get("tab") || "home"; setTab(APP_VIEWS.has(requested) ? requested : "home"); };
    refresh(); window.addEventListener("popstate", refresh); window.addEventListener("reznex:tab", refresh);
    return () => { window.removeEventListener("popstate", refresh); window.removeEventListener("reznex:tab", refresh); };
  }, [path]);
  useEffect(() => {
    if (!appMode || path === "/atelier" || /\/(auth|login|register|admin|api)(\/|$)/.test(path)) return;
    const owner = user?.id || "guest";
    const record = () => {
      try {
        if (location.pathname !== path) return;
        localStorage.setItem(`reznex:last:${owner}`, JSON.stringify({ path, title: document.querySelector("h1")?.textContent || document.title, scroll: scrollY, at: Date.now() }));
        sessionStorage.setItem(`reznex:scroll:${path}`, String(scrollY));
      } catch { /* Tracking is local and optional. */ }
    };
    const timer = setTimeout(() => {
      try { const last = JSON.parse(localStorage.getItem(`reznex:last:${owner}`) || "null");
        const value = sessionStorage.getItem(`reznex:scroll:${path}`) || (last?.path === path ? last.scroll : 0);
        if (value && Number.isFinite(Number(value)) && !location.hash) window.scrollTo({ top: Number(value), behavior: "instant" }); } catch { /* Optional scroll restore. */ }
      record();
    }, 300);
    window.addEventListener("pagehide", record); window.addEventListener("scrollend", record);
    return () => { clearTimeout(timer); record(); window.removeEventListener("pagehide", record); window.removeEventListener("scrollend", record); };
  }, [appMode, path, user?.id]);

  async function download() {
    setSaving(true); setMessage("");
    try {
      const root = document.querySelector("main") || document.querySelector("article");
      await saveReading(path, document.querySelector("h1")?.textContent || undefined, root || undefined);
      setMessage(tr("Lectură salvată în Atelier → Salvate.", "Lesson saved in Workshop → Saved."));
    } catch (error) { setMessage(error instanceof Error ? error.message : tr("Salvarea nu a reușit.", "Couldn’t save the lesson.")); }
    finally { setSaving(false); }
  }

  if (!appMode) return null;
  return <>
    <header className="app-topbar" data-workshop-control>
      <div className="app-header-inner">
        <div className="flex items-center gap-3">{path !== "/atelier" && <a href="/atelier" aria-label={tr("Înapoi la atelier", "Back to workshop")} className="rounded-xl bg-zinc-100 p-2 dark:bg-zinc-800"><ArrowLeft size={18}/></a>}<a href="/atelier" className="flex items-center gap-2 text-xl font-black tracking-tight"><AppLogo/></a></div>
    <nav aria-label={tr("Navigare aplicație", "App navigation")} className="app-bottom-nav" data-workshop-control>{APP_TABS.map(({ id, label, Icon }) => {
      const active = activeAppTab === id;
      const translatedLabel = locale === "en" ? ({ home: "Home", explore: "Explore", tools: "Tools", saved: "Saved", profile: "Profile" }[id] || label) : label;
      return <a key={id} href={`/atelier?tab=${id}`} aria-current={active ? "page" : undefined} onClick={event => {
        if (path !== "/atelier" || event.metaKey || event.ctrlKey) return;
        event.preventDefault(); history.pushState(null, "", `/atelier?tab=${id}`); window.dispatchEvent(new Event("reznex:tab")); window.scrollTo(0, 0);
      }} className={`app-tab ${active ? "is-active" : ""}`}><Icon size={20} strokeWidth={active ? 2.7 : 1.8}/>{translatedLabel}</a>;
    })}</nav>
        <div data-rezai-navigation className="flex shrink-0 items-center gap-2"><RezAILauncher compact />
        <a href="/atelier?tab=profile&section=notifications" aria-label={tr("Notificări și setări", "Notifications and settings")} className="rounded-full border border-zinc-200 bg-white p-2.5 dark:border-white/10 dark:bg-zinc-900"><Bell size={18}/></a></div>
      </div>
    <div className="app-sidebar-extra"><a href="/atelier?tab=notebook" className="workshop-button">+ {tr("O idee nouă", "New idea")}</a><p>REZNEX ENGINEERING NETWORK</p><a href="/" target="_blank" rel="noopener noreferrer" className="app-website-link">{tr("Deschide site-ul", "Open website")} ↗</a></div>
      {!online && <p role="status" className="mt-2 flex items-center gap-2 text-xs font-bold text-zinc-500 dark:text-zinc-400"><WifiOff size={13}/>{tr("Offline · lecturile și uneltele salvate rămân aici.", "Offline · your saved lessons and tools are still here.")}</p>}
    </header>
    <div className="app-top-spacer"/>
    {update && <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-xl bg-[#ffb800] text-zinc-950 p-3 text-xs font-bold"><span>{tr("O versiune nouă este pregătită. Salvează ce ai început.", "A new version is ready. Save anything you’re working on.")}</span><button onClick={() => { navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true }); update.postMessage({ type: "SKIP_WAITING" }); }}>{tr("Actualizează", "Update")}</button></div>}
    {isReadingPath(path) && <div data-workshop-control className="mx-auto max-w-5xl px-4 pt-3"><button disabled={saving || !online} onClick={download} className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-black disabled:opacity-50 dark:border-white/10 dark:bg-zinc-900">{message.startsWith("Lectură") || message.startsWith("Lesson") ? <Check size={15}/> : <Download size={15}/>} {saving ? tr("Se salvează…", "Saving…") : tr("Păstrează offline", "Save for offline")}</button><p role="status" className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{message || tr("Se salvează textul și tabelele; simulările și imaginile necesită internet.", "Text and tables are saved; interactive demos and images need an internet connection.")}</p></div>}

  </>;
}
