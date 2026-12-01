"use client";
/* Photographs are private local data URLs, intentionally not routed through an image server. */
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Check, CloudUpload, Download, FilePlus2, Plus, Trash2, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePWA } from "@/context/PWAContext";
import { dbRead, dbWrite, preparePhoto, type Note } from "@/lib/workshop-db";
import { syncNotes } from "@/lib/workshop-sync";
import { useLocale } from "@/context/LocaleContext";
import { useConfirm } from "@/components/ConfirmDialog";

export default function Notebook() {
  const { user } = useAuth(); const { online } = usePWA();
  const owner = user?.id || "guest";
  return <NotebookForOwner key={owner} owner={owner} online={online}/>;
}
function NotebookForOwner({ owner, online }: { owner: string; online: boolean }) {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const confirm = useConfirm();
  const [notes, setNotes] = useState<Note[]>([]); const [active, setActive] = useState<Note | null>(null);
  const [status, setStatus] = useState(""); const [busy, setBusy] = useState(false); const [item, setItem] = useState("");
  const [dirtyEditor, setDirtyEditor] = useState(false); const [conflicts, setConflicts] = useState<string[]>([]);
  const activeRef = useRef(active); useEffect(() => { activeRef.current = active; }, [active]);
  const reload = useCallback(async () => { const data = await dbRead<Note>("notes"); setNotes(data.filter(note => note.owner === owner && !note.deleted).sort((a, b) => b.updatedAt - a.updatedAt)); }, [owner]);
  const sync = useCallback(async () => {
    if (owner === "guest" || !navigator.onLine) return;
    setBusy(true);
    try { const result = await syncNotes(owner); setConflicts(result.conflicts); setStatus(result.conflicts.length ? tr("Există modificări pe alt dispozitiv. Păstrează ambele versiuni folosind butonul de mai jos.", "There are changes on another device. Use the button below to keep both versions.") : tr("Caiet sincronizat cu contul tău.", "Notebook synced with your account.")); await reload(); }
    catch (error) { setStatus(error instanceof Error ? error.message : tr("Sincronizarea nu a reușit.", "Sync failed.")); }
    finally { setBusy(false); }
  }, [owner, reload]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload().catch(() => setStatus(tr("Browserul nu permite stocarea locală.", "This browser does not allow local storage.")));
    const reconnect = () => { if (!activeRef.current) void sync(); };
    if (owner !== "guest" && navigator.onLine) void sync();
    window.addEventListener("online", reconnect);
    return () => window.removeEventListener("online", reconnect);
  }, [owner, reload, sync]);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (dirtyEditor) { event.preventDefault(); event.returnValue = ""; } };
    window.addEventListener("beforeunload", warn); return () => window.removeEventListener("beforeunload", warn);
  }, [dirtyEditor]);

  function edit(changes: Partial<Note>) {
    const previous = activeRef.current; if (!previous) return;
    const next = { ...previous, ...changes, updatedAt: Math.max(Date.now(), previous.updatedAt + 1), dirty: true };
    activeRef.current = next; setActive(next); setDirtyEditor(true); setStatus(tr("Se salvează…", "Saving…"));
    // Start the transaction immediately so changing tabs cannot cancel a debounce.
    void dbWrite("notes", next).then(() => { if (activeRef.current?.updatedAt === next.updatedAt) { setDirtyEditor(false); setStatus(tr("Salvat pe dispozitiv.", "Saved on this device.")); } void reload(); }).catch(() => setStatus(tr("Salvarea nu a reușit. Păstrează pagina deschisă și reîncearcă.", "Couldn’t save. Keep this page open and try again.")));
  }
  async function close() { if (active) { try { await dbWrite("notes", active); setDirtyEditor(false); setActive(null); await reload(); if (online) void sync(); } catch { setStatus(tr("Salvarea nu a reușit. Păstrează această pagină deschisă.", "Couldn’t save. Keep this page open.")); } } }
  async function remove(note: Note) { if (!(await confirm({ description: tr("Ștergi această notiță? Ștergerea se va sincroniza cu contul tău.", "Delete this note? The deletion will sync with your account."), tone: "danger" }))) return; try { await dbWrite("notes", { ...note, deleted: true, dirty: true, updatedAt: Date.now() }); setActive(null); await reload(); if (online) void sync(); } catch { setStatus(tr("Nu am putut șterge notița.", "Couldn’t delete the note.")); } }
  function exportNotes() {
    const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "reznex-caiet.json"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <section className="space-y-4">
    <div className="flex items-center justify-between gap-3"><div><p className="workshop-eyebrow">{tr("IDEI ÎN LUCRU", "WORK IN PROGRESS")}</p><h2 className="mt-1 text-2xl font-black tracking-tight">{tr("Caietul meu.", "My notebook.")}</h2></div><button disabled={!!active || busy} onClick={() => { setActive({ id: crypto.randomUUID(), owner, title: "", body: "", checklist: [], photos: [], revision: 0, updatedAt: Date.now(), dirty: true }); }} className="workshop-button"><Plus size={17}/>{tr("Notiță", "Note")}</button></div>
    <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{owner === "guest" ? tr("Caiet local pentru vizitatori. Notițele nu sunt transferate automat într-un cont.", "A local notebook for guests. Notes are not automatically transferred to an account.") : tr("Caiet privat. Salvare locală și sincronizare la închiderea notiței sau reconectare.", "A private notebook. Notes are saved locally and synced when you close them or reconnect.")} {tr("Maximum 3 fotografii per notiță.", "Up to 3 photos per note.")}</p>
    {active ? <div className="workshop-card space-y-4">
      <label className="block text-xs font-bold">{tr("Titlu", "Title")}<input maxLength={160} value={active.title} onChange={e => edit({ title: e.target.value })} placeholder={tr("Stație meteo ESP32", "ESP32 weather station")} className="workshop-input mt-2"/></label>
      <label className="block text-xs font-bold">{tr("Observații", "Notes")}<textarea maxLength={20000} rows={6} value={active.body} onChange={e => edit({ body: e.target.value })} placeholder={tr("Schema, ideile și lucrurile pe care vreau să le încerc…", "Schematic, ideas and things I want to try…")} className="workshop-input mt-2 resize-y"/></label>
      <div><p className="text-xs font-bold">{tr("Lista de componente / pași", "Parts / steps checklist")}</p>{active.checklist.map(task => <div key={task.id} className="mt-3 flex items-center gap-3"><input aria-label={`${tr("Bifează", "Mark complete")}: ${task.text}`} type="checkbox" checked={task.done} onChange={e => edit({ checklist: active.checklist.map(value => value.id === task.id ? { ...value, done: e.target.checked } : value) })} className="h-5 w-5 accent-[#e58200]"/><span className={`flex-1 text-sm ${task.done ? "line-through text-zinc-400" : ""}`}>{task.text}</span><button aria-label={`${tr("Elimină", "Remove")}: ${task.text}`} onClick={() => edit({ checklist: active.checklist.filter(value => value.id !== task.id) })}><X size={15}/></button></div>)}<div className="mt-3 flex gap-2"><input aria-label={tr("Componentă sau pas nou", "New part or step")} maxLength={200} value={item} onChange={e => setItem(e.target.value)} className="workshop-input min-w-0" placeholder={tr("Adaugă o componentă…", "Add a part…")}/><button disabled={!item.trim() || active.checklist.length >= 80} aria-label={tr("Adaugă în listă", "Add to list")} className="workshop-button" onClick={() => { edit({ checklist: [...active.checklist, { id: crypto.randomUUID(), text: item.trim(), done: false }] }); setItem(""); }}><Plus size={17}/></button></div></div>
      <div className="grid grid-cols-3 gap-2">{active.photos.map(photo => <div key={photo.id} className="relative"><img alt={tr("Fotografie din caiet", "Notebook photo")} src={photo.data.startsWith("data:image/jpeg;base64,") ? photo.data : undefined} className="aspect-square w-full rounded-xl object-cover"/><button aria-label={tr("Elimină fotografia", "Remove photo")} onClick={() => edit({ photos: active.photos.filter(value => value.id !== photo.id) })} className="absolute right-1 top-1 rounded-full bg-white p-1 dark:bg-zinc-900"><X size={14}/></button></div>)}</div>
      <label className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 px-4 py-3 text-xs font-bold  dark:border-white/10 ${active.photos.length >= 3 ? "opacity-40" : ""}`}><Camera size={17}/>{tr("Adaugă fotografie", "Add photo")}<input disabled={active.photos.length >= 3} type="file" accept="image/*" capture="environment" className="sr-only" onChange={async e => { const file = e.target.files?.[0]; e.target.value = ""; if (!file) return; try { const data = await preparePhoto(file); if (activeRef.current?.id === active.id && activeRef.current.photos.length < 3) edit({ photos: [...activeRef.current.photos, { id: crypto.randomUUID(), data }] }); } catch (error) { setStatus(error instanceof Error ? error.message : tr("Fotografia nu a putut fi adăugată.", "Couldn’t add the photo.")); } }}/></label>
      <div className="flex justify-between gap-3"><button onClick={close} className="workshop-button"><Check size={16}/>{tr("Salvează și închide", "Save and close")}</button><button aria-label={tr("Șterge notița", "Delete note")} onClick={() => remove(active)} className="rounded-xl px-3 text-red-600 dark:text-red-300 "><Trash2 size={18}/></button></div>
    </div> : <div className="space-y-3">{notes.length === 0 && <div className="workshop-card text-center"><FilePlus2 className="mx-auto mb-3 text-zinc-400"/><p className="font-bold">{tr("Loc pentru următoarea idee.", "Room for your next idea.")}</p><p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{tr("Scrie o notiță chiar și fără internet.", "Write a note, even when you’re offline.")}</p></div>}{notes.map(note => <button key={note.id} disabled={busy} onClick={() => { activeRef.current = note; setActive(note); }} className="workshop-card block w-full text-left"><h3 className="font-black">{note.title || tr("Notiță fără titlu", "Untitled note")}</h3><p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">{note.body || tr("Listă de componente și fotografii", "Parts list and photos")}</p><p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">{note.checklist.filter(item => item.done).length}/{note.checklist.length} {tr("pași", "steps")} · {note.photos.length} {tr("fotografii", "photos")} · {note.dirty ? tr("Local", "Local") : tr("Sincronizat", "Synced")}</p></button>)}</div>}
    <p role="status" className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{status}</p>
    {conflicts.length > 0 && !active && <div className="workshop-card"><p className="text-xs leading-relaxed">{tr("Pentru fiecare notiță în conflict, copia locală rămâne intactă. Creează copii locale noi pentru sincronizare; versiunile originale vor fi preluate din cont.", "For each conflicting note, the local copy stays untouched. Create new local copies to sync; the originals will be fetched from your account.")}</p><button className="workshop-button mt-3" disabled={busy} onClick={async () => { try { for (const note of (await dbRead<Note>("notes")).filter(value => value.owner === owner && conflicts.includes(value.id))) { await dbWrite("notes", { ...note, id: crypto.randomUUID(), title: `${note.title.slice(0, 140)} (${tr("copie locală", "local copy")})`, deleted: false, revision: 0 }); await dbWrite("notes", note.id, true); } setConflicts([]); await sync(); } catch { setStatus(tr("Copiile nu au putut fi pregătite.", "Couldn’t prepare the copies.")); } }}>{tr("Păstrează ambele versiuni", "Keep both versions")}</button></div>}
    {!active && <div className="flex flex-wrap gap-2"><button disabled={busy || !online || owner === "guest"} onClick={sync} className="workshop-secondary"><CloudUpload size={15}/>{busy ? tr("Sincronizare…", "Syncing…") : tr("Sincronizează", "Sync")}</button><button disabled={!notes.length} onClick={exportNotes} className="workshop-secondary"><Download size={15}/>{tr("Exportă caietul", "Export notebook")}</button></div>}
  </section>;
}
