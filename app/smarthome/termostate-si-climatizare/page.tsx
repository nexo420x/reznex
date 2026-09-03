"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Thermometer,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Wind,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Wrench,
  Gauge,
  Percent,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații Smooth ─────────────────────────────────────────────────────────

const fadeInScale: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const staggerList: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export default function TermostateSiClimatizareLesson() {
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
    >
      {/* Background Accent */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#facc15]/10 blur-[140px] rounded-full" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <motion.div initial="hidden" animate="visible" variants={fadeInScale} className="mb-6">
          <Link
            href="/smarthome"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors bg-white/80 border border-zinc-200/80 px-3.5 py-2 rounded-full shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>Înapoi la toate ghidurile</span>
          </Link>
        </motion.div>

        {/* HERO HEADER LECȚIE */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeInScale}
          className="space-y-4 mb-10"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-950 text-white px-3 py-1 rounded-full flex items-center gap-1.5">
              <Thermometer size={12} className="text-[#facc15]" />
              Eficiență & Confort
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 10 minute de citit
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-900 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              Nivel: Intermediar
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Termostate și Climatizare Inteligentă
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Află cum reduci facturile la gaz și energie cu până la 30% controlând fiecare cameră separat și sincronizând încălzirea cu prezența ta acasă.
          </p>
        </motion.header>

        {/* ANALOGIA DE BAZĂ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-amber-500/10 border border-amber-500/20 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#facc15] text-black rounded-2xl shrink-0 hidden sm:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                Lecția într-o singură frază
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug">
                "Nu aprinzi becurile din toată casa când stai doar în living; de ce ai încălzi toate camerele la fel când dormi doar într-una?"
              </p>
            </div>
          </div>
        </motion.div>

        {/* CE ÎNVEȚI DIN ASTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 shadow-xl border border-zinc-800"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#facc15] mb-2">
            <Wrench size={16} /> Ce înveți din asta:
          </div>
          <p className="text-sm sm:text-base font-bold text-zinc-200 leading-relaxed">
            Configurezi un sistem zonal de încălzire cu robineți termostatici inteligenți (TRV), automatizezi aparatul de aer condiționat și creezi scenarii care opresc climatizarea când deschizi geamul.
          </p>
        </motion.div>

        {/* CONȚINUT PRINCIPAL DETALIAT */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-12 text-zinc-800 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: ZONAREA ÎNCĂLZIRII (TRV-URI) */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Flame className="text-orange-500 stroke-[2.5]" size={22} />
              1. Control Zonal: Robineții Termostatici Inteligenți (TRV)
            </h2>
            <p className="font-medium text-zinc-600">
              Un termostat clasic de perete măsoară temperatura într-o singură zonă (de obicei pe hol sau în sufragerie). <strong>Robineții termostatici inteligenți (TRV)</strong> se montează direct pe radiatoare și transformă fiecare calorifer într-o zonă independentă.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-orange-900 flex items-center gap-1">
                  <Gauge size={14} /> Programare per Cameră
                </span>
                <p className="text-xs font-semibold text-zinc-700">
                  Dormitorul poate avea 19°C ziua și 21°C noaptea, în timp ce biroul este încălzit doar în timpul orelor de lucru (9:00 - 18:00).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1">
                  <Percent size={14} /> Economii Reale
                </span>
                <p className="text-xs font-semibold text-zinc-700">
                  Scăderea temperaturii cu doar 1°C pe timpul nopții sau când ești plecat reduce consumul de gaz/energie cu aproximativ 6%.
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: CLIMATIZARE ȘI AER CONDIȚIONAT */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Wind className="text-cyan-500 stroke-[2.5]" size={22} />
              2. Transformarea Aerului Condiționat Clasation în AC Inteligent
            </h2>
            <p className="font-medium text-zinc-600">
              Nu ai nevoie de un aparat de aer condiționat nou cu Wi-Fi pentru a-l automatiza. Poți folosi un <strong>Controler IR Inteligent</strong> (cum ar fi Sensibo, Broadlink sau Tuya IR) care emite semnale infraroșii similare telecomenzii clasice.
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Zap size={16} /> Automatizări Esențiale pentru AC:
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Geofencing (Plecari/Sosiri):</strong> Pornirea răcirii la 23°C automat când ești la 2 km distanță de casă, pentru a găsi aer curat și răcoros.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Sincronizare cu Senzor de Contact:</strong> Oprirea automată a AC-ului dacă geamul rămâne deschis mai mult de 2 minute.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Cum alegi soluția potrivită?</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Tip Echipament</th>
                    <th className="py-3 px-2">Aplicație Ideală</th>
                    <th className="py-3 px-2">Efort Montaj</th>
                    <th className="py-3 px-2">Nivel Economie</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Termostat On/Off de Perete</td>
                    <td className="py-3 px-2">Apartamente mici (1-2 camere)</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Minim (Plug & Play)</td>
                    <td className="py-3 px-2">Mediu (10-15%)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Robineți TRV Zigbee per Radiator</td>
                    <td className="py-3 px-2">Case sau apartamente mari cu calorifere</td>
                    <td className="py-3 px-2 font-bold text-amber-600">Mediu (Filetare pe robineți)</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Maxim (20-30%)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Controler IR (Infraroșu)</td>
                    <td className="py-3 px-2">Aparate de Aer Condiționat fără Wi-Fi</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Minim (Fără cabluri)</td>
                    <td className="py-3 px-2">Mediu (15-20%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200/80">
            <h3 className="text-lg font-black text-zinc-950 flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              Întrebări Frecvente & Clarificări
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Robineții TRV pot opri centrala termică când toate camerele sunt calde?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  <strong>Da, dacă sunt conectați la un hub central.</strong> Când toate TRV-urile din casă își atinge temperatura setată și se închid, hub-ul trimite comanda de oprire direct receptorului centralei pentru a preveni uzura pompei.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Este mai ieftin să opresc căldura complet când plec la muncă?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  <strong>Nu complet.</strong> Este recomandat să reduci temperatura cu 2-3°C (ex: de la 22°C la 19°C). Reîncălzirea pereților reci de la zero consumă mai multă energie decât menținerea unei temperaturi moderate de veghe.
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <ShieldCheck size={18} />
              Verdictul Reznex:
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              Climatizarea inteligentă este cea mai rapidă metodă de a-ți amortiza investiția într-o casă smart. Începe prin instalarea unui termostat inteligent central și adaugă ulterior robineți TRV în camerele mai puțin folosite.
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <Link
            href="/smarthome/termostate-si-climatizare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Control prin Voce cu Alexa, Google & Siri</h4>
          </div>

          <Link
            href="/smarthome/asistenti-vocali-si-rutine"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 09</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}