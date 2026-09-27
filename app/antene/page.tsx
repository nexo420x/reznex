"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { prefetchContentTranslation, useContentTranslations } from "@/lib/use-content-translations";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import {
  Upload,
  Radio,
  MapPin,
  Plus,
  Search,
  Sparkles,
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

interface AntennaItem {
  id: string;
  user_id?: string;
  author_name: string;
  author_avatar?: string;
  title: string;
  slug: string;
  description: string;
  images: string[];
  location?: string;
  frequency?: string;
  band?: string;
  antenna_type?: string;
  likes_count?: number;
  created_at: string;
}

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

const premiumScrollReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 20 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 220, damping: 16, delay: customDelay },
  }),
};

// ─── BACKGROUND LOGO ────────────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-[#facc15]/10 blur-[160px] rounded-full" />
    </div>
  );
}

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "yellow",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 5,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "dark" | "white";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_25px_rgba(250,204,21,0.35)] border border-[#fde047]",
    dark: "bg-zinc-950 text-white font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.2)] border border-zinc-800",
    white: "bg-white/90 backdrop-blur-xl text-zinc-900 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-zinc-200/80",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none ${className}`}
    >
      <motion.div
        animate={{
          y: [-5, 5, -5],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg - 1, rotateDeg],
        }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.08, rotate: 0 }}
        className={`px-3.5 py-2 rounded-full text-xs flex items-center gap-2 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

function StrategicDisclaimerSection({ isEnglish }: { isEnglish: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-7xl mx-auto my-10 relative overflow-hidden rounded-3xl border-2 border-amber-400/40 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white p-6 sm:p-8 shadow-2xl shadow-zinc-950/20"
    >
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#facc15]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER DISCLAIMER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-[#facc15] shrink-0 shadow-inner">
            <StrategicDefenseProhibitedIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-black uppercase tracking-widest mb-1">
              <span>{isEnglish ? "Legal Notice & National Security" : "Notă Legală & Siguranță Națională"}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
              {isEnglish ? "Strictly Prohibited: Photographing or Publishing Strategic Sites" : "Strict Interzisă Fotografierea & Publicarea Obiectivelor Strategice"}
            </h2>
          </div>
        </div>

        <Link
          href="/terms"
          onClick={() => triggerHaptic("click")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] text-zinc-950 font-black text-xs transition-all shadow-md shrink-0"
        >
          <LegalTermsShieldIcon className="w-4 h-4 text-zinc-950" />
          <span>{isEnglish ? "Terms & Conditions" : "Termeni & Condiții"}</span>
        </Link>
      </div>

      {/* GRID INFORMAȚII EXPLICATIVE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 text-xs text-zinc-300 leading-relaxed font-medium">
        {/* BLOC 1: STRICT INTERZIS */}
        <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-rose-500/30 flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
            <StrategicDefenseProhibitedIcon className="w-5 h-5 text-rose-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-extrabold text-rose-300">
              {isEnglish ? "Strictly Prohibited: Military Bases & Protected Sites" : "Strict Interzis: Baze Militare & Obiective Protejate"}
            </h3>
            <p className="text-zinc-400">
              {isEnglish ? <>Photographing, filming, or publishing antennas, RF masts, radio navigation stations, or equipment at <strong>military units, defense bases, classified infrastructure, or the state’s strategic sites</strong> is strictly prohibited. Reznex does not encourage capturing or sharing this material in any way.</> : <>Este strict interzisă fotografierea, filmarea sau publicarea antenelor, pilonilor RF, stațiilor de radionavigație sau echipamentelor din cadrul <strong>unităților militare, bazelor de apărare, infrastructurilor clasificate sau obiectivelor strategice ale statului</strong>. Reznex nu încurajează sub nicio formă capturarea sau distribuirea acestor materiale.</>}
            </p>
          </div>
        </div>

        {/* BLOC 2: SCOP STRICT CIVIL & PUBLIC */}
        <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-emerald-500/30 flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <CivilianRadioAllowedIcon className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-extrabold text-emerald-300">
              Scop Permis: Obiective Civile & Radioamatorism Public
            </h3>
            <p className="text-zinc-400">
              {isEnglish ? <>This section is <strong>only for antennas and radio stations in public spaces, or personal amateur radio projects</strong> (portable SOTA/POTA stations, home-built Yagi/dipole antennas, QO-100 equipment, or civilian masts open to the public without legal restrictions).</> : <>Secțiunea este destinată <strong>exclusiv antenelor și stațiilor radio din spațiul public sau proiectelor personale de radioamatorism</strong> (stații portabile SOTA/POTA, antene Yagi/Dipol de casă, echipamente QO-100 sau piloni civili accesibili publicului larg fără restricții legale).</>}
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER DISCLAIMER */}
      <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-400">
        <div className="flex items-center gap-2">
          <LegalTermsShieldIcon className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            {isEnglish ? <>By accessing, browsing, or publishing an antenna in the Reznex community, you <strong>confirm that you accept the Terms of Use in full</strong> and are legally responsible for the content you post.</> : <>Prin accesarea, navigarea sau publicarea unei antene în comunitatea Reznex, <strong>confirmi că accepți integral Termenii și Condițiile de Utilizare</strong> și că ești direct responsabil legal pentru conținutul postat.</>}
          </span>
        </div>

        <Link
          href="/terms"
          className="text-amber-400 font-extrabold hover:underline underline-offset-4 shrink-0 flex items-center gap-1"
        >
          <span>{isEnglish ? "Full Terms" : "Termeni Integrali"}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function AntennasPage() {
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
        (item.band && item.band.toLowerCase().includes(q));

      if (activeTab === "all") return matchesSearch;
      if (activeTab === "vhf_uhf") {
        return matchesSearch && (item.band?.toLowerCase().includes("2m") || item.band?.toLowerCase().includes("70cm") || item.band?.toLowerCase().includes("vhf"));
      }
      if (activeTab === "hf") {
        return matchesSearch && (item.band?.toLowerCase().includes("hf") || item.band?.toLowerCase().includes("80m") || item.band?.toLowerCase().includes("20m") || item.band?.toLowerCase().includes("40m"));
      }
      if (activeTab === "satelit") {
        return matchesSearch && (item.band?.toLowerCase().includes("satelit") || item.antenna_type?.toLowerCase().includes("parabolic"));
      }
      return matchesSearch;
    });
  }, [localizedAntennas, activeTab, searchQuery]);

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        
        {/* HERO SECTION */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="text-center flex flex-col items-center relative mb-12 pt-4"
        >
          <ScatteredGlassBadge
            variant="yellow"
            className="-top-4 -left-2 sm:left-12 hidden sm:flex"
            rotateDeg={-5}
            delay={0.1}
          >
            <AntennaTowerIcon className="w-4 h-4 text-black" /> Radioamatorism &amp; RF
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-top-4 -right-2 sm:right-12 hidden sm:flex"
            rotateDeg={5}
            delay={0.2}
          >
            <Radio size={14} className="text-[#facc15]" /> {tr("Antene & Stații Live", "Live Antennas & Stations")}
          </ScatteredGlassBadge>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-widest shadow-md">
              <Sparkles size={13} className="text-[#facc15]" />
              <span>Reznex Radio Network</span>
            </div>

            <BookmarkButton
              variant="badge"
              item={{
                id: "antene-catalog-hub",
                title: tr("Catalog Antene & Stații Radio", "Antennas & Radio Stations Catalog"),
                category: "Radioamatorism",
                url: "/antene",
              }}
            />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 leading-[1.05] mb-4 max-w-4xl">
            {tr("Antene & Stații Radio.", "Antennas & Radio Stations.")} <br />
            Explicate &amp; Cartografiate{" "}
            <span className="bg-zinc-950 text-white px-4 py-0.5 rounded-2xl inline-block -rotate-1 border border-zinc-800 shadow-md">
              {tr("pe românește.", "made clear.")}
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-zinc-600 font-semibold leading-relaxed mb-8">
            {tr("Comunitatea makerilor și radioamatorilor din România. Publică antenele văzute de tine în teren, pilonii sau sistemul tău radio cu imagini și specificații tehnice.", "A community for makers and amateur radio enthusiasts. Share antennas you spot in the field, radio masts, or your own radio setup, complete with photos and technical specs.")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleOpenAddModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-xs sm:text-sm transition-all duration-300 shadow-[0_8px_25px_rgba(250,204,21,0.4)] hover:scale-105 active:scale-95 border border-[#eab308]"
            >
              <Plus size={18} className="stroke-[3]" />
              <span>{tr("Adaugă o Antenă Nouă", "Add an Antenna")}</span>
            </button>

            <Link
              href="/radio/repetoare"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zinc-950 hover:bg-zinc-900 text-white font-black text-xs sm:text-sm transition-all duration-300 shadow-md hover:scale-105 active:scale-95 border border-zinc-800"
            >
              <Radio size={16} className="text-[#facc15]" />
              <span>{tr("Hartă Repetoare Radio", "Radio Repeater Map")}</span>
            </Link>
          </div>
        </motion.section>

        {/* DISCLAIMER OBIECTIVE STRATEGICE */}
        <StrategicDisclaimerSection isEnglish={isEnglish} />

        {/* CONTROALE FILTRARE & CĂUTARE */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/80 p-3 sm:p-4 rounded-3xl border border-zinc-200/80 backdrop-blur-xl shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("all"); }}
                className={`px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "all"
                    ? "bg-zinc-950 text-white shadow-md"
                    : "bg-zinc-100 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/80"
                }`}
              >
                {tr("Toate", "All")} ({antennas.length})
              </button>

              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("vhf_uhf"); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "vhf_uhf"
                    ? "bg-zinc-950 text-white shadow-md"
                    : "bg-zinc-100 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/80"
                }`}
              >
                <span>2m &amp; 70cm (VHF/UHF)</span>
              </button>

              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("hf"); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "hf"
                    ? "bg-zinc-950 text-white shadow-md"
                    : "bg-zinc-100 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/80"
                }`}
              >
                <span>{tr("Benzi HF (Scurte)", "HF (Shortwave) Bands")}</span>
              </button>

              <button
                onClick={() => { triggerHaptic("click"); setActiveTab("satelit"); }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                  activeTab === "satelit"
                    ? "bg-zinc-950 text-white shadow-md"
                    : "bg-zinc-100 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/80"
                }`}
              >
                <span>{tr("Satelit QO-100", "QO-100 Satellite")}</span>
              </button>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr("Caută Yagi, Caraiman, QO-100...", "Search Yagi, Caraiman, QO-100...")}
                className="w-full bg-zinc-100/90 border border-zinc-200 rounded-full pl-10 pr-9 py-2 text-xs font-semibold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* GRID DE ANTENE (REZULTATE REALE) */}
        {isLoading ? (
          <div className="text-center py-20 bg-white/50 rounded-3xl border border-zinc-200">
            <div className="w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-bold text-zinc-500">{tr("Se încarcă antenele din comunitate...", "Loading antennas from the community...")}</p>
          </div>
        ) : filteredAntennas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredAntennas.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/80 hover:shadow-[0_12px_40px_rgba(251,146,60,0.12)] hover:-translate-y-1 overflow-hidden"
                >
                  <div>
                    <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 bg-zinc-100 border border-zinc-200/80">
                      {item.images[0] ? (
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-zinc-200 text-zinc-400 font-bold text-xs">
                          {tr("Fără Imagine", "No image")}
                        </div>
                      )}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        {item.band && (
                          <span className="px-2.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md text-[#facc15] text-[10px] font-black uppercase tracking-wider border border-zinc-800">
                            {item.band}
                          </span>
                        )}
                      </div>

                      <div className="absolute top-2.5 right-2.5">
                        <BookmarkButton
                          variant="icon"
                          item={{
                            id: item.id,
                            title: item.title,
                            category: item.band || "Radioamatorism",
                            url: `/antene/${item.slug}`,
                            icon: "antenna",
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Link
                        href={`/profile/${item.author_name || item.user_id}`}
                        className="flex items-center gap-2 text-xs font-extrabold text-zinc-700 hover:text-amber-600 transition-colors group/author min-w-0"
                        title={tr(`Vezi profilul lui ${item.author_name}`, `View ${item.author_name}'s profile`)}
                      >
                        {item.author_avatar ? (
                          <img
                            src={item.author_avatar}
                            alt={item.author_name}
                            className="w-5 h-5 rounded-full object-cover border border-zinc-200 shrink-0 group-hover/author:border-amber-400"
                          />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-zinc-950 text-[#facc15] font-black text-[9px] flex items-center justify-center border border-zinc-800 shrink-0">
                            {item.author_name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="truncate">{item.author_name}</span>
                      </Link>

                      <Link
                        href={`/profile/${item.author_name || item.user_id}`}
                        className="text-[10px] font-extrabold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-md transition-colors shrink-0"
                      >
                        {tr("Vezi Profil", "View profile")}
                      </Link>
                    </div>

                    <Link href={`/antene/${item.slug}`}>
                      <h3 className="text-base font-black text-zinc-950 group-hover:text-amber-600 transition-colors leading-snug mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-zinc-600 font-medium line-clamp-2 mb-4 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2 mt-auto">
                    {item.location ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 truncate max-w-[180px]">
                        <MapPin size={12} className="text-amber-500 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-zinc-400">{tr("Locație Nespecificată", "Location not specified")}</span>
                    )}

                    <Link
                      href={`/antene/${item.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-black text-xs transition-all group-hover:bg-[#facc15] group-hover:text-black"
                    >
                      <span>{tr("Detalii", "Details")}</span>
                      <ChevronRight size={13} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          /* CÂND NU EXISTĂ NICIO ANTENĂ PUBLICATĂ */
          <div className="text-center py-16 bg-white/80 rounded-3xl border border-zinc-200 shadow-sm backdrop-blur-md">
            <Radio size={40} className="mx-auto text-zinc-400 mb-3" />
            <h3 className="text-lg font-black text-zinc-900 mb-1">
              {searchQuery ? tr("Nicio antenă găsită", "No antennas found") : tr("Nu există nicio antenă publicată încă", "No antennas have been published yet")}
            </h3>
            <p className="text-xs text-zinc-500 mb-4 font-semibold max-w-sm mx-auto">
              {searchQuery
                ? tr(`Nu am găsit niciun rezultat pentru căutarea "${searchQuery}".`, `We couldn't find any results for "${searchQuery}".`)
                : tr("Fii primul radioamator din comunitate care își publică antena sau stația radio!", "Be the first in the community to share an antenna or radio station!")}
            </p>
            {searchQuery ? (
              <button
                onClick={() => { setSearchQuery(""); setActiveTab("all"); }}
                className="px-4 py-2 bg-zinc-950 text-white text-xs font-black rounded-full shadow-md"
              >
                {tr("Resetează Căutarea", "Clear search")}
              </button>
            ) : (
              <button
                onClick={handleOpenAddModal}
                className="px-5 py-2.5 bg-[#facc15] hover:bg-[#ebd024] text-black text-xs font-black rounded-full shadow-md border border-[#eab308]"
              >
                + {tr("Adaugă Prima Antenă", "Add the first antenna")}
              </button>
            )}
          </div>
        )}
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
              className="relative w-full max-w-md rounded-3xl border border-zinc-200 bg-white text-zinc-900 p-6 sm:p-8 shadow-2xl z-10 text-center space-y-5 my-auto"
            >
              <button
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 text-zinc-400 hover:text-zinc-950 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-[#facc15]/20 border border-[#facc15]/40 text-black flex items-center justify-center mx-auto shadow-sm">
                <Lock size={26} className="text-amber-600 stroke-[2.2]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black text-zinc-950">
                  {tr("Autentificare Necesară", "Sign-in required")}
                </h3>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  {tr("Pentru a publica o antenă sau un sistem radio în comunitatea Reznex, trebuie să fii autentificat în contul tău.", "Sign in to your Reznex account to publish an antenna or radio setup in the community.")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setShowAuthModal(false)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-white font-black text-xs transition-all shadow-md"
                >
                  <LogIn size={15} />
                  <span>{tr("Autentificare", "Sign in")}</span>
                </Link>

                <Link
                  href="/register"
                  onClick={() => setShowAuthModal(false)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-xs transition-all shadow-md border border-[#eab308]"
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
              className="relative w-full max-w-2xl rounded-3xl border border-zinc-200 bg-white text-zinc-900 p-6 sm:p-8 shadow-2xl z-10 space-y-6 my-auto max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#facc15]/20 border border-[#facc15]/40 text-black flex items-center justify-center shadow-xs">
                    <AntennaTowerIcon className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-zinc-950">{tr("Adaugă o Antenă / Stație Radio", "Add an Antenna / Radio Station")}</h3>
                    <p className="text-[11px] font-semibold text-zinc-500">{tr("Publică specificațiile în comunitatea Reznex", "Share its specs with the Reznex community")}</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 rounded-full bg-zinc-100 text-zinc-400 hover:text-zinc-950 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmitAntenna} className="space-y-4">
                {/* BANNER AVERTISMENT DE SECURITATE */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300/80 text-amber-950 text-xs flex items-start gap-3">
                  <StrategicDefenseProhibitedIcon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-extrabold text-amber-950">{tr("Atenție: Strict Interzisă Postarea Obiectivelor Militare / Strategice!", "Warning: Posting Military or Strategic Sites Is Strictly Prohibited!")}</p>
                    <p className="text-[11px] text-amber-800 font-semibold leading-relaxed">
                      {tr("Postează doar antene civile și proiecte de radioamatorism din spațiul public. Fotografierea sau publicarea echipamentelor din cadrul unităților militare, bazelor de apărare sau obiectivelor strategice ale statului este strict interzisă.", "Only post civilian antennas and amateur radio projects from public spaces. Photographing or sharing equipment at military units, defense bases, or strategic state sites is strictly prohibited.")}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-zinc-900 mb-1.5">
                    {tr("Titlu Antenă / Stație", "Antenna / Station Title")} <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={tr("ex: Antenă Yagi 5 Elemente 2m pe Vârful Caraiman", "e.g. 5-element 2 m Yagi antenna on Mount Caraiman")}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-zinc-900 mb-1.5">
                    {tr("Descriere Detaliată", "Detailed Description")} <span className="text-amber-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={tr("Descrie tipul antenei, câștigul dBi, modul de operare, înălțimea pilonului sau experiența din teren...", "Describe the antenna type, gain in dBi, operating mode, mast height, or how it performs in the field...")}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all leading-relaxed"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-black text-zinc-900">
                    {tr("Poze Antenă / Stație", "Antenna / Station Photos")} <span className="text-amber-600">*</span>
                  </label>

                  <label
                    htmlFor="antenna-photo-upload"
                    className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-amber-300 hover:border-amber-500 rounded-3xl bg-amber-50/40 hover:bg-amber-50/80 cursor-pointer transition-all text-center group shadow-xs"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#facc15]/20 border border-[#facc15]/50 flex items-center justify-center text-amber-700 mb-2 group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <p className="text-xs font-black text-zinc-900 mb-0.5">
                      {isUploading ? tr("Se încarcă pozele...", "Uploading photos...") : tr("Apasă aici pentru a încarca poze din galerie sau cameră", "Tap to choose photos from your gallery or camera")}
                    </p>
                    <p className="text-[11px] font-semibold text-zinc-500">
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
                        <span className="text-[11px] font-extrabold text-zinc-600 uppercase tracking-wider">
                          {tr("Poze selectate", "Selected photos")} ({imagesList.length}):
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {imagesList.map((img, idx) => (
                          <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-zinc-900 group">
                            <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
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
                    <summary className="text-[11px] font-bold text-zinc-400 hover:text-zinc-700 cursor-pointer list-none flex items-center gap-1">
                      <span>{tr("+ Sau adaugă prin link URL extern", "+ Or add an external image URL")}</span>
                    </summary>
                    <div className="flex gap-2 mt-2">
                      <input
                        type="url"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        placeholder={tr("https://... link extern poza", "https://... external image URL")}
                        className="flex-1 bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                      />
                      <button
                        type="button"
                        onClick={handleAddImageUrl}
                        className="px-4 py-2 rounded-2xl bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-colors"
                      >
                        {tr("Adaugă", "Add")}
                      </button>
                    </div>
                  </details>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Amplasare / Locație (Opțională)", "Location (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={tr("ex: Vârful Caraiman / Cluj-Napoca", "e.g. Mount Caraiman / Cluj-Napoca")}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Frecvență de Operare (Opțională)", "Operating Frequency (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      placeholder="ex: 144 - 146 MHz"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Banda de Operare (Opțională)", "Operating Band (Optional)")}
                    </label>
                    <input
                      type="text"
                      value={band}
                      onChange={(e) => setBand(e.target.value)}
                      placeholder="ex: 2m (VHF) / 70cm (UHF) / HF"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-zinc-900 mb-1.5">
                      {tr("Tip Antenă (Opțională)", "Antenna Type (Optional)")}
                    </label>
                    <select
                      value={antennaType}
                      onChange={(e) => setAntennaType(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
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

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-2.5 rounded-full text-xs font-extrabold text-zinc-600 hover:bg-zinc-100 transition-colors"
                  >
                    {tr("Renunță", "Cancel")}
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-xs transition-all shadow-md active:scale-95 border border-[#eab308] disabled:opacity-50"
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
  );
}
