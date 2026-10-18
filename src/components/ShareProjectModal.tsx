"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Share2,
  Check,
  Copy,
  Code2,
  ExternalLink,
  MessageSquare,
  Sparkles,
  FileCode2,
  Globe,
  Radio,
  User,
  Terminal,
} from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";

interface ShareProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: string;
    slug?: string | null;
    title: string;
    description?: string | null;
    image_url?: string | null;
    difficulty?: string | null;
    category?: string | null;
    author_name?: string | null;
    author_username?: string | null;
    author_callsign?: string | null;
    author_avatar?: string | null;
  };
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.55 4.105 1.512 5.832L.05 23.55l5.88-1.54A11.933 11.933 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.93 0-3.738-.513-5.305-1.41l-.38-.22-3.493.916.932-3.407-.249-.396A9.948 9.948 0 0 1 2 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10z" />
    </svg>
  );
}

function TelegramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-2.02 9.52c-.15.68-.55.84-1.12.52l-3.1-2.29-1.49 1.44c-.17.17-.31.31-.63.31l.22-3.16 5.76-5.2c.25-.22-.05-.34-.39-.12l-7.12 4.48-3.07-.96c-.67-.21-.68-.67.14-.99l12.01-4.63c.56-.21 1.05.13.88.94z" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function ShareProjectModal({
  isOpen,
  onClose,
  project,
}: ShareProjectModalProps) {
  const [activeTab, setActiveTab] = useState<"link" | "bbcode" | "markdown" | "html">("link");
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const t = useTranslations();

  if (!isOpen) return null;

  const projectSlug = project.slug || project.id;
  const projectUrl = typeof window !== "undefined"
    ? `${window.location.origin}/projects/${projectSlug}`
    : `https://www.reznex.ro/projects/${projectSlug}`;

  const shareTitle = `⚡ ${project.title} ${t("share.onReznex", "pe Reznex")}`;
  const shareText = `${shareTitle} — ${t("share.viewTechnical", "Vezi proiectul tehnic creat de")} ${
    project.author_name || project.author_username || t("share.maker", "Maker Reznex")
  }`;

  const bbcodeSnippet = `[url=${projectUrl}][b]${project.title}[/b] — ${t("share.projectOnReznex", "Proiect pe Reznex.ro")}[/url]`;
  const markdownSnippet = `[![${project.title}](${project.image_url || "https://www.reznex.ro/logo.png"})](${projectUrl})\n\n**[${project.title}](${projectUrl})** — ${t("share.createdBy", "Creat de")} ${project.author_name || t("share.maker", "Maker Reznex")} ${t("share.onReznex", "pe Reznex.ro")}`;
  const htmlSnippet = `<a href="${projectUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:bold;color:#facc15;">${project.title} — Reznex.ro</a>`;

  const copyToClipboard = (text: string, type: string) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}: ${projectUrl}`)}`;
    window.open(waUrl, "_blank");
  };

  const handleTelegramShare = () => {
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(projectUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(tgUrl, "_blank");
  };

  const handleFacebookShare = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(projectUrl)}`;
    window.open(fbUrl, "_blank");
  };

  const handleTwitterShare = () => {
    const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(projectUrl)}`;
    window.open(twUrl, "_blank");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* BACKDROP BLUR */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-zinc-950/70 backdrop-blur-md transition-opacity"
        />

        {/* CONTAINER MODAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200/90 dark:border-white/10 p-6 sm:p-8 shadow-2xl z-10 space-y-6 overflow-hidden"
        >
          {/* HEADER MODAL */}
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.08] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-2xl bg-amber-500/10 text-amber-600 border border-amber-500/20 dark:text-amber-300 ">
                <Share2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-zinc-950 dark:text-white">{t("share.title", "Distribuie Proiectul")}</h3>
                <p className="text-xs font-semibold text-zinc-400">{t("share.description", "Generează legături rapide & coduri de embed pentru comunități")}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-2xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* CARD DE PREZENTARE VIZUAL (LIVE CARD PREVIEW) */}
          <div className="relative rounded-2xl bg-zinc-950 p-5 text-white overflow-hidden border border-zinc-800 shadow-lg space-y-4">
            {/* GLOW DECORATIV REZNEX GOLD */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#facc15]/15 blur-[60px] pointer-events-none rounded-full" />
            
            <div className="relative z-10 flex items-start gap-4">
              {/* IMAGINE COPERTA SAU ICON PROIECT */}
              <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center">
                {project.image_url ? (
                  <img src={project.image_url} alt={project.title} className="h-full w-full object-cover" />
                ) : (
                  <Code2 className="h-8 w-8 text-zinc-600 dark:text-zinc-400" />
                )}
              </div>

              {/* DETALII PROIECT PREVIEW */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {project.category && (
                    <span className="px-2 py-0.5 rounded-md bg-[#facc15]/20 text-[#facc15] text-[10px] font-black uppercase tracking-wider">
                      {project.category}
                    </span>
                  )}
                  {project.difficulty && (
                    <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-[10px] font-bold uppercase tracking-wider">
                      {project.difficulty}
                    </span>
                  )}
                </div>

                <h4 className="text-sm sm:text-base font-black text-white truncate tracking-tight">
                  {project.title}
                </h4>

                {/* AUTOR & LOGO HIGH-RES REZNEX */}
                <div className="flex items-center justify-between pt-1 border-t border-zinc-800/80">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 truncate">
                    <span>{t("share.by", "De")}: <strong>{project.author_name || project.author_username || "Maker"}</strong></span>
                    {project.author_callsign && (
                      <span className="text-amber-400 font-mono text-[11px] font-black">[{project.author_callsign}]</span>
                    )}
                  </div>

                  {/* LOGO HIGH-RES REZNEX NOBG */}
                  <div className="relative h-5 w-16 shrink-0 opacity-90 invert">
                    <Image src="/logo-nobg.png" alt="Reznex" fill priority className="object-contain" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ACȚIUNI DIRECTE RREȚELE SOCIALE (1-CLICK SHARE) */}
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              {t("share.quickShare", "Distribuie Rapid pe Rețele & Chat")}
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                onClick={handleWhatsAppShare}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={handleTelegramShare}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-sky-700 hover:bg-sky-800 text-white font-black text-xs shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <TelegramIcon />
                <span>Telegram</span>
              </button>

              <button
                onClick={handleFacebookShare}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <FacebookIcon />
                <span>Facebook</span>
              </button>

              <button
                onClick={handleTwitterShare}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-zinc-950 hover:bg-zinc-800 text-white font-black text-xs shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <TwitterIcon />
                <span>X / Twitter</span>
              </button>
            </div>
          </div>

          {/* GENERARE CODURI EMBED & FORMATE SPECIFICE */}
          <div className="space-y-3 pt-2 border-t border-zinc-100 dark:border-white/[0.08]">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                {t("share.embedFormats", "Formate Embed & Link-uri Forum")}
              </label>
            </div>

            {/* TAB-URI PENTRU EMBED */}
            <div className="flex p-1 bg-zinc-100 dark:bg-white/5 rounded-2xl gap-1">
              <button
                onClick={() => setActiveTab("link")}
                className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
                  activeTab === "link" ? "bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {t("share.directLink", "Link Direct")}
              </button>
              <button
                onClick={() => setActiveTab("bbcode")}
                className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
                  activeTab === "bbcode" ? "bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {t("share.bbcode", "BBCode (Forumuri)")}
              </button>
              <button
                onClick={() => setActiveTab("markdown")}
                className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
                  activeTab === "markdown" ? "bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                Markdown (GitHub)
              </button>
              <button
                onClick={() => setActiveTab("html")}
                className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
                  activeTab === "html" ? "bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                HTML Embed
              </button>
            </div>

            {/* ZONA DE AFIȘARE COD */}
            <div className="relative">
              <textarea
                readOnly
                rows={2}
                value={
                  activeTab === "link"
                    ? projectUrl
                    : activeTab === "bbcode"
                    ? bbcodeSnippet
                    : activeTab === "markdown"
                    ? markdownSnippet
                    : htmlSnippet
                }
                className="w-full rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900 p-3.5 pr-28 text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 outline-none resize-none"
              />

              <button
                onClick={() => {
                  const content =
                    activeTab === "link"
                      ? projectUrl
                      : activeTab === "bbcode"
                      ? bbcodeSnippet
                      : activeTab === "markdown"
                      ? markdownSnippet
                      : htmlSnippet;
                  copyToClipboard(content, activeTab);
                }}
                className="absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 text-white text-xs font-black shadow-sm transition-all cursor-pointer"
              >
                {copiedType === activeTab ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{t("common.copied", "Copiat!")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-300" />
                    <span>{t("common.copy", "Copiază")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
