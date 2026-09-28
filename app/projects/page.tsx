"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import { supabase } from "@/lib/supabase";
import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import AuthActionLink from "@/components/AuthActionLink";
import GithubProjectImport from "@/components/GithubProjectImport";
import { useSessionDraft } from "@/lib/use-session-draft";
import { prefetchContentTranslation, useContentTranslations } from "@/lib/use-content-translations";
import { translatedStringArray } from "@/lib/localized-content";
import { authHref } from "@/lib/auth-navigation";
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
  Table,
  Trash2,
  Paperclip,
  Sparkles,
  Check,
  ChevronDown,
  User,
  CalendarDays,
  ImageOff,
  Tag,
  FileCode,
  ExternalLink,
  ShoppingCart,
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

const FORM_CATEGORIES = CATEGORIES.filter((c) => c !== "Toate");

const DIFFICULTIES = ["Începător", "Intermediar", "Avansat"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

type UploadedImage = {
  id: string;
  url: string;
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

type ComponentLink = {
  id: string;
  name: string;
  url: string;
  price: string;
};

type FormErrors = {
  title?: string;
  description?: string;
  images?: string;
  diagram?: string;
  attachments?: string;
  submit?: string;
};

const IMAGES_BUCKET = "project-images";
const MAX_IMAGE_SIZE_MB = 8;
const MAX_FILE_SIZE_MB = 8;
const MAX_UPLOAD_IMAGE_DIMENSION = 2400;
const MAX_UPLOAD_IMAGE_QUALITY = 0.82;

async function optimizeProjectImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;

  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_UPLOAD_IMAGE_DIMENSION / Math.max(bitmap.width, bitmap.height)
    );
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

function ImageWithFallback({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-zinc-100 text-zinc-400 p-4 text-center">
        <ImageOff className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.5]" />
        <span className="text-[11px] font-semibold">{locale === "en" ? "No image" : "Fără imagine"}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} onError={() => setBroken(true)} />
  );
}

export default function ProjectsPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const { user } = useAuth();
  const isAuthenticated = !!user;
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const projectTranslations = useContentTranslations("projects", projects.map((project) => project.id), locale);
  const localizedProjects = useMemo(() => projects.map((project) => {
    const translated = projectTranslations[String(project.id)] || {};
    return {
      ...project,
      title: translated.title || project.title,
      description: translated.description || project.description,
      category: translated.category || project.category,
      difficulty: translated.difficulty || project.difficulty,
      duration: translated.duration || project.duration,
      materials: translatedStringArray(project.materials, translated.materials),
      electronic_components: translatedStringArray(project.electronic_components, translated.electronic_components),
    };
  }), [projects, projectTranslations]);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data: rows, error } = await supabase
        .from("projects")
        .select("id, slug, title, description, image_url, user_id, created_at, category, difficulty, duration, code, materials, electronic_components")
        .order("created_at", { ascending: false });
      if (error) throw error;

      const projects = rows || [];
      const authorIds = [...new Set(projects.map((project) => project.user_id).filter(Boolean))];
      const profileBatches = await Promise.all(
        Array.from({ length: Math.ceil(authorIds.length / 100) }, (_, index) =>
          supabase
            .from("public_profiles")
            .select("id, username, avatar_url")
            .in("id", authorIds.slice(index * 100, (index + 1) * 100))
        )
      );
      const profiles = new Map<string, { username: string | null; avatar_url: string | null }>();
      for (const batch of profileBatches) {
        if (batch.error) {
          console.warn("Nu s-au putut încărca profilurile publice ale creatorilor.", batch.error.code);
          continue;
        }
        for (const profile of batch.data || []) {
          profiles.set(profile.id, {
            username: profile.username,
            avatar_url: profile.avatar_url,
          });
        }
      }
      setProjects(projects.map((project) => ({
        ...project,
        profiles: project.user_id ? profiles.get(project.user_id) || null : null,
      })));
    } catch (error) {
      console.error("Eroare la preluarea proiectelor:", error instanceof Error ? error.message : error);
      setProjects([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const [activeCategory, setActiveCategory] = useState("Toate");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  useEffect(() => {
    if (user && new URLSearchParams(window.location.search).get("new") === "1") {
      // Apply the client-only return destination after authentication hydrates.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowForm(true);
    }
  }, [user]);
  const placeholderCards = useMemo(() => Array.from({ length: 6 }), []);
  const hasProjects = projects.length > 0;

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedProjects.filter((project) => {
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
  }, [localizedProjects, query, activeCategory]);

  const hasFilteredProjects = filteredProjects.length > 0;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col font-sans antialiased selection:bg-[#c8f044] selection:text-black">
      <Navbar />

      <main className="relative flex-1 bg-zinc-50 overflow-x-hidden pb-16 sm:pb-24">
        {/* Glow discret fundal top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[250px] sm:h-[380px] bg-[#c8f044]/15 sm:bg-[#c8f044]/20 blur-[80px] sm:blur-[150px] rounded-full pointer-events-none -z-10" />

        {/* Hero Section Centrat */}
        <section className="relative pt-8 sm:pt-16 pb-8 sm:pb-12 text-center px-4">
          <div className="mx-auto max-w-4xl">
            {/* Pill Badge Top */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white border border-zinc-200/90 shadow-xs text-[10px] sm:text-xs font-black text-zinc-800 mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#c8f044] animate-pulse" />
              <span>{t("projects.badge", "HUB OPEN-SOURCE & HARDWARE")}</span>
            </div>

            <h1 className="text-2xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 leading-tight">
              {t("projects.title", "Proiecte Hardware & Embedded")}
            </h1>
            
            <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-xs sm:text-base leading-relaxed font-medium text-zinc-600 px-2">
              {t("projects.description", "Explorează scheme electronice, cod sursă și prototipuri realizate de comunitate. Sisteme IoT, ESP32, Arduino, PCB-uri custom și robotică.")}
            </p>

            {isAuthenticated && (
              <div className="mt-6 sm:mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowForm((v) => !v)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-black transition-all duration-300 shadow-lg active:scale-95 border border-zinc-800"
                >
                  <Plus className="h-4 w-4 text-[#c8f044]" />
                  <span>{showForm ? t("projects.closeForm", "Închide Formularul") : t("projects.publish", "Publică un Proiect Nou")}</span>
                </button>
              </div>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          
          {/* Guest CTA Card Centrat */}
          {!isAuthenticated && (
            <div className="mb-8 sm:mb-12 relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
              <div className="absolute top-0 left-0 w-1.5 sm:w-2 h-full bg-[#c8f044]" />
              <div className="space-y-1 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-black text-zinc-900 uppercase tracking-wider mb-1">
                  <Sparkles size={14} className="text-[#88ba00]" />
                  <span>{t("projects.join", "Alătură-te Makerilor")}</span>
                </div>
                <h2 className="text-base sm:text-xl font-extrabold text-zinc-950 leading-snug">
                  {tr("Proiectul tău merită să fie văzut.", "Your project deserves to be seen.")}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-zinc-500 leading-relaxed">
                  {tr("Publică primul proiect sau pornește de la GitHub. Construiește-ți portofoliul alături de comunitate. Cont gratuit. Fără card.", "Share your first project or import it from GitHub. Build your portfolio with the community. Free account. No card required.")}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full md:w-auto shrink-0 items-center justify-center gap-2.5 sm:gap-3">
                <AuthActionLink
                  next="/projects?new=1#new-project"
                  intent="publish"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black px-5 py-2.5 text-xs font-black shadow-md shadow-[#c8f044]/20 transition-all active:scale-95 border border-[#b3ea13]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  {tr("Publică primul tău proiect", "Share your first project")}
                </AuthActionLink>
              </div>
            </div>
          )}

          {/* Formular Proiect Nou */}
          {isAuthenticated && showForm && (
            <div id="new-project" className="mb-8 sm:mb-14 scroll-mt-28">
              <NewProjectForm
                key={user.id}
                userId={user.id}
                onCancel={() => setShowForm(false)}
                onProjectCreated={fetchProjects}
              />
            </div>
          )}

          {/* Căutare & Filtre - Layout Optim Mobil */}
          <div className="mb-6 sm:mb-10 space-y-3.5">
            <div className="relative max-w-2xl mx-auto">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("projects.search", "Caută proiecte, senzori, ESP32...")}
                className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white py-3 pl-10 pr-4 text-xs sm:text-sm text-zinc-950 placeholder:text-zinc-400 shadow-xs outline-none transition-all focus:border-zinc-400 focus:ring-2 focus:ring-[#c8f044]/40"
                suppressHydrationWarning
              />
            </div>

            {/* Pills Filtre Categorie cu scroll touch lin pe mobil */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:justify-center">
              <div className="flex shrink-0 items-center pl-1 pr-1 text-zinc-400 text-xs font-bold">
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </div>
              {CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black transition-all duration-200 snap-start ${
                      active
                        ? "bg-zinc-950 text-white shadow-md shadow-zinc-950/10"
                        : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950"
                    }`}
                  >
                    {locale === "en" ? ({ "Toate": "All", "Robotică": "Robotics", "Automatizări": "Automation" } as Record<string, string>)[category] || category : category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {placeholderCards.map((_, index) => (
                <ProjectCardSkeleton key={index} />
              ))}
            </div>
          )}

          {/* Stare Niciun Proiect */}
          {!isLoading && !hasProjects && (
            <div className="flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white px-4 py-12 sm:py-20 text-center shadow-xs">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#c8f044]/20 border border-[#b3ea13] text-zinc-900">
                <CircuitBoard className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="mt-4 sm:mt-6 text-sm sm:text-base font-extrabold text-zinc-950">
                {tr("Niciun proiect publicat încă.", "No projects have been published yet.")}
              </h3>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm font-medium text-zinc-500">
                {isAuthenticated
                  ? tr("Fii primul maker din comunitate care își publică proiectul!", "Be the first maker in the community to share a project!")
                  : tr("Autentifică-te pentru a adăuga primul proiect pe platformă.", "Sign in to add the first project to the platform.")}
              </p>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-black text-white shadow-md transition hover:bg-zinc-800"
                >
                  <Plus className="h-4 w-4 text-[#c8f044]" />
                  {tr("Adaugă Proiect", "Add a Project")}
                </button>
              ) : (
                <Link
                  href="/login"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-black text-white shadow-md transition hover:bg-zinc-800"
                >
                  <LogIn className="h-4 w-4" />
                  {tr("Autentificare", "Sign in")}
                </Link>
              )}
            </div>
          )}

          {/* Stare Fără Rezultate Căutare */}
          {!isLoading && hasProjects && !hasFilteredProjects && (
            <div className="flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-dashed border-zinc-300 bg-white px-4 py-12 sm:py-20 text-center">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 mb-3">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-zinc-950">
                {tr("Niciun rezultat găsit", "No results found")}
              </h3>
              <p className="mt-1 max-w-md text-xs text-zinc-500">
                {tr("Încearcă să schimbi termenul de căutare sau selectează categoria „Toate”.", "Try changing your search or choose the “All” category.")}
              </p>
            </div>
          )}

          {/* Grid Proiecte Responsiv */}
          {!isLoading && hasFilteredProjects && (
            <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />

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
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

// ------------------------------------------------------------------------
// PROJECT CARD (Optimizat Mobil)
// ------------------------------------------------------------------------

const DIFFICULTY_STYLES: Record<string, string> = {
  Începător: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
  Intermediar: "bg-amber-500/10 text-amber-800 border-amber-200",
  Avansat: "bg-rose-500/10 text-rose-700 border-rose-200",
};

function ProjectCard({ project, index }: { project: any; index: number }) {
  const [showCode, setShowCode] = useState(false);
  const router = useRouter();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;

  const authorTarget = project.profiles?.username || project.user_id || null;

  const handleAuthorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (authorTarget) {
      router.push(`/profile/${authorTarget}`);
    }
  };

  const creatorLabel: string = project.profiles?.username ||
    (project.user_id ? `Maker #${project.user_id.slice(0, 6)}` : "Creator Reznex");

  const createdAt = project.created_at
    ? new Date(project.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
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
    <Link href={`/projects/${project.slug}`} className="block h-full group">
      <article
        style={{
          animation: "projectCardIn 0.35s ease-out both",
          animationDelay: `${Math.min(index, 8) * 40}ms`,
        }}
        className="flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60 hover:border-zinc-300"
      >
        {/* Container Imagine Copertă */}
        <div className="relative h-44 sm:h-48 w-full shrink-0 overflow-hidden bg-zinc-100">
          <ImageWithFallback
            src={project.image_url}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

          {difficulty && (
            <span
              className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-black tracking-wide shadow-xs backdrop-blur-md ${
                DIFFICULTY_STYLES[difficulty] ||
                "border-zinc-200 bg-white/90 text-zinc-800"
              }`}
            >
              <Gauge className="h-3 w-3" />
              {locale === "en" ? ({ "Începător": "Beginner", "Intermediar": "Intermediate", "Avansat": "Advanced" } as Record<string, string>)[difficulty] || difficulty : difficulty}
            </span>
          )}

          {project.category && (
            <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white/90 backdrop-blur-md px-2 py-0.5 text-[10px] font-black text-zinc-900 shadow-xs">
              <Tag className="h-3 w-3 text-[#88ba00]" />
              {project.category}
            </span>
          )}
        </div>

        {/* Conținut Card */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-3.5">
          <div className="space-y-2.5">
            <h3 className="text-base font-extrabold text-zinc-950 group-hover:text-[#6a9900] transition-colors leading-snug">
              {project.title}
            </h3>

            <p className="line-clamp-2 min-h-[36px] text-xs font-medium leading-relaxed text-zinc-500">
              {project.description}
            </p>

            {/* Metadate */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-extrabold text-zinc-400 border-t border-zinc-100 pt-2.5">
              {authorTarget ? (
                <button
                  type="button"
                  onClick={handleAuthorClick}
                  className="inline-flex items-center gap-1.5 text-zinc-900 hover:text-amber-600 font-extrabold px-2 py-0.5 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-200 transition-all cursor-pointer z-10 relative"
                  title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
                >
                  {project.profiles?.avatar_url ? (
                    <img src={project.profiles.avatar_url} alt={creatorLabel} className="h-4 w-4 rounded-full object-cover shrink-0 ring-1 ring-zinc-200" />
                  ) : <User className="h-3.5 w-3.5 shrink-0 text-amber-500" />}
                  <span className="truncate max-w-[100px]">{creatorLabel}</span>
                  <span className="text-[9px] font-black text-amber-800 bg-amber-100/80 px-1 py-0.2 rounded shrink-0">{tr("Vezi Profil", "View profile")}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-extrabold text-zinc-600">
                  <User className="h-3.5 w-3.5 text-zinc-400" />
                  {creatorLabel}
                </span>
              )}
              {createdAt && (
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  {createdAt}
                </span>
              )}
              {duration && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {duration}
                </span>
              )}
            </div>

            {/* Materiale */}
            {materials.length > 0 && (
              <div className="pt-0.5">
                <div className="flex flex-wrap gap-1">
                  {materials.slice(0, 3).map((material, i) => (
                    <span
                      key={`${material}-${i}`}
                      className="rounded-md border border-zinc-200/80 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-bold text-zinc-600"
                    >
                      {material}
                    </span>
                  ))}
                  {materials.length > 3 && (
                    <span className="text-[10px] font-bold text-zinc-400 self-center pl-0.5">
                      +{materials.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Secțiunea de Cod */}
          {code && (
            <div
              className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-white shadow-xs"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <button
                type="button"
                onClick={() => setShowCode((v) => !v)}
                className="flex w-full items-center justify-between gap-2 bg-zinc-900/90 px-3 py-2 text-[11px] font-extrabold text-zinc-300 hover:text-white transition"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-[#c8f044]" />
                  {showCode ? tr("Ascunde codul", "Hide code") : tr("Vezi cod", "View code")}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 ${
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
                  <pre className="max-h-40 overflow-auto p-2.5 font-mono text-[10px] leading-relaxed text-zinc-300 border-t border-zinc-800/80">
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
    <div className="flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-3.5 sm:p-4 shadow-xs">
      <div
        className="h-40 sm:h-44 w-full rounded-xl sm:rounded-2xl bg-zinc-200/60"
        style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
      />
      <div className="flex flex-col gap-2.5 pt-3.5">
        <div
          className="h-4 w-3/4 rounded-md bg-zinc-200/80"
          style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
        />
        <div
          className="h-3 w-full rounded-md bg-zinc-200/60"
          style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
        />
        <div
          className="h-3 w-2/3 rounded-md bg-zinc-200/60"
          style={{ animation: "skeletonPulse 1.5s ease-in-out infinite" }}
        />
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
  const { locale } = useLocale();

  function submit() {
    const value = input.trim();
    if (!value) return;
    onAdd(value);
    setInput("");
  }

  return (
    <div className="space-y-2">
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
          className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-xl sm:rounded-2xl bg-zinc-950 px-3.5 text-xs font-black text-white hover:bg-zinc-800 transition"
        >
          {locale === "en" ? "Add" : "Adaugă"}
        </button>
      </div>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {values.map((value, index) => (
            <span
              key={`${value}-${index}`}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 py-0.5 pl-2.5 pr-1 text-xs font-bold text-zinc-800"
            >
              {value}
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="flex h-4 w-4 items-center justify-center rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-950 hover:text-white transition"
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
// COMPONENT LINKS INPUT (nume + link achiziție + preț opțional)
// ------------------------------------------------------------------------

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
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_1.5fr_0.7fr_auto] gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={tr("Nume componentă (ex: ESP32 DevKit V1)", "Component name (e.g. ESP32 DevKit V1)")}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
        />
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={tr("Link de unde poate fi cumpărată", "Where to buy it")}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
        />
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder={tr("Preț (opțional)", "Price (optional)")}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-black text-white hover:bg-zinc-800 transition"
        >
          {tr("Adaugă", "Add")}
        </button>
      </div>

      {error && <p className="text-xs font-bold text-red-600">{error}</p>}

      {values.length > 0 && (
        <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-200 bg-white overflow-hidden">
          {values.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 px-3 py-2"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-zinc-900">
                  {item.name}
                </p>
                <p className="truncate text-[11px] font-medium text-zinc-400">
                  {item.url}
                  {item.price && (
                    <span className="ml-1.5 font-bold text-zinc-600">
                      · {item.price}
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 hover:bg-zinc-950 hover:text-white transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------------
// NEW PROJECT FORM (Optimizat Mobil)
// ------------------------------------------------------------------------

function NewProjectForm({
  onCancel,
  onProjectCreated,
  userId,
}: {
  onCancel: () => void;
  onProjectCreated: () => void;
  userId: string;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
  const [componentLinks, setComponentLinks] = useState<ComponentLink[]>([]);
  const [linkGithub, setLinkGithub] = useState("");
  const [linkYoutube, setLinkYoutube] = useState("");
  const [linkWebsite, setLinkWebsite] = useState("");
  const [linkDocs, setLinkDocs] = useState("");

  const [diagram, setDiagram] = useState<UploadedImage | null>(null);
  const [attachments, setAttachments] = useState<UploadedFile[]>([]);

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
  const descriptionMax = 800;
  const restoreDraft = useCallback((draft: Record<string, unknown>) => {
    if (typeof draft.title === "string") setTitle(draft.title);
    if (typeof draft.description === "string") setDescription(draft.description);
    if (typeof draft.code === "string") setCode(draft.code);
    if (typeof draft.duration === "string") setDuration(draft.duration);
    if (typeof draft.category === "string" && FORM_CATEGORIES.includes(draft.category)) setCategory(draft.category);
    if (typeof draft.difficulty === "string" && DIFFICULTIES.includes(draft.difficulty as Difficulty)) setDifficulty(draft.difficulty as Difficulty);
    if (Array.isArray(draft.materials)) setMaterials(draft.materials.filter(v => typeof v === "string"));
    if (Array.isArray(draft.electronicComponents)) setElectronicComponents(draft.electronicComponents.filter(v => typeof v === "string"));
    if (Array.isArray(draft.componentLinks)) setComponentLinks(draft.componentLinks);
    if (Array.isArray(draft.tableColumns)) setTableColumns(draft.tableColumns);
    if (Array.isArray(draft.tableRows)) setTableRows(draft.tableRows);
    if (typeof draft.linkGithub === "string") setLinkGithub(draft.linkGithub);
    if (typeof draft.linkYoutube === "string") setLinkYoutube(draft.linkYoutube);
    if (typeof draft.linkWebsite === "string") setLinkWebsite(draft.linkWebsite);
    if (typeof draft.linkDocs === "string") setLinkDocs(draft.linkDocs);
  }, []);
  const draft = useSessionDraft(`reznex:project-draft:${userId}`, {
    title, description, code, duration, category, difficulty, materials, electronicComponents,
    componentLinks, tableColumns, tableRows, linkGithub, linkYoutube, linkWebsite, linkDocs,
  }, restoreDraft);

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
        images: tr(`Unele imagini depășesc ${MAX_IMAGE_SIZE_MB}MB și au fost omise.`, `Some images exceed ${MAX_IMAGE_SIZE_MB} MB and were skipped.`),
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
      setErrors(prev => ({ ...prev, diagram: tr(`Diagrama depășește limita de ${MAX_IMAGE_SIZE_MB}MB.`, `The diagram exceeds the ${MAX_IMAGE_SIZE_MB} MB limit.`) }));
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
      setErrors(prev => ({ ...prev, attachments: tr(`Unele fișiere depășesc limita de ${MAX_FILE_SIZE_MB}MB.`, `Some files exceed the ${MAX_FILE_SIZE_MB} MB limit.`) }));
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
    if (!title.trim()) next.title = tr("Titlul proiectului este obligatoriu.", "Project title is required.");
    if (!description.trim())
      next.description = tr("Descrierea este obligatorie.", "Description is required.");
    if (images.length === 0)
      next.images = tr("Adaugă cel puțin o imagine a proiectului.", "Add at least one project image.");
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
        window.location.assign(authHref("/projects?new=1#new-project", "publish"));
        return;
      }

    setErrors((prev) => ({ ...prev, submit: tr("Se încarcă imaginile...", "Uploading images...") }));
      const uploadedUrls: string[] = [];
      for (const img of images) {
        const optimizedFile = await optimizeProjectImage(img.file);
        const extension = optimizedFile.name.split(".").pop() || "jpg";
        const path = `${user.id}/gallery-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${extension}`;

        const { error: uploadError } = await uploadProjectFile(optimizedFile, path, {
          contentType: optimizedFile.type,
        });

        if (uploadError) {
          const isMissingBucket = /bucket not found/i.test(uploadError.message);
          const isNetworkError = /failed to fetch|network|timeout/i.test(uploadError.message);
          setErrors((prev) => ({
            ...prev,
            submit: isMissingBucket
              ? tr(`Bucket-ul "${IMAGES_BUCKET}" nu există în Supabase.`, `The "${IMAGES_BUCKET}" storage bucket wasn't found.`)
              : isNetworkError
                ? tr(`Conexiunea s-a întrerupt la încărcarea "${img.name}". Am încercat automat de 3 ori; verifică internetul și apasă din nou Publică.`, `The connection dropped while uploading "${img.name}". We tried three times; check your connection and try publishing again.`)
              : tr(`Încărcarea "${img.name}" a eșuat: ${uploadError.message}`, `Couldn't upload "${img.name}": ${uploadError.message}`),
          }));
          setIsSubmitting(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from(IMAGES_BUCKET)
          .getPublicUrl(path);

        uploadedUrls.push(publicUrlData.publicUrl);
      }

      let diagramUrl = null;
      if (diagram) {
        const ext = diagram.file.name.split(".").pop() || "jpg";
        const path = `${user.id}/diagram-${Date.now()}.${ext}`;
        const { error: uploadError } = await uploadVerifiedFile(IMAGES_BUCKET, path, diagram.file);
        if (uploadError) throw uploadError;
        {
          const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
          diagramUrl = data.publicUrl;
        }
      }

      const uploadedAttachments: { name: string; url: string }[] = [];
      for (const att of attachments) {
        const ext = att.file.name.split(".").pop() || "zip";
        const path = `${user.id}/files-${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadError } = await uploadVerifiedFile(IMAGES_BUCKET, path, att.file);
        if (uploadError) throw uploadError;
        {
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

      const cleanedComponentLinks = componentLinks.map(({ name, url, price }) => ({
        name,
        url,
        price: price || null,
      }));

      const generatedSlug = title
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/[\s_]+/g, "-")
        .replace(/^-+|-+$/g, "");
      const projectSlug =
        generatedSlug || `proiect-${Date.now().toString(36)}`;

      const { data: createdProject, error } = await supabase.from("projects").insert({
        title,
        description,
        slug: projectSlug,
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
        attachments: uploadedAttachments.length > 0 ? uploadedAttachments : null
      }).select("id").single();

      if (error) {
        setErrors((prev) => ({
          ...prev,
          submit: tr(`Publicarea a eșuat: ${error.message}`, `Couldn't publish the project: ${error.message}`),
        }));
        setIsSubmitting(false);
        return;
      }

      if (createdProject?.id) void prefetchContentTranslation("projects", createdProject.id);

      draft.clear();
      setSubmitted(true);
      onProjectCreated();
      onCancel();
    } catch (err: any) {
      const msg = err?.message || String(err);
      if (msg.toLowerCase().includes("failed to fetch")) {
        setErrors((prev) => ({
          ...prev,
          submit: tr("Eroare de conexiune la rețea. Te rugăm să verifici conexiunea la internet sau să dezactivezi extensiile de tip adblocker și să reîncerci.", "Network error. Check your internet connection or disable ad-blocking extensions, then try again."),
        }));
      } else {
        setErrors((prev) => ({ ...prev, submit: tr(`Eroare: ${msg}`, `Error: ${msg}`) }));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-4 sm:p-8 shadow-xl text-zinc-900"
    >
      <div className="mb-6 sm:mb-8 border-b border-zinc-100 pb-4 sm:pb-6 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-zinc-900 uppercase tracking-wider mb-0.5">
            <span className="w-2 h-2 rounded-full bg-[#c8f044]" />
            <span>{tr("Formular Publicare", "Project submission")}</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black text-zinc-950">{tr("Adaugă un Proiect Nou", "Add a New Project")}</h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <GithubProjectImport disabled={isSubmitting} onImport={imported => {
        setTitle(value => value.trim() ? value : imported.title);
        setDescription(value => value.trim() ? value : imported.description);
        setLinkGithub(value => value.trim() ? value : imported.github);
        setLinkDocs(value => value.trim() ? value : imported.docs);
      }}/>
      <p role="status" className="mb-6 rounded-xl bg-zinc-50 px-4 py-3 text-xs font-medium leading-relaxed text-zinc-500">
        {draft.storageError ? tr("Browserul nu permite salvarea ciornei. Păstrează pagina deschisă până publici.", "Your browser can't save this draft. Keep this page open until you publish.") : draft.restored ? tr("Am recuperat ciorna ta. Textele se păstrează pe acest dispozitiv; după reîncărcare, fotografiile și fișierele trebuie selectate din nou.", "Your draft is back. Text is saved on this device; after reloading, you'll need to select your photos and files again.") : tr("Textele ciornei se păstrează pe acest dispozitiv, inclusiv după închiderea aplicației. Fotografiile și fișierele trebuie selectate din nou după reîncărcare.", "Draft text is saved on this device, even after you close the app. You'll need to select your photos and files again after reloading.")}
      </p>
      <div className="space-y-6 sm:space-y-8">
        {/* Drag & Drop Galerie */}
        <div>
          <FieldLabel required icon={ImagePlus}>{tr("Imagini Proiect", "Project Images")}</FieldLabel>
          <p className="mb-2.5 text-xs font-medium text-zinc-500">
            {tr("Selectează fotografii cu proiectul tău. Prima imagine va deveni copertă.", "Choose photos of your project. The first image will be used as the cover.")}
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
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl sm:rounded-2xl border-2 border-dashed p-5 sm:p-8 text-center transition-all ${
              isDraggingOver
                ? "border-zinc-900 bg-zinc-50"
                : errors.images
                ? "border-red-400 bg-red-50/20"
                : "border-zinc-200 bg-zinc-50/50 hover:border-zinc-400 hover:bg-zinc-50"
            }`}
          >
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white shadow-xs border border-zinc-200">
              <ImagePlus className="h-4 w-4 sm:h-5 sm:w-5 text-zinc-700" />
            </div>
            <p className="mt-2.5 text-xs font-bold text-zinc-900">
              {tr("Apasă pentru încărcare sau trage fișierele aici", "Click to upload or drag files here")}
            </p>
            <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-zinc-400">PNG, JPG, WEBP ({tr("Max. 8MB per imagine", "Max. 8 MB per image")})</span>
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
            <p className="mt-1.5 text-xs font-bold text-red-600">{errors.images}</p>
          )}

          {images.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {images.map((img, i) => (
                <div
                  key={img.id}
                  className="group relative aspect-video overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.name}
                    className="h-full w-full object-cover"
                  />
                  {i === 0 && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-zinc-950 px-2 py-0.5 text-[8px] font-black text-white">
                      {tr("Copertă", "Cover")}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(img.id);
                    }}
                    className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-zinc-700 shadow-xs transition hover:bg-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Titlu & Descriere */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
          <div>
            <FieldLabel required htmlFor="project-title">
              {tr("Titlu Proiect", "Project Title")}
            </FieldLabel>
            <input
              id="project-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tr("ex: Stație Meteo ESP32", "e.g. ESP32 Weather Station")}
              className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-900 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
            />
            {errors.title && <p className="mt-1 text-xs text-red-600 font-bold">{errors.title}</p>}
          </div>

          <div>
            <FieldLabel required htmlFor="project-description">
              {tr("Descriere (max", "Description (max")} {descriptionMax} {tr("caractere)", "characters)")}
            </FieldLabel>
            <textarea
              id="project-description"
              value={description}
              maxLength={descriptionMax}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder={tr("Scurtă prezentare a funcționalităților...", "A short overview of what your project does...")}
              className="w-full resize-none rounded-xl sm:rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-900 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
            />
            {errors.description && <p className="mt-1 text-xs text-red-600 font-bold">{errors.description}</p>}
          </div>
        </div>

        <div className="h-px bg-zinc-100" />

        {/* Categorie & Dificultate */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
          <div>
            <FieldLabel icon={Tag}>{tr("Categorie", "Category")}</FieldLabel>
            <div className="flex flex-wrap gap-1.5">
              {FORM_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(category === cat ? null : cat)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition ${
                    category === cat
                      ? "bg-zinc-950 text-white shadow-xs"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  {category === cat && <Check className="h-3 w-3 text-[#c8f044]" />}
                  {locale === "en" ? ({ "Robotică": "Robotics", "Automatizări": "Automation" } as Record<string, string>)[cat] || cat : cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <FieldLabel icon={Gauge}>{tr("Dificultate", "Difficulty")}</FieldLabel>
            <div className="flex flex-wrap gap-1.5">
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(difficulty === level ? null : level)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition ${
                    difficulty === level
                      ? "bg-zinc-950 text-white shadow-xs"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  {difficulty === level && <Check className="h-3 w-3 text-[#c8f044]" />}
                  {locale === "en" ? ({ "Începător": "Beginner", "Intermediar": "Intermediate", "Avansat": "Advanced" } as Record<string, string>)[level] || level : level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Diagramă Electronică */}
        <div>
          <FieldLabel icon={CircuitBoard}>{tr("Schemă Electronică / Diagramă", "Circuit Schematic / Diagram")}</FieldLabel>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <button
              type="button"
              onClick={() => diagramInputRef.current?.click()}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-extrabold text-zinc-800 hover:bg-zinc-100 transition"
            >
              <ImagePlus className="h-4 w-4 text-zinc-500" />
              {tr("Alege Schemă", "Choose a Schematic")}
            </button>
            <input ref={diagramInputRef} type="file" accept="image/*" className="hidden" onChange={handleDiagramChange} />
            {diagram && <span className="text-xs font-bold text-zinc-700 truncate max-w-full">✓ {diagram.name}</span>}
          </div>
        </div>

        {/* Tabel Specificații Custom */}
        <div>
          <FieldLabel icon={Table}>{tr("Tabel Specificații Pini / Date Tehnice", "Pinout / Technical Specifications Table")}</FieldLabel>
          
          <div className="flex flex-col sm:flex-row gap-2 mb-3 max-w-md">
            <input
              type="text"
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              placeholder={tr("Nume coloană nouă (ex: Pin)", "New column name (e.g. Pin)")}
              className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 outline-none"
            />
            <button type="button" onClick={addColumn} className="rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white shrink-0 hover:bg-zinc-800 transition">
              + {tr("Coloană", "Column")}
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50/50">
            <table className="w-full text-left text-xs min-w-[300px]">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-100/80">
                  {tableColumns.map(col => (
                    <th key={col} className="p-2 font-bold text-zinc-800 min-w-[120px]">
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate">{col}</span>
                        <button type="button" onClick={() => removeColumn(col)} className="text-zinc-400 hover:text-red-500 transition">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </th>
                  ))}
                  <th className="p-2 w-8"></th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-zinc-200/60 bg-white last:border-0">
                    {tableColumns.map(col => (
                      <td key={col} className="p-1">
                        <input
                          type="text"
                          value={row[col] || ""}
                          onChange={(e) => updateRowValue(rowIndex, col, e.target.value)}
                          placeholder={tr("Adaugă valoare...", "Add a value...")}
                          className="w-full border border-zinc-200 rounded-md bg-white px-2 py-1 text-xs text-zinc-900 outline-none"
                        />
                      </td>
                    ))}
                    <td className="p-1 text-center">
                      <button type="button" onClick={() => removeRow(rowIndex)} className="text-zinc-400 hover:text-red-500 transition">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" onClick={addRow} className="mt-2 text-xs font-extrabold text-zinc-900 hover:underline">
            + {tr("Adaugă rând", "Add row")}
          </button>
        </div>

        {/* Atașamente */}
        <div>
          <FieldLabel icon={Paperclip}>{tr("Atașamente Arhivă Cod / Gerber (.zip, .rar)", "Code / Gerber Archive Attachments (.zip, .rar)")}</FieldLabel>
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => attachmentInputRef.current?.click()}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-extrabold text-zinc-800 hover:bg-zinc-50 shadow-xs"
            >
              <FileCode className="h-4 w-4 text-zinc-500" />
              {tr("Selectează Arhivă (Max. 150MB)", "Choose archive (max. 150 MB)")}
            </button>
            <input ref={attachmentInputRef} type="file" multiple className="hidden" onChange={handleAttachmentsChange} />

            {attachments.length > 0 && (
              <div className="w-full max-w-md divide-y divide-zinc-100 rounded-xl border border-zinc-200 bg-white p-2">
                {attachments.map(att => (
                  <div key={att.id} className="flex items-center justify-between py-1 px-2 text-xs text-zinc-600 font-medium">
                    <span className="truncate max-w-[200px]">🗂 {att.name}</span>
                    <button type="button" onClick={() => setAttachments(p => p.filter(x => x.id !== att.id))} className="text-zinc-400 hover:text-red-500"><X className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Componente & Tehnologii */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
          <div>
            <FieldLabel icon={Cpu}>{tr("Componente Hardware", "Hardware Components")}</FieldLabel>
            <ChipListInput
              values={electronicComponents}
              onAdd={(v) => setElectronicComponents((prev) => [...prev, v])}
              onRemove={(i) => setElectronicComponents((prev) => prev.filter((_, idx) => idx !== i))}
              placeholder={tr("ex: ESP32, Senzor BME280...", "e.g. ESP32, BME280 sensor...")}
            />
          </div>

          <div>
            <FieldLabel icon={Wrench}>{tr("Ustensile / Materiale", "Tools / Materials")}</FieldLabel>
            <ChipListInput
              values={materials}
              onAdd={(v) => setMaterials((prev) => [...prev, v])}
              onRemove={(i) => setMaterials((prev) => prev.filter((_, idx) => idx !== i))}
              placeholder={tr("ex: Breadboard...", "e.g. breadboard...")}
            />
          </div>
        </div>

        {/* Componente cu link de achiziție + preț */}
        <div>
          <FieldLabel icon={ShoppingCart}>
            {tr("Unde pot fi cumpărate componentele (opțional)", "Where to buy the components (optional)")}
          </FieldLabel>
          <p className="mb-2.5 text-xs font-medium text-zinc-500">
            {tr("Adaugă componentele folosite împreună cu link-ul de unde le poate cumpăra oricine (magazin, AliExpress etc.) și, dacă vrei, un preț aproximativ. Vizitatorii vor putea da click direct pe fiecare componentă pentru a fi redirecționați la comerciant.", "List the components you used and add a link where anyone can buy them (a store, AliExpress, and so on), plus an optional estimated price. Visitors can click a component to go straight to the seller.")}
          </p>
          <ComponentLinksInput
            values={componentLinks}
            onAdd={(item) =>
              setComponentLinks((prev) => [
                ...prev,
                { id: `comp-${Date.now()}-${Math.random()}`, ...item },
              ])
            }
            onRemove={(id) =>
              setComponentLinks((prev) => prev.filter((c) => c.id !== id))
            }
          />
        </div>

        {/* Timp & Linkuri */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
          <div>
            <FieldLabel icon={Clock}>{tr("Timp estimat de execuție", "Estimated build time")}</FieldLabel>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder={tr("ex: 2 ore, un weekend", "e.g. 2 hours, a weekend")}
              className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-900 outline-none"
            />
          </div>

          <div>
            <FieldLabel icon={ExternalLink}>{tr("Link-uri Proiect", "Project Links")}</FieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="url"
                value={linkGithub}
                onChange={(e) => setLinkGithub(e.target.value)}
                placeholder="Repository GitHub"
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 outline-none"
              />
              <input
                type="url"
                value={linkYoutube}
                onChange={(e) => setLinkYoutube(e.target.value)}
                placeholder="Link Demo YouTube"
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 outline-none"
              />
              <input
                type="url"
                value={linkWebsite}
                onChange={(e) => setLinkWebsite(e.target.value)}
                placeholder={tr("Website Proiect (opțional)", "Project website (optional)")}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 outline-none"
              />
              <input
                type="url"
                value={linkDocs}
                onChange={(e) => setLinkDocs(e.target.value)}
                placeholder={tr("Documentație (opțional)", "Documentation (optional)")}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Cod Sursă Quick-Paste */}
        <div>
          <FieldLabel icon={Code2} htmlFor="project-code">
            {tr("Secvență Cod Sursă (Opțional)", "Source Code (Optional)")}
          </FieldLabel>
          <textarea
            id="project-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={4}
            placeholder={tr("// Lipește secvența principală de cod...", "// Paste the main code snippet here...")}
            className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-zinc-950 p-3 sm:p-4 font-mono text-xs text-zinc-200 outline-none focus:ring-1 focus:ring-zinc-700"
          />
        </div>
      </div>

      {/* Footer Formular */}
      <div className="mt-6 sm:mt-8 flex flex-col-reverse items-center gap-2.5 border-t border-zinc-100 pt-5 sm:flex-row sm:justify-end">
        {errors.submit && (
          <span className="w-full sm:w-auto sm:mr-auto text-xs font-black text-red-600 text-center sm:text-left">
            {errors.submit}
          </span>
        )}
        {submitted && !errors.submit && (
          <span className="w-full sm:w-auto sm:mr-auto inline-flex items-center justify-center gap-1.5 text-xs font-black text-emerald-600">
            <Check className="h-4 w-4" />
            {tr("Proiectul a fost salvat cu succes!", "Project saved successfully!")}
          </span>
        )}
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="w-full rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-xs font-black text-zinc-700 hover:bg-zinc-50 transition sm:w-auto"
        >
          {tr("Anulează", "Cancel")}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black px-6 py-2.5 text-xs font-black shadow-md shadow-[#c8f044]/20 transition-all active:scale-95 border border-[#b3ea13] sm:w-auto"
        >
          {isSubmitting ? tr("Se procesează...", "Publishing...") : tr("Publică Proiectul", "Publish Project")}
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
      className="mb-1.5 flex items-center gap-1.5 text-xs font-black text-zinc-950"
    >
      {Icon && <Icon className="h-3.5 w-3.5 text-zinc-500 shrink-0" />}
      <span>{children}</span>
      {required && <span className="text-red-500">*</span>}
    </label>
  );
}
