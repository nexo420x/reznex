"use client";

import { useRef, useCallback } from "react";
import QuickPinchZoom, { make3dTransformValue } from "react-quick-pinch-zoom";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";
import { translatedJsonValue, translatedStringArray } from "@/lib/localized-content";
import ShareProjectModal from "@/src/components/ShareProjectModal";
import BookmarkButton from "@/components/BookmarkButton";
import { authHref, currentDestination } from "@/lib/auth-navigation";
import DownloadSpecPDFButton from "@/src/components/DownloadSpecPDFButton";
import EmbedWidgetModal from "@/src/components/EmbedWidgetModal";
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
  Maximize2,
  MessageSquare,
  ExternalLink,
  ShoppingCart,
  Globe,
  FileText,
  Share2,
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
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400">
        <ImageOff className="h-8 w-8" />
        <span className="text-xs font-medium">{locale === "en" ? "No image" : "Fără imagine"}</span>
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

function ChipRow({ items, icon: Icon }: { items: string[]; icon?: any }) {
  return (
    <div className="flex flex-wrap gap-2 max-w-full">
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="inline-flex max-w-full items-center gap-1.5 break-words rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm"
        >
          {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-lime-600" />}
          <span className="truncate">{item}</span>
        </span>
      ))}
    </div>
  );
}

function ReactionButton({ projectId, currentUserId }: { projectId: string; currentUserId: string | null }) {
  const [reactionsCount, setReactionsCount] = useState(0);
  const [hasReacted, setHasReacted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showNotification = (message: string, type: "success" | "error" | "info" = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    let active = true;

    async function fetchReactions() {
      const { count, error } = await supabase
        .from("project_reactions")
        .select("*", { count: "exact", head: true })
        .eq("project_id", projectId);

      if (!active) return;
      if (!error && count !== null) setReactionsCount(count);

      if (currentUserId) {
        const { data } = await supabase
          .from("project_reactions")
          .select("id")
          .eq("project_id", projectId)
          .eq("user_id", currentUserId)
          .maybeSingle();

        if (active && data) setHasReacted(true);
      }
    }

    if (projectId) fetchReactions();
    return () => { active = false; };
  }, [projectId, currentUserId]);

  const handleReaction = async () => {
    if (!currentUserId) {
      showNotification("Conectează-te pentru a aprecia proiectul.", "info");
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
        showNotification("Apreciere retrasă.", "info");
      } else {
        showNotification("Eroare la procesare.", "error");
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
        showNotification("Apreciat cu succes!", "success");
      } else {
        showNotification("Eroare la salvare.", "error");
      }
    }

    setIsLoading(false);
  };

  return (
    <div className="relative">
      <button
        onClick={handleReaction}
        disabled={isLoading}
        className={`group flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-300 shadow-sm ${
          hasReacted
            ? "border-rose-200 bg-rose-50 text-rose-600 shadow-rose-100"
            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
        }`}
      >
        <Heart
          size={15}
          className={`transition-transform duration-300 ${
            hasReacted
              ? "fill-rose-500 stroke-rose-500 scale-110"
              : "group-hover:scale-110 group-active:scale-95 text-slate-400"
          }`}
        />
        <span>{reactionsCount}</span>
      </button>

      {toast && (
        <div
          style={{ animation: "toastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both" }}
          className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-[60] flex whitespace-nowrap items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium shadow-lg border ${
            toast.type === "success"
              ? "bg-slate-900 border-lime-500 text-lime-400"
              : toast.type === "error"
              ? "bg-rose-600 border-rose-500 text-white"
              : "bg-slate-900 border-slate-800 text-white"
          }`}
        >
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
function FullScreenViewer({
  images,
  activeImage,
  setActiveImage,
  onClose,
}: {
  images: string[];
  activeImage: number;
  setActiveImage: (idx: number) => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [zoomScale, setZoomScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Resetare poziție și zoom
  const resetZoom = () => {
    setZoomScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomChange = (newScale: number) => {
    const clampedScale = Math.min(Math.max(newScale, 1), 5);
    setZoomScale(clampedScale);
    if (clampedScale === 1) {
      setPosition({ x: 0, y: 0 });
    }
  };

  // Zoom lin din rotiță fără a mări pagina
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault(); // Oprește zoom-ul nativ al browserului pe pagină
      
      const delta = e.deltaY < 0 ? 0.15 : -0.15;
      setZoomScale((prevScale) => {
        const newScale = Math.min(Math.max(prevScale + delta, 1), 5);
        if (newScale === 1) {
          setPosition({ x: 0, y: 0 });
        }
        return newScale;
      });
    };

    // { passive: false } este esențial pentru ca e.preventDefault() să funcționeze
    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // Logica de Drag / Pan
  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoomScale <= 1) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || zoomScale <= 1) return;
    setPosition({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignoră
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-slate-100/95 backdrop-blur-md touch-none select-none">
      {/* Header controale */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-800 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700">
            {tr("Imaginea", "Image")} {activeImage + 1} {tr("din", "of")} {images.length}
          </span>
          <span className="hidden sm:inline-block h-3.5 w-px bg-slate-300" />
          <span className="hidden sm:inline-block text-[11px] font-medium text-slate-500">
            {tr("Scroll rotiță / Slider pentru Zoom • Trage imaginea pentru mișcare", "Scroll or use the slider to zoom • Drag to pan")}
          </span>
        </div>

        {/* Control Zoom (Slider) */}
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-2xl border border-slate-200 shadow-inner">
          <button
            type="button"
            onClick={() => handleZoomChange(zoomScale - 0.5)}
            className="text-xs font-extrabold text-slate-600 hover:text-slate-900 px-1.5 py-0.5 rounded-md hover:bg-slate-200 transition-colors"
            title={tr("Micșorează", "Zoom out")}
          >
            -
          </button>

          <input
            type="range"
            min="1"
            max="5"
            step="0.05"
            value={zoomScale}
            onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
            className="w-28 sm:w-40 h-1.5 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-slate-800"
          />

          <button
            type="button"
            onClick={() => handleZoomChange(zoomScale + 0.5)}
            className="text-xs font-extrabold text-slate-600 hover:text-slate-900 px-1.5 py-0.5 rounded-md hover:bg-slate-200 transition-colors"
            title={tr("Mărește", "Zoom in")}
          >
            +
          </button>

          <span className="text-[10px] font-mono font-bold text-slate-500 min-w-[36px] text-right">
            {Math.round(zoomScale * 100)}%
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Reset */}
          <button
            type="button"
            onClick={resetZoom}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">{tr("Resetare", "Reset")}</span>
          </button>

          {/* Închide */}
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors shadow-md"
          >
            <X className="h-4 w-4" />
            <span>{tr("Închide", "Close")}</span>
          </button>
        </div>
      </div>

      {/* Zona Vizuală (Catch-Zone pentru Wheel & Pan) */}
      <div 
        ref={containerRef}
        className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center p-2 sm:p-6"
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0px) scale(${zoomScale})`,
            transition: isDragging ? "none" : "transform 0.1s ease-out",
          }}
          className={`flex items-center justify-center max-h-[82vh] max-w-[95vw] will-change-transform ${
            zoomScale > 1
              ? isDragging
                ? "cursor-grabbing"
                : "cursor-grab"
              : "cursor-default"
          }`}
        >
          <img
            src={images[activeImage]}
            alt={`Mărit ${activeImage + 1}`}
            draggable={false}
            className="max-h-[82vh] max-w-[95vw] object-contain rounded-xl shadow-xl pointer-events-none"
          />
        </div>
      </div>

      {/* Miniaturi */}
      {images.length > 1 && (
        <div className="flex justify-center gap-2 px-4 py-3 bg-white/90 backdrop-blur-md border-t border-slate-200 overflow-x-auto z-10 shadow-sm">
          {images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => {
                resetZoom();
                setActiveImage(i);
              }}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === activeImage
                  ? "border-lime-500 scale-105 shadow-sm"
                  : "border-slate-200 opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt={`Thumb ${i}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export default function ProjectPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const params = useParams<{ slug: string }>();

  const [project, setProject] = useState<any>(null);
  const projectTranslations = useContentTranslations("projects", project?.id ? [project.id] : [], locale);
  const projectTranslation = projectTranslations[String(project?.id)] || {};
  const displayTitle = projectTranslation.title || project?.title;
  const displayDescription = projectTranslation.description || project?.description;
  const displayCategory = projectTranslation.category || project?.category;
  const displayDifficulty = projectTranslation.difficulty || project?.difficulty;
  const displayDuration = projectTranslation.duration || project?.duration;
  const displayCustomTables = locale === "en" ? translatedJsonValue(project?.custom_tables, projectTranslation.custom_tables) : project?.custom_tables;
  const [authorProfile, setAuthorProfile] = useState<any>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errored, setErrored] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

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
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [embedModalOpen, setEmbedModalOpen] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("Malware / Virus");
  const [reportDetails, setReportDetails] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [isReporting, setIsReporting] = useState(false);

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
        .select("id, slug, title, description, image_url, user_id, created_at, category, difficulty, duration, code, gallery, materials, electronic_components, tools, languages, libraries, links, diagram_url, custom_tables, attachments, component_links")
        .eq("slug", params.slug)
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

    if (params?.slug) fetchProject();
    return () => { active = false; };
  }, [params.slug]);

  if (errored) {
    notFound();
  }

  const creatorLabel: string | null = project
    ? authorProfile?.username ||
      (typeof project.user_id === "string" ? `Maker #${project.user_id.slice(0, 6)}` : "Creator Reznex")
    : null;

  const avatarUrl: string | null = authorProfile?.avatar_url || null;
  const authorHref: string | null = authorProfile?.username || project?.user_id
    ? `/profile/${authorProfile?.username || project.user_id}`
    : null;

  const createdAt =
    project?.created_at &&
    new Date(project.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const materials: string[] = locale === "en" ? translatedStringArray(project?.materials, projectTranslation.materials) : Array.isArray(project?.materials) ? project.materials : [];
  const electronicComponents: string[] = locale === "en" ? translatedStringArray(project?.electronic_components, projectTranslation.electronic_components) : Array.isArray(project?.electronic_components) ? project.electronic_components : [];
  const tools: string[] = locale === "en" ? translatedStringArray(project?.tools, projectTranslation.tools) : Array.isArray(project?.tools) ? project.tools : [];
  const languages: string[] = locale === "en" ? translatedStringArray(project?.languages, projectTranslation.languages) : Array.isArray(project?.languages) ? project.languages : [];
  const libraries: string[] = locale === "en" ? translatedStringArray(project?.libraries, projectTranslation.libraries) : Array.isArray(project?.libraries) ? project.libraries : [];

  const sourceComponentLinks: { name: string; url: string; price?: string | null }[] =
    Array.isArray(project?.component_links) ? project.component_links : [];
  const translatedComponentNames = locale === "en"
    ? translatedStringArray(sourceComponentLinks.map((item) => item.name), projectTranslation.component_links)
    : [];
  const componentLinks = sourceComponentLinks.map((item, index) => ({
    ...item,
    name: translatedComponentNames[index] || item.name,
  }));

  const projectLinks: { github?: string; youtube?: string; website?: string; docs?: string } =
    project?.links && typeof project.links === "object" ? project.links : {};
  const hasProjectLinks =
    !!projectLinks.github || !!projectLinks.youtube || !!projectLinks.website || !!projectLinks.docs;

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
      // Ignoră erorile
    }
  }

  const handleSendReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsReporting(true);

    try {
      try {
        await fetch("/api/reports", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
          project_id: project.id,
          project_title: project.title,
          reporter_email: reporterEmail,
          reason: reportReason,
          details: reportDetails,
        }) });
      } catch (supabaseErr) {
        console.warn("Supabase insert skipped:", supabaseErr);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Raportor Reznex (${reporterEmail})`,
          email: reporterEmail,
          subject: `Raport Proiect: ${project.title}`,
          message: `
            PROIECT RAPORTAT: ${project.title} (ID: ${project.id})
            MOTIV RAPORT: ${reportReason}
            
            DETALII RAPORT:
            "${reportDetails}"
            
            Trimis de: ${reporterEmail}
          `.trim(),
        }),
      });

      if (!response.ok) throw new Error("Eroare la trimitere.");

      alert("Raportul a fost trimis cu succes!");
      setShowReportModal(false);
      setReportDetails("");
      setReporterEmail("");
    } catch (err: any) {
      alert(`Eroare: ${err.message}`);
    } finally {
      setIsReporting(false);
    }
  };

  const isOwner = currentUserId && project && currentUserId === project.user_id;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans overflow-x-hidden w-full">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0">
        <Link
          href="/projects"
          className="group mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 shrink-0" />
          <span>{tr("Înapoi la toate proiectele", "Back to all projects")}</span>
        </Link>

        {/* State de Loading Skeleton */}
        {isLoading && (
          <div className="flex flex-col gap-6 animate-pulse">
            <div className="h-64 sm:h-96 w-full rounded-2xl bg-slate-200" />
            <div className="h-10 w-2/3 rounded-xl bg-slate-200" />
            <div className="h-6 w-1/3 rounded-lg bg-slate-200" />
          </div>
        )}

        {!isLoading && project && (
          <article className="flex flex-col gap-6 sm:gap-8 min-w-0">
            {/* Header & Galerie Imagine / Hero */}
            <div className="space-y-3 min-w-0">
              <div className="group relative h-60 sm:h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => allImages.length > 0 && setLightboxOpen(true)}
                  className="relative block h-full w-full cursor-zoom-in"
                >
                  <ImageWithFallback
                    src={allImages[activeImage]}
                    alt={displayTitle}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-3.5 w-3.5 text-lime-400" />
                    {tr("Mărește", "Expand")}
                  </div>
                </button>

                {displayDifficulty && (
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md ${
                      DIFFICULTY_STYLES[project.difficulty] ||
                      "border-slate-200 bg-white/90 text-slate-700"
                    }`}
                  >
                    <Gauge className="h-3.5 w-3.5" />
                    {displayDifficulty}
                  </span>
                )}
              </div>

              {allImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 max-w-full">
                  {allImages.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`relative h-16 w-20 sm:h-20 sm:w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        i === activeImage
                          ? "border-lime-500 shadow-sm scale-105"
                          : "border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-300"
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

            {/* Titlu, Categorie & Meta Bar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm min-w-0">
              <div className="flex flex-col gap-5 min-w-0">
                <div className="space-y-2.5 w-full min-w-0">
                  {hasContent(project.category) && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-lime-300 bg-lime-100/70 px-2.5 py-1 text-xs font-bold text-lime-900">
                      <Tag className="h-3 w-3 text-lime-700" />
                      {displayCategory}
                    </span>
                  )}
                  <h1 className="w-full whitespace-normal text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 [overflow-wrap:anywhere]">
                    {displayTitle}
                  </h1>
                </div>

                <div className="flex w-full flex-wrap items-center gap-2.5">
                  <BookmarkButton item={{ id: `project:${project.id}`, title: displayTitle, category: "Proiecte", url: `/projects/${project.slug || params.slug}` }}/>
                  <button
                    type="button"
                    onClick={() => setShareModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-300/80 bg-amber-500/10 hover:bg-amber-500/20 px-3.5 py-2 text-xs font-black text-amber-950 shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Share2 className="h-4 w-4 text-amber-600" />
                    <span>{tr("Distribuie proiectul", "Share project")}</span>
                  </button>

                  <DownloadSpecPDFButton
                    item={{
                      id: project.id,
                      slug: project.slug || (params.slug as string),
                      title: displayTitle,
                      type: "project",
                      description: displayDescription,
                      authorName: creatorLabel || "Maker Reznex",
                      authorUsername: authorProfile?.username,
                      category: project.category,
                      difficulty: project.difficulty,
                      duration: project.duration,
                      materials: materials,
                      tools: tools,
                      imageUrl: allImages[0],
                      imageUrls: allImages.slice(0, 4),
                      createdAt: project.created_at,
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setEmbedModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 px-3.5 py-2 text-xs font-black text-zinc-800 shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    title={tr("Încorporează widgetul pe site-ul tău sau în GitHub README", "Embed this widget on your site or in a GitHub README")}
                  >
                    <Code2 className="h-4 w-4 text-amber-600" />
                    <span>Widget Embed</span>
                  </button>

                  <ReactionButton projectId={project.id} currentUserId={currentUserId} />

                  {isOwner && (
                    <Link
                      href={`/projects/${params.slug}/edit`}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Pencil className="h-3.5 w-3.5 text-lime-600" />
                      {tr("Editează", "Edit")}
                    </Link>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-6 border-t border-slate-100 pt-5 text-xs text-slate-500 min-w-0">
                {creatorLabel && (
                  <div className="flex flex-wrap items-center gap-3 min-w-0">
                    {authorHref ? (
                      <>
                        <Link
                          href={authorHref}
                          className="group flex items-center gap-2 min-w-0 hover:opacity-90 transition-opacity"
                          title={tr(`Vezi profilul creatorului ${creatorLabel}`, `View ${creatorLabel}’s profile`)}
                        >
                          {avatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={avatarUrl} alt={creatorLabel} className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover border border-slate-200 group-hover:border-amber-400 transition-colors" />
                          ) : (
                            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-slate-100 border border-slate-200 group-hover:border-amber-400 transition-colors">
                              <User className="h-3.5 w-3.5 text-slate-500" />
                            </div>
                          )}
                          <span className="font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors truncate">{creatorLabel}</span>
                        </Link>
                        <Link href={authorHref} className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/80 bg-amber-50 px-2.5 py-1 text-xs font-black text-amber-900 shadow-xs hover:bg-amber-100 hover:border-amber-400 transition-all">
                          <User className="w-3.5 h-3.5 text-amber-600" />
                          <span>{tr("Vezi Profil", "View profile")}</span>
                          <ExternalLink className="w-3 h-3 text-amber-600 opacity-80" />
                        </Link>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-2 font-extrabold text-slate-700">
                        <User className="h-4 w-4 text-slate-400" />
                        {creatorLabel}
                      </span>
                    )}
                  </div>
                )}
                {createdAt && (
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-slate-400" />
                    {createdAt}
                  </span>
                )}
                {hasContent(displayDuration) && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {displayDuration}
                  </span>
                )}
              </div>

              {/* Link-uri Proiect: GitHub / YouTube / Website / Docs */}
              {hasProjectLinks && (
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
                  {projectLinks.github && (
                    <a
                      href={projectLinks.github}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 transition-all hover:bg-slate-900 hover:text-white hover:border-slate-900"
                    >
                     
                      Repository GitHub
                    </a>
                  )}
                  {projectLinks.youtube && (
                    <a
                      href={projectLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 transition-all hover:bg-rose-600 hover:text-white hover:border-rose-600"
                    >
                      
                      Demo YouTube
                    </a>
                  )}
                  {projectLinks.website && (
                    <a
                      href={projectLinks.website}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 transition-all hover:bg-lime-500 hover:text-slate-950 hover:border-lime-500"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Website
                    </a>
                  )}
                  {projectLinks.docs && (
                    <a
                      href={projectLinks.docs}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 transition-all hover:bg-slate-700 hover:text-white hover:border-slate-700"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {tr("Documentație", "Documentation")}
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Descriere */}
            {hasContent(displayDescription) && (
              <section className="space-y-2.5 min-w-0">
                <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  {tr("Despre Proiect", "About this project")}
                </h2>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 leading-relaxed text-slate-700 shadow-sm min-w-0">
                  <p className="whitespace-pre-line text-xs sm:text-sm break-words">
                    {displayDescription}
                  </p>
                </div>
              </section>
            )}

            {/* Materiale & Unelte */}
            {(materials.length > 0 || tools.length > 0) && (
              <section className="grid gap-4 md:grid-cols-2 min-w-0">
                {materials.length > 0 && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm min-w-0">
                    <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                      <Wrench className="h-4 w-4 text-lime-600" />
                      {tr("Materiale & Ustensile", "Materials & Supplies")}
                    </h2>
                    <ChipRow items={materials} />
                  </div>
                )}
                {tools.length > 0 && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm min-w-0">
                    <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                      <Wrench className="h-4 w-4 text-lime-600" />
                      {tr("Unelte Necesare", "Tools Needed")}
                    </h2>
                    <ChipRow items={tools} />
                  </div>
                )}
              </section>
            )}

            {/* Hardware & Software Stacks */}
            {(electronicComponents.length > 0 || languages.length > 0 || libraries.length > 0) && (
              <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm min-w-0">
                <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  {tr("Specificații Tehnice", "Technical Specs")}
                </h2>
                <div className="space-y-4 min-w-0">
                  {electronicComponents.length > 0 && (
                    <div className="min-w-0">
                      <span className="mb-2 block text-xs font-medium text-slate-500">{tr("Componente Electronice:", "Electronic Components:")}</span>
                      <ChipRow items={electronicComponents} icon={Cpu} />
                    </div>
                  )}
                  {languages.length > 0 && (
                    <div className="min-w-0">
                      <span className="mb-2 block text-xs font-medium text-slate-500">{tr("Limbaje de Programare:", "Programming Languages:")}</span>
                      <ChipRow items={languages} icon={Languages} />
                    </div>
                  )}
                  {libraries.length > 0 && (
                    <div className="min-w-0">
                      <span className="mb-2 block text-xs font-medium text-slate-500">{tr("Biblioteci & SDK-uri:", "Libraries & SDKs:")}</span>
                      <ChipRow items={libraries} icon={Library} />
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Unde poți cumpăra componentele */}
            {componentLinks.length > 0 && (
              <section className="space-y-3 min-w-0">
                <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                  <ShoppingCart className="h-4 w-4 text-lime-600" />
                  {tr("Unde poți cumpăra componentele", "Where to buy the components")}
                </h2>
                <div className="grid gap-2.5 sm:grid-cols-2 min-w-0">
                  {componentLinks.map((item, i) => (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm transition-all hover:border-lime-400 hover:shadow-md min-w-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-50 text-lime-700 border border-lime-200/50">
                          <Cpu className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {item.name}
                          </p>
                          {item.price && (
                            <p className="text-[11px] font-bold text-lime-700">
                              {item.price}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-900 px-3 py-1.5 text-[10px] font-black text-white transition-colors group-hover:bg-lime-500 group-hover:text-slate-950">
                        <ExternalLink className="h-3 w-3" />
                        {tr("Cumpără", "Buy")}
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Cod Sursă */}
            {hasContent(project.code) && (
              <section className="space-y-2.5 min-w-0">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                    <Code2 className="h-4 w-4 text-lime-600" />
                    {tr("Cod Sursă", "Source Code")}
                  </h2>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 shadow-md min-w-0">
                  <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-lime-500" />
                      <span className="ml-1 font-mono text-[11px] text-slate-400">main.cpp</span>
                    </div>
                    <button
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-200 transition-all hover:bg-slate-700"
                    >
                      {showCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-lime-400" />
                          <span className="text-lime-400">{tr("Copiat!", "Copied!")}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-400" />
                          {tr("Copiază", "Copy")}
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-[500px] overflow-auto p-4 sm:p-5 font-mono text-xs text-slate-200 leading-relaxed break-words whitespace-pre-wrap">
                    <code>{project.code}</code>
                  </pre>
                </div>
              </section>
            )}

            {/* Schemă de conectare */}
            {hasContent(project.diagram_url) && (
              <section className="space-y-2.5 min-w-0">
                <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                  <Network className="h-4 w-4 text-lime-600" />
                  {tr("Schemă de Conectare & Diagrame", "Wiring Diagram")}
                </h2>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 sm:p-6 flex justify-center shadow-sm min-w-0">
                  <img
                    src={project.diagram_url}
                    alt={tr("Schemă conectare electronică", "Electronic wiring diagram")}
                    className="max-h-[520px] max-w-full rounded-xl object-contain"
                  />
                </div>
              </section>
            )}

            {/* Tabele Customizate */}
            {hasContent(displayCustomTables) && (
              <section className="space-y-4 min-w-0">
                <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                  <TableProperties className="h-4 w-4 text-lime-600" />
                  {tr("Tabele Specificații și Conexiuni", "Specs & Connections Tables")}
                </h2>

                {(Array.isArray(displayCustomTables)
                  ? displayCustomTables
                  : [displayCustomTables]
                ).map((table: any, tIdx: number) => {
                  const headers: string[] = Array.isArray(table?.headers)
                    ? table.headers
                    : Array.isArray(table?.columns)
                    ? table.columns
                    : [];

                  const rows: any[] = Array.isArray(table?.rows) ? table.rows : [];

                  if (headers.length === 0) return null;

                  return (
                    <div key={tIdx} className="space-y-2 min-w-0">
                      {table.title && (
                        <h3 className="text-xs font-semibold text-slate-500 px-1">
                          {table.title}
                        </h3>
                      )}
                      <div className="overflow-x-auto max-w-full rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase tracking-wider">
                            <tr>
                              {headers.slice(0, 50).map((header: string, hIdx: number) => (
                                <th key={hIdx} className="px-3.5 py-3 font-bold whitespace-nowrap">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {rows.map((row: any, rIdx: number) => {
                              const isArrayRow = Array.isArray(row);

                              return (
                                <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                                  {headers.slice(0, 50).map((header: string, cIdx: number) => {
                                    const cellValue = isArrayRow ? row[cIdx] : row[header];

                                    return (
                                      <td key={cIdx} className="px-3.5 py-2.5 text-slate-700 min-w-[100px] max-w-xs break-words leading-relaxed">
                                        {cellValue !== undefined && cellValue !== null && cellValue !== "" ? (
                                          cellValue
                                        ) : (
                                          <span className="text-slate-400 font-mono">—</span>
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

            {/* Fișiere Descărcabile (FIXED OVERFLOW PE MOBILE) */}
            {attachments.length > 0 && (
              <section className="space-y-3 w-full min-w-0">
                <h2 className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
                  <FileArchive className="h-4 w-4 text-lime-600 shrink-0" />
                  {tr("Resurse Descărcabile", "Downloadable Resources")}
                </h2>
                <div className="grid gap-3 w-full min-w-0">
                  {attachments.map((file: any, index: number) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm w-full min-w-0 overflow-hidden"
                    >
                      <div className="flex items-center gap-3 min-w-0 w-full overflow-hidden">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-50 text-lime-700 border border-lime-200/50">
                          <FileArchive className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1 overflow-hidden">
                          <p className="truncate text-xs font-semibold text-slate-800 break-all" title={file.name}>
                            {file.name}
                          </p>
                          <span className="font-mono text-[10px] text-slate-400 block">{file.size || tr("Arhivă", "Archive")}</span>
                        </div>
                      </div>
                      <a
                        href={file.url}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition-all hover:bg-lime-500 hover:text-slate-950 hover:border-lime-500 shrink-0 shadow-sm"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{tr("Descarcă", "Download")}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>
        )}

        {/* Secțiune Comentarii */}
        {!isLoading && project && (
          <ProjectCommentsSection projectId={project.id} currentUserId={currentUserId} />
        )}

        {/* Raportează Proiect */}
        {!isLoading && project && (
          <div className="mt-10 flex justify-center border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={() => setShowReportModal(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 transition-colors"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              {tr("Raportează o problemă cu acest proiect", "Report an issue with this project")}
            </button>
          </div>
        )}

        {/* Modal Raportare */}
        {showReportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
              onClick={() => setShowReportModal(false)}
            />
            <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl z-10">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <h3 className="text-xs sm:text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  {tr("Raportează Proiectul", "Report Project")}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSendReport} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">{tr("Email-ul tău", "Your email")}</label>
                  <input
                    type="email"
                    required
                    value={reporterEmail}
                    onChange={(e) => setReporterEmail(e.target.value)}
                    placeholder="nume@exemplu.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-lime-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Motiv</label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-lime-500 focus:bg-white"
                  >
                    <option value="Malware / Virus">{tr("Malware / Virus / Fișier suspect", "Malware / Virus / Suspicious file")}</option>
                    <option value="Spam / Conținut fals">{tr("Spam / Conținut fals", "Spam / Misleading content")}</option>
                    <option value="Drepturi de autor / Furt">{tr("Drepturi de autor / Furt de proiect", "Copyright infringement / Stolen project")}</option>
                    <option value="Limbaj inadecvat">{tr("Limbaj neadecvat", "Inappropriate language")}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">{tr("Detalii", "Details")}</label>
                  <textarea
                    required
                    rows={3}
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder={tr("Descrie motivul...", "Describe the reason...")}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 outline-none resize-none focus:border-lime-500 focus:bg-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    {tr("Anulează", "Cancel")}
                  </button>
                  <button
                    type="submit"
                    disabled={isReporting}
                    className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                  >
                    {isReporting ? "Se trimite..." : "Trimite Raport"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

     {lightboxOpen && allImages.length > 0 && (
        <FullScreenViewer
          images={allImages}
          activeImage={activeImage}
          setActiveImage={setActiveImage}
          onClose={() => setLightboxOpen(false)}
        />
      )}

      {project && (
        <>
          <ShareProjectModal
            isOpen={shareModalOpen}
            onClose={() => setShareModalOpen(false)}
            project={{
              id: project.id,
              slug: params.slug as string,
              title: project.title,
              description: project.description,
              image_url: allImages[0] || null,
              difficulty: project.difficulty,
              category: project.category,
              author_name: authorProfile?.full_name || creatorLabel,
              author_username: authorProfile?.username,
              author_callsign: authorProfile?.callsign,
              author_avatar: authorProfile?.avatar_url,
            }}
          />

          <EmbedWidgetModal
            type="project"
            slug={params.slug as string}
            title={displayTitle}
            isOpen={embedModalOpen}
            onClose={() => setEmbedModalOpen(false)}
          />
        </>
      )}

      <Footer />
    </div>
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
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [comments, setComments] = useState<Comment[]>([]);
  const commentTranslations = useContentTranslations("projects", comments.map((comment) => `comment:${comment.id}`), locale);
  const [newCommentText, setNewCommentText] = useState("");
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(`reznex:comment:${projectId}`) || "null");
      if (typeof saved?.text === "string" && Date.now() - saved.createdAt < 30 * 60 * 1000) {
        // Restore the browser's external draft after hydration.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setNewCommentText(saved.text);
      }
    } catch { /* Optional draft storage. */ }
  }, [projectId]);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchComments = async () => {
    const { data: commentsData, error: commentsError } = await supabase
      .from("project_comments")
      .select(`id, project_id, user_id, content, created_at`)
      .eq("project_id", projectId)
      .order("created_at", { ascending: true });

    if (commentsError || !commentsData) return;

    const commentsWithVotes = await Promise.all(
      commentsData.map(async (comment: any) => {
        const { data: profileData } = await supabase
          .from("public_profiles")
          .select("username, avatar_url")
          .eq("id", comment.user_id)
          .maybeSingle();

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

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserId) {
      try {
        sessionStorage.setItem(`reznex:comment:${projectId}`, JSON.stringify({ text: newCommentText, createdAt: Date.now() }));
      } catch {
        showToast("Browserul nu poate păstra comentariul. Copiază textul înainte de autentificare.", "error");
        return;
      }
      window.location.assign(authHref(currentDestination().split("#")[0] + "#comments", "comment"));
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
      try { sessionStorage.removeItem(`reznex:comment:${projectId}`); } catch { /* Optional draft storage. */ }
      showToast("Comentariu adăugat!");
      fetchComments();
    } else {
      showToast("Eroare la adăugare.", "error");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm("Ștergi acest comentariu?")) return;

    const { error } = await supabase
      .from("project_comments")
      .delete()
      .eq("id", commentId);

    if (!error) {
      showToast("Comentariu șters.");
      fetchComments();
    } else {
      showToast("Eroare la ștergere.", "error");
    }
  };

  const startEdit = (comment: Comment) => {
    setEditingCommentId(comment.id);
    setEditingText(comment.content);
  };

  const handleSaveEdit = async (commentId: string) => {
    if (!editingText.trim()) return;

    const { error } = await supabase
      .from("project_comments")
      .update({ content: editingText.trim(), updated_at: new Date().toISOString() })
      .eq("id", commentId);

    if (!error) {
      setEditingCommentId(null);
      showToast("Comentariu actualizat!");
      fetchComments();
    } else {
      showToast("Eroare la editare.", "error");
    }
  };

  const handleVote = async (commentId: string, type: "up" | "down") => {
    if (!currentUserId) {
      showToast("Conectează-te pentru a vota.", "error");
      return;
    }

    const targetComment = comments.find((c) => c.id === commentId);
    if (!targetComment) return;

    const currentVote = targetComment.user_vote;

    if (currentVote === type) {
      await supabase
        .from("comment_votes")
        .delete()
        .eq("comment_id", commentId)
        .eq("user_id", currentUserId);
    } else {
      await supabase.from("comment_votes").upsert({
        comment_id: commentId,
        user_id: currentUserId,
        vote_type: type,
      }, { onConflict: "user_id,comment_id" });
    }

    fetchComments();
  };

  return (
    <section id="comments" className="mt-10 scroll-mt-28 border-t border-slate-200 pt-6 space-y-5 min-w-0">
      <h2 className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
        <MessageSquare className="h-4 w-4 text-lime-600" />
        {tr("Comunitate", "Community")} ({comments.length})
      </h2>

      <form onSubmit={handleAddComment} className="space-y-2.5 min-w-0">
        <textarea
          rows={3}
          value={newCommentText}
          onChange={(e) => {
            setNewCommentText(e.target.value);
            try { sessionStorage.setItem(`reznex:comment:${projectId}`, JSON.stringify({ text: e.target.value, createdAt: Date.now() })); } catch { /* Optional draft storage. */ }
          }}
          aria-label={tr("Comentariul tău", "Your comment")}
          placeholder={tr("Scrie o întrebare sau spune-ne ce ai construit…", "Ask a question or tell us what you built…")}
          className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm text-slate-900 outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 disabled:bg-slate-50 resize-none placeholder:text-slate-400 shadow-sm"
        />
        {(
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !newCommentText.trim()}
              className="rounded-xl bg-[#c8f044] px-4 py-3 text-xs font-black text-zinc-950 hover:bg-[#b5db30] disabled:opacity-50 transition-colors shadow-sm"
            >
              {isSubmitting ? tr("Se trimite...", "Sending...") : currentUserId ? tr("Adaugă comentariu", "Post comment") : tr("Intră gratuit și continuă discuția", "Join free to continue the conversation")}
            </button>
          </div>
        )}
      </form>

      <div className="space-y-3 min-w-0">
        {comments.length === 0 ? (
          <p className="text-center text-xs text-slate-500 py-4">{tr("Niciun comentariu adăugat încă.", "No comments yet.")}</p>
        ) : (
          comments.map((comment) => {
            const isCommentOwner = currentUserId === comment.user_id;

            return (
              <div
                key={comment.id}
                className="flex gap-3 p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-white shadow-sm min-w-0"
              >
                <Link
                  href={`/profile/${comment.profiles?.username || comment.user_id}`}
                  className="h-8 w-8 shrink-0 rounded-full bg-slate-100 border border-slate-200 overflow-hidden hover:border-amber-400 transition-colors"
                  title={`${tr("Vezi profilul lui", "View")} ${comment.profiles?.username || 'Maker'}`}
                >
                  {comment.profiles?.avatar_url ? (
                    <img
                      src={comment.profiles.avatar_url}
                      alt={comment.profiles.username}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-slate-400">
                      <User size={14} />
                    </div>
                  )}
                </Link>

                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0 flex-wrap">
                      <Link
                        href={`/profile/${comment.profiles?.username || comment.user_id}`}
                        className="text-xs font-bold text-slate-900 hover:text-amber-600 transition-colors truncate"
                      >
                        {comment.profiles?.username || "Maker"}
                      </Link>
                      <Link
                        href={`/profile/${comment.profiles?.username || comment.user_id}`}
                        className="text-[10px] font-extrabold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-md transition-colors"
                      >
                        {tr("Vezi Profil", "View Profile")}
                      </Link>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {new Date(comment.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>

                    {isCommentOwner && editingCommentId !== comment.id && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => startEdit(comment)}
                          className="text-[10px] font-medium text-slate-500 hover:text-slate-900"
                        >
                          {tr("Editează", "Edit")}
                        </button>
                        <span className="text-slate-300 text-[10px]">•</span>
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="text-[10px] font-medium text-slate-500 hover:text-rose-600"
                        >
                          {tr("Șterge", "Delete")}
                        </button>
                      </div>
                    )}
                  </div>

                  {editingCommentId === comment.id ? (
                    <div className="space-y-2 pt-1">
                      <textarea
                        rows={2}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 outline-none focus:border-lime-500"
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditingCommentId(null)}
                          className="px-2.5 py-1 text-xs text-slate-500 hover:text-slate-800"
                        >
                          {tr("Anulează", "Cancel")}
                        </button>
                        <button
                          onClick={() => handleSaveEdit(comment.id)}
                          className="px-3 py-1 text-xs font-bold bg-lime-500 text-slate-950 rounded-lg hover:bg-lime-400"
                        >
                          {tr("Salvează", "Save")}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line break-words">
                        {locale === "en" ? commentTranslations[`comment:${comment.id}`]?.comment_content || comment.content : comment.content}
                    </p>
                  )}

                  {editingCommentId !== comment.id && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleVote(comment.id, "up")}
                        className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-lg border transition-all ${
                          comment.user_vote === "up"
                            ? "bg-lime-50 border-lime-300 text-lime-900 font-bold"
                            : "border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                        }`}
                      >
                        ▲ <span>{comment.likes_count || 0}</span>
                      </button>

                      <button
                        onClick={() => handleVote(comment.id, "down")}
                        className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-lg border transition-all ${
                          comment.user_vote === "down"
                            ? "bg-rose-50 border-rose-200 text-rose-700 font-bold"
                            : "border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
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

      {toast && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs text-white shadow-xl">
          <span>{toast.message}</span>
        </div>
      )}
    </section>
  );
}
