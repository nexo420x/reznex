export type Resource = { id: string; title: string; url: string; html: string; savedAt: number; bytes: number };
export type Note = {
  id: string; owner: string; title: string; body: string;
  checklist: { id: string; text: string; done: boolean }[];
  photos: { id: string; data: string }[];
  updatedAt: number; revision: number; dirty: boolean; deleted?: boolean;
};
const DB_NAME = "reznex-workshop-v1";
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("resources", { keyPath: "id" });
      request.result.createObjectStore("notes", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Stocarea locală nu este disponibilă."));
  });
}
export async function dbRead<T>(store: "resources" | "notes"): Promise<T[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readonly");
    const request = tx.objectStore(store).getAll();
    tx.oncomplete = () => { db.close(); resolve(request.result); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
let writeQueue: Promise<void> = Promise.resolve();
export function dbWrite(store: "resources" | "notes", value: Resource | Note | string, remove = false) {
  const task = writeQueue.catch(() => {}).then(() => performWrite(store, value, remove));
  writeQueue = task; return task;
}
/** Read and update in one transaction; a cloud response cannot overwrite a newer edit. */
export function dbUpdateNote(id: string, update: (current: Note | undefined) => Note | undefined) {
  const task = writeQueue.catch(() => {}).then(async () => {
    const db = await openDB();
    return new Promise<void>((resolve, reject) => {
      const tx = db.transaction("notes", "readwrite"); const store = tx.objectStore("notes");
      const request = store.get(id);
      request.onsuccess = () => { const next = update(request.result); if (next) store.put(next); };
      tx.oncomplete = () => { db.close(); window.dispatchEvent(new Event("reznex:workshop-change")); resolve(); };
      tx.onabort = () => { db.close(); reject(new Error("Actualizarea locală nu a reușit.")); };
    });
  });
  writeQueue = task; return task;
}
async function performWrite(store: "resources" | "notes", value: Resource | Note | string, remove: boolean) {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    if (remove) tx.objectStore(store).delete(value as string);
    else tx.objectStore(store).put(value);
    tx.oncomplete = () => { db.close(); window.dispatchEvent(new Event("reznex:workshop-change")); resolve(); };
    tx.onerror = () => { db.close(); reject(new Error("Nu am putut salva. Verifică spațiul disponibil pe dispozitiv.")); };
  });
}
export async function clearOwnerNotes(owner: string) {
  for (const note of await dbRead<Note>("notes")) if (note.owner === owner) await dbWrite("notes", note.id, true);
}

/** Builds a new document from allowed elements; no source attributes or scripts survive. */
export function cleanReadingHTML(root: Element) {
  const allowed = new Set(["P", "DIV", "SECTION", "ARTICLE", "MAIN", "H1", "H2", "H3", "H4", "H5", "UL", "OL", "LI", "STRONG", "B", "EM", "I", "CODE", "PRE", "BLOCKQUOTE", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "BR", "HR", "SUP", "SUB", "FIGCAPTION"]);
  const ignored = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "IFRAME", "FORM", "BUTTON", "INPUT", "SELECT", "TEXTAREA", "NAV", "FOOTER", "IMG", "VIDEO", "AUDIO", "CANVAS"]);
  function copy(node: Node): Node | null {
    if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent || "");
    if (!(node instanceof Element) || ignored.has(node.tagName) || node.getAttribute("aria-hidden") === "true" || node.hasAttribute("data-workshop-control")) return null;
    const target = document.createElement(allowed.has(node.tagName) ? node.tagName.toLowerCase() : "div");
    for (const child of node.childNodes) { const result = copy(child); if (result) target.appendChild(result); }
    return target;
  }
  const result = copy(root) as HTMLElement | null;
  return result?.innerHTML || "";
}

export function isReadingPath(path: string) {
  return /^\/(learn|smarthome|rfid|cybersecurity)\/[a-z0-9-]+$/.test(path);
}
export async function saveReading(url: string, title?: string, source?: Element) {
  const path = new URL(url, location.origin);
  if (path.origin !== location.origin || !isReadingPath(path.pathname)) throw new Error("Această pagină nu este disponibilă ca lectură offline.");
  let root = source;
  if (!root) {
    const response = await fetch(path.pathname, { credentials: "omit", cache: "no-store" });
    if (!response.ok || new URL(response.url).pathname !== path.pathname) throw new Error("Lecția nu a putut fi descărcată.");
    const parsed = new DOMParser().parseFromString(await response.text(), "text/html");
    root = parsed.querySelector("main") || parsed.querySelector("article") || undefined;
    title ||= parsed.querySelector("h1")?.textContent?.trim();
  }
  if (!root || (root.textContent || "").length < 120) throw new Error("Deschide lecția și folosește butonul «Păstrează offline».");
  const html = cleanReadingHTML(root);
  const bytes = new Blob([html]).size;
  if (bytes > 1500000) throw new Error("Lecția este prea mare pentru salvare.");
  const all = await dbRead<Resource>("resources");
  if (all.length >= 40 && !all.some(item => item.id === path.pathname)) throw new Error("Ai deja 40 de lecturi. Șterge una pentru a face loc.");
  await dbWrite("resources", { id: path.pathname, title: title || "Lecție Reznex", url: path.pathname, html, bytes, savedAt: Date.now() });
}

export async function preparePhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/") || file.size > 15 * 1024 * 1024) throw new Error("Alege o fotografie de maximum 15 MB.");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) { bitmap.close(); throw new Error("Fotografia nu poate fi procesată."); }
  context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
  const data = canvas.toDataURL("image/jpeg", 0.65);
  if (data.length > 550000) throw new Error("Fotografia este prea mare. Alege o imagine mai simplă sau mai mică.");
  return data;
}
