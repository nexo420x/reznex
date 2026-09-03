"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Eye,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Zap,
  Activity,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Footprints,
  UserCheck,
  Moon,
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

export default function SenzoriDeMiscareLesson() {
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
              <Eye size={12} className="text-[#facc15]" />
              Lecția 05 • Automatizări & Senzori
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 7 minute de citit
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Casa care știe când ești în cameră
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Află diferența critică dintre senzorii clasici PIR și noii senzori de prezență mmWave (Radar), astfel încât lumina să nu se mai stingă niciodată când citești sau lucrezi.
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
                "Senzorul de mișcare clasic te vede doar când mergi. Senzorul de prezență radar te simte chiar și când doar îți miști pieptul în timp ce respiri pe canapea."
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONȚINUT PRINCIPAL DETALIAT */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-12 text-zinc-800 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: SENZORII CLASICI PIR */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Footprints className="text-zinc-400 stroke-[2.5]" size={22} />
              1. Senzorii PIR de Mișcare (Passive Infrared)
            </h2>
            <p className="font-medium text-zinc-600">
              Senzorii PIR detectează modificările de temperatură (căldura corpului uman) care se deplasează prin câmpul lor vizual. Sunt opțiunea ieftină, compactă și funcționează pe baterii câțiva ani.
            </p>

            <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20 text-rose-950 space-y-2">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-900">
                <AlertTriangle size={16} /> Marea Frustrare: Fratricidul Luminii
              </div>
              <p className="text-xs sm:text-sm font-semibold text-rose-950/80 leading-relaxed">
                Dacă te pui la birou să lucrezi sau te așezi pe canapea să te uiți la un film, corpul tău rămâne nemișcat. Senzorul PIR nu mai detectează "mișcare" și, după 1-2 minute, consideră că încăperea este goală și stinge lumina! Soluția enervantă era să dai din mâini ca să aprinzi din nou becul.
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider mb-2">Unde sunt perfecți senzorii PIR:</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Holuri și Scări:</strong> Zone pe care doar le tranzitezi rapid.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Cămară sau Dressing:</strong> Unde intri, iei ceva și ieși.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Sisteme de Alarmă:</strong> Pentru detectarea intrușilor.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: SENZORII MMWAVE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <UserCheck className="text-zinc-400 stroke-[2.5]" size={22} />
              2. Senzorii mmWave de Prezență (Radar de Undă Milimetrică)
            </h2>
            <p className="font-medium text-zinc-600">
              Senzorii de generație nouă emit unde radar imperceptibile și măsoară reflexia lor. Aceștia pot detecta micromișcări extrem de fine, cum ar fi respirația, bătăile inimii sau tastarea la un laptop.
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Radio size={16} /> Superputerile Senzorilor mmWave (ex. Aqara FP2 / Sonoff SNZB-06P):
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Lumina rămâne aprinsă permanent:</strong> Cât timp ești în cameră (chiar și dormind sau citind), senzorul știe că ești acolo.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Zonare Multi-Punct (Hărți de Cameră):</strong> Un singur senzor mmWave avansat poate împărți sufrageria în 3 zone: "Canapea", "Birou" și "Masă". Aprinde lumina doar în zona exactă în care te afli!</span>
                </li>
              </ul>
            </div>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">PIR vs. mmWave Radar</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Criteriu</th>
                    <th className="py-3 px-2">Senzor PIR (Mișcare)</th>
                    <th className="py-3 px-2">Senzor mmWave (Prezență)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Ce detectează?</td>
                    <td className="py-3 px-2">Măsurarea deplasării de căldură</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Micromișcări (respirație, tastat)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Alimentare</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Baterie (ține 2-3 ani)</td>
                    <td className="py-3 px-2 font-bold text-amber-600">Priză / USB (Consum continuu radar)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Viteza de reacție</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Instantanee (ms)</td>
                    <td className="py-3 px-2">Lentă la intrare, dar perfectă la menținere</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Camere ideale</td>
                    <td className="py-3 px-2">Hol, Băi, Cămară, Balcon</td>
                    <td className="py-3 px-2 font-bold text-blue-600">Dormitor, Birou, Sufragerie</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTIUNEA 3: SCENARII DE AUTOMATIZARE INTELIGENTĂ */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Zap className="text-zinc-400 stroke-[2.5]" size={22} />
              3. Cum combinăm senzorii cu Lux-metrul (Senzorul de Lumină)
            </h2>
            <p className="font-medium text-zinc-600">
              Un senzor de mișcare bun conține și un senzor de luminozitate (exprimat în Lux). Nu vrei ca lumina să se aprindă ziua la ora 12:00 când intri în hol dacă e deja lumină naturală afară!
            </p>

            <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <Moon size={16} /> Automatizare Model: "Lumina de Noapte"
              </span>
              <p className="text-xs sm:text-sm font-semibold text-amber-950/90 leading-relaxed">
                <strong>Dacă:</strong> Senzorul detectează mișcare în hol <br />
                <strong>ȘI:</strong> Luminozitatea este sub 10 Lux (este întuneric) <br />
                <strong>ȘI:</strong> Ora este între 23:00 și 06:00 <br />
                <strong>Atunci:</strong> Aprinde banda LED de pe hol la o intensitate de doar 10% (caldă), ca să nu te orbească când te duci la bucătărie sau baie.
              </p>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200/80">
            <h3 className="text-lg font-black text-zinc-950 flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              Întrebări Frecvente
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Animalul meu de companie (pisică/câine) va declanșa senzorul?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Senzorii PIR clasici au adesea setări de sensibilitate sau funcții "Pet Immune" care ignoră obiectele calde sub 15-20 kg. În schimb, senzorii mmWave vor detecta și o pisică ce se mișcă în cameră, deoarece detectează mișcarea fizică.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Senzorul mmWave poate "vedea" prin pereți?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Unde-le radar pot trece uneori prin pereți subțiri de rigips sau prin ușile de sticlă ale dușului. De aceea, senzorii mmWave de calitate îți permit să le configurezi distanța maximă de detecție (ex: ignoră orice e la mai mult de 3 metri).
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
              Combinația ideală într-o casă modernă este hibridă: folosește <strong>senzori PIR pe baterii</strong> pentru zone de tranzit (holuri, baie, dressing) și un <strong>senzor mmWave radar pe USB</strong> pentru birou, dormitor și sufragerie!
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
            href="/smarthome/prize-si-aparate-clasice"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Senzori anti-inundație, gaz și fum</h4>
          </div>

          <Link
            href="/smarthome/siguranta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 06</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}