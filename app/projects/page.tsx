"use client";

import { supabase } from "@/lib/supabase";
import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import {
  Search,
  SlidersHorizontal,
  Plus,
  LogIn,
  UserPlus,
  CircuitBoard,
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
  ChevronDown,
  User,
  CalendarDays,
  ImageOff,
  Tag,
  FileCode,
  Table,
  Trash2,
  Paperclip
} from "lucide-react";

const CATEGORIES = [
  "Toate",
  "Arduino",
  "ESP32",
  "STM32",
  "Raspberry Pi",
  "PCB",
  "IoT",
  "Robotică",
  "Automatizări",
];

// Categoriile disponibile în formular (fără "Toate", care e doar un filtru)
const FORM_CATEGORIES = CATEGORIES.filter((c) => c !== "Toate");

const DIFFICULTIES = ["Începător", "Intermediar", "Avansat"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

type UploadedImage = {
  id: string;
  url: string; // preview local (blob) — folosit doar înainte de upload
  name: string;
  file: File;
};

type UploadedFile = {
  id: string;
  name: string;
  file: File;
};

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
  diagram?: string;
  attachments?: string;
  submit?: string;
};

// Bucket-ul din Supabase Storage folosit pentru imaginile proiectelor.
const IMAGES_BUCKET = "project-images";
const MAX_IMAGE_SIZE_MB = 8;
const MAX_FILE_SIZE_MB = 150; // Limita pentru fișierele .zip/.rar

// Afișează o imagine și cade elegant pe un placeholder dacă link-ul e stricat
function ImageWithFallback({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gray-50 text-gray-300">
        <ImageOff className="h-6 w-6" />
        <span className="text-xs font-medium">Fără imagine</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} onError={() => setBroken(true)} />
  );
}

export default function ProjectsPage() {
  const { user } = useAuth();
  const isAuthenticated = !!user;
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);

 const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    
    // Încercăm să aducem proiectele împreună cu username-ul din profil
    const { data, error } = await supabase
      .from("projects")
      .select(`
        *,
        profiles!projects_user_id_fkey (
          username
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("A apărut o problemă la JOIN, încercăm fallback simplu...", error.message);
      
      // FALLBACK DE SIGURANȚĂ: Dacă JOIN-ul dă eroare, tragem doar proiectele simple
      // Astfel ne asigurăm că proiectele APAR pe site instant, indiferent de situație!
      const { data: fallbackData, error: fallbackError } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!fallbackError) {
        setProjects(fallbackData || []);
      } else {
        console.error("Eroare critică la preluarea proiectelor:", fallbackError.message);
      }
    } else {
      setProjects(data || []);
    }
    
    setIsLoading(false);
  }, []);

  const [activeCategory, setActiveCategory] = useState("Toate");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const placeholderCards = useMemo(() => Array.from({ length: 6 }), []);
  const hasProjects = projects.length > 0;

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesQuery =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        (Array.isArray(project.materials) &&
          project.materials.some((m: string) =>
            m.toLowerCase().includes(q)
          )) ||
        (Array.isArray(project.electronic_components) &&
          project.electronic_components.some((c: string) =>
            c.toLowerCase().includes(q)
          ));
      const matchesCategory =
        activeCategory === "Toate" || project.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [projects, query, activeCategory]);

  const hasFilteredProjects = filteredProjects.length > 0;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Header */}
        <section className="border-b border-gray-200 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                  Proiecte
                </h1>
                <p className="mt-4 text-base leading-relaxed text-gray-500">
                  Descoperă proiecte din electronică, embedded, ESP32, Arduino,
                  Raspberry Pi, PCB, robotică și IoT realizate de comunitatea
                  makerilor din România.
                </p>
              </div>

              {isAuthenticated && (
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowForm((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md"
                  >
                    <Plus className="h-4 w-4" />
                    {showForm ? "Anulează" : "Publică proiect"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          {/* Guest CTA card */}
          {!isAuthenticated && (
            <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Vrei să publici propriile proiecte?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500">
                  Oricine poate răsfoi proiectele comunității. Pentru a
                  publica propriul proiect, ai nevoie de un cont.
                </p>
              </div>

              <div className="flex w-full shrink-0 gap-3 sm:w-auto">
                <Link
                  href="/login"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 shadow-sm transition hover:shadow-md sm:flex-none"
                >
                  <LogIn className="h-4 w-4" />
                  Autentificare
                </Link>
                <Link
                  href="/register"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md sm:flex-none"
                >
                  <UserPlus className="h-4 w-4" />
                  Creează cont
                </Link>
              </div>
            </div>
          )}

          {/* Add project form — only for authenticated users */}
          {isAuthenticated && showForm && (
            <div className="mb-14">
              <NewProjectForm
                onCancel={() => setShowForm(false)}
                onProjectCreated={fetchProjects}
              />
            </div>
          )}

          {/* Search + filters */}
          <div className="mb-10 flex flex-col gap-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
             <input
  type="text"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  placeholder="Caută proiecte după nume, componentă sau tehnologie..."
  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-gray-400"
  suppressHydrationWarning // <--- ADAUGĂ LINIA ACEASTA
/>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <div className="flex shrink-0 items-center gap-1.5 pr-2 text-gray-400">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
              {CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                      active
                        ? "bg-gray-900 text-white"
                        : "border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading skeleton */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {placeholderCards.map((_, index) => (
                <ProjectCardSkeleton key={index} />
              ))}
            </div>
          )}

          {/* Empty state: chiar nu există niciun proiect publicat */}
          {!isLoading && !hasProjects && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 px-6 py-24 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                <CircuitBoard className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                Niciun proiect publicat încă.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-500">
                {isAuthenticated
                  ? "Poți fi primul care publică un proiect."
                  : "Autentifică-te ca să publici primul proiect al comunității."}
              </p>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md"
                >
                  <Plus className="h-4 w-4" />
                  Adaugă proiect
                </button>
              ) : (
                <Link
                  href="/login"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md"
                >
                  <LogIn className="h-4 w-4" />
                  Autentificare
                </Link>
              )}
            </div>
          )}

          {/* Empty state: nu se potrivește căutării */}
          {!isLoading && hasProjects && !hasFilteredProjects && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-24 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50">
                <Search className="h-6 w-6 text-gray-300" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                Niciun proiect nu se potrivește căutării.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-500">
                Încearcă alt termen de căutare sau altă categorie.
              </p>
            </div>
          )}

          {/* Projects grid */}
          {!isLoading && hasFilteredProjects && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes projectCardIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes skeletonPulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </>
  );
}

// ------------------------------------------------------------------------
// PROJECT CARD
// ------------------------------------------------------------------------

const DIFFICULTY_STYLES: Record<string, string> = {
  Începător: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Intermediar: "bg-amber-50 text-amber-700 border-amber-200",
  Avansat: "bg-rose-50 text-rose-700 border-rose-200",
};

function ProjectCard({ project, index }: { project: any; index: number }) {
  const [showCode, setShowCode] = useState(false);

// Extragem username-ul din tabelul profiles asociat sau punem o alternativă curată
  const creatorLabel: string =
    project.profiles?.username ||
    project.creator_name ||
    project.author_name ||
    (typeof project.user_id === "string"
      ? `Maker #${project.user_id.slice(0, 6)}`
      : "Maker");

  const createdAt = project.created_at
    ? new Date(project.created_at).toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const difficulty: string | undefined = project.difficulty;
  const duration: string | undefined = project.duration;
  const materials: string[] = Array.isArray(project.materials)
    ? project.materials
    : [];
  const code: string | undefined = project.code;

 return (
    <Link href={`/projects/${project.slug}`} className="block h-full">
      <article
        style={{
          animation: "projectCardIn 0.5s ease-out both",
          animationDelay: `${Math.min(index, 8) * 60}ms`,
        }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gray-200/70"
      >
        {/* Imagine de copertă cu tag-uri */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden bg-gray-50">
          <ImageWithFallback
            src={project.image_url}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          {difficulty && (
            <span
              className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
                DIFFICULTY_STYLES[difficulty] ||
                "border-gray-200 bg-white/90 text-gray-700"
              }`}
            >
              <Gauge className="h-3 w-3" />
              {difficulty}
            </span>
          )}

          {project.category && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-700 shadow-sm backdrop-blur-sm">
              <Tag className="h-3 w-3" />
              {project.category}
            </span>
          )}
        </div>

        {/* Conținutul text al cartonașului */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-bold leading-snug text-gray-900 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              {/* min-h asigurat pentru ca descrierile scurte să nu deformeze cardul */}
              <p className="mt-2 line-clamp-3 min-h-[60px] text-sm leading-relaxed text-gray-500">
                {project.description}
              </p>
            </div>

            {/* Metadate Autor, Dată, Timp */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-gray-400 border-t border-gray-50 pt-3">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-gray-400" />
                {creatorLabel}
              </span>
              {createdAt && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-gray-400" />
                  {createdAt}
                </span>
              )}
              {duration && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-gray-400" />
                  {duration}
                </span>
              )}
            </div>

            {/* Secțiunea de Materiale */}
            {materials.length > 0 && (
              <div className="pt-1">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <Wrench className="h-3.5 w-3.5" />
                  Materiale &amp; ustensile
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {materials.slice(0, 3).map((material, i) => (
                    <span
                      key={`${material}-${i}`}
                      className="rounded-md border border-gray-100 bg-gray-50/50 px-2 py-0.5 text-xs font-medium text-gray-600"
                    >
                      {material}
                    </span>
                  ))}
                  {materials.length > 3 && (
                    <span className="text-[11px] font-bold text-gray-400 self-center">
                      +{materials.length - 3} mai multe
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Secțiunea de Cod — Întotdeauna împinsă în jos */}
          {code && (
            <div
              className="mt-5 overflow-hidden rounded-xl border border-gray-150 shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <button
                type="button"
                onClick={() => setShowCode((v) => !v)}
                className="flex w-full items-center justify-between gap-2 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-gray-500" />
                  {showCode ? "Ascunde codul" : "Arată codul"}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-300 ${
                    showCode ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  showCode ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <pre className="max-h-56 overflow-auto bg-gray-900 px-3 py-3 text-[11px] leading-relaxed text-gray-100">
                    <code>{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div
        className="h-44 w-full bg-gray-100"
        style={{ animation: "skeletonPulse 1.6s ease-in-out infinite" }}
      />
      <div className="flex flex-col gap-3 p-5">
        <div
          className="h-4 w-3/4 rounded bg-gray-100"
          style={{ animation: "skeletonPulse 1.6s ease-in-out infinite" }}
        />
        <div
          className="h-3 w-full rounded bg-gray-100"
          style={{ animation: "skeletonPulse 1.6s ease-in-out infinite" }}
        />
        <div
          className="h-3 w-5/6 rounded bg-gray-100"
          style={{ animation: "skeletonPulse 1.6s ease-in-out infinite" }}
        />
        <div className="flex gap-2 pt-2">
          <div
            className="h-5 w-16 rounded-md bg-gray-100"
            style={{ animation: "skeletonPulse 1.6s ease-in-out infinite" }}
          />
          <div
            className="h-5 w-20 rounded-md bg-gray-100"
            style={{ animation: "skeletonPulse 1.6s ease-in-out infinite" }}
          />
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------
// CHIP INPUT
// ------------------------------------------------------------------------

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
                aria-label={`Elimină ${value}`}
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

// ------------------------------------------------------------------------
// NEW PROJECT FORM
// ------------------------------------------------------------------------

function NewProjectForm({
  onCancel,
  onProjectCreated,
}: {
  onCancel: () => void;
  onProjectCreated: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<UploadedImage[]>([]);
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
  const [linkGithub, setLinkGithub] = useState("");
  const [linkYoutube, setLinkYoutube] = useState("");
  const [linkWebsite, setLinkWebsite] = useState("");
  const [linkDocs, setLinkDocs] = useState("");

  // DIAGRAME ȘI ATAȘAMENTE
  const [diagram, setDiagram] = useState<UploadedImage | null>(null);
  const [attachments, setAttachments] = useState<UploadedFile[]>([]);

  // TABELE CUSTOM DINAMICE
  const [tableColumns, setTableColumns] = useState<string[]>(["Nume Componentă", "Valoare / Model"]);
  const [tableRows, setTableRows] = useState<Record<string, string>[]>([
    { "Nume Componentă": "", "Valoare / Model": "" }
  ]);
  const [newColName, setNewColName] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const diagramInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);
  const descriptionMax = 220;

  function addFiles(fileList: FileList | null) {
    if (!fileList) return;

    const tooLarge = Array.from(fileList).some(
      (file) => file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024
    );

    const next: UploadedImage[] = Array.from(fileList)
      .filter(
        (file) =>
          file.type.startsWith("image/") &&
          file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024
      )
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
        images: `Unele imagini depășesc ${MAX_IMAGE_SIZE_MB}MB și nu au fost adăugate.`,
      }));
    }
  }

  function removeImage(id: string) {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }

  function handleDiagramChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setErrors(prev => ({ ...prev, diagram: `Diagrama depășește limita de ${MAX_IMAGE_SIZE_MB}MB.` }));
      return;
    }
    setDiagram({
      id: `diagram-${Date.now()}`,
      url: URL.createObjectURL(file),
      name: file.name,
      file
    });
    setErrors(prev => ({ ...prev, diagram: undefined }));
  }

  function handleAttachmentsChange(e: React.ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList) return;
    const next: UploadedFile[] = [];
    let tooLarge = false;

    Array.from(fileList).forEach(file => {
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        tooLarge = true;
      } else {
        next.push({
          id: `attach-${file.name}-${Date.now()}`,
          name: file.name,
          file
        });
      }
    });

    if (next.length > 0) {
      setAttachments(prev => [...prev, ...next]);
    }
    if (tooLarge) {
      setErrors(prev => ({ ...prev, attachments: `Unele fișiere depășesc limita de ${MAX_FILE_SIZE_MB}MB.` }));
    }
  }

  function addColumn() {
    const name = newColName.trim();
    if (!name) return;
    if (tableColumns.includes(name)) return;
    setTableColumns(prev => [...prev, name]);
    setTableRows(prev => prev.map(row => ({ ...row, [name]: "" })));
    setNewColName("");
  }

  function removeColumn(colName: string) {
    setTableColumns(prev => prev.filter(c => c !== colName));
    setTableRows(prev => prev.map(row => {
      const copy = { ...row };
      delete copy[colName];
      return copy;
    }));
  }

  function addRow() {
    const newRow: Record<string, string> = {};
    tableColumns.forEach(col => { newRow[col] = ""; });
    setTableRows(prev => [...prev, newRow]);
  }

  function updateRowValue(rowIndex: number, colName: string, val: string) {
    setTableRows(prev => prev.map((row, idx) => idx === rowIndex ? { ...row, [colName]: val } : row));
  }

  function removeRow(rowIndex: number) {
    setTableRows(prev => prev.filter((_, idx) => idx !== rowIndex));
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!title.trim()) next.title = "Titlul proiectului este obligatoriu.";
    if (!description.trim())
      next.description = "Descrierea scurtă este obligatorie.";
    if (images.length === 0)
      next.images = "Adaugă cel puțin o imagine a proiectului.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) {
        setErrors((prev) => ({
          ...prev,
          submit: "Trebuie să fii autentificat pentru a publica un proiect.",
        }));
        setIsSubmitting(false);
        return;
      }

      // =========================================================================
      // 🛡️ FILTRUL ANTIVIRUS - SCANARE INAINTE DE SALVARE / UPLOAD
      // =========================================================================

      // 1. Scanare imagini din galerie
      for (const img of images) {
        setErrors((prev) => ({ ...prev, submit: `🛡️ Se verifică de viruși imaginea: ${img.name}...` }));
        
        const scanData = new FormData();
        scanData.append("file", img.file);

        const res = await fetch("/api/scan", { method: "POST", body: scanData });
        const result = await res.json();

        if (!res.ok || result.safe === false) {
          setErrors((prev) => ({
            ...prev,
            submit: `⚠️ Securitate: Imaginea "${img.name}" a fost respinsă! Motiv: ${result.message || "Fișier nesigur."}`,
          }));
          setIsSubmitting(false);
          return;
        }
      }

      // 2. Scanare diagramă electronică
      if (diagram) {
        setErrors((prev) => ({ ...prev, submit: `🛡️ Se verifică de viruși diagrama: ${diagram.name}...` }));

        const scanData = new FormData();
        scanData.append("file", diagram.file);

        const res = await fetch("/api/scan", { method: "POST", body: scanData });
        const result = await res.json();

        if (!res.ok || result.safe === false) {
          setErrors((prev) => ({
            ...prev,
            submit: `⚠️ Securitate: Diagrama electronică "${diagram.name}" a fost respinsă! Motiv: ${result.message || "Fișier nesigur."}`,
          }));
          setIsSubmitting(false);
          return;
        }
      }

      // 3. Scanare fișiere atașate
      for (const att of attachments) {
        setErrors((prev) => ({ ...prev, submit: `🛡️ Se verifică de viruși atașamentul: ${att.name}...` }));

        const scanData = new FormData();
        scanData.append("file", att.file);

        const res = await fetch("/api/scan", { method: "POST", body: scanData });
        const result = await res.json();

        if (!res.ok || result.safe === false) {
          setErrors((prev) => ({
            ...prev,
            submit: `⚠️ Securitate: Atașamentul "${att.name}" a fost respins! Motiv: ${result.message || "Fișier nesigur."}`,
          }));
          setIsSubmitting(false);
          return;
        }
      }

      // =========================================================================
      // 🚀 INCEPERE UPLOAD (Fișierele sunt curate)
      // =========================================================================

      // 1. Upload Galerie Imagini
      setErrors((prev) => ({ ...prev, submit: "Se încarcă imaginile..." }));
      const uploadedUrls: string[] = [];
      for (const img of images) {
        const extension = img.file.name.split(".").pop() || "jpg";
        const path = `${user.id}/gallery-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from(IMAGES_BUCKET)
          .upload(path, img.file, {
            contentType: img.file.type || "image/jpeg",
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          const isMissingBucket = /bucket not found/i.test(uploadError.message);
          setErrors((prev) => ({
            ...prev,
            submit: isMissingBucket
              ? `Bucket-ul de Storage "${IMAGES_BUCKET}" nu există în Supabase. Creează-l din Dashboard.`
              : `Încărcarea imaginii "${img.name}" a eșuat: ${uploadError.message}`,
          }));
          setIsSubmitting(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from(IMAGES_BUCKET)
          .getPublicUrl(path);

        uploadedUrls.push(publicUrlData.publicUrl);
      }

      // 2. Upload Diagramă Schemă
      let diagramUrl = null;
      if (diagram) {
        const ext = diagram.file.name.split(".").pop() || "jpg";
        const path = `${user.id}/diagram-${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage.from(IMAGES_BUCKET).upload(path, diagram.file);
        if (!uploadError) {
          const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
          diagramUrl = data.publicUrl;
        }
      }

      // 3. Upload Atașamente (.zip/.rar etc.)
      const uploadedAttachments: { name: string; url: string }[] = [];
      for (const att of attachments) {
        const ext = att.file.name.split(".").pop() || "zip";
        const path = `${user.id}/files-${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadError } = await supabase.storage.from(IMAGES_BUCKET).upload(path, att.file);
        if (!uploadError) {
          const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
          uploadedAttachments.push({ name: att.name, url: data.publicUrl });
        }
      }

      const links: ProjectLinks = {
        github: linkGithub.trim() || undefined,
        youtube: linkYoutube.trim() || undefined,
        website: linkWebsite.trim() || undefined,
        docs: linkDocs.trim() || undefined,
      };

      const cleanedCustomTable = {
        columns: tableColumns,
        rows: tableRows.filter(row => Object.values(row).some(val => val.trim() !== ""))
      };

      // Generăm automat slug-ul din titlu (ex: "Stație Meteo ESP32" -> "statie-meteo-esp32")
const generatedSlug = title
  .toLowerCase()
  .trim()
  .normalize("NFD") // elimină diacriticele
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9\s-]/g, "") // șterge caracterele speciale
  .replace(/[\s_]+/g, "-") // înlocuiește spațiile cu cratimă
  .replace(/^-+|-+$/g, ""); // elimină cratimele de la început/sfârșit

const { error } = await supabase.from("projects").insert({
  title,
  description,
  slug: generatedSlug, // <--- SALVĂM SLUG-UL ÎN BAZA DE DATE!
  image_url: uploadedUrls[0] || null,
  gallery: uploadedUrls,
  user_id: user.id,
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
  diagram_url: diagramUrl,
  custom_tables: cleanedCustomTable,
  attachments: uploadedAttachments.length > 0 ? uploadedAttachments : null
});

      if (error) {
        setErrors((prev) => ({
          ...prev,
          submit: `Publicarea a eșuat: ${error.message}`,
        }));
        setIsSubmitting(false);
        return;
      }

      setSubmitted(true);
      onProjectCreated();
      onCancel();
    } catch (err: any) {
      setErrors((prev) => ({ ...prev, submit: `Eroare neprevăzută: ${err.message}` }));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10"
    >
      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-900">Proiect nou</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          Completează detaliile proiectului tău. Câmpurile marcate cu{" "}
          <span className="text-gray-900">*</span> sunt obligatorii.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {/* Galerie Imagini */}
        <div>
          <FieldLabel required>Imagini proiect</FieldLabel>
          <p className="mb-3 text-sm text-gray-500">
            Adaugă cel puțin o imagine a proiectului. Prima devine coperta.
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
              Trage imaginile aici sau apasă pentru a le selecta
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />
          </div>

          {errors.images && (
            <p className="mt-2 text-sm text-red-600">{errors.images}</p>
          )}

          {images.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {images.map((img, i) => (
                <div
                  key={img.id}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.name}
                    className="h-full w-full object-cover"
                  />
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

        {/* Titlu și Descriere */}
        <div>
          <FieldLabel required htmlFor="project-title">
            Titlu proiect
          </FieldLabel>
          <input
            id="project-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ex: Stație meteo cu ESP32"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
          />
        </div>

        <div>
          <FieldLabel required htmlFor="project-description">
            Descriere scurtă
          </FieldLabel>
          <textarea
            id="project-description"
            value={description}
            maxLength={descriptionMax}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Descrie pe scurt ce face proiectul."
            className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
          />
        </div>

        <div className="h-px bg-gray-100" />

        {/* DIAGRAMĂ SCHEMĂ ELECTRONICĂ */}
        <div>
          <FieldLabel icon={CircuitBoard}>Schemă Electronică / Diagramă</FieldLabel>
          <p className="mb-3 text-xs text-gray-500">Uploadează schema de conexiuni electronice (Fritzing, KiCAD snapshot etc.).</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => diagramInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              <ImagePlus className="h-4 w-4" />
              Alege Diagramă
            </button>
            <input ref={diagramInputRef} type="file" accept="image/*" className="hidden" onChange={handleDiagramChange} />
            {diagram && <span className="text-sm text-gray-600 truncate max-w-xs">✓ {diagram.name}</span>}
          </div>
          {diagram && (
            <div className="mt-3 relative w-40 aspect-video rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={diagram.url} alt="Diagram preview" className="h-full w-full object-cover" />
              <button type="button" onClick={() => setDiagram(null)} className="absolute right-1 top-1 bg-white/90 p-1 rounded-full"><X className="h-3 w-3" /></button>
            </div>
          )}
        </div>

        {/* GENERATOR TABELE CUSTOM */}
        <div>
          <FieldLabel icon={Table}>Tabel Date Specificații (Până la 50 de coloane)</FieldLabel>
          <p className="mb-3 text-xs text-gray-500">Creează un tabel structurat pentru pini, consumuri sau mapări custom.</p>
          
          <div className="flex gap-2 mb-4 max-w-md">
            <input
              type="text"
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              placeholder="Nume coloană nouă (ex: Tensiune, Pin)"
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
            />
            <button type="button" onClick={addColumn} className="rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-medium text-white hover:bg-gray-800 shrink-0 shadow-sm transition">
              + Coloană
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-50">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100/80">
                  {tableColumns.map(col => (
                    <th key={col} className="p-3 font-semibold text-gray-800 min-w-[160px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate">{col}</span>
                        <button type="button" onClick={() => removeColumn(col)} className="text-gray-400 hover:text-red-500 transition p-0.5" title="Șterge coloana">
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                  <th className="p-3 w-12 bg-gray-100/50"></th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-gray-100 bg-white last:border-0 hover:bg-gray-50/50 transition">
                    {tableColumns.map(col => (
                      <td key={col} className="p-2">
                        <input
                          type="text"
                          value={row[col] || ""}
                          onChange={(e) => updateRowValue(rowIndex, col, e.target.value)}
                          placeholder="Adaugă valoare..."
                          className="w-full border border-gray-200 rounded-lg bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400/80 shadow-sm outline-none transition focus:border-gray-400 focus:bg-white"
                        />
                      </td>
                    ))}
                    <td className="p-2 text-center">
                      <button type="button" onClick={() => removeRow(rowIndex)} className="text-gray-400 hover:text-red-500 transition p-1.5 rounded-lg hover:bg-red-50" title="Șterge rândul">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" onClick={addRow} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gray-900 underline underline-offset-4 hover:text-gray-600 transition">
            + Adaugă rând nou
          </button>
        </div>

        {/* ATAȘAMENTE ARHIVĂ */}
        <div>
          <FieldLabel icon={Paperclip}>Atașamente cod complet / Arhivă proiect</FieldLabel>
          <p className="mb-3 text-xs text-gray-500">Poți încarcă fișiere Gerber, cod complet zipuit sau designuri 3D (Max. 150MB).</p>
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => attachmentInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
            >
              <FileCode className="h-4 w-4 text-gray-400" />
              Atașează fișiere (.zip, .rar)
            </button>
            <input ref={attachmentInputRef} type="file" multiple className="hidden" onChange={handleAttachmentsChange} />

            {attachments.length > 0 && (
              <div className="mt-2 w-full max-w-md divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white p-2">
                {attachments.map(att => (
                  <div key={att.id} className="flex items-center justify-between py-1.5 px-2 text-xs text-gray-600">
                    <span className="truncate max-w-[280px]">🗂 {att.name}</span>
                    <button type="button" onClick={() => setAttachments(p => p.filter(x => x.id !== att.id))} className="text-gray-400 hover:text-red-500"><X className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="h-px bg-gray-100" />

        {/* Categoriile, Dificultatea și detaliile din codul original */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <FieldLabel icon={Tag}>Categorie</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {FORM_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(category === cat ? null : cat)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                    category === cat
                      ? "border-gray-900 bg-gray-900 text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {category === cat && <Check className="h-3.5 w-3.5" />}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <FieldLabel icon={Gauge}>Dificultate</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(difficulty === level ? null : level)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                    difficulty === level
                      ? "border-gray-900 bg-gray-900 text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {difficulty === level && <Check className="h-3.5 w-3.5" />}
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <FieldLabel icon={Clock} htmlFor="project-duration">
            Timp de lucru
          </FieldLabel>
          <input
            id="project-duration"
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="ex: 3 ore, un weekend"
            className="w-full max-w-sm rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-400"
          />
        </div>

        <div>
          <FieldLabel icon={Wrench}>Ustensile și materiale folosite</FieldLabel>
          <ChipListInput
            values={materials}
            onAdd={(v) => setMaterials((prev) => [...prev, v])}
            onRemove={(i) => setMaterials((prev) => prev.filter((_, idx) => idx !== i))}
            placeholder="ex: breadboard, fire jumper..."
          />
        </div>

        <div>
          <FieldLabel icon={Cpu}>Componente electronice</FieldLabel>
          <ChipListInput
            values={electronicComponents}
            onAdd={(v) => setElectronicComponents((prev) => [...prev, v])}
            onRemove={(i) => setElectronicComponents((prev) => prev.filter((_, idx) => idx !== i))}
            placeholder="ex: ESP32, BME280..."
          />
        </div>

        <div>
          <FieldLabel icon={Languages}>Limbaje</FieldLabel>
          <ChipListInput
            values={languages}
            onAdd={(v) => setLanguages((prev) => [...prev, v])}
            onRemove={(i) => setLanguages((prev) => prev.filter((_, idx) => idx !== i))}
            placeholder="ex: C++, MicroPython..."
          />
        </div>

        <div>
          <FieldLabel icon={Library}>Biblioteci</FieldLabel>
          <ChipListInput
            values={libraries}
            onAdd={(v) => setLibraries((prev) => [...prev, v])}
            onRemove={(i) => setLibraries((prev) => prev.filter((_, idx) => idx !== i))}
            placeholder="ex: WiFi.h, Wire.h..."
          />
        </div>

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
          </div>
        </div>

        <div>
          <FieldLabel icon={Code2} htmlFor="project-code">
            Cod sursă (Opțional)
          </FieldLabel>
          <textarea
            id="project-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={6}
            placeholder="// Lipește aici o secvență rapidă de cod..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm text-gray-900 outline-none transition focus:border-gray-400"
          />
        </div>
      </div>

      <div className="mt-10 flex flex-col-reverse items-center gap-3 border-t border-gray-100 pt-8 sm:flex-row sm:justify-end">
        {errors.submit && (
          <span className="mr-auto text-sm font-medium text-red-600">
            {errors.submit}
          </span>
        )}
        {submitted && !errors.submit && (
          <span className="mr-auto inline-flex items-center gap-2 text-sm font-medium text-gray-600">
            <Check className="h-4 w-4" />
            Proiect publicat.
          </span>
        )}
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="w-full rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:text-gray-900 disabled:opacity-50 sm:w-auto"
        >
          Anulează
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Se salvează datele tehnice..." : "Publică proiect"}
        </button>
      </div>
    </form>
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
    <label
      htmlFor={htmlFor}
      className="mb-2 flex items-center gap-1.5 text-sm font-medium text-gray-900"
    >
      {Icon && <Icon className="h-4 w-4 text-gray-400" />}
      {children}
      {required && <span className="text-red-500">*</span>}
    </label>
  );
}