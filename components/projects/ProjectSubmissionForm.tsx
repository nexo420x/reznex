"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  CircuitBoard,
  FileCode,
  ImagePlus,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { uploadVerifiedFile } from "@/lib/upload-client";
import GithubProjectImport from "@/components/GithubProjectImport";
import { useSessionDraft } from "@/lib/use-session-draft";
import { prefetchContentTranslation } from "@/lib/use-content-translations";
import { authHref } from "@/lib/auth-navigation";
import { useLocale } from "@/context/LocaleContext";
import { WIP_CATEGORIES, wipHref, wipMaterials, wipRequest, type WipBuild } from "@/lib/wip";
import {
  DESCRIPTION_MAX,
  DIFFICULTIES,
  FORM_CATEGORIES,
  IMAGES_BUCKET,
  MAX_FILE_SIZE_MB,
  MAX_IMAGE_SIZE_MB,
  MAX_UPLOAD_IMAGE_DIMENSION,
  MAX_UPLOAD_IMAGE_QUALITY,
  categoryLabel,
  difficultyLabel,
  formatBytes,
  slugify,
  type ComponentLink,
  type Difficulty,
  type FormErrors,
  type ProjectLinks,
  type UploadedFile,
  type UploadedImage,
} from "@/lib/projects-shared";

/* ─── Upload helpers (unchanged logic) ─────────────────────────────────── */

async function optimizeProjectImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;

  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_UPLOAD_IMAGE_DIMENSION / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      bitmap.close();
      return file;
    }
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", MAX_UPLOAD_IMAGE_QUALITY)
    );
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, {
      type: "image/jpeg",
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}

async function uploadProjectFile(
  file: File,
  path: string,
  options: { contentType?: string; cacheControl?: string }
) {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const result = await uploadVerifiedFile(IMAGES_BUCKET, path, file, {
        contentType: options.contentType || file.type || "application/octet-stream",
        cacheControl: options.cacheControl || "3600",
        upsert: false,
      });
      if (!result.error) return result;
      lastError = result.error;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
    await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
  }
  return { data: null, error: lastError };
}

/* ─── Style tokens (same system as the rest of the site) ───────────────── */

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const FIELD =
  "w-full rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-4 text-base font-medium text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20";

const BTN_DARK =
  "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-5 text-[15px] font-semibold text-white dark:text-zinc-950 " +
  "transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-zinc-800 dark:[@media(hover:hover)]:hover:bg-zinc-200 disabled:opacity-50 " +
  FOCUS;

const BTN_SOFT =
  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-5 text-[15px] font-semibold text-zinc-950 dark:text-white " +
  "transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#e8e8ed]  dark:[@media(hover:hover)]:hover:bg-zinc-800 " +
  FOCUS;

const BTN_PRIMARY =
  "inline-flex h-12 items-center justify-center rounded-full bg-[#facc15] px-7 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color,opacity] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] disabled:cursor-not-allowed disabled:opacity-60 " +
  FOCUS;

const ICON_BTN =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/85 text-zinc-800 backdrop-blur-md  dark:bg-zinc-900/85 dark:text-zinc-200 " +
  "transition-[transform,background-color] duration-150 active:scale-[0.92] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-white  dark:[@media(hover:hover)]:hover:bg-zinc-800 " +
  FOCUS;

/* ─── Small building blocks ────────────────────────────────────────────── */

function Section({
  id,
  title,
  description,
  first,
  children,
}: {
  id: string;
  title: string;
  description: string;
  first?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-28 ${first ? "" : "border-t border-zinc-200 dark:border-white/10 dark:border-white/[0.08] pt-12"}`}
    >
      <h2
        id={`${id}-title`}
        className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-950 dark:text-white"
      >
        {title}
      </h2>
      <p className="mt-2 max-w-xl text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{description}</p>
      <div className="mt-8 space-y-8">{children}</div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[14px] font-semibold text-zinc-950 dark:text-white">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600 dark:text-red-300 " aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-2 text-[13px] leading-[1.45] text-zinc-500 dark:text-zinc-400">{hint}</p>}
      {error && (
        <p role="alert" className="mt-2 text-[13px] font-semibold text-red-600 dark:text-red-300 ">
          {error}
        </p>
      )}
    </div>
  );
}

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: readonly T[];
  value: T | null;
  onChange: (next: T | null) => void;
  render: (option: T) => string;
}) {
  return (
    <div>
      <p className="mb-2 text-[14px] font-semibold text-zinc-950 dark:text-white" id={`${label}-label`}>
        {label}
      </p>
      <div role="group" aria-labelledby={`${label}-label`} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? null : option)}
              className={[
                "inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold",
                "transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] active:duration-75",
                active ? "bg-zinc-950 text-white" : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:text-zinc-200  dark:[@media(hover:hover)]:hover:bg-zinc-800 ",
                FOCUS,
              ].join(" ")}
            >
              {active && <Check size={14} strokeWidth={2.5} aria-hidden="true" />}
              {render(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ChipListInput({
  id,
  values,
  onAdd,
  onRemove,
  placeholder,
}: {
  id: string;
  values: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
}) {
  const { locale } = useLocale();
  const [input, setInput] = useState("");

  function submit() {
    const value = input.trim();
    if (!value) return;
    onAdd(value);
    setInput("");
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
          placeholder={placeholder}
          className={`${FIELD} h-12`}
        />
        <button type="button" onClick={submit} className={BTN_DARK}>
          {locale === "en" ? "Add" : "Adaugă"}
        </button>
      </div>

      {values.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {values.map((value, index) => (
            <li
              key={`${value}-${index}`}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] py-1 pl-3.5 pr-1 text-[14px] font-medium text-zinc-900 dark:text-zinc-100"
            >
              {value}
              <button
                type="button"
                onClick={() => onRemove(index)}
                aria-label={`${locale === "en" ? "Remove" : "Șterge"} ${value}`}
                className={`flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors [@media(hover:hover)]:hover:bg-zinc-200 [@media(hover:hover)]:hover:text-zinc-950 dark:text-white ${FOCUS}`}
              >
                <X size={14} strokeWidth={2.25} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ComponentLinksInput({
  values,
  onAdd,
  onRemove,
}: {
  values: ComponentLink[];
  onAdd: (item: Omit<ComponentLink, "id">) => void;
  onRemove: (id: string) => void;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const trimmedName = name.trim();
    const trimmedUrl = url.trim();

    if (!trimmedName) {
      setError(tr("Numele componentei este obligatoriu.", "Component name is required."));
      return;
    }
    if (!trimmedUrl) {
      setError(tr("Link-ul de achiziție este obligatoriu.", "Purchase link is required."));
      return;
    }

    try {
      const parsed = new URL(trimmedUrl);
      if (!parsed.protocol.startsWith("http")) throw new Error();
    } catch {
      setError(tr("Link-ul nu este valid (ex: https://magazin.ro/produs).", "That link doesn't look valid (e.g. https://store.com/product)."));
      return;
    }

    onAdd({ name: trimmedName, url: trimmedUrl, price: price.trim() });
    setName("");
    setUrl("");
    setPrice("");
    setError("");
  }

  const hostOf = (value: string) => {
    try {
      return new URL(value).hostname.replace(/^www\./, "");
    } catch {
      return value;
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label={tr("Nume componentă", "Component name")}
          placeholder={tr("Nume componentă (ex: ESP32 DevKit V1)", "Component name (e.g. ESP32 DevKit V1)")}
          className={`${FIELD} h-12 sm:col-span-2`}
        />
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-label={tr("Link de achiziție", "Purchase link")}
          placeholder={tr("Link de unde poate fi cumpărată", "Where to buy it")}
          className={`${FIELD} h-12`}
        />
        <div className="flex gap-2">
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            aria-label={tr("Preț", "Price")}
            placeholder={tr("Preț (opțional)", "Price (optional)")}
            className={`${FIELD} h-12`}
          />
          <button type="button" onClick={submit} className={BTN_DARK}>
            {tr("Adaugă", "Add")}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[13px] font-semibold text-red-600 dark:text-red-300 ">
          {error}
        </p>
      )}

      {values.length > 0 && (
        <ul className="divide-y divide-zinc-200 dark:divide-white/[0.08] rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b]">
          {values.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold text-zinc-950 dark:text-white">{item.name}</p>
                <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400">
                  {hostOf(item.url)}
                  {item.price && <span className="font-medium text-zinc-700 dark:text-zinc-200"> · {item.price}</span>}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`${tr("Șterge", "Remove")} ${item.name}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors [@media(hover:hover)]:hover:bg-zinc-200 [@media(hover:hover)]:hover:text-zinc-950 dark:text-white ${FOCUS}`}
              >
                <X size={16} strokeWidth={2.25} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── The form ─────────────────────────────────────────────────────────── */

export default function NewProjectForm({
  userId,
  initialWip,
  onCancel,
  onProjectCreated,
}: {
  userId: string;
  initialWip?: WipBuild;
  onCancel?: () => void;
  onProjectCreated?: () => void;
}) {
  const router = useRouter();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);

  const [title, setTitle] = useState(initialWip?.title || "");
  const [description, setDescription] = useState(initialWip?.description.slice(0, DESCRIPTION_MAX) || "");
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [code, setCode] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [duration, setDuration] = useState("");
  const [category, setCategory] = useState<string | null>(() => {
    const value = initialWip?.category === "Robotics" ? "Robotică" : initialWip?.category;
    return value && FORM_CATEGORIES.includes(value) ? value : null;
  });
  const [materials, setMaterials] = useState<string[]>([]);
  const [electronicComponents, setElectronicComponents] = useState<string[]>(wipMaterials(initialWip?.materials || ""));
  const [componentLinks, setComponentLinks] = useState<ComponentLink[]>([]);
  const [linkGithub, setLinkGithub] = useState("");
  const [linkYoutube, setLinkYoutube] = useState("");
  const [linkWebsite, setLinkWebsite] = useState("");
  const [linkDocs, setLinkDocs] = useState("");
  const publicationId = useRef<string | null>(null);

  const [diagram, setDiagram] = useState<UploadedImage | null>(null);
  const [attachments, setAttachments] = useState<UploadedFile[]>([]);

  const [tableColumns, setTableColumns] = useState<string[]>(["Nume Componentă", "Valoare / Model"]);
  const [tableRows, setTableRows] = useState<Record<string, string>[]>([
    { "Nume Componentă": "", "Valoare / Model": "" },
  ]);
  const [newColName, setNewColName] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingWip, setIsSavingWip] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const diagramInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  /* Free preview URLs when the page closes. */
  const previewUrls = useRef<string[]>([]);
  useEffect(() => {
    previewUrls.current = [...images.map((i) => i.url), ...(diagram ? [diagram.url] : [])];
  }, [images, diagram]);
  useEffect(() => () => previewUrls.current.forEach((url) => URL.revokeObjectURL(url)), []);

  const restoreDraft = useCallback((draftValues: Record<string, unknown>) => {
    if (typeof draftValues.title === "string") setTitle(draftValues.title);
    if (typeof draftValues.description === "string") setDescription(draftValues.description);
    if (typeof draftValues.code === "string") setCode(draftValues.code);
    if (typeof draftValues.duration === "string") setDuration(draftValues.duration);
    if (typeof draftValues.category === "string" && FORM_CATEGORIES.includes(draftValues.category)) setCategory(draftValues.category);
    if (typeof draftValues.difficulty === "string" && DIFFICULTIES.includes(draftValues.difficulty as Difficulty)) setDifficulty(draftValues.difficulty as Difficulty);
    if (Array.isArray(draftValues.materials)) setMaterials(draftValues.materials.filter((v) => typeof v === "string"));
    if (Array.isArray(draftValues.electronicComponents)) setElectronicComponents(draftValues.electronicComponents.filter((v) => typeof v === "string"));
    if (Array.isArray(draftValues.componentLinks)) setComponentLinks(draftValues.componentLinks);
    if (Array.isArray(draftValues.tableColumns)) setTableColumns(draftValues.tableColumns);
    if (Array.isArray(draftValues.tableRows)) setTableRows(draftValues.tableRows);
    if (typeof draftValues.linkGithub === "string") setLinkGithub(draftValues.linkGithub);
    if (typeof draftValues.linkYoutube === "string") setLinkYoutube(draftValues.linkYoutube);
    if (typeof draftValues.linkWebsite === "string") setLinkWebsite(draftValues.linkWebsite);
    if (typeof draftValues.linkDocs === "string") setLinkDocs(draftValues.linkDocs);
  }, []);

  const draft = useSessionDraft(
    `reznex:project-draft:${userId}${initialWip ? `:wip:${initialWip.id}` : ""}`,
    {
      title,
      description,
      code,
      duration,
      category,
      difficulty,
      materials,
      electronicComponents,
      componentLinks,
      tableColumns,
      tableRows,
      linkGithub,
      linkYoutube,
      linkWebsite,
      linkDocs,
    },
    restoreDraft
  );

  /* ── Files ── */

  function addFiles(fileList: FileList | null) {
    if (!fileList) return;
    const all = Array.from(fileList);
    const tooLarge = all.some((file) => file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024);

    const next: UploadedImage[] = all
      .filter((file) => file.type.startsWith("image/") && file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024)
      .map((file) => ({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        url: URL.createObjectURL(file),
        name: file.name,
        file,
      }));

    if (next.length > 0) {
      setImages((prev) => [...prev, ...next]);
      setErrors((prev) => ({ ...prev, images: undefined }));
    }
    if (tooLarge) {
      setErrors((prev) => ({
        ...prev,
        images: tr(
          `Unele imagini depășesc ${MAX_IMAGE_SIZE_MB}MB și au fost omise.`,
          `Some images exceed ${MAX_IMAGE_SIZE_MB} MB and were skipped.`
        ),
      }));
    }
  }

  function removeImage(id: string) {
    setImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((img) => img.id !== id);
    });
  }

  function makeCover(id: string) {
    setImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (!target) return prev;
      return [target, ...prev.filter((img) => img.id !== id)];
    });
  }

  function handleDiagramChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        diagram: tr(`Diagrama depășește limita de ${MAX_IMAGE_SIZE_MB}MB.`, `The diagram exceeds the ${MAX_IMAGE_SIZE_MB} MB limit.`),
      }));
      return;
    }
    if (diagram) URL.revokeObjectURL(diagram.url);
    setDiagram({ id: `diagram-${Date.now()}`, url: URL.createObjectURL(file), name: file.name, file });
    setErrors((prev) => ({ ...prev, diagram: undefined }));
  }

  function removeDiagram() {
    if (diagram) URL.revokeObjectURL(diagram.url);
    setDiagram(null);
  }

  function handleAttachmentsChange(e: React.ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList) return;
    const next: UploadedFile[] = [];
    let tooLarge = false;

    Array.from(fileList).forEach((file) => {
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        tooLarge = true;
      } else {
        next.push({ id: `attach-${file.name}-${Date.now()}-${Math.random()}`, name: file.name, file });
      }
    });

    if (next.length > 0) {
      setAttachments((prev) => [...prev, ...next]);
      setErrors((prev) => ({ ...prev, attachments: undefined }));
    }
    if (tooLarge) {
      setErrors((prev) => ({
        ...prev,
        attachments: tr(
          `Unele fișiere depășesc limita de ${MAX_FILE_SIZE_MB}MB.`,
          `Some files exceed the ${MAX_FILE_SIZE_MB} MB limit.`
        ),
      }));
    }
    e.target.value = "";
  }

  /* ── Spec table ── */

  function addColumn() {
    const name = newColName.trim();
    if (!name || tableColumns.includes(name)) return;
    setTableColumns((prev) => [...prev, name]);
    setTableRows((prev) => prev.map((row) => ({ ...row, [name]: "" })));
    setNewColName("");
  }

  function removeColumn(colName: string) {
    setTableColumns((prev) => prev.filter((c) => c !== colName));
    setTableRows((prev) =>
      prev.map((row) => {
        const copy = { ...row };
        delete copy[colName];
        return copy;
      })
    );
  }

  function addRow() {
    const newRow: Record<string, string> = {};
    tableColumns.forEach((col) => {
      newRow[col] = "";
    });
    setTableRows((prev) => [...prev, newRow]);
  }

  function updateRowValue(rowIndex: number, colName: string, val: string) {
    setTableRows((prev) => prev.map((row, idx) => (idx === rowIndex ? { ...row, [colName]: val } : row)));
  }

  function removeRow(rowIndex: number) {
    setTableRows((prev) => prev.filter((_, idx) => idx !== rowIndex));
  }

  /* ── Validate + submit ── */

  function validate(): boolean {
    const next: FormErrors = {};
    if (!title.trim()) next.title = tr("Titlul proiectului este obligatoriu.", "Project title is required.");
    if (!description.trim()) next.description = tr("Descrierea este obligatorie.", "Description is required.");
    if (images.length === 0) next.images = tr("Adaugă cel puțin o imagine a proiectului.", "Add at least one project image.");
    setErrors((prev) => ({ ...prev, ...next, diagram: prev.diagram, attachments: prev.attachments }));

    const firstInvalid = next.title ? "project-title" : next.description ? "project-description" : next.images ? "project-images" : null;
    if (firstInvalid) {
      const el = document.getElementById(firstInvalid);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      (el as HTMLElement | null)?.focus({ preventScroll: true });
      return false;
    }
    return true;
  }

  async function handleSaveAsWip() {
    if (isSubmitting || isSavingWip || submitted) return;

    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();
    if (trimmedTitle.length < 3 || trimmedDesc.length < 20) {
      const next: FormErrors = {};
      if (trimmedTitle.length < 3) {
        next.title = tr(
          "Adaugă un titlu de cel puțin 3 caractere pentru a salva ca proiect în lucru.",
          "Add a title of at least 3 characters to save as work in progress."
        );
      }
      if (trimmedDesc.length < 20) {
        next.description = tr(
          "Adaugă o descriere de cel puțin 20 de caractere pentru a salva ca proiect în lucru.",
          "Add a description of at least 20 characters to save as work in progress."
        );
      }
      setErrors((prev) => ({ ...prev, ...next }));
      const targetId = next.title ? "project-title" : "project-description";
      const el = document.getElementById(targetId);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      (el as HTMLElement | null)?.focus({ preventScroll: true });
      return;
    }

    setIsSavingWip(true);
    setSubmitError(null);
    try {
      const normalizedCategory =
        category === "Robotică"
          ? "Robotics"
          : category && (WIP_CATEGORIES as readonly string[]).includes(category)
          ? category
          : "Other";
      let repositoryUrl = "";
      if (linkGithub.trim()) {
        try {
          const parsed = new URL(linkGithub.trim());
          if (parsed.protocol === "https:" && !parsed.username && !parsed.password) {
            repositoryUrl = parsed.toString();
          }
        } catch {
          repositoryUrl = "";
        }
      }
      const id = crypto.randomUUID();
      const created = await wipRequest<{ id: string }>("/api/wip", "POST", {
        id,
        title: trimmedTitle,
        description: trimmedDesc,
        category: normalizedCategory,
        status: "building",
        visibility: "draft",
        materials: electronicComponents.join("\n"),
        repository_url: repositoryUrl,
      });
      draft.clear();
      setSubmitted(true);
      router.push(wipHref({ id: created.id || id }));
    } catch {
      setSubmitError(
        tr(
          "Nu am putut salva proiectul în lucru acum. Poți încerca din nou sau merge direct la Proiecte în lucru.",
          "Couldn't save your work-in-progress draft right now. Please try again or open Work in progress."
        )
      );
      setIsSavingWip(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting || submitted) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setStatus(null);

    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) {
        window.location.assign(authHref(initialWip ? `/projects/new?wip=${initialWip.id}` : "/projects/new", "publish"));
        return;
      }

      if (user.id !== userId) throw new Error(tr("Contul s-a schimbat. Reîncarcă pagina înainte de publicare.", "Your account has changed. Reload the page before publishing."));
      if (initialWip) {
        const { data: existing, error: lookupError } = await supabase.from("projects").select("slug").eq("source_wip_id", initialWip.id).eq("user_id", user.id).maybeSingle();
        if (lookupError) throw lookupError;
        if (existing?.slug) { draft.clear(); setSubmitted(true); router.push(`/projects/${encodeURIComponent(existing.slug)}`); return; }
        publicationId.current ||= crypto.randomUUID();
      }

      const uploadedUrls: string[] = [];
      for (let i = 0; i < images.length; i += 1) {
        const img = images[i];
        setStatus(tr(`Se încarcă imaginile (${i + 1}/${images.length})...`, `Uploading images (${i + 1}/${images.length})...`));
        const optimizedFile = await optimizeProjectImage(img.file);
        const extension = optimizedFile.name.split(".").pop() || "jpg";
        const path = `${user.id}/gallery-${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

        const { error: uploadError } = await uploadProjectFile(optimizedFile, path, {
          contentType: optimizedFile.type,
        });

        if (uploadError) {
          const isMissingBucket = /bucket not found/i.test(uploadError.message);
          const isNetworkError = /failed to fetch|network|timeout/i.test(uploadError.message);
          setSubmitError(
            isMissingBucket
              ? tr(`Bucket-ul "${IMAGES_BUCKET}" nu există în Supabase.`, `The "${IMAGES_BUCKET}" storage bucket wasn't found.`)
              : isNetworkError
                ? tr(
                    `Conexiunea s-a întrerupt la încărcarea "${img.name}". Am încercat automat de 3 ori; verifică internetul și apasă din nou Publică.`,
                    `The connection dropped while uploading "${img.name}". We tried three times; check your connection and try publishing again.`
                  )
                : tr(`Încărcarea "${img.name}" a eșuat: ${uploadError.message}`, `Couldn't upload "${img.name}": ${uploadError.message}`)
          );
          setStatus(null);
          setIsSubmitting(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
        uploadedUrls.push(publicUrlData.publicUrl);
      }

      let diagramUrl: string | null = null;
      if (diagram) {
        setStatus(tr("Se încarcă schema...", "Uploading the schematic..."));
        const ext = diagram.file.name.split(".").pop() || "jpg";
        const path = `${user.id}/diagram-${Date.now()}.${ext}`;
        const { error: uploadError } = await uploadVerifiedFile(IMAGES_BUCKET, path, diagram.file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
        diagramUrl = data.publicUrl;
      }

      const uploadedAttachments: { name: string; url: string }[] = [];
      for (let i = 0; i < attachments.length; i += 1) {
        const att = attachments[i];
        setStatus(tr(`Se încarcă fișierele (${i + 1}/${attachments.length})...`, `Uploading files (${i + 1}/${attachments.length})...`));
        const ext = att.file.name.split(".").pop() || "zip";
        const path = `${user.id}/files-${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadError } = await uploadVerifiedFile(IMAGES_BUCKET, path, att.file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
        uploadedAttachments.push({ name: att.name, url: data.publicUrl });
      }

      setStatus(tr("Se salvează proiectul...", "Saving your project..."));

      const links: ProjectLinks = {
        github: linkGithub.trim() || undefined,
        youtube: linkYoutube.trim() || undefined,
        website: linkWebsite.trim() || undefined,
        docs: linkDocs.trim() || undefined,
      };

      const cleanedCustomTable = {
        columns: tableColumns,
        rows: tableRows.filter((row) => Object.values(row).some((val) => val.trim() !== "")),
      };

      const cleanedComponentLinks = componentLinks.map(({ name, url, price }) => ({
        name,
        url,
        price: price || null,
      }));

      const { data: createdProject, error } = await supabase
        .from("projects")
        .insert({
          ...(initialWip ? { id: publicationId.current, source_wip_id: initialWip.id } : {}),
          title,
          description,
          slug: initialWip ? `${slugify(title)}-${publicationId.current!.slice(0, 8)}` : slugify(title),
          image_url: uploadedUrls[0] || null,
          gallery: uploadedUrls,
          user_id: user.id,
          category,
          difficulty,
          duration: duration.trim() || null,
          materials,
          electronic_components: electronicComponents,
          component_links: cleanedComponentLinks,
          links,
          code: code.trim() || null,
          diagram_url: diagramUrl,
          custom_tables: cleanedCustomTable,
          attachments: uploadedAttachments.length > 0 ? uploadedAttachments : null,
        })
        .select("id, slug")
        .single();

      if (error) {
        if (initialWip) {
          const { data: existing } = await supabase.from("projects").select("slug").eq("source_wip_id", initialWip.id).eq("user_id", user.id).maybeSingle();
          if (existing?.slug) { draft.clear(); setSubmitted(true); router.push(`/projects/${encodeURIComponent(existing.slug)}`); return; }
        }
        setSubmitError(initialWip
          ? tr("Nu am putut publica implementarea. Verifică dacă WIP-ul mai există în contul tău și reîncearcă; detaliile completate sunt păstrate.", "We couldn’t publish your implementation. Check that the WIP still exists in your account and try again; your edits are preserved.")
          : tr(`Publicarea a eșuat: ${error.message}`, `Couldn't publish the project: ${error.message}`));
        setStatus(null);
        setIsSubmitting(false);
        return;
      }

      if (createdProject?.id) {
        void prefetchContentTranslation("projects", createdProject.id);
        void fetch("/api/projects/published-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId: String(createdProject.id),
            locale: locale === "en" ? "en" : "ro",
          }),
        }).catch(() => {});
      }

      draft.clear();
      setSubmitted(true);
      setStatus(tr("Proiect publicat.", "Project published."));
      onProjectCreated?.();
      router.push(createdProject?.slug ? `/projects/${createdProject.slug}` : "/projects");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatus(null);
      if (msg.toLowerCase().includes("failed to fetch")) {
        setSubmitError(
          tr(
            "Eroare de conexiune la rețea. Verifică conexiunea la internet sau dezactivează extensiile de tip adblocker și încearcă din nou.",
            "Network error. Check your internet connection or disable ad-blocking extensions, then try again."
          )
        );
      } else {
        setSubmitError(tr(`Eroare: ${msg}`, `Error: ${msg}`));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  /* ── Navigation between sections (desktop) ── */

  const basicsDone = Boolean(title.trim() && description.trim());
  const mediaDone = images.length > 0;
  const nav = [
    { id: "sec-media", label: tr("Imagini și schemă", "Images and schematic"), required: true, done: mediaDone },
    { id: "sec-basics", label: tr("Despre proiect", "About the project"), required: true, done: basicsDone },
    { id: "sec-hardware", label: tr("Hardware", "Hardware"), required: false, done: false },
    { id: "sec-specs", label: tr("Specificații și cod", "Specs and code"), required: false, done: false },
    { id: "sec-links", label: tr("Linkuri", "Links"), required: false, done: false },
  ];

  const busy = isSubmitting || isSavingWip || submitted;

  return (
    <form onSubmit={handleSubmit} noValidate className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
      {/* Section index */}
      <nav aria-label={tr("Secțiunile formularului", "Form sections")} className="hidden lg:block">
        <ol className="sticky top-28 space-y-1">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-zinc-700 transition-colors [@media(hover:hover)]:hover:bg-[#f5f5f7] dark:bg-[#18181b]  dark:text-zinc-200  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${FOCUS}`}
              >
                <span>{item.label}</span>
                {item.required ? (
                  <span
                    aria-label={item.done ? tr("Completat", "Done") : tr("Obligatoriu", "Required")}
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      item.done ? "bg-zinc-950 text-white" : "ring-1 ring-inset ring-zinc-300"
                    }`}
                  >
                    {item.done && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                  </span>
                ) : (
                  <span className="text-[12px] text-zinc-400">{tr("Opțional", "Optional")}</span>
                )}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="min-w-0 rounded-[32px] border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-[#121215]/90 p-4 shadow-[0_18px_42px_rgba(24,24,27,0.04)] backdrop-blur-sm sm:p-6 lg:p-8">
        {/* Import + draft note */}
        <div className="mb-8 rounded-2xl border border-zinc-200 dark:border-white/10 bg-[#f7f7f5] p-4 sm:p-5 dark:bg-zinc-900">
          <GithubProjectImport
            disabled={isSubmitting}
            onImport={(imported) => {
              setTitle((value) => (value.trim() ? value : imported.title));
              setDescription((value) => (value.trim() ? value : imported.description));
              setLinkGithub((value) => (value.trim() ? value : imported.github));
              setLinkDocs((value) => (value.trim() ? value : imported.docs));
            }}
          />
          <p role="status" className="mt-4 text-[13px] leading-[1.5] text-zinc-500 dark:text-zinc-400">
            {draft.storageError
              ? tr(
                  "Browserul nu permite salvarea ciornei. Păstrează pagina deschisă până publici.",
                  "Your browser can't save this draft. Keep this page open until you publish."
                )
              : draft.restored
                ? tr(
                    "Am recuperat ciorna ta. Textele se păstrează pe acest dispozitiv; după reîncărcare, fotografiile și fișierele trebuie selectate din nou.",
                    "Your draft is back. Text is saved on this device; after reloading, you'll need to select your photos and files again."
                  )
                : tr(
                    "Textele ciornei se păstrează pe acest dispozitiv, inclusiv după închiderea aplicației. Fotografiile și fișierele trebuie selectate din nou după reîncărcare.",
                    "Draft text is saved on this device, even after you close the app. You'll need to select your photos and files again after reloading."
                  )}
          </p>
        </div>

        <div className="space-y-14">
          {/* 1. Media */}
          <Section
            first
            id="sec-media"
            title={tr("Imagini și schemă", "Images and schematic")}
            description={tr(
              "Începe cu pozele. Prima imagine devine coperta proiectului și te ajută să atragi atenția imediat.",
              "Start with the photos. The first image becomes the project cover and immediately grabs attention."
            )}
          >
            <Field label={tr("Fotografii", "Photos")} htmlFor="project-images" required error={errors.images}>
              <button
                type="button"
                id="project-images"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingOver(true);
                }}
                onDragLeave={() => setIsDraggingOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingOver(false);
                  addFiles(e.dataTransfer.files);
                }}
                className={[
                  "flex w-full flex-col items-center justify-center rounded-[24px] border-2 border-dashed px-6 py-10 text-center",
                  "transition-[background-color,border-color] duration-150",
                  isDraggingOver
                    ? "border-zinc-950 bg-white dark:bg-zinc-900 "
                    : errors.images
                      ? "border-red-400 bg-red-50/40 dark:bg-red-950/30 "
                      : "border-zinc-300 bg-[#f5f5f7] dark:bg-[#18181b] [@media(hover:hover)]:hover:border-zinc-500 dark:border-white/10 ",
                  FOCUS,
                ].join(" ")}
              >
                <ImagePlus size={28} strokeWidth={1.75} className="text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                <span className="mt-3 text-[16px] font-semibold text-zinc-950 dark:text-white">
                  {tr("Alege fotografii sau trage-le aici", "Choose photos or drag them here")}
                </span>
                <span className="mt-1 text-[13px] text-zinc-500 dark:text-zinc-400">
                  PNG, JPG, WEBP · {tr(`maxim ${MAX_IMAGE_SIZE_MB}MB per imagine`, `max. ${MAX_IMAGE_SIZE_MB} MB per image`)}
                </span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = "";
                }}
              />

              {errors.images && !initialWip && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-[#f5f5f7] px-4 py-3 text-[13px] dark:border-white/[0.08] dark:bg-[#18181b]">
                  <span className="text-zinc-600 dark:text-zinc-300">
                    {tr(
                      "N-ai poze încă? Poți salva tot ce ai scris ca proiect privat în lucru.",
                      "No photos yet? You can save what you wrote as a private work-in-progress draft."
                    )}
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSaveAsWip}
                    className={`font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-700 disabled:opacity-50 dark:text-[#c8f044] dark:hover:text-[#d8f66d] ${FOCUS}`}
                  >
                    {isSavingWip
                      ? tr("Se salvează...", "Saving...")
                      : tr("Salvează ca proiect în lucru", "Save as work in progress")}
                  </button>
                </div>
              )}

              {images.length > 0 && (
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {images.map((img, i) => (
                    <li key={img.id} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                      {i === 0 && (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/80 px-2.5 py-1 text-[12px] font-semibold text-zinc-950 dark:text-white backdrop-blur-md dark:bg-zinc-900/80">
                          {tr("Copertă", "Cover")}
                        </span>
                      )}
                      <div className="absolute right-2 top-2 flex gap-1.5">
                        {i !== 0 && (
                          <button
                            type="button"
                            onClick={() => makeCover(img.id)}
                            aria-label={tr(`Folosește ${img.name} ca copertă`, `Use ${img.name} as the cover`)}
                            title={tr("Fă copertă", "Make cover")}
                            className={ICON_BTN}
                          >
                            <Star size={16} strokeWidth={2} aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(img.id)}
                          aria-label={tr(`Șterge ${img.name}`, `Remove ${img.name}`)}
                          className={ICON_BTN}
                        >
                          <X size={16} strokeWidth={2.25} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Field>

            <Field
              label={tr("Schemă electronică / diagramă", "Circuit schematic / diagram")}
              htmlFor="project-diagram"
              error={errors.diagram}
              hint={tr("Opțional. O imagine cu schema de conexiuni.", "Optional. An image of the wiring schematic.")}
            >
              {diagram ? (
                <div className="flex items-center gap-4 rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={diagram.url} alt="" className="h-16 w-24 shrink-0 rounded-xl bg-white object-contain dark:bg-zinc-900" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-zinc-950 dark:text-white">{diagram.name}</p>
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400">{formatBytes(diagram.file.size)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={removeDiagram}
                    aria-label={tr("Șterge schema", "Remove the schematic")}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors [@media(hover:hover)]:hover:bg-zinc-200 [@media(hover:hover)]:hover:text-zinc-950 dark:text-white ${FOCUS}`}
                  >
                    <X size={16} strokeWidth={2.25} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button type="button" id="project-diagram" onClick={() => diagramInputRef.current?.click()} className={BTN_SOFT}>
                  <CircuitBoard size={18} strokeWidth={1.75} aria-hidden="true" />
                  {tr("Alege schema", "Choose a schematic")}
                </button>
              )}
              <input ref={diagramInputRef} type="file" accept="image/*" className="hidden" onChange={handleDiagramChange} />
            </Field>
          </Section>

          {/* 2. About */}
          <Section
            id="sec-basics"
            title={tr("Despre proiect", "About the project")}
            description={tr(
              "Un titlu clar și o descriere scurtă spun comunității ce ai construit.",
              "A clear title and a short description tell the community what you built."
            )}
          >
            <Field label={tr("Titlu proiect", "Project title")} htmlFor="project-title" required error={errors.title}>
              <input
                id="project-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
                }}
                aria-invalid={Boolean(errors.title)}
                placeholder={tr("ex: Stație meteo ESP32", "e.g. ESP32 weather station")}
                className={`${FIELD} h-12 ${errors.title ? "ring-2 ring-red-500" : ""}`}
              />
            </Field>

            <Field
              label={tr("Descriere", "Description")}
              htmlFor="project-description"
              required
              error={errors.description}
              hint={`${description.length}/${DESCRIPTION_MAX}`}
            >
              <textarea
                id="project-description"
                value={description}
                maxLength={DESCRIPTION_MAX}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
                }}
                rows={4}
                aria-invalid={Boolean(errors.description)}
                placeholder={tr("Scurtă prezentare a funcționalităților...", "A short overview of what your project does...")}
                className={`${FIELD} resize-none py-3 leading-[1.5] ${errors.description ? "ring-2 ring-red-500" : ""}`}
              />
            </Field>

            <PillGroup
              label={tr("Categorie", "Category")}
              options={FORM_CATEGORIES}
              value={category}
              onChange={setCategory}
              render={(c) => categoryLabel(locale, c)}
            />

            <div className="grid gap-8 sm:grid-cols-2">
              <PillGroup
                label={tr("Dificultate", "Difficulty")}
                options={DIFFICULTIES}
                value={difficulty}
                onChange={setDifficulty}
                render={(d) => difficultyLabel(locale, d)}
              />
              <Field label={tr("Timp estimat de execuție", "Estimated build time")} htmlFor="project-duration">
                <input
                  id="project-duration"
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder={tr("ex: 2 ore, un weekend", "e.g. 2 hours, a weekend")}
                  className={`${FIELD} h-12`}
                />
              </Field>
            </div>
          </Section>

          {/* 3. Hardware */}
          <Section
            id="sec-hardware"
            title={tr("Hardware", "Hardware")}
            description={tr(
              "Ce ai folosit și de unde poate cumpăra cineva aceleași componente.",
              "What you used, and where someone can buy the same parts."
            )}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <Field label={tr("Componente hardware", "Hardware components")} htmlFor="project-components">
                <ChipListInput
                  id="project-components"
                  values={electronicComponents}
                  onAdd={(v) => setElectronicComponents((prev) => [...prev, v])}
                  onRemove={(i) => setElectronicComponents((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder={tr("ex: ESP32, senzor BME280", "e.g. ESP32, BME280 sensor")}
                />
              </Field>
              <Field label={tr("Ustensile și materiale", "Tools and materials")} htmlFor="project-materials">
                <ChipListInput
                  id="project-materials"
                  values={materials}
                  onAdd={(v) => setMaterials((prev) => [...prev, v])}
                  onRemove={(i) => setMaterials((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder={tr("ex: breadboard", "e.g. breadboard")}
                />
              </Field>
            </div>

            <Field
              label={tr("Unde se cumpără componentele", "Where to buy the components")}
              hint={tr(
                "Opțional. Vizitatorii pot da click pe fiecare componentă și ajung direct la comerciant. Prețul e orientativ.",
                "Optional. Visitors can click a component to go straight to the seller. The price is an estimate."
              )}
            >
              <ComponentLinksInput
                values={componentLinks}
                onAdd={(item) =>
                  setComponentLinks((prev) => [...prev, { id: `comp-${Date.now()}-${Math.random()}`, ...item }])
                }
                onRemove={(id) => setComponentLinks((prev) => prev.filter((c) => c.id !== id))}
              />
            </Field>
          </Section>

          {/* 4. Specs + code */}
          <Section
            id="sec-specs"
            title={tr("Specificații și cod", "Specs and code")}
            description={tr(
              "Pinout-uri, date tehnice și codul principal. Tot ce ajută pe cineva să reia proiectul.",
              "Pinouts, technical data and the main code: everything someone needs to rebuild it."
            )}
          >
            <Field label={tr("Tabel de specificații / pinout", "Specifications / pinout table")}>
              <div className="mb-3 flex max-w-md gap-2">
                <input
                  type="text"
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addColumn();
                    }
                  }}
                  aria-label={tr("Nume coloană nouă", "New column name")}
                  placeholder={tr("Coloană nouă (ex: Pin)", "New column (e.g. Pin)")}
                  className={`${FIELD} h-11`}
                />
                <button type="button" onClick={addColumn} className={BTN_SOFT}>
                  <Plus size={16} strokeWidth={2.25} aria-hidden="true" />
                  {tr("Coloană", "Column")}
                </button>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b]">
                <table className="w-full min-w-[320px] text-left">
                  <thead>
                    <tr>
                      {tableColumns.map((col) => (
                        <th key={col} scope="col" className="min-w-[140px] px-3 pb-2 pt-3 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200">
                          <span className="flex items-center justify-between gap-1">
                            <span className="truncate">{col}</span>
                            <button
                              type="button"
                              onClick={() => removeColumn(col)}
                              aria-label={tr(`Șterge coloana ${col}`, `Remove column ${col}`)}
                              className={`flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 transition-colors [@media(hover:hover)]:hover:text-red-600 ${FOCUS}`}
                            >
                              <X size={14} strokeWidth={2.25} aria-hidden="true" />
                            </button>
                          </span>
                        </th>
                      ))}
                      <th className="w-10 px-1" />
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {tableColumns.map((col) => (
                          <td key={col} className="px-2 py-1">
                            <input
                              type="text"
                              value={row[col] || ""}
                              onChange={(e) => updateRowValue(rowIndex, col, e.target.value)}
                              aria-label={`${col}, ${tr("rândul", "row")} ${rowIndex + 1}`}
                              placeholder="…"
                              className="h-10 w-full rounded-xl bg-white px-3 text-[15px] font-medium text-zinc-950 dark:text-white outline-none transition-shadow focus:ring-2 focus:ring-zinc-950 dark:bg-zinc-900"
                            />
                          </td>
                        ))}
                        <td className="px-1 text-center">
                          <button
                            type="button"
                            onClick={() => removeRow(rowIndex)}
                            aria-label={tr(`Șterge rândul ${rowIndex + 1}`, `Remove row ${rowIndex + 1}`)}
                            className={`flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors [@media(hover:hover)]:hover:text-red-600 ${FOCUS}`}
                          >
                            <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="px-3 pb-3 pt-1">
                  <button
                    type="button"
                    onClick={addRow}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold text-zinc-950 dark:text-white transition-colors [@media(hover:hover)]:hover:bg-white ${FOCUS}`}
                  >
                    <Plus size={16} strokeWidth={2.25} aria-hidden="true" />
                    {tr("Adaugă rând", "Add row")}
                  </button>
                </div>
              </div>
            </Field>

            <Field label={tr("Cod sursă", "Source code")} htmlFor="project-code" hint={tr("Opțional. Secvența principală de cod.", "Optional. The main code snippet.")}>
              <textarea
                id="project-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={8}
                spellCheck={false}
                placeholder={tr("// Lipește secvența principală de cod...", "// Paste the main code snippet here...")}
                className="w-full resize-y rounded-2xl bg-zinc-950 p-4 font-mono text-[13px] leading-[1.6] text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 dark:placeholder:text-zinc-400"
              />
            </Field>

            <Field
              label={tr("Arhive și fișiere (cod, Gerber)", "Archives and files (code, Gerber)")}
              error={errors.attachments}
              hint={tr(`Maxim ${MAX_FILE_SIZE_MB}MB per fișier.`, `Max. ${MAX_FILE_SIZE_MB} MB per file.`)}
            >
              <button type="button" onClick={() => attachmentInputRef.current?.click()} className={BTN_SOFT}>
                <FileCode size={18} strokeWidth={1.75} aria-hidden="true" />
                {tr("Alege fișiere", "Choose files")}
              </button>
              <input ref={attachmentInputRef} type="file" multiple className="hidden" onChange={handleAttachmentsChange} />

              {attachments.length > 0 && (
                <ul className="mt-3 divide-y divide-zinc-200 dark:divide-white/[0.08] rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b]">
                  {attachments.map((att) => (
                    <li key={att.id} className="flex items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold text-zinc-950 dark:text-white">{att.name}</p>
                        <p className="text-[13px] text-zinc-500 dark:text-zinc-400">{formatBytes(att.file.size)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachments((prev) => prev.filter((x) => x.id !== att.id))}
                        aria-label={tr(`Șterge ${att.name}`, `Remove ${att.name}`)}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors [@media(hover:hover)]:hover:bg-zinc-200 [@media(hover:hover)]:hover:text-zinc-950 dark:text-white ${FOCUS}`}
                      >
                        <X size={16} strokeWidth={2.25} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Field>
          </Section>

          {/* 5. Links */}
          <Section
            id="sec-links"
            title={tr("Linkuri", "Links")}
            description={tr(
              "Repository, demo video, site sau documentație. Toate sunt opționale.",
              "Repository, demo video, website or docs. All optional."
            )}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="GitHub" htmlFor="link-github">
                <input id="link-github" type="url" value={linkGithub} onChange={(e) => setLinkGithub(e.target.value)} placeholder="https://github.com/…" className={`${FIELD} h-12`} />
              </Field>
              <Field label="YouTube" htmlFor="link-youtube">
                <input id="link-youtube" type="url" value={linkYoutube} onChange={(e) => setLinkYoutube(e.target.value)} placeholder="https://youtube.com/…" className={`${FIELD} h-12`} />
              </Field>
              <Field label={tr("Website proiect", "Project website")} htmlFor="link-website">
                <input id="link-website" type="url" value={linkWebsite} onChange={(e) => setLinkWebsite(e.target.value)} placeholder="https://…" className={`${FIELD} h-12`} />
              </Field>
              <Field label={tr("Documentație", "Documentation")} htmlFor="link-docs">
                <input id="link-docs" type="url" value={linkDocs} onChange={(e) => setLinkDocs(e.target.value)} placeholder="https://…" className={`${FIELD} h-12`} />
              </Field>
            </div>
          </Section>
        </div>

        {/* Action bar: floats above the content, stays reachable on long forms */}
        <div className="sticky bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 mt-14">
          <div className="flex flex-col gap-3 rounded-[24px] bg-white/80 dark:bg-[#121215]/90 px-4 py-3 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-[#121215] sm:flex-row sm:items-center sm:justify-between sm:pl-5">
            <p aria-live="polite" className={`min-w-0 text-[14px] leading-snug ${submitError ? "font-semibold text-red-600 dark:text-red-300 " : "text-zinc-600 dark:text-zinc-400 "}`}>
              {submitError ||
                status ||
                tr("Titlul, descrierea și o imagine sunt obligatorii.", "A title, a description and one image are required.")}
            </p>
            <div className="flex shrink-0 items-center justify-end gap-2">
              <Link
                href="/projects"
                onClick={(event) => {
                  if (onCancel) {
                    event.preventDefault();
                    onCancel();
                  }
                }}
                className={`${BTN_SOFT} ${busy ? "pointer-events-none opacity-50" : ""}`}
                aria-disabled={busy}
              >
                {tr("Anulează", "Cancel")}
              </Link>
              <button type="submit" disabled={busy} className={BTN_PRIMARY}>
                {isSubmitting ? tr("Se publică...", "Publishing...") : tr("Publică proiectul", "Publish project")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
