"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import AntennaCard from "@/components/antennas/AntennaCard";
import HeroTraces from "@/components/HeroTraces";
import type { AntennaItem } from "@/data/antennas-data";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { prefetchContentTranslation, useContentTranslations } from "@/lib/use-content-translations";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import {
  Upload,
  Radio,
  Plus,
  Search,
  X,
  Lock,
  LogIn,
  UserPlus,
  Check,
  ChevronRight,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── INTERFAȚĂ DATE ─────────────────────────────────────────────────────────

// ─── ICONIȚE SVG CUSTOMIZATE ────────────────────────────────────────────────

function AntennaTowerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="M7 9l5-5 5 5" />
      <path d="M4 15l8-8 8 8" />
      <path d="M2 21l10-10 10 10" />
    </svg>
  );
}

function StrategicDefenseProhibitedIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M4.93 4.93l14.14 14.14" />
    </svg>
  );
}

function CivilianRadioAllowedIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LegalTermsShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// ─── ANIMAȚII STIL REZNEX ──────────────────────────────────────────────────

function StrategicDisclaimerSection({ isEnglish }: { isEnglish: boolean }) {
  return (
    <section aria-labelledby="antenna-legal-title"
      className="mt-16 rounded-[28px] bg-[#f5f5f7] dark:bg-[#18181b] p-5 text-zinc-700 sm:mt-24 sm:p-8 dark:text-zinc-200"
    >
      {/* HEADER DISCLAIMER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-white/[0.08]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-800 shrink-0 shadow-inner dark:text-amber-300 ">
            <StrategicDefenseProhibitedIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-800 text-[10px] font-semibold uppercase tracking-widest mb-1 dark:text-amber-300 ">
              <span>{isEnglish ? "Legal Notice & National Security" : "Notă Legală & Siguranță Națională"}</span>
            </div>
            <h2 id="antenna-legal-title" className="text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white tracking-tight">
              {isEnglish ? "Strictly Prohibited: Photographing or Publishing Strategic Sites" : "Strict Interzisă Fotografierea & Publicarea Obiectivelor Strategice"}
            </h2>
          </div>
        </div>

        <Link
          href="/terms"
          onClick={() => triggerHaptic("click")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] text-zinc-950 font-semibold text-xs transition-all shadow-md shrink-0"
        >
          <LegalTermsShieldIcon className="w-4 h-4 text-zinc-950 dark:text-white" />
          <span>{isEnglish ? "Terms & Conditions" : "Termeni & Condiții"}</span>
        </Link>
      </div>

      {/* GRID INFORMAȚII EXPLICATIVE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
        {/* BLOC 1: STRICT INTERZIS */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121215]/80 border border-white flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-zinc-800 flex items-center justify-center shrink-0 mt-0.5 dark:text-zinc-200">
            <StrategicDefenseProhibitedIcon className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {isEnglish ? "Strictly Prohibited: Military Bases & Protected Sites" : "Strict Interzis: Baze Militare & Obiective Protejate"}
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400">
              {isEnglish ? <>Photographing, filming, or publishing antennas, RF masts, radio navigation stations, or equipment at <strong>military units, defense bases, classified infrastructure, or the state’s strategic sites</strong> is strictly prohibited. Reznex does not encourage capturing or sharing this material in any way.</> : <>Este strict interzisă fotografierea, filmarea sau publicarea antenelor, pilonilor RF, stațiilor de radionavigație sau echipamentelor din cadrul <strong>unităților militare, bazelor de apărare, infrastructurilor clasificate sau obiectivelor strategice ale statului</strong>. Reznex nu încurajează sub nicio formă capturarea sau distribuirea acestor materiale.</>}
            </p>
          </div>
        </div>

        {/* BLOC 2: SCOP STRICT CIVIL & PUBLIC */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121215]/80 border border-white flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-zinc-800 flex items-center justify-center shrink-0 mt-0.5 dark:text-zinc-200">
            <CivilianRadioAllowedIcon className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {isEnglish ? "Permitted: civilian sites and public amateur radio" : "Scop permis: obiective civile și radioamatorism public"}
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400">
              {isEnglish ? <>This section is <strong>only for antennas and radio stations in public spaces, or personal amateur radio projects</strong> (portable SOTA/POTA stations, home-built Yagi/dipole antennas, QO-100 equipment, or civilian masts open to the public without legal restrictions).</> : <>Secțiunea este destinată <strong>exclusiv antenelor și stațiilor radio din spațiul public sau proiectelor personale de radioamatorism</strong> (stații portabile SOTA/POTA, antene Yagi/Dipol de casă, echipamente QO-100 sau piloni civili accesibili publicului larg fără restricții legale).</>}
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER DISCLAIMER */}
      <div className="pt-4 border-t border-zinc-200 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <LegalTermsShieldIcon className="w-4 h-4 text-amber-800 shrink-0 dark:text-amber-300 " />
          <span>
            {isEnglish ? <>By accessing, browsing, or publishing an antenna in the Reznex community, you <strong>confirm that you accept the Terms of Use in full</strong> and are legally responsible for the content you post.</> : <>Prin accesarea, navigarea sau publicarea unei antene în comunitatea Reznex, <strong>confirmi că accepți integral Termenii și Condițiile de Utilizare</strong> și că ești direct responsabil legal pentru conținutul postat.</>}
          </span>
        </div>

        <Link
          href="/terms"
          className="text-amber-800 font-semibold hover:underline underline-offset-4 shrink-0 flex items-center gap-1 dark:text-amber-300 "
        >
          <span>{isEnglish ? "Full Terms" : "Termeni Integrali"}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}

export default function AntennasPage() {
  const t = useTranslations();
  const { user } = useAuth();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const tr = (romanian: string, english: string) => isEnglish ? english : romanian;
  const toast = useToast();

  const [antennas, setAntennas] = useState<AntennaItem[]>([]);
  const contentTranslations = useContentTranslations("antennas", antennas.map((item) => item.id), locale);
  const localizedAntennas = useMemo(() => antennas.map((item) => ({
    ...item,
    title: contentTranslations[item.id]?.title || item.title,
    description: contentTranslations[item.id]?.description || item.description,
    location: contentTranslations[item.id]?.location || item.location,
    antenna_type: contentTranslations[item.id]?.antenna_type || item.antenna_type,
  })), [antennas, contentTranslations]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modale
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Formular Adăugare
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [imagesList, setImagesList] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [frequency, setFrequency] = useState("");
  const [band, setBand] = useState("");
  const [antennaType, setAntennaType] = useState("Yagi Directivă");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Încărcare din Supabase
  useEffect(() => {
    async function loadAntennas() {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from("antennas")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && data && data.length > 0) {
          const userIds = Array.from(
            new Set(data.map((d: any) => d.user_id).filter(Boolean))
          );

          let profilesMap: Record<string, { username?: string; avatar_url?: string }> = {};
          if (userIds.length > 0) {
            const { data: profilesData } = await supabase
              .from("public_profiles")
              .select("id, username, avatar_url")
              .in("id", userIds);

            if (profilesData) {
              profilesData.forEach((p: any) => {
                profilesMap[p.id] = p;
              });
            }
          }

          const dbItems: AntennaItem[] = data.map((d: any) => {
            const prof = d.user_id ? profilesMap[d.user_id] : null;
            const authorName = prof?.username || d.author_name || "Membru Reznex";
            const authorAvatar = prof?.avatar_url || d.author_avatar || "";

            return {
              id: d.id,
              user_id: d.user_id,
              author_name: authorName,
              author_avatar: authorAvatar,
              title: d.title,
              slug: d.slug,
              description: d.description,
              images: Array.isArray(d.images) && d.images.length > 0 ? d.images : [],
              location: d.location || "",
              frequency: d.frequency || "",
              band: d.band || "",
              antenna_type: d.antenna_type || "",
              likes_count: d.likes_count || 0,
              created_at: d.created_at,
            };
          });
          setAntennas(dbItems);
        } else {
          setAntennas([]);
        }
      } catch (e) {
        setAntennas([]);
      } finally {
        setIsLoading(false);
      }
    }
    loadAntennas();
  }, []);

  const handleOpenAddModal = () => {
    triggerHaptic("click");
    if (!user) {
      setShowAuthModal(true);
    } else {
      setShowAddModal(true);
    }
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    triggerHaptic("click");

    const newImages: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      const base64Url = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      try {
        const fileExt = file.name.split(".").pop() || "jpg";
        const fileName = `${user?.id || "anon"}/ant-${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const { data, error } = await uploadVerifiedFile("antennas", fileName, file, { cacheControl: "3600", upsert: true });

        if (!error && data) {
          const { data: publicUrlData } = supabase.storage.from("antennas").getPublicUrl(fileName);
          if (publicUrlData?.publicUrl) {
            newImages.push(publicUrlData.publicUrl);
            continue;
          }
        }
      } catch (e) {
        // Fallback base64
      }

      newImages.push(base64Url);
    }

    setImagesList((prev) => [...prev, ...newImages]);
    setIsUploading(false);
    toast.success(tr("Foto încărcat cu succes!", "Photo uploaded!"), `${files.length} ${files.length === 1 ? tr("imagine adăugată", "image added") : tr("imagini adăugate", "images added")}.`);
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImagesList((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput("");
    triggerHaptic("click");
  };

  const handleRemoveImage = (index: number) => {
    setImagesList((prev) => prev.filter((_, i) => i !== index));
    triggerHaptic("click");
  };

  const generateSlug = (text: string) => {
    const clean = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const uniqueHash = Math.random().toString(36).substring(2, 7);
    return `${clean}-${uniqueHash}`;
  };

  const handleSubmitAntenna = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error(tr("Eroare Formular", "Form error"), tr("Titlul și descrierea sunt obligatorii!", "Title and description are required."));
      return;
    }

    const finalImages = imagesList.length > 0
      ? imagesList
      : imageUrlInput.trim() ? [imageUrlInput.trim()] : [];

    if (finalImages.length === 0) {
      toast.error(tr("Foto Obligatoriu", "Photo required"), tr("Te rugăm să încarci cel puțin o poză cu antena sau stația ta!", "Please upload at least one photo of your antenna or radio station."));
      return;
    }

    setIsSubmitting(true);
    triggerHaptic("send");

    let authorName = user?.email?.split("@")[0] || "Membru Reznex";
    let authorAvatar = "";

    if (user?.id) {
      const { data: prof } = await supabase
        .from("public_profiles")
        .select("username, avatar_url")
        .eq("id", user.id)
        .maybeSingle();

      if (prof?.username) authorName = prof.username;
      if (prof?.avatar_url) authorAvatar = prof.avatar_url;
    }

    const slug = generateSlug(title);

    const newAntenna: AntennaItem = {
      id: `ant-${Date.now()}`,
      user_id: user?.id,
      author_name: authorName,
      author_avatar: authorAvatar,
      title: title.trim(),
      slug: slug,
      description: description.trim(),
      images: finalImages,
      location: location.trim() || undefined,
      frequency: frequency.trim() || undefined,
      band: band.trim() || undefined,
      antenna_type: antennaType || undefined,
      likes_count: 0,
      created_at: new Date().toISOString(),
    };

    try {
      const { data: savedAntenna } = await supabase.from("antennas").insert({
        user_id: user?.id,
        author_name: authorName,
        author_avatar: authorAvatar,
        title: title.trim(),
        slug: slug,
        description: description.trim(),
        images: finalImages,
        location: location.trim() || null,
        frequency: frequency.trim() || null,
        band: band.trim() || null,
        antenna_type: antennaType || null,
      }).select("id").single();
      if (savedAntenna?.id) void prefetchContentTranslation("antennas", savedAntenna.id);
    } catch (e) {
      // Fallback local
    }

    setAntennas((prev) => [newAntenna, ...prev]);
    setIsSubmitting(false);
    setShowAddModal(false);

    setTitle("");
    setDescription("");
    setImageUrlInput("");
    setImagesList([]);
    setLocation("");
    setFrequency("");
    setBand("");

    toast.success(
      tr("Antenă Publicată! 📡", "Antenna published! 📡"),
      tr(`„${newAntenna.title}” a fost adăugată cu succes în catalogul Reznex.`, `“${newAntenna.title}” was added to the Reznex catalog.`)
    );
  };

  const filteredAntennas = useMemo(() => {
    return localizedAntennas.filter((item) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.location && item.location.toLowerCase().includes(q)) ||
        (item.band && item.band.toLowerCase().includes(q)) ||
        (item.frequency && item.frequency.toLowerCase().includes(q)) ||
        (item.antenna_type && item.antenna_type.toLowerCase().includes(q));

      if (activeTab === "all") return matchesSearch;
      if (activeTab === "vhf_uhf") {
        return matchesSearch && (item.band?.toLowerCase().includes("2m") || item.band?.toLowerCase().includes("70cm") || item.band?.toLowerCase().includes("vhf") || item.band?.toLowerCase().includes("uhf"));
      }
      if (activeTab === "hf") {
        return matchesSearch && (item.band?.toLowerCase().includes("hf") || item.band?.toLowerCase().includes("80m") || item.band?.toLowerCase().includes("20m") || item.band?.toLowerCase().includes("40m"));
      }
      if (activeTab === "satelit") {
        return matchesSearch && (item.band?.toLowerCase().includes("satelit") || item.band?.toLowerCase().includes("satellite") || item.band?.toLowerCase().includes("qo-100") || item.antenna_type?.toLowerCase().includes("satellite") || item.antenna_type?.toLowerCase().includes("parabolic"));
      }
      return matchesSearch;
    });
  }, [localizedAntennas, activeTab, searchQuery]);

  return (
    <MotionConfig reducedMotion="user">
    <div className={`${inter.variable} min-h-screen bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white dark:text-white font-sans antialiased selection:bg-[#facc15] selection:text-black flex flex-col overflow-x-clip`}>
      <Navbar />
      <main className="flex-1 pb-20">
        <section className="relative isolate overflow-hidden px-5 pb-10 pt-16 text-center sm:px-8 sm:pb-16 sm:pt-24">
          <HeroTraces />
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            <p className="mb-5 flex items-center gap-2 text-xs font-medium tracking-[.12em] text-zinc-500 uppercase dark:text-zinc-400"><Radio className="h-4 w-4" aria-hidden="true" />Reznex Radio Network</p>
            <h1 className="text-[clamp(2.25rem,6.5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-.035em] text-balance">
              {t("antennas.heroTitle", "Antene. Stații. Conexiuni.")}
            </h1>
            <p className="mt-5 max-w-[38rem] text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-6 sm:text-xl">
              {t("antennas.heroIntro", "Din atelier până în teren. Descoperă antene și configurații radio, vezi cum sunt construite și împărtășește propriul sistem cu comunitatea.")}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
              <button onClick={handleOpenAddModal} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 active:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900">
                <Plus className="h-4 w-4 text-[#facc15]" aria-hidden="true" />{t("antennas.shareSetup", "Publică o antenă")}
              </button>
              <Link href="/radio/repetoare" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] px-6 py-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800">
                {tr("Repetoare radio", "Radio repeaters")}<ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <section aria-label={t("antennas.catalog", "Catalogul comunității")}>
            <div className="mx-auto mb-8 max-w-3xl space-y-5 sm:mb-10">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
                <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={t("antennas.search", "Caută antene")}
                  placeholder={tr("Caută antene, frecvențe, locații…", "Search antennas, frequencies, locations…")}
                  className="h-12 w-full rounded-full border border-transparent bg-[#f5f5f7] dark:bg-[#18181b] pl-12 pr-5 text-base text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:placeholder:text-zinc-400" />
              </div>
              <div role="group" aria-label={t("antennas.filterBands", "Filtrează după bandă")} className="flex gap-2 overflow-x-auto pb-1 sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {[
                  { id: "all", label: tr("Toate", "All") },
                  { id: "vhf_uhf", label: "VHF / UHF" },
                  { id: "hf", label: "HF" },
                  { id: "satelit", label: tr("Satelit", "Satellite") },
                ].map((tab) => <button key={tab.id} aria-pressed={activeTab === tab.id} onClick={() => { triggerHaptic("click"); setActiveTab(tab.id); }} className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${activeTab === tab.id ? "bg-zinc-950 text-white" : "bg-[#f5f5f7] dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 "}`}>{tab.label}</button>)}
              </div>
              <p role="status" className="text-center text-xs text-zinc-500 dark:text-zinc-400">{isLoading ? tr("Se încarcă antenele…", "Loading antennas…") : `${filteredAntennas.length} ${t("antennas.results", "antene și stații radio")}`}</p>
            </div>
            {isLoading ? (
              <div aria-hidden="true" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((index) => <div key={index} className="h-36 animate-pulse rounded-[28px] bg-[#f5f5f7] dark:bg-[#18181b] motion-reduce:animate-none sm:h-96" />)}
              </div>
            ) : filteredAntennas.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {filteredAntennas.map((item) => <AntennaCard key={item.id} item={item} />)}
              </div>
            ) : (
              <div className="rounded-[28px] bg-[#f5f5f7] dark:bg-[#18181b] px-6 py-14 text-center">
                <Radio className="mx-auto mb-4 h-8 w-8 text-zinc-400" aria-hidden="true" />
                <h2 className="text-xl font-semibold tracking-tight">{searchQuery || activeTab !== "all" ? tr("Nicio antenă găsită", "No antennas found") : tr("Prima antenă poate fi a ta.", "The first antenna could be yours.")}</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{searchQuery || activeTab !== "all" ? tr("Încearcă altă căutare sau alege o altă bandă.", "Try another search or choose a different band.") : tr("Adaugă fotografii, specificații și povestea configurației tale radio.", "Share photos, specifications, and the story behind your radio setup.")}</p>
                <button onClick={searchQuery || activeTab !== "all" ? () => { setSearchQuery(""); setActiveTab("all"); } : handleOpenAddModal} className="mt-6 min-h-11 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800">{searchQuery || activeTab !== "all" ? tr("Resetează filtrele", "Reset filters") : t("antennas.shareSetup", "Publică o antenă")}</button>
              </div>
            )}
          </section>
          <StrategicDisclaimerSection isEnglish={isEnglish} />
        </div>
      </main>

      {/* MODAL AUTH */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAuthModal(false)}
              className="fixed inset-0 bg-zinc-950/50 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] text-zinc-900 dark:text-white p-6 sm:p-8 shadow-2xl z-10 text-center space-y-5 my-auto"
            >
              <button
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 text-zinc-400 hover:text-zinc-950 dark:text-white transition-colors dark:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X size={18} />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-[#facc15]/20 border border-[#facc15]/40 text-black dark:text-amber-300 flex items-center justify-center mx-auto shadow-sm">
                <Lock size={26} className="text-amber-600 stroke-[2.2] dark:text-amber-300 " />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">
                  {tr("Autentificare Necesară", "Sign-in required")}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Pentru a publica o antenă sau un sistem radio în comunitatea Reznex, trebuie să fii autentificat în contul tău.", "Sign in to your Reznex account to publish an antenna or radio setup in the community.")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setShowAuthModal(false)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-white font-semibold text-xs transition-all shadow-md"
                >
                  <LogIn size={15} />
                  <span>{tr("Autentificare", "Sign in")}</span>
                </Link>

                <Link
                  href="/register"
                  onClick={() => setShowAuthModal(false)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] text-black font-semibold text-xs transition-all shadow-md border border-[#eab308]"
                >
                  <UserPlus size={15} />
                  <span>{tr("Înregistrare", "Create account")}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL ADĂUGARE ANTENĂ */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="fixed inset-0 bg-zinc-950/50 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] text-zinc-900 dark:text-white p-6 sm:p-8 shadow-2xl z-10 space-y-6 my-auto max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#facc15]/20 border border-[#facc15]/40 text-black dark:text-amber-300 flex items-center justify-center shadow-xs">
                    <AntennaTowerIcon className="w-5 h-5 text-amber-700 dark:text-amber-300 " />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">{tr("Adaugă o Antenă / Stație Radio", "Add an Antenna / Radio Station")}</h3>
                    <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">{tr("Publică specificațiile în comunitatea Reznex", "Share its specs with the Reznex community")}</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 rounded-full bg-zinc-100 text-zinc-400 hover:text-zinc-950 dark:text-white transition-colors dark:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmitAntenna} className="space-y-4">
                {/* BANNER AVERTISMENT DE SECURITATE */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300/80 text-amber-950 text-xs flex items-start gap-3 dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
                  <StrategicDefenseProhibitedIcon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5 dark:text-amber-300 " />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-amber-950 dark:text-amber-300 ">{tr("Atenție: Strict Interzisă Postarea Obiectivelor Militare / Strategice!", "Warning: Posting Military or Strategic Sites Is Strictly Prohibited!")}</p>
                    <p className="text-[11px] text-amber-800 font-semibold leading-relaxed dark:text-amber-300 ">
                      {tr("Postează doar antene civile și proiecte de radioamatorism din spațiul public. Fotografierea sau publicarea echipamentelor din cadrul unităților militare, bazelor de apărare sau obiectivelor strategice ale statului este strict interzisă.", "Only post civilian antennas and amateur radio projects from public spaces. Photographing or sharing equipment at military units, defense bases, or strategic state sites is strictly prohibited.")}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                    {tr("Titlu Antenă / Stație", "Antenna / Station Title")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={tr("ex: Antenă Yagi 5 Elemente 2m pe Vârful Caraiman", "e.g. 5-element 2 m Yagi antenna on Mount Caraiman")}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                    {tr("Descriere Detaliată", "Detailed Description")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={tr("Descrie tipul antenei, câștigul dBi, modul de operare, înălțimea pilonului sau experiența din teren...", "Describe the antenna type, gain in dBi, operating mode, mast height, or how it performs in the field...")}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all leading-relaxed"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                    {tr("Poze Antenă / Stație", "Antenna / Station Photos")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>

                  <label
                    htmlFor="antenna-photo-upload"
                    className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-amber-300 hover:border-amber-500 rounded-3xl bg-amber-50/40 hover:bg-amber-50/80 cursor-pointer transition-all text-center group shadow-xs dark:border-amber-400/25 dark:bg-amber-950/30 dark:hover:bg-amber-950/30 "
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#facc15]/20 border border-[#facc15]/50 flex items-center justify-center text-amber-700 mb-2 group-hover:scale-110 transition-transform dark:text-amber-300 ">
                      <Upload className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 mb-0.5">
                      {isUploading ? tr("Se încarcă pozele...", "Uploading photos...") : tr("Apasă aici pentru a încarca poze din galerie sau cameră", "Tap to choose photos from your gallery or camera")}
                    </p>
                    <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                      {tr("Poți selecta una sau mai multe imagini direct de pe telefon sau PC", "Choose one or more images from your phone or computer")}
                    </p>
                    <input
                      id="antenna-photo-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleFileUpload(e.target.files)}
                      className="hidden"
                    />
                  </label>

                  {imagesList.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                          {tr("Poze selectate", "Selected photos")} ({imagesList.length}):
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {imagesList.map((img, idx) => (
                          <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] shadow-xs bg-zinc-900 group">
                            <img src={img} alt={`${tr("Fotografie", "Photo")} ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(idx)}
                              className="absolute top-1 right-1 p-1 bg-black/75 hover:bg-red-600 text-white rounded-full transition-colors backdrop-blur-xs"
                              title={tr("Șterge poza", "Remove photo")}
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <details className="mt-2 group">
                    <summary className="text-[11px] font-bold text-zinc-400 hover:text-zinc-700 cursor-pointer list-none flex items-center gap-1 dark:hover:text-zinc-200">
                      <span>{tr("+ Sau adaugă prin link URL extern", "+ Or add an external image URL")}</span>
                    </summary>
                    <div className="flex gap-2 mt-2">
                      <input
                        type="url"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        placeholder={tr("https://... link extern poza", "https://... external image URL")}
                        className="flex-1 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                      />
                      <button
                        type="button"
                        onClick={handleAddImageUrl}
                        className="px-4 py-2 rounded-2xl bg-zinc-950 text-white font-semibold text-xs hover:bg-zinc-800 transition-colors"
                      >
                        {tr("Adaugă", "Add")}
                      </button>
                    </div>
                  </details>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Amplasare / Locație (Opțională)", "Location (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={tr("ex: Vârful Caraiman / Cluj-Napoca", "e.g. Mount Caraiman / Cluj-Napoca")}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Frecvență de Operare (Opțională)", "Operating Frequency (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      placeholder={tr("ex: 144 - 146 MHz", "e.g. 144–146 MHz")}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Banda de Operare (Opțională)", "Operating Band (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={band}
                      onChange={(e) => setBand(e.target.value)}
                      placeholder={tr("ex: 2m (VHF) / 70cm (UHF) / HF", "e.g. 2 m (VHF) / 70 cm (UHF) / HF")}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200 dark:text-zinc-200 mb-1.5">
                      {tr("Tip Antenă (Opțională)", "Antenna Type (Optional)")}
                    </label>
                    <select
                      value={antennaType}
                      onChange={(e) => setAntennaType(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    >
                      <option value="Yagi Directivă">{tr("Yagi Directivă", "Directional Yagi")}</option>
                      <option value="Dipol Filar">{tr("Dipol Filar", "Wire Dipole")}</option>
                      <option value="Verticală / Piatra">{tr("Verticală / Ground Plane", "Vertical / Ground Plane")}</option>
                      <option value="Parabolică Satelit">{tr("Parabolică Satelit", "Satellite Dish")}</option>
                      <option value="Magnetic Loop">Magnetic Loop</option>
                      <option value="Stație Fixă Pilon">{tr("Stație Fixă Pilon", "Fixed Mast Station")}</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-end gap-3 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-2.5 rounded-full text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 transition-colors dark:hover:bg-zinc-800"
                  >
                    {tr("Renunță", "Cancel")}
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#facc15] hover:bg-[#ebd024] text-black font-semibold text-xs transition-all shadow-md active:scale-95 border border-[#eab308] disabled:opacity-50"
                  >
                    <Check size={16} className="stroke-[3]" />
                    <span>{isSubmitting ? tr("Se publică...", "Publishing...") : tr("Publică Antena", "Publish Antenna")}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
    </MotionConfig>
  );
}
