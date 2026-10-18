"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import BookmarkButton from "@/components/BookmarkButton";
import { Clock, ChevronRight, Unlock, Search, AlertTriangle, Scale, X } from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

/* Tokens: pagină #fbfbfd, suprafețe #f5f5f7, galben rezervat acțiunilor. Easing Apple peste tot. */
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;
const H2 = "text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-950 [text-wrap:balance] dark:text-zinc-100 ";

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };
const cardIn: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: APPLE_EASE, delay: Math.min(i, 8) * 0.05 } }),
};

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

const LEVEL: Record<Lesson["difficulty"], 1 | 2 | 3> = { "Ușor": 1, Mediu: 2, Avansat: 3 };

/* Nivelul ca trei puncte: se citește dintr-o privire, fără text în plus. */
function LevelDots({ level }: { level: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-1.5 w-1.5 rounded-full ${n <= level ? "bg-zinc-900" : "bg-zinc-300"}`} />
      ))}
    </span>
  );
}

// ─── Pagina ────────────────────────────────────────────────────────────────

export default function LearnPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const localizedLessons = LESSONS_DATA.map((lesson) => {
    const level = LEVEL[lesson.difficulty];
    const english = LESSONS_EN[lesson.slug];
    if (!isEnglish || !english) return { ...lesson, level };
    return {
      ...lesson,
      level,
      title: english.title,
      categoryLabel: english.category,
      analogy: english.analogy,
      unlockedSkill: english.skill,
      difficulty: (lesson.difficulty === "Ușor" ? "Beginner" : lesson.difficulty === "Mediu" ? "Intermediate" : "Advanced") as string,
    };
  });

  const q = searchQuery.toLowerCase();
  const filteredLessons = localizedLessons.filter((lesson) => {
    const matchesTab = activeTab === "all" || lesson.category === activeTab;
    const matchesSearch = lesson.title.toLowerCase().includes(q) || lesson.analogy.toLowerCase().includes(q) || lesson.unlockedSkill.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const tabs = [
    { id: "all", label: isEnglish ? "All lessons" : "Toate lecțiile" },
    { id: "retele", label: isEnglish ? "How networks work" : "Cum funcționează rețelele" },
    { id: "atacuri", label: isEnglish ? "Types of attacks" : "Tipuri de atacuri" },
    { id: "hardware", label: "Hardware & ESP32" },
    { id: "securitate", label: isEnglish ? "How to stay safe" : "Cum te protejezi" },
  ];

  const laws = isEnglish
    ? [
        { title: "Criminal Code Art. 360 — Illegal access", text: "Unauthorized access to a computer system is punishable by 3 months to 3 years in prison or a fine." },
        { title: "Criminal Code Art. 361 — Illegal interception", text: "Unauthorized interception of a data transmission (for example, a Wi-Fi MITM attack) is punishable by 1 to 5 years in prison." },
        { title: "Criminal Code Art. 362 — Data interference", text: "Unauthorized alteration, deletion, or blocking of data is punishable by 1 to 5 years in prison." },
        { title: "Criminal Code Art. 363 — System disruption", text: "Seriously disrupting a system’s operation (for example, through DDoS or deauthentication attacks) is punishable by 2 to 7 years in prison." },
      ]
    : [
        { title: "Art. 360 Cod Penal – Accesul ilegal", text: "Accesul fără drept la un sistem informatic se pedepsește cu închisoare de la 3 luni la 3 ani sau cu amendă." },
        { title: "Art. 361 Cod Penal – Interceptarea ilegală", text: "Interceptarea neautorizată a unei transmisii de date (ex: atacuri MITM pe Wi-Fi) se pedepsește cu închisoare de la 1 la 5 ani." },
        { title: "Art. 362 Cod Penal – Alterarea datelor", text: "Modificarea, ștergerea sau blocarea accesului la date fără drept se pedepsește cu închisoare de la 1 la 5 ani." },
        { title: "Art. 363 Cod Penal – Perturbarea sistemelor", text: "Fapta de a perturba grav funcționarea unui sistem (ex: atacuri DDoS sau Deauth) se pedepsește cu închisoare de la 2 la 7 ani." },
      ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 antialiased selection:bg-[#facc15] selection:text-black`}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-44">
          {/* Hero */}
          <motion.section variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.div variants={heroItem} className="flex items-center gap-3">
              <span className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">{t("cyber.badge", "Reznex Knowledge Base")}</span>
              <BookmarkButton
                variant="badge"
                item={{
                  id: "cybersecurity-hub",
                  title: isEnglish ? "Cybersecurity & Hacking Guides" : "Ghiduri Cybersecurity & Hackers",
                  category: "Cybersecurity",
                  url: "/cybersecurity",
                }}
              />
            </motion.div>

            <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-zinc-950 dark:text-white [text-wrap:balance]">
              {isEnglish ? "Attacks & Networks." : "Atacuri & Rețele."}
              <span className="block text-zinc-400 dark:text-zinc-400">{isEnglish ? "Explained in plain English." : "Explicate pe românește."}</span>
            </motion.h1>

            <motion.p variants={heroItem} className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
              {isEnglish ? "See how real-world network attacks work—and what a $2 chip has to do with your security." : "Vezi cum se sparg rețelele în lumea reală și ce legătură are un cip de 20 lei cu securitatea ta."}
            </motion.p>

            <motion.div variants={heroItem} className="relative mt-9 w-full max-w-lg">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-zinc-400 dark:text-zinc-400" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={isEnglish ? "Search lessons" : "Caută o lecție"}
                placeholder={isEnglish ? "Search lessons (e.g. Wi-Fi, phishing, ESP32)" : "Caută o lecție (ex: Wi-Fi, Phishing, ESP32)"}
                className="h-12 w-full rounded-full bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/10 pl-11 pr-5 text-[16px] text-zinc-950 dark:text-zinc-100 outline-none transition-[background-color,box-shadow] duration-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-[#18181b] focus:ring-2 focus:ring-zinc-950 dark:focus:ring-amber-400"
              />
            </motion.div>
          </motion.section>

          {/* Avertisment legal: vizibil, dar calm */}
          <motion.aside
            role="note"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: APPLE_EASE, delay: 0.35 }}
            className="mx-auto mt-14 max-w-4xl rounded-[28px] bg-[#fffbeb] dark:bg-[#181612] p-6 ring-1 ring-amber-200/70 dark:ring-amber-500/20 sm:mt-20 sm:rounded-[32px] sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white dark:bg-[#252016] text-amber-700 dark:text-amber-400 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                <AlertTriangle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-zinc-950 dark:text-zinc-50">
                  {isEnglish ? "Legal Notice & Educational Purpose" : t("cyber.legalTitle", "Avertisment Legal & Scop Educațional")}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.55] text-zinc-700 dark:text-zinc-300">
                  {isEnglish ? <>All information, hardware concepts (ESP32, BadUSB), and technical demonstrations on <strong className="font-semibold text-zinc-900 dark:text-white">Reznex</strong> are provided for <strong className="font-semibold text-zinc-900 dark:text-white">strictly educational and preventive purposes</strong>. Reznex does not encourage or support illegal use of this material. Testing or attacking networks and devices without the owner’s prior written permission is a serious offence.</> : <>Toate informațiile, conceptele hardware (ESP32, BadUSB) și demonstrațiile tehnice prezentate pe platforma <strong className="font-semibold text-zinc-900 dark:text-white">Reznex</strong> au un scop <strong className="font-semibold text-zinc-900 dark:text-white">strict educațional și preventiv</strong>. Reznex nu încurajează, nu susține și nu își asumă răspunderea pentru utilizarea acestor noțiuni în scopuri ilegale. Testarea sau atacarea rețelelor și echipamentelor fără acordul prealabil și scris al proprietarului constituie infracțiune gravă.</>}
                </p>
                <p className="mt-3 text-[14px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                  {isEnglish ? "By accessing and reading these materials, you agree to the " : "Prin accesarea și parcurgerea acestor materiale, confirmi că ești de acord cu "}
                  <Link href="/terms" className={`rounded-sm font-medium text-zinc-950 dark:text-zinc-200 underline decoration-zinc-400 dark:decoration-zinc-600 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:hover:decoration-zinc-100 ${FOCUS}`}>
                    {isEnglish ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                  </Link>.
                </p>
              </div>
            </div>
          </motion.aside>

          {/* Filtre */}
          <div className="mt-14 sm:mt-20">
            <div role="group" aria-label={isEnglish ? "Lesson categories" : "Categorii de lecții"} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`h-9 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-medium ${PRESS} ${FOCUS} ${active ? "bg-zinc-950 text-white dark:bg-amber-400 dark:text-black shadow-xs" : "bg-[#f5f5f7] dark:bg-[#121215] text-zinc-700 dark:text-zinc-300 dark:border dark:border-white/[0.08] [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-[#1c1c22]"}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <p role="status" className="mt-4 text-center text-[13px] text-zinc-500 dark:text-zinc-400 tabular-nums">
              {filteredLessons.length} {isEnglish ? (filteredLessons.length === 1 ? "lesson" : "lessons") : filteredLessons.length === 1 ? "lecție" : "lecții"}
            </p>
          </div>

          {/* Lecții */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredLessons.map((lesson, i) => (
              <motion.div key={lesson.id} variants={cardIn} custom={i} initial="hidden" animate="visible">
                <Link
                  href={`/cybersecurity/${lesson.slug}`}
                  className={`group flex h-full flex-col justify-between rounded-[28px] bg-white dark:bg-[#121215] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.06] dark:ring-white/[0.08] dark:hover:ring-white/[0.18] transition-[transform,box-shadow,border-color] duration-300 ${EASE} active:scale-[0.99] [@media(hover:hover)]:hover:shadow-[0_24px_60px_-28px_rgba(24,24,27,0.3)] dark:[@media(hover:hover)]:hover:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)] ${FOCUS}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">{lesson.categoryLabel}</span>
                      <span className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          {lesson.durationMinutes} min
                        </span>
                        <BookmarkButton
                          variant="icon"
                          item={{ id: `cyber-${lesson.slug}`, title: lesson.title, category: "Cybersecurity", url: `/cybersecurity/${lesson.slug}` }}
                        />
                      </span>
                    </div>

                    <h3 className="mt-4 text-[1.375rem] font-semibold leading-[1.18] tracking-[-0.025em] text-zinc-950 dark:text-white [text-wrap:balance] group-hover:text-zinc-900 dark:group-hover:text-amber-400 transition-colors">{lesson.title}</h3>

                    <p className="mt-3 text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">{lesson.analogy}</p>

                    <div className="mt-5 rounded-[20px] bg-[#f5f5f7] dark:bg-[#18181e] p-4 dark:border dark:border-white/5">
                      <p className="flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-zinc-100">
                        <Unlock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        {isEnglish ? "What you'll learn" : "Ce înveți din asta"}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{lesson.unlockedSkill}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 dark:border-white/[0.08] pt-4">
                    <span className="inline-flex items-center gap-2 text-[13px] text-zinc-500 dark:text-zinc-400">
                      <LevelDots level={lesson.level} />
                      <span><span className="sr-only">{isEnglish ? "Level: " : "Nivel: "}</span>{lesson.difficulty}</span>
                    </span>
                    <span className="inline-flex items-center text-[14px] font-medium text-zinc-950 dark:text-zinc-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {isEnglish ? "Read lesson" : "Citește lecția"}
                      <ChevronRight className={`ml-0.5 h-4 w-4 transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredLessons.length === 0 && (
            <div className="mx-auto mt-4 flex max-w-xl flex-col items-center rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/10 px-8 py-14 text-center">
              <p className="text-[17px] font-semibold tracking-[-0.015em] text-zinc-950 dark:text-white">{isEnglish ? "No lessons match your search." : "Nu am găsit nicio lecție conform căutării."}</p>
              <button
                type="button"
                onClick={() => { setActiveTab("all"); setSearchQuery(""); }}
                className={`mt-5 inline-flex h-10 items-center gap-1.5 rounded-full bg-white dark:bg-zinc-800 px-5 text-[14px] font-medium text-zinc-950 dark:text-zinc-100 ring-1 ring-zinc-950/[0.08] dark:ring-white/[0.1] [@media(hover:hover)]:hover:bg-zinc-50 dark:[@media(hover:hover)]:hover:bg-zinc-700 ${PRESS} ${FOCUS}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
                {isEnglish ? "Reset filters" : "Resetează filtrele"}
              </button>
            </div>
          )}

          {/* Cadrul legal */}
          <section aria-labelledby="law-title" className="mt-20 rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] p-6 sm:mt-28 sm:rounded-[40px] sm:p-12">
            <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white dark:bg-[#18181f] text-zinc-900 dark:text-zinc-100 shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:border dark:border-white/10">
              <Scale className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h2 id="law-title" className={`${H2} mt-5 dark:text-white`}>{isEnglish ? "Romanian Legal Framework (Criminal Code)" : "Cadrul legal din România (Codul Penal)"}</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-[1.55] text-zinc-600 dark:text-zinc-400">
              {isEnglish ? <>Unauthorized hacking can lead to criminal liability under <strong className="font-semibold text-zinc-900 dark:text-white">Law No. 161/2003</strong> and the <strong className="font-semibold text-zinc-900 dark:text-white">Romanian Criminal Code</strong> (Title VII — Computer-related offences):</> : <>Practicarea hacking-ului neautorizat atrage răspunderea penală conform <strong className="font-semibold text-zinc-900 dark:text-white">Legii nr. 161/2003</strong> și <strong className="font-semibold text-zinc-900 dark:text-white">Codului Penal Român</strong> (Titlul VII - Infracțiuni informatice):</>}
            </p>

            <ul className="mt-8 grid gap-3 md:grid-cols-2 md:gap-4">
              {laws.map((law) => (
                <li key={law.title} className="rounded-[22px] bg-white dark:bg-[#18181e] dark:border dark:border-white/5 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-zinc-100">{law.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-zinc-600 dark:text-zinc-400">{law.text}</p>
                </li>
              ))}
            </ul>

            <p className="mt-8 flex flex-col items-start gap-1.5 border-t border-zinc-200 dark:border-white/[0.08] pt-6 text-[14px] text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:gap-2">
              <span>{isEnglish ? "Reznex promotes defensive security only. By using the platform, you fully agree to the" : "Reznex promovează exclusiv securitatea defensivă. Prin accesarea platformei, accepți integral"}</span>
              <Link href="/terms" className={`group inline-flex items-center rounded-sm font-medium text-zinc-950 dark:text-zinc-200 ${FOCUS}`}>
                {isEnglish ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                <ChevronRight size={16} strokeWidth={2} className={`ml-0.5 transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
              </Link>
            </p>
          </section>
        </main>

        <Footer />
        <DiscordModal />
      </div>
    </MotionConfig>
  );
}