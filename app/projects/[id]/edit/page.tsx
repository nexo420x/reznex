"use client";

/**
 * app/projects/[id]/edit/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Pagina pentru editarea unui proiect existent.
 * Preia datele curente din Supabase și le populează în formular.
 * Păstrează exact același stil vizual și componente din formularul de adăugare.
 * Permite păstrarea imaginilor existente sau adăugarea unora noi.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowLeft,
  ImagePlus,
  X,
  Code2,
  Clock,
  Gauge,
  Wrench,
  Cpu,
  Languages,
  Library,
  Link2,
  Check,
  Tag,
} from "lucide-react";

const CATEGORIES = [
  "Arduino",
  "ESP32",
  "STM32",
  "Raspberry Pi",
  "PCB",
  "IoT",
  "Robotică",
  "Automatizări",
];

const DIFFICULTIES = ["Începător", "Intermediar", "Avansat"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

type ExistingImage = {
  id: string;
  url: string;
  isNew: false;
};

type NewUploadedImage = {
  id: string;
  url: string; // Blob preview local
  name: string;
  file: File;
  isNew: true;
};

type ImageItem = ExistingImage | NewUploadedImage;

type ProjectLinks = {
  github?: string;
  youtube?: string;
  website?: string;
  docs?: string;
};

type FormErrors = {
  title?: string;
  description?: string;
  images?: string;
  submit?: string;
};

const IMAGES_BUCKET = "project-images";
const MAX_IMAGE_SIZE_MB = 8;

export default function EditProjectPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  // State-urile formularului populate inițial ca goale
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<ImageItem[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [code, setCode] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [duration, setDuration] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [materials, setMaterials] = useState<string[]>([]);
  const [electronicComponents, setElectronicComponents] = useState<string[]>([]);
  const [tools, setTools] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [libraries, setLibraries] = useState<string[]>([]);
  
  // Linkuri distincte
  const [linkGithub, setLinkGithub] = useState("");
  const [linkYoutube, setLinkYoutube] = useState("");
  const [linkWebsite, setLinkWebsite] = useState("");
  const [linkDocs, setLinkDocs] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const descriptionMax = 220;

  // Încărcarea datelor inițiale ale proiectului
  useEffect(() => {
    async function loadProject() {
      if (!params.id) return;
      setIsLoading(true);

      const { data: project, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error || !project) {
        setErrors({ submit: "Proiectul nu a fost găsit sau a apărut o eroare." });
        setIsLoading(false);
        return;
      }

      // Verificare RLS & Securitate la nivel de Client: doar autorul editează
      const { data: sessionData } = await supabase.auth.getSession();
      const currentUserId = sessionData?.session?.user?.id;
      
      if (!currentUserId || project.user_id !== currentUserId) {
        setErrors({ submit: "Nu ai permisiunea de a edita acest proiect." });
        setIsLoading(false);
        return;
      }

      // Populam inputurile cu valorile salvate anterior
      setTitle(project.title || "");
      setDescription(project.description || "");
      setCode(project.code || "");
      setDifficulty(project.difficulty || null);
      setDuration(project.duration || "");
      setCategory(project.category || null);
      setMaterials(Array.isArray(project.materials) ? project.materials : []);
      setElectronicComponents(Array.isArray(project.electronic_components) ? project.electronic_components : []);
      setTools(Array.isArray(project.tools) ? project.tools : []);
      setLanguages(Array.isArray(project.languages) ? project.languages : []);
      setLibraries(Array.isArray(project.libraries) ? project.libraries : []);

      // Destructurare obiect JSON links
      if (project.links) {
        setLinkGithub(project.links.github || "");
        setLinkYoutube(project.links.youtube || "");
        setLinkWebsite(project.links.website || "");
        setLinkDocs(project.links.docs || "");
      }

      // Reconstruim lista de imagini din galerie
      const galleryUrls: string[] = Array.isArray(project.gallery) ? project.gallery : [];
      const initialImages: ImageItem[] = galleryUrls.map((url, index) => ({
        id: `existing-${index}-${Date.now()}`,
        url,
        isNew: false,
      }));
      setImages(initialImages);
      
      setIsLoading(false);
    }

    loadProject();
  }, [params.id]);

  // Funcție pentru adăugarea fișierelor noi (la fel ca în NewProjectForm)
  function addFiles(fileList: FileList | null) {
    if (!fileList) return;

    const tooLarge = Array.from(fileList).some(
      (file) => file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024
    );

    const next: NewUploadedImage[] = Array.from(fileList)
      .filter(
        (file) =>
          file.type.startsWith("image/") &&
          file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024
      )
      .map((file) => ({
        id: `new-${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        url: URL.createObjectURL(file),
        name: file.name,
        file,
        isNew: true,
      }));

    if (next.length > 0) {
      setImages((prev) => [...prev, ...next]);
      setErrors((prev) => ({ ...prev, images: undefined }));
    }

    if (tooLarge) {
      setErrors((prev) => ({
        ...prev,
        images: `Unele imagini depășesc ${MAX_IMAGE_SIZE_MB}MB și nu au fost adăugate.`,
      }));
    }
  }

  function removeImage(id: string) {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!title.trim()) next.title = "Titlul proiectului este obligatoriu.";
    if (!description.trim()) next.description = "Descrierea scurtă este obligatorie.";
    if (images.length === 0) next.images = "Adaugă cel puțin o imagine a proiectului.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !user) return;

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    try {
      const finalUrls: string[] = [];

      for (const img of images) {
        if (!img.isNew) {
          // Păstrăm URL-ul imaginii deja existente
          finalUrls.push(img.url);
        } else {
          // Urcăm imaginile proaspăt adăugate
          const extension = img.file.name.split(".").pop() || "jpg";
          const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

          const { error: uploadError } = await supabase.storage
            .from(IMAGES_BUCKET)
            .upload(path, img.file, {
              contentType: img.file.type || "image/jpeg",
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            setErrors((prev) => ({
              ...prev,
              submit: `Încărcarea imaginii "${img.name}" a eșuat: ${uploadError.message}`,
            }));
            return;
          }

          const { data: publicUrlData } = supabase.storage
            .from(IMAGES_BUCKET)
            .getPublicUrl(path);

          finalUrls.push(publicUrlData.publicUrl);
        }
      }

      const links: ProjectLinks = {
        github: linkGithub.trim() || undefined,
        youtube: linkYoutube.trim() || undefined,
        website: linkWebsite.trim() || undefined,
        docs: linkDocs.trim() || undefined,
      };

      // Trimitem acțiunea de UPDATE în loc de INSERT
      const { error } = await supabase
        .from("projects")
        .update({
          title,
          description,
          image_url: finalUrls[0] || null, // Prima devine imaginea principală
          gallery: finalUrls,
          category,
          difficulty,
          duration: duration.trim() || null,
          materials,
          electronic_components: electronicComponents,
          tools,
          languages,
          libraries,
          links,
          code: code.trim() || null,
        })
        .eq("id", params.id);

      setTimeout(() => {
  // window.location.href face un hard-refresh complet, golind cache-ul local 
  // al rutei și forțând componenta de detalii să ruleze din nou useEffect/fetch
  window.location.href = `/projects/${params.id}`;
}, 800);
      setSuccess(true);
      // Redirecționăm înapoi la pagina single a proiectului după succes
      setTimeout(() => {
        router.push(`/projects/${params.id}`);
        router.refresh();
      }, 1000);
    } catch (err: any) {
      setErrors((prev) => ({ ...prev, submit: `Eroare neșteptată: ${err.message}` }));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="mx-auto max-w-4xl px-6 py-24 animate-pulse">
          <div className="h-8 w-1/3 rounded bg-gray-100 mb-6" />
          <div className="h-64 w-full rounded-2xl bg-gray-100" />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link
            href={`/projects/${params.id}`}
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Înapoi la proiect
          </Link>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10"
          >
            <div className="mb-10">
              <h2 className="text-xl font-semibold text-gray-900">Editează proiectul</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Modifică detaliile de mai jos. Câmpurile marcate cu{" "}
                <span className="text-gray-900">*</span> sunt obligatorii.
              </p>
            </div>

            <div className="flex flex-col gap-10">
              {/* Images upload & view area */}
              <div>
                <FieldLabel required>Imagini proiect</FieldLabel>
                <p className="mb-3 text-sm text-gray-500">
                  Prima imagine rămâne cea principală. Poți adăuga fotografii noi sau le poți elimina pe cele curente.
                </p>

                <div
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
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
                    isDraggingOver
                      ? "border-gray-400 bg-gray-50"
                      : errors.images
                      ? "border-red-300 bg-red-50/40"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                    <ImagePlus className="h-5 w-5 text-gray-400" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-900">
                    Trage imagini noi aici sau apasă pentru selecție
                  </p>
                  <p className="mt-1 text-xs text-gray-400">PNG, JPG sau WEBP</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>

                {errors.images && <p className="mt-2 text-sm text-red-600">{errors.images}</p>}

                {images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {images.map((img, i) => (
                      <div
                        key={img.id}
                        className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img.url} alt="Proiect" className="h-full w-full object-cover" />
                        {i === 0 && (
                          <span className="absolute left-2 top-2 rounded-md bg-gray-900/80 px-2 py-0.5 text-[10px] font-medium text-white">
                            Principală
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage(img.id);
                          }}
                          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-gray-700 opacity-0 shadow-sm transition group-hover:opacity-100 hover:bg-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <FieldLabel required htmlFor="project-title">
                  Titlu proiect
                </FieldLabel>
                <input
                  id="project-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (e.target.value.trim()) setErrors((prev) => ({ ...prev, title: undefined }));
                  }}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400 ${
                    errors.title ? "border-red-300" : "border-gray-200"
                  }`}
                />
                {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}
              </div>

              {/* Description */}
              <div>
                <FieldLabel required htmlFor="project-description">
                  Descriere scurtă
                </FieldLabel>
                <textarea
                  id="project-description"
                  value={description}
                  maxLength={descriptionMax}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (e.target.value.trim()) setErrors((prev) => ({ ...prev, description: undefined }));
                  }}
                  rows={3}
                  className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400 ${
                    errors.description ? "border-red-300" : "border-gray-200"
                  }`}
                />
                <div className="mt-2 flex items-center justify-between">
                  {errors.description ? <p className="text-sm text-red-600">{errors.description}</p> : <span />}
                  <span className="text-xs text-gray-400">
                    {description.length}/{descriptionMax}
                  </span>
                </div>
              </div>

              <div className="h-px bg-gray-100" />
              <p className="-mb-4 text-xs font-medium uppercase tracking-wide text-gray-400">
                Detalii opționale
              </p>

              {/* Category & Difficulty */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <FieldLabel icon={Tag}>Categorie</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => {
                      const active = category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(active ? null : cat)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                            active
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <FieldLabel icon={Gauge}>Dificultate</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {DIFFICULTIES.map((level) => {
                      const active = difficulty === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setDifficulty(active ? null : (level as Difficulty))}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                            active
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {level}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div>
                <FieldLabel icon={Clock} htmlFor="project-duration">
                  Timp de lucru
                </FieldLabel>
                <input
                  id="project-duration"
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full max-w-sm rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                />
              </div>

              {/* Tag / Chip Inputs */}
              <div>
                <FieldLabel icon={Wrench}>Ustensile și materiale folosite</FieldLabel>
                <ChipListInput
                  values={materials}
                  onAdd={(v) => setMaterials((prev) => [...prev, v])}
                  onRemove={(i) => setMaterials((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="Apasă enter sau butonul adaugă..."
                />
              </div>

              <div>
                <FieldLabel icon={Cpu}>Componente electronice</FieldLabel>
                <ChipListInput
                  values={electronicComponents}
                  onAdd={(v) => setElectronicComponents((prev) => [...prev, v])}
                  onRemove={(i) => setElectronicComponents((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: ESP32, OLED..."
                />
              </div>

              <div>
                <FieldLabel icon={Wrench}>Unelte</FieldLabel>
                <ChipListInput
                  values={tools}
                  onAdd={(v) => setTools((prev) => [...prev, v])}
                  onRemove={(i) => setTools((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: letcon, multimetru..."
                />
              </div>

              <div>
                <FieldLabel icon={Languages}>Limbaje</FieldLabel>
                <ChipListInput
                  values={languages}
                  onAdd={(v) => setLanguages((prev) => [...prev, v])}
                  onRemove={(i) => setLanguages((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: C++, Python..."
                />
              </div>

              <div>
                <FieldLabel icon={Library}>Biblioteci</FieldLabel>
                <ChipListInput
                  values={libraries}
                  onAdd={(v) => setLibraries((prev) => [...prev, v])}
                  onRemove={(i) => setLibraries((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: WiFi.h..."
                />
              </div>

              {/* Links */}
              <div>
                <FieldLabel icon={Link2}>Linkuri</FieldLabel>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="url"
                    value={linkGithub}
                    onChange={(e) => setLinkGithub(e.target.value)}
                    placeholder="Link GitHub"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                  />
                  <input
                    type="url"
                    value={linkYoutube}
                    onChange={(e) => setLinkYoutube(e.target.value)}
                    placeholder="Link YouTube"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                  />
                  <input
                    type="url"
                    value={linkWebsite}
                    onChange={(e) => setLinkWebsite(e.target.value)}
                    placeholder="Website"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                  />
                  <input
                    type="url"
                    value={linkDocs}
                    onChange={(e) => setLinkDocs(e.target.value)}
                    placeholder="Documentație"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
                  />
                </div>
              </div>

              {/* Source code */}
              <div>
                <FieldLabel icon={Code2} htmlFor="project-code">
                  Cod sursă
                </FieldLabel>
                <textarea
                  id="project-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={6}
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm text-gray-900 outline-none transition focus:border-gray-400"
                />
              </div>
            </div>

            {/* Actions subform */}
            <div className="mt-10 flex flex-col-reverse items-center gap-3 border-t border-gray-100 pt-8 sm:flex-row sm:justify-end">
              {errors.submit && <span className="mr-auto text-sm font-medium text-red-600">{errors.submit}</span>}
              {success && (
                <span className="mr-auto inline-flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <Check className="h-4 w-4" />
                  Modificările au fost salvate cu succes!
                </span>
              )}
              <Link
                href={`/projects/${params.id}`}
                className="w-full text-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:text-gray-900 sm:w-auto"
              >
                Anulează
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Se salvează..." : "Salvează modificările"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}

// Sub-componente interne refolosite din fișierul tău principal
function ChipListInput({
  values,
  onAdd,
  onRemove,
  placeholder,
}: {
  values: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
}) {
  const [input, setInput] = useState("");

  function submit() {
    const value = input.trim();
    if (!value) return;
    onAdd(value);
    setInput("");
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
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
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:text-gray-900"
        >
          Adaugă
        </button>
      </div>

      {values.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {values.map((value, index) => (
            <span
              key={`${value}-${index}`}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-3 pr-2 text-sm text-gray-700"
            >
              {value}
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="flex h-4 w-4 items-center justify-center rounded-full text-gray-400 transition hover:text-gray-700"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function FieldLabel({
  children,
  required,
  icon: Icon,
  htmlFor,
}: {
  children: React.ReactNode;
  required?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  htmlFor?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-center gap-1.5 text-sm font-medium text-gray-900">
      {Icon && <Icon className="h-4 w-4 text-gray-400" />}
      {children}
      {required && <span className="text-gray-900">*</span>}
      {!required && <span className="ml-1 text-xs font-normal text-gray-400">(opțional)</span>}
    </label>
  );
}