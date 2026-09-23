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
import { useTranslations } from "@/context/LocaleContext";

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
type BoardType = "esp32" | "arduino-nano" | "pico";

type PinCategory =
  | "power"
  | "gnd"
  | "adc"
  | "i2c"
  | "spi"
  | "uart"
  | "gpio"
  | "input-only"
  | "strapping"
  | "pwm";

interface PinData {
  pinNumber: number;
  label: string;
  gpio?: string | number;
  types: PinCategory[];
  simpleTitle: string;
  description: string;
  warning?: string;
  codeSnippet?: string;
}

interface BoardData {
  id: BoardType;
  name: string;
  subTitle: string;
  chip: string;
  voltage: string;
  pinCount: number;
  description: string;
  warningNotice: string;
  pins: {
    left: PinData[];
    right: PinData[];
  };
}

/* ----------------------------------------------------------------------- */
/*  Database Plăci                                                         */
/* ----------------------------------------------------------------------- */
const BOARDS: Record<BoardType, BoardData> = {
  esp32: {
    id: "esp32",
    name: "ESP32 DevKit v1",
    subTitle: "Placă IoT cu Wi-Fi & Bluetooth (30 pini)",
    chip: "ESP-WROOM-32",
    voltage: "3.3V",
    pinCount: 30,
    description:
      "Placă excelentă pentru proiecte conectate la internet. Atenție: lucrează strict la 3.3V pe pinii de date.",
    warningNotice:
      "Aplicarea unei tensiuni de 5V direct pe pini poate distruge placa. Folosește un convertor de nivel logic (logic level shifter).",
    pins: {
      left: [
        {
          pinNumber: 1,
          label: "EN (RST)",
          types: ["power"],
          simpleTitle: "Pin de Resetare Hard",
          description:
            "Pornire/Repornire placă. Dacă îl legi scurt la masă (GND), plăcuța repornește codul de la capăt.",
        },
        {
          pinNumber: 2,
          label: "VP (GPIO 36)",
          gpio: 36,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Analogică / Doar Citire",
          description:
            "Pin dedicat pentru citirea senzorilor analogici (ex: senzor de lumină, potențiometru). Măsoară tensiuni între 0V și 3.3V.",
          warning: "Acest pin este strict INPUT ONLY! Nu îl poți folosi ca ieșire.",
        },
        {
          pinNumber: 3,
          label: "VN (GPIO 39)",
          gpio: 39,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Analogică / Doar Citire",
          description:
            "Ideal pentru citirea semnalelor de la senzori analogici. Face parte din blocul ADC1.",
          warning: "Strict INPUT ONLY (Doar intrare de date).",
        },
        {
          pinNumber: 4,
          label: "GPIO 34",
          gpio: 34,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Digitală sau Analogică",
          description: "Folosit pentru a citi starea unui buton sau semnalul unui senzor.",
          warning: "Strict INPUT ONLY!",
        },
        {
          pinNumber: 5,
          label: "GPIO 35",
          gpio: 35,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Digitală sau Analogică",
          description: "Pin folosit pentru citirea filtrelor sau senzorilor analogici.",
          warning: "Strict INPUT ONLY!",
        },
        {
          pinNumber: 6,
          label: "GPIO 32",
          gpio: 32,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital Complet (Intrare/Ieșire)",
          description:
            "Pin universal foarte flexibil. Poate aprinde LED-uri, comanda relee, citi senzori sau genera semnale PWM.",
          codeSnippet: "pinMode(32, OUTPUT);\ndigitalWrite(32, HIGH);",
        },
        {
          pinNumber: 7,
          label: "GPIO 33",
          gpio: 33,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital Complet",
          description:
            "Pin universal flexibil. Suportă ieșire digitală, intrare analogică și control PWM.",
          codeSnippet: "pinMode(33, OUTPUT);",
        },
        {
          pinNumber: 8,
          label: "GPIO 25",
          gpio: 25,
          types: ["gpio", "adc"],
          simpleTitle: "Ieșire Analogică Reală (DAC1)",
          description:
            "Convertor Digital-Analog (DAC). Poate genera o tensiune variabilă reală între 0V și 3.3V.",
          codeSnippet: "dacWrite(25, 128);",
        },
        {
          pinNumber: 9,
          label: "GPIO 26",
          gpio: 26,
          types: ["gpio", "adc"],
          simpleTitle: "Ieșire Analogică Reală (DAC2)",
          description: "Al doilea canal DAC de pe ESP32.",
        },
        {
          pinNumber: 10,
          label: "GPIO 27",
          gpio: 27,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital General",
          description: "Excelent pentru orice utilizare generală: comutare relee, comunicare sau senzori.",
        },
        {
          pinNumber: 11,
          label: "GPIO 14",
          gpio: 14,
          types: ["gpio", "spi", "strapping"],
          simpleTitle: "Interfață SPI (SCK) / Strapping",
          description: "Pin folosit ca ceas (CLK) în comunicarea cu ecrane sau carduri SD.",
        },
        {
          pinNumber: 12,
          label: "GPIO 12",
          gpio: 12,
          types: ["gpio", "spi", "strapping"],
          simpleTitle: "Interfață SPI (MISO) / Pin Boot",
          description: "Linie de date SPI pentru citire carduri SD.",
          warning: "Dacă este tras la 3.3V la pornire, ESP32 nu va bota!",
        },
        {
          pinNumber: 13,
          label: "GPIO 13",
          gpio: 13,
          types: ["gpio", "spi"],
          simpleTitle: "Interfață SPI (MOSI)",
          description: "Linie de trimitere date SPI către periferice.",
        },
        {
          pinNumber: 14,
          label: "GND",
          types: ["gnd"],
          simpleTitle: "Masa Circuitului (0V)",
          description: "Punctul de referință 0V.",
        },
        {
          pinNumber: 15,
          label: "VIN (5V)",
          types: ["power"],
          simpleTitle: "Intrare Alimentare Externă (5V)",
          description: "Pin pentru alimentarea plăcii de la o sursă de 5V externă.",
        },
      ],
      right: [
        {
          pinNumber: 16,
          label: "3V3",
          types: ["power"],
          simpleTitle: "Ieșire Tensiune Curată 3.3V",
          description: "Furnizează 3.3V stabilizat de la regulatorul intern pentru senzori.",
        },
        {
          pinNumber: 17,
          label: "GND",
          types: ["gnd"],
          simpleTitle: "Masa Circuitului (0V)",
          description: "Al doilea pin de masă.",
        },
        {
          pinNumber: 18,
          label: "GPIO 15",
          gpio: 15,
          types: ["gpio", "strapping"],
          simpleTitle: "Pin Strapping / Ieșire PWM",
          description: "Pin general folosit și ca linia Chip Select la SPI.",
        },
        {
          pinNumber: 19,
          label: "GPIO 2",
          gpio: 2,
          types: ["gpio", "strapping"],
          simpleTitle: "LED Integrat Albastru",
          description: "Legat la LED-ul albastru încorporat pe placă.",
        },
        {
          pinNumber: 20,
          label: "GPIO 4",
          gpio: 4,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital General",
          description: "Pin general foarte sigur de utilizat.",
        },
        {
          pinNumber: 21,
          label: "GPIO 16",
          gpio: 16,
          types: ["gpio", "uart"],
          simpleTitle: "Comunicație Serială UART2 (RX)",
          description: "Recepție date seriale de la module externe (GPS, Bluetooth).",
        },
        {
          pinNumber: 22,
          label: "GPIO 17",
          gpio: 17,
          types: ["gpio", "uart"],
          simpleTitle: "Comunicație Serială UART2 (TX)",
          description: "Transmisie date seriale.",
        },
        {
          pinNumber: 23,
          label: "GPIO 5",
          gpio: 5,
          types: ["gpio", "spi", "strapping"],
          simpleTitle: "SPI Chip Select (CS)",
          description: "Selectează perifericul activ SPI.",
        },
        {
          pinNumber: 24,
          label: "GPIO 18",
          gpio: 18,
          types: ["gpio", "spi"],
          simpleTitle: "SPI Clock (VSPI SCK)",
          description: "Semnalul de ceas pentru SPI.",
        },
        {
          pinNumber: 25,
          label: "GPIO 19",
          gpio: 19,
          types: ["gpio", "spi"],
          simpleTitle: "SPI MISO (VSPI)",
          description: "Primește date de la componente SPI.",
        },
        {
          pinNumber: 26,
          label: "GPIO 21",
          gpio: 21,
          types: ["gpio", "i2c"],
          simpleTitle: "Magistrală I2C - SDA (Date)",
          description: "Linie de date pentru senzori și afișaje I2C.",
          codeSnippet: "#include <Wire.h>\nWire.begin(21, 22);",
        },
        {
          pinNumber: 27,
          label: "GPIO 3 (RX0)",
          gpio: 3,
          types: ["uart"],
          simpleTitle: "Port USB Serial (Recepție)",
          description: "Pinul prin care calculatorul trimite date prin USB.",
        },
        {
          pinNumber: 28,
          label: "GPIO 1 (TX0)",
          gpio: 1,
          types: ["uart"],
          simpleTitle: "Port USB Serial (Transmisie)",
          description: "Pinul prin care plăcuța trimite mesaje la PC.",
        },
        {
          pinNumber: 29,
          label: "GPIO 22",
          gpio: 22,
          types: ["gpio", "i2c"],
          simpleTitle: "Magistrală I2C - SCL (Ceas)",
          description: "Semnalul de sincronizare pentru senzori I2C.",
          codeSnippet: "#include <Wire.h>\nWire.begin(21, 22);",
        },
        {
          pinNumber: 30,
          label: "GPIO 23",
          gpio: 23,
          types: ["gpio", "spi"],
          simpleTitle: "SPI MOSI (VSPI)",
          description: "Trimite date către ecran sau alte module SPI.",
        },
      ],
    },
  },

  "arduino-nano": {
    id: "arduino-nano",
    name: "Arduino Nano v3",
    subTitle: "Clasicul microcontroler pe 5V",
    chip: "ATmega328P",
    voltage: "5V Tensiune Logică",
    pinCount: 30,
    description: "Ușor de utilizat și robust. Lucrează la nivel logic de 5V.",
    warningNotice: "Tensiune Logică 5V! Senzorii de 3.3V necesită convertoare de nivel.",
    pins: {
      left: [
        { pinNumber: 1, label: "D13 (SCK)", gpio: 13, types: ["gpio", "spi", "pwm"], simpleTitle: "Pin Digital 13 & LED", description: "Legat la LED-ul integrat." },
        { pinNumber: 2, label: "3V3", types: ["power"], simpleTitle: "Ieșire Auxiliară 3.3V", description: "Furnizează un curent redus de 3.3V." },
        { pinNumber: 3, label: "AREF", types: ["power"], simpleTitle: "Referință Tensiune", description: "Referință pentru ADC." },
        { pinNumber: 4, label: "A0", gpio: "A0", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 0", description: "Măsoară 0-5V." },
        { pinNumber: 5, label: "A1", gpio: "A1", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 1", description: "Citire senzori." },
        { pinNumber: 6, label: "A2", gpio: "A2", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 2", description: "Intrare analogică/digitală." },
        { pinNumber: 7, label: "A3", gpio: "A3", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 3", description: "Intrare analogică/digitală." },
        { pinNumber: 8, label: "A4 (SDA)", gpio: "A4", types: ["gpio", "adc", "i2c"], simpleTitle: "I2C SDA / Analog 4", description: "Linie date I2C." },
        { pinNumber: 9, label: "A5 (SCL)", gpio: "A5", types: ["gpio", "adc", "i2c"], simpleTitle: "I2C SCL / Analog 5", description: "Linie ceas I2C." },
        { pinNumber: 10, label: "A6", gpio: "A6", types: ["input-only", "adc"], simpleTitle: "DOAR Intrare Analog 6", description: "Nu poate fi ieșire!" },
        { pinNumber: 11, label: "A7", gpio: "A7", types: ["input-only", "adc"], simpleTitle: "DOAR Intrare Analog 7", description: "Nu poate fi ieșire!" },
        { pinNumber: 12, label: "5V", types: ["power"], simpleTitle: "Alimentare 5V", description: "Linia principală de 5V." },
        { pinNumber: 13, label: "RST", types: ["power"], simpleTitle: "Pin Reset", description: "Resetează placa." },
        { pinNumber: 14, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 15, label: "VIN", types: ["power"], simpleTitle: "Intrare Baterie 7-12V", description: "Alimentare externă." },
      ],
      right: [
        { pinNumber: 16, label: "TX (D1)", gpio: 1, types: ["uart"], simpleTitle: "Serial TX", description: "Transmisie date." },
        { pinNumber: 17, label: "RX (D0)", gpio: 0, types: ["uart"], simpleTitle: "Serial RX", description: "Recepție date." },
        { pinNumber: 18, label: "RST", types: ["power"], simpleTitle: "Pin Reset", description: "Resetare." },
        { pinNumber: 19, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 20, label: "D2", gpio: 2, types: ["gpio"], simpleTitle: "Digital I/O (INT0)", description: "Întrerupere hardware." },
        { pinNumber: 21, label: "D3 (~PWM)", gpio: 3, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Control viteză/lumină." },
        { pinNumber: 22, label: "D4", gpio: 4, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 23, label: "D5 (~PWM)", gpio: 5, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Ieșire PWM." },
        { pinNumber: 24, label: "D6 (~PWM)", gpio: 6, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Ieșire PWM." },
        { pinNumber: 25, label: "D7", gpio: 7, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 26, label: "D8", gpio: 8, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 27, label: "D9 (~PWM)", gpio: 9, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Servomotoare." },
        { pinNumber: 28, label: "D10 (~PWM)", gpio: 10, types: ["gpio", "pwm", "spi"], simpleTitle: "Digital + SPI CS", description: "Chip Select SPI." },
        { pinNumber: 29, label: "D11 (~PWM)", gpio: 11, types: ["gpio", "pwm", "spi"], simpleTitle: "Digital + SPI MOSI", description: "Date SPI." },
        { pinNumber: 30, label: "D12", gpio: 12, types: ["gpio", "spi"], simpleTitle: "Digital + SPI MISO", description: "Recepție SPI." },
      ],
    },
  },

  pico: {
    id: "pico",
    name: "Raspberry Pi Pico",
    subTitle: "Cip RP2040 Dual-Core (40 pini)",
    chip: "RP2040",
    voltage: "3.3V Tensiune Logică",
    pinCount: 40,
    description: "Foarte rapid și flexibil.",
    warningNotice: "Tensiune 3.3V! Conectarea semnalelor de 5V va distruge cipul.",
    pins: {
      left: [
        { pinNumber: 1, label: "GP0", gpio: 0, types: ["gpio", "i2c", "uart", "pwm"], simpleTitle: "Pin Multifuncțional", description: "UART0 TX / I2C0 SDA." },
        { pinNumber: 2, label: "GP1", gpio: 1, types: ["gpio", "i2c", "uart", "pwm"], simpleTitle: "Pin Multifuncțional", description: "UART0 RX / I2C0 SCL." },
        { pinNumber: 3, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 4, label: "GP2", gpio: 2, types: ["gpio", "spi", "i2c", "pwm"], simpleTitle: "Digital / SPI0 SCK", description: "Ceas SPI." },
        { pinNumber: 5, label: "GP3", gpio: 3, types: ["gpio", "spi", "i2c", "pwm"], simpleTitle: "Digital / SPI0 TX", description: "Date SPI." },
        { pinNumber: 6, label: "GP4", gpio: 4, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C0 SDA", description: "Date I2C." },
        { pinNumber: 7, label: "GP5", gpio: 5, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C0 SCL", description: "Ceas I2C." },
        { pinNumber: 8, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 9, label: "GP6", gpio: 6, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C1 SDA", description: "I2C secundar." },
        { pinNumber: 10, label: "GP7", gpio: 7, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C1 SCL", description: "Ceas I2C secundar." },
        { pinNumber: 11, label: "GP8", gpio: 8, types: ["gpio", "uart"], simpleTitle: "UART1 TX", description: "Serial 1 TX." },
        { pinNumber: 12, label: "GP9", gpio: 9, types: ["gpio", "uart"], simpleTitle: "UART1 RX", description: "Serial 1 RX." },
        { pinNumber: 13, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 14, label: "GP10", gpio: 10, types: ["gpio", "spi"], simpleTitle: "SPI1 SCK", description: "Ceas SPI1." },
        { pinNumber: 15, label: "GP11", gpio: 11, types: ["gpio", "spi"], simpleTitle: "SPI1 TX", description: "Date SPI1." },
        { pinNumber: 16, label: "GP12", gpio: 12, types: ["gpio", "spi"], simpleTitle: "SPI1 RX", description: "Recepție SPI1." },
        { pinNumber: 17, label: "GP13", gpio: 13, types: ["gpio", "spi"], simpleTitle: "SPI1 CS", description: "CS SPI1." },
        { pinNumber: 18, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 19, label: "GP14", gpio: 14, types: ["gpio", "pwm"], simpleTitle: "Digital / PWM", description: "Ieșire PWM." },
        { pinNumber: 20, label: "GP15", gpio: 15, types: ["gpio", "pwm"], simpleTitle: "Digital / PWM", description: "Ieșire PWM." },
      ],
      right: [
        { pinNumber: 21, label: "GP16", gpio: 16, types: ["gpio", "spi"], simpleTitle: "SPI0 RX", description: "Recepție SPI0." },
        { pinNumber: 22, label: "GP17", gpio: 17, types: ["gpio", "spi"], simpleTitle: "SPI0 CS", description: "CS SPI0." },
        { pinNumber: 23, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 24, label: "GP18", gpio: 18, types: ["gpio", "spi"], simpleTitle: "SPI0 SCK", description: "Ceas SPI0." },
        { pinNumber: 25, label: "GP19", gpio: 19, types: ["gpio", "spi"], simpleTitle: "SPI0 TX", description: "Date SPI0." },
        { pinNumber: 26, label: "GP20", gpio: 20, types: ["gpio", "i2c"], simpleTitle: "I2C0 SDA", description: "Date I2C." },
        { pinNumber: 27, label: "GP21", gpio: 21, types: ["gpio", "i2c"], simpleTitle: "I2C0 SCL", description: "Ceas I2C." },
        { pinNumber: 28, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 29, label: "GP22", gpio: 22, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 30, label: "RUN", gpio: "RUN", types: ["power"], simpleTitle: "Pin Reset", description: "Reset RP2040." },
        { pinNumber: 31, label: "GP26 (ADC0)", gpio: 26, types: ["gpio", "adc"], simpleTitle: "Intrare Analog ADC0", description: "Măsurare analogică." },
        { pinNumber: 32, label: "GP27 (ADC1)", gpio: 27, types: ["gpio", "adc"], simpleTitle: "Intrare Analog ADC1", description: "Măsurare analogică." },
        { pinNumber: 33, label: "AGND", types: ["gnd"], simpleTitle: "Masă Analogică", description: "Masă curată senzori." },
        { pinNumber: 34, label: "GP28 (ADC2)", gpio: 28, types: ["gpio", "adc"], simpleTitle: "Intrare Analog ADC2", description: "Măsurare analogică." },
        { pinNumber: 35, label: "ADC_VREF", types: ["power"], simpleTitle: "Referință ADC", description: "Referință tensiune." },
        { pinNumber: 36, label: "3V3_OUT", types: ["power"], simpleTitle: "Ieșire 3.3V", description: "Sursă 3.3V." },
        { pinNumber: 37, label: "3V3_EN", types: ["power"], simpleTitle: "Activare Regulator", description: "Control alimentare." },
        { pinNumber: 38, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 39, label: "VSYS", types: ["power"], simpleTitle: "Alimentare 1.8-5.5V", description: "Intrare baterie." },
        { pinNumber: 40, label: "VBUS", types: ["power"], simpleTitle: "Tensiune USB (5V)", description: "Alimentare USB." },
      ],
    },
  },
};

/* Culori Luminoase pentru Categorii */
const CATEGORY_STYLES: Record<
  PinCategory,
  { bg: string; border: string; text: string; label: string }
> = {
  power: { bg: "bg-red-50 hover:bg-red-100", border: "border-red-200", text: "text-red-700", label: "Alimentare" },
  gnd: { bg: "bg-slate-100 hover:bg-slate-200", border: "border-slate-300", text: "text-slate-800", label: "Masă (GND)" },
  adc: { bg: "bg-purple-50 hover:bg-purple-100", border: "border-purple-200", text: "text-purple-700", label: "Analog (ADC)" },
  pwm: { bg: "bg-amber-50 hover:bg-amber-100", border: "border-amber-200", text: "text-amber-800", label: "PWM" },
  i2c: { bg: "bg-sky-50 hover:bg-sky-100", border: "border-sky-200", text: "text-sky-700", label: "I2C" },
  spi: { bg: "bg-emerald-50 hover:bg-emerald-100", border: "border-emerald-200", text: "text-emerald-800", label: "SPI" },
  uart: { bg: "bg-orange-50 hover:bg-orange-100", border: "border-orange-200", text: "text-orange-800", label: "Serial (UART)" },
  gpio: { bg: "bg-zinc-100 hover:bg-zinc-200", border: "border-zinc-200", text: "text-zinc-800", label: "Digital (GPIO)" },
  "input-only": { bg: "bg-rose-50 hover:bg-rose-100", border: "border-rose-200", text: "text-rose-700", label: "Doar Intrare" },
  strapping: { bg: "bg-stone-100 hover:bg-stone-200", border: "border-stone-300", text: "text-stone-800", label: "Boot Pin" },
};

export default function PinoutsPage() {
  const t = useTranslations();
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
  const currentBoard = BOARDS[selectedBoardId];

  const [selectedPin, setSelectedPin] = useState<PinData | null>(
    currentBoard.pins.left[1] || currentBoard.pins.left[0]
  );
  const [activeFilter, setActiveFilter] = useState<PinCategory | "all">("all");
  const [copied, setCopied] = useState(false);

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
    <div className="bg-[#F8FAFC] min-h-screen font-sans text-slate-900 selection:bg-[#c8f044] selection:text-slate-900">
      <Navbar />
{/* Schimbă pt-24 cu pt-6 (sau pt-8) */}
<main className="pt-6 pb-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    
    {/* Breadcrumb - acum va fi mai aproape de Navbar */}
    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6">
      <Link href="/" className="hover:text-slate-900 flex items-center gap-1 transition-colors">
        <ArrowLeft className="h-3.5 w-3.5" /> {t("pinouts.home", "Acasă")}
      </Link>
      <span>/</span>
      <span className="text-slate-900 font-semibold">Interactive Pinouts</span>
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
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 shadow-xs text-slate-700">
                <Zap className="h-3.5 w-3.5 text-[#a8d024]" /> GHID INTERACTIV & DIAGRAME RF
              </span>
              <BookmarkButton
                variant="badge"
                item={{
                  id: "pinouts-interactive-guide",
                  title: "Ghid Pinouts & Microcontrolere (ESP32, Arduino, Pico)",
                  category: "Pinouts & Hardware",
                  url: "/pinouts",
                }}
              />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-4">
              {t("pinouts.title", "Ghid Pinouts & Microcontrolere")}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {t("pinouts.description", "Explorează vizual configurația pinilor, funcțiile speciale și instrucțiunile de alimentare pentru cele mai utilizate plăci de dezvoltare.")}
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
                      ? "bg-white border-slate-900 shadow-md ring-2 ring-slate-900/5"
                      : "bg-white/70 hover:bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-[#c8f044] border-2 border-white shadow-xs"
                    />
                  )}
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                      <Cpu className={`h-4 w-4 ${isSelected ? "text-slate-900" : "text-slate-400"}`} />
                      {board.chip}
                    </span>
                  </div>
                  <span className="text-lg font-bold text-slate-900">{board.name}</span>
                  <span className="text-xs text-slate-500 mt-1">{board.subTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Warning Banner */}
          <div className="max-w-4xl mx-auto mb-10 rounded-2xl border border-amber-200 bg-amber-50/80 backdrop-blur-md p-4 text-xs sm:text-sm text-amber-900 flex items-start gap-3 shadow-xs">
            <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block mb-0.5">
                {t("pinouts.logicWarning", "Atenție Tensiune Logică")}: {currentBoard.voltage}
              </strong>
              {currentBoard.warningNotice}
            </div>
          </div>

          {/* Bară Sticky de Filtre */}
          <div className="sticky top-20 z-30 mb-8 bg-white/80 backdrop-blur-xl border border-slate-200/80 p-2.5 rounded-2xl shadow-xs">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
              <span className="text-xs font-mono text-slate-400 font-bold uppercase px-2 shrink-0">{t("pinouts.filters", "Filtre")}:</span>
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeFilter === "all"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                      isActive ? "ring-2 ring-slate-900 font-bold shadow-xs scale-105" : "opacity-80 hover:opacity-100"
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
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-6 pb-3 border-b border-slate-100 text-xs font-mono text-slate-500">
                <span className="font-bold text-slate-900">{currentBoard.name}</span>
                <span className="bg-slate-100 px-2.5 py-1 rounded-md text-slate-700 font-semibold">{currentBoard.pinCount} {t("pinouts.totalPins", "PINI TOTAL")}</span>
              </div>

              {/* Visual Circuit Design */}
              <div className="w-full overflow-x-auto pb-2 scrollbar-thin">
                <div className="relative bg-slate-50 rounded-3xl p-6 sm:p-8 min-w-[320px] max-w-lg mx-auto border border-slate-200 shadow-inner">
                  
                  {/* Cip Central Microcontroler */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-40 sm:w-36 sm:h-52 bg-white border-2 border-slate-300 rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-md z-0 pointer-events-none">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-slate-200 mb-2 bg-slate-100" />
                    <span className="text-[10px] sm:text-xs font-mono font-black text-slate-800 tracking-wider uppercase">{currentBoard.chip}</span>
                    <span className="text-[8px] sm:text-[10px] font-mono font-bold text-slate-400 mt-1">REZNEX RF</span>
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
                                ? "ring-2 ring-slate-900 font-black shadow-md bg-white scale-105 z-20"
                                : ""
                            } ${!isHighlighted ? "opacity-20 hover:opacity-60" : ""}`}
                          >
                            <span className="text-[9px] opacity-60">#{pin.pinNumber}</span>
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
                                ? "ring-2 ring-slate-900 font-black shadow-md bg-white scale-105 z-20"
                                : ""
                            } ${!isHighlighted ? "opacity-20 hover:opacity-60" : ""}`}
                          >
                            <span className="truncate mr-1 font-bold">{pin.label}</span>
                            <span className="text-[9px] opacity-60">#{pin.pinNumber}</span>
                          </button>
                        );
                      })}
                    </div>

                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-slate-400 font-medium text-center flex items-center justify-center gap-1">
                <Info className="h-3.5 w-3.5" /> {t("pinouts.selectHint", "Apasă pe orice pin pentru detalii complete de conectare")}
              </p>
            </div>

            {/* Coloana Dreapta: Card Fix Detalii Pin Selected */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {selectedPin ? (
                  <motion.div
                    key={selectedPin.pinNumber}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs sticky top-24"
                  >
                    
                    {/* Header Card Pin */}
                    <div className="border-b border-slate-100 pb-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                          {t("pinouts.physicalPin", "Pin Fizic")} #{selectedPin.pinNumber}
                        </span>
                        {selectedPin.gpio !== undefined && (
                          <span className="font-mono text-xs font-black text-slate-900 bg-[#c8f044] px-2.5 py-1 rounded-lg">
                            GPIO {selectedPin.gpio}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black text-slate-900">{selectedPin.label}</h2>
                      <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{selectedPin.simpleTitle}</p>

                      {/* Badges categorii */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {selectedPin.types.map((t) => (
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
                    <div className="py-5 border-b border-slate-100">
                      <h3 className="text-xs font-mono font-bold uppercase text-slate-400 mb-2 flex items-center gap-1.5">
                        <HelpCircle className="h-4 w-4 text-slate-600" /> {t("pinouts.detailDescription", "Descriere & Utilitate")}:
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        {selectedPin.description}
                      </p>
                    </div>

                    {/* Avertisment dedicat */}
                    {selectedPin.warning && (
                      <div className="my-4 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs sm:text-sm text-rose-900 flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-bold block mb-0.5">{t("pinouts.connectionWarning", "Atenție la conectare")}:</strong>
                          {selectedPin.warning}
                        </div>
                      </div>
                    )}

                    {/* Exemplu de cod */}
                    {selectedPin.codeSnippet && (
                      <div className="mt-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono font-bold uppercase text-slate-400 flex items-center gap-1.5">
                            <Terminal className="h-4 w-4 text-slate-600" /> Exemplu Cod Arduino / C++:
                          </span>
                          <button
                            onClick={() => handleCopyCode(selectedPin.codeSnippet!)}
                            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-600 hover:text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg transition-colors"
                          >
                            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                            {copied ? t("pinouts.copied", "Copiat") : t("pinouts.copy", "Copiază")}
                          </button>
                        </div>
                        <pre className="bg-slate-900 text-slate-100 p-4 rounded-2xl text-xs font-mono overflow-x-auto shadow-inner">
                          <code>{selectedPin.codeSnippet}</code>
                        </pre>
                      </div>
                    )}

                  </motion.div>
                ) : (
                  <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-slate-400">
                    <Info className="h-8 w-8 mx-auto text-slate-300 mb-2" />
                    {t("pinouts.empty", "Selectează un pin din schemă pentru a vizualiza proprietățile.")}
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Subsol Informativ */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-500 text-center shadow-xs">
            <strong>{t("pinouts.technicalNote", "Notă tehnică")}:</strong> {t("pinouts.technicalNoteText", "Datele sunt conforme cu fișele oficiale Espressif, Raspberry Pi Foundation și Atmel.")}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}