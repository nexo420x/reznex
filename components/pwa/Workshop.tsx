"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Download, FolderKanban, NotebookPen, Trash2, Wifi, WifiOff, Wrench } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePWA } from "@/context/PWAContext";
import { supabase } from "@/lib/supabase";
import { cleanReadingHTML, dbRead, dbWrite, type Resource, type Note } from "@/lib/workshop-db";
import { prepareOffline } from "@/lib/pwa-client";
import ToolsPanel from "./ToolsPanel";
import Notebook from "./Notebook";
import AppAccount from "./AppAccount";
import { useAppPreferences } from "@/context/AppPreferencesContext";
import WorkshopHomeContent from "./WorkshopHomeContent";
import { useLocale } from "@/context/LocaleContext";

const destinations = [
  ["Electronică & proiecte", "Învață, construiește și urmărește proiectele comunității.", "/learn", "01"],
  ["Radio & comunicații", "Antene, calculatoare RF și pregătire pentru licența ANCOM.", "/radio", "02"],
  ["Cybersecurity & RFID", "Ghiduri de securitate, NFC și sisteme de acces.", "/cybersecurity", "03"],
  ["Unelte & referințe", "Pinout-uri, dicționar și resurse pentru bancul de lucru.", "/resurse", "04"],
  ["Bibliotecă & articole", "Lecturi, tutoriale și idei pentru următoarea etapă.", "/biblioteca", "05"],
  ["Comunitatea Reznex", "Portofolii, makerii din comunitate și povestea Reznex.", "/portofoliu", "06"],
];
const destinationsEn = [
  ["Electronics & projects", "Learn, build, and follow projects from the community.", "/learn", "01"],
  ["Radio & communications", "Antennas, RF calculators, and ANCOM licence prep.", "/radio", "02"],
  ["Cybersecurity & RFID", "Security guides, NFC, and access systems.", "/cybersecurity", "03"],
  ["Tools & references", "Pinouts, glossary, and resources for your workbench.", "/resurse", "04"],
  ["Library & articles", "Guides, tutorials, and ideas for what to build next.", "/biblioteca", "05"],
  ["The Reznex community", "Maker portfolios, community stories, and Reznex.", "/portofoliu", "06"],
];
const WORKSHOP_VIEWS = new Set(["home", "explore", "tools", "notebook", "saved", "profile"]);
type MakerProject = { id: string; slug: string | null; title: string; category: string | null; created_at: string };
export default function Workshop() {
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const tr = (ro: string, en: string) => isEnglish ? en : ro;
  const { preferences, ready: preferencesReady } = useAppPreferences();
  const { user, loading: authLoading } = useAuth(); const { online, offlineReady, storageError } = usePWA();
  const [tab, setTab] = useState("home"); const [resources, setResources] = useState<Resource[]>([]);
  const [recentNotes, setRecentNotes] = useState<Note[]>([]);
  const noteCount = recentNotes.length; const [reading, setReading] = useState<Resource | null>(null);
  const [status, setStatus] = useState(""); const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<{ path: string; title: string } | null>(null);
  const [dayGreeting, setDayGreeting] = useState(isEnglish ? "Welcome" : "Bun venit");
  const [launchPhase, setLaunchPhase] = useState<"preparing" | "greeting" | "done">("done");
  const startedLaunches = useRef(new Set<string>());
  const [projectSnapshot, setProjectSnapshot] = useState<{ owner: string; items: MakerProject[]; loading: boolean; failed: boolean }>({ owner: "", items: [], loading: false, failed: false });
  useEffect(() => {
    if (!preferencesReady) return;
    const requestedTab = new URLSearchParams(location.search).get("tab");
    if (!requestedTab || !WORKSHOP_VIEWS.has(requestedTab)) history.replaceState(null, "", `/atelier?tab=${preferences.startTab}`);
    window.dispatchEvent(new Event("reznex:tab"));
    const refreshTab = () => { const next = new URLSearchParams(location.search).get("tab") || ""; setTab(WORKSHOP_VIEWS.has(next) ? next : preferences.startTab); setReading(null); };
    refreshTab(); window.addEventListener("popstate", refreshTab); window.addEventListener("reznex:tab", refreshTab);
    return () => { window.removeEventListener("popstate", refreshTab); window.removeEventListener("reznex:tab", refreshTab); };
  }, [preferencesReady, preferences.startTab]);
  useEffect(() => {
    if (!preferencesReady || authLoading) return;
    const updateGreeting = () => {
      const hour = new Date().getHours();
      setDayGreeting(hour >= 5 && hour < 12 ? tr("Bună dimineața", "Good morning") : hour >= 12 && hour < 18 ? tr("Bună ziua", "Good afternoon") : tr("Bună seara", "Good evening"));
    };
    updateGreeting();
    window.addEventListener("focus", updateGreeting);
    return () => window.removeEventListener("focus", updateGreeting);
  }, [preferencesReady, authLoading, locale]);
  useEffect(() => {
    if (!preferencesReady || authLoading || !preferences.launchAnimation) return;
    const owner = user?.id || "guest";
    if (startedLaunches.current.has(owner)) return;
    startedLaunches.current.add(owner);
    const key = `reznex:launch-seen:${owner}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch { /* Launch animation is optional when storage is unavailable. */ }
    let greetingTimer = 0;
    let closeTimer = 0;
    const preparationTimer = window.setTimeout(() => {
      setLaunchPhase("preparing");
      greetingTimer = window.setTimeout(() => setLaunchPhase("greeting"), 220);
      closeTimer = window.setTimeout(() => setLaunchPhase("done"), 820);
    }, 0);
    return () => { window.clearTimeout(preparationTimer); window.clearTimeout(greetingTimer); window.clearTimeout(closeTimer); };
  }, [preferencesReady, authLoading, preferences.launchAnimation, user?.id]);
  useEffect(() => {
    let alive = true; const owner = user?.id || "guest";
    const refresh = async () => { try { const [saved, notes] = await Promise.all([dbRead<Resource>("resources"), dbRead<Note>("notes")]); if (alive) { setResources(saved); setRecentNotes(notes.filter(n => n.owner === owner && !n.deleted).sort((a, b) => b.updatedAt - a.updatedAt)); } } catch { if (alive) setStatus(tr("Stocarea locală nu este disponibilă în acest browser.", "Local storage is unavailable in this browser.")); } };
    void refresh(); window.addEventListener("reznex:workshop-change", refresh);
    // Hydrate the device's last activity only after the authenticated owner is known.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { const value = JSON.parse(localStorage.getItem(`reznex:last:${owner}`) || "null"); if (value && /^\/(learn|projects|radio|resurse|cybersecurity|smarthome|rfid)(\/|$)/.test(value.path)) setLast(value); else setLast(null); } catch { setLast(null); }
    return () => { alive = false; window.removeEventListener("reznex:workshop-change", refresh); };
  }, [user?.id, locale]);
  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    void (async () => {
      try {
        const { data, error } = await supabase.from("projects").select("id,slug,title,category,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(3);
        if (active) setProjectSnapshot({ owner: user.id, items: (data || []) as MakerProject[], loading: false, failed: !!error });
      } catch {
        if (active) setProjectSnapshot({ owner: user.id, items: [], loading: false, failed: true });
      }
    })();
    return () => { active = false; };
  }, [user?.id]);
  function go(next: string) { history.pushState(null, "", `/atelier?tab=${next}`); window.dispatchEvent(new Event("reznex:tab")); window.scrollTo(0, 0); }
  async function prepare() { setBusy(true); setStatus(tr("Pregătesc atelierul și calculatoarele pentru utilizare offline…", "Getting the workshop and calculators ready for offline use…")); try { await prepareOffline(); setStatus(tr("Atelier pregătit. Deschide o lecție și apasă «Păstrează offline» pentru a o adăuga în bibliotecă.", "Your workshop is ready. Open a lesson and select “Save offline” to add it to your library.")); } catch { setStatus(tr("Pregătirea nu a reușit.", "Setup failed. Please try again.")); } finally { setBusy(false); } }
  const displayName = String(user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split("@")[0] || "").trim();
  const rawFirstName = displayName.split(/[\s._-]+/).filter(Boolean)[0] || "";
  const firstName = rawFirstName ? `${rawFirstName.charAt(0).toLocaleUpperCase(locale)}${rawFirstName.slice(1)}` : tr("maker", "maker");
  const publishHref = user ? "/projects?new=1" : "/login?next=%2Fprojects%3Fnew%3D1";
  const greetingTitle = user ? preferences.personalizedGreeting ? `${dayGreeting}, ${firstName}.` : tr("Atelierul tău Reznex.", "Your Reznex workshop.") : tr("Bine ai venit în Reznex.", "Welcome to Reznex.");
  return <>
    {launchPhase !== "done" && <div className={`app-launch-overlay ${launchPhase === "greeting" ? "is-greeting" : ""}`} role="status" aria-live="polite"><div className="app-launch-mark"><span>R</span><i/><i/><i/></div><p className="workshop-eyebrow">REZNEX · ENGINEERING NETWORK</p><h2 key={launchPhase}>{launchPhase === "preparing" ? tr("Îți pregătim spațiul.", "Getting your space ready.") : greetingTitle}</h2><p>{launchPhase === "preparing" ? tr("Așezăm totul la îndemână.", "Putting everything within reach.") : user ? tr("Atelierul tău e gata. Spor la idei.", "Your workshop is ready. Happy making.") : tr("Proiecte, învățare și comunitate. Toate aici.", "Projects, learning, and community. All in one place.")}</p><span className="app-launch-progress"><i/></span></div>}
    <main className="workshop mx-auto max-w-6xl px-5 pb-12 pt-6 sm:px-8">
    {tab === "home" && <div className={`workshop-dashboard ${preferences.showStats ? "" : "without-stats"}`}>
      <section className="workshop-hero" data-daypart={dayGreeting === tr("Bună dimineața", "Good morning") ? "morning" : dayGreeting === tr("Bună ziua", "Good afternoon") ? "day" : "evening"}><p className="workshop-eyebrow">{tr("SPAȚIUL TĂU DE CONSTRUIT", "YOUR MAKER SPACE")}</p><h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-[-.06em] sm:text-6xl">{greetingTitle}<br/><span>{user ? tr("Ce punem în mișcare azi?", "What are we making today?") : tr("Ce ai vrea să descoperi?", "What would you like to explore?")}</span></h1><p className="mt-5 max-w-md text-sm leading-6 text-zinc-600 dark:text-zinc-400">{user ? tr("Atelierul tău e pregătit. Ideile, uneltele și comunitatea sunt la un singur pas.", "Your workshop is ready. Ideas, tools, and the community are just a tap away.") : tr("Explorează proiecte, învață ceva nou și găsește inspirație pentru următoarea idee.", "Explore projects, learn something new, and find inspiration for your next idea.")}</p><div className="workshop-hero-actions"><a href={publishHref} className="workshop-button"><FolderKanban size={18}/>{user ? tr("Publică un proiect", "Publish a project") : tr("Intră și publică un proiect", "Sign in to publish a project")}<ArrowUpRight size={17}/></a><button onClick={() => go("notebook")} className="workshop-secondary"><NotebookPen size={17}/>{tr("Caietul meu", "My notebook")}</button></div><div aria-hidden="true" className="workshop-orbit"><Wrench size={70} strokeWidth={1.3}/></div></section>
      <div className="workshop-stats grid grid-cols-2 gap-3"><button className="workshop-card text-left" onClick={() => go("saved")}><BookOpen size={20}/><p className="mt-4 text-3xl font-black">{resources.length.toString().padStart(2, "0")}</p><p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{tr("lecturi pe dispozitiv", "readings on device")}</p></button><button className="workshop-card text-left" onClick={() => go("notebook")}><NotebookPen size={20}/><p className="mt-4 text-3xl font-black">{noteCount.toString().padStart(2, "0")}</p><p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{tr("idei în caietul tău", "ideas in your notebook")}</p></button></div>
      {last && online && <a className="workshop-card workshop-resume block" href={last.path}><p className="workshop-eyebrow">{tr("CONTINUĂ DE UNDE AI RĂMAS", "PICK UP WHERE YOU LEFT OFF")}</p><p className="mt-3 flex items-center justify-between font-bold">{last.title}<ArrowUpRight size={18}/></p></a>}
      <section className={`workshop-card workshop-offline ${online ? "is-online" : "is-offline"}`} aria-live="polite"><div className="flex gap-3">{online ? <Wifi size={21}/> : <WifiOff size={21}/>}<div><h2 className="font-black">{online ? offlineReady ? tr("Atelier pregătit pentru offline", "Workshop ready offline") : tr("Ești conectat la Reznex", "You’re connected to Reznex") : tr("Ești offline. Lucrul continuă.", "You’re offline. Keep working.")}</h2><p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">{tr("Caietul și lecturile salvate rămân disponibile fără internet.", "Your notebook and saved readings stay available without an internet connection.")}</p></div></div><button disabled={!online || busy} onClick={prepare} className="workshop-secondary mt-4"><Download size={16}/>{busy ? tr("Se pregătește…", "Getting things ready…") : offlineReady ? tr("Actualizează copia offline", "Refresh offline content") : tr("Pregătește accesul offline", "Set up offline access")}</button></section>
    </div>}
    {tab === "home" && <WorkshopHomeContent notes={recentNotes} resources={resources} online={online} go={go} read={resource => { go("saved"); setReading(resource); }} projects={projectSnapshot.owner === user?.id ? projectSnapshot.items : []} projectsLoading={!!user && (projectSnapshot.owner !== user.id || projectSnapshot.loading)} projectsFailed={projectSnapshot.owner === user?.id && projectSnapshot.failed} isLoggedIn={!!user}/> }
    {tab === "explore" && <section className="workshop-explore"><div className="workshop-explore-intro"><p className="workshop-eyebrow">{tr("LUMEA REZNEX, ÎNTR-UN SINGUR LOC", "THE REZNEX WORLD, ALL IN ONE PLACE")}</p><h1>{tr("Explorează.", "Explore.")}</h1><p>{tr("Alege un domeniu și intră direct în secțiunile site-ului.", "Choose a topic and jump straight into a section of the site.")}</p></div>{!online && <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">{tr("Secțiunile au nevoie de internet. Caietul și lecturile salvate rămân aici.", "These sections need an internet connection. Your notebook and saved readings are still here.")}</p>}<div className="workshop-destinations">{(isEnglish ? destinationsEn : destinations).map(([title, subtitle, href, number]) => <a key={href} href={href} className="workshop-destination"><span className="workshop-destination-number">{number}</span><span className="workshop-destination-copy"><strong>{title}</strong><span>{subtitle}</span></span><ArrowUpRight size={18} className="workshop-destination-arrow"/></a>)}</div><div className="workshop-explore-footer"><span>{tr("Mai ai nevoie de ceva?", "Need anything else?")}</span><a href="/contact">{tr("Contact", "Contact")}</a><a href="/parteneri">{tr("Parteneri", "Partners")}</a></div></section>}
    {tab === "tools" && <ToolsPanel/>}
    {tab === "notebook" && <Notebook/>}
    {tab === "saved" && <><p className="workshop-eyebrow">{tr("BIBLIOTECA DE BUZUNAR", "YOUR POCKET LIBRARY")}</p><h1 className="my-4 text-4xl font-black tracking-tight">{tr("Salvate offline.", "Saved offline.")}</h1>{reading ? <article className="workshop-card"><button className="workshop-secondary mb-5" onClick={() => setReading(null)}>← {tr("Biblioteca mea", "My library")}</button><h2 className="mb-3 text-2xl font-black">{reading.title}</h2><p className="mb-6 text-xs text-zinc-500 dark:text-zinc-400">{tr("Copie text din", "Text saved on")} {new Date(reading.savedAt).toLocaleDateString(isEnglish ? "en-US" : "ro-RO")}. {tr("Imaginile și simulările sunt disponibile în versiunea online.", "Images and interactive simulations are available online.")}</p><div className="workshop-reading" dangerouslySetInnerHTML={{ __html: cleanReadingHTML(new DOMParser().parseFromString(reading.html, "text/html").body) }}/></article> : <><p className="mb-5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">{resources.length ? `${resources.length} ${tr("lecturi", "readings")} · ${(resources.reduce((n, r) => n + r.bytes, 0) / 1024).toFixed(0)} KB ${tr("de text", "of text")}` : tr("Deschide o lecție din aplicație și apasă «Păstrează offline». Biblioteca este comună pe acest dispozitiv.", "Open a lesson in the app and select “Save offline”. This library is shared on this device.")}</p>{resources.map(resource => <div key={resource.id} className="workshop-card mb-3 flex items-center gap-3"><button className="flex-1 text-left font-bold" onClick={() => setReading(resource)}>{resource.title}<span className="mt-2 block text-[11px] font-normal text-zinc-500 dark:text-zinc-400">{tr("Disponibil fără internet", "Available offline")}</span></button><button aria-label={`${tr("Șterge", "Delete")} ${resource.title}`} onClick={async () => { try { await dbWrite("resources", resource.id, true); } catch { setStatus(tr("Ștergerea nu a reușit.", "Could not delete this item.")); } }} className="p-3 text-zinc-400"><Trash2 size={17}/></button></div>)}<button className="workshop-button mt-3" onClick={() => go("explore")}>{tr("Descoperă lecții", "Explore lessons")}<ArrowUpRight size={16}/></button></>}</>}
    {tab === "profile" && <AppAccount go={go}/>}
    {(status || storageError) && <p role="status" className="mt-5 rounded-xl bg-zinc-100 p-4 text-xs leading-6 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">{status || tr("Accesul offline nu a putut fi inițializat. Reîncearcă după actualizarea paginii.", "Offline access couldn’t be set up. Refresh the page and try again.")}</p>}
    <p className="mt-10 text-center text-[9px] font-bold tracking-[.22em] text-zinc-400">REZNEX ENGINEERING NETWORK</p>
    </main>
  </>;
}
