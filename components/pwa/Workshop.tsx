"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Download, NotebookPen, Trash2, WifiOff, Wrench } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePWA } from "@/context/PWAContext";
import { cleanReadingHTML, dbRead, dbWrite, type Resource, type Note } from "@/lib/workshop-db";
import { prepareOffline } from "@/lib/pwa-client";
import ToolsPanel from "./ToolsPanel";
import Notebook from "./Notebook";
import PushSettings from "./PushSettings";

const destinations = [
  ["Electronică", "De la primul rezistor la ESP32.", "/learn"],
  ["Proiecte", "Construite de comunitatea makerilor.", "/projects"],
  ["Radio", "Antene, propagare și pregătire ANCOM.", "/radio"],
  ["Cybersecurity", "Înțelege și protejează sistemele.", "/cybersecurity"],
  ["Resurse & pinouts", "Referințe pentru masa de lucru.", "/resurse"],
  ["Portofoliu", "Arată lumii ce ai construit.", "/portofoliu"],
];
export default function Workshop() {
  const { user } = useAuth(); const { online, offlineReady, storageError } = usePWA();
  const [tab, setTab] = useState("home"); const [resources, setResources] = useState<Resource[]>([]);
  const [noteCount, setNoteCount] = useState(0); const [reading, setReading] = useState<Resource | null>(null);
  const [status, setStatus] = useState(""); const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<{ path: string; title: string } | null>(null);
  useEffect(() => {
    const refreshTab = () => { setTab(new URLSearchParams(location.search).get("tab") || "home"); setReading(null); };
    refreshTab(); window.addEventListener("popstate", refreshTab); window.addEventListener("reznex:tab", refreshTab);
    return () => { window.removeEventListener("popstate", refreshTab); window.removeEventListener("reznex:tab", refreshTab); };
  }, []);
  useEffect(() => {
    let alive = true; const owner = user?.id || "guest";
    const refresh = async () => { try { const [saved, notes] = await Promise.all([dbRead<Resource>("resources"), dbRead<Note>("notes")]); if (alive) { setResources(saved); setNoteCount(notes.filter(n => n.owner === owner && !n.deleted).length); } } catch { if (alive) setStatus("Stocarea locală nu este disponibilă în acest browser."); } };
    void refresh(); window.addEventListener("reznex:workshop-change", refresh);
    // Hydrate the device's last activity only after the authenticated owner is known.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { const value = JSON.parse(localStorage.getItem(`reznex:last:${owner}`) || "null"); if (value && /^\/(learn|projects|radio|resurse|cybersecurity|smarthome|rfid)(\/|$)/.test(value.path)) setLast(value); else setLast(null); } catch { setLast(null); }
    return () => { alive = false; window.removeEventListener("reznex:workshop-change", refresh); };
  }, [user?.id]);
  function go(next: string) { history.pushState(null, "", `/atelier?tab=${next}`); window.dispatchEvent(new Event("reznex:tab")); window.scrollTo(0, 0); }
  async function prepare() { setBusy(true); setStatus("Pregătesc atelierul și calculatoarele pentru utilizare offline…"); try { await prepareOffline(); setStatus("Atelier pregătit. Deschide o lecție și apasă «Păstrează offline» pentru a o adăuga în bibliotecă."); } catch (error) { setStatus(error instanceof Error ? error.message : "Pregătirea nu a reușit."); } finally { setBusy(false); } }
  const name = String(user?.user_metadata?.full_name || user?.user_metadata?.name || "maker").split(" ")[0];
  return <main className="workshop mx-auto max-w-4xl px-5 pb-12 pt-6 sm:px-8">
    {tab === "home" && <>
      <section className="workshop-hero"><p className="workshop-eyebrow">SPAȚIUL TĂU DE CONSTRUIT</p><h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-[-.06em] sm:text-6xl">Salut, {name}.<br/><span className="text-zinc-500">Ce facem azi?</span></h1><p className="mt-5 max-w-md text-sm leading-6 text-zinc-600">Idei, unelte și lecturi. Un atelier pe care îl iei cu tine.</p><button onClick={() => go("notebook")} className="workshop-button mt-6"><NotebookPen size={18}/>Deschide caietul<ArrowUpRight size={17}/></button><div aria-hidden="true" className="workshop-orbit"><Wrench size={70} strokeWidth={1.3}/></div></section>
      <div className="my-4 grid grid-cols-2 gap-3"><button className="workshop-card text-left" onClick={() => go("saved")}><BookOpen size={20}/><p className="mt-4 text-3xl font-black">{resources.length.toString().padStart(2, "0")}</p><p className="mt-1 text-xs text-zinc-500">lecturi pe dispozitiv</p></button><button className="workshop-card text-left" onClick={() => go("notebook")}><NotebookPen size={20}/><p className="mt-4 text-3xl font-black">{noteCount.toString().padStart(2, "0")}</p><p className="mt-1 text-xs text-zinc-500">idei în caietul tău</p></button></div>
      {last && online && <a className="workshop-card mb-4 block" href={last.path}><p className="workshop-eyebrow">CONTINUĂ DE UNDE AI RĂMAS</p><p className="mt-3 flex items-center justify-between font-bold">{last.title}<ArrowUpRight size={18}/></p></a>}
      <section className="workshop-card"><div className="flex gap-3"><WifiOff size={22}/><div><h2 className="font-black">Atelierul merge cu tine.</h2><p className="mt-2 text-sm leading-6 text-zinc-500">Caiet și calculatoare fără internet. Adaugă lecturi din paginile lecțiilor; textul și tabelele rămân disponibile offline.</p></div></div><button disabled={!online || busy} onClick={prepare} className="workshop-secondary mt-4"><Download size={16}/>{busy ? "Se pregătește…" : offlineReady ? "Actualizează copia offline" : "Pregătește accesul offline"}</button></section>
      <button className="workshop-card mt-4 flex w-full items-center justify-between text-left" onClick={() => go("tools")}><span><span className="workshop-eyebrow">FĂRĂ INTERNET</span><strong className="mt-2 block">Unelte pentru următorul circuit.</strong></span><Wrench size={26}/></button>
      <button disabled={!online} className="workshop-secondary mt-4" onClick={() => window.dispatchEvent(new Event("reznex:open-ai"))}>Întreabă RezAI · online<ArrowUpRight size={16}/></button>
    </>}
    {tab === "explore" && <><p className="workshop-eyebrow">CURIOS AZI. MAKER MÂINE.</p><h1 className="my-4 text-4xl font-black tracking-tight">Explorează.</h1>{!online && <p className="mb-4 text-sm text-zinc-500">Aceste secțiuni necesită internet. Lecturile descărcate sunt în Salvate.</p>}<div className="grid gap-3 sm:grid-cols-2">{destinations.map(([title, subtitle, href]) => <a key={href} href={href} className="workshop-card"><ArrowUpRight size={20} className="mb-6"/><h2 className="font-black">{title}</h2><p className="mt-2 text-xs leading-5 text-zinc-500">{subtitle}</p></a>)}</div></>}
    {tab === "tools" && <ToolsPanel/>}
    {tab === "notebook" && <Notebook/>}
    {tab === "saved" && <><p className="workshop-eyebrow">BIBLIOTECA DE BUZUNAR</p><h1 className="my-4 text-4xl font-black tracking-tight">Salvate offline.</h1>{reading ? <article className="workshop-card"><button className="workshop-secondary mb-5" onClick={() => setReading(null)}>← Biblioteca mea</button><h2 className="mb-3 text-2xl font-black">{reading.title}</h2><p className="mb-6 text-xs text-zinc-500">Copie text din {new Date(reading.savedAt).toLocaleDateString("ro-RO")}. Imaginile și simulările sunt disponibile în versiunea online.</p><div className="workshop-reading" dangerouslySetInnerHTML={{ __html: cleanReadingHTML(new DOMParser().parseFromString(reading.html, "text/html").body) }}/></article> : <><p className="mb-5 text-sm leading-6 text-zinc-500">{resources.length ? `${resources.length} lecturi · ${(resources.reduce((n, r) => n + r.bytes, 0) / 1024).toFixed(0)} KB de text` : "Deschide o lecție din aplicație și apasă «Păstrează offline». Biblioteca este comună pe acest dispozitiv."}</p>{resources.map(resource => <div key={resource.id} className="workshop-card mb-3 flex items-center gap-3"><button className="flex-1 text-left font-bold" onClick={() => setReading(resource)}>{resource.title}<span className="mt-2 block text-[11px] font-normal text-zinc-500">Disponibil fără internet</span></button><button aria-label={`Șterge ${resource.title}`} onClick={async () => { try { await dbWrite("resources", resource.id, true); } catch { setStatus("Ștergerea nu a reușit."); } }} className="p-3 text-zinc-400"><Trash2 size={17}/></button></div>)}<button className="workshop-button mt-3" onClick={() => go("explore")}>Descoperă lecții<ArrowUpRight size={16}/></button></>}</>}
    {tab === "profile" && <><p className="workshop-eyebrow">CONTUL ȘI DISPOZITIVUL TĂU</p><h1 className="my-4 text-4xl font-black tracking-tight">Bun venit acasă.</h1><section className="workshop-card mb-4"><p className="font-black">{user ? name : "Deblochează comunitatea."}</p><p className="mt-2 text-sm text-zinc-500">{user ? "Caiet privat, proiecte și oameni cu aceleași pasiuni." : "Cont gratuit. Fără card. Caietul local funcționează și fără cont."}</p><a href={user ? "/account" : "/login?next=%2Fatelier%3Ftab%3Dprofile"} className="workshop-button mt-4">{user ? "Gestionează contul" : "Intră în Reznex"}<ArrowUpRight size={16}/></a></section><PushSettings/><section className="workshop-card mt-4"><h2 className="font-black">Spațiu pe dispozitiv</h2><p className="my-3 text-xs leading-5 text-zinc-500">Browserul poate elibera date locale. Exportă ideile importante din caiet sau sincronizează-le cu contul.</p><button className="workshop-secondary" onClick={async () => { try { const saved = await navigator.storage?.persist?.(); setStatus(saved ? "Stocarea persistentă este activă." : "Browserul gestionează automat spațiul. Poți exporta caietul pentru o copie suplimentară."); } catch { setStatus("Stocarea persistentă nu este disponibilă."); } }}>Protejează datele locale</button><button className="workshop-secondary mt-3" onClick={() => go("notebook")}>Deschide și exportă caietul</button></section></>}
    {(status || storageError) && <p role="status" className="mt-5 rounded-xl bg-zinc-100 p-4 text-xs leading-6 text-zinc-600">{status || "Accesul offline nu a putut fi inițializat. Reîncearcă după actualizarea paginii."}</p>}
    <p className="mt-10 text-center text-[9px] font-bold tracking-[.22em] text-zinc-400">REZNEX ENGINEERING NETWORK</p>
  </main>;
}
