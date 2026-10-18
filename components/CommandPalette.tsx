"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Globe,
  FileText,
  Zap,
  Cpu,
  Radio,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  ArrowRight,
  X,
  Command,
  ChevronRight,
  BookOpen,
  User,
  Layers,
  CornerDownLeft
} from "lucide-react";

import { useDynamicIsland } from "@/context/DynamicIslandContext";
import { useTranslations } from "@/context/LocaleContext";

type SearchScope = "all" | "page";

interface SearchItem {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  icon: React.ElementType;
  keywords: string[];
  elementId?: string; // pentru scroll direct în pagina curentă
}

// BAZĂ DE DATE COMPLETĂ DE CĂUTARE PENTRU REZNEX
const GLOBAL_ITEMS: SearchItem[] = [
  // --- LECȚII ELECTRONICĂ ---
  {
    id: "learn-dioda",
    title: "Dioda – Supapa de Sens a Curentului",
    description: "Principiul de funcționare, diode rectificatoare, LED-uri și diode Zener.",
    category: "Lecție Electronică",
    url: "/learn/dioda",
    icon: Zap,
    keywords: ["dioda", "led", "zener", "semiconductor", "valva", "curent"],
  },
  {
    id: "learn-tranzistor",
    title: "Tranzistorul – Robinetul Controlat Electric",
    description: "BJT, MOSFET N-Channel / P-Channel, comutare și amplificare de semnal.",
    category: "Lecție Electronică",
    url: "/learn/tranzistor",
    icon: Cpu,
    keywords: ["tranzistor", "mosfet", "bjt", "npn", "pnp", "gate", "drain", "source"],
  },
  {
    id: "learn-rezistor",
    title: "Rezistența Electrică & Divizorul de Tensiune",
    description: "Codul culorilor la rezistoare, Legea lui Ohm și calculul divizoarelor.",
    category: "Lecție Electronică",
    url: "/learn/rezistor",
    icon: Zap,
    keywords: ["rezistor", "rezistenta", "ohm", "divizor", "tensiune", "culori"],
  },
  {
    id: "learn-condensator",
    title: "Condensatorul – Stocarea Energiei Electrice",
    description: "Condensatoare ceramice, electrolitice, filtrare și decuplare alimentare.",
    category: "Lecție Electronică",
    url: "/learn/condensator",
    icon: Zap,
    keywords: ["condensator", "capacitate", "farad", "filtrare", "decuplare", "smooth"],
  },
  {
    id: "learn-releu",
    title: "Releul – Comutatorul Electro-Mecanic",
    description: "Izolare galvanică, comanda sarcinilor mari de 230V cu microcontrollere.",
    category: "Lecție Electronică",
    url: "/learn/releu",
    icon: Zap,
    keywords: ["releu", "relay", "230v", "izolare", "bobina", "comutator"],
  },
  {
    id: "learn-esp32",
    title: "ESP32 – Microcontroller Wi-Fi & Bluetooth",
    description: "Dual-core, pini GPIO, modul Wi-Fi/BLE, programare Arduino C++ & ESP-IDF.",
    category: "Microcontrollere",
    url: "/learn/esp32",
    icon: Cpu,
    keywords: ["esp32", "wifi", "bluetooth", "gpio", "espressif", "arduino", "iot"],
  },
  {
    id: "learn-i2c",
    title: "Protocolul I2C – Comunicarea pe 2 Fire (SDA / SCL)",
    description: "Bus-ul I2C, adrese de dispozitiv, pull-up resistors și conectare senzori.",
    category: "Protocoale & Comunicare",
    url: "/learn/i2c",
    icon: Cpu,
    keywords: ["i2c", "sda", "scl", "bus", "adresa", "master", "slave", "pullup"],
  },
  {
    id: "learn-spi",
    title: "Protocolul SPI – Comunicarea Ultra-Rapidă Bus",
    description: "MOSI, MISO, SCK, CS. Comunicare de mare viteză cu ecrane și carduri SD.",
    category: "Protocoale & Comunicare",
    url: "/learn/spi",
    icon: Cpu,
    keywords: ["spi", "mosi", "miso", "sck", "chip select", "card sd", "ecran"],
  },

  // --- PINOUTS & HARDWARE ---
  {
    id: "pinouts-esp32",
    title: "Pinout Complet ESP32 DevKit V1",
    description: "Diagramă interactivă: pini ADC, PWM, I2C, SPI, Strapping Pins și avertismente.",
    category: "Pinouts & Hardware",
    url: "/pinouts",
    icon: Cpu,
    keywords: ["pinout", "esp32", "diagrama", "pini", "adc", "pwm", "strapping"],
  },
  {
    id: "pinouts-nano",
    title: "Pinout Arduino Nano V3",
    description: "Specificații ATmega328P, pini digitali, analogici A0-A7, comutare 5V.",
    category: "Pinouts & Hardware",
    url: "/pinouts",
    icon: Cpu,
    keywords: ["pinout", "arduino", "nano", "atmega328p", "5v", "analog"],
  },
  {
    id: "pinouts-pico",
    title: "Pinout Raspberry Pi Pico (RP2040)",
    description: "Pini PIO, Dual ARM Cortex-M0+, ADC de mare precizie și funcții speciale.",
    category: "Pinouts & Hardware",
    url: "/pinouts",
    icon: Cpu,
    keywords: ["pinout", "pico", "raspberry", "rp2040", "pio", "arm"],
  },

  // --- CYBERSECURITY & HARDWARE HACKING ---
  {
    id: "cyber-deauth",
    title: "ESP32 & Atacul de Deautentificare Wi-Fi",
    description: "Explicație practică: cadrul 802.11 deauth, cum funcționează și cum te protejezi.",
    category: "Cybersecurity",
    url: "/cybersecurity/deauth",
    icon: ShieldAlert,
    keywords: ["wifi", "deauth", "deautentificare", "esp32", "802.11", "hacking"],
  },
  {
    id: "cyber-ddos",
    title: "Atacul DDoS – Cum Sunt Blocate Serverele",
    description: "Botnets, SYN Flood, UDP Flood, Amplificare DNS și metode de mitigare.",
    category: "Cybersecurity",
    url: "/cybersecurity/ddos",
    icon: ShieldAlert,
    keywords: ["ddos", "dos", "botnet", "flood", "atac", "securitate", "server"],
  },
  {
    id: "cyber-badusb",
    title: "Rubber Ducky & Atacurile BadUSB",
    description: "Cum un stick USB pretinde că este tastatură și execută comenzi în secunde.",
    category: "Cybersecurity",
    url: "/cybersecurity/badusb",
    icon: ShieldAlert,
    keywords: ["badusb", "rubber ducky", "hid", "usb", "payload", "tastatura"],
  },
  {
    id: "cyber-phishing",
    title: "Phishing: Identificarea Malformărilor Web",
    description: "Ghid de identificare URL-uri captive, certificate false și inginerie socială.",
    category: "Cybersecurity",
    url: "/cybersecurity/phishing",
    icon: ShieldAlert,
    keywords: ["phishing", "inginerie sociala", "teapa", "link", "securitate"],
  },

  // --- CALCULATOARE RADIO & ANCOM ---
  {
    id: "radio-antene-calc",
    title: "Calculator Antene RF DIY (Dipol, Yagi, J-Pole)",
    description: "Calculează lungimile exacte de tăiere pentru antene 2m VHF, 70cm UHF, CB etc.",
    category: "Calculator Radio",
    url: "/radio/calculator-antene",
    icon: Radio,
    keywords: ["calculator", "antena", "dipol", "yagi", "jpole", "slimjim", "rf", "vhf", "uhf"],
  },
  {
    id: "radio-ancom",
    title: "Ghid Pregătire Examen Radioamator ANCOM",
    description: "Grile pe capitole, radiotehnică, codul Q și simulare examen ANCOM.",
    category: "Radioamatorism",
    url: "/radio",
    icon: Radio,
    keywords: ["ancom", "examen", "radioamator", "grile", "cod q", "licenta"],
  },

  // --- GENERAL & CONT ---
  {
    id: "account-settings",
    title: "Setările Contului Tău Reznex",
    description: "Gestionează informațiile profilului, passkey-urile și resursele favorite.",
    category: "Contul Tău",
    url: "/account",
    icon: User,
    keywords: ["cont", "profil", "favorite", "passkey", "parola", "avatar"],
  },
  {
    id: "dictionar-tehnic",
    title: "Dicționar Tehnic de Electronică & IT",
    description: "Explicații simple ale tuturor termenilor tehnici din comunitate.",
    category: "Resurse",
    url: "/dictionar",
    icon: BookOpen,
    keywords: ["dictionar", "termeni", "definitii", "electronica", "it"],
  },
];

export default function CommandPalette() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [currentPageItems, setCurrentPageItems] = useState<SearchItem[]>([]);

  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedRef = useRef<HTMLDivElement>(null);
  const { showIsland } = useDynamicIsland();

  // Ascultăm combinația de taste Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const handleCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [open]);

  // Afișăm insula dinamică la deschiderea căutării
  useEffect(() => {
    if (open) {
      showIsland({
        title: t("command.activeTitle", "Căutare Rapidă Activă"),
        detail: t("command.activeDetail", "Tastează orice termen pe Reznex"),
        type: "search",
        duration: 2500,
      });
    }
  }, [open, showIsland]);

  // Blocăm scroll-ul pe fundalul paginii când modalul este deschis (Body Scroll Lock)
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [open]);

  // Focus automat pe input la deschidere
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [open]);

  // Extragerea elementelor din pagina curentă când modul e "page" (doar pe client în useEffect, pentru a preveni erorile de hidratare SSR)
  useEffect(() => {
    if (!open || scope !== "page") {
      setCurrentPageItems([]);
      return;
    }

    const items: SearchItem[] = [];
    const headings = document.querySelectorAll("h1, h2, h3, [data-search-item]");

    headings.forEach((el, index) => {
      const text = el.textContent?.trim();
      if (!text || text.length < 3) return;

      let elementId = el.id;
      if (!elementId) {
        elementId = `section-${index}`;
        el.id = elementId;
      }

      items.push({
        id: `page-el-${index}`,
        title: text,
        description: `Secțiune din pagina curentă (${pathname})`,
        category: "Pagina Curentă",
        url: `${pathname}#${elementId}`,
        elementId: elementId,
        icon: FileText,
        keywords: text.toLowerCase().split(/\s+/),
      });
    });

    setCurrentPageItems(items);
  }, [open, scope, pathname]);

  // Filtrarea rezultatelor în funcție de căutare și scope
  const filteredResults = useMemo(() => {
    const activeList = scope === "page" ? currentPageItems : GLOBAL_ITEMS;
    const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery) return activeList;

    return activeList.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(cleanQuery);
      const descMatch = item.description.toLowerCase().includes(cleanQuery);
      const catMatch = item.category.toLowerCase().includes(cleanQuery);
      const keywordMatch = item.keywords.some((k) => k.includes(cleanQuery));

      return titleMatch || descMatch || catMatch || keywordMatch;
    });
  }, [query, scope, currentPageItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, scope]);

  // Derulare automată în listă la navigarea din tastatură
  useEffect(() => {
    if (selectedRef.current) {
      selectedRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex]);

  const handleSelectResult = useCallback(
    (item: SearchItem) => {
      setOpen(false);

      if (scope === "page" && item.elementId) {
        const el = document.getElementById(item.elementId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
      }

      router.push(item.url);
    },
    [router, scope]
  );

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (filteredResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filteredResults[selectedIndex];
      if (selected) {
        handleSelectResult(selected);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[9999999] flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 select-none">
          {/* BACKDROP OVERLAY LIQUID GLASS (ACOPERĂ NATIV ȘI NAVBAR-UL) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-2xl transition-all"
          />

          {/* CONTAINER PRINCIPAL MODAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative w-full max-w-2xl bg-white/95 dark:bg-[#121215]/95 backdrop-blur-2xl rounded-3xl border border-white/90 dark:border-white/10 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.5)] dark:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[80vh] z-10"
          >
            {/* HEADER INTRARE & INPUT CĂUTARE */}
            <div className="p-4 sm:p-5 border-b border-zinc-100 dark:border-zinc-800/80 space-y-3 shrink-0">
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-5 w-5 text-zinc-400 dark:text-zinc-400 pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder={
                    scope === "all"
                      ? t("command.searchAllPlaceholder", "Caută pinout-uri, lecții, calculatoare RF...")
                        : t("command.searchPagePlaceholder", "Caută secțiuni în pagina curentă...")
                  }
                  className="w-full pl-12 pr-12 py-3.5 bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200/60 dark:border-zinc-800 rounded-2xl text-sm font-bold text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none focus:border-[#c8f044] focus:ring-2 focus:ring-[#c8f044]/40 transition-all"
                />
                {query ? (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-4 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="absolute right-4 hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-zinc-200/80 dark:bg-zinc-800 text-[10px] font-black text-zinc-500 dark:text-zinc-400">
                    <kbd>ESC</kbd>
                  </div>
                )}
              </div>

              {/* TOGGLE SCOPE (COMUTATOR: TOATĂ PLATFORMA VS PAGINA CURENTĂ) */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5 bg-zinc-100/80 dark:bg-zinc-900/80 p-1 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setScope("all")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                      scope === "all"
                        ? "bg-[#c8f044] text-black shadow-xs"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 dark:text-zinc-400 "
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{t("command.allPlatform", "🌐 Toată Platforma")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setScope("page")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                      scope === "page"
                        ? "bg-[#c8f044] text-black shadow-xs"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 dark:text-zinc-400 "
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{t("command.currentPage", "📄 Pagina Curentă")}</span>
                  </button>
                </div>

                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-400 hidden sm:inline-block">
                  {filteredResults.length} {t("command.results", "Rezultate")}
                </span>
              </div>
            </div>

            {/* LISTA REZULTATE CU SCROLL DIRECT IZOLAT */}
            <div className="overflow-y-auto p-3 space-y-1 flex-1 overscroll-contain touch-pan-y pointer-events-auto font-sans">
              {filteredResults.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <Sparkles className="h-8 w-8 text-zinc-300 dark:text-zinc-700 mx-auto" />
                  <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">{t("command.noResults", `Nu am găsit rezultate pentru „${query}”`).replace("{query}", query)}</p>
                  <p className="text-[11px] font-medium text-zinc-400 dark:text-zinc-400">
                    {t("command.tryAnother", "Încearcă un alt termen sau comută pe modul „Toată Platforma”.")}
                  </p>
                </div>
              ) : (
                filteredResults.map((item, index) => {
                  const isSelected = index === selectedIndex;
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      ref={isSelected ? selectedRef : null}
                      onClick={() => handleSelectResult(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all duration-150 ${
                        isSelected
                          ? "bg-zinc-950 dark:bg-[#1c1c22] text-white shadow-md translate-x-1 border border-transparent dark:border-white/10"
                          : "hover:bg-zinc-100 dark:hover:bg-zinc-800/60 text-zinc-900 dark:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`p-2.5 rounded-xl border shrink-0 ${
                            isSelected
                              ? "bg-zinc-800 border-zinc-700 text-[#c8f044]"
                              : "bg-zinc-100 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                isSelected
                                  ? "bg-[#c8f044] text-black"
                                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                              }`}
                            >
                              {item.category}
                            </span>
                          </div>
                          <p className="text-xs font-black truncate text-zinc-950 dark:text-zinc-100">{item.title}</p>
                          <p
                            className={`text-[11px] font-medium truncate ${
                              isSelected ? "text-zinc-400" : "text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-3">
                        {isSelected && (
                          <div className="hidden sm:flex items-center gap-1 text-[10px] font-black text-[#c8f044]">
                            <span>{t("command.open", "Deschide")}</span>
                            <CornerDownLeft className="h-3 w-3" />
                          </div>
                        )}
                        <ChevronRight
                          className={`h-4 w-4 ${
                            isSelected ? "text-white" : "text-zinc-300 dark:text-zinc-600"
                          }`}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* FOOTER NAVIGARE DIN TASTATURĂ */}
            <div className="p-3 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-900/60 flex items-center justify-between text-[11px] font-bold text-zinc-500 dark:text-zinc-400 shrink-0">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-[10px]">↑</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-[10px]">↓</kbd>
                  <span>{t("command.navigate", "Navighează")}</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-[10px]">↵</kbd>
                  <span>{t("command.select", "Selectează")}</span>
                </span>
              </div>

              <div className="flex items-center gap-1">
                <Command className="h-3 w-3 text-zinc-400 dark:text-zinc-400" />
                <span>{t("command.quickSearch", "Reznex Quick Search")}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
