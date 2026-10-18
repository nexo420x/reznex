"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { motion, Variants } from "framer-motion";
import { 
  Plus, 
  X, 
  Check, 
  Minus, 
  Cpu, 
  Zap, 
  ArrowLeft,
  CircuitBoard
} from "lucide-react";
import { Inter } from "next/font/google";
import { useLocale, useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații ─────────────────────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { 
    opacity: 0, 
    y: 40, 
    scale: 0.96, 
    filter: "blur(8px)" 
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
      mass: 0.8,
    },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 20 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 220,
      damping: 16,
      delay: customDelay,
    },
  }),
};

// ─── Componentă Badge Liquid Glass Ultra-Smooth ───────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "yellow",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 6,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "glass" | "dark" | "pink";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_30px_rgba(250,204,21,0.4)] border border-[#fde047]",
    glass: "bg-white dark:bg-[#121215]/90 backdrop-blur-xl text-zinc-950 dark:text-white font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white",
    dark: "bg-zinc-900/90 backdrop-blur-xl text-white font-extrabold shadow-[0_12px_35px_rgba(0,0,0,0.5)] border border-white/20",
    pink: "bg-rose-400 text-white font-extrabold shadow-[0_10px_30px_rgba(251,113,133,0.35)] border border-rose-300 dark:border-rose-400/25 ",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        /* Curba continua sinusoidală în 5 puncte elimina "saltul" de final de loop */
        animate={{
          y: [0, -8, 0, 8, 0],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg, rotateDeg - 2, rotateDeg],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.2,
        }}
        whileHover={{
          scale: 1.12,
          rotate: 0,
          y: -4,
          transition: { type: "spring", stiffness: 400, damping: 14 },
        }}
        whileTap={{ scale: 0.92 }}
        className={`px-4 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-2.5 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Bază de date ─────────────────────────────────────────────────────────

type Microcontroller = {
  id: string;
  name: string;
  family: string;
  architecture: string;
  clockSpeed: string;
  flash: string;
  ram: string;
  voltage: string;
  gpio: number;
  adcResolution: string;
  dac: boolean;
  wifi: boolean;
  bluetooth: string;
  interfaces: string[];
  usbNative: boolean;
  powerConsumption: string;
  priceEstimate: string;
  recommendedFor: string;
};

const BOARDS_DATABASE: Microcontroller[] = [
  {
    id: "esp32-wroom",
    name: "ESP32 (WROOM-32)",
    family: "ESP32",
    architecture: "Xtensa Dual-Core 32-bit LX6",
    clockSpeed: "240 MHz",
    flash: "4 MB",
    ram: "520 KB",
    voltage: "3.3V",
    gpio: 25,
    adcResolution: "12-bit (18 canale)",
    dac: true,
    wifi: true,
    bluetooth: "Bluetooth 4.2 / BLE",
    interfaces: ["UART (3)", "SPI (3)", "I2C (2)", "I2S (2)", "CAN"],
    usbNative: false,
    powerConsumption: "80-240 mA (WiFi active) / 10 µA (Deep Sleep)",
    priceEstimate: "~25 - 45 lei",
    recommendedFor: "Proiecte IoT, conectivitate Wi-Fi/BT, servere web locale.",
  },
  {
    id: "esp32-s3",
    name: "ESP32-S3",
    family: "ESP32",
    architecture: "Xtensa Dual-Core 32-bit LX7 (cu instrucțiuni AI)",
    clockSpeed: "240 MHz",
    flash: "8 MB / 16 MB",
    ram: "512 KB SRAM + PSRAM",
    voltage: "3.3V",
    gpio: 45,
    adcResolution: "12-bit (20 canale)",
    dac: false,
    wifi: true,
    bluetooth: "Bluetooth 5.0 / BLE",
    interfaces: ["UART (3)", "SPI (4)", "I2C (2)", "I2S (2)", "USB OTG"],
    usbNative: true,
    powerConsumption: "90-240 mA / 7 µA (Deep Sleep)",
    priceEstimate: "~35 - 50 lei",
    recommendedFor: "Proiecte AI/Camera, interfețe grafice, USB nativ, IoT avansat.",
  },
  {
    id: "arduino-uno-r3",
    name: "Arduino Uno R3",
    family: "AVR",
    architecture: "ATmega328P 8-bit",
    clockSpeed: "16 MHz",
    flash: "32 KB",
    ram: "2 KB",
    voltage: "5V",
    gpio: 14,
    adcResolution: "10-bit (6 canale)",
    dac: false,
    wifi: false,
    bluetooth: "Nu",
    interfaces: ["UART (1)", "SPI (1)", "I2C (1)"],
    usbNative: false,
    powerConsumption: "45 mA (fără sleep dedicat fără modificări)",
    priceEstimate: "~30 - 60 lei",
    recommendedFor: "Începători, învățat electronică de bază, prototipare rapidă 5V.",
  },
  {
    id: "pico-rp2040",
    name: "Raspberry Pi Pico",
    family: "RP2040",
    architecture: "Dual-core ARM Cortex-M0+",
    clockSpeed: "133 MHz",
    flash: "2 MB",
    ram: "264 KB",
    voltage: "3.3V",
    gpio: 26,
    adcResolution: "12-bit (3 canale)",
    dac: false,
    wifi: false,
    bluetooth: "Nu",
    interfaces: ["UART (2)", "SPI (2)", "I2C (2)", "PIO (8 stări)"],
    usbNative: true,
    powerConsumption: "18-50 mA / 1.3 mA (Dormant)",
    priceEstimate: "~20 - 30 lei",
    recommendedFor: "Proiecte cu emulare de protocoale (PIO), MicroPython/C++, calcule rapide.",
  },
  {
    id: "pico-w",
    name: "Raspberry Pi Pico W",
    family: "RP2040",
    architecture: "Dual-core ARM Cortex-M0+",
    clockSpeed: "133 MHz",
    flash: "2 MB",
    ram: "264 KB",
    voltage: "3.3V",
    gpio: 26,
    adcResolution: "12-bit (3 canale)",
    dac: false,
    wifi: true,
    bluetooth: "Bluetooth 5.2 / BLE",
    interfaces: ["UART (2)", "SPI (2)", "I2C (2)", "PIO (8 stări)"],
    usbNative: true,
    powerConsumption: "30-90 mA (Wi-Fi active)",
    priceEstimate: "~35 - 45 lei",
    recommendedFor: "Proiecte IoT cu MicroPython, automatizări, PIO flexibil.",
  },
  {
    id: "stm32-bluepill",
    name: "STM32F103C8T6 (Blue Pill)",
    family: "STM32",
    architecture: "ARM Cortex-M3 32-bit",
    clockSpeed: "72 MHz",
    flash: "64 KB",
    ram: "20 KB",
    voltage: "3.3V",
    gpio: 37,
    adcResolution: "12-bit (10 canale)",
    dac: false,
    wifi: false,
    bluetooth: "Nu",
    interfaces: ["UART (3)", "SPI (2)", "I2C (2)", "CAN (1)", "USB 2.0"],
    usbNative: true,
    powerConsumption: "30-50 mA / 20 µA (Stop Mode)",
    priceEstimate: "~18 - 25 lei",
    recommendedFor: "Proiecte industriale, învățat RTOS, performanță procesor la preț mic.",
  },
];

export default function ComparePage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "esp32-wroom",
    "pico-w",
    "arduino-uno-r3",
  ]);

  const selectedBoards = selectedIds
    .map((id) => BOARDS_DATABASE.find((b) => b.id === id))
    .filter(Boolean) as Microcontroller[];

  const handleAddBoard = (id: string) => {
    if (selectedIds.length < 4 && !selectedIds.includes(id)) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleRemoveBoard = (id: string) => {
    if (selectedIds.length > 1) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    }
  };

  const availableToAdd = BOARDS_DATABASE.filter(
    (b) => !selectedIds.includes(b.id)
  );

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative`}
    >
      {/* Background Radial Dots */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
        <div 
          className="absolute inset-0 opacity-[0.015]" 
          style={{
            backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/10 blur-[160px] rounded-full" />
      </div>

      <Navbar />

      {/* Am modificat pt-32 in pt-20 sm:pt-24 pentru a aduce tot continutul aproape de navbar */}
      <main className="relative z-10 pt-20 sm:pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 mb-6 dark:text-zinc-400">
          <Link
            href="/resurse"
            className="hover:text-zinc-950 dark:text-white inline-flex items-center gap-1.5 transition-colors dark:hover:text-zinc-100"
          >
            <ArrowLeft size={14} />
            {tr("Resurse", "Resources")}
          </Link>
          <span>/</span>
          <span className="text-zinc-950 dark:text-white font-black">{tr("Comparație Hardware", "Hardware comparison")}</span>
        </div>

        {/* Hero Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={premiumScrollReveal}
          className="relative mb-10 pb-8 border-b border-zinc-200 dark:border-white/[0.08]"
        >
          {/* Pastile Plutitoare Animate Ultra-Fluid */}
          <div className="hidden lg:block">
            <ScatteredGlassBadge variant="yellow" className="-top-2 right-12" rotateDeg={-4} delay={0.15} floatDuration={6}>
              <Cpu size={16} />
              <span>{tr("Analiză Specificații Hardware", "Hardware specification analysis")}</span>
            </ScatteredGlassBadge>

            <ScatteredGlassBadge variant="glass" className="top-12 right-[310px]" rotateDeg={5} delay={0.3} floatDuration={7}>
              <Zap size={16} className="text-amber-500" />
              <span>{tr("Frecvență de Tact & Memorie", "Clock speed & memory")}</span>
            </ScatteredGlassBadge>

            <ScatteredGlassBadge variant="dark" className="top-24 right-4" rotateDeg={-2} delay={0.45} floatDuration={6.5}>
              <CircuitBoard size={16} className="text-[#facc15]" />
              <span>{tr("Compară până la 4 Plăci", "Compare up to 4 boards")}</span>
            </ScatteredGlassBadge>
          </div>

          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#facc15]/15 backdrop-blur-md border border-[#facc15]/30 text-xs font-black text-amber-950 mb-5 shadow-sm cursor-default dark:text-amber-300 "
            >
              <span className="px-2.5 py-0.5 rounded-full bg-[#facc15] text-black text-[11px] uppercase font-black tracking-wider shadow-sm">
                {tr("MATRICE HARDWARE", "HARDWARE MATRIX")}
              </span>
              <span>{tr("Comparație în Timp Real", "Live comparison")}</span>
            </motion.div>

            <h1
              className="text-4xl sm:text-6xl font-black tracking-tighter text-zinc-950 dark:text-white leading-[1.08] mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {t("compare.title", "Comparație Hardware")}{" "}
              <span className="text-black bg-[#facc15] px-4 py-1 rounded-2xl inline-block -rotate-1 shadow-[0_8px_25px_rgba(250,204,21,0.35)] border border-[#eab308]">
                {tr("Microcontrolere", "Microcontrollers")}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed max-w-2xl tracking-tight">
              {tr("Analizează direct arhitectura, memoria, consumul de energie și perifericele pentru plăcile tale de dezvoltare favorite.", "Compare the architecture, memory, power draw, and peripherals of your favorite development boards.")}
            </p>
          </div>
        </motion.div>

        {/* Bară de Adăugare Rapidă */}
        {selectedIds.length < 4 && availableToAdd.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#121215]/90 backdrop-blur-xl border border-zinc-200 dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex flex-wrap items-center gap-3"
          >
            <span className="text-xs font-black uppercase tracking-wider text-zinc-950 dark:text-white mr-2 flex items-center gap-2">
              <Plus size={16} className="text-amber-500 stroke-[3]" /> {tr("Adaugă în Tabel:", "Add to comparison:")}
            </span>
            {availableToAdd.map((board) => (
              <button
                key={board.id}
                onClick={() => handleAddBoard(board.id)}
                className="px-4 py-2 rounded-full bg-zinc-100 dark:bg-white/10 hover:bg-[#facc15] dark:hover:bg-[#facc15] hover:text-black dark:hover:text-black text-xs font-black text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.08] transition-all duration-200 shadow-sm flex items-center gap-1.5 hover:scale-105 active:scale-95"
              >
                + {board.name}
              </button>
            ))}
          </motion.div>
        )}

        {/* DESKTOP: TABEL UNIFICAT */}
        <div className="hidden lg:block">
          <div className="rounded-3xl bg-white dark:bg-[#121215]/90 backdrop-blur-xl border border-zinc-200 dark:border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden p-2">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08]">
                    <th className="p-5 w-56 text-xs font-black text-zinc-400 uppercase tracking-widest bg-zinc-50/50 dark:bg-white/[0.03] rounded-tl-2xl">
                      {tr("Specificație", "Specification")}
                    </th>
                    {selectedBoards.map((board) => (
                      <th key={board.id} className="p-5 min-w-[240px] relative">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#facc15] text-black shadow-sm">
                              {board.family}
                            </span>
                            <h3 className="font-black text-zinc-950 dark:text-white text-lg mt-3 tracking-tight">
                              {board.name}
                            </h3>
                          </div>
                          {selectedIds.length > 1 && (
                            <button
                              onClick={() => handleRemoveBoard(board.id)}
                              className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-950 dark:text-white hover:bg-zinc-100 transition-all dark:hover:text-zinc-100 dark:hover:bg-zinc-800"
                              title={tr("Șterge din tabel", "Remove from comparison")}
                            >
                              <X size={16} />
                            </button>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-200/60 text-xs sm:text-[13.5px] dark:divide-white/10">
                  <TableRow label="Arhitectură & Nucleu">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-semibold text-zinc-800 dark:text-zinc-200">
                        {b.architecture}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Frecvență Clock">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-black text-zinc-950 dark:text-white text-sm">
                        {b.clockSpeed}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Memorie Flash">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-semibold text-zinc-700 dark:text-zinc-200">
                        {b.flash}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="SRAM / RAM">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-semibold text-zinc-700 dark:text-zinc-200">
                        {b.ram}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Conectivitate Wi-Fi">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5">
                        {b.wifi ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black border border-emerald-200 shadow-sm dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-400/25 ">
                            <Check size={13} className="stroke-[3]" /> Da (2.4GHz)
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-zinc-400 font-semibold">
                            <Minus size={13} /> {tr("Nu", "No")}
                          </span>
                        )}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Bluetooth">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5">
                        {b.bluetooth !== "Nu" ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-900 dark:bg-sky-400/10 dark:text-sky-300 dark:border-sky-400/25 text-xs font-black border border-sky-200 shadow-sm">
                            <Check size={13} className="stroke-[3]" /> {b.bluetooth}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-zinc-400 font-semibold">
                            <Minus size={13} /> {tr("Nu", "No")}
                          </span>
                        )}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Pini GPIO Utili">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-black text-zinc-950 dark:text-white">
                        {b.gpio} {tr("pini", "pins")}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="ADC (Analog In)">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-semibold text-zinc-700 dark:text-zinc-200">
                        {b.adcResolution}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="DAC (Analog Out)">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-semibold text-zinc-700 dark:text-zinc-200">
                        {b.dac ? (
                          <span className="text-emerald-700 font-bold dark:text-emerald-300 ">{tr("Da (2 canale 8-bit)", "Yes (2 8-bit channels)")}</span>
                        ) : (
                          <span className="text-zinc-400">{tr("Nu", "No")}</span>
                        )}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="USB Nativ">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-semibold text-zinc-700 dark:text-zinc-200">
                        {b.usbNative ? (
                          <span className="text-zinc-950 dark:text-white font-black">Da (CDC/HID/OTG)</span>
                        ) : (
                          <span className="text-zinc-400">{tr("Cip USB-UART Extern", "External USB-to-UART chip")}</span>
                        )}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Interfețe Hardware">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5">
                        <div className="flex flex-wrap gap-1.5">
                          {b.interfaces.map((i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 text-[11px] font-extrabold rounded-full bg-zinc-100 border border-zinc-200 dark:border-white/[0.08] text-zinc-800 shadow-sm dark:bg-zinc-800 dark:text-zinc-200"
                            >
                              {i}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Tensiune Logică">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-black text-zinc-950 dark:text-white">
                        {b.voltage}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Consum Energie">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 text-xs text-zinc-600 dark:text-zinc-400 font-semibold">
                        {b.powerConsumption}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Preț Estimativ">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 font-black text-zinc-950 dark:text-white text-sm">
                        {b.priceEstimate}
                      </td>
                    ))}
                  </TableRow>

                  <TableRow label="Aplicații Recomandate">
                    {selectedBoards.map((b) => (
                      <td key={b.id} className="p-5 text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                        {b.recommendedFor}
                      </td>
                    ))}
                  </TableRow>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLETĂ */}
        <div className="block lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {selectedBoards.map((b) => (
              <motion.div
                key={b.id}
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-white dark:bg-[#121215]/90 backdrop-blur-xl border border-zinc-200 dark:border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-white/[0.08]">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#facc15] text-black shadow-sm">
                        {b.family}
                      </span>
                      <h3 className="font-black text-zinc-950 dark:text-white text-xl mt-2 tracking-tight">
                        {b.name}
                      </h3>
                    </div>
                    {selectedIds.length > 1 && (
                      <button
                        onClick={() => handleRemoveBoard(b.id)}
                        className="p-1 rounded-full text-zinc-400 hover:text-zinc-950 dark:text-white dark:hover:text-zinc-100"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between items-center py-1 border-b border-zinc-100 dark:border-white/10">
                      <span className="text-zinc-500 font-bold dark:text-zinc-400">{tr("Frecvență:", "Clock speed:")}</span>
                      <span className="font-black text-zinc-950 dark:text-white">{b.clockSpeed}</span>
                    </div>

                    <div className="flex justify-between items-center py-1 border-b border-zinc-100 dark:border-white/10">
                      <span className="text-zinc-500 font-bold dark:text-zinc-400">{tr("Arhitectură:", "Architecture:")}</span>
                      <span className="font-semibold text-zinc-800 text-right dark:text-zinc-200">{b.architecture}</span>
                    </div>

                    <div className="flex justify-between items-center py-1 border-b border-zinc-100 dark:border-white/10">
                      <span className="text-zinc-500 font-bold dark:text-zinc-400">Flash / RAM:</span>
                      <span className="font-semibold text-zinc-900 dark:text-white">{b.flash} / {b.ram}</span>
                    </div>

                    <div className="flex justify-between items-center py-1 border-b border-zinc-100 dark:border-white/10">
                      <span className="text-zinc-500 font-bold dark:text-zinc-400">{tr("Tensiune Logică:", "Logic voltage:")}</span>
                      <span className="font-black text-zinc-950 dark:text-white">{b.voltage}</span>
                    </div>

                    <div className="flex justify-between items-center py-1 border-b border-zinc-100 dark:border-white/10">
                      <span className="text-zinc-500 font-bold dark:text-zinc-400">Wi-Fi / BT:</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                        {b.wifi ? "Wi-Fi" : tr("Fără Wi-Fi", "No Wi-Fi")} · {b.bluetooth}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-1 border-b border-zinc-100 dark:border-white/10">
                      <span className="text-zinc-500 font-bold dark:text-zinc-400">GPIO {tr("pini:", "pins:")}</span>
                      <span className="font-black text-zinc-950 dark:text-white">{b.gpio} {tr("pini", "pins")}</span>
                    </div>

                    <div className="py-2">
                      <span className="text-zinc-500 font-bold block mb-2 dark:text-zinc-400">{tr("Interfețe:", "Interfaces:")}</span>
                      <div className="flex flex-wrap gap-1">
                        {b.interfaces.map((i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 text-[10px] font-extrabold rounded-full bg-zinc-100 border border-zinc-200 dark:border-white/[0.08] text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                          >
                            {i}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.08]">
                      <span className="text-zinc-500 font-bold block mb-1 dark:text-zinc-400">{tr("Recomandare:", "Recommended for:")}</span>
                      <p className="text-zinc-600 dark:text-zinc-400 text-[12px] font-semibold leading-relaxed">
                        {b.recommendedFor}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-white/[0.08] flex justify-between items-center">
                  <span className="text-zinc-500 text-xs font-bold dark:text-zinc-400">{tr("Preț estimat:", "Estimated price:")}</span>
                  <span className="font-black text-zinc-950 dark:text-white text-sm">{b.priceEstimate}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}

// ─── Helper Row pentru Tabel ──────────────────────────────────────────────

function TableRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <tr className="hover:bg-zinc-50/60 dark:hover:bg-white/[0.03] transition-colors">
      <td className="p-5 font-black text-xs text-zinc-500 uppercase tracking-wider bg-zinc-50/30 dark:bg-white/[0.02] border-r border-zinc-200 dark:border-white/[0.08] dark:text-zinc-400">
        {label}
      </td>
      {children}
    </tr>
  );
}
