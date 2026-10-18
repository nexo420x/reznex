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
  Search,
  AlertTriangle,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─────────────────────────────────────────────────────────────────────────
   Same system as the homepage, with type one step heavier:
   headings 700, UI labels 600, body 500 (was 400/600/400).
   Yellow only appears on the hero's solder pads on this page.
   ───────────────────────────────────────────────────────────────────────── */

const YELLOW = "#facc15";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const H2 =
  "[font-size:clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]";

/* ─── Hero motion ──────────────────────────────────────────────────────── */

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
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {TRACES.map((trace, i) => {
        const delay = 0.35 + i * 0.12;
        return (
          <g key={trace.d}>
            <motion.path
              d={trace.d}
              fill="none"
              stroke="currentColor" className="text-zinc-900 dark:text-zinc-300"
              strokeOpacity={0.16}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay }}
            />
            <motion.circle
              cx={trace.pad[0]}
              cy={trace.pad[1]}
              r={4}
              fill={YELLOW}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: delay + 1.4 }}
            />
          </g>
        );
      })}
    </svg>
  );
}

// ─── Structura Lecțiilor Smart Home (neschimbată) ───────────────────────────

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

/* ─── Lesson card ──────────────────────────────────────────────────────── */

type CardLabels = { learn: string; level: string; read: string; start: string };

function LessonCard({
  lesson,
  featured,
  labels,
}: {
  lesson: SmartHomeLesson;
  featured: boolean;
  labels: CardLabels;
}) {
  const Icon = lesson.icon;

  return (
    <Link
      href={`/smarthome/${lesson.slug}`}
      className={[
        "group flex h-full flex-col justify-between rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/60 dark:border-white/[0.08] p-7 sm:p-8",
        "transition-[transform,background-color] duration-200 ease-out active:scale-[0.985] active:duration-75",
        "[@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#18181b]",
        featured ? "lg:col-span-3 lg:rounded-[32px] lg:p-12" : "",
        FOCUS,
      ].join(" ")}
    >
      <div className={featured ? "grid gap-10 lg:grid-cols-2 lg:gap-16" : ""}>
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2.5 text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">
              <Icon size={22} strokeWidth={1.75} className="shrink-0 text-zinc-900 dark:text-white" aria-hidden="true" />
              {lesson.categoryLabel}
            </span>
            <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
              <Clock size={14} strokeWidth={2} aria-hidden="true" />
              {lesson.durationMinutes} min
            </span>
          </div>

          {featured && <p className="mt-10 text-[13px] font-semibold text-zinc-950 dark:text-white dark:text-white">{labels.start}</p>}

          <h3
            className={`font-bold text-zinc-950 dark:text-white [text-wrap:balance] ${
              featured
                ? "mt-2 [font-size:clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] tracking-[-0.03em]"
                : "mt-8 text-[1.375rem] leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {lesson.title}
          </h3>
          <p className={`mt-3 font-medium leading-[1.5] text-zinc-600 dark:text-zinc-300 dark:text-zinc-400 [text-wrap:pretty] ${featured ? "max-w-lg text-[17px]" : "text-[15px]"}`}>
            {lesson.analogy}
          </p>
        </div>

        <div className={featured ? "lg:self-end" : "mt-6 border-t border-zinc-200 dark:border-white/[0.08] pt-5"}>
          <p className="text-[13px] font-semibold text-zinc-950 dark:text-white dark:text-white">{labels.learn}</p>
          <p className={`mt-1.5 font-medium leading-[1.5] text-zinc-600 dark:text-zinc-300 ${featured ? "text-[17px]" : "text-[15px]"}`}>
            {lesson.unlockedSkill}
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
          {labels.level}: <span className="font-semibold text-zinc-950 dark:text-white">{lesson.difficulty}</span>
        </span>
        <span className="inline-flex items-center text-[15px] font-semibold text-zinc-950 dark:text-white">
          {labels.read}
          <ChevronRight
            size={18}
            strokeWidth={2}
            className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

// ─── Pagina ──────────────────────────────────────────────────────────────

export default function SmartHomePages() {
  const t = useTranslations();
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => (en ? english : ro);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const lessonEnglish: Record<string, { title: string; categoryLabel: string; analogy: string; unlockedSkill: string; difficulty: string }> = {
    introducere: { title: "What does a smart home really mean?", categoryLabel: "Core concepts", analogy: "A traditional home waits for you to flip a switch. A smart home already knows you’ve entered the room.", unlockedSkill: "Understand the difference between app control and truly autonomous automations.", difficulty: "Beginner" },
    "wifi-zigbee": { title: "Wi-Fi, Zigbee, or Matter: which should you choose?", categoryLabel: "Core concepts", analogy: "Wi-Fi is like a busy highway, while Zigbee is a network of dedicated bike lanes.", unlockedSkill: "Choose a protocol that lets you add sensors without clogging your home network.", difficulty: "Beginner" },
    "iluminat-inteligent": { title: "Smart bulbs, LED strips, and switches", categoryLabel: "Comfort & ambience", analogy: "A smart switch gives your old bulb a brain; a smart bulb can change its own colour.", unlockedSkill: "Know when to replace the bulb and when to replace the wall switch.", difficulty: "Beginner" },
    "prize-si-aparate-clasice": { title: "Make old appliances smart", categoryLabel: "Comfort & ambience", analogy: "A smart plug is an electronic gatekeeper that switches power on or off when you ask.", unlockedSkill: "Automate coffee machines, heaters, or air purifiers without replacing them.", difficulty: "Beginner" },
    "senzori-de-miscare": { title: "A home that knows when you’re in the room", categoryLabel: "Comfort & ambience", analogy: "A PIR sensor spots movement, while a presence sensor can detect you even when you sit still.", unlockedSkill: "Set up lights that turn off only after you’ve really left the room.", difficulty: "Intermediate" },
    siguranta: { title: "Water, gas, and smoke sensors", categoryLabel: "Safety & security", analogy: "An invisible watchdog can shut off the water before a leak ruins the floor.", unlockedSkill: "Build an automatic system that detects water or gas leaks and sends alerts.", difficulty: "Intermediate" },
    "securitate-smart-home": { title: "Door sensors, smart locks, and cameras", categoryLabel: "Safety & security", analogy: "A virtual guard can lock the door when you leave and alert you if a window is open.", unlockedSkill: "Set up an Away mode and manage access to your home from your phone.", difficulty: "Intermediate" },
    "termostate-si-climatizare": { title: "Smart thermostats and lower energy bills", categoryLabel: "Energy efficiency", analogy: "An autopilot for your heating: it turns the heat down when you leave and pauses it while you air out the room.", unlockedSkill: "Cut gas and electricity use without giving up thermal comfort.", difficulty: "Intermediate" },
    "asistenti-vocali-si-rutine": { title: "Voice control with Alexa, Google, and Siri", categoryLabel: "Comfort & ambience", analogy: "One phrase like “Good night” can turn off every light and lock the doors at once.", unlockedSkill: "Create routines triggered by voice commands or your phone’s location.", difficulty: "Beginner" },
    "ecosisteme-si-hub-uri": { title: "Home Assistant: local control without the cloud", categoryLabel: "Advanced", analogy: "Your private control centre keeps working even if the neighbourhood internet goes down.", unlockedSkill: "Explore the open-source platform that brings different brands together in one private interface.", difficulty: "Advanced" },
  };
  const localizedLessons = SMARTHOME_LESSONS.map((lesson) =>
    en ? ({ ...lesson, ...lessonEnglish[lesson.slug] } as SmartHomeLesson) : lesson
  );

  const query = searchQuery.trim().toLowerCase();
  const filteredLessons = localizedLessons.filter((lesson) => {
    const matchesTab = activeTab === "all" || lesson.category === activeTab;
    const matchesSearch =
      !query ||
      lesson.title.toLowerCase().includes(query) ||
      lesson.analogy.toLowerCase().includes(query) ||
      lesson.unlockedSkill.toLowerCase().includes(query);
    return matchesTab && matchesSearch;
  });

  const showFeatured = activeTab === "all" && !query;

  const labels: CardLabels = {
    learn: tr("Ce înveți", "What you’ll learn"),
    level: tr("Nivel", "Level"),
    read: tr("Citește ghidul", "Read the guide"),
    start: tr("Începe de aici", "Start here"),
  };

  const tabs = [
    { id: "all", label: t("smart.all", "Toate ghidurile") },
    { id: "baza", label: t("smart.basics", "Noțiuni de bază") },
    { id: "confort", label: t("smart.comfort", "Confort & iluminat") },
    { id: "siguranta", label: t("smart.safety", "Siguranță & senzori") },
    { id: "eficienta", label: t("smart.efficiency", "Eficiență & facturi") },
    { id: "avansati", label: t("smart.assistant", "Home Assistant") },
  ];

  const tips = [
    {
      title: tr("Siguranța electrică înainte de toate", "Electrical safety comes first"),
      desc: tr(
        "Oprește întotdeauna siguranța generală când umbli la prize sau întrerupătoare. Folosește un creion de tensiune pentru verificare.",
        "Always switch off the circuit breaker before working on outlets or switches. Use a voltage tester to confirm the power is off."
      ),
    },
    {
      title: tr("Verifică nulul (N) la întrerupătoare", "Check for a neutral wire"),
      desc: tr(
        'Multe întrerupătoare smart au nevoie de firul de nul. Verifică doza înainte de a cumpăra echipamentul sau alege varianta "No Neutral".',
        "Many smart switches need a neutral wire. Check the wall box before buying, or choose a model designed to work without one."
      ),
    },
    {
      title: tr("Nu suprasolicita prizele smart", "Don’t overload smart plugs"),
      desc: tr(
        "Verifică puterea maximă suportată (ex: 10A sau 16A). Nu conecta consumatori uriași (aeroterme mari, aparate de sudură) pe prize slabe.",
        "Check the rated current (for example, 10 A or 16 A). Don’t connect high-power appliances to a plug that isn’t rated for them."
      ),
    },
    {
      title: tr("Păstrează controlul manual", "Keep manual control available"),
      desc: tr(
        "O automatizare bună trebuie să funcționeze și manual. Dacă pică internetul sau bateria senzorului, lumina trebuie să poată fi aprinsă și din perete.",
        "A good automation should still let you control things manually. If the internet or a sensor battery fails, you should still be able to turn the light on at the wall."
      ),
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily:
            "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />

        <main className="flex-1">
          {/* Hero + search */}
          <section className="relative isolate overflow-hidden px-5 pb-14 pt-32 text-center sm:px-8 sm:pb-20 sm:pt-40">
            <HeroTraces />

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto flex max-w-4xl flex-col items-center"
            >
              <motion.h1
                variants={heroItem}
                className="[font-size:clamp(2.5rem,6.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
              >
                {t("smart.title", "Automatizări casnice.")}
                <span className="block text-zinc-400 dark:text-zinc-400">
                  {tr("Explicate", "Made simple")} {t("smart.titleAccent", "pe înțelesul oricui.")}
                </span>
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,2vw,1.25rem)] font-medium leading-[1.5] text-zinc-600 dark:text-zinc-300 dark:text-zinc-400 [text-wrap:pretty]"
              >
                {t(
                  "smart.description",
                  "Află cum îți faci casa mai confortabilă, mai sigură și mai economică, pas cu pas, fără termeni complicați."
                )}
              </motion.p>

              <motion.div variants={heroItem} className="relative mt-10 w-full max-w-md">
                <label htmlFor="smart-search" className="sr-only">
                  {tr("Caută un ghid", "Search guides")}
                </label>
                <Search
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  id="smart-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("smart.search", "Caută: Zigbee, senzori, becuri, termostat")}
                  className="h-12 w-full rounded-full bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] pl-12 pr-5 text-base font-medium text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20"
                />
              </motion.div>
            </motion.div>
          </section>

          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
            {/* Safety notice: calm, but impossible to miss */}
            <aside
              aria-labelledby="safety-title"
              className="mx-auto mb-14 max-w-3xl rounded-[24px] bg-amber-50 dark:bg-amber-950/20 p-6 ring-1 ring-inset ring-amber-900/10 dark:ring-amber-500/20 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <AlertTriangle size={24} strokeWidth={1.75} className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <div>
                  <h2 id="safety-title" className="text-[17px] font-semibold tracking-[-0.01em] text-amber-950 dark:text-amber-200">
                    {t("smart.safetyTitle", "Avertisment de siguranță și mod de lucru")}
                  </h2>
                  <p className="mt-2 text-[15px] font-medium leading-[1.55] text-amber-950 dark:text-amber-200/80">
                    {tr("Toate tutorialele, ghidurile și recomandările hardware oferite pe platforma ", "All tutorials, guides, and hardware recommendations on ")}
                    <strong className="font-semibold text-amber-950 dark:text-amber-200">Reznex</strong>
                    {tr(" au un caracter ", " are for ")}
                    <strong className="font-semibold text-amber-950 dark:text-amber-200">{tr("pur informativ și educațional", "informational and educational purposes only")}</strong>
                    {tr(
                      ". Lucrul cu tensiunea electrică (230V) sau modificarea instalațiilor de gaz și apă implică riscuri. Reznex nu își asumă răspunderea pentru eventuale daune materiale, defecțiuni ale echipamentelor sau accidente cauzate de montarea incorectă a dispozitivelor. Opriți întotdeauna alimentarea de la tabloul electric și consultați un specialist autorizat pentru intervenții pe rețeaua electrică.",
                      ". Working with mains voltage (230 V) or modifying gas or water systems can be dangerous. Reznex isn’t responsible for property damage, equipment failures, or accidents caused by incorrect installation. Always switch off power at the breaker and hire a qualified professional for work on your electrical system."
                    )}
                  </p>
                  <p className="mt-3 text-[15px] font-medium text-amber-950 dark:text-amber-200">
                    {tr("Prin utilizarea acestor resurse, ești de acord cu ", "By using these resources, you agree to the ")}
                    <Link
                      href="/terms"
                      className={`rounded-sm font-semibold underline decoration-amber-900/30 underline-offset-4 transition-colors hover:decoration-amber-950 ${FOCUS}`}
                    >
                      {tr("Termenii și Condițiile Reznex", "Reznex Terms and Conditions")}
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </aside>

            {/* Filters */}
            <div
              role="group"
              aria-label={tr("Filtrează ghidurile", "Filter guides")}
              className="-mx-5 flex overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="mx-auto flex gap-2">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={[
                        "h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold",
                        "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] active:duration-75",
                        isActive ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm" : "bg-[#f5f5f7] dark:bg-[#121215] text-zinc-700 dark:text-zinc-300 border border-transparent dark:border-white/[0.06] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#18181b]",
                        FOCUS,
                      ].join(" ")}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lessons */}
            <section aria-label={tr("Ghiduri", "Guides")} className="mt-10 pb-24 sm:pb-32">
              {filteredLessons.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredLessons.map((lesson, index) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      featured={showFeatured && index === 0}
                      labels={labels}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center" role="status">
                  <p className="text-[17px] font-medium text-zinc-600 dark:text-zinc-400">
                    {tr("Nu am găsit niciun ghid pentru căutarea ta.", "No guides match your search.")}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("all");
                      setSearchQuery("");
                    }}
                    className={`mt-4 inline-flex h-11 items-center rounded-full bg-zinc-950 dark:bg-white px-6 text-[15px] font-semibold text-white dark:text-black transition-transform duration-150 active:scale-[0.97] active:duration-75 ${FOCUS}`}
                  >
                    {tr("Resetează filtrele", "Reset filters")}
                  </button>
                </div>
              )}
            </section>

            {/* Installation rules: the one dark moment */}
            <section aria-labelledby="rules-title" className="pb-24 sm:pb-32">
              <div className="rounded-[32px] bg-zinc-950 dark:bg-[#121215] border border-zinc-800 dark:border-white/[0.08] px-7 py-12 sm:px-14 sm:py-16">
                <h2 id="rules-title" className={`${H2} max-w-[22ch] !text-white`}>
                  {tr("Reguli de aur la montarea dispozitivelor smart", "Smart device installation: essential safety tips")}
                </h2>
                <p className="mt-4 max-w-xl text-[17px] font-medium leading-[1.5] text-zinc-400">
                  {tr(
                    "Instalarea echipamentelor inteligente trebuie făcută cu atenție, ca să eviți scurtcircuitele, suprasolicitarea rețelei sau întreruperile nedorite.",
                    "Always install smart devices carefully to avoid short circuits, overloaded circuits, or unexpected outages."
                  )}
                </p>

                <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
                  {tips.map((tip) => (
                    <div key={tip.title} className="border-t border-white/10 pt-6">
                      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-white">{tip.title}</h3>
                      <p className="mt-2 text-[15px] font-medium leading-[1.55] text-zinc-400">{tip.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-12 text-[15px] font-medium text-zinc-400">
                  {tr(
                    "Reznex promovează automatizările sigure și eficiente. Citește integral ",
                    "Reznex promotes safe, efficient automation. Please read the full "
                  )}
                  <Link
                    href="/terms"
                    className="rounded-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {tr("Termenii și Condițiile Reznex", "Reznex Terms and Conditions")}
                  </Link>
                  .
                </p>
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