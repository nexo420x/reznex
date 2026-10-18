"use client";

import { useState } from "react";
import { Code2, Copy, Check, X, Code, ExternalLink, Sparkles } from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";

interface EmbedWidgetModalProps {
  type: "project" | "antenna";
  slug: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function EmbedWidgetModal({
  type,
  slug,
  title,
  isOpen,
  onClose,
}: EmbedWidgetModalProps) {
  const [activeTab, setActiveTab] = useState<"iframe" | "markdown">("iframe");
  const [copied, setCopied] = useState(false);
  const t = useTranslations();

  if (!isOpen) return null;

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://reznex.ro";
  const itemUrl = `${baseUrl}/${type === "antenna" ? "antene" : "projects"}/${slug}`;
  const embedUrl = `${baseUrl}/embed/${type === "antenna" ? "antene" : "projects"}/${slug}`;
  const badgeApiUrl = `${baseUrl}/api/badge/${type}/${slug}`;

  const iframeSnippet = `<iframe src="${embedUrl}" width="100%" height="220" frameborder="0" style="border-radius: 16px; border: 1px solid #e2e8f0; shadow: 0 4px 6px -1px rgba(0,0,0,0.1);" title="${title}"></iframe>`;
  const markdownSnippet = `[![Reznex ${type === "antenna" ? "Antenna" : "Project"}](${badgeApiUrl})](${itemUrl})`;

  const currentSnippet = activeTab === "iframe" ? iframeSnippet : markdownSnippet;

  const handleCopy = async () => {
    triggerHaptic("click");
    try {
      await navigator.clipboard.writeText(currentSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // Fallback
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm transition-opacity"
      />

      <div className="relative w-full max-w-xl rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-2xl z-10 space-y-5 my-auto">
        {/* Header Modal */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-300 dark:border-amber-400/40 flex items-center justify-center text-amber-700 dark:text-amber-400 shadow-xs">
              <Code2 size={20} className="stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-zinc-950 dark:text-white">{t("share.embedTitle", "Încorporează Widget / Insignă")}</h3>
              <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {t("share.embedDescription", `Afișează ${type === "antenna" ? "antena" : "proiectul"} pe blogul tău sau în GitHub README`).replace("{item}", type === "antenna" ? "antena" : "proiectul")}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab-uri selector */}
        <div className="flex gap-2 p-1 bg-zinc-100 dark:bg-white/5 rounded-2xl">
          <button
            type="button"
            onClick={() => { setActiveTab("iframe"); triggerHaptic("click"); }}
            className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
              activeTab === "iframe"
                ? "bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            }`}
          >
            {t("share.iframeTab", "Widget Iframe (Site Web / Blog)")}
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab("markdown"); triggerHaptic("click"); }}
            className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
              activeTab === "markdown"
                ? "bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            }`}
          >
            {t("share.githubTab", "Insignă GitHub (README.md)")}
          </button>
        </div>

        {/* Preview Casetă */}
        <div className="space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">
            {t("share.preview", "Apreciere Vizuală Preview:")}
          </span>
          {activeTab === "iframe" ? (
            <div className="border border-zinc-200 dark:border-white/10 rounded-2xl p-4 bg-zinc-50 dark:bg-zinc-900/60 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs flex items-center justify-center">
                  RZX
                </div>
                <div>
                  <p className="text-xs font-extrabold text-zinc-900 dark:text-white truncate max-w-[240px]">{title}</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">{t("share.projectCreated", "Proiect creat pe Reznex.ro")}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-400/20 px-2 py-1 rounded-lg">
                {t("share.liveWidget", "Widget Live")}
              </span>
            </div>
          ) : (
            <div className="border border-zinc-200 rounded-2xl p-4 bg-zinc-900 text-white flex items-center gap-2 dark:border-white/10">
              <span className="px-2.5 py-1 bg-amber-400 text-zinc-950 text-[11px] font-black rounded-md">
                Reznex {type === "antenna" ? "Antenna" : "Project"}
              </span>
              <span className="text-xs font-semibold text-zinc-300 truncate">{title}</span>
            </div>
          )}
        </div>

        {/* Cod Sursă de copiat */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">
              {t("share.sourceCode", "Cod Sursă de Copiat:")}
            </span>
            {copied && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 dark:text-emerald-300 ">
                <Check size={14} /> {t("share.copiedClipboard", "Copiat în clipboard!")}
              </span>
            )}
          </div>

          <div className="relative group">
            <textarea
              readOnly
              rows={3}
              value={currentSnippet}
              className="w-full rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900 dark:bg-black/60 p-3.5 font-mono text-xs text-amber-400 focus:outline-none resize-none"
            />
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? t("rezai.copy", "Copiat!") : t("share.copyCode", "Copiază Codul")}</span>
            </button>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="pt-2 text-center border-t border-zinc-100 dark:border-white/[0.08]">
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold">
            {t("share.footer", "Atrage atenția utilizatorilor tăi direct pe site-ul tău cu widget-ul oficial Reznex.")}
          </p>
        </div>
      </div>
    </div>
  );
}
