"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { Inter } from "next/font/google";
import { SiGithub, SiYoutube } from "react-icons/si";
import projectLinkStyles from "@/components/projects/project-link-buttons.module.css";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  Globe,
  Heart,
  ImageOff,
  Maximize2,
  MessageSquare,
  Minus,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Share2,
  User,
  X,
} from "lucide-react";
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
import BuildProjectButton from "@/components/projects/BuildProjectButton";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─── Tokens (same system as the rest of the site) ─────────────────────── */

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const FIELD =
  "w-full rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-4 text-base font-medium text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20";

const BTN_WHITE =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white dark:bg-[#18181b] px-4 text-[14px] font-semibold text-zinc-900 dark:text-white ring-1 ring-inset ring-zinc-200 dark:ring-white/[0.1] " +
  "transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-zinc-50 dark:[@media(hover:hover)]:hover:bg-[#222227] " +
  FOCUS;

const BTN_DARK =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-5 text-[15px] font-semibold text-white dark:text-zinc-950 " +
  "transition-[transform,background-color,opacity] duration-150 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-zinc-800 dark:[@media(hover:hover)]:hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 " +
  FOCUS;

const BTN_PRIMARY =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-[15px] font-semibold text-zinc-950 " +
  "transition-[transform,background-color,opacity] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] disabled:cursor-not-allowed disabled:opacity-60 " +
  FOCUS;

const ICON_BTN =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-150 active:scale-[0.92] active:duration-75 " +
  FOCUS;

/* Difficulty can arrive in Romanian or already translated, so map both. */
const DIFFICULTY_DOT: Record<string, string> = {
  Începător: "bg-emerald-500",
  Beginner: "bg-emerald-500",
  Intermediar: "bg-amber-500",
  Intermediate: "bg-amber-500",
  Avansat: "bg-rose-500",
  Advanced: "bg-rose-500",
};

/* ─── Helpers ──────────────────────────────────────────────────────────── */

function hasContent(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value as object).length > 0;
  return true;
}

/** Links come from user content: only http(s) is ever rendered as an href. */
function safeHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ImageWithFallback({
  src,
  alt,
  className,
  compact,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  compact?: boolean;
}) {
  const { locale } = useLocale();
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-200 text-zinc-400 dark:bg-zinc-800">
        <ImageOff size={compact ? 18 : 30} strokeWidth={1.5} aria-hidden="true" />
        {!compact && <span className="text-[13px] font-medium">{locale === "en" ? "No image" : "Fără imagine"}</span>}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} onError={() => setBroken(true)} draggable={false} />
  );
}

function Avatar({ src, label, size = 36 }: { src?: string | null; label: string; size?: number }) {
  const [broken, setBroken] = useState(false);
  const style = { width: size, height: size };
  if (src && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" onError={() => setBroken(true)} style={style} className="shrink-0 rounded-full object-cover" />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={style}
      className="flex shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
    >
      <User size={Math.round(size * 0.5)} strokeWidth={1.75} />
    </span>
  );
}

function ContentSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="min-w-0 scroll-mt-28 border-t border-zinc-200 dark:border-white/[0.08] pt-10 first:border-t-0 first:pt-0">
      <h2 id={`${id}-title`} className="text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 dark:text-white">
        {title}
      </h2>
      <div className="mt-6 min-w-0">{children}</div>
    </section>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <li
          key={`${item}-${i}`}
          className="max-w-full break-words rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-3.5 py-1.5 text-[14px] font-medium text-zinc-800 dark:text-zinc-200 [overflow-wrap:anywhere]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ─── Reaction (same table, same logic) ────────────────────────────────── */

function ReactionButton({ projectId, currentUserId }: { projectId: string; currentUserId: string | null }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [reactionsCount, setReactionsCount] = useState(0);
  const [hasReacted, setHasReacted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNotification = (message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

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
    return () => {
      active = false;
    };
  }, [projectId, currentUserId]);

  const handleReaction = async () => {
    if (!currentUserId) {
      showNotification(tr("Conectează-te pentru a aprecia proiectul.", "Sign in to like this project."));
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
      } else {
        showNotification(tr("Eroare la procesare.", "Something went wrong."));
      }
    } else {
      const { error } = await supabase.from("project_reactions").insert({
        project_id: projectId,
        user_id: currentUserId,
        reaction_type: "heart",
      });

      if (!error) {
        setHasReacted(true);
        setReactionsCount((prev) => prev + 1);
      } else {
        showNotification(tr("Eroare la salvare.", "Couldn't save your like."));
      }
    }

    setIsLoading(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleReaction}
        disabled={isLoading}
        aria-pressed={hasReacted}
        aria-label={hasReacted ? tr("Retrage aprecierea", "Remove your like") : tr("Apreciază proiectul", "Like this project")}
        className={[
          "inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset",
          "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.94] active:duration-75",
          hasReacted ? "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 ring-rose-200 dark:ring-rose-800/40" : "bg-white dark:bg-[#18181b] text-zinc-900 dark:text-white ring-zinc-200 dark:ring-white/[0.1] [@media(hover:hover)]:hover:bg-zinc-50 dark:[@media(hover:hover)]:hover:bg-[#222227]",
          FOCUS,
        ].join(" ")}
      >
        <Heart
          size={18}
          strokeWidth={2}
          className={`transition-transform duration-200 ${hasReacted ? "scale-110 fill-rose-500 stroke-rose-500" : ""}`}
          aria-hidden="true"
        />
        <span aria-live="polite">{reactionsCount}</span>
      </button>

      {toast && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-full left-0 z-30 mb-3 whitespace-nowrap rounded-full bg-zinc-950/90 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-md"
        >
          {toast}
        </motion.div>
      )}
    </div>
  );
}

/* ─── Full-screen image viewer (zoom, pan, pinch, swipe, keyboard) ─────── */

function FullScreenViewer({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: string[];
  index: number;
  onIndexChange: (idx: number) => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);

  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragStart = useRef({ x: 0, y: 0 });
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const swipeStart = useRef<number | null>(null);

  const clamp = (v: number) => Math.min(Math.max(v, 1), 5);

  const reset = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const setZoom = useCallback((value: number) => {
    const next = Math.min(Math.max(value, 1), 5);
    setScale(next);
    if (next === 1) setPos({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (dir: number) => {
      if (images.length < 2) return;
      reset();
      onIndexChange((index + dir + images.length) % images.length);
    },
    [images.length, index, onIndexChange, reset]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  /* Wheel zoom without zooming the whole page */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.15 : -0.15;
      setScale((prev) => {
        const next = Math.min(Math.max(prev + delta, 1), 5);
        if (next === 1) setPos({ x: 0, y: 0 });
        return next;
      });
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const distance = () => {
    const [a, b] = Array.from(pointers.current.values());
    return Math.hypot(a.x - b.x, a.y - b.y) || 1;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointers.current.size === 2) {
      pinch.current = { dist: distance(), scale };
      setDragging(false);
      swipeStart.current = null;
    } else {
      swipeStart.current = e.clientX;
      if (scale > 1) {
        setDragging(true);
        dragStart.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
      }
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && pointers.current.size === 2) {
      setZoom((pinch.current.scale * distance()) / pinch.current.dist);
    } else if (dragging && scale > 1) {
      setPos({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y });
    }
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const wasPinch = Boolean(pinch.current);
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) setDragging(false);
    if (!wasPinch && swipeStart.current !== null && scale <= 1 && e.type === "pointerup") {
      const dx = e.clientX - swipeStart.current;
      if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    }
    swipeStart.current = null;
  };

  const glass =
    "bg-black/45 backdrop-blur-xl [@media(prefers-reduced-transparency:reduce)]:bg-zinc-950";
  const lightBtn =
    "text-white/90 [@media(hover:hover)]:hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tr("Vizualizare imagine", "Image viewer")}
      className="fixed inset-0 z-[100] flex select-none flex-col bg-zinc-950/95"
    >
      {/* Top bar */}
      <div className={`z-10 flex items-center justify-between gap-3 px-3 py-2.5 sm:px-5 ${glass}`}>
        <span className="min-w-[3.5rem] pl-2 text-[14px] font-semibold tabular-nums text-white">
          {index + 1} / {images.length}
        </span>

        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setZoom(scale - 0.5)} aria-label={tr("Micșorează", "Zoom out")} className={`${ICON_BTN} ${lightBtn}`}>
            <Minus size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
          <input
            type="range"
            min="1"
            max="5"
            step="0.05"
            value={scale}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            aria-label={tr("Nivel de zoom", "Zoom level")}
            className="hidden h-1.5 w-40 cursor-pointer appearance-none rounded-full bg-white/25 accent-white sm:block dark:bg-zinc-900/25"
          />
          <button type="button" onClick={() => setZoom(scale + 0.5)} aria-label={tr("Mărește", "Zoom in")} className={`${ICON_BTN} ${lightBtn}`}>
            <Plus size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
          <span className="hidden w-12 text-right text-[13px] font-medium tabular-nums text-white/70 sm:block">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={reset}
            disabled={scale === 1}
            aria-label={tr("Resetează zoomul", "Reset zoom")}
            className={`${ICON_BTN} ${lightBtn} disabled:opacity-30`}
          >
            <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <button ref={closeRef} type="button" onClick={onClose} aria-label={tr("Închide", "Close")} className={`${ICON_BTN} ${lightBtn} h-10 w-10 bg-white/15 dark:bg-zinc-900/15 `}>
          <X size={20} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDoubleClick={() => setZoom(scale > 1 ? 1 : 2.5)}
        className={`relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-3 sm:p-8 ${
          scale > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[index]}
          alt={`${tr("Imaginea", "Image")} ${index + 1}`}
          draggable={false}
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
            transition: dragging || pinch.current ? "none" : "transform 120ms ease-out",
          }}
          className="pointer-events-none max-h-full max-w-full rounded-xl object-contain will-change-transform"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={tr("Imaginea anterioară", "Previous image")}
              className={`absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full md:flex ${glass} ${lightBtn}`}
            >
              <ChevronLeft size={24} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={tr("Imaginea următoare", "Next image")}
              className={`absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full md:flex ${glass} ${lightBtn}`}
            >
              <ChevronRight size={24} strokeWidth={2} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className={`z-10 flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center ${glass}`}>
          {images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => {
                reset();
                onIndexChange(i);
              }}
              aria-label={`${tr("Imaginea", "Image")} ${i + 1}`}
              aria-current={i === index}
              className={`h-12 w-12 shrink-0 overflow-hidden rounded-xl transition-opacity ${
                i === index ? "opacity-100 ring-2 ring-white ring-offset-2 ring-offset-black" : "opacity-50 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="h-full w-full object-cover" draggable={false} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Report dialog (same endpoints, no alert()) ───────────────────────── */

function ReportModal({ project, onClose }: { project: any; onClose: () => void }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [reason, setReason] = useState("Malware / Virus");
  const [details, setDetails] = useState("");
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setError(null);

    try {
      try {
        await fetch("/api/reports", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project_id: project.id,
            project_title: project.title,
            reporter_email: email,
            reason,
            details,
          }),
        });
      } catch (loggingError) {
        console.warn("Report logging skipped:", loggingError);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Raportor Reznex (${email})`,
          email,
          subject: `Raport Proiect: ${project.title}`,
          message: [
            `PROIECT RAPORTAT: ${project.title} (ID: ${project.id})`,
            `MOTIV RAPORT: ${reason}`,
            "",
            "DETALII RAPORT:",
            `"${details}"`,
            "",
            `Trimis de: ${email}`,
          ].join("\n"),
        }),
      });

      if (!response.ok) throw new Error(tr("Eroare la trimitere.", "Couldn't send the report."));
      setSent(true);
    } catch (err: any) {
      setError(err?.message || tr("Eroare la trimitere.", "Couldn't send the report."));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-title"
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:rounded-[28px] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="report-title" className="text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.02em] text-zinc-950 dark:text-white">
            {tr("Raportează proiectul", "Report project")}
          </h2>
          <button type="button" onClick={onClose} aria-label={tr("Închide", "Close")} className={`${ICON_BTN} -mr-2 -mt-1 text-zinc-500 dark:text-zinc-400 [@media(hover:hover)]:hover:bg-zinc-100 dark:[@media(hover:hover)]:hover:bg-white/10`}>
            <X size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        {sent ? (
          <div className="py-10 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300 ">
              <Check size={24} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <p className="mt-5 text-[17px] font-semibold text-zinc-950 dark:text-white">
              {tr("Raportul a fost trimis.", "Your report was sent.")}
            </p>
            <p className="mt-2 text-[15px] text-zinc-600 dark:text-zinc-400">{tr("Mulțumim că ne ajuți să păstrăm comunitatea sigură.", "Thanks for helping keep the community safe.")}</p>
            <button type="button" onClick={onClose} className={`${BTN_DARK} mt-8`}>
              {tr("Gata", "Done")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="mt-6 space-y-5">
            <div>
              <label htmlFor="report-email" className="mb-2 block text-[14px] font-semibold text-zinc-950 dark:text-zinc-200">
                {tr("Email-ul tău", "Your email")}
              </label>
              <input
                id="report-email"
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nume@exemplu.com"
                className={`${FIELD} h-12`}
              />
            </div>

            <div>
              <label htmlFor="report-reason" className="mb-2 block text-[14px] font-semibold text-zinc-950 dark:text-zinc-200">
                {tr("Motiv", "Reason")}
              </label>
              <select id="report-reason" value={reason} onChange={(e) => setReason(e.target.value)} className={`${FIELD} h-12`}>
                <option value="Malware / Virus">{tr("Malware / Virus / Fișier suspect", "Malware / Virus / Suspicious file")}</option>
                <option value="Spam / Conținut fals">{tr("Spam / Conținut fals", "Spam / Misleading content")}</option>
                <option value="Drepturi de autor / Furt">{tr("Drepturi de autor / Furt de proiect", "Copyright infringement / Stolen project")}</option>
                <option value="Limbaj inadecvat">{tr("Limbaj neadecvat", "Inappropriate language")}</option>
              </select>
            </div>

            <div>
              <label htmlFor="report-details" className="mb-2 block text-[14px] font-semibold text-zinc-950 dark:text-zinc-200">
                {tr("Detalii", "Details")}
              </label>
              <textarea
                id="report-details"
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={tr("Descrie motivul...", "Describe the reason...")}
                className={`${FIELD} resize-none py-3 leading-[1.5]`}
              />
            </div>

            {error && (
              <p role="alert" className="text-[14px] font-semibold text-red-600 dark:text-red-300 ">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className={`inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold text-zinc-700 transition-colors [@media(hover:hover)]:hover:bg-zinc-100  dark:text-zinc-200 ${FOCUS}`}
              >
                {tr("Anulează", "Cancel")}
              </button>
              <button type="submit" disabled={isSending} className={BTN_DARK}>
                {isSending ? tr("Se trimite...", "Sending...") : tr("Trimite raportul", "Send report")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function ProjectPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const params = useParams<{ slug: string }>();

  const [project, setProject] = useState<any>(null);
  const projectTranslations = useContentTranslations("projects", project?.id ? [project.id] : [], locale);
  const projectTranslation = projectTranslations[String(project?.id)] || {};
  const displayTitle = projectTranslation.title || project?.title;
  const displayDescription = projectTranslation.description || project?.description;
  const displayCategory = projectTranslation.category || project?.category;
  const displayDifficulty = projectTranslation.difficulty || project?.difficulty;
  const displayDuration = projectTranslation.duration || project?.duration;
  const displayCustomTables =
    locale === "en" ? translatedJsonValue(project?.custom_tables, projectTranslation.custom_tables) : project?.custom_tables;

  const [authorProfile, setAuthorProfile] = useState<any>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errored, setErrored] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [viewer, setViewer] = useState<null | "gallery" | "diagram">(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [embedModalOpen, setEmbedModalOpen] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchX = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  /* The navbar listens to this to get out of the way. */
  const lightboxOpen = viewer !== null;
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("reznex:image-viewer", { detail: { open: lightboxOpen } }));
    return () => {
      window.dispatchEvent(new CustomEvent("reznex:image-viewer", { detail: { open: false } }));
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
        .select(
          "id, slug, title, description, image_url, user_id, created_at, category, difficulty, duration, code, gallery, materials, electronic_components, tools, languages, libraries, links, diagram_url, custom_tables, attachments, component_links"
        )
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
    return () => {
      active = false;
    };
  }, [params.slug]);

  if (errored) {
    notFound();
  }

  /* ── Derived data (same sources as before) ── */

  const creatorLabel: string | null = project
    ? authorProfile?.username ||
      (typeof project.user_id === "string" ? `Maker #${project.user_id.slice(0, 6)}` : "Creator Reznex")
    : null;

  const authorHref: string | null =
    authorProfile?.username || project?.user_id ? `/profile/${authorProfile?.username || project.user_id}` : null;

  const createdAt =
    project?.created_at &&
    new Date(project.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const listOf = (key: string): string[] =>
    locale === "en"
      ? translatedStringArray(project?.[key], projectTranslation[key])
      : Array.isArray(project?.[key])
        ? project[key]
        : [];

  const materials = listOf("materials");
  const electronicComponents = listOf("electronic_components");
  const tools = listOf("tools");
  const languages = listOf("languages");
  const libraries = listOf("libraries");

  const sourceComponentLinks: { name: string; url: string; price?: string | null }[] = Array.isArray(project?.component_links)
    ? project.component_links
    : [];
  const translatedComponentNames =
    locale === "en"
      ? translatedStringArray(
          sourceComponentLinks.map((item) => item.name),
          projectTranslation.component_links
        )
      : [];
  const componentLinks = sourceComponentLinks
    .map((item, index) => ({
      ...item,
      name: translatedComponentNames[index] || item.name,
      safeUrl: safeHttpUrl(item.url),
    }))
    .filter((item) => item.safeUrl);

  const projectLinks: { github?: string; youtube?: string; website?: string; docs?: string } =
    project?.links && typeof project.links === "object" ? project.links : {};
  const linkItems = [
    { key: "github", url: safeHttpUrl(projectLinks.github), label: "GitHub", Icon: Code2 },
    { key: "youtube", url: safeHttpUrl(projectLinks.youtube), label: "YouTube", Icon: Play },
    { key: "website", url: safeHttpUrl(projectLinks.website), label: "Website", Icon: Globe },
    { key: "docs", url: safeHttpUrl(projectLinks.docs), label: tr("Documentație", "Documentation"), Icon: FileText },
  ].filter((item) => item.url);

  const galleryImages: string[] = Array.isArray(project?.gallery) ? project.gallery : [];
  const allImages: string[] = project?.image_url
    ? [project.image_url, ...galleryImages.filter((g) => g !== project.image_url)]
    : galleryImages;
  const safeActive = Math.min(activeImage, Math.max(allImages.length - 1, 0));

  const diagramUrl = safeHttpUrl(project?.diagram_url);
  const attachments: any[] = Array.isArray(project?.attachments) ? project.attachments : [];

  const specGroups = [
    { label: tr("Componente electronice", "Electronic components"), items: electronicComponents },
    { label: tr("Materiale", "Materials"), items: materials },
    { label: tr("Unelte", "Tools"), items: tools },
    { label: tr("Limbaje", "Languages"), items: languages },
    { label: tr("Biblioteci și SDK-uri", "Libraries & SDKs"), items: libraries },
  ].filter((group) => group.items.length > 0);

  const tables: any[] = hasContent(displayCustomTables)
    ? Array.isArray(displayCustomTables)
      ? displayCustomTables
      : [displayCustomTables]
    : [];

  const isOwner = Boolean(currentUserId && project && currentUserId === project.user_id);
  const codeLines = typeof project?.code === "string" ? project.code.split("\n").length : 0;

  const facts: { label: string; value: React.ReactNode }[] = [];
  if (hasContent(displayCategory)) facts.push({ label: tr("Categorie", "Category"), value: displayCategory });
  if (hasContent(displayDifficulty)) {
    facts.push({
      label: tr("Dificultate", "Difficulty"),
      value: (
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${DIFFICULTY_DOT[displayDifficulty] || DIFFICULTY_DOT[project?.difficulty] || "bg-zinc-400"}`} />
          {displayDifficulty}
        </span>
      ),
    });
  }
  if (hasContent(displayDuration)) facts.push({ label: tr("Durată", "Build time"), value: displayDuration });
  if (createdAt) facts.push({ label: tr("Publicat", "Published"), value: createdAt });

  async function handleCopyCode() {
    if (!project?.code) return;
    try {
      await navigator.clipboard.writeText(project.code);
      setShowCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setShowCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the code stays selectable */
    }
  }

  const stepImage = (dir: number) => {
    if (allImages.length < 2) return;
    setActiveImage((safeActive + dir + allImages.length) % allImages.length);
  };

  const viewerImages = viewer === "diagram" && diagramUrl ? [diagramUrl] : allImages;
  const viewerIndex = viewer === "diagram" ? 0 : safeActive;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen w-full flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />

        <main className="mx-auto w-full min-w-0 max-w-[1120px] flex-1 px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-32">
          <Link
            href="/projects"
            className={`group -ml-2 inline-flex items-center rounded-full py-1 pl-1 pr-3 text-[15px] font-medium text-zinc-600 dark:text-zinc-400 transition-colors [@media(hover:hover)]:hover:text-zinc-950 dark:[@media(hover:hover)]:hover:text-white ${FOCUS}`}
          >
            <ChevronLeft
              size={20}
              strokeWidth={2}
              className="transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {tr("Proiecte", "Projects")}
          </Link>

          {/* Loading */}
          {isLoading && (
            <div aria-hidden="true" className="mt-6">
              <div className="h-4 w-24 animate-pulse rounded-md bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
              <div className="mt-4 h-12 w-3/4 animate-pulse rounded-xl bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
              <div className="mt-6 h-8 w-48 animate-pulse rounded-full bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
              <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
                <div className="aspect-[4/3] animate-pulse rounded-[28px] bg-[#f5f5f7] dark:bg-zinc-800/60 motion-reduce:animate-none sm:aspect-[16/10]" />
                <div className="h-72 animate-pulse rounded-[28px] bg-[#f5f5f7] dark:bg-zinc-800/60 motion-reduce:animate-none" />
              </div>
            </div>
          )}

          {!isLoading && project && (
            <article className="min-w-0">
              {/* Header */}
              <header className="mb-8 mt-6 sm:mb-12">
                {hasContent(displayCategory) && (
                  <p className="text-[15px] font-semibold text-zinc-500 dark:text-zinc-400">{displayCategory}</p>
                )}
                <h1 className="mt-2 max-w-4xl [font-size:clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-zinc-950 dark:text-white [overflow-wrap:anywhere] [text-wrap:balance]">
                  {displayTitle}
                </h1>

                {creatorLabel && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-zinc-500 dark:text-zinc-400">
                    {authorHref ? (
                      <Link
                        href={authorHref}
                        title={tr(`Vezi profilul lui ${creatorLabel}`, `View ${creatorLabel}'s profile`)}
                        className={`group inline-flex min-w-0 items-center gap-2.5 rounded-full py-0.5 pr-2 font-semibold text-zinc-950 dark:text-white ${FOCUS}`}
                      >
                        <Avatar src={authorProfile?.avatar_url} label={creatorLabel} size={32} />
                        <span className="truncate underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-zinc-400">
                          {creatorLabel}
                        </span>
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-2.5 font-semibold text-zinc-800 dark:text-zinc-200">
                        <Avatar label={creatorLabel} size={32} />
                        {creatorLabel}
                      </span>
                    )}
                    {createdAt && <span>{createdAt}</span>}
                  </div>
                )}
              </header>

              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-x-14 lg:gap-y-14">
                {/* Gallery */}
                <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                  <div
                    className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/[0.08] sm:aspect-[16/10] sm:rounded-[32px]"
                    onTouchStart={(e) => {
                      touchX.current = e.touches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                      if (touchX.current === null) return;
                      const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
                      touchX.current = null;
                      if (Math.abs(dx) > 50) stepImage(dx < 0 ? 1 : -1);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => allImages.length > 0 && setViewer("gallery")}
                      aria-label={tr("Deschide imaginea pe tot ecranul", "Open the image full screen")}
                      className={`absolute inset-0 block h-full w-full ${allImages.length > 0 ? "cursor-zoom-in" : "cursor-default"} ${FOCUS}`}
                    >
                      <ImageWithFallback
                        src={allImages[safeActive]}
                        alt={displayTitle || ""}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    {allImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => stepImage(-1)}
                          aria-label={tr("Imaginea anterioară", "Previous image")}
                          className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/75 dark:bg-black/75 text-zinc-900 dark:text-white backdrop-blur-md transition-opacity focus-visible:opacity-100 sm:flex [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-zinc-900"
                        >
                          <ChevronLeft size={20} strokeWidth={2.25} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepImage(1)}
                          aria-label={tr("Imaginea următoare", "Next image")}
                          className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/75 dark:bg-black/75 text-zinc-900 dark:text-white backdrop-blur-md transition-opacity focus-visible:opacity-100 sm:flex [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-zinc-900"
                        >
                          <ChevronRight size={20} strokeWidth={2.25} aria-hidden="true" />
                        </button>
                        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/75 dark:bg-black/75 px-3 py-1 text-[13px] font-semibold tabular-nums text-zinc-900 dark:text-white backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-zinc-900">
                          {safeActive + 1} / {allImages.length}
                        </span>
                      </>
                    )}

                    {allImages.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setViewer("gallery")}
                        aria-label={tr("Mărește", "Expand")}
                        className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/75 dark:bg-black/75 text-zinc-900 dark:text-white backdrop-blur-md transition-transform active:scale-[0.92] [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-zinc-900"
                      >
                        <Maximize2 size={17} strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {allImages.length > 1 && (
                    <ul className="mt-3 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      {allImages.map((img, i) => (
                        <li key={img + i} className="shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveImage(i)}
                            aria-label={`${tr("Imaginea", "Image")} ${i + 1}`}
                            aria-current={i === safeActive}
                            className={`block h-14 w-14 overflow-hidden rounded-xl transition-[opacity,box-shadow] duration-150 sm:h-16 sm:w-16 ${
                              i === safeActive ? "opacity-100 ring-2 ring-zinc-950 dark:ring-white ring-offset-2 dark:ring-offset-[#09090b]"
                                : "opacity-60 [@media(hover:hover)]:hover:opacity-100"
                            } ${FOCUS}`}
                          >
                            <ImageWithFallback src={img} alt="" compact className="h-full w-full object-cover" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Sidebar: actions, facts, links */}
                <aside className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start lg:sticky lg:top-28">
                  <BuildProjectButton projectId={project.id} slug={project.slug || String(params.slug)} />
                  <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <ReactionButton projectId={project.id} currentUserId={currentUserId} />
                      <BookmarkButton
                        item={{
                          id: `project:${project.id}`,
                          title: displayTitle,
                          category: "Proiecte",
                          url: `/projects/${project.slug || params.slug}`,
                        }}
                      />
                      <button type="button" onClick={() => setShareModalOpen(true)} className={BTN_WHITE}>
                        <Share2 size={16} strokeWidth={2} aria-hidden="true" />
                        {tr("Distribuie", "Share")}
                      </button>
                    </div>

                    {facts.length > 0 && (
                      <dl className="mt-5 divide-y divide-zinc-200 dark:divide-white/[0.08] dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
                        {facts.map((fact) => (
                          <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3">
                            <dt className="text-[14px] text-zinc-500 dark:text-zinc-400">{fact.label}</dt>
                            <dd className="text-right text-[15px] font-semibold text-zinc-950 dark:text-white dark:text-white">{fact.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {linkItems.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {linkItems.map(({ key, url, label, Icon }) => (
                          <a
                            key={key}
                            href={url as string}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className={key === "github" ? projectLinkStyles.github : key === "youtube" ? projectLinkStyles.youtube : BTN_WHITE}
                          >
                            {key === "github" ? <SiGithub size={19} aria-hidden="true" />
                              : key === "youtube" ? <SiYoutube size={21} aria-hidden="true" />
                              : <Icon size={16} strokeWidth={2} aria-hidden="true" />}
                            <span>{label}</span>
                            {key !== "github" && key !== "youtube" && (
                              <ExternalLink size={13} strokeWidth={2} className="text-zinc-400" aria-hidden="true" />
                            )}
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-200 dark:border-white/[0.08] pt-5">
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
                        title={tr(
                          "Încorporează widgetul pe site-ul tău sau în GitHub README",
                          "Embed this widget on your site or in a GitHub README"
                        )}
                        className={BTN_WHITE}
                      >
                        <Code2 size={16} strokeWidth={2} aria-hidden="true" />
                        Widget embed
                      </button>
                      {isOwner && (
                        <Link href={`/projects/${params.slug}/edit`} className={BTN_WHITE}>
                          <Pencil size={15} strokeWidth={2} aria-hidden="true" />
                          {tr("Editează", "Edit")}
                        </Link>
                      )}
                    </div>
                  </div>
                </aside>

                {/* Content */}
                <div className="min-w-0 space-y-12 lg:col-start-1 lg:row-start-2">
                  {hasContent(displayDescription) && (
                    <ContentSection id="about" title={tr("Despre proiect", "About this project")}>
                      <p className="whitespace-pre-line break-words text-[17px] leading-[1.65] text-zinc-700 dark:text-zinc-300 [overflow-wrap:anywhere]">
                        {displayDescription}
                      </p>
                    </ContentSection>
                  )}

                  {specGroups.length > 0 && (
                    <ContentSection id="specs" title={tr("Specificații tehnice", "Technical specs")}>
                      <dl className="divide-y divide-zinc-200 dark:divide-white/[0.08] dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
                        {specGroups.map((group) => (
                          <div key={group.label} className="grid gap-3 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                            <dt className="text-[14px] font-semibold text-zinc-500 dark:text-zinc-400">{group.label}</dt>
                            <dd className="min-w-0">
                              <Chips items={group.items} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </ContentSection>
                  )}

                  {componentLinks.length > 0 && (
                    <ContentSection id="buy" title={tr("Unde cumperi componentele", "Where to buy the components")}>
                      <ul className="divide-y divide-zinc-200 dark:divide-white/[0.08] overflow-hidden rounded-[24px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08]">
                        {componentLinks.map((item, i) => (
                          <li key={`${item.name}-${i}`}>
                            <a
                              href={item.safeUrl as string}
                              target="_blank"
                              rel="noopener noreferrer nofollow"
                              className={`group flex items-center justify-between gap-4 px-5 py-4 transition-colors [@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#18181b] ${FOCUS}`}
                            >
                              <span className="min-w-0">
                                <span className="block truncate text-[16px] font-semibold text-zinc-950 dark:text-white">{item.name}</span>
                                <span className="block truncate text-[13px] text-zinc-500 dark:text-zinc-400">{hostOf(item.safeUrl as string)}</span>
                              </span>
                              <span className="flex shrink-0 items-center gap-3">
                                {item.price && <span className="text-[15px] font-semibold text-zinc-950 dark:text-white">{item.price}</span>}
                                <span className="inline-flex items-center text-[15px] font-semibold text-zinc-950 dark:text-white">
                                  {tr("Cumpără", "Buy")}
                                  <ChevronRight
                                    size={18}
                                    strokeWidth={2}
                                    className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                </span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </ContentSection>
                  )}

                  {hasContent(project.code) && (
                    <ContentSection id="code" title={tr("Cod sursă", "Source code")}>
                      <div className="overflow-hidden rounded-[28px] bg-zinc-950 dark:bg-[#0c0c0e] border border-zinc-800 dark:border-white/[0.08]">
                        <div className="flex items-center justify-between gap-4 px-5 py-3">
                          <span className="font-mono text-[12px] font-medium text-zinc-500 dark:text-zinc-400">
                            {codeLines} {tr("linii", "lines")}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold text-zinc-300 transition-[transform,background-color] duration-150 active:scale-[0.96] active:duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [@media(hover:hover)]:hover:bg-white/10"
                          >
                            {showCopied ? (
                              <Check size={14} strokeWidth={2.5} className="text-emerald-400" aria-hidden="true" />
                            ) : (
                              <Copy size={14} strokeWidth={2} aria-hidden="true" />
                            )}
                            {showCopied ? tr("Copiat", "Copied") : tr("Copiază", "Copy")}
                          </button>
                        </div>
                        <pre className="max-h-[32rem] overflow-auto px-5 pb-6 pt-1 font-mono text-[13px] leading-[1.65] text-zinc-200">
                          <code>{project.code}</code>
                        </pre>
                      </div>
                    </ContentSection>
                  )}

                  {diagramUrl && (
                    <ContentSection id="diagram" title={tr("Schemă de conectare", "Wiring diagram")}>
                      <button
                        type="button"
                        onClick={() => setViewer("diagram")}
                        aria-label={tr("Deschide schema pe tot ecranul", "Open the diagram full screen")}
                        className={`block w-full cursor-zoom-in rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] p-3 sm:p-6 ${FOCUS}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={diagramUrl}
                          alt={tr("Schemă conectare electronică", "Electronic wiring diagram")}
                          loading="lazy"
                          className="mx-auto max-h-[520px] max-w-full rounded-xl object-contain"
                        />
                      </button>
                    </ContentSection>
                  )}

                  {tables.length > 0 && (
                    <ContentSection id="tables" title={tr("Tabele de specificații și conexiuni", "Specs & connections tables")}>
                      <div className="space-y-8">
                        {tables.map((table: any, tIdx: number) => {
                          const headers: string[] = Array.isArray(table?.headers)
                            ? table.headers
                            : Array.isArray(table?.columns)
                              ? table.columns
                              : [];
                          const rows: any[] = Array.isArray(table?.rows) ? table.rows : [];
                          if (headers.length === 0) return null;

                          return (
                            <div key={tIdx} className="min-w-0">
                              {table.title && (
                                <h3 className="mb-3 text-[15px] font-semibold text-zinc-700 dark:text-zinc-200">{table.title}</h3>
                              )}
                              <div className="max-w-full overflow-x-auto rounded-[20px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08]">
                                <table className="w-full border-collapse text-left">
                                  <thead>
                                    <tr>
                                      {headers.slice(0, 50).map((header: string, hIdx: number) => (
                                        <th
                                          key={hIdx}
                                          scope="col"
                                          className="whitespace-nowrap px-4 pb-2 pt-4 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400"
                                        >
                                          {header}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.08]/70 dark:divide-white/[0.08]">
                                    {rows.map((row: any, rIdx: number) => {
                                      const isArrayRow = Array.isArray(row);
                                      return (
                                        <tr key={rIdx}>
                                          {headers.slice(0, 50).map((header: string, cIdx: number) => {
                                            const cell = isArrayRow ? row[cIdx] : row?.[header];
                                            const empty = cell === undefined || cell === null || cell === "";
                                            return (
                                              <td
                                                key={cIdx}
                                                className="min-w-[100px] max-w-xs break-words px-4 py-3 text-[15px] leading-snug text-zinc-800 dark:text-zinc-200"
                                              >
                                                {empty ? (
                                                  <span className="text-zinc-400">—</span>
                                                ) : typeof cell === "object" ? (
                                                  JSON.stringify(cell)
                                                ) : (
                                                  String(cell)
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
                      </div>
                    </ContentSection>
                  )}

                  {attachments.length > 0 && (
                    <ContentSection id="files" title={tr("Resurse descărcabile", "Downloadable resources")}>
                      <ul className="divide-y divide-zinc-200 dark:divide-white/[0.08] overflow-hidden rounded-[24px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08]">
                        {attachments.map((file: any, index: number) => {
                          const url = safeHttpUrl(file?.url);
                          if (!url) return null;
                          return (
                            <li key={index} className="flex items-center justify-between gap-4 px-5 py-4">
                              <div className="flex min-w-0 items-center gap-3">
                                <FileArchive size={22} strokeWidth={1.75} className="shrink-0 text-zinc-900 dark:text-zinc-200" aria-hidden="true" />
                                <div className="min-w-0">
                                  <p className="truncate text-[16px] font-semibold text-zinc-950 dark:text-white" title={file.name}>
                                    {file.name}
                                  </p>
                                  <p className="text-[13px] text-zinc-500 dark:text-zinc-400">{file.size || tr("Arhivă", "Archive")}</p>
                                </div>
                              </div>
                              <a
                                href={url}
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                                className={BTN_WHITE}
                                aria-label={`${tr("Descarcă", "Download")} ${file.name}`}
                              >
                                <Download size={16} strokeWidth={2} aria-hidden="true" />
                                <span className="hidden sm:inline">{tr("Descarcă", "Download")}</span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </ContentSection>
                  )}

                  <ProjectCommentsSection projectId={project.id} currentUserId={currentUserId} />
                </div>
              </div>

              <div className="mt-16 flex justify-center border-t border-zinc-200 dark:border-white/[0.08] pt-8">
                <button
                  type="button"
                  onClick={() => setShowReportModal(true)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-zinc-500 transition-colors [@media(hover:hover)]:hover:text-rose-600  dark:text-zinc-400 ${FOCUS}`}
                >
                  <AlertTriangle size={15} strokeWidth={2} aria-hidden="true" />
                  {tr("Raportează o problemă cu acest proiect", "Report an issue with this project")}
                </button>
              </div>
            </article>
          )}
        </main>

        {showReportModal && project && <ReportModal project={project} onClose={() => setShowReportModal(false)} />}

        {viewer && viewerImages.length > 0 && (
          <FullScreenViewer
            images={viewerImages}
            index={viewerIndex}
            onIndexChange={(i) => {
              if (viewer === "gallery") setActiveImage(i);
            }}
            onClose={() => setViewer(null)}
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
    </MotionConfig>
  );
}

/* ─── Comments (same tables and rules; profiles and votes now batched) ─── */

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
  user_vote?: "up" | "down" | null;
}

function ProjectCommentsSection({ projectId, currentUserId }: { projectId: string; currentUserId: string | null }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const [comments, setComments] = useState<Comment[]>([]);
  const commentTranslations = useContentTranslations("projects", comments.map((comment) => `comment:${comment.id}`), locale);
  const [newCommentText, setNewCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(`reznex:comment:${projectId}`) || "null");
      if (typeof saved?.text === "string" && Date.now() - saved.createdAt < 30 * 60 * 1000) {
        // Restore the browser's external draft after hydration.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setNewCommentText(saved.text);
      }
    } catch {
      /* Optional draft storage. */
    }
  }, [projectId]);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  };

  const fetchComments = useCallback(async () => {
    const { data: rows, error } = await supabase
      .from("project_comments")
      .select("id, project_id, user_id, content, created_at")
      .eq("project_id", projectId)
      .order("created_at", { ascending: true });

    if (error || !rows) return;

    const ids = rows.map((row: any) => row.id);
    const userIds = [...new Set(rows.map((row: any) => row.user_id).filter(Boolean))];

    const [profilesRes, votesRes] = await Promise.all([
      userIds.length
        ? supabase.from("public_profiles").select("id, username, avatar_url").in("id", userIds)
        : Promise.resolve({ data: [] as any[] }),
      ids.length
        ? supabase.from("comment_votes").select("comment_id, vote_type, user_id").in("comment_id", ids)
        : Promise.resolve({ data: [] as any[] }),
    ]);

    const profileById = new Map<string, { username: string; avatar_url: string }>();
    for (const profile of ((profilesRes as any).data || []) as any[]) {
      profileById.set(profile.id, { username: profile.username, avatar_url: profile.avatar_url });
    }
    const votes: any[] = (votesRes as any).data || [];

    setComments(
      rows.map((comment: any) => {
        const own = votes.filter((v) => v.comment_id === comment.id);
        return {
          ...comment,
          profiles: profileById.get(comment.user_id) || { username: "Maker Anonim", avatar_url: "" },
          likes_count: own.filter((v) => v.vote_type === "up").length,
          dislikes_count: own.filter((v) => v.vote_type === "down").length,
          user_vote: own.find((v) => v.user_id === currentUserId)?.vote_type || null,
        };
      })
    );
  }, [projectId, currentUserId]);

  useEffect(() => {
    if (projectId) fetchComments();
  }, [projectId, fetchComments]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserId) {
      try {
        sessionStorage.setItem(`reznex:comment:${projectId}`, JSON.stringify({ text: newCommentText, createdAt: Date.now() }));
      } catch {
        showToast(
          tr(
            "Browserul nu poate păstra comentariul. Copiază textul înainte de autentificare.",
            "Your browser can't keep the comment. Copy the text before signing in."
          ),
          "error"
        );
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
      try {
        sessionStorage.removeItem(`reznex:comment:${projectId}`);
      } catch {
        /* Optional draft storage. */
      }
      showToast(tr("Comentariu adăugat!", "Comment posted!"));
      fetchComments();
    } else {
      showToast(tr("Eroare la adăugare.", "Couldn't post your comment."), "error");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    const { error } = await supabase.from("project_comments").delete().eq("id", commentId);
    setConfirmDeleteId(null);

    if (!error) {
      showToast(tr("Comentariu șters.", "Comment deleted."));
      fetchComments();
    } else {
      showToast(tr("Eroare la ștergere.", "Couldn't delete the comment."), "error");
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
      showToast(tr("Comentariu actualizat!", "Comment updated!"));
      fetchComments();
    } else {
      showToast(tr("Eroare la editare.", "Couldn't update the comment."), "error");
    }
  };

  const handleVote = async (commentId: string, type: "up" | "down") => {
    if (!currentUserId) {
      showToast(tr("Conectează-te pentru a vota.", "Sign in to vote."), "error");
      return;
    }

    const targetComment = comments.find((c) => c.id === commentId);
    if (!targetComment) return;

    if (targetComment.user_vote === type) {
      await supabase.from("comment_votes").delete().eq("comment_id", commentId).eq("user_id", currentUserId);
    } else {
      await supabase
        .from("comment_votes")
        .upsert({ comment_id: commentId, user_id: currentUserId, vote_type: type }, { onConflict: "user_id,comment_id" });
    }

    fetchComments();
  };

  const textLink = `rounded-md text-[13px] font-medium text-zinc-500 transition-colors [@media(hover:hover)]:hover:text-zinc-950 dark:[@media(hover:hover)]:hover:text-white ${FOCUS}`;

  return (
    <section id="comments" aria-labelledby="comments-title" className="min-w-0 scroll-mt-28 border-t border-zinc-200 dark:border-white/[0.08] pt-10">
      <h2 id="comments-title" className="flex items-center gap-2 text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 dark:text-white">
        <MessageSquare size={22} strokeWidth={1.75} aria-hidden="true" />
        {tr("Comunitate", "Community")}
        <span className="text-zinc-400">{comments.length}</span>
      </h2>

      <form onSubmit={handleAddComment} className="mt-6">
        <label htmlFor="new-comment" className="sr-only">
          {tr("Comentariul tău", "Your comment")}
        </label>
        <textarea
          id="new-comment"
          rows={3}
          value={newCommentText}
          onChange={(e) => {
            setNewCommentText(e.target.value);
            try {
              sessionStorage.setItem(`reznex:comment:${projectId}`, JSON.stringify({ text: e.target.value, createdAt: Date.now() }));
            } catch {
              /* Optional draft storage. */
            }
          }}
          placeholder={tr("Scrie o întrebare sau spune-ne ce ai construit…", "Ask a question or tell us what you built…")}
          className={`${FIELD} resize-none py-3 leading-[1.5]`}
        />
        <div className="mt-3 flex justify-end">
          <button type="submit" disabled={isSubmitting || !newCommentText.trim()} className={BTN_PRIMARY}>
            {isSubmitting
              ? tr("Se trimite...", "Sending...")
              : currentUserId
                ? tr("Adaugă comentariu", "Post comment")
                : tr("Intră gratuit și continuă discuția", "Join free to continue the conversation")}
          </button>
        </div>
      </form>

      <div className="mt-8">
        {comments.length === 0 ? (
          <p className="py-6 text-center text-[15px] text-zinc-500 dark:text-zinc-400">
            {tr("Niciun comentariu adăugat încă.", "No comments yet.")}
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-white/[0.08]">
            {comments.map((comment) => {
              const isCommentOwner = currentUserId === comment.user_id;
              const profileHref = `/profile/${comment.profiles?.username || comment.user_id}`;

              return (
                <li key={comment.id} className="flex gap-3 py-5">
                  <Link href={profileHref} className={`shrink-0 rounded-full ${FOCUS}`} aria-label={comment.profiles?.username || "Maker"}>
                    <Avatar src={comment.profiles?.avatar_url} label={comment.profiles?.username || "Maker"} size={36} />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex min-w-0 items-baseline gap-2">
                        <Link href={profileHref} className={`truncate rounded-md text-[15px] font-semibold text-zinc-950 dark:text-white dark:text-white ${FOCUS}`}>
                          {comment.profiles?.username || "Maker"}
                        </Link>
                        <span className="shrink-0 text-[13px] text-zinc-400">
                          {new Date(comment.created_at).toLocaleDateString(locale === "en" ? "en-US" : "ro-RO", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </div>

                      {isCommentOwner && editingCommentId !== comment.id && (
                        <div className="flex shrink-0 items-center gap-3">
                          {confirmDeleteId === comment.id ? (
                            <>
                              <button type="button" onClick={() => handleDeleteComment(comment.id)} className={`${textLink} !text-rose-600`}>
                                {tr("Confirmă ștergerea", "Confirm delete")}
                              </button>
                              <button type="button" onClick={() => setConfirmDeleteId(null)} className={textLink}>
                                {tr("Anulează", "Cancel")}
                              </button>
                            </>
                          ) : (
                            <>
                              <button type="button" onClick={() => startEdit(comment)} className={textLink}>
                                {tr("Editează", "Edit")}
                              </button>
                              <button type="button" onClick={() => setConfirmDeleteId(comment.id)} className={textLink}>
                                {tr("Șterge", "Delete")}
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {editingCommentId === comment.id ? (
                      <div className="mt-2 space-y-3">
                        <label htmlFor={`edit-${comment.id}`} className="sr-only">
                          {tr("Editează comentariul", "Edit comment")}
                        </label>
                        <textarea
                          id={`edit-${comment.id}`}
                          rows={3}
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          className={`${FIELD} resize-none py-3 leading-[1.5]`}
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingCommentId(null)}
                            className={`inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold text-zinc-700 transition-colors [@media(hover:hover)]:hover:bg-zinc-100  dark:text-zinc-200 ${FOCUS}`}
                          >
                            {tr("Anulează", "Cancel")}
                          </button>
                          <button type="button" onClick={() => handleSaveEdit(comment.id)} className={`${BTN_DARK} !h-10`}>
                            {tr("Salvează", "Save")}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="mt-1.5 whitespace-pre-line break-words text-[16px] leading-[1.55] text-zinc-700 [overflow-wrap:anywhere] dark:text-zinc-200">
                          {locale === "en"
                            ? commentTranslations[`comment:${comment.id}`]?.comment_content || comment.content
                            : comment.content}
                        </p>

                        <div className="mt-3 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleVote(comment.id, "up")}
                            aria-pressed={comment.user_vote === "up"}
                            aria-label={tr("Vot pozitiv", "Upvote")}
                            className={`inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13px] font-semibold transition-[transform,background-color] duration-150 active:scale-[0.94] active:duration-75 ${
                              comment.user_vote === "up"
                                ? "bg-zinc-950 text-white"
                                : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#222227]"
                            } ${FOCUS}`}
                          >
                            <ChevronUp size={16} strokeWidth={2.5} aria-hidden="true" />
                            {comment.likes_count || 0}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleVote(comment.id, "down")}
                            aria-pressed={comment.user_vote === "down"}
                            aria-label={tr("Vot negativ", "Downvote")}
                            className={`inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13px] font-semibold transition-[transform,background-color] duration-150 active:scale-[0.94] active:duration-75 ${
                              comment.user_vote === "down"
                                ? "bg-zinc-950 text-white"
                                : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#222227]"
                            } ${FOCUS}`}
                          >
                            <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" />
                            {comment.dislikes_count || 0}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {toast && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className={`fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-[80] -translate-x-1/2 rounded-full px-5 py-3 text-[14px] font-medium text-white shadow-lg backdrop-blur-md ${
            toast.type === "error" ? "bg-rose-600/95" : "bg-zinc-950/90"
          }`}
        >
          {toast.message}
        </motion.div>
      )}
    </section>
  );
}
