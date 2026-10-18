"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ArrowRight, ImagePlus, X, LockKeyhole } from "lucide-react";
import { useWipCopy } from "@/lib/wip-copy";
import { WIP_CATEGORIES, WIP_STATES, wipRequest, wipMaterials, wipHref, prepareWipPhoto, type WipPhoto, type WipProject } from "@/lib/wip";
import { prefetchContentTranslation, prefetchContentTranslations } from "@/lib/use-content-translations";
import { WIP_INPUT, WIP_BUTTON } from "./WipShell";
import WipComponents from "./WipComponents";
import WipPhotos from "./WipPhotos";

type SelectedPhoto = { id: string; blob: Blob; url: string; caption: string; submitted?: boolean };

export default function WipForm({ project, photos = [], onPhotosChange, onSaved, onCancel }: {
  project?: WipProject; photos?: WipPhoto[]; onPhotosChange?: (photos: WipPhoto[]) => void;
  onSaved?: (project: WipProject) => void; onCancel?: () => void;
}) {
  const c = useWipCopy(); const router = useRouter(); const creationId = useRef<string | null>(null);
  const [busy, setBusy] = useState(false); const [preparing, setPreparing] = useState(false);
  const working = useRef(false);
  const [error, setError] = useState<"saveError" | "photoError" | "materialsLimit" | "rateError" | null>(null);
  const [stage, setStage] = useState<"saving" | "uploading">("saving");
  const [materials, setMaterials] = useState(() => wipMaterials(project?.materials || ""));
  const [pending, setPending] = useState("");
  const [visibility, setVisibility] = useState(project?.visibility || "members");
  const [selected, setSelected] = useState<SelectedPhoto[]>([]);
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [started, setStarted] = useState(false);
  const uploadedIds = useRef(new Set<string>());
  const urls = useRef(new Set<string>()); const photoInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const previews = urls.current;
    return () => { previews.forEach(url => URL.revokeObjectURL(url)); previews.clear(); };
  }, []);

  async function selectPhotos(files: FileList | null) {
    if (!files?.length || working.current) return;
    if (selected.length + files.length > 6) { setError("photoError"); return; }
    working.current = true; setPreparing(true); setError(null);
    const added: SelectedPhoto[] = [];
    try {
      for (const file of Array.from(files)) {
        const blob = await prepareWipPhoto(file); const url = URL.createObjectURL(blob);
        urls.current.add(url); added.push({ id: crypto.randomUUID(), blob, url, caption: "" });
      }
    } catch { setError("photoError"); }
    finally {
      setSelected(current => [...current, ...added]);
      setPreparing(false); working.current = false;
      if (photoInput.current) photoInput.current.value = "";
    }
  }
  async function removePhoto(photo: SelectedPhoto) {
    if (working.current) return;
    working.current = true; setPreparing(true); setError(null);
    try {
      // A lost upload response can still have committed. Delete by its stable
      // ID first, so removing a preview cannot leave an invisible attachment.
      if (creationId.current) {
        try { await wipRequest(`/api/wip/photos/${photo.id}`, "DELETE"); }
        catch (reason) { if (!(reason instanceof Error) || reason.message !== "missing") throw reason; }
      }
      uploadedIds.current.delete(photo.id); setUploaded(current => current.filter(id => id !== photo.id));
      setSelected(current => current.filter(item => item.id !== photo.id));
      URL.revokeObjectURL(photo.url); urls.current.delete(photo.url);
    } catch { setError("photoError"); }
    finally { working.current = false; setPreparing(false); }
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (working.current || preparing) return;
    const components = wipMaterials([...materials, pending].join("\n"));
    if (components.join("\n").length > 1500) { setError("materialsLimit"); return; }
    const form = new FormData(event.currentTarget);
    const body = { ...Object.fromEntries(form.entries()), materials: components.join("\n"), visibility };
    setMaterials(components); setPending(""); working.current = true; setBusy(true); setError(null); setStage("saving");
    try {
      if (project) {
        const result = await wipRequest<{ project: WipProject }>(`/api/wip/${project.id}`, "PATCH", body);
        onSaved?.(result.project);
      } else {
        creationId.current ||= crypto.randomUUID();
        setStarted(true);
        const { id } = await wipRequest<{ id: string }>("/api/wip", "POST", { ...body, id: creationId.current });
        setStage("uploading");
        for (const photo of selected) {
          if (uploadedIds.current.has(photo.id)) continue;
          setSelected(items => items.map(item => item.id === photo.id ? { ...item, submitted: true } : item));
          const upload = new FormData(); upload.set("file", photo.blob, "photo.jpg"); upload.set("caption", photo.caption); upload.set("id", photo.id);
          await wipRequest<{ photo: WipPhoto }>(`/api/wip/${id}/photos`, "POST", upload);
          uploadedIds.current.add(photo.id); setUploaded([...uploadedIds.current]);
        }
        setStage("saving");
        // Share only after all selected photos are stored. Also persist edits
        // made after a partial failure, even if POST returned an existing draft.
        const { project: saved } = await wipRequest<{ project: WipProject }>(`/api/wip/${id}`, "PATCH", body);
        if (visibility === "members") {
          void prefetchContentTranslation("wip_projects", id);
          void prefetchContentTranslations("wip_photos", selected.filter(photo => photo.caption).map(photo => photo.id));
        }
        router.push(wipHref(saved));
      }
    } catch (reason) { setError(reason instanceof Error && reason.message === "limit" ? "rateError" : "saveError"); }
    finally { working.current = false; setBusy(false); }
  }

  return <form onSubmit={submit} className="rounded-[28px] bg-white dark:bg-[#121215] p-5 ring-1 ring-black/[0.05] dark:ring-white/[0.08] sm:rounded-[32px] sm:p-9">
    <fieldset disabled={busy || preparing} className="space-y-7">
      <section aria-labelledby="wip-photo-heading" className="border-b border-zinc-100 dark:border-white/[0.08] pb-7">
        <div className="mb-4 flex items-center justify-between gap-3"><h2 id="wip-photo-heading" className="text-lg font-semibold tracking-tight">{c("photos")}</h2><span className="text-xs text-zinc-500 dark:text-zinc-400">{project ? photos.length : selected.length} / 6 · {c("optional")}</span></div>
        {project ? <WipPhotos projectId={project.id} photos={photos} editable shared={project.visibility === "members"} onChange={items => onPhotosChange?.(items)} onBusyChange={setPreparing} /> : <>
          {!!selected.length && <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{selected.map((photo, index) => <div key={photo.id} className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"><img src={photo.url} alt={photo.caption || c("photoAlt")} className="aspect-[4/3] w-full object-cover" /><button type="button" onClick={() => void removePhoto(photo)} aria-label={c("removePhoto")} className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-sm focus-visible:outline-2 dark:bg-zinc-900/95"><X size={16} /></button>{index === 0 && <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium dark:bg-zinc-900/95">{c("cover")}</span>}{uploaded.includes(photo.id) && <Check className="absolute bottom-2 right-2 rounded-full bg-white p-1 text-emerald-700 dark:bg-zinc-900 dark:text-emerald-300 " size={24} aria-label={c("photoSaved")} />}</div>
            <label className="mt-2 block text-xs text-zinc-500 dark:text-zinc-400">{c("caption")}<input maxLength={240} disabled={photo.submitted} value={photo.caption} onChange={event => setSelected(items => items.map(item => item.id === photo.id ? { ...item, caption: event.target.value } : item))} className={`${WIP_INPUT} !mt-1 !rounded-xl !text-sm`} /></label>
          </div>)}</div>}
          <input ref={photoInput} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" onChange={event => void selectPhotos(event.target.files)} className="sr-only" tabIndex={-1} aria-label={c("addPhotos")} />
          {selected.length < 6 && <button type="button" onClick={() => photoInput.current?.click()} className={`flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-zinc-300 dark:border-white/[0.12] bg-[#f5f5f7] dark:bg-[#18181b] px-5 transition-colors hover:bg-zinc-100 dark:hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 ${selected.length ? "py-5" : "py-12"}`}><ImagePlus size={28} strokeWidth={1.4} className="text-zinc-500 dark:text-zinc-400" /><span className="text-sm font-semibold">{c(preparing ? "preparingPhotos" : "addPhotos")}</span>{!selected.length && <span className="max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c("coverHint")}</span>}</button>}
          <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{c("photosHint")}</p>
        </>}
      </section>
      <label className="block text-sm font-semibold">{c("titleLabel")}<input name="title" required minLength={3} maxLength={100} defaultValue={project?.title} placeholder={c("titleHint")} className={WIP_INPUT} /></label>
      <label className="block text-sm font-semibold">{c("description")}<textarea name="description" required minLength={20} maxLength={4000} rows={5} defaultValue={project?.description} placeholder={c("descriptionHint")} className={WIP_INPUT} /></label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-semibold">{c("category")}<select name="category" defaultValue={project?.category || "ESP32"} className={WIP_INPUT}>{WIP_CATEGORIES.map(value => <option key={value} value={value}>{value === "Other" ? c("other") : value === "Robotics" ? c("robotics") : value}</option>)}</select></label>
        <label className="block text-sm font-semibold">{c("status")}<select name="status" defaultValue={project?.status || "building"} className={WIP_INPUT}>{WIP_STATES.map(value => <option key={value} value={value}>{c(value)}</option>)}</select></label>
      </div>
      <WipComponents values={materials} pending={pending} onPending={setPending} onChange={setMaterials} />
      <label className="block text-sm font-semibold">{c("next")} <span className="font-normal text-zinc-400">· {c("optional")}</span><textarea name="next_step" maxLength={800} rows={2} defaultValue={project?.next_step} placeholder={c("nextHint")} className={WIP_INPUT} /></label>
      <label className="block text-sm font-semibold">{c("repository")} <span className="font-normal text-zinc-400">· {c("optional")}</span><input type="url" pattern="https://.*" name="repository_url" maxLength={500} defaultValue={project?.repository_url} placeholder="https://github.com/…" className={WIP_INPUT} /></label>
      <div className="border-t border-zinc-100 dark:border-white/[0.08] pt-7"><label className="block text-sm font-semibold">{c("visibility")}<select name="visibility" value={visibility} onChange={event => setVisibility(event.target.value as "draft" | "members")} className={WIP_INPUT}><option value="members">{c("members")}</option><option value="draft">{c("draft")}</option></select></label><p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400"><LockKeyhole size={15} className="mt-0.5 shrink-0" />{c("visibilityHint")}</p></div>
      {error && <div role="alert" className="rounded-xl bg-rose-50 p-4 text-sm leading-relaxed text-rose-700 dark:bg-rose-950/30 dark:text-rose-300 "><p>{c(error)}</p>{started && <p className="mt-2">{c("partialSaveHint")}</p>}</div>}
      <div className="flex flex-wrap gap-3 pt-2"><button type="submit" className={WIP_BUTTON}>{busy ? c(stage) : c(project ? "save" : visibility === "members" ? "publish" : "create")}{project ? <Check size={16} /> : <ArrowRight size={16} />}</button>{onCancel && <button type="button" className="min-h-11 rounded-full px-5 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06]" onClick={onCancel}>{c("cancel")}</button>}</div>
    </fieldset>
    {(busy || preparing) && <p role="status" className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">{c(preparing ? "preparingPhotos" : stage)}</p>}
  </form>;
}
