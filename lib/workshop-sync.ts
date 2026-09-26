import { supabase } from "@/lib/supabase";
import { createClient } from "@supabase/supabase-js";
import { dbRead, dbUpdateNote, type Note } from "@/lib/workshop-db";

const syncTasks = new Map<string, Promise<{ synced: number; conflicts: string[] }>>();
export function syncNotes(owner: string) {
  const existing = syncTasks.get(owner); if (existing) return existing;
  const task = performSync(owner).finally(() => { syncTasks.delete(owner); });
  syncTasks.set(owner, task); return task;
}
async function performSync(owner: string) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session || session.user.id !== owner) throw new Error("Conectează-te pentru sincronizarea caietului.");
  // Freeze this run to its original token, even if another account signs in meanwhile.
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { global: { headers: { Authorization: `Bearer ${session.access_token}` } }, auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const { data: auth, error: authError } = await client.auth.getUser(session.access_token);
  if (authError || auth.user?.id !== owner) throw new Error("Conectează-te pentru sincronizarea caietului.");
  const { data: remote, error } = await client.from("workshop_notes").select("id,document,revision,deleted,updated_at");
  if (error) throw new Error("Sincronizarea nu este disponibilă încă. Notițele rămân salvate pe acest dispozitiv.");
  const local = (await dbRead<Note>("notes")).filter(note => note.owner === owner);
  let synced = 0; const conflicts: string[] = [];
  for (const note of local.filter(item => item.dirty)) {
    const document = { title: note.title, body: note.body, checklist: note.checklist, photos: note.photos };
    const result = await client.rpc("sync_workshop_note", { note_id: note.id, base_revision: note.revision, note_document: document, is_deleted: !!note.deleted });
    if (result.error) throw new Error("Sincronizarea s-a întrerupt. Modificările locale sunt păstrate; reîncearcă.");
    if (result.data.conflict) { conflicts.push(note.id); continue; }
    await dbUpdateNote(note.id, current => current?.owner === owner ? { ...current, revision: result.data.revision, dirty: current.updatedAt !== note.updatedAt } : undefined);
    synced++;
  }
  const latest = (await dbRead<Note>("notes")).filter(note => note.owner === owner);
  for (const row of remote || []) {
    const existing = latest.find(item => item.id === row.id);
    if (existing?.dirty || (existing && existing.revision >= row.revision)) continue;
    const document = row.document || {};
    const checklist = Array.isArray(document.checklist) ? document.checklist.filter((item: { id?: unknown; text?: unknown; done?: unknown } | null) => item && typeof item.id === "string" && typeof item.text === "string" && typeof item.done === "boolean").slice(0, 80) : [];
    const photos = Array.isArray(document.photos) ? document.photos.filter((item: { id?: unknown; data?: unknown } | null) => item && typeof item.id === "string" && typeof item.data === "string" && item.data.startsWith("data:image/jpeg;base64,") && item.data.length <= 550000).slice(0, 3) : [];
    await dbUpdateNote(row.id, current => current && (current.owner !== owner || current.dirty || current.revision >= row.revision) ? undefined : { id: row.id, owner, title: String(document.title || "").slice(0,160), body: String(document.body || "").slice(0,20000), checklist, photos, updatedAt: Date.parse(row.updated_at), revision: row.revision, deleted: row.deleted, dirty: false });
  }
  return { synced, conflicts };
}
