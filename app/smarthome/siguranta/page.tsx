"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  ShieldAlert,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Droplets,
  Flame,
  Wind,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Siren,
  Wrench,
  Check,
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

export default function SenzoriProtectieLesson() {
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
              <ShieldAlert size={12} className="text-[#facc15]" />
              Siguranță & Protecție
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 8 minute de citit
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-900 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              Nivel: Intermediar
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Senzori anti-inundație, gaz și fum
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Află cum transformi casa dintr-o simplă locuință pasivă într-un sistem activ de prevenție care oprește apa și gazul înainte ca pagubele să fie majore.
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
                "Un detectiv invizibil care oprește apa de la magistrală înainte ca picătura să strice parchetul."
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
            Creezi un sistem automat de protecție la scurgeri de apă și scăpări de gaz cu notificări push, sirene de alarmă și închidere mecanică de siguranță.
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
          
          {/* SECTIUNEA 1: SENZORII ANTI-INUNDAȚIE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Droplets className="text-blue-500 stroke-[2.5]" size={22} />
              1. Senzorii de Inundație + Robinetul Inteligent (Robovalva)
            </h2>
            <p className="font-medium text-zinc-600">
              Senzorii de apă funcționează pe baza a doi pini metalici la baza lor. Când apa atinge ambii pini, circuitul electric se închide și declanșează instantaneu alerta.
            </p>

            <div className="p-5 rounded-3xl bg-blue-500/10 border border-blue-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                <ShieldCheck size={16} /> Pasul Decisiv: Robinetul cu Motor (Robovalva Zigbee/Wi-Fi)
              </span>
              <p className="text-xs sm:text-sm font-semibold text-blue-950 leading-relaxed">
                A primi o notificare pe telefon că ai inundație în timp ce ești la 50 km de casă nu te ajută dacă nu poți opri apa. Robovalva este un braț mecanic inteligent care se montează peste robinetul principal de apă și îl rotește automat la 90 de grade în momentul în care senzorul detectează umezeală.
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider mb-2">Unde se plasează senzorii de apă:</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Sub mașina de spălat rufe / vase:</strong> Principalele surse de furtunuri sparte.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Sub chiuvetă / masca de baie:</strong> Unde racordurile flexibile pot ceda sub presiune.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Lângă centrala termică sau boiler:</strong> Zone de presiune mare și supape de siguranță.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: SENZORII DE GAZ ȘI FUM */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Flame className="text-rose-500 stroke-[2.5]" size={22} />
              2. Senzorii de Gaz (CH4/GPL) și Detectoarele de Fum
            </h2>
            <p className="font-medium text-zinc-600">
              Senzorii de protecție la incendiu și gaz au cerințe speciale de montaj din cauza densității gazelor și a fizicii fumului.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                  <Wind size={16} /> Detectoare de Gaz (Metan)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                  Gazul metan este mai ușor decât aerul și urcă. Detectorul de gaz trebuie montat <strong>la 30-50 cm sub tavan</strong>, la maxim 1.5m distanță de aragaz sau centrală. Integrat cu o electrovalvă de gaz, sistează alimentarea din doza exterioară.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-600 flex items-center gap-1.5">
                  <Siren size={16} /> Detectoare de Fum / Monoxid de Carbon
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                  Se montează <strong>pe tavan, în centrul camerei</strong> (dormitoare, holuri, sufragerie). Când detectează fum, pe lângă alarma sonoră proprie, comandă aprinderea tuturor luminilor din casă la 100% pentru o evacuare rapidă pe timp de noapte.
                </p>
              </div>
            </div>
          </div>

          {/* TABEL COMPARATIV COMPLET */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Ghid de Protecție Totală</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Tip Senzor</th>
                    <th className="py-3 px-2">Locație Ideală</th>
                    <th className="py-3 px-2">Acțiune Automatizată (Trigger)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-bold text-blue-600">Senzor Inundație</td>
                    <td className="py-3 px-2">Podea: Baie, Bucătărie, Boiler</td>
                    <td className="py-3 px-2">Închide robovalva de apă + notificare de urgență.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-rose-600">Senzor Gaz (Metan)</td>
                    <td className="py-3 px-2">Perete sus (30 cm de tavan) lângă centrală</td>
                    <td className="py-3 px-2">Tasează gazul, pornește hota/ventilația, trimite sirenă.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-amber-600">Senzor Fum / CO</td>
                    <td className="py-3 px-2">Tavan: Holuri, Dormitoare</td>
                    <td className="py-3 px-2">Aprinde luminile de evacuare, deblochează ușile smart.</td>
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
                <h4 className="text-xs font-black text-zinc-950">Ce se întâmplă dacă pică internetul când apare o scurgere?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Dacă folosești un <strong>Hub Zigbee cu automatizări locale</strong> (ex: Aqara, Home Assistant), regula "Dacă senzorul simte apă = Închide robovalva" rula direct în rețeaua locală, FĂRĂ să depindă de conexiunea la internet sau de cloud.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Cât de des trebuie schimbate bateriile senzorilor?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Senzorii Zigbee de inundație și fum au un consum infim în stare de veghe. Bateriile de tip CR2032 sau CR123A rezistă de regulă între 2 și 3 ani, iar aplicația te anunță când bateria scade sub 15%.
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <Zap size={18} />
              Verdictul Reznex:
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              Senzorii de protecție sunt singurele gadgeturi smart care își scot investiția de 100 de ori la prima lor utilizare. Un kit de 200-300 lei cu senzor de apă și robovalvă te poate salva de la pagube de mii de euro cauzate de o inundație.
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
            href="/smarthome/siguranta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Senzori de ușă, Clanțe Smart și Camere</h4>
          </div>

          <Link
            href="/smarthome/securitate-smart-home"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 07</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}