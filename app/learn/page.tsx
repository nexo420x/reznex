"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import HeroTraces from "@/components/HeroTraces";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import { BookOpen, Clock, ArrowRight, Search, SlidersHorizontal } from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// --- DATA STRUCTURE ---
export type CategoryKey = "all" | "discrete" | "mcu" | "protocols";

interface LectieIndex {
  slug: string;
  titlu: string;
  descriere: string;
  categoryKey: "discrete" | "mcu" | "protocols";
  categorie: string;
  categorieEn: string;
  timpCitire: string;
  hasCalculator?: boolean;
}

const LECTII: LectieIndex[] = [
  {
    slug: "rezistor",
    titlu: "Rezistența Electrică și Divizorul de Tensiune",
    descriere:
      "Controlează fluxul de curent și învață cum să cobori tensiuni mari pentru a citi în siguranță senzori cu un Arduino sau ESP32.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
    hasCalculator: true,
  },
  {
    slug: "condensator",
    titlu: "Condensatorul – Rezervorul și Filtrul de Energie",
    descriere:
      "Stocarea energiei și netezirea fluctuațiilor. De ce se pune condensator de 100nF lângă orice cip pentru a opri restarturile inexplicabile.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "4 min",
    hasCalculator: true,
  },
  {
    slug: "dioda",
    titlu: "Dioda – Supapa de Sens a Curentului",
    descriere:
      "Protecție la polaritate inversă și redresare AC/DC. Înțelege căderea de tensiune Vf și cum eviți arderea plăcilor de dezvoltare.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
    hasCalculator: true,
  },
  {
    slug: "tranzistor",
    titlu: "Tranzistorul – Robinetul și Comutatorul Electronic",
    descriere:
      "Piesa fundamentală a calculatoarelor. Cum comanzi un consumator mare (motor, LED strip) dintr-un pin de microcontroler de 3.3V.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
    hasCalculator: true,
  },
  {
    slug: "releu",
    titlu: "Releul – Puntea de Izolare Galvanică",
    descriere:
      "Comută aparate de 230V în siguranță deplină, menținând separare fizică totală între microcontroler și tensiunea de rețea.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "4 min",
  },
  {
    slug: "regulator",
    titlu: "Regulatorul de Tensiune – Stabilitate și Disipare",
    descriere:
      "Menține 5V sau 3.3V impecabili dintr-o baterie instabilă. Când ai nevoie de radiator și diferența între liniar (LDO) și buck converter.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
  },
  {
    slug: "microcontroller",
    titlu: "Microcontrolerul – Arhitectură și Selecție Hardware",
    descriere:
      "Creierul oricărui sistem embedded: nucleu, ceas, memorie Flash, SRAM și periferice GPIO. Cum alegi cipul optim pentru proiectul tău.",
    categoryKey: "mcu",
    categorie: "Microcontrolere & IoT",
    categorieEn: "Microcontrollers & IoT",
    timpCitire: "6 min",
  },
  {
    slug: "esp32",
    titlu: "ESP32 – Dual-Core, Wi-Fi & Bluetooth în IoT",
    descriere:
      "Pinout esențial, antenă RF integrată, protocoale wireless, moduri Deep Sleep și capcane hardware de evitat la boot.",
    categoryKey: "mcu",
    categorie: "Microcontrolere & IoT",
    categorieEn: "Microcontrollers & IoT",
    timpCitire: "6 min",
  },
  {
    slug: "senzordht",
    titlu: "Senzorul DHT – Protocol 1-Wire & Monitorizare Mediu",
    descriere:
      "Cum citește temperatura și umiditatea, rezistența pull-up necesară pe linia de date și integrarea corectă în firmware.",
    categoryKey: "mcu",
    categorie: "Microcontrolere & IoT",
    categorieEn: "Microcontrollers & IoT",
    timpCitire: "4 min",
  },
  {
    slug: "i2c",
    titlu: "I2C – Magistrala Serială pe 2 Fire (SDA & SCL)",
    descriere:
      "Conectează zeci de senzori pe aceiași doi pini. Adresare hexazecimală, rezistențe de pull-up și depanarea erorilor de comunicare.",
    categoryKey: "protocols",
    categorie: "Protocoale & Cablaje",
    categorieEn: "Protocols & Wiring",
    timpCitire: "5 min",
  },
  {
    slug: "spi",
    titlu: "SPI – Magistrală Sincronă de Mare Viteză",
    descriere:
      "Transfer rapid pe 4 fire (MOSI, MISO, SCK, CS) pentru ecrane TFT, carduri microSD și module radio transceiver de mare debit.",
    categoryKey: "protocols",
    categorie: "Protocoale & Cablaje",
    categorieEn: "Protocols & Wiring",
    timpCitire: "5 min",
  },
  {
    slug: "cablaje",
    titlu: "Proiectare Cablaje & Integritatea Semnalului",
    descriere:
      "Reguli de aur pentru trasee curate pe PCB, plan de masă (GND Plane), căi de curent mare și eliminarea buclelor de zgomot.",
    categoryKey: "protocols",
    categorie: "Protocoale & Cablaje",
    categorieEn: "Protocols & Wiring",
    timpCitire: "5 min",
  },
];

const LESSONS_EN: Record<string, { title: string; description: string }> = {
  rezistor: {
    title: "Electrical Resistance & Voltage Divider",
    description:
      "Learn how resistors throttle current and how a voltage divider safely scales down voltages for sensitive microcontroller ADC pins.",
  },
  condensator: {
    title: "The Capacitor: Energy Buffer & Filter",
    description:
      "Filtering noise and smoothing ripples. Why every IC requires a 100nF decoupling capacitor right next to its VCC pin.",
  },
  dioda: {
    title: "The Diode: One-Way Electrical Valve",
    description:
      "Reverse polarity protection and AC/DC rectification. Understand forward voltage drop Vf and how to prevent blown chips.",
  },
  tranzistor: {
    title: "The Transistor: Electronic Switch & Amplifier",
    description:
      "The building block of computing. How to switch high-current loads like motors or LED strips from a low-voltage 3.3V GPIO.",
  },
  releu: {
    title: "The Relay: Galvanic Isolation Bridge",
    description:
      "Switch 230V mains loads with complete safety, keeping physical isolation between sensitive logic and lethal voltages.",
  },
  regulator: {
    title: "Voltage Regulators: Steady Rails & Thermal Limits",
    description:
      "Keep stable 3.3V or 5V rails from fluctuating battery supplies. When you need a heatsink and switching buck vs linear LDO.",
  },
  microcontroller: {
    title: "The Microcontroller: Hardware Architecture",
    description:
      "The brain of embedded systems: core, clocks, Flash, SRAM, and GPIO peripherals. How to choose the right MCU for your design.",
  },
  esp32: {
    title: "ESP32: Dual-Core IoT Powerhouse",
    description:
      "Essential pinouts, onboard RF, wireless stacks, deep-sleep current saving, and boot-strapping pin traps to avoid.",
  },
  senzordht: {
    title: "DHT Sensors: 1-Wire Protocol & Telemetry",
    description:
      "How capacitive humidity and NTC thermistors work, pull-up resistors on the data line, and robust timing in firmware.",
  },
  i2c: {
    title: "I2C Bus: 2-Wire Communication (SDA & SCL)",
    description:
      "Daisy-chain dozens of sensors on just two pins. 7-bit addressing, pull-up sizing, and bus-hang debugging.",
  },
  spi: {
    title: "SPI Bus: High-Speed Synchronous Protocol",
    description:
      "Ultra-fast 4-wire transfer (MOSI, MISO, SCK, CS) designed for color TFT displays, SD cards, and high-throughput RF chips.",
  },
  cablaje: {
    title: "PCB Routing & Signal Integrity Foundations",
    description:
      "Best practices for clean traces, solid ground planes, decoupling loops, and keeping EMI from ruining your circuits.",
  },
};

const LECTIE_ICONS: Record<string, React.ReactNode> = {
  rezistor: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h4l2-4 3 8 3-8 3 8 2-4h3" />
    </svg>
  ),
  condensator: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h7M15 12h7" />
      <path d="M9 5v14M15 5v14" />
    </svg>
  ),
  dioda: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h6" />
      <path d="M9 6l8 6-8 6z" />
      <path d="M17 6v12" />
      <path d="M17 12h4" />
    </svg>
  ),
  tranzistor: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M10 7v10" />
      <path d="M10 10l5-3" />
      <path d="M10 14l5 3" />
      <path d="M14 16l1 1-1.5.5" />
    </svg>
  ),
  releu: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 12h3" />
      <path d="M10 12l4-3" />
      <path d="M14 12h3" />
    </svg>
  ),
  regulator: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15a8 8 0 1116 0" />
      <path d="M12 15l3.5-4.5" />
      <path d="M12 15h.01" />
    </svg>
  ),
  microcontroller: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M12 2v4M15 2v4M9 18v4M12 18v4M15 18v4M2 9h4M2 12h4M2 15h4M18 9h4M18 12h4M18 15h4" />
    </svg>
  ),
  esp32: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="16" height="13" rx="2" />
      <path d="M7 19v2M12 19v2M17 19v2M7 3v3M12 3v3M17 3v3" />
      <circle cx="12" cy="12.5" r="2.5" />
    </svg>
  ),
  senzordht: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13.5V4a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
    </svg>
  ),
  i2c: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="18" cy="17" r="2.5" />
      <path d="M8.2 11l7.6-3.3" />
      <path d="M8.2 13l7.6 3.3" />
    </svg>
  ),
  spi: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
      <path d="M8 6l-2 3 2 3" />
      <path d="M16 12l2 3-2 3" />
    </svg>
  ),
  cablaje: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2v4M15 2v4" />
      <path d="M7 6h10v4a5 5 0 01-10 0V6z" />
      <path d="M12 15v3M9 20h6" />
    </svg>
  ),
};

export default function LearnIndex() {
  const { locale } = useLocale();
  const isEnglish = locale === "en";

  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLectii = useMemo(() => {
    return LECTII.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryKey === activeCategory;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const enData = LESSONS_EN[item.slug];
      const matchRo =
        item.titlu.toLowerCase().includes(q) ||
        item.descriere.toLowerCase().includes(q) ||
        item.categorie.toLowerCase().includes(q);
      const matchEn =
        enData &&
        (enData.title.toLowerCase().includes(q) ||
          enData.description.toLowerCase().includes(q));

      return matchesCategory && (matchRo || matchEn);
    });
  }, [activeCategory, searchQuery]);

  const categories: { id: CategoryKey; label: string }[] = [
    { id: "all", label: isEnglish ? "All lessons" : "Toate lecțiile" },
    { id: "discrete", label: isEnglish ? "Discrete components" : "Componente discrete" },
    { id: "mcu", label: isEnglish ? "Microcontrollers & IoT" : "Microcontrolere & IoT" },
    { id: "protocols", label: isEnglish ? "Protocols & PCB" : "Protocoale & cablaje" },
  ];
  const resetFilters = () => { setActiveCategory("all"); setSearchQuery(""); };

  return (
    <div className={`${inter.variable} flex min-h-screen flex-col bg-[#fbfbfd] text-zinc-950 antialiased selection:bg-[#facc15] selection:text-black dark:bg-[#09090b] dark:text-zinc-100`} style={{ fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <Navbar />
      <main className="flex-1">
        <section aria-labelledby="learn-title" className="relative isolate overflow-hidden px-5 pb-14 pt-24 text-center sm:px-8 sm:pb-20 sm:pt-32">
          <HeroTraces />
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            <p className="mb-5 flex items-center gap-2 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
              {isEnglish ? "Electronics, step by step" : "Electronică, pas cu pas"}
            </p>
            <h1 id="learn-title" className="text-[clamp(2.5rem,6.5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.045em] [text-wrap:balance]">
              {isEnglish ? "Understand electronics." : "Înțelege electronica."}
              <span className="mt-1 block text-zinc-500 dark:text-zinc-400">{isEnglish ? "Bring your ideas to life." : "Dă viață ideilor tale."}</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-600 [text-wrap:pretty] dark:text-zinc-400 sm:text-lg">
              {isEnglish ? "From your first resistor to connected circuits. Explore real components, practical explanations, and interactive calculators at your own pace." : "De la primul rezistor la circuite conectate. Descoperă componente reale, explicații practice și calculatoare interactive, în ritmul tău."}
            </p>
            <div className="relative mt-9 w-full max-w-md">
              <label htmlFor="learn-search" className="sr-only">{isEnglish ? "Search lessons" : "Caută lecții"}</label>
              <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
              <input id="learn-search" type="search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={isEnglish ? "Search: resistor, SPI, ESP32…" : "Caută: rezistor, SPI, ESP32…"} className="h-12 w-full rounded-full border border-zinc-200/80 bg-[#f5f5f7] pl-12 pr-5 text-base text-zinc-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-zinc-500 focus:border-zinc-400 focus:ring-4 focus:ring-zinc-950/5 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:placeholder:text-zinc-400 dark:focus:border-white/30 dark:focus:ring-white/10" />
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <span>{isEnglish ? `${LECTII.length} practical lessons` : `${LECTII.length} lecții practice`}</span>
              <span className="inline-flex items-center gap-1.5"><SlidersHorizontal size={13} aria-hidden="true" />{isEnglish ? "Interactive calculators" : "Calculatoare interactive"}</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="learn-catalog" className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-8 sm:pb-32">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="learn-catalog" className="text-2xl font-semibold tracking-tight sm:text-3xl">{isEnglish ? "Find your next lesson." : "Alege următoarea lecție."}</h2>
            <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">{isEnglish ? `${filteredLectii.length} of ${LECTII.length} lessons` : `${filteredLectii.length} din ${LECTII.length} lecții`}</p>
          </div>
          <div role="group" aria-label={isEnglish ? "Filter lessons" : "Filtrează lecțiile"} className="-mx-5 mb-7 flex gap-2 overflow-x-auto px-5 py-2 sm:mx-0 sm:px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map(category => (
              <button key={category.id} type="button" aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)} className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-[color,background-color,transform] duration-200 active:scale-[0.97] motion-reduce:transform-none ${activeCategory === category.id ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-[#eeeef1] text-zinc-700 hover:bg-zinc-200 dark:bg-[#18181b] dark:text-zinc-300 dark:hover:bg-zinc-800"}`}>
                {category.label}
              </button>
            ))}
          </div>

          {filteredLectii.length === 0 ? (
            <div className="rounded-[28px] border border-zinc-200 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-[#18181b]">
              <BookOpen size={32} aria-hidden="true" className="mx-auto mb-4 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-lg font-semibold">{isEnglish ? "No lessons found." : "Nu am găsit lecții."}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{isEnglish ? "Try another search or explore all categories." : "Încearcă altă căutare sau explorează toate categoriile."}</p>
              <button type="button" onClick={resetFilters} className="mt-6 min-h-11 rounded-full bg-zinc-950 px-6 text-sm font-medium text-white dark:bg-white dark:text-zinc-950">{isEnglish ? "Reset filters" : "Resetează filtrele"}</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filteredLectii.map(lectie => {
                const enData = LESSONS_EN[lectie.slug];
                const title = isEnglish && enData ? enData.title : lectie.titlu;
                const desc = isEnglish && enData ? enData.description : lectie.descriere;
                const categoryLabel = isEnglish ? lectie.categorieEn : lectie.categorie;
                return (
                  <article key={lectie.slug} className="group relative flex h-full flex-col rounded-[28px] border border-zinc-200/80 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.025)] transition-[background-color,border-color,box-shadow] duration-200 hover:border-zinc-300 hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.2)] dark:border-white/10 dark:bg-[#18181b] dark:hover:border-white/20 dark:hover:bg-[#202024] sm:p-7">
                    <div className="mb-6 flex items-center justify-between gap-3">
                      <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">{LECTIE_ICONS[lectie.slug]}</span>
                      <BookmarkButton variant="icon" className="relative z-10 min-h-11 min-w-11" item={{ id: `learn-${lectie.slug}`, title, category: `${isEnglish ? "Lesson" : "Lecție"} ${categoryLabel}`, url: `/learn/${lectie.slug}` }} />
                    </div>
                    <p className="mb-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">{categoryLabel}</p>
                    <h3 className="text-xl font-semibold leading-snug tracking-[-0.025em]">
                      <Link href={`/learn/${lectie.slug}`} className="rounded-md after:absolute after:inset-0 after:rounded-[28px]">{title}</Link>
                    </h3>
                    <p className="mb-7 mt-3 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">{desc}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5"><Clock size={13} aria-hidden="true" />{lectie.timpCitire}</span>
                      {lectie.hasCalculator && <span className="inline-flex items-center gap-1.5"><SlidersHorizontal size={13} aria-hidden="true" />{isEnglish ? "Interactive" : "Interactiv"}</span>}
                    </div>
                    <div aria-hidden="true" className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-sm font-medium dark:border-white/[0.08]">
                      <span>{isEnglish ? "Explore lesson" : "Explorează lecția"}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffad42] text-zinc-950"><ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" /></span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
