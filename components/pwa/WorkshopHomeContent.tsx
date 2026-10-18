"use client";

import { useAppPreferences } from "@/context/AppPreferencesContext";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CircuitBoard, Cpu, FolderGit2, NotebookPen, Radio, Sparkles, Wrench } from "lucide-react";
import type { Note, Resource } from "@/lib/workshop-db";
import { useLocale } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";

type MakerProject = { id: string; slug: string | null; title: string; category: string | null; created_at: string };

const paths = [
  { title: "Primul circuit", detail: "Rezistoare, tensiune și conexiuni explicate pas cu pas.", label: "BAZELE ELECTRONICII", href: "/learn/rezistor", Icon: CircuitBoard },
  { title: "Pornește cu ESP32", detail: "Cunoaște placa din centrul următorului tău proiect IoT.", label: "MICROCONTROLLERE", href: "/learn/esp32", Icon: Cpu },
  { title: "Intră în lumea radio", detail: "Explorează antene, receptoare și pregătirea ANCOM.", label: "RADIO & COMUNICAȚII", href: "/radio", Icon: Radio },
];

export default function WorkshopHomeContent({ notes, resources, online, go, read, projects, projectsLoading, projectsFailed, isLoggedIn }: {
  notes: Note[]; resources: Resource[]; online: boolean; go: (tab: string) => void; read: (resource: Resource) => void;
  projects: MakerProject[]; projectsLoading: boolean; projectsFailed: boolean; isLoggedIn: boolean;
}) {
  const { preferences } = useAppPreferences();
  const { locale } = useLocale(); const en = locale === "en"; const tr = (ro: string, english: string) => en ? english : ro;
  const projectTranslations = useContentTranslations("projects", projects.map((project) => project.id), locale);
  return <div className="workshop-home-content">
    <section aria-labelledby="workshop-shortcuts">
      <div className="workshop-section-heading"><div><p className="workshop-eyebrow">{tr("LA ÎNDEMÂNĂ", "AT YOUR FINGERTIPS")}</p><h2 id="workshop-shortcuts">{tr("Direct la lucru.", "Straight to work.")}</h2></div><span className="workshop-small-label">{tr("Spațiul tău de maker", "Your maker space")}</span></div>
      <div className="workshop-shortcuts">
        {[
          { title: tr("Caiet de proiecte", "Project notebook"), text: tr("Idei, fotografii și pași de lucru", "Ideas, photos, and work steps"), tab: "notebook", Icon: NotebookPen },
          { title: tr("Calcule & pinout-uri", "Calculators & pinouts"), text: tr("Ohm, divizor, RF și 3 plăci", "Ohm’s law, voltage divider, RF, and 3 boards"), tab: "tools", Icon: Wrench },
          { title: tr("Biblioteca mea", "My library"), text: tr("Lecturile pe care le iei cu tine", "Readings to take with you"), tab: "saved", Icon: BookOpen },
        ].map(({ title, text, tab, Icon }) => <button key={tab} onClick={() => go(tab)} className="workshop-shortcut"><Icon size={21}/><strong>{title}</strong><span>{text}</span><ArrowUpRight size={15} className="shortcut-arrow"/></button>)}
        <button disabled={!online} onClick={() => window.dispatchEvent(new Event("reznex:open-ai"))} className="workshop-shortcut"><Sparkles size={21}/><strong>{tr("Întreabă RezAI", "Ask RezAI")}</strong><span>{online ? tr("Un ajutor pentru ideile tale · online", "A helping hand for your ideas · online") : tr("Disponibil când revine internetul", "Available when you’re back online")}</span><ArrowUpRight size={15} className="shortcut-arrow"/></button>
      </div>
    </section>

    {isLoggedIn && <section className="workshop-card workshop-maker-projects" aria-labelledby="maker-projects-heading">
      <div className="workshop-section-heading"><div><p className="workshop-eyebrow">{tr("SPAȚIUL TĂU", "YOUR SPACE")}</p><h2 id="maker-projects-heading">{tr("Proiectele tale.", "Your projects.")}</h2></div><Link href="/projects" className="workshop-projects-all">{tr("Vezi toate", "View all")}<ArrowUpRight size={15}/></Link></div>
      {projectsLoading ? <div className="workshop-project-skeleton" aria-label={tr("Se încarcă proiectele", "Loading projects")}><i/><i/><i/></div> : projectsFailed ? <div className="workshop-project-empty"><p>{tr("Nu am putut încărca proiectele acum.", "We couldn’t load your projects right now.")}</p><Link href="/projects">{tr("Deschide proiectele", "Open projects")}</Link></div> : projects.length ? <div className="workshop-maker-project-list">{projects.map((project, index) => {
        const translation = projectTranslations[project.id] || {};
        return <a key={project.id} href={project.slug ? `/projects/${project.slug}` : "/projects"} className="workshop-maker-project"><span className="workshop-project-index">0{index + 1}</span><span className="workshop-maker-project-copy"><strong>{en ? translation.title || project.title : project.title}</strong><span>{(en ? translation.category || project.category : project.category) || tr("Proiect Reznex", "Reznex project")} · {new Date(project.created_at).toLocaleDateString(en ? "en-US" : "ro-RO", { day: "numeric", month: "short" })}</span></span><ArrowUpRight size={17}/></a>;
      })}</div> : <div className="workshop-project-empty"><div><strong>{tr("Ai o idee în lucru?", "Working on an idea?")}</strong><p>{tr("Public-o pe Reznex și adaug-o în portofoliul tău.", "Publish it on Reznex and add it to your portfolio.")}</p></div><Link href="/projects?new=1" className="workshop-button">{tr("Publică primul proiect", "Publish your first project")}<ArrowUpRight size={15}/></Link></div>}
    </section>}

    {preferences.recent && <div className="workshop-personal-grid">
      <section className="workshop-card" aria-labelledby="workshop-notes-heading">
        <div className="workshop-section-heading"><div><p className="workshop-eyebrow">{tr("ÎN LUCRU", "IN PROGRESS")}</p><h2 id="workshop-notes-heading">{tr("Pe bancul tău.", "On your workbench.")}</h2></div><NotebookPen size={20}/></div>
        {notes.length ? <div className="workshop-recent-list">{notes.slice(0, 3).map(note => <div key={note.id} className="workshop-recent-item"><span className="workshop-note-marker"/><div><h3>{note.title || tr("Notiță fără titlu", "Untitled note")}</h3><p>{note.checklist.filter(item => item.done).length}/{note.checklist.length} {tr("pași", "steps")} · {note.photos.length} {tr("fotografii", "photos")}</p></div><span className="workshop-small-label">{note.dirty ? tr("Local", "On device") : tr("Sincronizat", "Synced")}</span></div>)}</div> : <div className="workshop-empty-note"><p className="font-bold">{tr("Următorul proiect începe cu o idee.", "Every project starts with an idea.")}</p><p className="mt-2 text-xs leading-6 text-zinc-500 dark:text-zinc-400">{tr("Notează ce vrei să construiești, adaugă componentele și urmărește pașii. Caietul funcționează și fără internet.", "Write down what you want to build, list the parts, and track your progress. Your notebook also works offline.")}</p><div className="workshop-example"><span>01</span> {tr("Ce construiesc?", "What am I building?")}<br/><span>02</span> {tr("De ce componente am nevoie?", "What parts do I need?")}<br/><span>03</span> {tr("Care este primul test?", "What’s the first test?")}</div></div>}
        <button className="workshop-secondary mt-4" onClick={() => go("notebook")}>{notes.length ? tr("Deschide notițele", "Open notes") : tr("Începe prima notiță", "Start your first note")}<ArrowUpRight size={15}/></button>
      </section>
      <section className="workshop-card" aria-labelledby="workshop-library-heading">
        <div className="workshop-section-heading"><div><p className="workshop-eyebrow">{tr("DE PĂSTRAT APROAPE", "KEEP CLOSE AT HAND")}</p><h2 id="workshop-library-heading">{tr("Lectura de pe banc.", "Workbench reading.")}</h2></div><BookOpen size={20}/></div>
        {resources.length ? <div className="workshop-recent-list">{[...resources].sort((a, b) => b.savedAt - a.savedAt).slice(0, 3).map(resource => <button key={resource.id} className="workshop-recent-item w-full text-left" onClick={() => read(resource)}><BookOpen size={17}/><div><h3>{resource.title}</h3><p>{tr("Salvată pe dispozitiv · disponibilă offline", "Saved on device · available offline")}</p></div><ArrowUpRight size={16}/></button>)}</div> : <><p className="text-xs leading-6 text-zinc-500 dark:text-zinc-400">{tr("Construiește-ți propria bibliotecă de referințe. Alege o lecție, apoi apasă «Păstrează offline».", "Build your own reference library. Choose a lesson, then select “Save offline”.")}</p><div className="workshop-reference-tags"><span>{tr("Scheme & concepte", "Schematics & concepts")}</span><span>Protocols</span><span>{tr("Microcontrollere", "Microcontrollers")}</span></div><div className="workshop-library-hint"><DownloadHint/>{tr("Textul și tabelele salvate rămân la îndemână când nu ai semnal.", "Saved text and tables are there when you’re offline.")}</div></>}
        <button className="workshop-secondary mt-4" onClick={() => go(resources.length ? "saved" : "explore")}>{resources.length ? tr("Toate lecturile", "All readings") : tr("Alege prima lectură", "Choose your first reading")}<ArrowUpRight size={15}/></button>
      </section>
    </div>}

    {preferences.discover && <section aria-labelledby="workshop-start-heading"><div className="workshop-section-heading"><div><p className="workshop-eyebrow">{tr("O IDEE PENTRU URMĂTORUL PAS", "AN IDEA FOR YOUR NEXT STEP")}</p><h2 id="workshop-start-heading">{tr("De unde începi?", "Where to start?")}</h2></div><span className="workshop-small-label">{online ? tr("Explorează Reznex", "Explore Reznex") : tr("Aceste lecții necesită internet", "These lessons need an internet connection")}</span></div><div className="workshop-paths">{paths.map(({ title, detail, label, href, Icon }) => <a key={href} href={href} className="workshop-path"><div className="workshop-path-top"><Icon size={32} strokeWidth={1.4}/><ArrowUpRight size={18}/></div><p className="workshop-eyebrow">{en ? ({"BAZELE ELECTRONICII":"ELECTRONICS BASICS", "MICROCONTROLLERE":"MICROCONTROLLERS", "RADIO & COMUNICAȚII":"RADIO & COMMUNICATIONS"}[label] || label) : label}</p><h3>{en ? ({"Primul circuit":"Your first circuit", "Pornește cu ESP32":"Get started with ESP32", "Intră în lumea radio":"Explore the world of radio"}[title] || title) : title}</h3><p>{en ? ({"Rezistoare, tensiune și conexiuni explicate pas cu pas.":"Resistors, voltage, and connections explained step by step.", "Cunoaște placa din centrul următorului tău proiect IoT.":"Get to know the board at the heart of your next IoT project.", "Explorează antene, receptoare și pregătirea ANCOM.":"Explore antennas, receivers, and ANCOM exam prep."}[detail] || detail) : detail}</p></a>)}</div></section>}
    {preferences.community && <section className="workshop-community"><FolderGit2 size={32}/><div><p className="workshop-eyebrow">{tr("CONSTRUIT DE MAKERI", "BUILT BY MAKERS")}</p><h2>{tr("Ideile prind viață în comunitate.", "Ideas come to life in the community.")}</h2><p>{tr("Descoperă ce construiesc ceilalți sau documentează-ți propriul proiect.", "See what others are building or document your own project.")}</p></div><Link href="/projects" prefetch={false} className="workshop-button">{tr("Vezi proiectele", "Explore projects")}<ArrowUpRight size={16}/></Link></section>}
  </div>;
}

function DownloadHint() { return <BookOpen size={20} className="shrink-0"/>; }
