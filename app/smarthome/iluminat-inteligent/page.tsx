"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Lightbulb,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ToggleLeft,
  Zap,
  Sliders,
  ChevronRight,
  HelpCircle,
  HelpCircle as QuestionIcon,
  ShieldAlert,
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

export default function IluminatInteligentLesson() {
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
              <Lightbulb size={12} className="text-[#facc15]" />
              Lecția 03 • Confort & Ambianță
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 8 minute de citit
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Becuri, Benzi LED și Întrerupătoare Smart
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Află cum să eviți greșeala clasică din iluminatul inteligent: schimbarea tuturor becurilor fără a lua în calcul întrerupătoarele din perete.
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
                "Un bec smart are nevoie de curent permanent ca să rămână 'inteligent'. Dacă cineva închide întrerupătorul din perete, becul tău scump devine o simplă bucată de sticlă 'moartă'."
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
          
          {/* SECTIUNEA 1: GREȘEALA CLASICĂ A BECURILOR SMART */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Lightbulb className="text-zinc-400 stroke-[2.5]" size={22} />
              1. Opțiunea A: Becurile Inteligente (Când merită cu adevărat?)
            </h2>
            <p className="font-medium text-zinc-600">
              Becurile smart conțin cipuri de rețea integrate direct în soclu (E27, E14, GU10). Ele îți permit să controlezi intensitatea luminii (Dimming) și culoarea (RGB sau temperatură de la alb cald la alb rece).
            </p>

            <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20 text-rose-950 space-y-2">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-900">
                <AlertTriangle size={16} /> Marea Problemă: "Cineva a stins lumina din perete!"
              </div>
              <p className="text-xs sm:text-sm font-semibold text-rose-950/80 leading-relaxed">
                Când folosești un bec smart înșurubat într-o dulie controlată de un întrerupător clasic, o deprindere reflexă a partenerului de viață sau a oaspeților va strica totul. Odată ce întrerupătorul fizic este trecut pe "OFF", curentul electric este tăiat complet. Becul nu mai primește energie, deconectându-se de la aplicație, automatizări și senzori.
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider mb-2">Când ESTE indicat să cumperi Becuri Smart:</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>Când ai lămpi de birou sau veioze care stau mereu băgate în priză.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>Când vrei neapărat amestec de culori (RGB) sau să schimbi nuanța de la alb cald (seara) la alb rece (ziua).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>Stai în chirie și nu ai voie să desfaci dozele sau să schimbi întrerupătoarele din perete.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: ÎNTRERUPĂTOARELE SMART */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <ToggleLeft className="text-zinc-400 stroke-[2.5]" size={22} />
              2. Opțiunea B: Întrerupătoarele Smart (Soluția pentru întreaga casă)
            </h2>
            <p className="font-medium text-zinc-600">
              În loc să schimbi 6 sau 10 becuri scumpe dintr-un candelabru, schimbi un singur întrerupător din perete. Toate becurile vechi (LED-uri normale sau halogen) devin automat inteligente!
            </p>

            {/* BOX DESPRE FIRUL DE NUL */}
            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#facc15]">
                <ShieldAlert size={16} /> Atenție Electrică: Cu Nul (With Neutral) vs Fără Nul (No Neutral)
              </div>
              <p className="text-xs sm:text-sm font-medium text-zinc-300 leading-relaxed">
                În instalațiile electrice mai vechi, în doza întrerupătorului vine doar firul de <strong>Fază (L)</strong>. Un întrerupător smart este un microcalculator care are nevoie de curent continuu ca să rămână conectat la rețea.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  <span className="font-extrabold text-white block mb-1">Cu Nul (With Neutral):</span>
                  <p className="text-zinc-400">Cele mai stabile. Necesită prezența firului albastru (Nul) în doza din perete.</p>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  <span className="font-extrabold font-white text-[#facc15] block mb-1">Fără Nul (No Neutral):</span>
                  <p className="text-zinc-400">Ideale pentru blocurile vechi. Folosesc un mic condensator montat lângă bec pentru alimentarea cipului.</p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 3: BENZI LED */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Sliders className="text-zinc-400 stroke-[2.5]" size={22} />
              3. Benzile LED Smart: Decorative vs. Iluminat Principal
            </h2>
            <p className="font-medium text-zinc-600">
              Benzile LED adaugă personalitate spațiului. Există două mari categorii de luat în calcul:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 block">
                  Benzi LED Decorative (RGB)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Se montează în spatele televizorului, sub pat sau sub birou. Creează atmosferă de film sau lumini de veghe pe timp de noapte.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 block">
                  Benzi COB & Alb Variabil (CCT / White)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Fără puncte vizibile de lumină. Se montează sub dulapurile din bucătărie pe profil de aluminiu, oferind o lumină puternică și continuă pentru blat.
                </p>
              </div>
            </div>
          </div>

          {/* TABEL COMPARATIV COMPLET */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Ghid de Decizie: Ce Cumpăr?</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Caz de Utilizare</th>
                    <th className="py-3 px-2">Soluție Recomandată</th>
                    <th className="py-3 px-2">De ce?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950">Candelabru cu 3-6 becuri</td>
                    <td className="py-3 px-2 font-bold text-amber-600">Întrerupător Smart</td>
                    <td className="py-3 px-2">Cost mult mai mic decât înlocuirea tuturor becurilor. Control fizic conservat.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950">Lampă de citit / Veioză</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Bec Smart</td>
                    <td className="py-3 px-2">Permite reglarea intensității și culorii fără modificări de cablaj.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950">Blat Bucătărie / Scări</td>
                    <td className="py-3 px-2 font-bold text-blue-600">Bandă LED COB Smart</td>
                    <td className="py-3 px-2">Lumină uniformă, ideală combinată cu un senzor de mișcare.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950">Toată Casa (Proiect Nou)</td>
                    <td className="py-3 px-2 font-bold text-zinc-950">Întrerupătoare Smart + Nul</td>
                    <td className="py-3 px-2">Standardul cel mai fiabil pe termen lung. Oricine poate folosi casa fără instrucțiuni.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI (FAQ EXPLICATIV) */}
          <div className="space-y-4 pt-4 border-t border-zinc-200/80">
            <h3 className="text-lg font-black text-zinc-950 flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              Întrebări Frecvente & Clarificări
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Dacă pun un întrerupător smart, mai am nevoie de becuri smart?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  <strong>Nu.</strong> Întrerupătorul inteligent controlează curentul care pleacă spre dulie. Puteți folosi orice bec LED obișnuit din magazin.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Pot folosi și bec smart ȘI întrerupător smart pe aceeași linie?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Nu este recomandat în mod clasic, deoarece ambele vor încerca să gestioneze circuitul. Totuși, unele întrerupătoare avansate au un mod numit "Smart Bulb Mode", prin care nu taie curentul fizic, ci trimit o comandă wireless către bec.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Ce se întâmplă dacă pică internetul din casă?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Întrerupătoarele smart continuă să funcționeze 100% manual la simpla apăsare pe clapetă, ca un întrerupător clasic. Doar comenzile din telefon sau prin voce vor fi indisponibile temporar.
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-950 space-y-3">
            <h3 className="text-base font-black flex items-center gap-2">
              <Zap className="text-amber-600 shrink-0" size={18} />
              Verdictul Reznex:
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              Regula de bază este simplă: <strong>Folosește Întrerupătoare Smart pentru iluminatul principal al camerelor</strong> (plafoniere, candelabre) și <strong>Becuri/Benzi LED Smart pentru iluminatul de accent, veioze și decor</strong>. În acest fel, casa rămâne ușor de folosit pentru oricine.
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
            href="/smarthome/wifi-zigbee"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Transformă aparatele vechi în echipamente Smart</h4>
          </div>

          <Link
            href="/smarthome/prize-si-aparate-clasice"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 04</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}