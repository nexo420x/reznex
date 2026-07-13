"use client"

import { useState } from "react";
import {
  Menu, X, ArrowRight, ChevronRight,
  Cpu, Wifi, Zap, Layers, BookOpen, CircuitBoard, FolderOpen, Wrench,
} from "lucide-react";
import Image from "next/image";
import Navbar from "@/src/components/Navbar";
import DiscordModal from "@/src/components/DiscordModal";

const NAV_LINKS = ["Proiecte", "Bibliotecă", "Resurse", "Articole"];

// ─── Hero Cards (decorative UI composition) ───────────────────────────────────

function HeroComposition() {
  return (
    <div className="relative h-[460px] select-none pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 to-white rounded-[20px]" />

      <div
        className="absolute top-6 left-6 right-28 bg-white rounded-[18px] border border-black/[0.07] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-4"
        style={{ transform: "rotate(-1.5deg)" }}
      >
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 bg-gray-100 rounded-[14px] flex items-center justify-center flex-shrink-0">
            <CircuitBoard size={18} className="text-gray-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">Stație de lipit PID</p>
            <p className="text-xs text-gray-400 mt-0.5 mb-2.5">de ionut_maker</p>
            <div className="flex gap-1.5">
              {["ESP32", "PID", "Display"].map((t) => (
                <span key={t} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[11px] font-medium rounded-full">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-14 left-12 right-8 bg-white rounded-[18px] border border-black/[0.07] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-4"
        style={{ transform: "rotate(1.2deg)" }}
      >
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Categorii</p>
        <div className="grid grid-cols-4 gap-1.5">
          {["ESP32", "Arduino", "STM32", "PCB", "Senzori", "IoT", "Robotică", "Pi"].map((c) => (
            <div key={c} className="text-center py-1.5 bg-gray-50 rounded-[10px] text-[11px] text-gray-700 font-medium">{c}</div>
          ))}
        </div>
      </div>

      <div
        className="absolute top-32 right-3 bg-white rounded-[18px] border border-black/[0.07] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-3.5 w-40"
        style={{ transform: "rotate(2deg)" }}
      >
        <BookOpen size={14} className="text-gray-400 mb-2.5" />
        <p className="text-xs font-semibold text-gray-800 leading-snug">Cum alegi un microcontroller</p>
        <p className="text-[11px] text-gray-400 mt-2">Articol · 8 min</p>
      </div>

      <div
        className="absolute top-[52%] left-5 bg-white rounded-full border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.07)] px-3 py-1.5 flex items-center gap-2"
        style={{ transform: "rotate(-0.5deg)" }}
      >
        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
        <span className="text-xs font-medium text-gray-700">Proiect publicat</span>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-36 pb-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-black/[0.08] rounded-full text-xs text-gray-500 mb-8">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
              Platformă pentru makeri din România
            </div>

            <h1 className="text-[52px] sm:text-6xl font-semibold tracking-tight text-gray-950 leading-[1.08] mb-6">
              Comunitatea<br />
              <span style={{ color: "#9ca3af" }}>makerilor din</span><br />
              România.
            </h1>

            <p className="text-lg text-gray-500 leading-relaxed mb-4 max-w-[480px]">
              Un singur loc pentru proiecte, electronică, embedded, ESP32, Arduino, Raspberry Pi, PCB-uri, senzori, IoT și automatizări.
            </p>

            <p className="text-sm text-gray-400 leading-relaxed mb-10 max-w-[480px]">
              Descoperă proiecte, publică propriile creații, învață din experiența altora și contribuie la cea mai mare platformă de makeri din România.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-[14px] hover:bg-gray-800 transition-colors"
              >
                Explorează proiectele
                <ArrowRight size={15} />
              </a>
              <a
                href="/despre"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 text-sm font-medium rounded-[14px] border border-black/[0.1] hover:bg-gray-50 transition-colors"
              >
                Despre Reznex
              </a>
            </div>
          </div>

          <div className="hidden lg:block">
            <HeroComposition />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Ce este Reznex ───────────────────────────────────────────────────────────

type Feature = {
  Icon: React.ElementType;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    Icon: FolderOpen,
    title: "Descoperă proiecte reale",
    desc: "Proiecte publicate de makeri din România — cu cod sursă, scheme și documentație completă.",
  },
  {
    Icon: Zap,
    title: "Publică ce ai construit",
    desc: "Împărtășește proiectele tale cu o platformă dedicată: titlu, descriere, taguri și fișiere.",
  },
  {
    Icon: BookOpen,
    title: "Articole și tutoriale",
    desc: "Ghiduri tehnice, comparații și tutoriale scrise pentru cei care vor să înțeleagă, nu doar să copieze.",
  },
  {
    Icon: Layers,
    title: "Bibliotecă de categorii",
    desc: "ESP32, Arduino, STM32, PCB, Senzori, IoT, Robotică — totul organizat și ușor de găsit.",
  },
  {
    Icon: Cpu,
    title: "Resurse pentru embedded",
    desc: "Librării, tool-uri, pinout-uri și resurse recomandate pentru fiecare platformă hardware.",
  },
  {
    Icon: Wrench,
    title: "Construit pentru makeri",
    desc: "Nu un blog generic. O platformă gândită de la zero pentru cei care construiesc cu mâinile lor.",
  },
];

function FeaturesSection() {
  return (
    <section id="ce-este" className="py-20 px-4 sm:px-6" style={{ background: "#fafafa" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.12em] mb-3">Ce este Reznex?</p>
          <h2 className="text-3xl sm:text-[38px] font-semibold text-gray-950 tracking-tight leading-tight max-w-xl">
            Tot ce are nevoie un maker,<br className="hidden sm:block" /> într-un singur loc
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-[20px] border border-black/[0.08] p-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-10 h-10 bg-gray-50 rounded-[14px] flex items-center justify-center mb-5 text-gray-600">
                <f.Icon size={18} />
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Library / Categories ─────────────────────────────────────────────────────

type Category = {
  name: string;
  desc: string;
  Icon: React.ElementType;
};

const CATEGORIES: Category[] = [
  { name: "ESP32", desc: "WiFi & Bluetooth dual-core", Icon: Wifi },
  { name: "Arduino", desc: "Prototipare rapidă", Icon: Zap },
  { name: "STM32", desc: "ARM Cortex-M performant", Icon: Cpu },
  { name: "Senzori", desc: "Temperatură, umiditate, distanță", Icon: Layers },
  { name: "PCB Design", desc: "KiCad, EasyEDA, Altium", Icon: CircuitBoard },
  { name: "IoT", desc: "Conectivitate & automatizare", Icon: Wifi },
  { name: "Raspberry Pi", desc: "Linux single-board", Icon: Cpu },
  { name: "Robotică", desc: "Servo, stepper, CNC", Icon: BookOpen },
];

function LibrarySection() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.12em] mb-3">Bibliotecă</p>
          <h2 className="text-3xl sm:text-[38px] font-semibold text-gray-950 tracking-tight">
            Explorează după categorie
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => (
            <a
              key={c.name}
              href="#"
              className="bg-white rounded-[20px] border border-black/[0.08] p-5 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-10 h-10 bg-gray-50 rounded-[14px] flex items-center justify-center mb-4 text-gray-500 group-hover:bg-gray-900 group-hover:text-white transition-all duration-200">
                <c.Icon size={18} />
              </div>
              <p className="text-sm font-semibold text-gray-900 mb-1">{c.name}</p>
              <p className="text-xs text-gray-400 leading-snug">{c.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Articles ─────────────────────────────────────────────────────────────────

type Article = {
  id: string;
  tag: string;
  title: string;
  desc: string;
  time: string;
};

const ARTICLES: Article[] = [
  {
    id: "choose-microcontroller",
    tag: "Hardware & IoT",
    title: "Cum alegi microcontrolerul potrivit pentru proiectul tău în 2026",
    desc: "Un ghid decizional complet de la arhitecturi pe 8 biți până la nuclee ARM moderne. Cum echilibrezi consumul de energie, pinii disponibili și perifericele hardware.",
    time: "9 min",
  },
  {
    id: "breadboard-to-pcb",
    tag: "Electronică",
    title: "De la Breadboard la PCB: Reguli de aur în designul circuitelor",
    desc: "Ghid practic exhaustiv despre transformarea unui prototip instabil de pe breadboard într-un PCB profesional. Evită traseele subțiri, zgomotul electromagnetic și erorile de fabrică.",
    time: "12 min",
  },
  {
    id: "esp32-vs-raspberrypi",
    tag: "Embedded",
    title: "ESP32 vs Raspberry Pi: Ce alegi pentru ecosistemul tău?",
    desc: "Analiză profundă între calculatoarele pe un singur cip (SBC) și microcontrolerele embedded în contextul tehnologiilor actuale.",
    time: "10 min",
  },
];

function ArticlesSection() {
  return (
    <section className="py-20 px-4 sm:px-6" style={{ background: "#fafafa" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.12em] mb-3">Articole</p>
            <h2 className="text-3xl sm:text-[38px] font-semibold text-gray-950 tracking-tight">
              Ultimele articole
            </h2>
          </div>
          <a href="/articole" className="hidden sm:flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-900 transition-colors">
            Toate articolele
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.map((a) => (
            <a
              key={a.title}
              href="/articole"
              className="bg-white rounded-[20px] border border-black/[0.08] p-6 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer block"
            >
              <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-600 text-[11px] font-medium rounded-full mb-4">
                {a.tag}
              </span>
              <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-3 group-hover:text-gray-700 transition-colors">
                {a.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">{a.desc}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{a.time} lectură</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Discord Community Section (MODIFICATĂ COMPLET: LIGHT GLASS & STREET-TECH) ───

function DiscordSection() {
  return (
    <section className="py-12 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Light Liquid Glass Container */}
        <div className="relative w-full overflow-hidden rounded-[28px] border border-black/[0.06] bg-gradient-to-br from-white/90 to-gray-50/50 px-8 py-14 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md">
          
          {/* Accent fluid super discret de lumină */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-gray-100 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10 max-w-5xl mx-auto">
            
            <div className="space-y-4 max-w-xl">
              {/* Text Stil Street-Tech / Radical Typography în loc de Logo */}
              <div className="tracking-tighter font-black text-3xl sm:text-4xl text-gray-900 uppercase select-none italic leading-none">
                <span className="bg-gray-900 text-white px-2 py-0.5 rounded-md not-italic mr-1.5 shadow-sm">DIS</span>
                <span>CORD_</span>
                <span className="text-gray-400 underline decoration-wavy decoration-1 underline-offset-4">REZNEX</span>
              </div>
              
              <p className="text-sm text-gray-500 leading-relaxed pt-1">
                Comunitatea makerilor din România se strânge la o cafea virtuală. Întreabă, împărtășește scheme hardware sau scrie cod alături de noi.
              </p>
            </div>
            
            <div className="w-full md:w-auto flex-shrink-0">
              <a
                href="https://discord.gg/Uq762at3Sb"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full md:w-auto items-center justify-center gap-2 rounded-[14px] bg-gray-900 text-white px-6 py-3.5 text-sm font-semibold shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-200 hover:bg-gray-800 hover:scale-[1.01]"
              >
                Intră pe server
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gray-50 border border-black/[0.05] rounded-[20px] px-8 py-16 text-center">
          <h2 className="text-3xl font-semibold text-gray-950 tracking-tight leading-tight mb-4">
            Ai construit ceva interesant?
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Publică primul tău proiect pe Reznex și contribuie la platforma makerilor din România.
          </p>
          <a
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-[12px] hover:bg-gray-800 transition-colors"
          >
            Publică un proiect
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const footerLinks = [
    { label: "Despre", href: "/despre" },
    { label: "Proiecte", href: "/projects" },
    { label: "Resurse", href: "/resurse" },
    { label: "Contact", href: "/contact" },
    { label: "Confidențialitate", href: "/privacy" },
    { label: "Termeni", href: "/terms" }
  ];

  return (
    <footer className="border-t border-black/[0.06] py-12 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="relative w-44 h-11">
            <Image
              src="/logo.png"
              alt="Reznex"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-gray-400 hover:text-gray-700 transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-black/[0.05]">
          <p className="text-xs text-gray-400">© 2026 Reznex. Construit pentru makerii din România.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FeaturesSection />
        <LibrarySection />
        <ArticlesSection />
        <DiscordSection />
        <CTASection />
      </main>
      <Footer />
      <DiscordModal />
    </div>
  );
}