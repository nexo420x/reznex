"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Wifi,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Share2,
  Layers,
  ChevronRight,
  Router,
  Zap,
  ShieldCheck,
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
    transition: { staggerChildren: 0.1 },
  },
};

export default function WifiZigbeeLesson() {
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
              <Wifi size={12} className="text-[#facc15]" />
              Lecția 02 • Concepte De Bază
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 6 minute de citit
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Wi-Fi, Zigbee sau Matter: Cum alegi?
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Află cum comunică dispozitivele între ele și de ce cumpărarea exclusivă a senzorilor Wi-Fi îți poate bloca routerul din casă.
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
                Limbajul Dispozitivelor pe Scurt
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug">
                "Wi-Fi este ca un TIR de mare tonaj: transportă streaming 4K și fișiere mari. Zigbee este ca o flotă de scutere electrice: transportă mesaje minuscule (ex: 'ușa s-a deschis') instant, fără să aglomereze șoseaua."
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONȚINUT PRINCIPAL */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-10 text-zinc-800 text-sm sm:text-base leading-relaxed"
        >
          {/* SECTIUNEA 1: WI-FI */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Router className="text-zinc-400 stroke-[2.5]" size={22} />
              1. Dispozitivele Wi-Fi (Ușor de început, dar greu de extins)
            </h2>
            <p className="font-medium text-zinc-600">
              Dispozitivele Wi-Fi se conectează direct la routerul tău de acasă. Sunt excelente pentru primii pași deoarece nu necesită niciun adaptor suplimentar (Hub/Gateway).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1">
                  <CheckCircle2 size={14} /> Avantaje Wi-Fi
                </span>
                <p className="text-xs font-semibold text-zinc-700">
                  Preț mic, configurare rapidă din telefon, nu ai nevoie de echipamente în plus.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-rose-900 flex items-center gap-1">
                  <AlertTriangle size={14} /> Dezavantaje Wi-Fi
                </span>
                <p className="text-xs font-semibold text-zinc-700">
                  Când depășești 20-30 de dispozitive, routerul începe să blocheze conexiunea la Netflix sau laptop. Consumă multă energie (nu există senzori pe baterii durabili pe Wi-Fi).
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: ZIGBEE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Radio className="text-zinc-400 stroke-[2.5]" size={22} />
              2. Zigbee (Standardul de aur pentru senzori și stabilitate)
            </h2>
            <p className="font-medium text-zinc-600">
              Zigbee folosește o rețea de tip <strong>Mesh (Pânză de păianjen)</strong>. Fiecare dispozitiv conectat la priză (becuri, prize inteligente) funcționează ca un repetor de semnal, dând informația mai departe până la Hub-ul central.
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Share2 size={16} /> De ce este Zigbee superior pentru o casă întreagă?
              </span>
              <ul className="space-y-2 text-xs font-semibold text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0" />
                  <strong>Consum infim de energie:</strong> Bateriile senzorilor de mișcare sau geam pot ține până la 2-3 ani.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0" />
                  <strong>Rețea mai puternică cu fiecare gadget adăugat:</strong> Dacă un senzor e prea departe de Hub, trimite semnalul prin cel mai apropiat bec.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0" />
                  <strong>Nu încarcă Wi-Fi-ul:</strong> Routerul tău rămâne liber pentru telefoane, TV și muncă.
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 3: MATTER & THREAD */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Layers className="text-zinc-400 stroke-[2.5]" size={22} />
              3. Matter & Thread (Viitorul universului Smart Home)
            </h2>
            <p className="font-medium text-zinc-600">
              Până acum, brandurile vorbeau "limbi diferite" (un bec Apple nu funcționa nativ cu o priză Google sau Tuya). <strong>Matter</strong> este noul limbaj universal creat împreună de Apple, Google, Amazon și Samsung pentru ca toate echipamentele să funcționeze direct între ele.
            </p>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Ghid Rapid de Decizie</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Protocol</th>
                    <th className="py-3 px-2">Nivel Energie</th>
                    <th className="py-3 px-2">Necesită Hub?</th>
                    <th className="py-3 px-2">Ideal Pentru</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Wi-Fi</td>
                    <td className="py-3 px-2 text-rose-600 font-bold">Mare</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">NU</td>
                    <td className="py-3 px-2">Camere video, prize unice, TV</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Zigbee</td>
                    <td className="py-3 px-2 text-emerald-600 font-bold">Mici (Baterii)</td>
                    <td className="py-3 px-2 font-bold text-amber-600">DA (Hub Zigbee)</td>
                    <td className="py-3 px-2">Senzori, întrerupătoare, becuri multe</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Matter / Thread</td>
                    <td className="py-3 px-2 text-emerald-600 font-bold">Foarte Mic</td>
                    <td className="py-3 px-2 font-bold text-amber-600">DA (Border Router)</td>
                    <td className="py-3 px-2">Echipamente de generație nouă cross-platform</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-950 space-y-3">
            <h3 className="text-base font-black flex items-center gap-2">
              <Zap className="text-amber-600 shrink-0" size={18} />
              Recomandarea Reznex pentru Început:
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              Dacă vrei doar o priză sau un bec, cumpără varianta <strong>Wi-Fi</strong>. Dacă vrei o casă întreagă cu senzori pe ușă, mișcare și întrerupătoare fără întârzieri, investește de la început într-un <strong>Hub Zigbee</strong> sau un sistem compatibil <strong>Matter</strong>.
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
            href="/smarthome/introducere"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Becuri, Benzi LED și Întrerupătoare Smart</h4>
          </div>

          <Link
            href="/smarthome/iluminat-inteligent"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 03</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}