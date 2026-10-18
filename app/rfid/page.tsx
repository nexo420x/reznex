"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Radio,
  Clock,
  ChevronRight,
  Unlock,
  Zap,
  Search,
  Lock,
  AlertTriangle,
  Scale,
  FileText,
  CreditCard,
  Smartphone,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });
const LIME = "#c8f044";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const TRACES: { d: string; pad: [number, number] }[] = [
  { d: "M-40 560H150L200 510H340L400 450H520", pad: [520, 450] },
  { d: "M-40 630H230L266 594H390", pad: [390, 594] },
  { d: "M1480 510H1290L1240 460H1100L1040 400H920", pad: [920, 400] },
  { d: "M1480 590H1230L1194 554H1080", pad: [1080, 554] },
];

function HeroTraces() {
  const reduce = useReducedMotion();
  const mask = "radial-gradient(ellipse 62% 72% at 50% 38%, transparent 34%, #000 86%)";
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      style={{ maskImage: mask, WebkitMaskImage: mask }}>
      {TRACES.map((trace, i) => {
        const delay = 0.35 + i * 0.12;
        return (
          <g key={trace.d}>
            <motion.path d={trace.d} fill="none" stroke="currentColor" className="text-zinc-900 dark:text-zinc-300" strokeOpacity={0.16} strokeWidth={1.5}
              strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay }} />
            <motion.circle cx={trace.pad[0]} cy={trace.pad[1]} r={4} fill={LIME}
              initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: delay + 1.4 }} />
          </g>
        );
      })}
    </svg>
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
    <MotionConfig reducedMotion="user">
    <div className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#c8f044] selection:text-black`}
      style={{ fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      <Navbar />

      <main className="flex-1">
        
        {/* HERO SECTION */}
        <motion.section
          className="relative isolate overflow-hidden px-5 pb-14 pt-32 text-center sm:px-8 sm:pb-20 sm:pt-40"
        >
          <HeroTraces />
          <motion.div variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-4xl flex-col items-center">
            <motion.h1 variants={heroItem} className="[font-size:clamp(2.5rem,6.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]">
              {t("rfid.title", "RFID, NFC & Clonare.")}
              <span className="block text-zinc-500 dark:text-zinc-400">{en ? "Explained" : "Explicate"} {t("rfid.titleAccent", "pe românește.")}</span>
            </motion.h1>
            <motion.p variants={heroItem} className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,2vw,1.25rem)] font-medium leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
              {t("rfid.description", "Vezi cum funcționează undele radio pasive, cum se sparg cartelele de interfon și ce securitate au plățile cu telefonul.")}
            </motion.p>
            <motion.div variants={heroItem} className="relative mt-10 w-full max-w-md">
              <label htmlFor="rfid-search" className="sr-only">{en ? "Search lessons" : "Caută o lecție"}</label>
              <Search size={18} strokeWidth={2} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
              <input id="rfid-search" type="search" placeholder={t("rfid.search", "Caută: NFC, interfon, Flipper Zero, Mifare")}
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 w-full rounded-full bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] pl-12 pr-5 text-base font-medium text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20" />
            </motion.div>
          </motion.div>
        </motion.section>

        <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
        {/* DISCLAIMER LEGAL PROEMINENT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mb-14 max-w-3xl rounded-[24px] bg-amber-50 dark:bg-amber-950/20 p-6 ring-1 ring-inset ring-amber-900/10 dark:ring-amber-500/20 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-2 text-left">
              <h4 className="text-[17px] font-semibold tracking-[-0.01em] text-amber-950 dark:text-amber-200 flex items-center gap-2">
                <span>{t("rfid.legalTitle", "Avertisment Legal & Scop Educațional")}</span>
              </h4>
              <p className="text-[15px] font-medium leading-[1.55] text-amber-950 dark:text-amber-200/80">
                {en ? <>All information, hardware tools (Proxmark, Flipper Zero, T5577), and RFID/NFC procedures on <strong>Reznex</strong> are for <strong>education, research, and defensive auditing only</strong>. Reznex does not encourage or support unauthorized cloning or access to buildings and systems. Copying someone else’s access card without written permission may be a crime.</> : <>Toate informațiile, uneltele hardware (Proxmark, Flipper Zero, T5577) și procedurile RFID/NFC prezentate pe platforma <strong>Reznex</strong> au un scop <strong>strict educațional, de cercetare și audit defensiv</strong>. Reznex nu încurajează, nu susține și nu își asumă răspunderea pentru clonarea neautorizată sau accesul nepermis în clădiri și sisteme. Duplicarea cartelelor terților fără acord scris constituie infracțiune.</>}
              </p>
              <p className="pt-1 text-[15px] font-medium text-amber-950 dark:text-amber-200">
                <FileText className="h-3.5 w-3.5" />
                <span>{en ? "By accessing and reading these materials, you confirm that you agree to the " : "Prin accesarea și parcurgerea acestor materiale, confirmi că ești de acord cu "}</span>
                <Link 
                  href="/terms" 
                  className={`rounded-sm font-semibold underline decoration-amber-900/30 underline-offset-4 transition-colors hover:decoration-amber-950 ${FOCUS}`}
                >
                  {en ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                </Link>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONTROALE TABS */}
        <div className="flex overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="mx-auto flex gap-2">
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
                className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] ${
                  isActive ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm" : "bg-[#f5f5f7] dark:bg-[#121215] text-zinc-700 dark:text-zinc-300 border border-transparent dark:border-white/[0.06] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#18181b]"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#a855f7]" : "text-zinc-500 dark:text-zinc-400 "}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
          </div>
        </div>

        {/* GRID CARTONAȘE LECȚII (RUTE /rfid/[slug]) */}
        <motion.div className="mt-10 grid grid-cols-1 gap-4 pb-24 sm:pb-32 md:grid-cols-2 lg:grid-cols-3">
          {filteredLessons.map((lesson) => (
            <motion.div key={lesson.id}>
              <Link
                href={`/rfid/${lesson.slug}`}
                className={`group relative flex h-full flex-col justify-between rounded-[24px] bg-white dark:bg-[#121215] p-6 ring-1 ring-inset ring-zinc-200/80 dark:ring-white/[0.08] transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] ${FOCUS}`}
              >
                <div className="space-y-4">
                  
                  {/* BADGES TOP */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200/60 dark:border-white/[0.08]">
                      {lesson.categoryLabel}
                    </span>

                    <div className="flex items-center gap-1.5 text-[11px] font-black text-zinc-600 dark:text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
                      <span>{lesson.durationMinutes} min</span>
                    </div>
                  </div>

                  {/* TITLU LECȚIE */}
                  <h3 className="text-base sm:text-lg font-black text-zinc-950 dark:text-white group-hover:text-black dark:group-hover:text-amber-400 transition-colors leading-snug">
                    {lesson.title}
                  </h3>

                  {/* ANALOGIA */}
                  <p className="text-xs text-zinc-500 font-medium italic border-l-2 border-[#c8f044] pl-3 py-0.5 dark:text-zinc-400">
                    &ldquo;{lesson.analogy}&rdquo;
                  </p>

                  {/* BOX UNLOCKED SKILL */}
                  <div className="rounded-2xl bg-zinc-950 dark:bg-[#18181b] text-white p-4 space-y-1 border border-zinc-800 dark:border-white/[0.08] shadow-xs relative overflow-hidden">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#c8f044] tracking-wider">
                      <Unlock className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span>{en ? "What you’ll learn:" : "Ce înveți din asta:"}</span>
                    </div>
                    
                    <p className="text-xs font-semibold text-zinc-300 leading-relaxed">
                      {lesson.unlockedSkill}
                    </p>
                  </div>

                </div>

                {/* FOOTER CARTONAȘ */}
                <div className="pt-4 mt-6 border-t border-zinc-100 dark:border-white/[0.08] flex items-center justify-between">
                  <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
                    {en ? "Level:" : "Nivel:"} <strong className="text-zinc-900 dark:text-white font-extrabold">{en ? lessonEnglish[lesson.slug]?.difficulty : lesson.difficulty}</strong>
                  </span>

                  <div className="inline-flex items-center gap-1 text-xs font-black text-zinc-950 dark:text-white group-hover:translate-x-1 transition-transform">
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
            <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400">{en ? "No lessons match your search." : "Nu am găsit nicio lecție conform căutării."}</p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="text-xs font-black text-zinc-950 underline cursor-pointer dark:text-zinc-100"
            >
              {en ? "Reset filters" : "Resetează filtrele"}
            </button>
          </div>
        )}

        {/* SECTIUNE INFORMARE JURIDICĂ (LEGISLAȚIE RO) */}
        <section className="mt-20 border-t border-zinc-200/80 dark:border-white/[0.08] pt-12">
          <div className="rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white p-6 sm:p-8 border border-zinc-800 dark:border-white/[0.08] shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#c8f044] text-zinc-950">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight">{en ? "Romanian law on access control and NFC" : "Cadrul Legal privind Controlul Accesului și NFC în România"}</h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
              {en ? <>Using RFID/NFC emulation devices or unlawfully copying electronic keys may lead to criminal liability under the <strong>Romanian Criminal Code</strong> and related property and cybercrime laws:</> : <>Utilizarea dispozitivelor de emulare RFID/NFC sau clonarea neautorizată a cheilor electronice atrage răspunderea penală conform <strong>Codului Penal Român</strong> și legislației conexe privind proprietatea și securitatea informatică:</>}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-zinc-900 dark:bg-[#18181b] border border-zinc-800/80 dark:border-white/[0.08] space-y-1">
                <span className="text-[#c8f044] font-extrabold block">{en ? "Article 360 – Unlawful access to a system" : "Art. 360 Cod Penal – Accesul ilegal la un sistem"}</span>
                <p className="text-zinc-400">{en ? "Entering a secured area or access-control system using duplicated RFID data without authorization." : "Pătrunderea într-un spațiu securizat sau sistem de control acces prin facilitarea de date RFID duplicate fără drept."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 dark:bg-[#18181b] border border-zinc-800/80 dark:border-white/[0.08] space-y-1">
                <span className="text-[#c8f044] font-extrabold block">{en ? "Article 238 – Trespass" : "Art. 238 Cod Penal – Violarea sediului / spațiului privat"}</span>
                <p className="text-zinc-400">{en ? "Unauthorized entry into private or administrative premises by bypassing barriers or intercom systems." : "Pătrunderea neautorizată în spații private sau administrative prin fraudarea sistemelor de bariere ori interfoane."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 dark:bg-[#18181b] border border-zinc-800/80 dark:border-white/[0.08] space-y-1">
                <span className="text-[#c8f044] font-extrabold block">{en ? "Article 249 – Computer fraud" : "Art. 249 Cod Penal – Frauda informatică"}</span>
                <p className="text-zinc-400">{en ? "Altering or using NFC/RFID identification data without authorization to obtain financial gain." : "Alterarea sau utilizarea neautorizată a datelor de identificare (NFC/RFID) pentru obținerea de beneficii materiale."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 dark:bg-[#18181b] border border-zinc-800/80 dark:border-white/[0.08] space-y-1">
                <span className="text-[#c8f044] font-extrabold block">{en ? "Article 365 – Illegal devices" : "Art. 365 Cod Penal – Operațiuni cu dispozitive ilegale"}</span>
                <p className="text-zinc-400">{en ? "Making, importing, or possessing equipment designed specifically to forge or copy access credentials." : "Producerea, importul sau deținerea de echipamente create special pentru falsificarea sau clonarea mijloacelor de acces."}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 dark:border-white/[0.08] text-xs text-zinc-400 font-semibold text-center flex flex-col sm:flex-row items-center justify-center gap-2">
              <span>{en ? "Reznex supports defensive auditing and hardware security only. By using the platform, you agree to the full" : "Reznex promovează exclusiv auditul defensiv și securitatea hardware. Prin accesarea platformei, accepți integral"}</span>
              <Link href="/terms" className="text-[#c8f044] hover:underline font-bold inline-flex items-center gap-1">
                {en ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"} <ChevronRight size={12} />
              </Link>
            </div>
          </div>
        </section>

        </div>
      </main>

      <Footer />
      <DiscordModal />
    </div>
    </MotionConfig>
  );
}
