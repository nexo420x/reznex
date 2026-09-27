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
import BookmarkButton from "@/components/BookmarkButton";
import {
  Wifi,
  ShieldAlert,
  Globe,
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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/8 blur-[160px] rounded-full" />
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
  variant?: "yellow" | "glass" | "dark";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_30px_rgba(250,204,21,0.35)] border border-[#fde047]",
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

// ─── Structura Lecțiilor ──────────────────────────────────────────────────

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  category: "retele" | "atacuri" | "hardware" | "securitate";
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: "Ușor" | "Mediu" | "Avansat";
}

export const LESSONS_DATA: Lesson[] = [
  {
    id: "1",
    slug: "wifi-router",
    title: "Cum funcționează Wi-Fi-ul & Routerul?",
    category: "retele",
    categoryLabel: "Fundamente Rețele",
    analogy: "Routerul este ca un polițist de circulație care împarte scrisori numerotate (IP-uri) fiecărui telefon din casă.",
    unlockedSkill: "Înțelegi ce este o adresă IP, un MAC și de ce semnalul Wi-Fi sunt doar unde radio invizibile.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "2",
    slug: "dns-http",
    title: "Ce se întâmplă când scrii 'google.com'?",
    category: "retele",
    categoryLabel: "Fundamente Rețele",
    analogy: "DNS-ul este 'Agenda Telefonică' a internetului: traduce numele site-ului în numere IP.",
    unlockedSkill: "Înțelegi cum funcționează DNS, HTTP vs HTTPS și de ce lacătul din browser îți protejează parolele.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
  {
    id: "3",
    slug: "mitm",
    title: "Atacul Man-in-the-Middle (MITM)",
    category: "atacuri",
    categoryLabel: "Atacuri Explicate",
    analogy: "Un poștaș răufăcător care deschide plicul tău, citește scrisoarea, o modifică și o trimite mai departe.",
    unlockedSkill: "Înțelegi de ce Wi-Fi-ul gratuit din cafenele este periculos și cum un ESP32 îți poate intercepta traficul.",
    durationMinutes: 7,
    difficulty: "Mediu",
  },
  {
    id: "4",
    slug: "phishing",
    title: "Phishing: Arta de a Păcăli Oamenii",
    category: "atacuri",
    categoryLabel: "Atacuri Explicate",
    analogy: "O momeală perfectă: un site identic cu cel al băncii care te roagă să-ți bagi parola.",
    unlockedSkill: "Află cum recunoști în 3 secunde un link fals și cum hackerii exploatează atenția oamenilor.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "5",
    slug: "ddos",
    title: "Atacul DDoS: Cum dobori un Site",
    category: "atacuri",
    categoryLabel: "Atacuri Explicate",
    analogy: "10.000 de oameni care intră deodată într-un magazin mic doar ca să întrebe cât e ceasul.",
    unlockedSkill: "Înțelegi cum funcționează rețelele de boți (Botnets) și cum mici dispozitive pot bloca servere uriașe.",
    durationMinutes: 6,
    difficulty: "Mediu",
  },
  {
    id: "6",
    slug: "deauth",
    title: "ESP32 & Atacul de Deautentificare Wi-Fi",
    category: "hardware",
    categoryLabel: "Hardware & Gadgeturi",
    analogy: "O micro-piscă electronică de 20 lei care strigă în aer: 'Toată lumea să se deconecteze!'",
    unlockedSkill: "Înțelegi vulnerabilitatea de bază a protocolului Wi-Fi și de ce ESP32 este unealta perfectă de învățat.",
    durationMinutes: 8,
    difficulty: "Mediu",
  },
  {
    id: "7",
    slug: "badusb",
    title: "USB-ul 'Troian': Rubber Ducky & BadUSB",
    category: "hardware",
    categoryLabel: "Hardware & Gadgeturi",
    analogy: "Un stick USB care minte calculatorul că este o tastatură hiper-rapidă și scrie comenzi singur.",
    unlockedSkill: "Înțelegi de ce nu trebuie să bagi niciodată în laptop un stick găsit pe stradă.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
  {
    id: "8",
    slug: "radio-signal",
    title: "Semnale Radio: Garaje & Porți Automate",
    category: "hardware",
    categoryLabel: "Hardware & Gadgeturi",
    analogy: "Telecomanda de garaj strigă un cod secret prin aer pe care orice receptor îl poate auzi.",
    unlockedSkill: "Înțelegi diferența dintre codurile fixe și cele saritoare (Rolling Code) la mașini și garaje.",
    durationMinutes: 7,
    difficulty: "Avansat",
  },
  {
    id: "9",
    slug: "ghid-fortificare",
    title: "Ghid de Fortificare: Protejează-ți Casa",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "Schimbarea yalei: cum elimini parolele implicite și blochezi accesul neautorizat.",
    unlockedSkill: "Înveți 5 pași simpli prin care îți faci rețeaua de acasă imposibil de spart.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
];

const LESSONS_EN: Record<string, { title: string; category: string; analogy: string; skill: string }> = {
  "wifi-router": { title: "How Do Wi-Fi and Routers Work?", category: "Network Basics", analogy: "A router is like a traffic officer, directing numbered letters (IP addresses) to every phone in your home.", skill: "You'll learn what IP and MAC addresses are, and why Wi-Fi signals are simply invisible radio waves." },
  "dns-http": { title: "What Happens When You Type “google.com”?", category: "Network Basics", analogy: "DNS is the internet's phone book: it turns a website name into an IP address.", skill: "You'll learn how DNS works, how HTTP differs from HTTPS, and how the padlock in your browser helps protect your passwords." },
  mitm: { title: "The Man-in-the-Middle (MITM) Attack", category: "Attacks, Explained", analogy: "Imagine a sneaky mail carrier opening your envelope, reading the letter, changing it, and sending it on.", skill: "You'll learn why public café Wi-Fi can be risky and how an ESP32 can be used to intercept traffic." },
  phishing: { title: "Phishing: How Scammers Trick People", category: "Attacks, Explained", analogy: "A convincing fake: a website that looks just like your bank and asks you to enter your password.", skill: "Learn to spot a fake link in seconds and understand how scammers exploit people's attention." },
  ddos: { title: "The DDoS Attack: How a Website Gets Flooded", category: "Attacks, Explained", analogy: "Picture 10,000 people entering a small shop at once just to ask what time it is.", skill: "You'll learn how botnets work and how small devices can overwhelm even large servers." },
  deauth: { title: "ESP32 and Wi-Fi Deauthentication Attacks", category: "Hardware & Gadgets", analogy: "A tiny $20 electronic megaphone shouting through the air: “Everyone, disconnect!”", skill: "You'll learn about a basic weakness in Wi-Fi and why the ESP32 is a useful tool for studying it." },
  badusb: { title: "The “Trojan” USB: Rubber Ducky and BadUSB", category: "Hardware & Gadgets", analogy: "A USB drive that pretends to be a super-fast keyboard and types commands on its own.", skill: "You'll learn why you should never plug an unknown USB drive into your laptop." },
  "radio-signal": { title: "Radio Signals: Garage Doors and Remote Controls", category: "Hardware & Gadgets", analogy: "A garage remote broadcasts a secret code through the air that nearby receivers can hear.", skill: "You'll learn the difference between fixed codes and rolling codes used by cars and garage doors." },
  "ghid-fortificare": { title: "A Practical Hardening Guide: Protect Your Home", category: "Practical Protection", analogy: "Like changing the locks: remove default passwords and block unwanted access.", skill: "Learn five simple steps to make your home network much harder to break into." },
};

// ─── Componenta Main ──────────────────────────────────────────────────────

export default function LearnPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const localizedLessons = LESSONS_DATA.map((lesson) => {
    const english = LESSONS_EN[lesson.slug];
    if (!isEnglish || !english) return lesson;
    return {
      ...lesson,
      title: english.title,
      categoryLabel: english.category,
      analogy: english.analogy,
      unlockedSkill: english.skill,
      difficulty: lesson.difficulty === "Ușor" ? "Beginner" : lesson.difficulty === "Mediu" ? "Intermediate" : "Advanced",
    };
  });
  const filteredLessons = localizedLessons.filter((lesson) => {
    const matchesTab = activeTab === "all" || lesson.category === activeTab;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.analogy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.unlockedSkill.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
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
            variant="yellow"
            className="-top-4 -left-2 sm:left-16 hidden sm:flex"
            rotateDeg={-5}
            delay={0.1}
          >
            <Wifi size={14} /> {isEnglish ? "No fluff. Just hands-on." : "Fără BS. Doar Practică."}
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-top-4 -right-2 sm:right-16 hidden sm:flex"
            rotateDeg={5}
            delay={0.2}
          >
            <Cpu size={14} className="text-[#facc15]" /> Hardware + Cyber
          </ScatteredGlassBadge>

          {/* Tag Central Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-widest shadow-xs">
              <Sparkles size={13} className="text-[#facc15]" />
              <span>{t("cyber.badge", "Reznex Knowledge Base")}</span>
            </div>
            <BookmarkButton
              variant="badge"
              item={{
                id: "cybersecurity-hub",
                title: isEnglish ? "Cybersecurity & Hacking Guides" : "Ghiduri Cybersecurity & Hackers",
                category: "Cybersecurity",
                url: "/cybersecurity",
              }}
            />
          </div>

          {/* Headline Titlu Scurt & Impactant */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 leading-[1.05] mb-4 max-w-3xl">
            {isEnglish ? "Attacks & Networks." : "Atacuri & Rețele."} <br />
            {isEnglish ? "Explained " : "Explicate "}
            <span className="bg-zinc-950 text-white px-4 py-0.5 rounded-2xl inline-block -rotate-1 border border-zinc-800 shadow-md">
              {isEnglish ? "in plain English." : "pe românește."}
            </span>
          </h1>

          <p className="text-sm sm:text-base font-extrabold text-zinc-500 max-w-md leading-relaxed mb-8">
            {isEnglish ? "See how real-world network attacks work—and what a $2 chip has to do with your security." : "Vezi cum se sparg rețelele în lumea reală și ce legătură are un cip de 20 lei cu securitatea ta."}
          </p>

          {/* Search Bar Clean */}
          <div className="w-full max-w-md relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder={isEnglish ? "Search lessons (e.g. Wi-Fi, phishing, ESP32, router)..." : "Caută o lecție (ex: Wi-Fi, Phishing, ESP32, Router)..."}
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
                <span>{isEnglish ? "Legal Notice & Educational Purpose" : t("cyber.legalTitle", "Avertisment Legal & Scop Educațional")}</span>
              </h4>
              <p className="text-xs font-medium text-amber-900/90 leading-relaxed">
                {isEnglish ? <>All information, hardware concepts (ESP32, BadUSB), and technical demonstrations on <strong>Reznex</strong> are provided for <strong>strictly educational and preventive purposes</strong>. Reznex does not encourage or support illegal use of this material. Testing or attacking networks and devices without the owner’s prior written permission is a serious offence.</> : <>Toate informațiile, conceptele hardware (ESP32, BadUSB) și demonstrațiile tehnice prezentate pe platforma <strong>Reznex</strong> au un scop <strong>strict educațional și preventiv</strong>. Reznex nu încurajează, nu susține și nu își asumă răspunderea pentru utilizarea acestor noțiuni în scopuri ilegale. Testarea sau atacarea rețelelor și echipamentelor fără acordul prealabil și scris al proprietarului constitue infracțiune gravă.</>}
              </p>
              <p className="text-xs font-bold text-amber-950 pt-1 flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                <span>{isEnglish ? "By accessing and reading these materials, you agree to the " : "Prin accesarea și parcurgerea acestor materiale, confirmi că ești de acord cu "}</span>
                <Link 
                  href="/terms" 
                  className="underline font-black text-amber-950 hover:text-black transition-colors"
                >
                  {isEnglish ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                </Link>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONTROALE TABS */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "all", label: isEnglish ? "All lessons" : "Toate Lecțiile", icon: Zap },
            { id: "retele", label: isEnglish ? "How networks work" : "Cum Funcționează Rețelele", icon: Globe },
            { id: "atacuri", label: isEnglish ? "Types of attacks" : "Tipuri de Atacuri", icon: ShieldAlert },
            { id: "hardware", label: isEnglish ? "Hardware & ESP32" : "Hardware & ESP32", icon: Cpu },
            { id: "securitate", label: isEnglish ? "How to stay safe" : "Cum Te Protejezi", icon: Lock },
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
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#facc15]" : "text-zinc-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* GRID CARTONAȘE LECȚII */}
        <motion.div
          variants={staggerCascade}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredLessons.map((lesson) => (
            <motion.div key={lesson.id} variants={cardPopAnim}>
              <Link
                href={`/cybersecurity/${lesson.slug}`}
                className="group rounded-3xl bg-white/90 backdrop-blur-xl border border-zinc-200/80 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-xl hover:border-zinc-400 transition-all duration-300 relative overflow-hidden h-full block"
              >
                <div className="space-y-4">
                  
                  {/* BADGES TOP */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
                      {lesson.categoryLabel}
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-black text-zinc-400">
                        <Clock className="h-3.5 w-3.5 text-zinc-500" />
                        <span>{lesson.durationMinutes} min</span>
                      </div>
                      <BookmarkButton
                        variant="icon"
                        item={{
                          id: `cyber-${lesson.slug}`,
                          title: lesson.title,
                          category: "Cybersecurity",
                          url: `/cybersecurity/${lesson.slug}`,
                        }}
                      />
                    </div>
                  </div>

                  {/* TITLU LECȚIE */}
                  <h3 className="text-base sm:text-lg font-black text-zinc-950 group-hover:text-black transition-colors leading-snug">
                    {lesson.title}
                  </h3>

                  {/* ANALOGIA */}
                  <p className="text-xs text-zinc-500 font-semibold italic border-l-2 border-[#facc15] pl-3 py-0.5">
                    "{lesson.analogy}"
                  </p>

                  {/* BOX UNLOCKED SKILL */}
                  <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1 border border-zinc-800 shadow-xs relative overflow-hidden">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-[#facc15] tracking-wider">
                      <Unlock className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span>{isEnglish ? "What you'll learn:" : "Ce înveți din asta:"}</span>
                    </div>
                    
                    <p className="text-xs font-semibold text-zinc-300 leading-relaxed">
                      {lesson.unlockedSkill}
                    </p>
                  </div>

                </div>

                {/* FOOTER CARTONAȘ */}
                <div className="pt-4 mt-6 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-zinc-500">
                    {isEnglish ? "Level:" : "Nivel:"} <strong className="text-zinc-900 font-extrabold">{lesson.difficulty}</strong>
                  </span>

                  <div className="inline-flex items-center gap-1 text-xs font-black text-zinc-950 group-hover:translate-x-1 transition-transform">
                    <span>{isEnglish ? "Read lesson" : "Citește Lecția"}</span>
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
            <p className="text-sm font-bold text-zinc-500">{isEnglish ? "No lessons match your search." : "Nu am găsit nicio lecție conform căutării."}</p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="text-xs font-black text-zinc-950 underline cursor-pointer"
            >
              {isEnglish ? "Reset filters" : "Resetează filtrele"}
            </button>
          </div>
        )}

        {/* SECTIUNE INFORMARE JURIDICĂ (LEGISLAȚIE RO) */}
        <section className="mt-20 border-t border-zinc-200/80 pt-12">
          <div className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#facc15] text-black">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight">{isEnglish ? "Romanian Legal Framework (Criminal Code)" : "Cadrul Legal din România (Codul Penal)"}</h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
              {isEnglish ? <>Unauthorized hacking can lead to criminal liability under <strong>Law No. 161/2003</strong> and the <strong>Romanian Criminal Code</strong> (Title VII — Computer-related offences):</> : <>Practicarea hacking-ului neautorizat atrage răspunderea penală conform <strong>Legii nr. 161/2003</strong> și <strong>Codului Penal Român</strong> (Titlul VII - Infracțiuni informatice):</>}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{isEnglish ? "Criminal Code Art. 360 — Illegal access" : "Art. 360 Cod Penal – Accesul ilegal"}</span>
                <p className="text-zinc-400">{isEnglish ? "Unauthorized access to a computer system is punishable by 3 months to 3 years in prison or a fine." : "Accesul fără drept la un sistem informatic se pedepsește cu închisoare de la 3 luni la 3 ani sau cu amendă."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{isEnglish ? "Criminal Code Art. 361 — Illegal interception" : "Art. 361 Cod Penal – Interceptarea ilegală"}</span>
                <p className="text-zinc-400">{isEnglish ? "Unauthorized interception of a data transmission (for example, a Wi-Fi MITM attack) is punishable by 1 to 5 years in prison." : "Interceptarea neautorizată a unei transmisii de date (ex: atacuri MITM pe Wi-Fi) se pedepsește cu închisoare de la 1 la 5 ani."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{isEnglish ? "Criminal Code Art. 362 — Data interference" : "Art. 362 Cod Penal – Alterarea datelor"}</span>
                <p className="text-zinc-400">{isEnglish ? "Unauthorized alteration, deletion, or blocking of data is punishable by 1 to 5 years in prison." : "Modificarea, ștergerea sau blocarea accesului la date fără drept se pedepsește cu închisoare de la 1 la 5 ani."}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{isEnglish ? "Criminal Code Art. 363 — System disruption" : "Art. 363 Cod Penal – Perturbarea sistemelor"}</span>
                <p className="text-zinc-400">{isEnglish ? "Seriously disrupting a system’s operation (for example, through DDoS or deauthentication attacks) is punishable by 2 to 7 years in prison." : "Fapta de a perturba grav funcționarea unui sistem (ex: atacuri DDoS sau Deauth) se pedepsește cu închisoare de la 2 la 7 ani."}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 font-semibold text-center flex flex-col sm:flex-row items-center justify-center gap-2">
              <span>{isEnglish ? "Reznex promotes defensive security only. By using the platform, you fully agree to the" : "Reznex promovează exclusiv securitatea defensivă. Prin accesarea platformei, accepți integral"}</span>
              <Link href="/terms" className="text-[#facc15] hover:underline font-bold inline-flex items-center gap-1">
                {isEnglish ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"} <ChevronRight size={12} />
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
