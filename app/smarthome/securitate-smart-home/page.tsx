"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  KeyRound,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  Lock,
  DoorOpen,
  Camera,
  ShieldCheck,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  Wrench,
  BellRing,
  UserCheck,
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

export default function SecuritateSmartHomeLesson() {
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
              <KeyRound size={12} className="text-[#facc15]" />
              Siguranță & Protecție
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 7 minute de citit
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-900 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              Nivel: Intermediar
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Senzori de ușă, Clanțe Smart și Camere
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Transformă securitatea locuinței într-un sistem activ: monitorizează intrările, oferă acces temporar fără chei fizice și configurează alarme inteligente.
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
                "Paznicul virtual care încuie ușa automat când pleci și te anunță dacă un geam a rămas deschis."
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
            Setezi modul 'Plecat de Acasă' și controlezi accesul în locuință direct de pe telefon.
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
          
          {/* SECTIUNEA 1: SENZORII DE CONTACT */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <DoorOpen className="text-amber-500 stroke-[2.5]" size={22} />
              1. Senzorii de Contact Magnetici (Uși & Geamuri)
            </h2>
            <p className="font-medium text-zinc-600">
              Senzorii de contact folosesc un magnet reed interschimbabil. Când cele două piese se depărtează (ușa sau geamul se deschide), starea senzorului se schimbă din "Închis" în "Deschis".
            </p>

            <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <BellRing size={16} /> Automatizări Esențiale cu Senzori de Ușă:
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Verificare la plecare:</strong> Primesti o notificare push dacă ai plecat de acasă și un geam a rămas deschis.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Lumină pe hol la intrare:</strong> Deschiderea ușii de la intrare seara aprinde automat lumina pe hol pentru 2 minute.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: CLANȚE ȘI ÎNCUIETORI SMART */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Lock className="text-emerald-600 stroke-[2.5]" size={22} />
              2. Încuietori Inteligențe & Yale Biometrice
            </h2>
            <p className="font-medium text-zinc-600">
              Uită de cheile pierdute. O yală smart (precum Yale Linus, Nuki sau Aqara U200) se instalează peste cilindrul existent sau îl înlocuiește direct, adăugând metode multiple de deblocare.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-1">
                <span className="text-xs font-black uppercase text-zinc-900 flex items-center gap-1">
                  <UserCheck size={14} className="text-emerald-600" /> Amprentă / Cod PIN
                </span>
                <p className="text-xs text-zinc-600 font-medium">
                  Acces rapid pentru membrii familiei sau coduri temporare valabile 2 ore pentru curieri/oaspeți.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-1">
                <span className="text-xs font-black uppercase text-zinc-900 flex items-center gap-1">
                  <Zap size={14} className="text-amber-500" /> Auto-Unlock
                </span>
                <p className="text-xs text-zinc-600 font-medium">
                  Ușa se descuie automat prin Bluetooth pe măsură ce te apropie de ea cu cumpărăturile în mână.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-1">
                <span className="text-xs font-black uppercase text-zinc-900 flex items-center gap-1">
                  <ShieldCheck size={14} className="text-blue-600" /> Auto-Lock
                </span>
                <p className="text-xs text-zinc-600 font-medium">
                  La 30 de secunde după ce ușa s-a închis, zăvorul se încuie automat pentru siguranță deplină.
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 3: CAMERE INTELIGENTE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Camera className="text-indigo-600 stroke-[2.5]" size={22} />
              3. Camere Video cu Detecție AI
            </h2>
            <p className="font-medium text-zinc-600">
              Camerele smart moderne nu mai trimit alarme false declanșate de insecte sau umbre. Algoritmii AI locali disting între oameni, animale de companie și vehicule.
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Zap size={16} /> Modul 'Plecat de Acasă' (Armare Sistem):
              </span>
              <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
                Când ultimul membru al familiei părăsește zona casei (prin Geofencing), sistemul activează camerele, trece senzorii în modul alarmă și descuie ușa doar la identificarea membrilor familiari.
              </p>
            </div>
          </div>

          {/* TABEL COMPARATIV COMPONENTE */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Echipamente de Securitate Smart</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Dispozitiv</th>
                    <th className="py-3 px-2">Rol Principal</th>
                    <th className="py-3 px-2">Producători Recomandați</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Senzor Magnet Contact</td>
                    <td className="py-3 px-2">Monitorizare deschidere uși / ferestre</td>
                    <td className="py-3 px-2 font-bold text-amber-600">Aqara, Sonoff, Tapo</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Yală Smart / Clanță Biometrică</td>
                    <td className="py-3 px-2">Control acces fără chei & blocare automată</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Nuki, Yale, Aqara</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Camere Wi-Fi / PoE cu AI</td>
                    <td className="py-3 px-2">Supraveghere video și detecție persoane</td>
                    <td className="py-3 px-2 font-bold text-blue-600">Reolink, Eufy, Tapo</td>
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
                <h4 className="text-xs font-black text-zinc-950">Ce se întâmplă dacă se termină bateria la yala inteligentă?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Aplicația te avertizează cu câteva săptămâni înainte când bateria scade sub 20%. Dacă ignorate avertismentele, majoritatea yalelor au un port USB-C extern pentru alimentare de urgență cu o baterie externă sau permit deblocarea fizică cu o cheie clasică.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Sunt sigure încuietorile smart împotriva hackerilor?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Mărcile de top folosesc criptare de nivel bancar (AES-128 / AES-256 bits), similară rețelelor financiare. Din punct de vedere mecanic, securitatea fizică depinde de calitatea cilindrului pe care îl montezi.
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
              Securitatea smart oferă liniște sufletească. Un pachet simplu alcătuit dintr-o yală inteligentă și senzori magnetici pe ușile principale elimină grija cheilor uitate și asigură blocarea automată a casei când ești plecat.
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
            <h4 className="text-sm font-extrabold text-zinc-950">Termostate Inteligente & Facturi Mai Mici</h4>
          </div>

          <Link
            href="/smarthome/termostate-si-climatizare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 08</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}