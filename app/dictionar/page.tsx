"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { DICTIONARY_EN, DICTIONARY_CATEGORY_EN } from "@/data/dictionary.en";
import {
  BookOpen,
  Search,
  Sparkles,
  ShieldCheck,
  Code,
  Terminal,
  Tag,
  AlertTriangle,
  Scale,
  FileText,
  ChevronRight,
  Layers,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații & Floating Badges ──────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const staggerCascade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.02 },
  },
};

const cardPopAnim: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 140, damping: 16 },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 20 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 220, damping: 16, delay: customDelay },
  }),
};

// ─── Background Logo Reznex ──────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, -360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 150, repeat: Infinity, ease: "linear" },
          scale: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-[#facc15]/8 blur-[170px] rounded-full" />
    </div>
  );
}

// ─── Badge Sticlă Plutitoare ──────────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "dark",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 5,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "glass" | "dark";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_30px_rgba(250,204,21,0.35)] border border-[#fde047]",
    glass: "bg-white/90 backdrop-blur-xl text-zinc-950 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white",
    dark: "bg-zinc-950 text-white font-extrabold shadow-[0_12px_35px_rgba(0,0,0,0.4)] border border-zinc-800",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none ${className}`}
    >
      <motion.div
        animate={{
          y: [-5, 5, -5],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg - 1, rotateDeg],
        }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.08, rotate: 0 }}
        className={`px-3.5 py-2 rounded-full text-xs flex items-center gap-2 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Structura Exaustivă a Termenilor ──────────────────────────────────────

export interface TermItem {
  id: string;
  term: string;
  category: "fundamente" | "atacuri" | "defensiva" | "hardware";
  categoryLabel: string;
  simpleDefinition: string;
  technicalDetails: string;
  example: string;
}

export const DICTIONARY_DATA: TermItem[] = [
  {
    id: "1",
    term: "Air-Gap",
    category: "defensiva",
    categoryLabel: "Securitate Defensivă",
    simpleDefinition: "Izolarea fizică totală a unui calculator sau rețea de la internet și alte echipamente.",
    technicalDetails: "Măsură de securitate ce elimină orice interfață de rețea (Wi-Fi, Ethernet, Bluetooth) pentru a garanta că datele nu pot fi extrase de la distanță.",
    example: "Sistemele de control ale centralelor nucleare sunt 'air-gapped' pentru a preveni atacurile din internet.",
  },
  {
    id: "2",
    term: "Adresă IP (IP Address)",
    category: "fundamente",
    categoryLabel: "Fundamente Rețele",
    simpleDefinition: "Adresa poștală unică pe care o primește fiecare dispozitiv conectat la internet.",
    technicalDetails: "Identificator numeric unic (IPv4: 32 biți, IPv6: 128 biți) utilizat pentru rutarea pachetelor de date în rețele bazate pe protocolul IP.",
    example: "Când deschizi un site, routerul tău trimite pachetele de date către IP-ul serverului respectiv.",
  },
  {
    id: "3",
    term: "Adresă MAC (MAC Address)",
    category: "fundamente",
    categoryLabel: "Fundamente Rețele",
    simpleDefinition: "Codul unic din fabrică întipărit pe placa de rețea a telefonului sau laptopului tău.",
    technicalDetails: "Adresă fizică de 48 biți (Layer 2 OSI) utilizată pentru identificarea unică a echipamentelor în rețeaua locală (LAN).",
    example: "Routerul folosește adresa MAC pentru a recunoaște laptopul tău când te conectezi la Wi-Fi.",
  },
  {
    id: "4",
    term: "BadUSB",
    category: "hardware",
    categoryLabel: "Hardware & IoT",
    simpleDefinition: "Un stick USB modificat care păcălește calculatorul pretinzând că este o tastatură rapidă.",
    technicalDetails: "Dispozitiv care reprogramează cipul controller-ului USB pentru a emula o interfață HID (Human Interface Device) și a injecta comenzi automate.",
    example: "Bagi un stick găsit pe jos, iar în 2 secunde acesta deschide linia de comandă și rulează un script.",
  },
  {
    id: "5",
    term: "Botnet",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "O armată de calculatoare și camere inteligente infectate, controlate de la distanță de un hacker.",
    technicalDetails: "Rețea de dispozitive 'zombie' compromise de malware, ordonate de un server Command & Control (C2) pentru a executa atacuri masive.",
    example: "Un botnet format din 100.000 de routere infectate este trimis să blocheze site-ul unei bănci.",
  },
  {
    id: "6",
    term: "Brute Force Attack",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Metoda de a sparge o parolă prin încercarea automată a tuturor combinațiilor posibile.",
    technicalDetails: "Atac exhaustiv pe un spațiu de căutare stabilit. Eficiența depinde de puterea de calcul (GPU) și de complexitatea parolei.",
    example: "Un program încearcă rapid toate codurile de la '0000' la '9999' până când nimerește PIN-ul corect.",
  },
  {
    id: "7",
    term: "Deautentificare (Deauth Attack)",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "O metodă prin care deconectezi forțat orice telefon de la rețeaua Wi-Fi fără să-i știi parola.",
    technicalDetails: "Injectarea de cadre de management 802.11 necriptate (Deauthentication Frames) falsificând adresa MAC a routerului.",
    example: "Dispozitivul trimite semnale în aer făcând telefonul să creadă că routerul i-a închis conexiunea.",
  },
  {
    id: "8",
    term: "DDoS (Distributed Denial of Service)",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Supraîncărcarea unui site cu un volum uriaș de vizitatori falși până când acesta se blochează.",
    technicalDetails: "Atac distribuit ce folosește mii de surse (botnets) pentru a epuiza lățimea de bandă sau resursele CPU/RAM ale serverului țintă.",
    example: "Procesul e similar cu 10.000 de oameni care intră simultan într-un magazin mic doar ca să pună întrebări.",
  },
  {
    id: "9",
    term: "DNS (Domain Name System)",
    category: "fundamente",
    categoryLabel: "Fundamente Rețele",
    simpleDefinition: "Carte de telefon a internetului, care traduce numele site-urilor în numere IP.",
    technicalDetails: "Protocol de rețea distribuit ce rezolvă numele de domeniu (ex: google.com) în adrese IP (ex: 142.250.180.206).",
    example: "Când scrii 'facebook.com', browserul întreabă serverul DNS ce IP are acel site pentru a te conecta.",
  },
  {
    id: "10",
    term: "EDR (Endpoint Detection and Response)",
    category: "defensiva",
    categoryLabel: "Securitate Defensivă",
    simpleDefinition: "Un antivirus avansat pentru companii care monitorizează în timp real ce se întâmplă pe laptopuri.",
    technicalDetails: "Soluție de securitate ce colectează continuu date comportamentale de pe calculatoare pentru a detecta amenințări complexe și a răspunde automat.",
    example: "EDR-ul observă că Word încearcă să lanseze un script ascuns și blochează procesul în câteva milisecunde.",
  },
  {
    id: "11",
    term: "ESP32 / ESP8266",
    category: "hardware",
    categoryLabel: "Hardware & IoT",
    simpleDefinition: "Cipuri ieftine cu Wi-Fi și Bluetooth folosite în proiecte de mecatronică și audit de securitate.",
    technicalDetails: "Microcontrollere Wi-Fi create de Espressif Systems, capabile să opereze în modul Promiscuous și să injecteze cadre 802.11.",
    example: "Un plăcuță ESP32 configurată ca placă de testare pentru analiza rețelelor fără fir personale.",
  },
  {
    id: "12",
    term: "Exploit",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Un program sau truc care folosește o gaură de securitate pentru a prelua controlul.",
    technicalDetails: "Secvență de cod sau comenzi ce profită de o vulnerabilitate (bug) din software pentru a provoca o comportare neintenționată (ex: Buffer Overflow).",
    example: "Atacatorii folosesc un exploit pentru a trece de ecranul de autentificare al unei aplicații vulnerabile.",
  },
  {
    id: "13",
    term: "Firewall",
    category: "defensiva",
    categoryLabel: "Securitate Defensivă",
    simpleDefinition: "Zidul de protecție sau paznicul care inspectează toate datele ce încearcă să intre în rețea.",
    technicalDetails: "Sistem hardware sau software ce filtrează pachetele de date pe baza unor reguli de securitate (IP sursă, porturi, stări de conexiune).",
    example: "Firewall-ul blochează încercările neautorizate din internet de conectare la portul de administrare al PC-ului.",
  },
  {
    id: "14",
    term: "Flipper Zero",
    category: "hardware",
    categoryLabel: "Hardware & IoT",
    simpleDefinition: "Un mic gadget multifuncțional folosit pentru testarea rețelelor radio, RFID și sub-GHz.",
    technicalDetails: "Dispozitiv portabil de audit harware echipat cu transmițătoare Sub-GHz, cititoare RFID, NFC, emițător IR și pinout GPIO.",
    example: "Ridicarea unei bariere de test prin citirea și clonarea semnalului radio al telecomenzii.",
  },
  {
    id: "15",
    term: "Handshake (4-Way Handshake)",
    category: "fundamente",
    categoryLabel: "Fundamente Rețele",
    simpleDefinition: "Procesul de 'strângere de mână' în care dispozitivul și routerul se înțeleg asupra parolei WPA.",
    technicalDetails: "Schimb de 4 pachete criptografice între client și Access Point pentru a deriva cheile de criptare fără a transmite parola în clar.",
    example: "Hackerii capturează pachetele 'Handshake' transmise prin aer pentru a le decoda mai târziu pe calculatoare puternice.",
  },
  {
    id: "16",
    term: "HTTP / HTTPS",
    category: "fundamente",
    categoryLabel: "Fundamente Rețele",
    simpleDefinition: "Protocolul prin care navighezi pe internet. HTTPS include 'lacătul' de securitate.",
    technicalDetails: "HTTP transmite datele în text clar, în timp ce HTTPS folosește criptare TLS/SSL pentru a securiza comunicarea client-server.",
    example: "Pe un site HTTPS, datele cardului tău introduse la cumpărături sunt criptate complet înainte de a părăsi laptopul.",
  },
  {
    id: "17",
    term: "Keylogger",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Un program invizibil care înregistrează fiecare tastă pe care o apeși.",
    technicalDetails: "Program răuvoitor sau dispozitiv hardware intermediar ce înregistrează toate apăsările de taste (keystrokes) și le trimite atacatorului.",
    example: "Un keylogger salvând parolele și datele de autentificare pe măsură ce le tastezi în browser.",
  },
  {
    id: "18",
    term: "Man-in-the-Middle (MITM)",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Atacul în care cineva se plasează secret între tine și site-ul pe care îl vizitezi.",
    technicalDetails: "Interceptarea și eventual modificarea traficului de rețea dintre două părți fără ca acestea să știe, des realizată prin ARP Spoofing.",
    example: "Pe un Wi-Fi public necriptat, cineva îți poate citi mesajele în timp ce acestea trec prin dispozitivul său.",
  },
  {
    id: "19",
    term: "MFA / 2FA (Multi-Factor Authentication)",
    category: "defensiva",
    categoryLabel: "Securitate Defensivă",
    simpleDefinition: "Autentificarea în doi pași: pe lângă parolă mai ai nevoie de un cod primit pe telefon.",
    technicalDetails: "Metodă de verificare ce necesită cel puțin doi factori diferiți: ceva ce știi (parolă), ceva ce ai (telefon) sau ceva ce ești (amprentă).",
    example: "Introduci parola pe un site și primești imediat o notificare pe aplicația Authenticator pentru a confirma conectarea.",
  },
  {
    id: "20",
    term: "Payload",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Codul rău intenționat care execută acțiunea propriu-zisă după ce s-a pătruns în sistem.",
    technicalDetails: "Partea din atac sau exploit destinată acțiunii finale (ex: deschiderea unui reverse shell, instalarea unui troian, criptarea datelor).",
    example: "Un fișier PDF capcană ce conține un 'payload' care rulează la deschiderea documentului.",
  },
  {
    id: "21",
    term: "Phishing",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Păcălirea oamenilor prin e-mailuri sau mesaje false pentru a le fura parolele.",
    technicalDetails: "Atac de inginerie socială ce imită identitatea unor entități de încredere (bănci, servicii) pentru a obține date confidențiale.",
    example: "Un e-mail care pretinde că este de la bancă și te trimite pe un site fals identic cu cel real.",
  },
  {
    id: "22",
    term: "Port Scanning (ex: Nmap)",
    category: "fundamente",
    categoryLabel: "Fundamente Rețele",
    simpleDefinition: "Verificarea tuturor 'ușilor' (porturilor) unui calculator pentru a vedea care sunt deschise.",
    technicalDetails: "Trimiterea de pachete de test pe porturile TCP/UDP ale unui IP pentru a identifica serviciile active și versiunile de sistem de operare.",
    example: "O scanare arată că un server are deschise porturile 80 (Web) și 22 (SSH) neactualizate.",
  },
  {
    id: "23",
    term: "Ransomware",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Un virus care îți blochează și criptează toate fișierele și îți cere bani ca să le poți deschide.",
    technicalDetails: "Malware ce folosește criptare puternică asimetrică (AES+RSA) pe datele victimei, ștergând cópiile de rezervă și cerând o răscumpărare în criptomonede.",
    example: "Toate documentele din calculator capătă extensia '.locked', iar pe ecran apare un mesaj cu instrucțiuni de plată.",
  },
  {
    id: "24",
    term: "Reverse Shell",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "O conexiune prin care calculatorul victimei inițiază singur apelul către hacker.",
    technicalDetails: "Tehnică în care mașina țintă se conectează înapoi către un port ascultat pe serverul atacatorului, ocolind restricțiile de Firewall inbound.",
    example: "Executarea unui fișier infectat deschide o linie de comandă pe laptopul atacatorului.",
  },
  {
    id: "25",
    term: "Rubber Ducky",
    category: "hardware",
    categoryLabel: "Hardware & IoT",
    simpleDefinition: "Stick-ul USB celebru dezvoltat de Hak5 care injectează text extrem de rapid.",
    technicalDetails: "Dispozitiv hardware dedicat pentru atacuri HID de tip keystroke injection ce folosește limbajul 'Ducky Script'.",
    example: "Bătutul automat a 50 de linii de comandă în mai puțin de o secundă pe calculatorul deblocate.",
  },
  {
    id: "26",
    term: "SOC (Security Operations Center)",
    category: "defensiva",
    categoryLabel: "Securitate Defensivă",
    simpleDefinition: "Echipa de specialiști și camera de comandă care monitorizează rețeaua 24/7.",
    technicalDetails: "Structură operațională responsabilă de analiza alertelor de securitate, investigarea incidentelor și izolarea amenințărilor în timp real.",
    example: "Analistul SOC observă un trafic ciudat la 2 noaptea și izolează automat serverul afectat.",
  },
  {
    id: "27",
    term: "SQL Injection (SQLi)",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Introducerea de comenzi de bază de date în căsuțele de login pentru a fura date.",
    technicalDetails: "Vulnerabilitate web ce apare când datele introduse de utilizator sunt concatenate direct în interogări SQL fără sanitizare.",
    example: "Scrierea secvenței `' OR '1'='1` în câmpul de parolă pentru a te autentifica fără să știi parola.",
  },
  {
    id: "28",
    term: "VPN (Virtual Private Network)",
    category: "defensiva",
    categoryLabel: "Securitate Defensivă",
    simpleDefinition: "Un tunel privat și criptat care îți ascunde locația reală și îți protejează datele.",
    technicalDetails: "Protocol de comunicare (ex: WireGuard, OpenVPN) ce încapsulează și criptează datele dintre client și un server proxy dedicat.",
    example: "Când folosești un VPN la cafenea, nimeni conectat la aceleași rețea nu îți poate vedea traficul.",
  },
  {
    id: "29",
    term: "Zero-Day (0-Day)",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "O gaură de securitate recent descoperită pe care producătorul nu a avut timp să o repare.",
    technicalDetails: "Vulnerabilitate software pentru care nu există încă un patch oficial de la furnizor (producătorul are '0 zile' la dispoziție).",
    example: "O eroare critică descoperită în Windows utilizată în atacuri înainte ca Microsoft să creeze o actualizare.",
  },
  {
    id: "30",
    term: "XSS (Cross-Site Scripting)",
    category: "atacuri",
    categoryLabel: "Concepte Offensiv",
    simpleDefinition: "Infectarea unui site web cu cod JavaScript fals care fură sesiunile celor ce-l vizitează.",
    technicalDetails: "Injectarea de scripturi malicious în pagini web de încredere, vizând direct browserul utilizatorilor finali.",
    example: "Lăsarea unui comentariu pe un blog ce conține un script care fura cookie-urile tuturor celor ce citesc articolul.",
  },
];

const ALPHABET = ["all", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

// ─── Componenta Main ──────────────────────────────────────────────────────

export default function DictionaryPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const terms = locale === "en"
    ? DICTIONARY_DATA.map((item) => ({
        ...item,
        ...DICTIONARY_EN[item.id],
        categoryLabel: DICTIONARY_CATEGORY_EN[item.category] || item.categoryLabel,
      }))
    : DICTIONARY_DATA;
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeLetter, setActiveLetter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredTerms = terms.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    
    const matchesLetter =
      activeLetter === "all" ||
      item.term.toUpperCase().startsWith(activeLetter);

    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.simpleDefinition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.technicalDetails.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesLetter && matchesSearch;
  });

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        
        {/* HERO SECTION */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="text-center flex flex-col items-center relative mb-8"
        >
          {/* Floating Badges */}
          <ScatteredGlassBadge
            variant="yellow"
            className="-top-4 -left-2 sm:left-12 hidden sm:flex"
            rotateDeg={-4}
            delay={0.1}
          >
            <BookOpen size={14} /> {tr("Fără Jargon Complicat", "No confusing jargon")}
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-top-4 -right-2 sm:right-12 hidden sm:flex"
            rotateDeg={4}
            delay={0.2}
          >
            <Terminal size={14} className="text-[#facc15]" /> {tr("Dicționar Cyber RO", "Cybersecurity glossary")}
          </ScatteredGlassBadge>

          {/* Tag Central Header */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-widest mb-6 shadow-xs">
            <Sparkles size={13} className="text-[#facc15]" />
            <span>Reznex Cybersecurity Glossary</span>
          </div>

          {/* Headline Titlu Scurt & Impactant */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 leading-[1.05] mb-4 max-w-3xl">
            {t("dictionary.title", "Dicționar Cyber.")} <br />
            {tr("Termeni Descifrați", "Cyber terms explained")} {" "}
            <span className="bg-zinc-950 text-white px-4 py-0.5 rounded-2xl inline-block -rotate-1 border border-zinc-800 shadow-md">
              {tr("Cap-Coadă.", "From A to Z.")}
            </span>
          </h1>

          <p className="text-sm sm:text-base font-extrabold text-zinc-500 max-w-md leading-relaxed mb-8">
            {tr("Găsește rapid definiția pe înțelesul tău, urmată de detaliile tehnice exacte pe care le caută profesioniștii.", "Find a clear definition, followed by the technical details professionals look for.")}
          </p>

          {/* Search Bar Clean */}
          <div className="w-full max-w-md relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder={t("dictionary.search", "Caută un termen (ex: Payload, VPN, ESP32, Firewall)...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/90 backdrop-blur-md border border-zinc-200 text-xs sm:text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 shadow-xs transition-all"
            />
          </div>

          {/* SELECTION BARA ALFABETICĂ */}
          <div className="w-full max-w-3xl overflow-x-auto pb-2 scrollbar-none flex items-center justify-start sm:justify-center gap-1 text-xs font-black">
            {ALPHABET.map((char) => {
              const isActive = activeLetter === char;
              return (
                <button
                  key={char}
                  onClick={() => setActiveLetter(char)}
                  className={`px-2.5 py-1 rounded-xl transition-all ${
                    isActive
                      ? "bg-zinc-950 text-[#facc15] shadow-xs"
                      : "text-zinc-400 hover:text-zinc-950 hover:bg-zinc-200/50"
                  }`}
                >
                  {char === "all" ? tr("Toate", "All") : char}
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* DISCLAIMER LEGAL PROEMINENT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-10 rounded-3xl bg-amber-500/10 border border-amber-500/30 p-5 sm:p-6 backdrop-blur-md relative overflow-hidden text-amber-950"
        >
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="p-3 bg-amber-500/20 text-amber-700 rounded-2xl shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-2 text-left">
              <h4 className="text-sm font-black uppercase tracking-wider text-amber-900 flex items-center gap-2">
                <span>{tr("Informații cu Caracter Informativ & Didactic", "For informational and educational use")}</span>
              </h4>
              <p className="text-xs font-medium text-amber-900/90 leading-relaxed">
                {tr("Termenii tehnici și conceptele expuse în acest dictionar servesc strict la sprijinirea educației în securitate cibernetică defensivă. ", "The technical terms and concepts in this glossary support defensive cybersecurity education. ")}<strong>Reznex</strong>{tr(" oferă aceste explicații pentru a ajuta utilizatorii să înțeleagă arhitectura rețelelor și modul de funcționare al atacurilor, în vederea prevenirii lor.", " explains these concepts to help readers understand network architecture and how attacks work so they can prevent them.")}
              </p>
              <p className="text-xs font-bold text-amber-950 pt-1 flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                <span>{tr("Navigând prin dictionar, ești de acord cu ", "By browsing this glossary, you agree to the ")}</span>
                <Link 
                  href="/terms" 
                  className="underline font-black text-amber-950 hover:text-black transition-colors"
                >
                  {tr("Termenii și Condițiile Reznex", "Reznex Terms and Conditions")}
                </Link>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONTROALE TABS CATEGORII */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "all", label: "All terms", roLabel: "Toți termenii", icon: Layers },
            { id: "fundamente", label: "Networking fundamentals", roLabel: "Fundamente rețele", icon: Code },
            { id: "atacuri", label: "Threats & attacks", roLabel: "Concepte ofensive", icon: Terminal },
            { id: "defensiva", label: "Defensive security", roLabel: "Securitate defensivă", icon: ShieldCheck },
            { id: "hardware", label: "Hardware & IoT", icon: Tag },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-zinc-950 text-white shadow-md scale-105"
                    : "bg-white/80 border border-zinc-200/80 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#facc15]" : "text-zinc-500"}`} />
                <span>{locale === "en" ? tab.label : tab.roLabel || tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* GRID CARTONAȘE TERMENI */}
        <motion.div
          variants={staggerCascade}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTerms.map((item) => (
            <motion.div key={item.id} variants={cardPopAnim}>
              <div className="group rounded-3xl bg-white/90 backdrop-blur-xl border border-zinc-200/80 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-xl hover:border-zinc-400 transition-all duration-300 relative overflow-hidden h-full">
                <div className="space-y-4">
                  
                  {/* BADGES TOP */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
                      {item.categoryLabel}
                    </span>

                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">
                      {tr("Termen Cyber", "Cybersecurity term")}
                    </span>
                  </div>

                  {/* TERMEN */}
                  <h3 className="text-xl font-black text-zinc-950 group-hover:text-black transition-colors leading-snug flex items-center justify-between">
                    <span>{item.term}</span>
                    <span className="text-xs text-zinc-300 font-bold group-hover:text-zinc-950 transition-colors">
                      #{item.term.charAt(0).toUpperCase()}
                    </span>
                  </h3>

                  {/* DEFINIȚIA PE ROMÂNEȘTE */}
                  <p className="text-xs text-zinc-600 font-bold leading-relaxed border-l-2 border-[#facc15] pl-3 py-0.5">
                    "{item.simpleDefinition}"
                  </p>

                  {/* CASUȚĂ DETALII TEHNICE */}
                  <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2 border border-zinc-800 shadow-xs relative overflow-hidden">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-[#facc15] tracking-wider">
                      <Terminal className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span>{tr("Explicație Tehnică:", "Technical explanation:")}</span>
                    </div>
                    
                    <p className="text-xs font-medium text-zinc-300 leading-relaxed">
                      {item.technicalDetails}
                    </p>
                  </div>

                </div>

                {/* EXEMPLU PRACTIC */}
                <div className="pt-4 mt-6 border-t border-zinc-100 space-y-1">
                  <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                    {tr("Exemplu de utilizare:", "Example in context:")}
                  </span>
                  <p className="text-xs font-semibold text-zinc-700 italic">
                    {item.example}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* FEEDBACK NICIUN REZULTAT */}
        {filteredTerms.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="text-sm font-bold text-zinc-500">{tr("Nu am găsit niciun termen conform căutării.", "No terms match your search.")}</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setActiveLetter("all");
                setSearchQuery("");
              }}
              className="text-xs font-black text-zinc-950 underline cursor-pointer"
            >
              {tr("Resetează filtrele", "Reset filters")}
            </button>
          </div>
        )}

        {/* SECTIUNE INFORMARE JURIDICĂ (LEGISLAȚIE RO) */}
        <section className="mt-20 border-t border-zinc-200/80 pt-12">
          <div className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#facc15] text-black">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight">{tr("Cadrul Legal din România (Codul Penal)", "Romanian legal framework (Criminal Code)")}</h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
              {tr("Înțelegerea jargonului de securitate cibernetică este menită să ajute la protecția infrastructurilor informatice. Practicarea hacking-ului neautorizat este sancționată de ", "Understanding cybersecurity terminology can help protect information systems. Unauthorized hacking is punishable under ")}<strong>{tr("Legea nr. 161/2003", "Law No. 161/2003")}</strong>{tr(" și de ", " and the ")}<strong>{tr("Codul Penal Român", "Romanian Criminal Code")}</strong>:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{tr("Art. 360 Cod Penal – Accesul ilegal", "Criminal Code, Art. 360 – Illegal access")}</span>
                <p className="text-zinc-400">{tr("Accesul neautorizat la un sistem informatic se pedepsește cu închisoare de la 3 luni la 3 ani sau cu amendă.", "Unauthorized access to an information system is punishable by imprisonment for three months to three years or a fine.")}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{tr("Art. 361 Cod Penal – Interceptarea ilegală", "Criminal Code, Art. 361 – Illegal interception")}</span>
                <p className="text-zinc-400">{tr("Interceptarea fără drept a transmisiilor de date nepublice este infracțiune și se pedepsește cu închisoare de la 1 la 5 ani.", "The unauthorized interception of non-public data transmissions is a criminal offense punishable by one to five years in prison.")}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{tr("Art. 362 Cod Penal – Alterarea datelor", "Criminal Code, Art. 362 – Data tampering")}</span>
                <p className="text-zinc-400">{tr("Modificarea sau ștergerea neautorizată a datelor se pedepsește cu închisoare de la 1 la 5 ani.", "Unauthorized modification or deletion of data is punishable by one to five years in prison.")}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-1">
                <span className="text-[#facc15] font-extrabold block">{tr("Art. 363 Cod Penal – Perturbarea sistemelor", "Criminal Code, Art. 363 – Disruption of systems")}</span>
                <p className="text-zinc-400">{tr("Perturbarea gravă a funcționării sistemelor informatice se pedepsește cu închisoare de la 2 la 7 ani.", "Serious disruption of the operation of information systems is punishable by two to seven years in prison.")}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 font-semibold text-center flex flex-col sm:flex-row items-center justify-center gap-2">
              <span>{tr("Reznex promovează exclusiv securitatea defensivă. Prin accesarea platformei, accepți integral", "Reznex promotes defensive security only. By using the platform, you agree to the full")}</span>
              <Link href="/terms" className="text-[#facc15] hover:underline font-bold inline-flex items-center gap-1">
                {tr("Termenii și Condițiile Reznex", "Reznex Terms and Conditions")} <ChevronRight size={12} />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
