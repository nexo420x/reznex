"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Box,
  Code2,
  FileCode,
  Download,
  Copy,
  Check,
  Sparkles,
  Layers,
  Cpu,
  Terminal,
  X,
  ExternalLink,
  BookOpen,
  Filter,
  ArrowRight,
  ShieldAlert,
  Zap,
} from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import Vault3DViewer from "@/components/Vault3DViewer";
import { VAULT_RESOURCES, VaultResource } from "@/data/vault-resources";
import { VAULT_RESOURCES_EN } from "@/data/vault-resources.en";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";

type FilterTab = "all" | "code" | "model3d" | "esphome";

export default function VaultPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const translations = useContentTranslations("vault", VAULT_RESOURCES.map((item) => item.id), locale);
  const localizedResources = useMemo(() => VAULT_RESOURCES.map((item) => {
    const translated = translations[item.id];
    const english = VAULT_RESOURCES_EN[item.id];
    return locale === "en" ? {
      ...item,
      title: translated?.title || english?.title || item.title,
      description: translated?.description || english?.description || item.description,
      subcategory: translated?.subcategory || english?.subcategory || item.subcategory,
      instructions: translated?.instructions || english?.instructions || item.instructions,
      badge: translated?.badge || english?.badge || item.badge,
      hardware: item.hardware.map((part, index) => translated?.[`hardware_${index}`] || english?.hardware?.[index] || part),
      difficulty: (item.difficulty === "Începător" ? "Beginner" : item.difficulty === "Intermediar" ? "Intermediate" : "Advanced") as VaultResource["difficulty"],
    } : item;
  }), [locale, translations]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedResource, setSelectedResource] = useState<VaultResource | null>(null);
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const filteredResources = useMemo(() => {
    return localizedResources.filter((item) => {
      // Filter by tab
      if (activeTab === "code" && item.category !== "code") return false;
      if (activeTab === "model3d" && item.category !== "model3d") return false;
      if (activeTab === "esphome" && item.category !== "esphome") return false;

      // Filter by search query
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.hardware.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeTab, localizedResources]);

  const handleDownloadFile = (resource: VaultResource) => {
    triggerHaptic("send");
    const blob = new Blob([resource.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = resource.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success(
      tr("Descărcare Inițiată!", "Download started!"),
      tr(`Fișierul „${resource.fileName}” a fost salvat.`, `File “${resource.fileName}” has been saved.`)
    );
  };

  const handleCopyCode = (content: string) => {
    navigator.clipboard.writeText(content);
    triggerHaptic("click");
    setCopied(true);
    toast.success(tr("Cod Copiat!", "Code copied!"), tr("Schița de cod se află în clipboard.", "The code is now on your clipboard."));
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#09090b] text-zinc-900 dark:text-white selection:bg-[#facc15] selection:text-black font-sans antialiased overflow-x-hidden">
      {/* NAVBAR OFICIAL REZNEX */}
      <Navbar />

      {/* AMBIENT GLOW BACKGROUND - LIGHT MODE */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[450px] bg-gradient-to-b from-amber-400/20 via-orange-400/10 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4 pt-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400/20 to-orange-400/20 border border-amber-300/60 text-amber-900 text-xs font-black uppercase tracking-widest backdrop-blur-md shadow-xs dark:border-amber-400/25 dark:text-amber-300 "
          >
            <Sparkles size={14} className="text-amber-600 animate-pulse dark:text-amber-300 " />
            <span>Reznex Engineering Vault</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight"
          >
            {tr("Resurse Open Source pentru", "Open-source resources for")} {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600">
              {tr("Makeri & Ingineri", "Makers & Engineers")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed"
          >
            {t("vault.description", "Schițe de cod C++ / MicroPython testate, fișiere ESPHome YAML și modele 3D parametrice (`.STL` & .scad) gata de descărcat pentru atelierul tău hardware.")}
          </motion.p>

          {/* STATS BADGES */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <div className="px-4 py-2 rounded-2xl bg-white/80 dark:bg-[#121215] border border-zinc-200/90 dark:border-white/[0.08] text-xs font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-2 shadow-xs backdrop-blur-md">
              <Code2 size={15} className="text-amber-500" />
              <span>{tr("15 Schițe de Cod", "15 code sketches")}</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white/80 dark:bg-[#121215] border border-zinc-200/90 dark:border-white/[0.08] text-xs font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-2 shadow-xs backdrop-blur-md">
              <Box size={15} className="text-amber-500" />
              <span>{tr("8 Modele 3D Carcase", "8 3D enclosure models")}</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white/80 dark:bg-[#121215] border border-zinc-200/90 dark:border-white/[0.08] text-xs font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-2 shadow-xs backdrop-blur-md">
              <Zap size={15} className="text-amber-500" />
              <span>{tr("100% Gratuit & Open Source", "100% free and open source")}</span>
            </div>
          </motion.div>
        </div>

        {/* CONTROALE CĂUTARE ȘI FILTRARE - LIGHT MODE */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-[#121215] p-3 sm:p-4 rounded-3xl border border-white/80 dark:border-white/[0.08] backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none">
            
            {/* TABS FILTRARE */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("all"); }}
                className={`px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "all"
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-md"
                    : "bg-zinc-100 dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-[#202024]"
                }`}
              >
                {tr("Toate", "All")} ({VAULT_RESOURCES.length})
              </button>
              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("code"); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "code"
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-md"
                    : "bg-zinc-100 dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-[#202024]"
                }`}
              >
                <Code2 size={13} className={activeTab === "code" ? "text-[#facc15]" : "text-zinc-500 dark:text-zinc-400 "} />
                <span>{tr("Cod C++ / Arduino (15)", "C++ / Arduino code (15)")}</span>
              </button>
              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("model3d"); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "model3d"
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-md"
                    : "bg-zinc-100 dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-[#202024]"
                }`}
              >
                <Box size={13} className={activeTab === "model3d" ? "text-[#facc15]" : "text-zinc-500 dark:text-zinc-400 "} />
                <span>{tr("Modele 3D & Carcase (8)", "3D models & enclosures (8)")}</span>
              </button>
              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("esphome"); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "esphome"
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-md"
                    : "bg-zinc-100 dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-[#202024]"
                }`}
              >
                <Layers size={13} className={activeTab === "esphome" ? "text-[#facc15]" : "text-zinc-500 dark:text-zinc-400 "} />
                <span>ESPHome YAML</span>
              </button>
            </div>

            {/* BARA DE CĂUTARE */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("vault.search", "Caută ESP32, BME280, Carcasă...")}
                className="w-full bg-zinc-100/90 dark:bg-[#18181b] border border-zinc-200 dark:border-white/10 rounded-full pl-10 pr-9 py-2 text-xs font-semibold text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* GRID CU CARDURI DE RESURSE - LIGHT MODE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredResources.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-white/70 dark:bg-[#121215]/80 hover:bg-white dark:hover:bg-[#18181b] p-5 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/80 hover:shadow-[0_12px_40px_rgba(251,146,60,0.12)] hover:-translate-y-1"
              >
                <div>
                  {/* HEADER CARD */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-[10px] font-black uppercase tracking-wider border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:border-white/10">
                      {item.subcategory}
                    </span>

                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#facc15] text-black text-[9px] font-black uppercase tracking-wider border border-[#eab308] shadow-xs">
                          {item.badge}
                        </span>
                      )}

                      {/* FAVORITE BOOKMARK */}
                      <BookmarkButton
                        variant="icon"
                        item={{
                          id: item.id,
                          title: item.title,
                          category: item.subcategory,
                          url: `/vault#${item.id}`,
                          icon: "box",
                        }}
                      />
                    </div>
                  </div>

                  {/* TITLU */}
                  <h3 className="text-base font-black text-zinc-950 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug mb-2">
                    {item.title}
                  </h3>

                  {/* DESCRIERE */}
                  <p className="text-xs text-zinc-600 font-medium line-clamp-2 mb-4 leading-relaxed dark:text-zinc-400">
                    {item.description}
                  </p>

                  {/* PIESE HARDWARE */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.hardware.map((hw, hIdx) => (
                      <span
                        key={hIdx}
                        className="px-2 py-0.5 rounded-lg bg-zinc-100 text-zinc-700 text-[10px] font-extrabold border border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-200 dark:border-white/10"
                      >
                        {hw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* FOOTER CARD - BUTOANE DE ACȚIUNE */}
                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-2 mt-auto dark:border-white/10">
                  <span className="font-mono text-[10px] text-zinc-400 font-bold truncate">
                    {item.fileName}
                  </span>

                  <div className="flex items-center gap-2">
                    {/* BUTON PREVIZUALIZARE / MODAL */}
                    <button
                      onClick={() => {
                        triggerHaptic("click");
                        setSelectedResource(item);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200/80 dark:hover:bg-white/20 text-zinc-900 dark:text-white text-xs font-black transition-colors border border-zinc-200/80 dark:border-white/10"
                    >
                      {item.category === "model3d" ? tr("Vizualizează 3D", "View 3D model") : tr("Vezi Codul", "View code")}
                    </button>

                    {/* BUTON DESCARCARE DIRECTA */}
                    <button
                      onClick={() => handleDownloadFile(item)}
                      className="p-2 rounded-xl bg-[#facc15] hover:bg-[#ebd024] text-black transition-all shadow-md active:scale-95 border border-[#eab308]"
                      title={`Descarcă ${item.fileName}`}
                    >
                      <Download size={14} className="stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* GĂSIT 0 REZULTATE */}
        {filteredResources.length === 0 && (
          <div className="text-center py-16 bg-white/70 dark:bg-[#121215]/80 rounded-3xl border border-zinc-200 dark:border-white/10 shadow-sm backdrop-blur-md">
            <ShieldAlert size={40} className="mx-auto text-zinc-400 mb-3" />
            <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-1">{tr("Nicio resursă găsită", "No resources found")}</h3>
            <p className="text-xs text-zinc-500 mb-4 font-semibold dark:text-zinc-400">
              {tr("Nu am găsit niciun rezultat pentru căutarea", "No results found for the search") } &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => { setSearchQuery(""); setActiveTab("all"); }}
              className="px-4 py-2 bg-zinc-950 text-white text-xs font-black rounded-full shadow-md"
            >
              {tr("Resetează Căutarea", "Reset search")}
            </button>
          </div>
        )}

      </main>

      {/* MODAL DETALII / PREVIZUALIZARE COD & 3D */}
      <AnimatePresence>
        {selectedResource && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedResource(null)}
              className="fixed inset-0 bg-zinc-950/40 backdrop-blur-md"
            />

            {/* MODAL CONTAINER LIGHT MODE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-3xl rounded-3xl border border-zinc-200/90 dark:border-white/10 bg-white dark:bg-[#121215] text-zinc-900 dark:text-white p-6 shadow-2xl z-10 space-y-5 my-auto"
            >
              {/* HEADER MODAL */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-900 text-[10px] font-black uppercase border border-amber-300/50 dark:text-amber-300 dark:border-amber-400/25 ">
                      {selectedResource.fileType}
                    </span>
                    <span className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400">
                      {selectedResource.subcategory}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white">
                    {selectedResource.title}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedResource(null)}
                  className="p-2 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-500 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-white/20 transition-colors dark:text-zinc-400"
                >
                  <X size={18} />
                </button>
              </div>

              {/* INSTRUCȚIUNI MONTAJ / CONECTARE */}
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-700 dark:text-zinc-300 space-y-1">
                <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block dark:text-amber-300 ">
                  {tr("🛠️ Instrucțiuni de utilizare & Pinout:", "🛠️ Usage instructions & pinout:")}
                </span>
                <p className="leading-relaxed">{selectedResource.instructions}</p>
              </div>

              {/* CORP MODAL - 3D VIEWER SAU BLOC DE COD (IDE DARK CONTRAST) */}
              {selectedResource.category === "model3d" ? (
                <Vault3DViewer
                  title={selectedResource.title}
                  fileName={selectedResource.fileName}
                  fileType={selectedResource.fileType}
                  content={selectedResource.content}
                  onDownload={() => handleDownloadFile(selectedResource)}
                />
              ) : (
                <div className="relative rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-inner">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/90">
                    <span className="font-mono text-xs font-bold text-amber-400">
                      {selectedResource.fileName}
                    </span>
                    <button
                      onClick={() => handleCopyCode(selectedResource.content)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white transition-colors"
                    >
                      {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      <span>{copied ? tr("Copiat!", "Copied!") : tr("Copiază Codul", "Copy code")}</span>
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-zinc-200 overflow-x-auto max-h-[320px] leading-relaxed select-all">
                    <code>{selectedResource.content}</code>
                  </pre>
                </div>
              )}

              {/* FOOTER MODAL - DESCARCARE */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-zinc-500 font-extrabold dark:text-zinc-400">
                  {tr("Format:", "Format:")} <strong className="text-zinc-900 dark:text-white">{selectedResource.fileType}</strong>
                </span>

                <button
                  onClick={() => handleDownloadFile(selectedResource)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-xs transition-all shadow-lg hover:scale-105 active:scale-95 border border-[#eab308]"
                >
                  <Download size={15} />
                  <span>{tr("Descarcă Fișierul", "Download file")} ({selectedResource.fileName})</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER OFICIAL REZNEX */}
      <Footer />
    </div>
  );
}
