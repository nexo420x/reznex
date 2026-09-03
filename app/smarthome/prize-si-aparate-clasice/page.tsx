"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Zap,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Tv,
  Coffee,
  Activity,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Power,
  Flame,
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

export default function PrizeSiAparateClasiceLesson() {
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
              <Zap size={12} className="text-[#facc15]" />
              Lecția 04 • Confort & Ambianță
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 6 minute de citit
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Transformă aparatele vechi în echipamente Smart
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Nu trebuie să arunci espressoarele, radiatoarele sau lămpile vechi. Află cum le poți automatiza complet folosind prize inteligente și relee discrete.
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
                "Priza inteligentă funcționează ca un portar electronic la intrarea în cablu: lasă curentul să treacă doar când vrei tu sau când se îndeplinește o regulă."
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
          
          {/* SECTIUNEA 1: REGULA DE AUR A APARATELOR CLASICE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Power className="text-zinc-400 stroke-[2.5]" size={22} />
              1. Testul Simplu: Regula Comutatorului Mecanic
            </h2>
            <p className="font-medium text-zinc-600">
              Înainte de a cumpăra o priză inteligentă pentru un aparat clasic, trebuie să faci un test extrem de simplu de 5 secunde.
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <CheckCircle2 size={16} /> Cum testezi dacă aparatul tău poate deveni Smart:
              </span>
              <ol className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300 list-decimal pl-4">
                <li>Lase aparatul pornit din butonul lui fizic (de exemplu, un filtru de cafea sau un radiator).</li>
                <li>Scoate direct ștecherul din perete.</li>
                <li>Așteaptă 10 secunde și bagă ștecherul înapoi în priză.</li>
              </ol>
              <div className="pt-2 border-t border-zinc-800 text-xs font-medium text-zinc-400">
                <strong className="text-white">Rezultat:</strong> Dacă aparatul pornește imediat singur de unde a rămas, este 100% compatibil cu o priză smart! Dacă intră în modul "Standby" și așteaptă să apeși iar un buton tactil, o priză smart doar îl va opri, nu îl va putea și porni.
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: PRIZE INTELIGENTE VS RELEE ÎNCASTRATE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Cpu className="text-zinc-400 stroke-[2.5]" size={22} />
              2. Priza Smart Plug vs. Releul Încastrat (Shelly / Sonoff)
            </h2>
            <p className="font-medium text-zinc-600">
              Există două moduri prin care poți adăuga inteligență circuitelor de alimentare din casă:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Prize On-Wall */}
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                  <Zap size={16} className="text-amber-500" /> Priza Adaptor (Smart Plug)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                  Se introduce direct în priza existentă din perete. Este ideală pentru că nu necesită nicio modificare electrică - doar o bagi în priză și o conectezi la aplicație.
                </p>
                <div className="text-[11px] font-bold text-zinc-500 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                 Excelentă pentru: Chiriști, lămpi, espressoare, aeroterme, instalații de Crăciun.
                </div>
              </div>

              {/* Relee Încastrate */}
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                  <Cpu size={16} className="text-blue-500" /> Releul Încastrat (Modul In-Wall)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                  Un modul de dimensiuni mici care se montează ascuns direct în doza din spatele prizei sau a întrerupătorului. Priza de pe perete rămâne vizual 100% identică.
                </p>
                <div className="text-[11px] font-bold text-zinc-500 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                Excelent pentru: Aspect estetic curat, fără adaptoare voluminoase la vedere.
                </div>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 3: MONITORIZAREA CONSUMULUI DE ENERGIE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Activity className="text-zinc-400 stroke-[2.5]" size={22} />
              3. Superputerea Ascunsă: Monitorizarea Consumului (Power Metering)
            </h2>
            <p className="font-medium text-zinc-600">
              Multe prize smart au senzori interni de consum (Wattmetru). Aceștia nu doar că îți arată cât curent consumă un frigider sau un televizor, dar pot fi folosiți ca <strong>declanșatori pentru automatizări inteligente</strong>!
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <span className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Coffee size={14} className="text-amber-600" /> Exemplul 1: Notificare când s-a terminat spălatul rufelor
                </span>
                <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                  Când mașina de spălat termină programul, consumul scade sub 2W. Priza detectează scăderea și îți trimite o notificare pe telefon: <em>"Hainele sunt gata!"</em>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <span className="text-xs font-black text-zinc-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Tv size={14} className="text-blue-600" /> Exemplul 2: Modul Cinema Automat
                </span>
                <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                  Când aprinzi televizorul, consumul prizei crește peste 50W. În acel moment, luminile din sufragerie se sting automat și se aprinde banda LED din spatele TV-ului.
                </p>
              </div>
            </div>
          </div>

          {/* MĂSURI DE SIGURANȚĂ ȘI PUTERE MAXIMĂ */}
          <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-950 space-y-3">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle size={18} className="text-amber-600" /> Atenție la Amperaj (10A vs 16A)
            </div>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              Verifică întotdeauna puterea maximă suportată de priza smart înainte de a conecta consumatori mari:
            </p>
            <ul className="space-y-1 text-xs font-bold text-amber-900 list-disc pl-4">
              <li><strong>Prize de 10A (max. ~2300W):</strong> Ideale pentru TV, veioze, încărcătoare, monitoare.</li>
              <li><strong>Prize de 16A (max. ~3680W):</strong> Obligatorii pentru boilere, radiatoare, cuptoare, uscătoare de haine.</li>
            </ul>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200/80">
            <h3 className="text-lg font-black text-zinc-950 flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              Întrebări Frecvente
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Se resetează priza smart dacă pică curentul în casă?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  <strong>Nu.</strong> Majoritatea prizelor smart își salvează starea în memoria internă non-volatilă. În aplicație poți alege ce să facă după o pană de curent: să rămână Oprită, Pornită sau să revină la starea anterioară penei.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Cât curent consumă o priză smart în standby?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Consumul propriu al cipului este minuscul, situându-se între 0.3W și 0.9W pe oră. Pe parcursul unui an întreg, costul energiei consumate de o priză smart este insignifiant (câțiva lei).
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
              Priza inteligentă este cel mai accesibil și versatil gadget dintr-o casă smart. Folosește-o pentru aparatele cu comutator fizic și alege neapărat modele cu <strong>monitorizare de consum</strong> pentru a debloca automatizări cu adevărat avansate!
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
            href="/smarthome/iluminat-inteligent"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Casa care știe când ești în cameră</h4>
          </div>

          <Link
            href="/smarthome/senzori-de-miscare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 05</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}