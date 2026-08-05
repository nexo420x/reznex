"use client";

import { ArrowRight, CircuitBoard, FolderOpen, BookOpen, Layers, Wrench, Users, Radio, Antenna, ShieldCheck, Calculator, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

/* ────────────────────────────────────────────────────────────────────────
   Palette — light, metallic, no purple/cream/green defaults
   bg       #F5F6F8   ink #15161A   inkSoft #676B73
   steel-100 #ECEDF1  steel-300 #D7D9DE  steel-500 #9BA0A8  steel-700 #565A62
   accent   #3E5C76  (muted titanium blue, used sparingly)
   ─────────────────────────────────────────────────────────────────────── */

// ─── glass / metal primitives ──────────────────────────────────────────────

function CornerBracket({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none">
      <path d="M1.5 8.5V1.5H8.5" stroke="#9BA0A8" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function GlassPanel({
  children,
  className = "",
  brackets = false,
}: {
  children: React.ReactNode;
  className?: string;
  brackets?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[20px] ${className}`}
      style={{
        background:
          "linear-gradient(160deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.32) 100%)",
        backdropFilter: "blur(16px) saturate(140%)",
        WebkitBackdropFilter: "blur(16px) saturate(140%)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.9), 0 24px 48px -28px rgba(21,22,26,0.28), 0 0 0 1px rgba(21,22,26,0.045)",
      }}
    >
      {brackets && (
        <>
          <CornerBracket className="absolute top-3 left-3 w-4 h-4" />
          <CornerBracket className="absolute top-3 right-3 w-4 h-4 rotate-90" />
          <CornerBracket className="absolute bottom-3 right-3 w-4 h-4 rotate-180" />
          <CornerBracket className="absolute bottom-3 left-3 w-4 h-4 -rotate-90" />
        </>
      )}
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#565A62] mb-4 uppercase tracking-[0.14em]"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3E5C76" }} />
      {children}
    </p>
  );
}

/** Icon housed like a component on a PCB — pins on top/bottom instead of a plain rounded box */
function ChipBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-11 h-11 mb-5">
      <div className="absolute -top-1.5 left-2 w-[3px] h-2 bg-[#C7CBD1] rounded-[1px]" />
      <div className="absolute -top-1.5 left-6 w-[3px] h-2 bg-[#C7CBD1] rounded-[1px]" />
      <div className="absolute -bottom-1.5 left-2 w-[3px] h-2 bg-[#C7CBD1] rounded-[1px]" />
      <div className="absolute -bottom-1.5 left-6 w-[3px] h-2 bg-[#C7CBD1] rounded-[1px]" />
      <div className="w-11 h-11 rounded-[9px] bg-white border border-[#DDE0E4] flex items-center justify-center text-[#3E5C76] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_1px_3px_rgba(21,22,26,0.06)]">
        {children}
      </div>
    </div>
  );
}

// ─── Hero showcase panel ──────────────────────────────────────────────────

function ShowcasePanel() {
  return (
    <GlassPanel brackets className="h-[480px] overflow-hidden px-6 py-6">
      <div
        className="pointer-events-none absolute inset-0 rounded-[20px] overflow-hidden"
        aria-hidden
      >
        <div className="absolute -inset-y-10 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[sweep_3.2s_ease-in-out_1]" />
      </div>

      {/* project preview card */}
      <div
        className="absolute top-14 left-6 right-24 rounded-[16px] p-4"
        style={{
          background: "rgba(255,255,255,0.85)",
          border: "1px solid #E4E6EA",
          boxShadow: "0 16px 32px -20px rgba(21,22,26,0.22)",
        }}
      >
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-[11px] flex items-center justify-center flex-shrink-0" style={{ background: "#ECEDF1" }}>
            <CircuitBoard size={18} style={{ color: "#565A62" }} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#15161A] leading-tight">Stație de lipit cu PID</p>
            <p className="text-xs text-[#9BA0A8] mt-0.5 mb-2.5">de ionut_maker</p>
            <div className="flex gap-1.5">
              {["ESP32", "PID", "Display"].map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[10.5px] font-medium rounded-full"
                  style={{ background: "#F0F1F3", color: "#565A62" }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* categories preview card */}
      <div
        className="absolute bottom-16 left-10 right-6 rounded-[16px] p-4"
        style={{
          background: "rgba(255,255,255,0.85)",
          border: "1px solid #E4E6EA",
          boxShadow: "0 16px 32px -20px rgba(21,22,26,0.22)",
        }}
      >
        <p className="text-[10px] font-semibold text-[#9BA0A8] uppercase tracking-wider mb-3" style={{ fontFamily: "var(--font-mono)" }}>
          Categorii
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {["ESP32", "Arduino", "STM32", "PCB", "Senzori", "IoT", "Robotică", "Pi"].map((c) => (
            <div key={c} className="text-center py-1.5 rounded-[9px] text-[10.5px] font-medium text-[#3F4349]" style={{ background: "#F5F6F8" }}>
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* article preview chip */}
      <div
        className="absolute top-32 right-5 w-36 rounded-[14px] p-3.5"
        style={{
          background: "rgba(255,255,255,0.9)",
          border: "1px solid #E4E6EA",
          boxShadow: "0 16px 32px -20px rgba(21,22,26,0.22)",
        }}
      >
        <BookOpen size={13} style={{ color: "#9BA0A8" }} className="mb-2.5" />
        <p className="text-[11.5px] font-semibold text-[#2B2D31] leading-snug">Cum alegi un microcontroller</p>
        <p className="text-[10px] text-[#9BA0A8] mt-2">Articol · 8 min</p>
      </div>

      {/* status pill */}
      <div
        className="absolute top-[54%] left-6 rounded-full px-3 py-1.5 flex items-center gap-2"
        style={{ background: "rgba(255,255,255,0.9)", border: "1px solid #E4E6EA" }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#5FA37B" }} />
        <span className="text-[11px] font-medium text-[#3F4349]">Proiect publicat</span>
      </div>
    </GlassPanel>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-36 pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow>Platformă pentru makeri din România</Eyebrow>

            <h1
              className="text-[46px] sm:text-6xl font-semibold tracking-tight text-[#15161A] leading-[1.08] mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Unde ideile makerilor
              <br />
              din România prind formă.
            </h1>

            <p className="text-[17px] text-[#676B73] leading-relaxed mb-8 max-w-[480px]">
              Reznex e locul unde găsești proiecte reale de electronică și
              programare — cu cod sursă, scheme și documentație completă.
              Publică ce ai construit și învață din munca altora.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link
                href="/projects"
                className="group relative inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-medium rounded-[12px] overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #34363B 0%, #15161A 100%)",
                  boxShadow: "0 14px 28px -14px rgba(21,22,26,0.55)",
                }}
              >
                <span
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[260%]"
                />
                <span className="relative">Explorează proiectele</span>
                <ArrowRight size={15} className="relative transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/despre"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-[12px] transition-all duration-150 hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid #E4E6EA",
                  color: "#3F4349",
                }}
              >
                Despre Reznex
              </Link>
            </div>

            <div
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px]"
              style={{ background: "rgba(255,255,255,0.55)", border: "1px solid #E4E6EA", color: "#676B73" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3E5C76" }} />
              Construit independent de un developer de 16 ani
            </div>
          </div>

          <div className="hidden lg:block">
            <ShowcasePanel />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes sweep {
          0% {
            transform: translateX(-40%) rotate(12deg);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translateX(420%) rotate(12deg);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}

// ─── Radio & Radioamatorism Section ───────────────────────────────────────

function RadioSection() {
  const RADIO_FEATURES = [
    {
      Icon: ShieldCheck,
      title: "Pregătire Examen ANCOM",
      desc: "Simulări de grile, Cod Q, legislație radio și ghiduri pas cu pas pentru obținerea certificatului de radioamator.",
    },
    {
      Icon: Calculator,
      title: "Unelte & Calculatoare RF",
      desc: "Calculator de antene (dipol, Yagi), hărți interactive cu repetoare VHF/UHF și proiecte cu RTL-SDR.",
    },
    {
      Icon: Antenna,
      title: "Proiecte Radio cu ESP32",
      desc: "Receptoare, noduri APRS, transceivere LoRa și proiecte de telecomunicații digitale făcute de makeri.",
    },
  ];

  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <GlassPanel brackets className="p-8 sm:p-12 relative overflow-hidden">
          {/* Fundal decorativ stil undă radio metalică */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 w-96 h-96 rounded-full opacity-30"
            style={{
              background: "radial-gradient(circle, rgba(62,92,118,0.15) 0%, transparent 70%)",
            }}
          />

          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Partea stângă - Prezentare */}
            <div className="lg:col-span-5">
              <Eyebrow>Ecosistem Radio & RF</Eyebrow>

              <h2
                className="text-3xl sm:text-[38px] font-semibold text-[#15161A] tracking-tight leading-[1.15] mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Reznex este acum și casă pentru radioamatori.
              </h2>

              <p className="text-[15px] text-[#676B73] leading-relaxed mb-8">
                Am extins Reznex dincolo de microcontrolere. Am construit un hub dedicat pasionaților de unde scurte, RF, RTL-SDR și celor care vor să obțină licența ANCOM.
              </p>

              {/* Liquid Glass Button */}
              <Link
                href="/radio"
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-[14px] text-sm font-semibold text-[#15161A] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(240,243,246,0.6) 100%)",
                  backdropFilter: "blur(20px) saturate(190%)",
                  WebkitBackdropFilter: "blur(20px) saturate(190%)",
                  border: "1px solid rgba(255, 255, 255, 0.9)",
                  boxShadow:
                    "0 8px 32px 0 rgba(62, 92, 118, 0.12), inset 0 1px 1px 0 rgba(255, 255, 255, 1), inset 0 -1px 2px 0 rgba(21, 22, 26, 0.08)",
                }}
              >
                <div className="w-8 h-8 rounded-full bg-white/80 border border-white flex items-center justify-center text-[#3E5C76] shadow-sm transition-transform duration-300 group-hover:rotate-12">
                  <Radio size={16} />
                </div>
                <span>Explorează Secțiunea Radio</span>
                <ArrowRight size={16} className="text-[#3E5C76] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Partea dreaptă - Grid cu funcționalități */}
            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
              {RADIO_FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[16px] p-5 transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    border: "1px solid rgba(228, 230, 234, 0.8)",
                    boxShadow: "0 10px 25px -15px rgba(21,22,26,0.08)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center mb-4 text-[#3E5C76]"
                    style={{ background: "#ECEDF1" }}
                  >
                    <item.Icon size={18} />
                  </div>
                  <h3 className="text-sm font-semibold text-[#15161A] mb-2 leading-snug">{item.title}</h3>
                  <p className="text-xs text-[#676B73] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}

// ─── Features ("De ce Reznex") ─────────────────────────────────────────────

type Feature = { Icon: React.ElementType; title: string; desc: string };

const FEATURES: Feature[] = [
  {
    Icon: FolderOpen,
    title: "Proiecte reale",
    desc: "Publicate de makeri din România, cu cod sursă, scheme și documentație completă.",
  },
  {
    Icon: Wrench,
    title: "Publici ce ai construit",
    desc: "Titlu, descriere, taguri și fișiere. Fără birocrație, fără aprobare de algoritm.",
  },
  {
    Icon: BookOpen,
    title: "Articole și tutoriale",
    desc: "Ghiduri tehnice scrise pentru cei care vor să înțeleagă, nu doar să copieze.",
  },
  {
    Icon: Layers,
    title: "Bibliotecă pe categorii",
    desc: "ESP32, Arduino, STM32, PCB, senzori, IoT, robotică — organizat și ușor de găsit.",
  },
  {
    Icon: CircuitBoard,
    title: "Resurse pentru embedded",
    desc: "Librării, tool-uri, pinout-uri și resurse recomandate pentru fiecare platformă.",
  },
  {
    Icon: Users,
    title: "Comunitate activă",
    desc: "Oameni gata să te ajute când te blochezi la un proiect.",
  },
];

function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-xl">
          <Eyebrow>Ce este Reznex</Eyebrow>
          <h2
            className="text-3xl sm:text-[38px] font-semibold text-[#15161A] tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tot ce are nevoie un maker, într-un singur loc
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <GlassPanel
              key={f.title}
              className="p-6 transition-all duration-200 hover:-translate-y-1"
            >
              <ChipBadge>
                <f.Icon size={18} />
              </ChipBadge>
              <h3 className="text-[15px] font-semibold text-[#15161A] mb-2">{f.title}</h3>
              <p className="text-[13.5px] text-[#676B73] leading-relaxed">{f.desc}</p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Bibliotecă (categories) ────────────────────────────────────────────

type Category = { name: string; desc: string; Icon: React.ElementType };

const CATEGORIES: Category[] = [
  { name: "ESP32", desc: "WiFi & bluetooth dual-core", Icon: CircuitBoard },
  { name: "Arduino", desc: "Prototipare rapidă", Icon: Layers },
  { name: "STM32", desc: "ARM Cortex-M performant", Icon: CircuitBoard },
  { name: "Senzori", desc: "Temperatură, umiditate, distanță", Icon: Layers },
  { name: "PCB Design", desc: "KiCad, EasyEDA, Altium", Icon: CircuitBoard },
  { name: "IoT", desc: "Conectivitate & automatizare", Icon: Layers },
  { name: "Raspberry Pi", desc: "Linux single-board", Icon: CircuitBoard },
  { name: "Robotică", desc: "Servo, stepper, CNC", Icon: Layers },
];

function LibrarySection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Eyebrow>Bibliotecă</Eyebrow>
          <h2
            className="text-3xl sm:text-[38px] font-semibold text-[#15161A] tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Explorează după categorie
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => (
            <Link key={c.name} href="/projects" className="block">
              <GlassPanel className="p-5 h-full transition-all duration-200 hover:-translate-y-1 group">
                <div
                  className="w-10 h-10 rounded-[11px] flex items-center justify-center mb-4 text-[#565A62] transition-colors duration-200"
                  style={{ background: "#ECEDF1" }}
                >
                  <c.Icon size={17} />
                </div>
                <p className="text-sm font-semibold text-[#15161A] mb-1">{c.name}</p>
                <p className="text-xs text-[#9BA0A8] leading-snug">{c.desc}</p>
              </GlassPanel>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Articole ─────────────────────────────────────────────────────────────

type Article = { id: string; tag: string; title: string; desc: string; time: string };

const ARTICLES: Article[] = [
  {
    id: "choose-microcontroller",
    tag: "Hardware & IoT",
    title: "Cum alegi microcontrolerul potrivit pentru proiectul tău în 2026",
    desc: "Un ghid decizional de la arhitecturi pe 8 biți până la nuclee ARM moderne, despre consum, pini și periferice.",
    time: "5 min",
  },
  {
    id: "breadboard-to-pcb",
    tag: "Electronică",
    title: "De la breadboard la PCB: reguli de aur în designul circuitelor",
    desc: "Cum transformi un prototip de pe breadboard într-un PCB profesional, fără trasee subțiri sau erori de fabrică.",
    time: "3 min",
  },
  {
    id: "esp32-vs-raspberrypi",
    tag: "Embedded",
    title: "ESP32 vs Raspberry Pi: ce alegi pentru ecosistemul tău?",
    desc: "Diferența dintre calculatoarele pe un singur cip și microcontrolerele embedded, în contextul actual.",
    time: "4 min",
  },
];

function ArticlesSection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <Eyebrow>Articole</Eyebrow>
            <h2
              className="text-3xl sm:text-[38px] font-semibold text-[#15161A] tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ultimele articole
            </h2>
          </div>
          <Link href="/articole" className="hidden sm:flex items-center gap-1.5 text-sm text-[#9BA0A8] hover:text-[#15161A] transition-colors">
            Toate articolele
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.map((a) => (
            <Link key={a.id} href="/articole" className="block group">
              <GlassPanel className="p-6 h-full transition-all duration-200 group-hover:-translate-y-1">
                <span
                  className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full mb-4"
                  style={{ background: "#ECEDF1", color: "#565A62" }}
                >
                  {a.tag}
                </span>
                <h3 className="text-sm font-semibold text-[#15161A] leading-snug mb-3">{a.title}</h3>
                <p className="text-xs text-[#9BA0A8] leading-relaxed mb-6">{a.desc}</p>
                <div className="flex items-center justify-between text-xs text-[#9BA0A8]">
                  <span>{a.time} de citit</span>
                </div>
              </GlassPanel>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Comunitate (Discord) ───────────────────────────────────────────────

function DiscordSection() {
  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <GlassPanel brackets className="px-8 py-14">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 max-w-5xl mx-auto">
            <div className="max-w-xl">
              <Eyebrow>Comunitate</Eyebrow>
              <h2
                className="text-2xl sm:text-[30px] font-semibold text-[#15161A] tracking-tight leading-snug mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Makerii din România se strâng pe Discord
              </h2>
              <p className="text-[14.5px] text-[#676B73] leading-relaxed">
                Întreabă, împărtășește o schemă la care te-ai blocat sau scrie
                cod alături de alți makeri, la orice oră.
              </p>
            </div>

            <a
              href="https://discord.gg/Uq762at3Sb"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full md:w-auto flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm font-semibold text-white overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #34363B 0%, #15161A 100%)",
                boxShadow: "0 14px 28px -14px rgba(21,22,26,0.5)",
              }}
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[260%]" />
              <span className="relative">Intră pe server</span>
              <ArrowRight size={14} className="relative transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}

// ─── CTA ───────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <GlassPanel brackets className="px-8 py-16 text-center">
          <h2
            className="text-3xl font-semibold text-[#15161A] tracking-tight leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ai construit ceva interesant?
          </h2>
          <p className="text-[#676B73] text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Publică primul tău proiect pe Reznex și contribuie la platforma
            makerilor din România.
          </p>
          <Link
            href="/projects"
            className="group relative inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-semibold rounded-[12px] overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #34363B 0%, #15161A 100%)",
              boxShadow: "0 14px 28px -14px rgba(21,22,26,0.5)",
            }}
          >
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[260%]" />
            <span className="relative">Publică un proiect</span>
            <ArrowRight size={15} className="relative transition-transform group-hover:translate-x-0.5" />
          </Link>
        </GlassPanel>
      </div>
    </section>
  );
}

// ─── App ────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div
      className={`${display.variable} ${mono.variable} min-h-screen`}
      style={{
        background: "linear-gradient(180deg, #F6F7F9 0%, #F1F2F5 100%)",
        backgroundImage:
          "linear-gradient(180deg, #F6F7F9 0%, #F1F2F5 100%), repeating-linear-gradient(112deg, rgba(21,22,26,0.014) 0px, rgba(21,22,26,0.014) 1px, transparent 1px, transparent 3px)",
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <RadioSection />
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