"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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
  Smartphone,
} from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";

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
/*  Boards Database                                                        */
/* ----------------------------------------------------------------------- */

const BOARDS: Record<BoardType, BoardData> = {
  esp32: {
    id: "esp32",
    name: "ESP32 DevKit v1",
    subTitle: "Placă IoT cu Wi-Fi & Bluetooth (30 pini)",
    chip: "ESP-WROOM-32",
    voltage: "3.3V Tensiune Logică",
    pinCount: 30,
    description:
      "Placă excelentă pentru proiecte conectate la internet. Atenție: lucrează strict la 3.3V pe pinii de date.",
    warningNotice:
      "Tensiune Logică 3.3V! Nu aplica 5V direct pe pini fără un convertor de nivel logic.",
    pins: {
      left: [
        {
          pinNumber: 1,
          label: "EN (RST)",
          types: ["power"],
          simpleTitle: "Pin de Resetare Hard",
          description: "Pornire/Repornire placă. Dacă îl legi scurt la masă (GND), plăcuța repornește codul de la capăt.",
        },
        {
          pinNumber: 2,
          label: "VP (GPIO 36)",
          gpio: 36,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Analogică / Doar Citire",
          description: "Pin dedicat pentru citirea senzorilor analogici (ex: senzor de lumină, potențiometru). Măsoară tensiuni între 0V și 3.3V.",
          warning: "Acest pin este strict INPUT ONLY! Nu îl poți folosi ca ieșire.",
        },
        {
          pinNumber: 3,
          label: "VN (GPIO 39)",
          gpio: 39,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Analogică / Doar Citire",
          description: "Ideal pentru citirea semnalelor de la senzori analogici. Face parte din blocul ADC1.",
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
          description: "Pin universal foarte flexibil. Poate aprinde LED-uri, comanda relee, citi senzori sau genera semnale PWM.",
          codeSnippet: "pinMode(32, OUTPUT);\ndigitalWrite(32, HIGH);",
        },
        {
          pinNumber: 7,
          label: "GPIO 33",
          gpio: 33,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital Complet",
          description: "Pin universal flexibil. Suportă ieșire digitală, intrare analogică și control PWM.",
          codeSnippet: "pinMode(33, OUTPUT);",
        },
        {
          pinNumber: 8,
          label: "GPIO 25",
          gpio: 25,
          types: ["gpio", "adc"],
          simpleTitle: "Ieșire Analogică Reală (DAC1)",
          description: "Convertor Digital-Analog (DAC). Poate genera o tensiune variabilă reală între 0V și 3.3V.",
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
    warningNotice: "Tensiune Logică 5V! Senzorii de 3.3V necesită convertoare.",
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

/* Culori Minimaliste pentru Categorii */
const CATEGORY_STYLES: Record<
  PinCategory,
  { bg: string; border: string; text: string; label: string }
> = {
  power: { bg: "bg-red-50 hover:bg-red-100", border: "border-red-200", text: "text-red-700", label: "Alimentare" },
  gnd: { bg: "bg-neutral-800 hover:bg-neutral-900", border: "border-neutral-900", text: "text-white", label: "Masă (GND)" },
  adc: { bg: "bg-purple-50 hover:bg-purple-100", border: "border-purple-200", text: "text-purple-700", label: "Analog (ADC)" },
  pwm: { bg: "bg-amber-50 hover:bg-amber-100", border: "border-amber-200", text: "text-amber-800", label: "PWM" },
  i2c: { bg: "bg-blue-50 hover:bg-blue-100", border: "border-blue-200", text: "text-blue-700", label: "I2C" },
  spi: { bg: "bg-emerald-50 hover:bg-emerald-100", border: "border-emerald-200", text: "text-emerald-700", label: "SPI" },
  uart: { bg: "bg-orange-50 hover:bg-orange-100", border: "border-orange-200", text: "text-orange-700", label: "Serial (UART)" },
  gpio: { bg: "bg-gray-100 hover:bg-gray-200", border: "border-gray-300", text: "text-gray-800", label: "Digital (GPIO)" },
  "input-only": { bg: "bg-pink-50 hover:bg-pink-100", border: "border-pink-300", text: "text-pink-700", label: "Doar Intrare" },
  strapping: { bg: "bg-stone-200 hover:bg-stone-300", border: "border-stone-400", text: "text-stone-800", label: "Boot Pin" },
};

export default function PinoutsPage() {
  const [selectedBoardId, setSelectedBoardId] = useState<BoardType>("esp32");
  const currentBoard = BOARDS[selectedBoardId];

  const [selectedPin, setSelectedPin] = useState<PinData | null>(
    currentBoard.pins.left[1] || currentBoard.pins.left[0]
  );
  const [activeFilter, setActiveFilter] = useState<PinCategory | "all">("all");
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* Detectare ecran mobil/rezoluție mică */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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
    <>
      <Navbar />

      {/* Margine superioară extinsă (pt-20 pt-md-24) pentru a preveni acoperirea de către Navbar */}
      <main className="bg-[#F8FAFC] min-h-screen text-[#0F172A] pb-24 pt-20 lg:pt-24">
        
        {/* Navigation Breadcrumb */}
        <div className="bg-white border-b border-gray-200 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-mono text-gray-500">
            <Link href="/learn" className="hover:text-gray-900 flex items-center gap-1 shrink-0">
              <ArrowLeft className="h-3.5 w-3.5" /> Resurse
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold truncate">Ghid Pinouts & Microcontrolere</span>
          </div>
        </div>

        {/* 1. SELECȚIE PLĂCI (HERO SELECTOR) */}
        <section className="bg-white border-b border-gray-200 pt-6 pb-8 sm:pt-8 sm:pb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Ghid de Pinouts & Specificații
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-gray-600">
                Alege plăcuța pe care lucrezi pentru a vedea diagrama completă, funcțiile fiecărui pin și atenționările electrice.
              </p>
            </div>

            {/* TAB-URI SELECTARE PLACĂ */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
              {(Object.keys(BOARDS) as BoardType[]).map((id) => {
                const board = BOARDS[id];
                const isSelected = id === selectedBoardId;

                return (
                  <button
                    key={id}
                    onClick={() => handleBoardChange(id)}
                    className={`flex flex-col text-left p-4 sm:p-5 rounded-xl border-2 transition-all relative ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-50/30 shadow-md ring-1 ring-emerald-600"
                        : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                        <Cpu className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isSelected ? "text-emerald-600" : "text-gray-400"}`} />
                        {board.chip}
                      </span>
                      {isSelected && (
                        <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-600 animate-pulse" />
                      )}
                    </div>
                    <span className="text-base sm:text-lg font-bold text-gray-900">{board.name}</span>
                    <span className="text-[11px] sm:text-xs text-gray-500 mt-0.5">{board.subTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Indicator / Notice Mobil */}
            {isMobile && (
              <div className="mt-4 text-center flex items-center justify-center gap-1.5 text-[11px] text-emerald-700 bg-emerald-50 py-1.5 px-3 rounded-lg border border-emerald-100 font-mono">
                <Smartphone className="h-3.5 w-3.5" /> Mod afișare optimizat pentru ecran mobil
              </div>
            )}

            {/* Warning de Tensiune */}
            <div className="mt-6 sm:mt-8 max-w-4xl mx-auto rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4 text-xs text-amber-900 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold block text-xs sm:text-sm mb-0.5">
                  Regulă de Aur Alimentare: {currentBoard.voltage}
                </strong>
                {currentBoard.warningNotice}
              </div>
            </div>
          </div>
        </section>

        {/* 2. BARĂ DE FILTRARE PE TIPURI DE PINI */}
        <section className="py-3 bg-white border-b border-gray-200 sticky top-[64px] z-20 shadow-xs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[11px] font-mono text-gray-400 uppercase mr-1 shrink-0">Filtre:</span>
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all shrink-0 ${
                  activeFilter === "all"
                    ? "bg-gray-900 text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Toți Pinii ({currentBoard.pinCount})
              </button>

              {(Object.keys(CATEGORY_STYLES) as PinCategory[]).map((catKey) => {
                const style = CATEGORY_STYLES[catKey];
                const isActive = activeFilter === catKey;

                return (
                  <button
                    key={catKey}
                    onClick={() => setActiveFilter(catKey)}
                    className={`flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all border shrink-0 ${
                      style.bg
                    } ${style.border} ${style.text} ${
                      isActive ? "ring-2 ring-gray-900 font-bold shadow-xs" : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {style.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. INTERFAȚA DE VIZUALIZARE (SCHEMA + DETALII) */}
        <section className="py-6 sm:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              
              {/* Diagrama Plăcii (Coloana Stânga / Responsive Container) */}
              <div className="lg:col-span-7 bg-white p-4 sm:p-8 rounded-2xl border border-gray-200 shadow-xs flex flex-col items-center overflow-hidden">
                <div className="w-full flex items-center justify-between mb-4 sm:mb-6 pb-2.5 border-b border-gray-100 text-[11px] sm:text-xs font-mono text-gray-500">
                  <span className="font-semibold text-gray-800">{currentBoard.name}</span>
                  <span>{currentBoard.pinCount} PINI</span>
                </div>

                {/* Microcontroller Visual Board Layout cu Scroll Orizontal Automat pe Mobil dacă e necesar */}
                <div className="w-full overflow-x-auto pb-2 scrollbar-thin">
                  <div className="relative bg-neutral-900 rounded-2xl p-4 sm:p-8 min-w-[310px] max-w-lg mx-auto border border-neutral-800 shadow-xl">
                    
                    {/* Microchip Center */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-36 sm:w-32 sm:h-44 bg-neutral-800 border border-neutral-700 rounded-lg flex flex-col items-center justify-center p-2 text-center shadow-inner z-0 pointer-events-none">
                      <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full border border-neutral-600 mb-1.5 sm:mb-2 bg-neutral-900" />
                      <span className="text-[8px] sm:text-[10px] font-mono text-gray-200 font-bold tracking-wider">{currentBoard.chip}</span>
                      <span className="text-[7px] sm:text-[9px] font-mono text-gray-400 mt-0.5">Reznex</span>
                    </div>

                    {/* Pins Grid Columns */}
                    <div className="grid grid-cols-2 gap-x-8 sm:gap-x-24 gap-y-1.5 relative z-10">
                      
                      {/* Stânga */}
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
                              className={`w-full flex items-center justify-between px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-md text-[10px] sm:text-xs font-mono border transition-all ${
                                style.bg
                              } ${style.border} ${style.text} ${
                                isSelected
                                  ? "ring-2 ring-emerald-500 font-bold scale-102 shadow-md bg-white"
                                  : ""
                              } ${!isHighlighted ? "opacity-20 hover:opacity-50" : ""}`}
                            >
                              <span className="text-[8px] sm:text-[9px] opacity-60">p{pin.pinNumber}</span>
                              <span className="truncate ml-1 font-semibold">{pin.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Dreapta */}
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
                              className={`w-full flex items-center justify-between px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-md text-[10px] sm:text-xs font-mono border transition-all ${
                                style.bg
                              } ${style.border} ${style.text} ${
                                isSelected
                                  ? "ring-2 ring-emerald-500 font-bold scale-102 shadow-md bg-white"
                                  : ""
                              } ${!isHighlighted ? "opacity-20 hover:opacity-50" : ""}`}
                            >
                              <span className="truncate mr-1 font-semibold">{pin.label}</span>
                              <span className="text-[8px] sm:text-[9px] opacity-60">p{pin.pinNumber}</span>
                            </button>
                          );
                        })}
                      </div>

                    </div>
                  </div>
                </div>

                <p className="mt-4 sm:mt-6 text-[11px] sm:text-xs text-gray-500 text-center">
                  Apasă pe oricare pin din schemă pentru a-i vedea rolul în detaliu.
                </p>
              </div>

              {/* Panou Detalii Pin (Coloana Dreapta) */}
              <div className="lg:col-span-5">
                {selectedPin ? (
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 sm:p-6 sticky top-24">
                    
                    {/* Header Pin */}
                    <div className="border-b border-gray-100 pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs text-gray-400">
                          Pin Fizic #{selectedPin.pinNumber}
                        </span>
                        {selectedPin.gpio !== undefined && (
                          <span className="font-mono text-xs font-bold text-gray-900 bg-gray-100 px-2.5 py-0.5 rounded-md border border-gray-200">
                            GPIO {selectedPin.gpio}
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg sm:text-xl font-bold text-gray-900">{selectedPin.label}</h2>
                      <p className="text-xs sm:text-sm font-medium text-emerald-700 mt-0.5">{selectedPin.simpleTitle}</p>

                      {/* Etichete categorii */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {selectedPin.types.map((t) => (
                          <span
                            key={t}
                            className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${CATEGORY_STYLES[t].bg} ${CATEGORY_STYLES[t].border} ${CATEGORY_STYLES[t].text}`}
                          >
                            {CATEGORY_STYLES[t].label}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Descriere Extinsă */}
                    <div className="py-4 border-b border-gray-100">
                      <h3 className="text-xs font-mono uppercase text-gray-400 mb-2 flex items-center gap-1">
                        <HelpCircle className="h-3.5 w-3.5" /> Cum funcționează & la ce folosește:
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed bg-gray-50 p-3 sm:p-3.5 rounded-xl border border-gray-100">
                        {selectedPin.description}
                      </p>
                    </div>

                    {/* Restricție / Avertisment */}
                    {selectedPin.warning && (
                      <div className="my-4 rounded-xl border border-red-200 bg-red-50/80 p-3 sm:p-3.5 text-xs text-red-900 flex items-start gap-2.5">
                        <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-semibold block mb-0.5">Atenție la conectare:</strong>
                          {selectedPin.warning}
                        </div>
                      </div>
                    )}

                    {/* Exemplu Cod */}
                    {selectedPin.codeSnippet && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-mono uppercase text-gray-400 flex items-center gap-1">
                            <Terminal className="h-3.5 w-3.5" /> Exemplu Cod:
                          </span>
                          <button
                            onClick={() => handleCopyCode(selectedPin.codeSnippet!)}
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-gray-600 hover:text-gray-900"
                          >
                            {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                            {copied ? "Copiat" : "Copiază"}
                          </button>
                        </div>
                        <pre className="bg-neutral-900 text-neutral-100 p-3 rounded-xl text-xs font-mono overflow-x-auto">
                          <code>{selectedPin.codeSnippet}</code>
                        </pre>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center text-gray-500">
                    <Info className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    Apasă pe un pin din stânga pentru detalii.
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* Disclaimer Footer */}
        <section className="mt-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-gray-200 bg-white p-4 text-[11px] sm:text-xs text-gray-500 text-center shadow-xs">
            <strong>Notă de siguranță:</strong> Informațiile sunt sintetizate din fișele tehnice oficiale ale producătorilor (Espressif Systems, Atmel, Raspberry Pi). Verificați întotdeauna tensiunile cu un multimetru înainte de alimentare.
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}