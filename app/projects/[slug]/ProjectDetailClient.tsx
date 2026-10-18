"use client";

/**
 * projects/[id]/ProjectDetailClient.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Componentă client separată pentru a gestiona stările, efectele și 
 * interactivitatea (lightbox, copy code, tabele JSONB custom).
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useLocale } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";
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
  Pencil,
  Network,
  TableProperties,
  FileArchive,
  Download,
} from "lucide-react";

const DIFFICULTY_STYLES: Record<string, string> = {
  Începător: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-400/25 ",
  Intermediar: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-400/25 ",
  Avansat: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-400/25 ",
};

function hasContent(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function ImageWithFallback({
  src,
  alt,
  className,
  onClick,
  missingLabel,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  onClick?: () => void;
  missingLabel: string;
}) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gray-50 text-gray-300 dark:bg-zinc-900">
        <ImageOff className="h-8 w-8" />
        <span className="text-sm font-medium">{missingLabel}</span>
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
          className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-sm font-medium text-gray-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ProjectDetailClient({ projectId }: { projectId: string }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [project, setProject] = useState<any>(null);
  const [authorProfile, setAuthorProfile] = useState<any>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showCopied, setShowCopied] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const projectTranslations = useContentTranslations("projects", project?.id ? [project.id] : [], locale);
  const translatedProject = locale === "en" && project
    ? { ...project, ...Object.fromEntries(Object.entries(projectTranslations[String(project.id)] || {}).filter(([key]) => ["title", "description", "category", "difficulty", "duration"].includes(key))) }
    : project;

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("reznex:image-viewer", { detail: { open: lightboxOpen } })
    );
    return () => {
      window.dispatchEvent(
        new CustomEvent("reznex:image-viewer", { detail: { open: false } })
      );
    };
  }, [lightboxOpen]);

  useEffect(() => {
    let active = true;

    async function fetchProject() {
      setIsLoading(true);

      const { data: sessionData } = await supabase.auth.getSession();
      if (active && sessionData?.session?.user) {
        setCurrentUserId(sessionData.session.user.id);
      }

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", projectId)
        .single();

      if (!active) return;
      if (error || !data) {
        setIsLoading(false);
        return;
      }

      setProject(data);
      setIsLoading(false);

      if (data.user_id) {
        const { data: profileData, error: profileError } = await supabase
          .from("public_profiles")
          .select("username, avatar_url")
          .eq("id", data.user_id)
          .single();

        if (profileError) {
          console.warn("Nu s-a putut încărca profilul public al creatorului.", profileError.code);
        }
        if (active && profileData) {
          setAuthorProfile(profileData);
        }
      }
    }

    if (projectId) fetchProject();
    return () => {
      active = false;
    };
  }, [projectId]);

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

  const attachments = Array.isArray(project?.attachments) ? project.attachments : [];

  async function handleCopyCode() {
    if (!project?.code) return;
    try {
      await navigator.clipboard.writeText(project.code);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 1800);
    } catch {
      // Ignorat în mod silențios
    }
  }

  const isOwner = currentUserId && project && currentUserId === project.user_id;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100">
        <div className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Toate proiectele
          </Link>

          {isLoading && (
            <div className="flex flex-col gap-6">
              <div className="h-72 w-full rounded-2xl bg-gray-100 animate-pulse dark:bg-zinc-800" />
              <div className="h-8 w-2/3 rounded bg-gray-100 animate-pulse dark:bg-zinc-800" />
              <div className="h-4 w-1/2 rounded bg-gray-100 animate-pulse dark:bg-zinc-800" />
            </div>
          )}

          {!isLoading && project && (
            <article
              style={{ animation: "projectCardIn 0.5s ease-out both" }}
              className="flex flex-col gap-10"
            >
              <div>
                <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 sm:h-96 dark:border-white/10 dark:bg-zinc-900">
                  <button
                    type="button"
                    onClick={() => allImages.length > 0 && setLightboxOpen(true)}
                    className="block h-full w-full"
                  >
                    <ImageWithFallback
                      src={allImages[activeImage]}
                      alt={translatedProject.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
                      missingLabel={tr("Fără imagine", "No image")}
                    />
                  </button>

                  {translatedProject.difficulty && (
                    <span
                      className={`absolute right-4 top-4 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
                        DIFFICULTY_STYLES[project.difficulty] ||
                        "border-gray-200 dark:border-white/10 bg-white/90 dark:bg-[#121215] text-gray-700 dark:text-zinc-300"
                      }`}
                    >
                      <Gauge className="h-3 w-3" />
                      {translatedProject.difficulty}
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
                          missingLabel={tr("Fără imagine", "No image")}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
                  <div className="flex-1">
                    {hasContent(translatedProject.category) && (
                      <span className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                        <Tag className="h-3 w-3" />
                        {translatedProject.category}
                      </span>
                    )}
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl dark:text-zinc-100">
                      {translatedProject.title}
                    </h1>
                  </div>

                  {isOwner && (
                    <Link
                      href={`/projects/${projectId}/edit`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-white/10 bg-white dark:bg-[#18181b] px-4 py-2 text-xs font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white transition-colors shadow-sm self-start"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      {tr("Editează Proiectul", "Edit project")}
                    </Link>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500 dark:text-zinc-400">
                  {creatorLabel && (
                    <Link
                      href={`/profile/${authorProfile?.username || project.user_id}`}
                      className="inline-flex items-center gap-2.5 group hover:opacity-90 transition-all cursor-pointer"
                    >
                      {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={avatarUrl} 
                          alt={creatorLabel} 
                          className="h-9 w-9 rounded-full object-cover ring-2 ring-gray-100 shadow-sm group-hover:ring-amber-400 transition-all"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 ring-2 ring-gray-100 shadow-sm group-hover:ring-amber-400 transition-all dark:bg-zinc-800">
                          <User className="h-4 w-4 text-gray-400" />
                        </div>
                      )}
                      <span className="font-semibold text-gray-800 text-[14px] group-hover:text-amber-600 transition-colors dark:text-zinc-200">{creatorLabel}</span>
                    </Link>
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
                      {translatedProject.duration}
                    </span>
                  )}
                </div>
              </div>

              {hasContent(translatedProject.description) && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    {tr("Descriere", "Description")}
                  </h2>
                  <p className="whitespace-pre-line text-[15px] leading-relaxed text-gray-600 dark:text-zinc-400">
                    {translatedProject.description}
                  </p>
                </section>
              )}

              {materials.length > 0 && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Wrench className="h-4 w-4 text-gray-400" />
                    {tr("Materiale & ustensile", "Materials & tools")}
                  </h2>
                  <ChipRow items={materials} />
                </section>
              )}

              {electronicComponents.length > 0 && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Cpu className="h-4 w-4 text-gray-400" />
                    {tr("Componente electronice", "Electronic components")}
                  </h2>
                  <ChipRow items={electronicComponents} />
                </section>
              )}

              {tools.length > 0 && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Wrench className="h-4 w-4 text-gray-400" />
                    {tr("Unelte", "Tools")}
                  </h2>
                  <ChipRow items={tools} />
                </section>
              )}

              {languages.length > 0 && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Languages className="h-4 w-4 text-gray-400" />
                    {tr("Limbaje", "Languages")}
                  </h2>
                  <ChipRow items={languages} />
                </section>
              )}

              {libraries.length > 0 && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Library className="h-4 w-4 text-gray-400" />
                    {tr("Biblioteci", "Libraries")}
                  </h2>
                  <ChipRow items={libraries} />
                </section>
              )}

              {hasContent(project.code) && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-3 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Code2 className="h-4 w-4 text-gray-400" />
                    {tr("Cod sursă", "Source code")}
                  </h2>
                  <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-white/10">
                    <div className="flex items-center justify-between bg-gray-900 px-4 py-2.5">
                      <span className="text-xs font-medium text-gray-400">
                        {tr("cod sursă", "Source code")}
                      </span>
                      <button
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 rounded-md border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-gray-700"
                      >
                        {showCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            {tr("Copiat", "Copied")}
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

              {hasContent(project.diagram_url) && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-4 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <Network className="h-4 w-4 text-blue-500" />
                    {tr("Schemă de Conectare / Diagramă", "Wiring diagram")}
                  </h2>
                  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-4 flex justify-center dark:border-white/10 dark:bg-zinc-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.diagram_url}
                      alt={tr("Schemă conectare electronică", "Electronic wiring diagram")}
                      className="max-h-[500px] rounded-xl object-contain shadow-sm transition hover:scale-[1.01]"
                    />
                  </div>
                </section>
              )}

              {/* Randare Tabel Specificații / Conexiuni din coloana jsonb 'custom_tables' */}
              {project?.custom_tables && 
               typeof project.custom_tables === "object" && 
               Array.isArray(project.custom_tables.rows) && 
               project.custom_tables.rows.length > 0 && (
                <section className="border-t border-gray-100 pt-8 space-y-4 dark:border-white/10">
                  <h2 className="mb-1 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <TableProperties className="h-4 w-4 text-emerald-500" />
                    {tr("Tabel Specificații și Conexiuni", "Specifications & connections")}
                  </h2>
                  
                  <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/10 shadow-sm bg-white dark:bg-[#121215]">
                    <table className="w-full text-left text-sm text-gray-600 dark:text-zinc-400">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-white/10">
                        <tr>
                          {Array.isArray(project.custom_tables.columns) && 
                            project.custom_tables.columns.map((col: any, hIdx: number) => (
                              <th key={hIdx} className="px-4 py-3 font-semibold whitespace-nowrap">
                                {typeof col === 'string' ? col : (col.name || col.title || `Coloana ${hIdx + 1}`)}
                              </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                        {project.custom_tables.rows.map((row: any, rIdx: number) => (
                          <tr key={rIdx} className="hover:bg-gray-50/50 transition-colors dark:hover:bg-zinc-900/50">
                            {Array.isArray(row) ? (
                              row.map((cell: any, cIdx: number) => (
                                <td key={cIdx} className="px-4 py-3 text-gray-900 max-w-xs truncate dark:text-zinc-100">
                                  {cell}
                                </td>
                              ))
                            ) : (
                              Array.isArray(project.custom_tables.columns) && 
                              project.custom_tables.columns.map((col: any, cIdx: number) => {
                                const key = typeof col === 'string' ? col : (col.key || col.name);
                                return (
                                  <td key={cIdx} className="px-4 py-3 text-gray-900 max-w-xs truncate dark:text-zinc-100">
                                    {row[key] !== undefined ? String(row[key]) : ""}
                                  </td>
                                );
                              })
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {attachments.length > 0 && (
                <section className="border-t border-gray-100 pt-8 dark:border-white/10">
                  <h2 className="mb-4 flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-zinc-100">
                    <FileArchive className="h-4 w-4 text-amber-500" />
                    {tr("Dependințe și Fișiere Descărcabile", "Dependencies & downloadable files")}
                  </h2>
                  <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#121215] shadow-sm">
                    <table className="w-full text-left text-sm text-gray-500 dark:text-zinc-400">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-white/10">
                        <tr>
                          <th className="px-6 py-3 font-semibold">{tr("Nume Fișier", "File name")}</th>
                          <th className="px-6 py-3 font-semibold">{tr("Dimensiune", "Size")}</th>
                          <th className="px-6 py-3 text-right font-semibold">{tr("Acțiune", "Action")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                        {attachments.map((file: any, index: number) => (
                          <tr key={index} className="hover:bg-gray-50/70 transition-colors dark:hover:bg-zinc-900/70">
                            <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2 dark:text-zinc-100">
                              <div className="p-1.5 bg-amber-50 text-amber-700 rounded-md dark:bg-amber-950/30 dark:text-amber-300 ">
                                <FileArchive className="h-4 w-4" />
                              </div>
                              <span className="truncate max-w-xs sm:max-w-md">{file.name}</span>
                            </td>
                            <td className="px-6 py-4 text-gray-500 font-mono text-xs dark:text-zinc-400">
                              {file.size || "N/A"}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <a
                                href={file.url}
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-gray-800"
                              >
                                <Download className="h-3.5 w-3.5" />
                                {tr("Descărcare", "Download")}
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 cursor-zoom-out"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={allImages[activeImage]}
            alt={tr("Imagine mărită", "Enlarged image")}
            className="max-h-full max-w-full rounded-lg object-contain animate-fadeIn"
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
