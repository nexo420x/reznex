"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Download, NotebookPen, Trash2, WifiOff, Wrench } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePWA } from "@/context/PWAContext";
import { cleanReadingHTML, dbRead, dbWrite, type Resource, type Note } from "@/lib/workshop-db";
import { prepareOffline } from "@/lib/pwa-client";
import ToolsPanel from "./ToolsPanel";
import Notebook from "./Notebook";
import AppAccount from "./AppAccount";
import { useAppPreferences } from "@/context/AppPreferencesContext";
import WorkshopHomeContent from "./WorkshopHomeContent";

const destinations = [
  ["Electronică & proiecte", "Învață, construiește și urmărește proiectele comunității.", "/learn", "01"],
  ["Radio & comunicații", "Antene, calculatoare RF și pregătire pentru licența ANCOM.", "/radio", "02"],
  ["Cybersecurity & RFID", "Ghiduri de securitate, NFC și sisteme de acces.", "/cybersecurity", "03"],
  ["Unelte & referințe", "Pinout-uri, dicționar și resurse pentru bancul de lucru.", "/resurse", "04"],
  ["Bibliotecă & articole", "Lecturi, tutoriale și idei pentru următoarea etapă.", "/biblioteca", "05"],
  ["Comunitatea Reznex", "Portofolii, makerii din comunitate și povestea Reznex.", "/portofoliu", "06"],
];
export default function Workshop() {
  const { preferences, ready: preferencesReady } = useAppPreferences();
  const { user } = useAuth(); const { online, offlineReady, storageError } = usePWA();
  const [tab, setTab] = useState("home"); const [resources, setResources] = useState<Resource[]>([]);
  const [recentNotes, setRecentNotes] = useState<Note[]>([]);
  const noteCount = recentNotes.length; const [reading, setReading] = useState<Resource | null>(null);
  const [status, setStatus] = useState(""); const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<{ path: string; title: string } | null>(null);
  useEffect(() => {
    if (!preferencesReady) return;
    if (!new URLSearchParams(location.search).has("tab")) history.replaceState(null, "", `/atelier?tab=${preferences.startTab}`);
    window.dispatchEvent(new Event("reznex:tab"));
    const refreshTab = () => { setTab(new URLSearchParams(location.search).get("tab") || "home"); setReading(null); };
    refreshTab(); window.addEventListener("popstate", refreshTab); window.addEventListener("reznex:tab", refreshTab);
    return () => { window.removeEventListener("popstate", refreshTab); window.removeEventListener("reznex:tab", refreshTab); };
  }, [preferencesReady, preferences.startTab]);
  useEffect(() => {
    let alive = true; const owner = user?.id || "guest";
    const refresh = async () => { try { const [saved, notes] = await Promise.all([dbRead<Resource>("resources"), dbRead<Note>("notes")]); if (alive) { setResources(saved); setRecentNotes(notes.filter(n => n.owner === owner && !n.deleted).sort((a, b) => b.updatedAt - a.updatedAt)); } } catch { if (alive) setStatus("Stocarea locală nu este disponibilă în acest browser."); } };
    void refresh(); window.addEventListener("reznex:workshop-change", refresh);
    // Hydrate the device's last activity only after the authenticated owner is known.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { const value = JSON.parse(localStorage.getItem(`reznex:last:${owner}`) || "null"); if (value && /^\/(learn|projects|radio|resurse|cybersecurity|smarthome|rfid)(\/|$)/.test(value.path)) setLast(value); else setLast(null); } catch { setLast(null); }
    return () => { alive = false; window.removeEventListener("reznex:workshop-change", refresh); };
  }, [user?.id]);
  function go(next: string) { history.pushState(null, "", `/atelier?tab=${next}`); window.dispatchEvent(new Event("reznex:tab")); window.scrollTo(0, 0); }
  async function prepare() { setBusy(true); setStatus("Pregătesc atelierul și calculatoarele pentru utilizare offline…"); try { await prepareOffline(); setStatus("Atelier pregătit. Deschide o lecție și apasă «Păstrează offline» pentru a o adăuga în bibliotecă."); } catch (error) { setStatus(error instanceof Error ? error.message : "Pregătirea nu a reușit."); } finally { setBusy(false); } }
  const name = String(user?.user_metadata?.full_name || user?.user_metadata?.name || "maker").split(" ")[0];
  return <main className="workshop mx-auto max-w-6xl px-5 pb-12 pt-6 sm:px-8">
    {tab === "home" && <div className={`workshop-dashboard ${preferences.showStats ? "" : "without-stats"}`}>
      <section className="workshop-hero"><p className="workshop-eyebrow">SPAȚIUL TĂU DE CONSTRUIT</p><h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-[-.06em] sm:text-6xl">Salut, {name}.<br/><span className="text-zinc-500">Ce vrei să construiești?</span></h1><p className="mt-5 max-w-md text-sm leading-6 text-zinc-600">Idei, unelte și lecturi. Un atelier pe care îl iei cu tine.</p><button onClick={() => go("notebook")} className="workshop-button mt-6"><NotebookPen size={18}/>Deschide caietul<ArrowUpRight size={17}/></button><div aria-hidden="true" className="workshop-orbit"><Wrench size={70} strokeWidth={1.3}/></div></section>
      <div className="workshop-stats grid grid-cols-2 gap-3"><button className="workshop-card text-left" onClick={() => go("saved")}><BookOpen size={20}/><p className="mt-4 text-3xl font-black">{resources.length.toString().padStart(2, "0")}</p><p className="mt-1 text-xs text-zinc-500">lecturi pe dispozitiv</p></button><button className="workshop-card text-left" onClick={() => go("notebook")}><NotebookPen size={20}/><p className="mt-4 text-3xl font-black">{noteCount.toString().padStart(2, "0")}</p><p className="mt-1 text-xs text-zinc-500">idei în caietul tău</p></button></div>
      {last && online && <a className="workshop-card workshop-resume block" href={last.path}><p className="workshop-eyebrow">CONTINUĂ DE UNDE AI RĂMAS</p><p className="mt-3 flex items-center justify-between font-bold">{last.title}<ArrowUpRight size={18}/></p></a>}
      <section className="workshop-card workshop-offline"><div className="flex gap-3"><WifiOff size={22}/><div><h2 className="font-black">Atelierul merge cu tine.</h2><p className="mt-2 text-sm leading-6 text-zinc-500">Caiet și calculatoare fără internet. Adaugă lecturi din paginile lecțiilor; textul și tabelele rămân disponibile offline.</p></div></div><button disabled={!online || busy} onClick={prepare} className="workshop-secondary mt-4"><Download size={16}/>{busy ? "Se pregătește…" : offlineReady ? "Actualizează copia offline" : "Pregătește accesul offline"}</button></section>
    </div>}
    {tab === "home" && <WorkshopHomeContent notes={recentNotes} resources={resources} online={online} go={go} read={resource => { go("saved"); setReading(resource); }}/> }
    {tab === "explore" && <section className="workshop-explore"><div className="workshop-explore-intro"><p className="workshop-eyebrow">LUMEA REZNEX, ÎNTR-UN SINGUR LOC</p><h1>Explorează.</h1><p>Alege un domeniu și intră direct în secțiunile site-ului.</p></div>{!online && <p className="mb-4 text-sm text-zinc-500">Secțiunile au nevoie de internet. Caietul și lecturile salvate rămân aici.</p>}<div className="workshop-destinations">{destinations.map(([title, subtitle, href, number]) => <a key={href} href={href} className="workshop-destination"><span className="workshop-destination-number">{number}</span><span className="workshop-destination-copy"><strong>{title}</strong><span>{subtitle}</span></span><ArrowUpRight size={18} className="workshop-destination-arrow"/></a>)}</div><div className="workshop-explore-footer"><span>Mai ai nevoie de ceva?</span><a href="/contact">Contact</a><a href="/parteneri">Parteneri</a></div></section>}
    {tab === "tools" && <ToolsPanel/>}
    {tab === "notebook" && <Notebook/>}
    {tab === "saved" && <><p className="workshop-eyebrow">BIBLIOTECA DE BUZUNAR</p><h1 className="my-4 text-4xl font-black tracking-tight">Salvate offline.</h1>{reading ? <article className="workshop-card"><button className="workshop-secondary mb-5" onClick={() => setReading(null)}>← Biblioteca mea</button><h2 className="mb-3 text-2xl font-black">{reading.title}</h2><p className="mb-6 text-xs text-zinc-500">Copie text din {new Date(reading.savedAt).toLocaleDateString("ro-RO")}. Imaginile și simulările sunt disponibile în versiunea online.</p><div className="workshop-reading" dangerouslySetInnerHTML={{ __html: cleanReadingHTML(new DOMParser().parseFromString(reading.html, "text/html").body) }}/></article> : <><p className="mb-5 text-sm leading-6 text-zinc-500">{resources.length ? `${resources.length} lecturi · ${(resources.reduce((n, r) => n + r.bytes, 0) / 1024).toFixed(0)} KB de text` : "Deschide o lecție din aplicație și apasă «Păstrează offline». Biblioteca este comună pe acest dispozitiv."}</p>{resources.map(resource => <div key={resource.id} className="workshop-card mb-3 flex items-center gap-3"><button className="flex-1 text-left font-bold" onClick={() => setReading(resource)}>{resource.title}<span className="mt-2 block text-[11px] font-normal text-zinc-500">Disponibil fără internet</span></button><button aria-label={`Șterge ${resource.title}`} onClick={async () => { try { await dbWrite("resources", resource.id, true); } catch { setStatus("Ștergerea nu a reușit."); } }} className="p-3 text-zinc-400"><Trash2 size={17}/></button></div>)}<button className="workshop-button mt-3" onClick={() => go("explore")}>Descoperă lecții<ArrowUpRight size={16}/></button></>}</>}
    {tab === "profile" && <AppAccount go={go}/>}
    {(status || storageError) && <p role="status" className="mt-5 rounded-xl bg-zinc-100 p-4 text-xs leading-6 text-zinc-600">{status || "Accesul offline nu a putut fi inițializat. Reîncearcă după actualizarea paginii."}</p>}
    <p className="mt-10 text-center text-[9px] font-bold tracking-[.22em] text-zinc-400">REZNEX ENGINEERING NETWORK</p>
  </main>;
}
