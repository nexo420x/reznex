"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import { Check, ChevronRight, Copy, Download } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import HeroTraces from "@/components/HeroTraces";
import { useToast } from "@/context/ToastContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useLocale, useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─── Data (unchanged) ─────────────────────────────────────────────────── */

type Category = "all" | "pinout" | "calc" | "radio" | "cyber" | "smarthome" | "rfid" | "dict" | "auth";

interface CommandItem {
  cmd: string;
  desc: string;
  category: Category;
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

const TABS: { id: Category; ro: string; en: string }[] = [
  { id: "all", ro: "Toate", en: "All" },
  { id: "pinout", ro: "Pinouts", en: "Pinouts" },
  { id: "calc", ro: "Calculatoare", en: "Calculators" },
  { id: "radio", ro: "Radio", en: "Radio" },
  { id: "cyber", ro: "Cyber", en: "Cybersecurity" },
  { id: "smarthome", ro: "Smart Home", en: "Smart Home" },
  { id: "rfid", ro: "RFID", en: "RFID" },
  { id: "dict", ro: "Dicționar", en: "Glossary" },
  { id: "auth", ro: "Cont", en: "Account" },
];

/* ─── Tokens (same system as the rest of the site) ─────────────────────── */

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  FOCUS;

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/* ─── Terminal window ──────────────────────────────────────────────────── */

function TerminalWindow({
  cmd,
  output,
  onCopy,
  copied,
  copyLabel,
  copiedLabel,
  className = "",
}: {
  cmd: string;
  output: string;
  onCopy: () => void;
  copied: boolean;
  copyLabel: string;
  copiedLabel: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[28px] bg-zinc-950 dark:bg-[#0c0c0e] text-zinc-100 border border-zinc-800 dark:border-white/[0.08] shadow-2xl ${className}`}>
      <div className="flex items-center justify-between gap-4 px-5 py-3.5">
        <span className="font-mono text-[12px] font-medium text-zinc-500 dark:text-zinc-400">reznex</span>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? copiedLabel : copyLabel}
          className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold text-zinc-300 transition-[transform,background-color] duration-150 active:scale-[0.96] active:duration-75 [@media(hover:hover)]:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {copied ? (
            <Check size={14} strokeWidth={2.5} className="text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy size={14} strokeWidth={2} aria-hidden="true" />
          )}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>

      <motion.div
        key={cmd}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
        className="px-5 pb-6 pt-1 font-mono text-[13px] leading-[1.65]"
      >
        <p className="overflow-x-auto whitespace-nowrap">
          <span className="select-none text-[#facc15]">visitor@reznex:~$ </span>
          <span className="font-medium text-white">{cmd}</span>
        </p>
        <pre className="mt-4 max-h-[26rem] overflow-auto whitespace-pre text-zinc-300">{output}</pre>
      </motion.div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function TerminalPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const tr = (ro: string, en: string) => (isEnglish ? en : ro);
  const toast = useToast();

  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Category>("all");
  const [selected, setSelected] = useState<CommandItem>(COMMANDS_LIST[0]);

  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  const copyCommand = async (cmd: string) => {
    triggerHaptic("click");
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      return; // clipboard unavailable: the command stays selectable on screen
    }
    setCopiedCmd(cmd);
    toast.success(tr("Comandă copiată!", "Command copied!"), tr(`Lipește în terminal: ${cmd}`, `Paste it in your terminal: ${cmd}`));
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedCmd(null), 2500);
  };

  const filteredCommands = activeTab === "all" ? COMMANDS_LIST : COMMANDS_LIST.filter((c) => c.category === activeTab);

  const describe = (item: CommandItem) => (isEnglish ? COMMANDS_EN[item.cmd] || item.desc : item.desc);

  const outputFor = (item: CommandItem) => {
    if (isEnglish) {
      return (
        COMMAND_OUTPUTS_EN[item.cmd] ||
        `${describe(item)}\n\nRun this command in your terminal for the full output.`
      );
    }
    return item.previewOutput || `${describe(item)}\n\nRulează comanda în terminalul tău pentru rezultatul complet.`;
  };

  const guideContent = COMMANDS_LIST.map((item) => `${item.cmd}\n  ${COMMANDS_EN[item.cmd] || item.desc}`).join("\n\n");
  const guideHref = isEnglish
    ? `data:text/plain;charset=utf-8,${encodeURIComponent(guideContent)}`
    : "/REZNEX_TERMINAL_GUIDE.txt";

  const onGuideDownload = () => {
    triggerHaptic("click");
    toast.success(
      tr("Descărcare inițiată!", "Download started!"),
      tr("Fișierul REZNEX_TERMINAL_GUIDE.txt a fost descărcat.", "REZNEX_TERMINAL_GUIDE.txt has been downloaded.")
    );
  };

  const copyLabel = tr("Copiază", "Copy");
  const copiedLabel = tr("Copiat", "Copied");

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} min-h-screen overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />

        <main>
          {/* Hero */}
          <section className="relative isolate overflow-hidden px-5 pb-16 pt-32 text-center sm:px-8 sm:pb-24 sm:pt-40">
            <HeroTraces />

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto flex max-w-4xl flex-col items-center"
            >
              <motion.h1
                variants={heroItem}
                className="[font-size:clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
              >
                {t("terminal.title", "Reznex direct în")}
                <span className="block text-zinc-500 dark:text-zinc-400">{isEnglish ? "Your terminal." : "Terminalul tău."}</span>
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-6 max-w-[38rem] text-[clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]"
              >
                {tr(
                  "Tot site-ul Reznex în consola ta: pinout-uri hardware, calculatoare RF și antene, simulator de examen ANCOM, repetoare radio, ghiduri de cybersecurity și smart home, plus sincronizarea profilului prin API key.",
                  "The Reznex platform in your terminal: hardware pinouts, RF and antenna calculators, ANCOM exam practice, radio repeaters, cybersecurity and smart home guides, plus profile sync with an API key."
                )}
              </motion.p>

              <motion.div variants={heroItem} className="mt-10 flex flex-col items-center gap-x-8 gap-y-4 sm:flex-row">
                <button type="button" onClick={() => copyCommand("npx reznex")} className={PRIMARY_BTN}>
                  {copiedCmd === "npx reznex" ? (
                    <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                  ) : (
                    <Copy size={18} strokeWidth={2} aria-hidden="true" />
                  )}
                  {copiedCmd === "npx reznex" ? copiedLabel : tr("Copiază", "Copy")}
                  <code className="font-mono text-[14px] font-medium">npx reznex</code>
                </button>

                <a
                  href={guideHref}
                  download="REZNEX_TERMINAL_GUIDE.txt"
                  onClick={onGuideDownload}
                  className={`group inline-flex items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-white ${FOCUS}`}
                >
                  {tr("Descarcă ghidul .TXT", "Download the .TXT guide")}
                  <ChevronRight
                    size={18}
                    strokeWidth={2}
                    className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </motion.div>
          </section>

          {/* Command explorer: list on the left, output on the right */}
          <section aria-labelledby="commands-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
            <div className="mx-auto w-full max-w-[1120px]">
              <div className="max-w-xl">
                <h2
                  id="commands-title"
                  className="[font-size:clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]"
                >
                  {tr("Toate comenzile Reznex CLI", "All Reznex CLI commands")}
                </h2>
                <p className="mt-3 text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                  {tr("Alege o comandă ca să vezi ce afișează.", "Pick a command to see what it prints.")}
                </p>
              </div>

              <div
                role="group"
                aria-label={tr("Filtrează comenzile", "Filter commands")}
                className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={[
                        "h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold",
                        "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] active:duration-75",
                        active ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm" : "bg-[#f5f5f7] dark:bg-[#121215] text-zinc-700 dark:text-zinc-300 border border-transparent dark:border-white/[0.06] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#18181b]",
                        FOCUS,
                      ].join(" ")}
                    >
                      {isEnglish ? tab.en : tab.ro}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
                <ul className="space-y-1">
                  {filteredCommands.map((item) => {
                    const isSelected = selected.cmd === item.cmd;
                    const tab = TABS.find((x) => x.id === item.category);
                    return (
                      <li key={item.cmd}>
                        <div
                          className={`flex items-start gap-1 rounded-2xl pr-2 transition-colors duration-150 ${
                            isSelected ? "bg-[#f5f5f7] dark:bg-[#121215] ring-1 ring-zinc-300 dark:ring-white/[0.12]" : "[@media(hover:hover)]:hover:bg-[#f5f5f7]/60 dark:[@media(hover:hover)]:hover:bg-[#121215]/60"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setSelected(item)}
                            aria-current={isSelected ? "true" : undefined}
                            className={`min-w-0 flex-1 rounded-2xl px-4 py-4 text-left ${FOCUS}`}
                          >
                            <code className="block overflow-x-auto whitespace-nowrap font-mono text-[14px] font-medium text-zinc-950 dark:text-white">
                              {item.cmd}
                            </code>
                            <span className="mt-1.5 block text-[15px] leading-[1.45] text-zinc-600 dark:text-zinc-400">{describe(item)}</span>
                            {activeTab === "all" && tab && (
                              <span className="mt-2 block text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
                                {isEnglish ? tab.en : tab.ro}
                              </span>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => copyCommand(item.cmd)}
                            aria-label={`${tr("Copiază comanda", "Copy command")} ${item.cmd}`}
                            className={`mt-2.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-500 dark:text-zinc-400 transition-[transform,background-color,color] duration-150 active:scale-[0.92] active:duration-75 [@media(hover:hover)]:hover:bg-white dark:[@media(hover:hover)]:hover:bg-[#18181b] [@media(hover:hover)]:hover:text-zinc-950 dark:[@media(hover:hover)]:hover:text-white dark:text-white ${FOCUS}`}
                          >
                            {copiedCmd === item.cmd ? (
                              <Check size={16} strokeWidth={2.5} className="text-emerald-600 dark:text-emerald-300 " aria-hidden="true" />
                            ) : (
                              <Copy size={16} strokeWidth={2} aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        {/* On phones and tablets the output opens right under the command */}
                        {isSelected && (
                          <div className="px-1 pb-3 pt-2 lg:hidden">
                            <TerminalWindow
                              cmd={item.cmd}
                              output={outputFor(item)}
                              onCopy={() => copyCommand(item.cmd)}
                              copied={copiedCmd === item.cmd}
                              copyLabel={copyLabel}
                              copiedLabel={copiedLabel}
                            />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* On desktop the output stays in view while you browse */}
                <div className="hidden lg:block">
                  <div className="sticky top-28">
                    <TerminalWindow
                      cmd={selected.cmd}
                      output={outputFor(selected)}
                      onCopy={() => copyCommand(selected.cmd)}
                      copied={copiedCmd === selected.cmd}
                      copyLabel={copyLabel}
                      copiedLabel={copiedLabel}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Offline guide */}
          <section aria-labelledby="guide-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
            <div className="mx-auto w-full max-w-[1120px]">
              <div className="flex flex-col items-start justify-between gap-8 rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] px-7 py-12 sm:px-14 sm:py-16 md:flex-row md:items-end">
                <div>
                  <h2
                    id="guide-title"
                    className="max-w-[22ch] [font-size:clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]"
                  >
                    {tr("Ghidul complet de comenzi, offline", "The complete command guide, offline")}
                  </h2>
                  <p className="mt-4 max-w-md text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400 dark:text-zinc-400">
                    {tr(
                      "Salvează manualul pe calculatorul tău ca să ai la îndemână comenzile, scurtăturile și instrucțiunile de configurare, chiar și fără internet.",
                      "Save the guide to your computer so you can use every command, shortcut, and setup instruction offline."
                    )}
                  </p>
                </div>

                <a
                  href={guideHref}
                  download="REZNEX_TERMINAL_GUIDE.txt"
                  onClick={onGuideDownload}
                  className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-7 text-[15px] font-semibold text-white dark:text-zinc-950 transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 [@media(hover:hover)]:hover:bg-zinc-800 dark:[@media(hover:hover)]:hover:bg-zinc-200 ${FOCUS}`}
                >
                  <Download size={18} strokeWidth={2} aria-hidden="true" />
                  {tr("Descarcă ghidul .TXT", "Download the .TXT guide")}
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}