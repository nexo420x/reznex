"use client";

import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import {
  Radio,
  RadioReceiver,
  Cpu,
  Calculator,
  MapPin,
  BookOpen,
  ArrowUpRight,
  Zap,
  Activity,
  Compass,
} from "lucide-react";

interface RadioSection {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  icon: any;
  badge?: string;
  stats?: string;
  accentBg: string;
  accentText: string;
}

const SECTIONS: RadioSection[] = [
  {
    title: "Calculator Antene DIY",
    subtitle: "Radianți, Dipoli & Yagi",
    description:
      "Calcul de precizie pentru lungimile elementelor și factorul de scurtare la antene Dipol, Yagi, Slim-Jim și J-Pole.",
    href: "/radio/calculator-antene",
    icon: Calculator,
    badge: "Tool Interactiv",
    stats: "VHF / UHF / HF",
    accentBg: "bg-amber-500/10 border-amber-500/20",
    accentText: "text-amber-700",
  },
  {
    title: "Software Defined Radio",
    subtitle: "SDR & Decodare Semnale",
    description:
      "Ghiduri practice RTL-SDR: recepția aviației civile (ADS-B), sateliți meteo NOAA/Meteor-M și benzi de radioamatori.",
    href: "/radio/rtl-sdr",
    icon: RadioReceiver,
    badge: "Ghid Esențial",
    stats: "24 MHz - 1.7 GHz",
    accentBg: "bg-emerald-500/10 border-emerald-500/20",
    accentText: "text-emerald-700",
  },
  {
    title: "Radio + Microcontrollere",
    subtitle: "ESP32, LoRa & Arduino",
    description:
      "Proiecte hardware: Noduri LoRa APRS, generatoare VFO cu cip Si5351 și decodificare CW direct pe microcontroler.",
    href: "/radio/proiecte-esp32",
    icon: Cpu,
    stats: "Hardware DIY",
    accentBg: "bg-stone-500/10 border-stone-500/20",
    accentText: "text-stone-700",
  },
  {
    title: "Repetoare din România",
    subtitle: "Rețea Națională VHF/UHF",
    description:
      "Hartă și bază de date cu repetoarele active: frecvențe RPT, tonuri CTCSS (PL), offset/shift și acoperire teritorială.",
    href: "/radio/repetoare",
    icon: MapPin,
    stats: "Acoperire RO",
    accentBg: "bg-orange-500/10 border-orange-500/20",
    accentText: "text-orange-700",
  },
  {
    title: "Pregătire Licență ANCOM",
    subtitle: "Examen Radioamator",
    description:
      "Sinteza legislației, codul Q, proceduri de trafic radio, noțiuni electro-radio și chestionare grilă pentru Clasele III și IV.",
    href: "/radio/licenta-ancom",
    icon: BookOpen,
    stats: "Clasa III & IV",
    accentBg: "bg-zinc-500/10 border-zinc-500/20",
    accentText: "text-zinc-700",
  },
];

export default function RadioHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f5] text-zinc-900 font-sans selection:bg-zinc-300 selection:text-zinc-900">
      {/* 1. NAVBAR INTEGRAT */}
      <Navbar />

      <main className="flex-1 relative overflow-hidden pt-6 pb-20 px-4 sm:px-6 lg:px-8">
        {/* LIQUID GLASS AMBIENT LIGHTING (FĂRĂ ALBASTRU) */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-tr from-amber-200/30 via-orange-100/40 to-stone-200/40 blur-[120px] pointer-events-none -z-10 rounded-full" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-gradient-to-br from-stone-300/30 to-zinc-200/40 blur-[100px] pointer-events-none -z-10 rounded-full" />

        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* HERO HEADER - LIQUID GLASS & METALIC FINISH */}
          <div className="relative rounded-[2.5rem] border border-white/80 bg-white/50 p-6 sm:p-10 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] overflow-hidden">
            {/* Liquid specular highlight top edge */}
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
            
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-zinc-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.03)] backdrop-blur-xl text-zinc-800 text-[11px] font-bold uppercase tracking-wider">
                <Radio size={13} className="text-amber-600 animate-pulse" />
                Reznex RF Intelligence
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 leading-tight">
                Hub Radioamatorism <br />
                <span className="bg-gradient-to-r from-zinc-900 via-zinc-700 to-amber-900 bg-clip-text text-transparent">
                  & Tehnologie RF
                </span>
              </h1>

              <p className="text-zinc-600 text-xs sm:text-sm font-medium leading-relaxed max-w-2xl">
                Instrumente de calcul, ghiduri hardware și aplicații dedicate pasionaților de unde radio, comunicații digitale și proiecte DIY.
              </p>
            </div>
          </div>

          {/* GRID CARDURI ROTUNJITE CU EFECT LIQUID GLASS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SECTIONS.map((sec, i) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={i}
                  href={sec.href}
                  className="group relative flex flex-col justify-between rounded-[2rem] border border-white/90 bg-white/60 p-6 backdrop-blur-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.06)] hover:bg-white/80 hover:border-zinc-300/80 transition-all duration-300 hover:-translate-y-1 active:scale-[0.99] overflow-hidden"
                >
                  {/* Glossy Liquid Specular Highlight */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-100" />

                  <div>
                    {/* Header Card */}
                    <div className="flex items-start justify-between gap-2 mb-5">
                      <div className="p-3.5 rounded-2xl bg-white border border-zinc-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.03)] text-zinc-900 group-hover:bg-zinc-950 group-hover:text-white transition-all duration-300 group-hover:scale-105">
                        <Icon size={20} />
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        {sec.badge && (
                          <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-zinc-900 text-zinc-100 shadow-xs">
                            {sec.badge}
                          </span>
                        )}
                        {sec.stats && (
                          <span className="text-[10px] font-mono font-bold text-zinc-500 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
                            {sec.stats}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Titluri */}
                    <div className="mb-2">
                      <span className={`text-[10px] font-extrabold uppercase tracking-widest block mb-0.5 ${sec.accentText}`}>
                        {sec.subtitle}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-amber-700 transition-colors">
                        {sec.title}
                      </h2>
                    </div>

                    {/* Descriere */}
                    <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                      {sec.description}
                    </p>
                  </div>

                  {/* Footer Card Action - Buton Liquid Glass Rotunjit */}
                  <div className="mt-6 pt-4 border-t border-zinc-200/60 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-zinc-700 group-hover:text-zinc-950 transition-colors">
                      Deschide secțiunea
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 border border-zinc-200/80 group-hover:bg-zinc-950 group-hover:border-zinc-950 group-hover:text-white transition-all duration-300 shadow-xs">
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* CARD SPECIAL: WEBSDR DIRECT LINK - SATINATED LIQUID GLASS */}
            <div className="relative flex flex-col justify-between rounded-[2rem] border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 text-white shadow-xl shadow-zinc-950/10 overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 text-amber-400 backdrop-blur-md">
                    <Zap size={20} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 text-amber-300">
                    <Activity size={10} className="animate-pulse" />
                    Live WebSDR
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">
                  Ascultă Benzile Live
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                  Recepționează traficul radio online direct din browser prin receptoarele WebSDR din țară.
                </p>
              </div>

              {/* Buton ultra-rotunjit cu efect Liquid Glass */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80">
                <a
                  href="http://websdr.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 backdrop-blur-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-inner active:scale-95"
                >
                  <Compass size={14} className="text-amber-400" />
                  Deschide Receptoare WebSDR
                </a>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* 2. FOOTER INTEGRAT */}
      <Footer />
    </div>
  );
}