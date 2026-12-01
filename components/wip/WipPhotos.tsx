"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { useWipCopy } from "@/lib/wip-copy";
import { prepareWipPhoto, wipImage, wipRequest, type WipPhoto } from "@/lib/wip";
import { useLocale } from "@/context/LocaleContext";
import { useConfirm } from "@/components/ConfirmDialog";
import { prefetchContentTranslation, useContentTranslations } from "@/lib/use-content-translations";
import { WIP_INPUT } from "./WipShell";

export default function WipPhotos({ projectId, updateId, photos, editable, shared, featured = false, translationVersion = 0, onChange, onBusyChange }: { projectId: string; updateId?: string; photos: WipPhoto[]; editable: boolean; shared: boolean; featured?: boolean; translationVersion?: number; onChange: (photos: WipPhoto[]) => void; onBusyChange?: (busy: boolean) => void }) {
  const c = useWipCopy(); const { locale } = useLocale(); const confirm = useConfirm();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false); const [caption, setCaption] = useState(""); const [error, setError] = useState<"photoError" | "deleteError" | null>(null);
  const [revision, setRevision] = useState(0);
  const translations = useContentTranslations("wip_photos", photos.map(p => p.id), locale, `${translationVersion}:${revision}`);
  async function upload(files: FileList | null) {
    if (!files?.length || busy) return;
    if (files.length + photos.length > 6) { setError("photoError"); return; }
    setBusy(true); onBusyChange?.(true); setError(null);
    const added: WipPhoto[] = [];
    try {
      for (const file of Array.from(files)) {
        const prepared = await prepareWipPhoto(file);
        const form = new FormData(); form.set("file", prepared, "photo.jpg"); form.set("caption", caption);
        if (updateId) form.set("update_id", updateId);
        const { photo } = await wipRequest<{ photo: WipPhoto }>(`/api/wip/${projectId}/photos`, "POST", form);
        added.push(photo);
        if (shared && photo.caption) void prefetchContentTranslation("wip_photos", photo.id).then(() => setRevision(value => value + 1));
      }
      setCaption("");
    } catch { setError("photoError"); }
    finally { setBusy(false); onBusyChange?.(false); if (input.current) input.current.value = ""; if (added.length) onChange([...photos, ...added]); }
  }
  async function remove(id: string) {
    if (busy) return;
    const confirmed = await confirm({
      description: c("confirmPhoto"),
      tone: "danger",
    });
    if (!confirmed) return;
    setBusy(true); onBusyChange?.(true); setError(null);
    try { await wipRequest(`/api/wip/photos/${id}`, "DELETE"); onChange(photos.filter(photo => photo.id !== id)); }
    catch { setError("deleteError"); } finally { setBusy(false); onBusyChange?.(false); }
  }
  return <div>
    {photos.length > 0 && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{photos.map((photo, index) => <figure key={photo.id} className={`min-w-0 ${featured && index === 0 ? "col-span-full" : ""}`}>
      <div className="relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"><a href={wipImage(photo.id)} target="_blank" rel="noopener noreferrer" aria-label={c("openPhoto")}><img src={wipImage(photo.id)} alt={translations[photo.id]?.caption || photo.caption || c("photoAlt")} loading={featured && index === 0 ? "eager" : "lazy"} className={`w-full ${featured && index === 0 ? "aspect-[16/9] max-h-[480px] object-contain" : "aspect-[4/3] object-cover"}`} /></a>
        {editable && <button type="button" disabled={busy} onClick={() => void remove(photo.id)} aria-label={c("removePhoto")} className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-sm hover:bg-rose-50 dark:bg-zinc-900/95 dark:hover:bg-rose-950/30 "><Trash2 size={15} /></button>}
      </div>{photo.caption && <figcaption className="mt-2 break-words text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{translations[photo.id]?.caption || photo.caption}</figcaption>}
    </figure>)}</div>}
    {editable && photos.length < 6 && <div className="mt-4 rounded-2xl border border-dashed border-zinc-300 p-4 dark:border-white/10">
      <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">{c("caption")} · {c("optional")}<input value={caption} disabled={busy} onChange={event => setCaption(event.target.value)} maxLength={240} placeholder={c("captionHint")} className={`${WIP_INPUT} !text-sm`} /></label>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple onChange={event => void upload(event.target.files)} className="sr-only" tabIndex={-1} aria-label={c("addPhotos")} />
      <button type="button" disabled={busy} onClick={() => input.current?.click()} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-100 px-4 text-sm font-medium hover:bg-zinc-200 disabled:opacity-50 dark:bg-zinc-800 dark:hover:bg-zinc-800"><ImagePlus size={17} />{c(busy ? "uploading" : "addPhotos")}</button>
      <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{c("photosHint")}</p>
    </div>}
    {busy && <p className="sr-only" role="status">{c("uploading")}</p>}
    {error && <p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm leading-relaxed text-rose-700 dark:bg-rose-950/30 dark:text-rose-300 ">{c(error)}</p>}
  </div>;
}
