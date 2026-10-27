"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  AlertTriangle,
  Info,
  Copy,
  Check,
  ShieldAlert,
  ArrowLeft,
  Cpu,
  Terminal,
  HelpCircle,
  Zap,
} from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";

/* ----------------------------------------------------------------------- */
/*  Animații Framer Motion cu tipizare explicită                           */
/* ----------------------------------------------------------------------- */
const superPunchyScroll: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

/* ----------------------------------------------------------------------- */
/*  Types & Data Structure                                                 */
/* ----------------------------------------------------------------------- */
import { BOARDS, type BoardType, type PinCategory, type PinData } from "@/lib/pinout-data";

const CATEGORY_STYLES: Record<
  PinCategory,
  { bg: string; border: string; text: string; label: string }
> = {
  power: { bg: "bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-950/30 ", border: "border-red-200 dark:border-red-400/25 ", text: "text-red-700 dark:text-red-300 ", label: "Alimentare" },
  gnd: { bg: "bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-800 ", border: "border-slate-300 dark:border-white/10 ", text: "text-slate-800 dark:text-zinc-200 ", label: "Masă (GND)" },
  adc: { bg: "bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/30 dark:hover:bg-purple-950/30 ", border: "border-purple-200 dark:border-purple-400/25 ", text: "text-purple-700 dark:text-purple-300 ", label: "Analog (ADC)" },
  pwm: { bg: "bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-950/30 ", border: "border-amber-200 dark:border-amber-400/25 ", text: "text-amber-800 dark:text-amber-300 ", label: "PWM" },
  i2c: { bg: "bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/30 dark:hover:bg-sky-900/40", border: "border-sky-200 dark:border-sky-400/25", text: "text-sky-800 dark:text-sky-300", label: "I2C" },
  spi: { bg: "bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/30 ", border: "border-emerald-200 dark:border-emerald-400/25 ", text: "text-emerald-800 dark:text-emerald-300 ", label: "SPI" },
  uart: { bg: "bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/30 dark:hover:bg-orange-950/30 ", border: "border-orange-200 dark:border-orange-400/25 ", text: "text-orange-800 dark:text-orange-300 ", label: "Serial (UART)" },
  gpio: { bg: "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-800 ", border: "border-zinc-200 dark:border-white/10 ", text: "text-zinc-800 dark:text-zinc-200 ", label: "Digital (GPIO)" },
  "input-only": { bg: "bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/30 dark:hover:bg-rose-950/30 ", border: "border-rose-200 dark:border-rose-400/25 ", text: "text-rose-800 dark:text-rose-300 ", label: "Doar Intrare" },
  strapping: { bg: "bg-stone-100 hover:bg-stone-200 dark:bg-zinc-800 dark:hover:bg-zinc-800 ", border: "border-stone-300 dark:border-white/10 ", text: "text-stone-800 dark:text-zinc-200 ", label: "Boot Pin" },
};

export default function PinoutsPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const categoryLabel = (category: PinCategory) => {
    const labels: Record<PinCategory, string> = {
      power: t("pinouts.category.power", "Alimentare"),
      gnd: t("pinouts.category.gnd", "Masă (GND)"),
      adc: t("pinouts.category.adc", "Analog (ADC)"),
      pwm: "PWM",
      i2c: "I2C",
      spi: "SPI",
      uart: t("pinouts.category.uart", "Serial (UART)"),
      gpio: t("pinouts.category.gpio", "Digital (GPIO)"),
      "input-only": t("pinouts.category.input", "Doar Intrare"),
      strapping: t("pinouts.category.boot", "Boot Pin"),
    };
    return labels[category];
  };
  const [selectedBoardId, setSelectedBoardId] = useState<BoardType>("esp32");
  const boardTranslations = useContentTranslations("pinouts", [selectedBoardId], locale);
  const sourceBoard = BOARDS[selectedBoardId];
  const currentBoard = (() => {
    const translated = boardTranslations[selectedBoardId] || {};
    const pins = sourceBoard.pins.left.concat(sourceBoard.pins.right).map((pin, index) => ({
      ...pin,
      simpleTitle: translated[`pin_${index}_simpleTitle`] || pin.simpleTitle,
      description: translated[`pin_${index}_description`] || pin.description,
      warning: translated[`pin_${index}_warning`] || pin.warning,
    }));
    return locale === "en" ? {
      ...sourceBoard,
      name: translated.name || sourceBoard.name,
      subTitle: translated.subTitle || sourceBoard.subTitle,
      description: translated.description || sourceBoard.description,
      warningNotice: translated.warningNotice || sourceBoard.warningNotice,
      pins: {
        left: pins.slice(0, sourceBoard.pins.left.length),
        right: pins.slice(sourceBoard.pins.left.length),
      },
    } : sourceBoard;
  })();

  const [selectedPin, setSelectedPin] = useState<PinData | null>(
    currentBoard.pins.left[1] || currentBoard.pins.left[0]
  );
  const [activeFilter, setActiveFilter] = useState<PinCategory | "all">("all");
  const [copied, setCopied] = useState(false);
  const visibleSelectedPin = selectedPin
    ? currentBoard.pins.left.concat(currentBoard.pins.right).find((pin) => pin.pinNumber === selectedPin.pinNumber) || selectedPin
    : null;

  const handleBoardChange = (id: BoardType) => {
    setSelectedBoardId(id);
    const newBoard = BOARDS[id];
    setSelectedPin(newBoard.pins.left[1] || newBoard.pins.left[0]);
    setActiveFilter("all");
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isPinHighlighted = (pin: PinData) => {
    if (activeFilter === "all") return true;
    return pin.types.includes(activeFilter);
  };

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#09090b] min-h-screen font-sans text-slate-900 dark:text-zinc-100 selection:bg-[#c8f044] selection:text-slate-900">
      <Navbar />
{/* Schimbă pt-24 cu pt-6 (sau pt-8) */}
<main className="pt-6 pb-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    
    {/* Breadcrumb - acum va fi mai aproape de Navbar */}
    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 mb-6">
      <Link href="/" className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors">
        <ArrowLeft className="h-3.5 w-3.5" /> {t("pinouts.home", "Acasă")}
      </Link>
      <span>/</span>
      <span className="text-slate-900 dark:text-white font-semibold">Interactive Pinouts</span>
    </div>

    {/* Restul codului... */}

          {/* Titlu & Pill */}
          <motion.div 
            variants={superPunchyScroll}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] shadow-xs text-slate-700 dark:text-zinc-300">
                <Zap className="h-3.5 w-3.5 text-[#a8d024]" /> {locale === "en" ? "INTERACTIVE GUIDE & RF DIAGRAMS" : "GHID INTERACTIV & DIAGRAME RF"}
              </span>
              <BookmarkButton
                variant="badge"
                item={{
                  id: "pinouts-interactive-guide",
                  title: locale === "en" ? "Pinouts & Microcontroller Guide (ESP32, Arduino, Pico)" : "Ghid Pinouts & Microcontrolere (ESP32, Arduino, Pico)",
                  category: "Pinouts & Hardware",
                  url: "/pinouts",
                }}
              />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
              {locale === "en" ? "ESP32 Pinout and Wiring Diagrams" : "Pinout ESP32 și scheme de conectare"}
            </h1>
            <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              {locale === "en" ? "Explore interactive pin diagrams for ESP32, Arduino, and Raspberry Pi Pico. Check GPIO, power, ground, ADC, PWM, I2C, SPI, and UART functions before wiring components." : "Explorează diagrame interactive pentru ESP32, Arduino și Raspberry Pi Pico. Verifică GPIO, alimentarea, GND, ADC, PWM, I2C, SPI și UART înainte să conectezi componentele."}
            </p>
          </motion.div>

          {/* Selector Plăci */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8">
            {(Object.keys(BOARDS) as BoardType[]).map((id) => {
              const board = BOARDS[id];
              const isSelected = id === selectedBoardId;

              return (
                <button
                  key={id}
                  onClick={() => handleBoardChange(id)}
                  className={`relative flex flex-col text-left p-5 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? "bg-white dark:bg-[#18181b] border-slate-900 dark:border-white/30 shadow-md ring-2 ring-slate-900 dark:ring-amber-400/5 dark:ring-white/10"
                      : "bg-white/70 dark:bg-[#121215]/70 hover:bg-white dark:hover:bg-[#18181b] border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.15] shadow-xs"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-[#c8f044] border-2 border-white shadow-xs"
                    />
                  )}
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                      <Cpu className={`h-4 w-4 ${isSelected ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`} />
                      {board.chip}
                    </span>
                  </div>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">{board.name}</span>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 mt-1">{board.subTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Warning Banner */}
          <div className="max-w-4xl mx-auto mb-10 rounded-2xl border border-amber-200 dark:border-amber-400/20 bg-amber-50/80 dark:bg-amber-950/20 backdrop-blur-md p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-3 shadow-xs">
            <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
            <div>
              <strong className="font-bold block mb-0.5">
                {t("pinouts.logicWarning", "Atenție Tensiune Logică")}: {currentBoard.voltage}
              </strong>
              {currentBoard.warningNotice}
            </div>
          </div>

          {/* Bară Sticky de Filtre */}
          <div className="sticky top-20 z-30 mb-8 bg-white/80 dark:bg-[#18181b]/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/[0.08] p-2.5 rounded-2xl shadow-xs">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-bold uppercase px-2 shrink-0">{t("pinouts.filters", "Filtre")}:</span>
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeFilter === "all"
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs"
                    : "bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-white/[0.1]"
                }`}
              >
                {t("pinouts.allPins", "Toți Pinii")} ({currentBoard.pinCount})
              </button>

              {(Object.keys(CATEGORY_STYLES) as PinCategory[]).map((catKey) => {
                const style = CATEGORY_STYLES[catKey];
                const isActive = activeFilter === catKey;

                return (
                  <button
                    key={catKey}
                    onClick={() => setActiveFilter(catKey)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all shrink-0 ${
                      style.bg
                    } ${style.border} ${style.text} ${
                      isActive ? "ring-2 ring-slate-900 dark:ring-amber-400 font-bold shadow-xs scale-105" : "hover:shadow-xs"
                    }`}
                  >
                    {categoryLabel(catKey)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interfața Principală Visual - 2 Coloane Aerisite */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Coloana Stânga: Schemă Placă Vizuală */}
            <div className="lg:col-span-7 bg-white dark:bg-[#121215] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 shadow-xs flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-6 pb-3 border-b border-slate-100 dark:border-white/[0.08] text-xs font-mono text-slate-500 dark:text-zinc-400">
                <span className="font-bold text-slate-900 dark:text-white">{currentBoard.name}</span>
                <span className="bg-slate-100 dark:bg-white/[0.06] px-2.5 py-1 rounded-md text-slate-700 dark:text-zinc-300 font-semibold">{currentBoard.pinCount} {t("pinouts.totalPins", "PINI TOTAL")}</span>
              </div>

              {/* Visual Circuit Design */}
              <div className="w-full overflow-x-auto pb-2 scrollbar-thin">
                <div className="relative bg-slate-50 dark:bg-[#09090b] rounded-3xl p-6 sm:p-8 min-w-[320px] max-w-lg mx-auto border border-slate-200 dark:border-white/[0.08] shadow-inner">
                  
                  {/* Cip Central Microcontroler */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-40 sm:w-36 sm:h-52 bg-white dark:bg-[#18181b] border-2 border-slate-300 dark:border-white/[0.15] rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-md z-0 pointer-events-none">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-slate-200 mb-2 bg-slate-100 dark:border-white/10 dark:bg-zinc-800" />
                    <span className="text-[10px] sm:text-xs font-mono font-black text-slate-800 dark:text-white tracking-wider uppercase">{currentBoard.chip}</span>
                    <span className="text-[8px] sm:text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 mt-1">REZNEX RF</span>
                  </div>

                  {/* Coloane de Pini */}
                  <div className="grid grid-cols-2 gap-x-12 sm:gap-x-28 gap-y-2 relative z-10">
                    
                    {/* Pini Stânga */}
                    <div className="space-y-1.5">
                      {currentBoard.pins.left.map((pin) => {
                        const isSelected = selectedPin?.pinNumber === pin.pinNumber;
                        const isHighlighted = isPinHighlighted(pin);
                        const mainType = pin.types[0];
                        const style = CATEGORY_STYLES[mainType];

                        return (
                          <button
                            key={pin.pinNumber}
                            onClick={() => setSelectedPin(pin)}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-mono border transition-all duration-150 ${
                              style.bg
                            } ${style.border} ${style.text} ${
                              isSelected
                                ? "ring-2 ring-slate-900 dark:ring-amber-400 font-black shadow-md bg-white scale-105 z-20 dark:bg-zinc-900 "
                                : ""
                            } ${!isHighlighted ? "opacity-75 hover:opacity-100" : ""}`}
                          >
                            <span className="text-[10px] font-medium">#{pin.pinNumber}</span>
                            <span className="truncate ml-1 font-bold">{pin.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Pini Dreapta */}
                    <div className="space-y-1.5">
                      {currentBoard.pins.right.map((pin) => {
                        const isSelected = selectedPin?.pinNumber === pin.pinNumber;
                        const isHighlighted = isPinHighlighted(pin);
                        const mainType = pin.types[0];
                        const style = CATEGORY_STYLES[mainType];

                        return (
                          <button
                            key={pin.pinNumber}
                            onClick={() => setSelectedPin(pin)}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-mono border transition-all duration-150 ${
                              style.bg
                            } ${style.border} ${style.text} ${
                              isSelected
                                ? "ring-2 ring-slate-900 dark:ring-amber-400 font-black shadow-md bg-white scale-105 z-20 dark:bg-zinc-900 "
                                : ""
                            } ${!isHighlighted ? "opacity-75 hover:opacity-100" : ""}`}
                          >
                            <span className="truncate mr-1 font-bold">{pin.label}</span>
                            <span className="text-[10px] font-medium">#{pin.pinNumber}</span>
                          </button>
                        );
                      })}
                    </div>

                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-slate-500 dark:text-slate-400 font-medium text-center flex items-center justify-center gap-1">
                <Info className="h-3.5 w-3.5" /> {t("pinouts.selectHint", "Apasă pe orice pin pentru detalii complete de conectare")}
              </p>
            </div>

            {/* Coloana Dreapta: Card Fix Detalii Pin Selected */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {visibleSelectedPin ? (
                  <motion.div
                    key={visibleSelectedPin.pinNumber}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white dark:bg-[#121215] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-7 shadow-xs sticky top-24"
                  >
                    
                    {/* Header Card Pin */}
                    <div className="border-b border-slate-100 dark:border-white/[0.08] pb-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {t("pinouts.physicalPin", "Pin Fizic")} #{visibleSelectedPin.pinNumber}
                        </span>
                        {visibleSelectedPin.gpio !== undefined && (
                          <span className="font-mono text-xs font-black text-slate-900 bg-[#c8f044] px-2.5 py-1 rounded-lg">
                            GPIO {visibleSelectedPin.gpio}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{visibleSelectedPin.label}</h2>
                      <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-zinc-400 mt-1">{visibleSelectedPin.simpleTitle}</p>

                      {/* Badges categorii */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {visibleSelectedPin.types.map((t) => (
                          <span
                            key={t}
                            className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border font-bold ${CATEGORY_STYLES[t].bg} ${CATEGORY_STYLES[t].border} ${CATEGORY_STYLES[t].text}`}
                          >
                            {categoryLabel(t)}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Descriere Extinsă */}
                    <div className="py-5 border-b border-slate-100 dark:border-white/[0.08]">
                      <h3 className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                        <HelpCircle className="h-4 w-4 text-slate-600 dark:text-zinc-400" /> {t("pinouts.detailDescription", "Descriere & Utilitate")}:
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed bg-slate-50 dark:bg-[#18181b] p-4 rounded-2xl border border-slate-100 dark:border-white/[0.08]">
                        {visibleSelectedPin.description}
                      </p>
                    </div>

                    {/* Avertisment dedicat */}
                    {visibleSelectedPin.warning && (
                      <div className="my-4 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs sm:text-sm text-rose-900 flex items-start gap-3 dark:border-rose-400/25 dark:bg-rose-950/30 dark:text-rose-300 ">
                        <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5 dark:text-rose-300 " />
                        <div>
                          <strong className="font-bold block mb-0.5">{t("pinouts.connectionWarning", "Atenție la conectare")}:</strong>
                          {visibleSelectedPin.warning}
                        </div>
                      </div>
                    )}

                    {/* Exemplu de cod */}
                    {visibleSelectedPin.codeSnippet && (
                      <div className="mt-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                            <Terminal className="h-4 w-4 text-slate-600 dark:text-zinc-400" /> {locale === "en" ? "Arduino / C++ example:" : "Exemplu Cod Arduino / C++:"}
                          </span>
                          <button
                            onClick={() => handleCopyCode(visibleSelectedPin.codeSnippet!)}
                            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-white/[0.08] px-2.5 py-1 rounded-lg transition-colors"
                          >
                            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300 " /> : <Copy className="h-3.5 w-3.5" />}
                            {copied ? t("pinouts.copied", "Copiat") : t("pinouts.copy", "Copiază")}
                          </button>
                        </div>
                        <pre className="bg-slate-900 text-slate-100 p-4 rounded-2xl text-xs font-mono overflow-x-auto shadow-inner">
                          <code>{visibleSelectedPin.codeSnippet}</code>
                        </pre>
                      </div>
                    )}

                  </motion.div>
                ) : (
                  <div className="bg-white dark:bg-[#121215] rounded-3xl border border-slate-200 dark:border-white/[0.08] p-8 text-center text-slate-500 dark:text-slate-400 dark:text-zinc-400">
                    <Info className="h-8 w-8 mx-auto text-slate-300 mb-2" />
                    {t("pinouts.empty", "Selectează un pin din schemă pentru a vizualiza proprietățile.")}
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Subsol Informativ */}
          <div className="mt-12 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-4 text-xs text-slate-500 dark:text-zinc-400 text-center shadow-xs">
            <strong>{t("pinouts.technicalNote", "Notă tehnică")}:</strong> {t("pinouts.technicalNoteText", "Datele sunt conforme cu fișele oficiale Espressif, Raspberry Pi Foundation și Atmel.")}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
