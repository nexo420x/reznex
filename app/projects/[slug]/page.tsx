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
 * electronice, unelte, limbaje, biblioteci, cod sursă, scheme de conectare,
 * tabele customizate și galerie de imagini.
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
  Heart,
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
  AlertTriangle, 
  X,             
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

// Adaugă acest bloc de cod chiar aici:
function ReactionButton({ projectId, currentUserId }: { projectId: string; currentUserId: string | null }) {
  const [reactionsCount, setReactionsCount] = useState(0);
  const [hasReacted, setHasReacted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Stare pentru noul nostru sistem de notificare custom
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Funcție care arată mesajul și îl ascunde automat după 3 secunde
  const showNotification = (message: string, type: "success" | "error" | "info" = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  useEffect(() => {
    let active = true;

    async function fetchReactions() {
      const { count, error } = await supabase
        .from("project_reactions")
        .select("*", { count: "exact", head: true })
        .eq("project_id", projectId);

      if (!active) return;

      if (!error && count !== null) {
        setReactionsCount(count);
      }

      if (currentUserId) {
        const { data } = await supabase
          .from("project_reactions")
          .select("id")
          .eq("project_id", projectId)
          .eq("user_id", currentUserId)
          .maybeSingle();

        if (active && data) {
          setHasReacted(true);
        }
      }
    }

    if (projectId) fetchReactions();

    return () => {
      active = false;
    };
  }, [projectId, currentUserId]);

  const handleReaction = async () => {
    // În loc de alert(), folosim notificarea noastră custom!
    if (!currentUserId) {
      showNotification("Trebuie să te conectezi pentru a interacționa cu proiectul.", "info");
      return;
    }

    if (isLoading) return;
    setIsLoading(true);

    if (hasReacted) {
      const { error } = await supabase
        .from("project_reactions")
        .delete()
        .eq("project_id", projectId)
        .eq("user_id", currentUserId);

      if (!error) {
        setHasReacted(false);
        setReactionsCount((prev) => Math.max(0, prev - 1));
        showNotification("Reacție retrasă.", "info");
      } else {
        showNotification("A apărut o eroare. Încearcă din nou.", "error");
      }
    } else {
      const { error } = await supabase
        .from("project_reactions")
        .insert({
          project_id: projectId,
          user_id: currentUserId,
          reaction_type: "heart",
        });

      if (!error) {
        setHasReacted(true);
        setReactionsCount((prev) => prev + 1);
        showNotification("Proiect apreciat! Mulțumim.", "success");
      } else {
        showNotification("A apărut o eroare la salvarea reacției.", "error");
      }
    }

    setIsLoading(false);
  };
  

  return (
    <div className="relative">
      <button
        onClick={handleReaction}
        disabled={isLoading}
        className={`group flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 ${
          hasReacted
            ? "bg-rose-50 border-rose-200 text-rose-600 shadow-sm"
            : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
        }`}
      >
        <Heart
          size={16}
          className={`transition-transform duration-300 ${
            hasReacted 
              ? "fill-rose-500 stroke-rose-500 scale-110" 
              : "group-hover:scale-110 group-active:scale-95"
          }`}
        />
        <span className="font-semibold">{reactionsCount}</span>
      </button>

      {/* --- DESIGN TOAST ANIMAT --- */}
      {toast && (
        <div
          style={{ animation: "toastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both" }}
          className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-[60] flex whitespace-nowrap items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-lg border backdrop-blur-md transition-all ${
            toast.type === "success"
              ? "bg-emerald-50/95 border-emerald-200 text-emerald-800"
              : toast.type === "error"
              ? "bg-rose-50/95 border-rose-200 text-rose-800"
              : "bg-gray-900/95 border-gray-800 text-white"
          }`}
        >
          {toast.type === "success" && <span className="text-emerald-500">✓</span>}
          {toast.type === "error" && <span className="text-rose-500">✕</span>}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default function ProjectPage() {
const params = useParams<{ slug: string }>();

  const [project, setProject] = useState<any>(null);
  const [authorProfile, setAuthorProfile] = useState<any>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null); // Păstrează ID-ul utilizatorului logat
  const [isLoading, setIsLoading] = useState(true);
  const [errored, setErrored] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("Malware / Virus");
  const [reportDetails, setReportDetails] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [isReporting, setIsReporting] = useState(false);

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
  .eq("slug", params.slug) // Căutăm direct în coloana "slug" folosind valoarea din URL!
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

    if (params?.slug) fetchProject();
    return () => {
      active = false;
    };
  }, [params.slug]);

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

  // Tabele personalizate create de utilizator (structură flexibilă JSON)
  const customTables = Array.isArray(project?.custom_tables) ? project.custom_tables : [];
  // Fișiere atașate/dependințe arhive
  const attachments = Array.isArray(project?.attachments) ? project.attachments : [];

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
const handleSendReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsReporting(true);

    try {
      // 1. Încercăm să salvăm și în Supabase (opțional, dacă există tabela)
      try {
        await supabase.from("project_reports").insert({
          project_id: project.id,
          project_title: project.title,
          reporter_email: reporterEmail,
          reason: reportReason,
          details: reportDetails,
        });
      } catch (supabaseErr) {
        console.warn("Supabase insert skipped:", supabaseErr);
      }

      // 2. Trimitem direct în fundal către API-ul tău existent /api/contact
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `Raportor Reznex (${reporterEmail})`, // Se mapează pe ${name} din email
          email: reporterEmail,                        // Adresa de reply a userului
          subject: `Raport Proiect: ${project.title}`,  // Se mapează pe ${subject}
          message: `
            PROIECT RAPORTAT: ${project.title} (ID: ${project.id})
            MOTIV RAPORT: ${reportReason}
            
            DETALII RAPORT:
            "${reportDetails}"
            
            Trimis de: ${reporterEmail}
          `.trim(),                                    // Se mapează pe ${message} și este redat în HTML
        }),
      });

      if (!response.ok) {
        throw new Error("Eroare la serverul de email.");
      }

      alert("Raportul a fost trimis cu succes! Îl vom analiza în cel mai scurt timp.");
      setShowReportModal(false);
      setReportDetails("");
      setReporterEmail("");
    } catch (err: any) {
      alert(`Eroare la trimiterea raportului: ${err.message}`);
    } finally {
      setIsReporting(false);
    }
  };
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

                  {/* Zonă de acțiuni: Reacții + Editare */}
                  <div className="flex items-center gap-2 self-start">
                    <ReactionButton 
                      projectId={project.id} 
                      currentUserId={currentUserId} 
                    />

                    {/* BUTONUL DE EDITARE: Apare doar dacă utilizatorul este proprietarul */}
                    {isOwner && (
                      <Link
                        href={`/projects/${params.slug}/edit`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/[0.08] bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Editează Proiectul
                      </Link>
                    )}
                  </div>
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

              {/* Secțiune Schemă de Conectare / Diagramă */}
              {hasContent(project.diagram_url) && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-4 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <Network className="h-4 w-4 text-blue-500" />
                    Schemă de Conectare / Diagramă
                  </h2>
                  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-3 sm:p-6 flex justify-center">
                    <img
                      src={project.diagram_url}
                      alt="Schemă conectare electronică"
                      className="max-h-[500px] w-full h-auto rounded-xl object-contain shadow-sm transition duration-300 hover:scale-[1.01]"
                    />
                  </div>
                </section>
              )}

              {/* Secțiune Tabele Optionale Customizate */}
              {hasContent(project.custom_tables) && (
                <section className="border-t border-gray-100 pt-8 space-y-8">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="flex items-center gap-1.5 text-base font-semibold text-gray-900">
                      <TableProperties className="h-4 w-4 text-emerald-500" />
                      Tabele Specificații și Conexiuni
                    </h2>
                    <span className="text-xs text-gray-400 sm:hidden">
                      Glisează ecranul lateral pentru a vedea tot tabelul ↔
                    </span>
                  </div>

                  {/* Redăm tabelul indiferent dacă este salvat ca obiect unic sau listă de tabele */}
                  {(Array.isArray(project.custom_tables)
                    ? project.custom_tables
                    : [project.custom_tables]
                  ).map((table: any, tIdx: number) => {
                    // Normalizăm structura (suport pentru .headers, .columns sau mapare directă pe obiect)
                    const headers: string[] = Array.isArray(table?.headers)
                      ? table.headers
                      : Array.isArray(table?.columns)
                      ? table.columns
                      : [];

                    const rows: any[] = Array.isArray(table?.rows) ? table.rows : [];

                    if (headers.length === 0) return null;

                    return (
                      <div key={tIdx} className="space-y-2.5">
                        {table.title && (
                          <h3 className="text-sm font-semibold text-gray-700 px-1">
                            {table.title}
                          </h3>
                        )}
                        
                        {/* Container cu scroll lateral pe Mobile și umbră fină pe Desktop */}
                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm scrollbar-thin scrollbar-thumb-gray-200">
                          <table className="w-full text-left text-sm border-collapse">
                            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-700 border-b border-gray-200">
                              <tr>
                                {headers.slice(0, 50).map((header: string, hIdx: number) => (
                                  <th 
                                    key={hIdx} 
                                    className="px-4 py-3.5 font-bold whitespace-nowrap bg-gray-50/90"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {rows.map((row: any, rIdx: number) => {
                                // Determinăm dacă rândul este un Array sau un Obiect
                                const isArrayRow = Array.isArray(row);

                                return (
                                  <tr key={rIdx} className="hover:bg-gray-50/50 transition-colors">
                                    {headers.slice(0, 50).map((header: string, cIdx: number) => {
                                      // Dacă e array, accesăm după index, dacă e obiect, după numele coloanei
                                      const cellValue = isArrayRow ? row[cIdx] : row[header];

                                      return (
                                        <td 
                                          key={cIdx} 
                                          className="px-4 py-3 text-gray-900 min-w-[120px] max-w-sm break-words whitespace-normal text-[13px] leading-relaxed"
                                        >
                                          {cellValue !== undefined && cellValue !== null && cellValue !== "" ? (
                                            cellValue
                                          ) : (
                                            <span className="text-gray-300 font-mono">—</span>
                                          )}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })}
                </section>
              )}

              {/* Secțiune Fișiere și Dependințe Descărcabile (.ZIP, .RAR, .BIN) */}
              {attachments.length > 0 && (
                <section className="border-t border-gray-100 pt-8">
                  <h2 className="mb-4 flex items-center gap-1.5 text-base font-semibold text-gray-900">
                    <FileArchive className="h-4 w-4 text-amber-500" />
                    Dependințe și Fișiere Descărcabile
                  </h2>
                  <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full text-left text-sm text-gray-500">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-3 font-semibold">Nume Fișier</th>
                          <th className="px-6 py-3 font-semibold">Dimensiune</th>
                          <th className="px-6 py-3 text-right font-semibold">Acțiune</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {attachments.map((file: any, index: number) => (
                          <tr key={index} className="hover:bg-gray-50/70 transition-colors">
                            <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2">
                              <div className="p-1.5 bg-amber-50 text-amber-700 rounded-md">
                                <FileArchive className="h-4 w-4" />
                              </div>
                              <span className="truncate max-w-xs sm:max-w-md">{file.name}</span>
                            </td>
                            <td className="px-6 py-4 text-gray-500 font-mono text-xs">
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
                                Descărcare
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

          {/* Secțiunea de Comentarii */}
          {!isLoading && project && (
            <ProjectCommentsSection 
              projectId={project.id} 
              currentUserId={currentUserId} 
            />
          )}

          {/* Buton discret pentru raportare proiect */}
              <div className="mt-6 flex justify-center border-t border-gray-100 pt-6">
                <button
                  type="button"
                  onClick={() => setShowReportModal(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-red-600 transition-colors"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Raportează acest proiect
                </button>
              </div>

              {/* Modalul modern de Raportare */}
              {showReportModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  {/* Fundal semi-transparent cu blur */}
                  <div 
                    className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs transition-opacity" 
                    onClick={() => setShowReportModal(false)} 
                  />
                  
                  {/* Conținutul modalului */}
                  <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl border border-gray-100 z-10 transition-all">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                      <h3 className="text-base font-semibold text-gray-950 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        Raportează Proiectul
                      </h3>
                      <button 
                        type="button"
                        onClick={() => setShowReportModal(false)} 
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <form onSubmit={handleSendReport} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Email-ul tău</label>
                        <input
                          type="email"
                          required
                          value={reporterEmail}
                          onChange={(e) => setReporterEmail(e.target.value)}
                          placeholder="nume@exemplu.com"
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Motivul raportării</label>
                        <select
                          value={reportReason}
                          onChange={(e) => setReportReason(e.target.value)}
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none bg-white focus:border-gray-400"
                        >
                          <option value="Malware / Virus">Malware / Virus / Fișier suspect</option>
                          <option value="Spam / Conținut fals">Spam / Conținut fals</option>
                          <option value="Drepturi de autor / Furt">Drepturi de autor / Furt de proiect</option>
                          <option value="Limbaj inadecvat">Limbaj neadecvat</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Detalii suplimentare</label>
                        <textarea
                          required
                          rows={4}
                          value={reportDetails}
                          onChange={(e) => setReportDetails(e.target.value)}
                          placeholder="Te rugăm să descrii problema cât mai clar posibil..."
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none resize-none focus:border-gray-400"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowReportModal(false)}
                          className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                          Anulează
                        </button>
                        <button
                          type="submit"
                          disabled={isReporting}
                          className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          {isReporting ? "Se trimite..." : "Trimite Raport"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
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
        @keyframes toastIn {
          from { 
            opacity: 0; 
            transform: translateY(10px) scale(0.95); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
      `}</style>
    </>
  );
}
interface Comment {
  id: string;
  project_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles?: {
    username: string;
    avatar_url: string;
  };
  likes_count?: number;
  dislikes_count?: number;
  user_vote?: 'up' | 'down' | null;
}

function ProjectCommentsSection({ projectId, currentUserId }: { projectId: string; currentUserId: string | null }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentText, setNewCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Încarcă comentariile, profilele autorilor din tabela profiles și voturile
  const fetchComments = async () => {
    // 1. Încercăm să luăm comentariile ȘI profilul asociat
    const { data: commentsData, error: commentsError } = await supabase
      .from("project_comments")
      .select(`
        id,
        project_id,
        user_id,
        content,
        created_at
      `) // Am scos JOIN-ul direct de profiles pentru a vedea dacă funcționează simplu
      .eq("project_id", projectId)
      .order("created_at", { ascending: true });

    if (commentsError || !commentsData) {
      console.error("Eroare la preluarea comentariilor:", commentsError);
      return;
    }

    // 2. Pentru fiecare comentariu, încercăm separat să aducem profilul și voturile, 
    // ca să nu blocăm randarea comentariului dacă profilul dă eroare de securitate
    const commentsWithVotes = await Promise.all(
      commentsData.map(async (comment: any) => {
        // Încercăm să aducem profilul separat
        const { data: profileData } = await supabase
          .from("profiles")
          .select("username, avatar_url")
          .eq("id", comment.user_id)
          .maybeSingle();

        // Încercăm să aducem voturile
        const { data: votes } = await supabase
          .from("comment_votes")
          .select("vote_type, user_id")
          .eq("comment_id", comment.id);

        const likes = votes?.filter((v) => v.vote_type === "up").length || 0;
        const dislikes = votes?.filter((v) => v.vote_type === "down").length || 0;
        const myVote = votes?.find((v) => v.user_id === currentUserId)?.vote_type || null;

        return {
          ...comment,
          profiles: profileData || { username: "Maker Anonim", avatar_url: "" },
          likes_count: likes,
          dislikes_count: dislikes,
          user_vote: myVote,
        };
      })
    );

    setComments(commentsWithVotes);
  }; 

  useEffect(() => {
    if (projectId) fetchComments();
  }, [projectId, currentUserId]);

  // Adăugare comentariu nou
  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserId) {
      showToast("Trebuie să te conectezi pentru a lăsa un comentariu.", "error");
      return;
    }
    if (!newCommentText.trim()) return;

    setIsSubmitting(true);
    const { error } = await supabase.from("project_comments").insert({
      project_id: projectId,
      user_id: currentUserId,
      content: newCommentText.trim(),
    });

    setIsSubmitting(false);
    if (!error) {
      setNewCommentText("");
      showToast("Comentariu adăugat cu succes!");
      fetchComments();
    } else {
      showToast("Eroare la adăugarea comentariului.", "error");
    }
  };

  // Ștergere comentariu
  const handleDeleteComment = async (commentId: string) => {
    const confirmDelete = confirm("Sigur vrei să ștergi acest comentariu?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("project_comments")
      .delete()
      .eq("id", commentId);

    if (!error) {
      showToast("Comentariul a fost șters.");
      fetchComments();
    } else {
      showToast("Eroare la ștergerea comentariului.", "error");
    }
  };

  // Activare mod Editare direct în text
  const startEdit = (comment: Comment) => {
    setEditingCommentId(comment.id);
    setEditingText(comment.content);
  };

  // Salvare comentariu editat
  const handleSaveEdit = async (commentId: string) => {
    if (!editingText.trim()) return;

    const { error } = await supabase
      .from("project_comments")
      .update({ content: editingText.trim(), updated_at: new Date().toISOString() })
      .eq("id", commentId);

    if (!error) {
      setEditingCommentId(null);
      showToast("Comentariul a fost actualizat!");
      fetchComments();
    } else {
      showToast("Eroare la editarea comentariului.", "error");
    }
  };

  // Logica de Upvote / Downvote
  const handleVote = async (commentId: string, type: "up" | "down") => {
    if (!currentUserId) {
      showToast("Trebuie să te conectezi pentru a vota comentarii.", "error");
      return;
    }

    const targetComment = comments.find((c) => c.id === commentId);
    if (!targetComment) return;

    const currentVote = targetComment.user_vote;

    if (currentVote === type) {
      // Retragem votul dacă userul apasă pe aceeași săgeată din nou
      await supabase
        .from("comment_votes")
        .delete()
        .eq("comment_id", commentId)
        .eq("user_id", currentUserId);
    } else {
      // Altfel, facem upsert (salvăm sau actualizăm dacă trecem de la upvote la downvote)
      await supabase.from("comment_votes").upsert({
        comment_id: commentId,
        user_id: currentUserId,
        vote_type: type,
      }, { onConflict: "user_id,comment_id" });
    }

    fetchComments();
  };

  return (
    <section className="border-t border-gray-100 pt-12 mt-12 space-y-6 relative">
      <h2 className="text-lg font-bold tracking-tight text-gray-950">
        Discuții Comunitate ({comments.length})
      </h2>

      {/* Caseta de text pentru scrierea unui comentariu nou */}
      <form onSubmit={handleAddComment} className="space-y-3">
        <textarea
          rows={3}
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          placeholder={currentUserId ? "Scrie un comentariu politicos..." : "Trebuie să te conectezi pentru a participa la discuție..."}
          disabled={!currentUserId}
          className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-300 transition-all resize-none disabled:bg-gray-50/50 disabled:cursor-not-allowed placeholder:text-gray-400"
        />
        {currentUserId && (
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !newCommentText.trim()}
              className="rounded-xl bg-gray-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-gray-800 disabled:opacity-50 transition-colors"
            >
              {isSubmitting ? "Se trimite..." : "Adaugă comentariu"}
            </button>
          </div>
        )}
      </form>

      {/* Lista de comentarii redate */}
      <div className="space-y-6 pt-4">
        {comments.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-8 font-medium">Niciun comentariu adăugat încă. Fii primul care deschide discuția!</p>
        ) : (
          comments.map((comment) => {
            const isCommentOwner = currentUserId === comment.user_id;

            return (
              <div 
                key={comment.id} 
                className="flex gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50/30 hover:bg-gray-50/60 transition-colors"
              >
                {/* Avatarul autorului comentariului */}
                <div className="h-10 w-10 shrink-0 rounded-full bg-gray-100 overflow-hidden border border-gray-200 shadow-sm">
                  {comment.profiles?.avatar_url ? (
                    <img 
                      src={comment.profiles.avatar_url} 
                      alt={comment.profiles.username} 
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-gray-400">
                      <User size={18} />
                    </div>
                  )}
                </div>

                {/* Zona de text și acțiuni */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-bold text-gray-900">
                        {comment.profiles?.username || "Maker"}
                      </span>
                      <span className="text-[11px] text-gray-400 font-medium">
                        {new Date(comment.created_at).toLocaleDateString("ro-RO", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Butoane Edit/Delete pentru proprietarul comentariului */}
                    {isCommentOwner && editingCommentId !== comment.id && (
                      <div className="flex items-center gap-2 select-none">
                        <button 
                          onClick={() => startEdit(comment)}
                          className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                        >
                          Editează
                        </button>
                        <span className="text-gray-300 text-xs">•</span>
                        <button 
                          onClick={() => handleDeleteComment(comment.id)}
                          className="text-xs font-semibold text-gray-500 hover:text-red-600 transition-colors"
                        >
                          Șterge
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Redarea textului sau a casetei de editare */}
                  {editingCommentId === comment.id ? (
                    <div className="space-y-2 pt-1">
                      <textarea
                        rows={2}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 p-3 text-sm text-gray-900 outline-none focus:border-gray-500 bg-white"
                      />
                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => setEditingCommentId(null)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          Anulează
                        </button>
                        <button 
                          onClick={() => handleSaveEdit(comment.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-gray-950 hover:bg-gray-800 rounded-lg transition-colors"
                        >
                          Salvează
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {comment.content}
                    </p>
                  )}

                  {/* Sistemul de voturi la nivel de comentariu */}
                  {editingCommentId !== comment.id && (
                    <div className="flex items-center gap-2 pt-1 select-none">
                      <button
                        onClick={() => handleVote(comment.id, "up")}
                        className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
                          comment.user_vote === "up"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-600 font-bold"
                            : "border-transparent text-gray-400 hover:text-gray-900 hover:bg-gray-100/60"
                        }`}
                      >
                        ▲ <span>{comment.likes_count || 0}</span>
                      </button>

                      <button
                        onClick={() => handleVote(comment.id, "down")}
                        className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
                          comment.user_vote === "down"
                            ? "bg-rose-50 border-rose-200 text-rose-600 font-bold"
                            : "border-transparent text-gray-400 hover:text-gray-900 hover:bg-gray-100/60"
                        }`}
                      >
                        ▼ <span>{comment.dislikes_count || 0}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Toast notificare discretă în colț de ecran */}
      {toast && (
        <div
          style={{ animation: "toastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both" }}
          className={`fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-xl border backdrop-blur-md transition-all ${
            toast.type === "success"
              ? "bg-emerald-50/95 border-emerald-200 text-emerald-800"
              : "bg-rose-50/95 border-rose-200 text-rose-800"
          }`}
        >
          <span>{toast.type === "success" ? "✓" : "✕"}</span>
          <span>{toast.message}</span>
        </div>
      )}
    </section>
  );
}