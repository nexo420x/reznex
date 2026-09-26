"use client";

import { useAppPreferences } from "@/context/AppPreferencesContext";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CircuitBoard, Cpu, FolderGit2, NotebookPen, Radio, Sparkles, Wrench } from "lucide-react";
import type { Note, Resource } from "@/lib/workshop-db";

const paths = [
  { title: "Primul circuit", detail: "Rezistoare, tensiune și conexiuni explicate pas cu pas.", label: "BAZELE ELECTRONICII", href: "/learn/rezistor", Icon: CircuitBoard },
  { title: "Pornește cu ESP32", detail: "Cunoaște placa din centrul următorului tău proiect IoT.", label: "MICROCONTROLLERE", href: "/learn/esp32", Icon: Cpu },
  { title: "Intră în lumea radio", detail: "Explorează antene, receptoare și pregătirea ANCOM.", label: "RADIO & COMUNICAȚII", href: "/radio", Icon: Radio },
];

export default function WorkshopHomeContent({ notes, resources, online, go, read }: {
  notes: Note[]; resources: Resource[]; online: boolean; go: (tab: string) => void; read: (resource: Resource) => void;
}) {
  const { preferences } = useAppPreferences();
  return <div className="workshop-home-content">
    <section aria-labelledby="workshop-shortcuts">
      <div className="workshop-section-heading"><div><p className="workshop-eyebrow">LA ÎNDEMÂNĂ</p><h2 id="workshop-shortcuts">Direct la lucru.</h2></div><span className="workshop-small-label">Spațiul tău de maker</span></div>
      <div className="workshop-shortcuts">
        {[
          { title: "Caiet de proiecte", text: "Idei, fotografii și pași de lucru", tab: "notebook", Icon: NotebookPen },
          { title: "Calcule & pinout-uri", text: "Ohm, divizor, RF și 3 plăci", tab: "tools", Icon: Wrench },
          { title: "Biblioteca mea", text: "Lecturile pe care le iei cu tine", tab: "saved", Icon: BookOpen },
        ].map(({ title, text, tab, Icon }) => <button key={tab} onClick={() => go(tab)} className="workshop-shortcut"><Icon size={21}/><strong>{title}</strong><span>{text}</span><ArrowUpRight size={15} className="shortcut-arrow"/></button>)}
        <button disabled={!online} onClick={() => window.dispatchEvent(new Event("reznex:open-ai"))} className="workshop-shortcut"><Sparkles size={21}/><strong>Întreabă RezAI</strong><span>{online ? "Un ajutor pentru ideile tale · online" : "Disponibil când revine internetul"}</span><ArrowUpRight size={15} className="shortcut-arrow"/></button>
      </div>
    </section>

    {preferences.recent && <div className="workshop-personal-grid">
      <section className="workshop-card" aria-labelledby="workshop-notes-heading">
        <div className="workshop-section-heading"><div><p className="workshop-eyebrow">ÎN LUCRU</p><h2 id="workshop-notes-heading">Pe bancul tău.</h2></div><NotebookPen size={20}/></div>
        {notes.length ? <div className="workshop-recent-list">{notes.slice(0, 3).map(note => <div key={note.id} className="workshop-recent-item"><span className="workshop-note-marker"/><div><h3>{note.title || "Notiță fără titlu"}</h3><p>{note.checklist.filter(item => item.done).length}/{note.checklist.length} pași · {note.photos.length} fotografii</p></div><span className="workshop-small-label">{note.dirty ? "Local" : "Sincronizat"}</span></div>)}</div> : <div className="workshop-empty-note"><p className="font-bold">Următorul proiect începe cu o idee.</p><p className="mt-2 text-xs leading-6 text-zinc-500">Notează ce vrei să construiești, adaugă componentele și urmărește pașii. Caietul funcționează și fără internet.</p><div className="workshop-example"><span>01</span> Ce construiesc?<br/><span>02</span> De ce componente am nevoie?<br/><span>03</span> Care este primul test?</div></div>}
        <button className="workshop-secondary mt-4" onClick={() => go("notebook")}>{notes.length ? "Deschide notițele" : "Începe prima notiță"}<ArrowUpRight size={15}/></button>
      </section>
      <section className="workshop-card" aria-labelledby="workshop-library-heading">
        <div className="workshop-section-heading"><div><p className="workshop-eyebrow">DE PĂSTRAT APROAPE</p><h2 id="workshop-library-heading">Lectura de pe banc.</h2></div><BookOpen size={20}/></div>
        {resources.length ? <div className="workshop-recent-list">{[...resources].sort((a, b) => b.savedAt - a.savedAt).slice(0, 3).map(resource => <button key={resource.id} className="workshop-recent-item w-full text-left" onClick={() => read(resource)}><BookOpen size={17}/><div><h3>{resource.title}</h3><p>Salvată pe dispozitiv · disponibilă offline</p></div><ArrowUpRight size={16}/></button>)}</div> : <><p className="text-xs leading-6 text-zinc-500">Construiește-ți propria bibliotecă de referințe. Alege o lecție, apoi apasă „Păstrează offline”.</p><div className="workshop-reference-tags"><span>Scheme & concepte</span><span>Protocoale</span><span>Microcontrollere</span></div><div className="workshop-library-hint"><DownloadHint/>Textul și tabelele salvate rămân la îndemână când nu ai semnal.</div></>}
        <button className="workshop-secondary mt-4" onClick={() => go(resources.length ? "saved" : "explore")}>{resources.length ? "Toate lecturile" : "Alege prima lectură"}<ArrowUpRight size={15}/></button>
      </section>
    </div>}

    {preferences.discover && <section aria-labelledby="workshop-start-heading"><div className="workshop-section-heading"><div><p className="workshop-eyebrow">O IDEE PENTRU URMĂTORUL PAS</p><h2 id="workshop-start-heading">De unde începi?</h2></div><span className="workshop-small-label">{online ? "Explorează Reznex" : "Aceste lecții necesită internet"}</span></div><div className="workshop-paths">{paths.map(({ title, detail, label, href, Icon }) => <a key={href} href={href} className="workshop-path"><div className="workshop-path-top"><Icon size={32} strokeWidth={1.4}/><ArrowUpRight size={18}/></div><p className="workshop-eyebrow">{label}</p><h3>{title}</h3><p>{detail}</p></a>)}</div></section>}
    {preferences.community && <section className="workshop-community"><FolderGit2 size={32}/><div><p className="workshop-eyebrow">CONSTRUIT DE MAKERI</p><h2>Ideile prind viață în comunitate.</h2><p>Descoperă ce construiesc ceilalți sau documentează propriul proiect.</p></div><Link href="/projects" prefetch={false} className="workshop-button">Vezi proiectele<ArrowUpRight size={16}/></Link></section>}
  </div>;
}

function DownloadHint() { return <BookOpen size={20} className="shrink-0"/>; }
