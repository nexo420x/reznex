"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Home,
  Wifi,
  Lightbulb,
  Zap,
  Activity,
  ShieldCheck,
  KeyRound,
  Thermometer,
  Mic,
  Cpu,
  Clock,
  ChevronRight,
  Sparkles,
  Search,
  AlertTriangle,
  FileText,
  Wrench,
  BookOpen,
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

// ─── Structura Lecțiilor Smart Home ─────────────────────────────────────────

export interface SmartHomeLesson {
  id: string;
  slug: string;
  title: string;
  category: "baza" | "confort" | "siguranta" | "eficienta" | "avansati";
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: "Începător" | "Intermediar" | "Avansat";
  icon: React.ElementType;
}

export const SMARTHOME_LESSONS: SmartHomeLesson[] = [
  {
    id: "1",
    slug: "introducere",
    title: "Ce înseamnă cu adevărat o casă inteligentă?",
    category: "baza",
    categoryLabel: "Concepte De Bază",
    analogy: "O casă clasică așteaptă să apeși pe întrerupător. O casă inteligentă știe deja că ai intrat în cameră.",
    unlockedSkill: "Înțelegi diferența dintre control din aplicație și automatizări autonome reale.",
    durationMinutes: 5,
    difficulty: "Începător",
    icon: Home,
  },
  {
    id: "2",
    slug: "wifi-zigbee",
    title: "Wi-Fi, Zigbee sau Matter: Cum alegi?",
    category: "baza",
    categoryLabel: "Concepte De Bază",
    analogy: "Wi-Fi-ul este ca o autostradă aglomerată, în timp ce Zigbee este o rețea de piste speciale pentru biciclete.",
    unlockedSkill: "Află ce protocol să alegi pentru ca senzori să nu îți blocheze rețeaua de internet din casă.",
    durationMinutes: 6,
    difficulty: "Începător",
    icon: Wifi,
  },
  {
    id: "3",
    slug: "iluminat-inteligent",
    title: "Becuri, Benzi LED și Întrerupătoare Smart",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "O întrerupere inteligentă oferă creier becului tău vechi, în timp ce un bec smart își schimbă culoarea.",
    unlockedSkill: "Înveți când să schimbi becul și când să schimbi întrerupătorul din perete.",
    durationMinutes: 7,
    difficulty: "Începător",
    icon: Lightbulb,
  },
  {
    id: "4",
    slug: "prize-si-aparate-clasice",
    title: "Transformă aparatele vechi în echipamente Smart",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "Priza inteligentă este un portar electronic care oprește sau pornește curentul când îi ceri tu.",
    unlockedSkill: "Automatizezi espressoarele, radiatoarele sau purificatoarele clasice fără să le înlocuiești.",
    durationMinutes: 5,
    difficulty: "Începător",
    icon: Zap,
  },
  {
    id: "5",
    slug: "senzori-de-miscare",
    title: "Casa care știe când ești în cameră",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "Senzorul PIR vede când te miști, iar senzorul de prezență îți simțește chiar și respirația când stai nemișcat.",
    unlockedSkill: "Setezi lumini automate care se sting doar după ce ai părăsit cu adevărat încăperea.",
    durationMinutes: 6,
    difficulty: "Intermediar",
    icon: Activity,
  },
  {
    id: "6",
    slug: "siguranta",
    title: "Senzori anti-inundație, gaz și fum",
    category: "siguranta",
    categoryLabel: "Siguranță & Protecție",
    analogy: "Un detectiv invizibil care oprește apa de la magistrală înainte ca picătura să strice parchetul.",
    unlockedSkill: "Creezi un sistem automat de protecție la scurgeri de apă și scapări de gaz cu notificări push.",
    durationMinutes: 8,
    difficulty: "Intermediar",
    icon: ShieldCheck,
  },
  {
    id: "7",
    slug: "securitate-smart-home",
    title: "Senzori de ușă, Clanțe Smart și Camere",
    category: "siguranta",
    categoryLabel: "Siguranță & Protecție",
    analogy: "Paznicul virtual care încuie ușa automat când pleci și te anunță dacă un geam a rămas deschis.",
    unlockedSkill: "Setezi modul 'Plecat de Acasă' și controlezi accesul în locuință direct de pe telefon.",
    durationMinutes: 7,
    difficulty: "Intermediar",
    icon: KeyRound,
  },
  {
    id: "8",
    slug: "termostate-si-climatizare",
    title: "Termostate Inteligente & Facturi Mai Mici",
    category: "eficienta",
    categoryLabel: "Eficiență Energetică",
    analogy: "Un pilot automat pentru centrală care reduce căldura când nu ești acasă și o oprește când aerisești.",
    unlockedSkill: "Reduci consumul la gaz și energie electrică fără să renunți la confortul termic.",
    durationMinutes: 7,
    difficulty: "Intermediar",
    icon: Thermometer,
  },
  {
    id: "9",
    slug: "asistenti-vocali-si-rutine",
    title: "Control prin Voce cu Alexa, Google & Siri",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "O singură frază precum 'Noapte Bună' stinge toate luminile și încuie ușile simultan.",
    unlockedSkill: "Creezi scenarii complexe bazate pe comenzi vocale sau pe locația telefonului tău (Geofencing).",
    durationMinutes: 5,
    difficulty: "Începător",
    icon: Mic,
  },
  {
    id: "10",
    slug: "ecosisteme-si-hub-uri",
    title: "Home Assistant: Control Local Fără Cloud",
    category: "avansati",
    categoryLabel: "Nivel Avansat",
    analogy: "Centrala ta privată de comandă care funcționează perfect chiar dacă pică tot internetul din cartier.",
    unlockedSkill: "Descoperi ecosistemul open-source care unește toate brandurile într-o singură interfață privată.",
    durationMinutes: 9,
    difficulty: "Avansat",
    icon: Cpu,
  },
];

// ─── Componenta Main ──────────────────────────────────────────────────────

export default function SmartHomePages() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLessons = SMARTHOME_LESSONS.filter((lesson) => {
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
            <Home size={14} /> Fără Jargon Tehnic.
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-top-4 -right-2 sm:right-16 hidden sm:flex"
            rotateDeg={5}
            delay={0.2}
          >
            <Zap size={14} className="text-[#facc15]" /> Casa Inteligentă
          </ScatteredGlassBadge>

          {/* Tag Central Header */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-widest mb-6 shadow-xs">
            <Sparkles size={13} className="text-[#facc15]" />
            <span>{t("smart.badge", "Reznex Smart Home Guide")}</span>
          </div>

          {/* Headline Titlu Scurt & Impactant */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 leading-[1.05] mb-4 max-w-3xl">
            {t("smart.title", "Automatizări Casnice.")} <br />
            Explicate{" "}
            <span className="bg-zinc-950 text-white px-4 py-0.5 rounded-2xl inline-block -rotate-1 border border-zinc-800 shadow-md">
              {t("smart.titleAccent", "pe înțelesul oricui.")}
            </span>
          </h1>

          <p className="text-sm sm:text-base font-extrabold text-zinc-500 max-w-md leading-relaxed mb-8">
            {t("smart.description", "Află cum îți faci casa mai confortabilă, mai sigură și mai economică, pas cu pas, fără termeni complicați.")}
          </p>

          {/* Search Bar Clean */}
          <div className="w-full max-w-md relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder={t("smart.search", "Caută un ghid (ex: Zigbee, Senzori, Becuri, Termostat)...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/90 backdrop-blur-md border border-zinc-200 text-xs sm:text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 shadow-xs transition-all"
            />
          </div>
        </motion.section>

        {/* DISCLAIMER SIGURANȚĂ ȘI INCIDENTE */}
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
                <span>{t("smart.safetyTitle", "Avertisment de Siguranță & Mod de Lucru")}</span>
              </h4>
              <p className="text-xs font-medium text-amber-900/90 leading-relaxed">
                Toate tutorialele, ghidurile și recomandările hardware oferite pe platforma <strong>Reznex</strong> au un caracter <strong>pur informativ și educațional</strong>. Lucrul cu tensiunea electrică (230V) sau modificarea instalațiilor de gaz și apă implică riscuri. Reznex nu își asumă răspunderea pentru eventuale daune materiale, defecțiuni ale echipamentelor sau accidente cauzate de montarea incorectă a dispozitivelor. Opriți întotdeauna alimentarea de la tabloul electric și consultați un specialist autorizat pentru intervenții pe rețeaua electrică.
              </p>
              <p className="text-xs font-bold text-amber-950 pt-1 flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                <span>Prin utilizarea acestor resurse, ești de acord cu </span>
                <Link 
                  href="/terms" 
                  className="underline font-black text-amber-950 hover:text-black transition-colors"
                >
                  Termenii și Condițiile Reznex
                </Link>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONTROALE TABS */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "all", label: t("smart.all", "Toate Ghidurile"), icon: BookOpen },
            { id: "baza", label: t("smart.basics", "Noțiuni de Bază"), icon: Home },
            { id: "confort", label: t("smart.comfort", "Confort & Iluminat"), icon: Lightbulb },
            { id: "siguranta", label: t("smart.safety", "Siguranță & Senzori"), icon: ShieldCheck },
            { id: "eficienta", label: t("smart.efficiency", "Eficiență & Facturi"), icon: Thermometer },
            { id: "avansati", label: t("smart.assistant", "Home Assistant"), icon: Cpu },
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
          {filteredLessons.map((lesson) => {
            const LessonIcon = lesson.icon;
            return (
              <motion.div key={lesson.id} variants={cardPopAnim}>
                <Link
                  href={`/smarthome/${lesson.slug}`}
                  className="group rounded-3xl bg-white/90 backdrop-blur-xl border border-zinc-200/80 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-xl hover:border-zinc-400 transition-all duration-300 relative overflow-hidden h-full block"
                >
                  <div className="space-y-4">
                    
                    {/* BADGES TOP */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60 flex items-center gap-1.5">
                        <LessonIcon className="h-3 w-3 text-zinc-600" />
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
                    <p className="text-xs text-zinc-500 font-semibold italic border-l-2 border-[#facc15] pl-3 py-0.5">
                      "{lesson.analogy}"
                    </p>

                    {/* BOX UNLOCKED SKILL */}
                    <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-1 border border-zinc-800 shadow-xs relative overflow-hidden">
                      <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-[#facc15] tracking-wider">
                        <Wrench className="h-3.5 w-3.5 stroke-[2.5]" />
                        <span>Ce înveți din asta:</span>
                      </div>
                      
                      <p className="text-xs font-semibold text-zinc-300 leading-relaxed">
                        {lesson.unlockedSkill}
                      </p>
                    </div>

                  </div>

                  {/* FOOTER CARTONAȘ */}
                  <div className="pt-4 mt-6 border-t border-zinc-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-zinc-500">
                      Nivel: <strong className="text-zinc-900 font-extrabold">{lesson.difficulty}</strong>
                    </span>

                    <div className="inline-flex items-center gap-1 text-xs font-black text-zinc-950 group-hover:translate-x-1 transition-transform">
                      <span>Citește Ghidul</span>
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>

                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* FEEDBACK NICIUN REZULTAT */}
        {filteredLessons.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="text-sm font-bold text-zinc-500">Nu am găsit niciun ghid conform căutării.</p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="text-xs font-black text-zinc-950 underline cursor-pointer"
            >
              Resetează filtrele
            </button>
          </div>
        )}

        {/* SECȚIUNE BUNE PRACTICI DE MONTAJ */}
        <section className="mt-20 border-t border-zinc-200/80 pt-12">
          <div className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#facc15] text-black">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight">Reguli de Aur la Montarea Dispozitivelor Smart</h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
              Instalarea echipamentelor inteligente trebuie realizată întotdeauna cu atenție pentru a evita scurtcircuitele, suprasolicitarea rețelei sau întreruperile nedorite:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">1. Siguranța Electrică Înainte de Toate</span>
                <p className="text-zinc-400">Oprește întotdeauna siguranța generală când umbli la prize sau întrerupătoare. Folosește un creion de tensiune pentru verificare.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">2. Verifică Nulul (N) la Întrerupătoare</span>
                <p className="text-zinc-400">Multe întrerupătoare smart au nevoie de firul de nul. Verifică doza înainte de a cumpăra echipamentul sau alege varianta "No Neutral".</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">3. Nu Suprasolicita Prizele Smart</span>
                <p className="text-zinc-400">Verifică puterea maximă suportată (ex: 10A sau 16A). Nu conecta consumatori uriași (aeroterme mari, aparate de sudură) pe prize slabe.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">4. Păstrează Controlul Manual</span>
                <p className="text-zinc-400">O automatizare bună trebuie să funcționeze și manual. Dacă pică internetul sau bateria senzorului, lumina trebuie să poată fi aprinsă și din perete.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 font-semibold text-center flex flex-col sm:flex-row items-center justify-center gap-2">
              <span>Reznex promovează automatizările sigure și eficiente. Consultați integral</span>
              <Link href="/terms" className="text-[#facc15] hover:underline font-bold inline-flex items-center gap-1">
                Termenii și Condițiile Reznex <ChevronRight size={12} />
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