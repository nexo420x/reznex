"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import {
  Terminal,
  Copy,
  Check,
  Download,
  Key,
  Cpu,
  Radio,
  Calculator,
  Globe,
  ExternalLink,
  Sparkles,
  Zap,
  Code2,
  Layers,
  ChevronRight,
  ShieldCheck,
  FileText,
  Play,
  CheckCircle2,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

interface CommandItem {
  cmd: string;
  desc: string;
  category: "all" | "pinout" | "calc" | "radio" | "cyber" | "smarthome" | "rfid" | "dict" | "auth";
  previewOutput?: string;
}

const COMMANDS_LIST: CommandItem[] = [
  // Interactive Menu
  {
    cmd: "npx reznex menu",
    desc: "Meniu interactiv complet (TUI) cu navigare vizuală prin taste și instrumente",
    category: "all",
    previewOutput: `╔══════════════════════════════════════════════════════════════╗
║               MENIU PRINCIPAL REZNEX INTERACTIV              ║
╚══════════════════════════════════════════════════════════════╝

  1. 👤 Profilul meu & Proiecte (whoami)
  2. 📋 Pinout-uri Hardware (ESP32, Nano, Pico, STM32, LoRa)
  3. 📐 Calculatoare Antene & Circuite Electrice
  4. 📻 Simulator Examen ANCOM & Coduri Q
  5. 📡 Lista Repetoare Radioamatori România
  6. 🛡️ Ghiduri Cybersecurity & Atacuri Hardware
  7. 🏡 Ghiduri Smart Home & IoT
  8. 💳 Ghiduri RFID & Carduri Contactless
  9. 📖 Dicționar Tehnic & Hardware
  10. 📄 Descarcă Ghidul de Comenzi (.TXT)
  11. 🌐 Deschide Reznex în Browser
  0. ❌ Ieșire`,
  },

  // Pinouts
  {
    cmd: "npx reznex pinout esp32",
    desc: "Diagrama completă a pinilor ESP32 DevKit V1 (30/38 pini, I2C, SPI, ADC)",
    category: "pinout",
    previewOutput: `                     ┌──────────────┐
              3V3 ───┤ 1         30 ├─── GND
               EN ───┤ 2         29 ├─── GPIO23 (VSPI MOSI)
      GPIO36 (VP) ───┤ 3         28 ├─── GPIO22 (I2C SCL)
      GPIO39 (VN) ───┤ 4         27 ├─── GPIO1  (TX0)
     GPIO34 (IN) ───┤ 5         26 ├─── GPIO3  (RX0)
     GPIO35 (IN) ───┤ 6         25 ├─── GPIO21 (I2C SDA)
                     └──────────────┘`,
  },
  {
    cmd: "npx reznex pinout nano",
    desc: "Schema pinilor Arduino Nano / Uno (ATmega328P)",
    category: "pinout",
  },
  {
    cmd: "npx reznex pinout pico",
    desc: "Schema pinilor Raspberry Pi Pico (RP2040)",
    category: "pinout",
  },
  {
    cmd: "npx reznex pinout stm32",
    desc: "Schema pinilor STM32 BluePill (ARM Cortex-M3)",
    category: "pinout",
  },
  {
    cmd: "npx reznex pinout sx1276",
    desc: "Conexiuni modul LoRa 868MHz / 433MHz SPI",
    category: "pinout",
  },
  {
    cmd: "npx reznex pinout rc522",
    desc: "Conexiuni modul cititor RFID 13.56MHz",
    category: "pinout",
  },
  {
    cmd: "npx reznex pinout nrf24l01",
    desc: "Conexiuni transceiver RF 2.4GHz SPI",
    category: "pinout",
  },

  // Calculatoare
  {
    cmd: "npx reznex calc dipole 145.5",
    desc: "Calculează lungimea brațelor pentru o antenă dipol semi-undă (MHz)",
    category: "calc",
    previewOutput: `  Frecvență de calcul:  145.5 MHz
  Lungime totală dipol: 0.979 metri (97.9 cm)
  Fiecare braț (λ/4):   0.490 metri (49.0 cm)
  Calculat cu factor de velocitate k=0.95`,
  },
  {
    cmd: "npx reznex calc yagi 433.92",
    desc: "Calculează dimensiuni antenă Yagi-Uda 3 elemente UHF",
    category: "calc",
  },
  {
    cmd: "npx reznex calc coax h155 15 145",
    desc: "Calculează atenuarea pe linie în dB și puterea livrată antenei",
    category: "calc",
  },
  {
    cmd: "npx reznex calc ohm 5 0.02",
    desc: "Legea lui Ohm: rezistență și putere disipată (ex: LED 20mA la 5V)",
    category: "calc",
    previewOutput: `  Rezistență necesară: 250.00 Ω
  Putere disipată:     0.100 W (100.0 mW)`,
  },
  {
    cmd: "npx reznex calc divider 5 10000 20000",
    desc: "Divizor rezistiv de tensiune (Vin, R1, R2 -> Vout)",
    category: "calc",
  },

  // Radio & ANCOM
  {
    cmd: "npx reznex exam",
    desc: "Simulator interactiv de examen radioamator cu evaluare pe loc",
    category: "radio",
    previewOutput: `╔══════════════════════════════════════════════════════════════╗
║        SIMULATOR EXAMEN RADIOAMATOR & ELECTRONICĂ REZNEX     ║
╚══════════════════════════════════════════════════════════════╝

Întrebarea 1/5: Care este impedanța caracteristică standard a unui dipol?
  A) 50 Ω
  B) 73 Ω
  C) 300 Ω`,
  },
  {
    cmd: "npx reznex bands",
    desc: "Tabelul complet de benzi și frecvențe radioamatori ANCOM",
    category: "radio",
  },
  {
    cmd: "npx reznex repeaters",
    desc: "Lista completă a repetoarelor VHF/UHF din România (subton, shift, locație)",
    category: "radio",
  },
  {
    cmd: "npx reznex radio QTH",
    desc: "Caută semnificația exactă a codului Q specificat (Locație)",
    category: "radio",
  },
  {
    cmd: "npx reznex radio NATO",
    desc: "Tabela de deletraj fonetic ICAO / NATO pentru indicative",
    category: "radio",
  },

  // Cybersecurity
  {
    cmd: "npx reznex cyber badusb",
    desc: "Ghid tehnic atacuri BadUSB HID injection și măsuri de apărare",
    category: "cyber",
  },
  {
    cmd: "npx reznex cyber deauth",
    desc: "Atacuri WiFi deauthentication frame flooding și protecție 802.11w",
    category: "cyber",
  },
  {
    cmd: "npx reznex cyber mitm",
    desc: "Man-in-the-Middle, ARP spoofing și măsuri de fortificare TLS/DoH",
    category: "cyber",
  },

  // Smart Home
  {
    cmd: "npx reznex smarthome zigbee",
    desc: "Ghid rețele MESH Zigbee 3.0 vs WiFi & Matter",
    category: "smarthome",
  },
  {
    cmd: "npx reznex smarthome homeassistant",
    desc: "Ghid integrare Home Assistant și automatizări locale 100%",
    category: "smarthome",
  },

  // RFID
  {
    cmd: "npx reznex rfid mifare",
    desc: "Vulnerabilități carduri MIFARE Classic și algoritmi de atac",
    category: "rfid",
  },
  {
    cmd: "npx reznex rfid desfire",
    desc: "Standarde securizate de carduri MIFARE DESFire EV2/EV3 (AES-128)",
    category: "rfid",
  },

  // Dictionar
  {
    cmd: "npx reznex dict swr",
    desc: "Explicație termen tehnic: SWR (Raport de Undă Staționară)",
    category: "dict",
  },
  {
    cmd: "npx reznex dict lora",
    desc: "Explicație termen tehnic: Modulație LoRa CSS",
    category: "dict",
  },

  // Auth & Profil
  {
    cmd: "npx reznex whoami",
    desc: "Afișează profilul tău Reznex, numărul de proiecte și antenele active",
    category: "auth",
    previewOutput: `┌──────────────────────────────────────────────────────────────┐
│  PROFIL MAKER REZNEX                                         │
├──────────────────────────────────────────────────────────────┤
│  Nume:        Numele tau                                     │
│  Username:    @username                                      │
│  Callsign:    YO8ABC                                         │
│  Proiecte:    X active pe platformă                          │
│  Antene:      Y sisteme RF înregistrate                      │
└──────────────────────────────────────────────────────────────┘`,
  },
  {
    cmd: "npx reznex login rzx_live_CHEIA_TA",
    desc: "Salvează API Key-ul tău local în siguranță",
    category: "auth",
  },
  {
    cmd: "npx reznex guide",
    desc: "Descarcă fișierul complet .TXT direct pe calculatorul tău",
    category: "all",
  },
];

const COMMANDS_EN: Record<string, string> = {
  "npx reznex menu": "Full interactive TUI menu with keyboard navigation and tools.",
  "npx reznex pinout esp32": "Complete ESP32 DevKit V1 pinout (30/38 pins, I2C, SPI, ADC).",
  "npx reznex pinout nano": "Arduino Nano / Uno pinout (ATmega328P).",
  "npx reznex pinout pico": "Raspberry Pi Pico pinout (RP2040).",
  "npx reznex pinout stm32": "STM32 Blue Pill pinout (ARM Cortex-M3).",
  "npx reznex pinout sx1276": "SPI wiring for 868/433 MHz LoRa modules.",
  "npx reznex pinout rc522": "Wiring for the 13.56 MHz RFID reader module.",
  "npx reznex pinout nrf24l01": "SPI wiring for the 2.4 GHz RF transceiver.",
  "npx reznex calc dipole 145.5": "Calculate the two element lengths for a half-wave dipole antenna.",
  "npx reznex calc yagi 433.92": "Calculate dimensions for a three-element UHF Yagi–Uda antenna.",
  "npx reznex calc coax h155 15 145": "Calculate coaxial-line attenuation and power delivered to the antenna.",
  "npx reznex calc ohm 5 0.02": "Ohm’s law: resistance and power dissipation (for example, a 20 mA LED at 5 V).",
  "npx reznex calc divider 5 10000 20000": "Calculate a resistive voltage divider (Vin, R1, R2 → Vout).",
  "npx reznex exam": "Interactive amateur radio exam simulator with instant scoring.",
  "npx reznex bands": "Complete table of amateur radio bands and ANCOM frequencies.",
  "npx reznex repeaters": "Romania’s VHF/UHF repeater directory, with tones, offsets, and locations.",
  "npx reznex radio QTH": "Look up the meaning of a specified Q code (location).",
  "npx reznex radio NATO": "ICAO / NATO phonetic alphabet for callsigns.",
  "npx reznex cyber badusb": "BadUSB HID injection overview and defensive measures.",
  "npx reznex cyber deauth": "Wi-Fi deauthentication frame flooding and 802.11w protection.",
  "npx reznex cyber mitm": "Man-in-the-middle attacks, ARP spoofing, and TLS/DoH hardening.",
  "npx reznex smarthome zigbee": "Guide to Zigbee 3.0 mesh networks, Wi-Fi, and Matter.",
  "npx reznex smarthome homeassistant": "Home Assistant integration and fully local automations.",
  "npx reznex rfid mifare": "MIFARE Classic card vulnerabilities and attack methods.",
  "npx reznex rfid desfire": "Secure MIFARE DESFire EV2/EV3 card standards (AES-128).",
  "npx reznex dict swr": "Technical definition: SWR (standing wave ratio).",
  "npx reznex dict lora": "Technical definition: LoRa CSS modulation.",
  "npx reznex whoami": "Show your Reznex profile, project count, and active antennas.",
  "npx reznex login rzx_live_CHEIA_TA": "Store your API key securely on this device.",
  "npx reznex guide": "Download the complete .TXT guide to your computer.",
};

const COMMAND_OUTPUTS_EN: Record<string, string> = {
  "npx reznex menu": "REZNEX INTERACTIVE MENU\n\n1. My profile and projects (whoami)\n2. Hardware pinouts (ESP32, Nano, Pico, STM32, LoRa)\n3. Antenna and circuit calculators\n4. ANCOM exam practice and Q codes\n5. Romanian radio repeater directory\n6. Cybersecurity and hardware security guides\n7. Smart Home and IoT guides\n8. RFID and contactless card guides\n9. Technical and hardware glossary\n10. Download the command guide\n11. Open Reznex in your browser\n0. Exit",
  "npx reznex pinout esp32": "                     ┌──────────────┐\n              3V3 ───┤ 1         30 ├─── GND\n               EN ───┤ 2         29 ├─── GPIO23 (VSPI MOSI)\n      GPIO36 (VP) ───┤ 3         28 ├─── GPIO22 (I2C SCL)\n      GPIO39 (VN) ───┤ 4         27 ├─── GPIO1  (TX0)\n     GPIO34 (IN) ───┤ 5         26 ├─── GPIO3  (RX0)\n     GPIO35 (IN) ───┤ 6         25 ├─── GPIO21 (I2C SDA)\n                     └──────────────┘",
  "npx reznex calc dipole 145.5": "  Frequency:             145.5 MHz\n  Total dipole length:    0.979 m (97.9 cm)\n  Each element (λ/4):     0.490 m (49.0 cm)\n  Calculated with velocity factor k=0.95",
  "npx reznex calc ohm 5 0.02": "  Required resistance:   250.00 Ω\n  Power dissipation:     0.100 W (100.0 mW)",
  "npx reznex exam": "REZNEX AMATEUR RADIO & ELECTRONICS EXAM\n\nQuestion 1/5: What is the standard characteristic impedance of a dipole?\n  A) 50 Ω\n  B) 73 Ω\n  C) 300 Ω",
  "npx reznex whoami": "REZNEX MAKER PROFILE\n──────────────────────────────────────────────────────────────\n  Name:        Your name\n  Username:    @username\n  Callsign:    YO8ABC\n  Projects:    X active on the platform\n  Antennas:    Y registered RF systems",
};

export default function TerminalPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const toast = useToast();
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    "all" | "pinout" | "calc" | "radio" | "cyber" | "smarthome" | "rfid" | "dict" | "auth"
  >("all");
  const [selectedPreview, setSelectedPreview] = useState<CommandItem>(
    COMMANDS_LIST[0]
  );

  const copyCommand = (cmd: string) => {
    triggerHaptic("click");
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    toast.success("Comandă copiată!", `Lipește în terminal: ${cmd}`);
    setTimeout(() => setCopiedCmd(null), 2500);
  };

  const filteredCommands =
    activeTab === "all"
      ? COMMANDS_LIST
      : COMMANDS_LIST.filter((c) => c.category === activeTab);
  const guideContent = COMMANDS_LIST.map((item) => `${item.cmd}\n  ${COMMANDS_EN[item.cmd] || item.desc}`).join("\n\n");

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative overflow-x-hidden`}
    >
      <Navbar />

      <main className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 relative z-10 max-w-6xl mx-auto">
        {/* ─── HERO & HEADER ──────────────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#facc15]/20 border border-[#facc15]/40 text-xs font-black text-amber-950 mb-6 shadow-sm">
            <Terminal className="w-3.5 h-3.5 text-amber-800" />
            <span>GLOBAL NPM CLI • NPX REZNEX</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.1] mb-5">
            {t("terminal.title", "Reznex direct în")}{" "}
            <span className="text-black bg-[#facc15] px-3.5 py-0.5 rounded-2xl inline-block -rotate-1 shadow-[0_6px_20px_rgba(250,204,21,0.25)] border border-[#eab308]">
              {isEnglish ? "Your terminal." : "Terminalul tău."}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 font-semibold leading-relaxed max-w-2xl mx-auto mb-8">
            {isEnglish ? "The Reznex platform in your terminal: hardware pinouts, RF and antenna calculators, ANCOM exam practice, radio repeaters, cybersecurity and smart home guides, plus profile sync with an API key." : "Tot site-ul Reznex în consola ta: pinout-uri hardware, calculatoare RF și antene, simulator de examen ANCOM, repetoare radio, ghiduri de cybersecurity și smart home, plus sincronizarea profilului prin API key."}
          </p>

          {/* BUTOANE CTA PRINCIPALE */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => copyCommand("npx reznex")}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-xs sm:text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <Terminal className="w-4 h-4 stroke-[2.5]" />
              <span>{isEnglish ? "Run: npx reznex" : "Rulează: npx reznex"}</span>
              <Copy className="w-3.5 h-3.5 opacity-70" />
            </button>

            <a
              href={isEnglish ? `data:text/plain;charset=utf-8,${encodeURIComponent(guideContent)}` : "/REZNEX_TERMINAL_GUIDE.txt"}
              download="REZNEX_TERMINAL_GUIDE.txt"
              onClick={() => {
                triggerHaptic("click");
                toast.success("Descărcare inițiată!", "Fișierul REZNEX_TERMINAL_GUIDE.txt a fost descărcat.");
              }}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-zinc-950 hover:bg-black text-white font-black text-xs sm:text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0 border border-zinc-800 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#facc15]" />
              <span>{isEnglish ? "Download the .TXT guide" : "Descarcă ghidul .TXT"}</span>
            </a>
          </div>
        </div>

        {/* ─── SIMULATOR TERMINAL INTERACTIV ───────────────────────────────── */}
        <div className="mb-14 rounded-3xl bg-zinc-950 text-white border-2 border-amber-500/30 shadow-2xl overflow-hidden relative">
          {/* Bara de sus a ferestrei de terminal */}
          <div className="px-5 py-3.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-3 text-xs font-mono text-zinc-400 font-bold">
                reznex-cli — terminal
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/60">
                v1.2.0 • {isEnglish ? "Global npm package" : "Pachet npm global"}
              </span>
            </div>
          </div>

          {/* Conținut terminal */}
          <div className="p-6 sm:p-8 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
            <div className="text-zinc-400 mb-4 flex items-center gap-2">
              <span className="text-[#facc15] font-bold">visitor@reznex-station:~$</span>
              <span className="text-white font-bold">{selectedPreview.cmd}</span>
            </div>

            <pre className="text-zinc-200 whitespace-pre font-mono">
              {isEnglish ? (COMMAND_OUTPUTS_EN[selectedPreview.cmd] || "Reznex CLI\nExplore all commands at reznex.ro") : (selectedPreview.previewOutput || "REZNEX CLI\nToat? platforma Reznex ?n terminalul t?u.\nhttps://www.reznex.ro")}
            </pre>
          </div>
        </div>

        {/* ─── EXPLORER COMENZI & CATEGORII ────────────────────────────────── */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200 px-3 py-1 rounded-full mb-2 inline-block">
                {isEnglish ? "CLI DOCUMENTATION" : "DOCUMENTAȚIE CLI"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight">
                {isEnglish ? "All Reznex CLI commands" : "Toate comenzile Reznex CLI"}
              </h2>
            </div>

            {/* Selector Categorii */}
            <div className="flex flex-wrap items-center gap-1.5 bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200 text-xs font-black">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "all"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {isEnglish ? "All" : "Toate"}
              </button>
              <button
                onClick={() => setActiveTab("pinout")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "pinout"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                Pinouts
              </button>
              <button
                onClick={() => setActiveTab("calc")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "calc"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {isEnglish ? "Calculators" : "Calculatoare"}
              </button>
              <button
                onClick={() => setActiveTab("radio")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "radio"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                Radio
              </button>
              <button
                onClick={() => setActiveTab("cyber")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "cyber"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {isEnglish ? "Cybersecurity" : "Cyber"}
              </button>
              <button
                onClick={() => setActiveTab("smarthome")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "smarthome"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                Smart Home
              </button>
              <button
                onClick={() => setActiveTab("rfid")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "rfid"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                RFID
              </button>
              <button
                onClick={() => setActiveTab("dict")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "dict"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {isEnglish ? "Glossary" : "Dicționar"}
              </button>
              <button
                onClick={() => setActiveTab("auth")}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === "auth"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {isEnglish ? "Account" : "Cont"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCommands.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPreview(item)}
                className="p-5 rounded-3xl bg-white border border-zinc-200 shadow-sm hover:border-[#facc15] hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer group"
              >
                <div className="mb-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md">
                      {isEnglish ? ({ all: "ALL", pinout: "PINOUT", calc: "CALCULATOR", radio: "RADIO", cyber: "CYBERSECURITY", smarthome: "SMART HOME", rfid: "RFID", dict: "GLOSSARY", auth: "ACCOUNT" }[item.category]) : item.category.toUpperCase()}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyCommand(item.cmd);
                      }}
                      title={isEnglish ? "Copy command" : "Copiază comanda"}
                      className="p-1.5 rounded-lg bg-zinc-100 hover:bg-[#facc15] hover:text-black text-zinc-600 transition-colors"
                    >
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <code className="text-xs sm:text-sm font-mono font-bold text-zinc-950 block select-all bg-zinc-50 p-2 rounded-xl border border-zinc-100 group-hover:border-amber-200 transition-colors">
                    {item.cmd}
                  </code>
                </div>

                <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                  {isEnglish ? COMMANDS_EN[item.cmd] || item.desc : item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ─── CASETĂ DESCARCARE MANUAL .TXT ──────────────────────────────── */}
        <div className="p-8 sm:p-10 rounded-3xl bg-amber-50/80 border border-amber-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="flex items-start gap-4 text-center md:text-left">
            <div className="p-3.5 rounded-2xl bg-[#facc15] text-black font-black shadow-sm shrink-0 mx-auto md:mx-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-zinc-950 tracking-tight mb-1">
                {isEnglish ? "Download the complete command guide (.TXT)" : "Descarcă fișierul complet de comenzi (.TXT)"}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed max-w-xl">
                {isEnglish ? "Save the guide to your computer so you can use every command, shortcut, and setup instruction offline." : "Salvează manualul pe calculatorul tău ca să ai la îndemână comenzile, scurtăturile și instrucțiunile de configurare, chiar și fără internet."}
              </p>
            </div>
          </div>

          <a
            href="/REZNEX_TERMINAL_GUIDE.txt"
            download="REZNEX_TERMINAL_GUIDE.txt"
            onClick={() => {
              triggerHaptic("click");
              toast.success("Fișier descărcat!", "REZNEX_TERMINAL_GUIDE.txt este salvat.");
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-zinc-950 hover:bg-black text-white font-black text-xs sm:text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0 shrink-0 border border-zinc-800"
          >
            <Download className="w-4 h-4 text-[#facc15]" />
            <span>{isEnglish ? "Download REZNEX_TERMINAL_GUIDE.txt" : "Descarcă REZNEX_TERMINAL_GUIDE.txt"}</span>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
