"use client";

/**
 * app/projects/[id]/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Pagina dedicată unui single proiect (/projects/UUID_PROIECT).
 * Citește automat proiectul din Supabase pe baza id-ului din URL.
 *
 * Vizibilă pentru toată lumea (ca și lista de proiecte) — nu cere
 * autentificare pentru a fi văzută. Doar publicarea unui proiect nou
 * cere cont, în pagina /projects.
 *
 * Afișează toate câmpurile opționale disponibile în formularul de
 * publicare: categorie, dificultate, durată, materiale, componente
 * electronice, unelte, limbaje, biblioteci, cod sursă, linkuri și galerie
 * de imagini. Fiecare secțiune apare doar dacă există date completate.
 *
 * NU modifică formularul de publicare, autentificarea, baza de date sau RLS.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import {
  ArrowLeft,
  User,
  CalendarDays,
  Gauge,
  Clock,
  Wrench,
  Cpu,
  Languages,
  Library,
  Code2,
  Copy,
  Check,
  ImageOff,
  Tag,
  Globe,
  FileText,
  Pencil,
} from "lucide-react";

const DIFFICULTY_STYLES: Record<string, string> = {
  Începător: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Intermediar: "bg-amber-50 text-amber-700 border-amber-200",
  Avansat: "bg-rose-50 text-rose-700 border-rose-200",
};

function hasContent(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

// Afișează o imagine și cade elegant pe un placeholder dacă link-ul e stricat
function ImageWithFallback({
  src,
  alt,
  className,
  onClick,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  onClick?: () => void;
}) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gray-50 text-gray-300">
        <ImageOff className="h-8 w-8" />
        <span className="text-sm font-medium">Fără imagine</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onClick={onClick}
      onError={() => setBroken(true)}
    />
  );
}

function ChipRow({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-sm font-medium text-gray-700"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ProjectPage() {
  const params = useParams<{ id: string }>();

  const [project, setProject] = useState<any>(null);
  const [authorProfile, setAuthorProfile] = useState<any>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null); // Păstrează ID-ul utilizatorului logat
  const [isLoading, setIsLoading] = useState(true);
  const [errored, setErrored] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchProject() {
      setIsLoading(true);

      // Preluăm sesiunea utilizatorului curent
      const { data: sessionData } = await supabase.auth.getSession();
      if (active && sessionData?.session?.user) {
        setCurrentUserId(sessionData.session.user.id);
      }

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", params.id)
        .single();

      if (!active) return;
      if (error || !data) {
        setErrored(true);
        setIsLoading(false);
        return;
      }

      setProject(data);
      setIsLoading(false);

      if (data.user_id) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("username, avatar_url")
          .eq("id", data.user_id)
          .single();
        
        if (active && profileData) {
          setAuthorProfile(profileData);
        }
      }
    }

    if (params?.id) fetchProject();
    return () => {
      active = false;
    };
  }, [params.id]);

  if (errored) {
    notFound();
  }

  const creatorLabel: string | null = project
    ? authorProfile?.username ||
      project.creator_name ||
      project.author_name ||
      project.user_email ||
      (typeof project.user_id === "string"
        ? `Maker #${project.user_id.slice(0, 6)}`
        : null)
    : null;

  const avatarUrl: string | null = authorProfile?.avatar_url || null;

  const createdAt =
    project?.created_at &&
    new Date(project.created_at).toLocaleDateString("ro-RO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const materials: string[] = Array.isArray(project?.materials) ? project.materials : [];
  const electronicComponents: string[] = Array.isArray(project?.electronic_components) ? project.electronic_components : [];
  const tools: string[] = Array.isArray(project?.tools) ? project.tools : [];
  const languages: string[] = Array.isArray(project?.languages) ? project.languages : [];
  const libraries: string[] = Array.isArray(project?.libraries) ? project.libraries : [];

  const galleryImages: string[] = Array.isArray(project?.gallery) ? project.gallery : [];
  const allImages: string[] = project?.image_url
    ? [project.image_url, ...galleryImages.filter((g) => g !== project.image_url)]
    : galleryImages;

  const links = project?.links || {};
  const hasLinks =
    hasContent(links.github) ||
    hasContent(links.youtube) ||
    hasContent(links.website) ||
    hasContent(links.docs);

  async function handleCopyCode() {
    if (!project?.code) return;
    try {
      await navigator.clipboard.writeText(project.code);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 1800);
    } catch {
      // ignorăm erorile
    }
  }

  // Verifică dacă utilizatorul logat este deținătorul proiectului
  const isOwner = currentUserId && project && currentUserId === project.user_id;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Toate proiectele
          </Link>

          {/* Loading skeleton */}
          {isLoading && (
            <div className="flex flex-col gap-6">
              <div className="h-72 w-full rounded-2xl bg-gray-100 animate-pulse" />
              <div className="h-8 w-2/3 rounded bg-gray-100 animate-pulse" />
              <div className="h-4 w-1/2 rounded bg-gray-100 animate-pulse" />
            </div>
          )}

          {!isLoading && project && (
            <article
              style={{ animation: "projectCardIn 0.5s ease-out both" }}
              className="flex flex-col gap-10"
            >
              {/* Imagine principală + miniaturi galerie */}
              <div>
                <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 sm:h-96">
                  <button
                    type="button"
                    onClick={() => allImages.length > 0 && setLightboxOpen(true)}
                    className="block h-full w-full"
                  >
                    <ImageWithFallback
                      src={allImages[activeImage]}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
                    />
                  </button>

                  {project.difficulty && (
                    <span
                      className={`absolute right-4 top-4 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
                        DIFFICULTY_STYLES[project.difficulty] ||
                        "border-gray-200 bg-white/90 text-gray-700"
                      }`}
                    >
                      <Gauge className="h-3 w-3" />
                      {project.difficulty}
                    </span>
                  )}
                </div>

                {allImages.length > 1 && (
                  <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                    {allImages.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => setActiveImage(i)}
                        className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                          i === activeImage
                            ? "border-gray-900"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <ImageWithFallback
                          src={img}
                          alt={`Miniatură ${i + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Titlu + Meta + Buton Editare */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
                  <div className="flex-1">
                    {hasContent(project.category) && (
                      <span className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600">
                        <Tag className="h-3 w-3" />
                        {project.category}
                      </span>
                    )}
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                      {project.title}
                    </h1>
                  </div>

                  {/* BUTONUL DE EDITARE: Apare doar dacă utilizatorul este proprietarul */}
                  {isOwner && (
                    <Link
                      href={`/projects/${params.id}/edit`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/[0.08] bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm self-start"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Editează Proiectul
                    </Link>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500">
                  {creatorLabel && (
                    <span className="inline-flex items-center gap-2.5">
                      {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={avatarUrl} 
                          alt={creatorLabel} 
                          className="h-9 w-9 rounded-full object-cover ring-2 ring-gray-100 shadow-sm"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 ring-2 ring-gray-100 shadow-sm">
                          <User className="h-4 w-4 text-gray-400" />
                        </div>
                      )}
                      <span className="font-semibold text-gray-800 text-[14px]">{creatorLabel}</span>
                    </span>
                  )}
                  {createdAt && (
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4" />
                      {createdAt}
                    </span>
                  )}
                  {hasContent(project.duration) && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {project.duration}
                    </span>
                  )}
                </div>
              </div>

              {/* Descriere */}
              {hasContent(project.description) && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 text-base font-semibold text-gray-900">
                    Descriere
                  </h2>
                  <p className="whitespace-pre-line text-[15px] leading-relaxed text-gray-600">
                    {project.description}
                  </p>
                </section>
              )}

              {/* Materiale */}
              {materials.length > 0 && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Wrench className="h-4 w-4 text-gray-400" />
                    Materiale &amp; ustensile
                  </h2>
                  <ChipRow items={materials} />
                </section>
              )}

              {/* Componente electronice */}
              {electronicComponents.length > 0 && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Cpu className="h-4 w-4 text-gray-400" />
                    Componente electronice
                  </h2>
                  <ChipRow items={electronicComponents} />
                </section>
              )}

              {/* Unelte */}
              {tools.length > 0 && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Wrench className="h-4 w-4 text-gray-400" />
                    Unelte
                  </h2>
                  <ChipRow items={tools} />
                </section>
              )}

              {/* Limbaje */}
              {languages.length > 0 && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Languages className="h-4 w-4 text-gray-400" />
                    Limbaje
                  </h2>
                  <ChipRow items={languages} />
                </section>
              )}

              {/* Biblioteci */}
              {libraries.length > 0 && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Library className="h-4 w-4 text-gray-400" />
                    Biblioteci
                  </h2>
                  <ChipRow items={libraries} />
                </section>
              )}

              {/* Cod sursă */}
              {hasContent(project.code) && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Code2 className="h-4 w-4 text-gray-400" />
                    Cod sursă
                  </h2>
                  <div className="overflow-hidden rounded-xl border border-gray-200">
                    <div className="flex items-center justify-between bg-gray-900 px-4 py-2.5">
                      <span className="text-xs font-medium text-gray-400">
                        cod sursă
                      </span>
                      <button
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 rounded-md border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-gray-700"
                      >
                        {showCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copiat
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="max-h-[480px] overflow-auto bg-gray-950 px-4 py-4">
                      <code className="font-mono text-[13px] leading-relaxed text-gray-100">
                        {project.code}
                      </code>
                    </pre>
                  </div>
                </section>
              )}

              {/* Linkuri */}
              {hasLinks && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-3 text-base font-semibold text-gray-900">
                    Linkuri
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {hasContent(links.website) && (
                      <a
                        href={links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <Globe className="h-4 w-4" />
                        Website
                      </a>
                    )}
                    {hasContent(links.docs) && (
                      <a
                        href={links.docs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <FileText className="h-4 w-4" />
                        Documentație
                      </a>
                    )}
                  </div>
                </section>
              )}
            </article>
          )}
        </div>
      </main>

      {lightboxOpen && allImages.length > 0 && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={allImages[activeImage]}
            alt="Imagine mărită"
            className="max-h-full max-w-full rounded-lg object-contain"
          />
        </div>
      )}

      <style>{`
        @keyframes projectCardIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}