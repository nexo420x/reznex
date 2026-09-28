"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Radio,
  Cpu,
  Clock,
  ChevronRight,
  Unlock,
  Zap,
  Sparkles,
  Search,
  Lock,
  AlertTriangle,
  Scale,
  FileText,
  CreditCard,
  Smartphone,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații & Floating Badges ──────────────────────────────────────────────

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

const staggerCascade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const cardPopAnim: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.95, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 140, damping: 16 },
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

// ─── Background Logo Reznex ──────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 140, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      {/* Glow violet specific RFID / Wireless */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#a855f7]/10 blur-[160px] rounded-full" />
    </div>
  );
}

// ─── Badge Sticlă Plutitoare ──────────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "dark",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 5,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "purple" | "glass" | "dark";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    purple: "bg-[#a855f7] text-white font-extrabold shadow-[0_10px_30px_rgba(168,85,247,0.35)] border border-[#c084fc]",
    glass: "bg-white/90 backdrop-blur-xl text-zinc-950 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white",
    dark: "bg-zinc-950 text-white font-extrabold shadow-[0_12px_35px_rgba(0,0,0,0.4)] border border-zinc-800",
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

// ─── Structura Lecțiilor RFID ──────────────────────────────────────────────

export interface RfidLesson {
  id: string;
  slug: string;
  title: string;
  category: "fundamente" | "clonare" | "nfc" | "securitate";
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: "Ușor" | "Mediu" | "Avansat";
}

export const RFID_LESSONS_DATA: RfidLesson[] = [
  {
    id: "1",
    slug: "introducere-rfid-nfc",
    title: "Ce este RFID vs. NFC?",
    category: "fundamente",
    categoryLabel: "Fundamente Radio",
    analogy: "RFID este ca un difuzor care strigă un cod, în timp ce NFC este o șoaptă secretă doar când ești lipit de receptor.",
    unlockedSkill: "Înțelegi frecvențele (125kHz vs 13.56MHz) și de ce cardul de interfon funcționează diferit de cel bancar.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "2",
    slug: "cum-functioneaza-tagurile",
    title: "Cum funcționează o cartelă fără baterie?",
    category: "fundamente",
    categoryLabel: "Fundamente Radio",
    analogy: "O cartelă este un micro-sistem pasiv alimentat prin inducție magnetică – cititorul îi dă curent din aer.",
    unlockedSkill: "Descoperi antenele liniare, cipul intern și modul în care se transmit datele prin modulație de sarcină.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
  {
    id: "3",
    slug: "clonare-interfon-125khz",
    title: "Anatomia Clonării: Cartelele de Interfon (125kHz)",
    category: "clonare",
    categoryLabel: "Clonare & Atacuri",
    analogy: "Ca o cheie din plastilină: cipul EM4100 își strigă ID-ul necriptat oricui ascultă.",
    unlockedSkill: "Înveți cum funcționează cititoarele portabile, tagurile retransmisibile T5577 și de ce 125kHz nu oferă securitate.",
    durationMinutes: 7,
    difficulty: "Mediu",
  },
  {
    id: "4",
    slug: "mifare-classic-vulnerabilitati",
    title: "Mifare Classic & Atacul Nested/DarkSide",
    category: "clonare",
    categoryLabel: "Clonare & Atacuri",
    analogy: "Un seif cu un cifru vechi unde poți ghici combinația ascultând ticăitul mecanismului.",
    unlockedSkill: "Descoperi cum se sparg cheile Crypto1 utilizând vulnerabilitățile din RNG și autentificarea Mifare Classic.",
    durationMinutes: 8,
    difficulty: "Avansat",
  },
  {
    id: "5",
    slug: "flipper-zero-rfid",
    title: "Flipper Zero & Hardware-ul RFID Portabil",
    category: "clonare",
    categoryLabel: "Clonare & Atacuri",
    analogy: "Un briceag elvețian digital capabil să citească, să emuleze și să scrie semnale de înaltă și joasă frecvență.",
    unlockedSkill: "Înțelegi modul de emulare RFID/NFC, salvarea dump-urilor de date și capturarea de date din zbor.",
    durationMinutes: 6,
    difficulty: "Mediu",
  },
  {
    id: "6",
    slug: "nfc-plati-telefon",
    title: "Securitatea NFC la Plățile cu Telefonul",
    category: "nfc",
    categoryLabel: "Protocol NFC",
    analogy: "Google/Apple Pay creează o cartelă bancară unică de unică folosință (token) pentru fiecare atingere.",
    unlockedSkill: "Află cum funcționează Tokenizarea, Elementul Securizat (SE) și de ce nimeni nu îți poate fura banii doar trecând pe lângă tine.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "7",
    slug: "relay-attack-automotive",
    title: "Atacul Relay pe Mașini Keyless Go",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "Doi hoți folosesc două stații radio ca să prelungească vocea cheii tale din casă până la mașina din parcare.",
    unlockedSkill: "Înțelegi atacurile de tip amplificare de semnal și de ce funcționează husele Faraday.",
    durationMinutes: 7,
    difficulty: "Mediu",
  },
  {
    id: "8",
    slug: "desfire-ultralight-securitate",
    title: "Mifare DESFire: Securitatea Modernă",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "O cartelă cu un microprocesor complet ce folosește criptare AES-128 – imposibil de duplicat simplu.",
    unlockedSkill: "Înveți diferența dintre cipuri ieftine necriptate și cipurile cu criptare hardware de nivel bancar.",
    durationMinutes: 6,
    difficulty: "Avansat",
  },
  {
    id: "9",
    slug: "ghid-protectie-rfid",
    title: "Cum îți protejezi Cardurile și Accesul",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "Schimbarea pachetului de cartele: blocarea citirilor neautorizate prin scuturi fizice și cripte moderne.",
    unlockedSkill: "5 metode practice pentru a bloca skimming-ul RFID și pentru a trece la control acces securizat.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
];

// ─── Componenta Main ──────────────────────────────────────────────────────

export default function RfidLearnPage() {
  const t = useTranslations();
  const { locale } = useLocale(); const en = locale === "en";
  const lessonEnglish: Record<string, { title: string; categoryLabel: string; analogy: string; unlockedSkill: string; difficulty: string }> = {
    "introducere-rfid-nfc": { title: "RFID vs. NFC: what’s the difference?", categoryLabel: "Radio fundamentals", analogy: "RFID is like a loudspeaker broadcasting a code; NFC is a quiet whisper that works only at close range.", unlockedSkill: "Understand 125 kHz vs. 13.56 MHz, and why an access fob works differently from a bank card.", difficulty: "Beginner" },
    "cum-functioneaza-tagurile": { title: "How does a battery-free card work?", categoryLabel: "Radio fundamentals", analogy: "A card is a passive micro-system powered by magnetic induction: the reader sends it energy through the air.", unlockedSkill: "Learn about the antenna, chip, and how load modulation carries data.", difficulty: "Beginner" },
    "clonare-interfon-125khz": { title: "How 125 kHz access fobs can be copied", categoryLabel: "Cloning & attacks", analogy: "Like a key made of modelling clay: an EM4100 chip broadcasts its unencrypted ID to anyone listening.", unlockedSkill: "Learn how portable readers and T5577 tags work, and why 125 kHz systems offer little security.", difficulty: "Intermediate" },
    "mifare-classic-vulnerabilitati": { title: "MIFARE Classic and the Nested/DarkSide attacks", categoryLabel: "Cloning & attacks", analogy: "A safe with an old combination lock whose code can be guessed by listening to its mechanism.", unlockedSkill: "See how weaknesses in the RNG and authentication can expose Crypto1 keys.", difficulty: "Advanced" },
    "flipper-zero-rfid": { title: "Flipper Zero and portable RFID hardware", categoryLabel: "Cloning & attacks", analogy: "A digital Swiss Army knife that can read, emulate, and write low- and high-frequency signals.", unlockedSkill: "Understand RFID/NFC emulation, saving data dumps, and capturing signals in real time.", difficulty: "Intermediate" },
    "nfc-plati-telefon": { title: "NFC security in phone payments", categoryLabel: "NFC protocol", analogy: "Google Pay and Apple Pay use a one-time token instead of sharing your actual card number at every tap.", unlockedSkill: "Learn about tokenization and the Secure Element, and why a passer-by can’t simply steal your money.", difficulty: "Beginner" },
    "relay-attack-automotive": { title: "Relay attacks on keyless cars", categoryLabel: "Practical protection", analogy: "Two attackers use radio relays to extend the signal from your key inside the house to the car outside.", unlockedSkill: "Understand relay attacks and why a Faraday pouch can help protect your key.", difficulty: "Intermediate" },
    "desfire-ultralight-securitate": { title: "MIFARE DESFire: modern card security", categoryLabel: "Practical protection", analogy: "A card with a full microprocessor and AES-128 encryption—far harder to duplicate than a basic tag.", unlockedSkill: "Compare unencrypted low-cost chips with cards using bank-grade hardware encryption.", difficulty: "Advanced" },
    "ghid-protectie-rfid": { title: "Protect your cards and access credentials", categoryLabel: "Practical protection", analogy: "Protecting a set of keys means blocking unauthorized reads and replacing weak credentials with secure ones.", unlockedSkill: "Explore five practical ways to reduce RFID skimming risk and improve access security.", difficulty: "Beginner" },
  };
  const localizedLessons = RFID_LESSONS_DATA.map(lesson => en ? { ...lesson, ...lessonEnglish[lesson.slug] } : lesson);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLessons = localizedLessons.filter((lesson) => {
    const matchesTab = activeTab === "all" || lesson.category === activeTab;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.analogy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.unlockedSkill.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#a855f7] selection:text-white relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        
        {/* HERO SECTION */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="text-center flex flex-col items-center relative mb-8"
        >
          {/* Floating Badges */}
          <ScatteredGlassBadge
            variant="purple"
            className="-top-4 -left-2 sm:left-16 hidden sm:flex"
            rotateDeg={-5}
            delay={0.1}
          >
            <Radio size={14} /> {en ? "125 kHz & 13.56 MHz explained" : "125 kHz & 13.56 MHz explicate"}
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-top-4 -right-2 sm:right-16 hidden sm:flex"
            rotateDeg={5}
            delay={0.2}
          >
            <Cpu size={14} className="text-[#a855f7]" /> Hardware & Proxmark
          </ScatteredGlassBadge>

          {/* Tag Central Header */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-widest mb-6 shadow-xs">
            <Sparkles size={13} className="text-[#a855f7]" />
            <span>{t("rfid.badge", "Reznex RFID & NFC Knowledge Base")}</span>
          </div>

          {/* Headline Titlu Scurt & Impactant */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 leading-[1.05] mb-4 max-w-3xl">
            {t("rfid.title", "RFID, NFC & Clonare.")} <br />
            {en ? "Explained" : "Explicate"}{" "}
            <span className="bg-zinc-950 text-white px-4 py-0.5 rounded-2xl inline-block -rotate-1 border border-zinc-800 shadow-md">
              {t("rfid.titleAccent", "pe românește.")}
            </span>
          </h1>

          <p className="text-sm sm:text-base font-extrabold text-zinc-500 max-w-md leading-relaxed mb-8">
            {t("rfid.description", "Vezi cum funcționează undele radio pasive, cum se sparg cartelele de interfon și ce securitate au plățile cu telefonul.")}
          </p>

          {/* Search Bar Clean */}
          <div className="w-full max-w-md relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder={t("rfid.search", "Caută o lecție (ex: NFC, Interfon, Flipper Zero, Mifare)...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/90 backdrop-blur-md border border-zinc-200 text-xs sm:text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 shadow-xs transition-all"
            />
          </div>
        </motion.section>

        {/* DISCLAIMER LEGAL PROEMINENT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12 rounded-3xl bg-amber-500/10 border border-amber-500/30 p-5 sm:p-6 backdrop-blur-md relative overflow-hidden text-amber-950"
        >
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="p-3 bg-amber-500/20 text-amber-700 rounded-2xl shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-2 text-left">
              <h4 className="text-sm font-black uppercase tracking-wider text-amber-900 flex items-center gap-2">
                <span>{t("rfid.legalTitle", "Avertisment Legal & Scop Educațional")}</span>
              </h4>
              <p className="text-xs font-medium text-amber-900/90 leading-relaxed">
                {en ? <>All information, hardware tools (Proxmark, Flipper Zero, T5577), and RFID/NFC procedures on <strong>Reznex</strong> are for <strong>education, research, and defensive auditing only</strong>. Reznex does not encourage or support unauthorized cloning or access to buildings and systems. Copying someone else’s access card without written permission may be a crime.</> : <>Toate informațiile, uneltele hardware (Proxmark, Flipper Zero, T5577) și procedurile RFID/NFC prezentate pe platforma <strong>Reznex</strong> au un scop <strong>strict educațional, de cercetare și audit defensiv</strong>. Reznex nu încurajează, nu susține și nu își asumă răspunderea pentru clonarea neautorizată sau accesul nepermis în clădiri și sisteme. Duplicarea cartelelor terților fără acord scris constituie infracțiune.</>}
              </p>
              <p className="text-xs font-bold text-amber-950 pt-1 flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                <span>{en ? "By accessing and reading these materials, you confirm that you agree to the " : "Prin accesarea și parcurgerea acestor materiale, confirmi că ești de acord cu "}</span>
                <Link 
                  href="/terms" 
                  className="underline font-black text-amber-950 hover:text-black transition-colors"
                >
                  {en ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                </Link>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONTROALE TABS */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "all", label: t("rfid.all", "Toate Lecțiile"), icon: Zap },
            { id: "fundamente", label: t("rfid.fundamentals", "Fundamente RFID"), icon: Radio },
            { id: "clonare", label: t("rfid.cloning", "Clonare & Vulnerabilități"), icon: CreditCard },
            { id: "nfc", label: t("rfid.nfc", "Protocol & Tehnologie NFC"), icon: Smartphone },
            { id: "securitate", label: t("rfid.protection", "Protecție & Securizare"), icon: Lock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-zinc-950 text-white shadow-md scale-105"
                    : "bg-white/80 border border-zinc-200/80 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#a855f7]" : "text-zinc-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* GRID CARTONAȘE LECȚII (RUTE /rfid/[slug]) */}
        <motion.div
          variants={staggerCascade}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredLessons.map((lesson) => (
            <motion.div key={lesson.id} variants={cardPopAnim}>
              <Link
                href={`/rfid/${lesson.slug}`}
                className="group rounded-3xl bg-white/90 backdrop-blur-xl border border-zinc-200/80 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-xl hover:border-zinc-400 transition-all duration-300 relative overflow-hidden h-full block"
              >
                <div className="space-y-4">
                  
                  {/* BADGES TOP */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
                      {lesson.categoryLabel}
                    </span>

                    <div className="flex items-center gap-1.5 text-[11px] font-black text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{lesson.durationMinutes} min</span>
                    </div>
                  </div>

                  {/* TITLU LECȚIE */}
                  <h3 className="text-base sm:text-lg font-black text-zinc-950 group-hover:text-black transition-colors leading-snug">
                    {lesson.title}
                  </h3>

                  {/* ANALOGIA */}
                  <p className="text-xs text-zinc-500 font-semibold italic border-l-2 border-[#a855f7] pl-3 py-0.5">
                    "{lesson.analogy}"
                  </p>

                  {/* BOX UNLOCKED SKILL */}
                  <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1 border border-zinc-800 shadow-xs relative overflow-hidden">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-[#a855f7] tracking-wider">
                      <Unlock className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span>{en ? "What you’ll learn:" : "Ce înveți din asta:"}</span>
                    </div>
                    
                    <p className="text-xs font-semibold text-zinc-300 leading-relaxed">
                      {lesson.unlockedSkill}
                    </p>
                  </div>

                </div>

                {/* FOOTER CARTONAȘ */}
                <div className="pt-4 mt-6 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-zinc-500">
                    {en ? "Level:" : "Nivel:"} <strong className="text-zinc-900 font-extrabold">{en ? lessonEnglish[lesson.slug]?.difficulty : lesson.difficulty}</strong>
                  </span>

                  <div className="inline-flex items-center gap-1 text-xs font-black text-zinc-950 group-hover:translate-x-1 transition-transform">
                    <span>{en ? "Read lesson" : "Citește Lecția"}</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>

              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* FEEDBACK NICIUN REZULTAT */}
        {filteredLessons.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="text-sm font-bold text-zinc-500">{en ? "No lessons match your search." : "Nu am găsit nicio lecție conform căutării."}</p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="text-xs font-black text-zinc-950 underline cursor-pointer"
            >
              {en ? "Reset filters" : "Resetează filtrele"}
            </button>
          </div>
        )}

        {/* SECTIUNE INFORMARE JURIDICĂ (LEGISLAȚIE RO) */}
        <section className="mt-20 border-t border-zinc-200/80 pt-12">
          <div className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#a855f7] text-white">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight">{en ? "Romanian law on access control and NFC" : "Cadrul Legal privind Controlul Accesului și NFC în România"}</h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
              {en ? <>Using RFID/NFC emulation devices or unlawfully copying electronic keys may lead to criminal liability under the <strong>Romanian Criminal Code</strong> and related property and cybercrime laws:</> : <>Utilizarea dispozitivelor de emulare RFID/NFC sau clonarea neautorizată a cheilor electronice atrage răspunderea penală conform <strong>Codului Penal Român</strong> și legislației conexe privind proprietatea și securitatea informatică:</>}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#a855f7] font-extrabold block">{en ? "Article 360 – Unlawful access to a system" : "Art. 360 Cod Penal – Accesul ilegal la un sistem"}</span>
                <p className="text-zinc-400">{en ? "Entering a secured area or access-control system using duplicated RFID data without authorization." : "Pătrunderea într-un spațiu securizat sau sistem de control acces prin facilitarea de date RFID duplicate fără drept."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#a855f7] font-extrabold block">{en ? "Article 238 – Trespass" : "Art. 238 Cod Penal – Violarea sediului / spațiului privat"}</span>
                <p className="text-zinc-400">{en ? "Unauthorized entry into private or administrative premises by bypassing barriers or intercom systems." : "Pătrunderea neautorizată în spații private sau administrative prin fraudarea sistemelor de bariere ori interfoane."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#a855f7] font-extrabold block">{en ? "Article 249 – Computer fraud" : "Art. 249 Cod Penal – Frauda informatică"}</span>
                <p className="text-zinc-400">{en ? "Altering or using NFC/RFID identification data without authorization to obtain financial gain." : "Alterarea sau utilizarea neautorizată a datelor de identificare (NFC/RFID) pentru obținerea de beneficii materiale."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#a855f7] font-extrabold block">{en ? "Article 365 – Illegal devices" : "Art. 365 Cod Penal – Operațiuni cu dispozitive ilegale"}</span>
                <p className="text-zinc-400">{en ? "Making, importing, or possessing equipment designed specifically to forge or copy access credentials." : "Producerea, importul sau deținerea de echipamente create special pentru falsificarea sau clonarea mijloacelor de acces."}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 font-semibold text-center flex flex-col sm:flex-row items-center justify-center gap-2">
              <span>{en ? "Reznex supports defensive auditing and hardware security only. By using the platform, you agree to the full" : "Reznex promovează exclusiv auditul defensiv și securitatea hardware. Prin accesarea platformei, accepți integral"}</span>
              <Link href="/terms" className="text-[#a855f7] hover:underline font-bold inline-flex items-center gap-1">
                {en ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"} <ChevronRight size={12} />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
