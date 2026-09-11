"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Radio,
  Cpu,
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  Zap,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Key,
  ShieldAlert,
  CheckCircle2,
  HelpCircle,
  Activity,
  Layers,
  Repeat,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații ────────────────────────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

// ─── Background Logo Reznex ──────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 140, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      {/* Glow Auriu Metalizat */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-amber-500/10 blur-[160px] rounded-full" />
    </div>
  );
}

// ─── Pagina Lecției 2 ────────────────────────────────────────────────────────

export default function Lesson2Page() {
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-amber-500 selection:text-white relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <div className="mb-6">
          <Link
            href="/rfid"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors bg-white/80 border border-zinc-200/80 px-3.5 py-2 rounded-full shadow-xs"
          >
            <ChevronLeft size={14} />
            <span>Înapoi la toate lecțiile RFID</span>
          </Link>
        </div>

        {/* HEADER LECȚIE */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="space-y-4 mb-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-zinc-950 px-3 py-1 rounded-full shadow-xs">
              Lecția 02
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Fundamente Radio
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>6 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Cum funcționează o cartelă fără baterie?
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "O cartelă este un micro-sistem pasiv alimentat prin inducție magnetică – cititorul îi dă curent din aer."
          </p>
        </motion.header>

        {/* BOX WHAT YOU LEARN */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-zinc-950 text-white p-6 mb-10 border border-zinc-800 shadow-xl space-y-3 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-400 tracking-wider">
            <Unlock className="h-4 w-4 stroke-[2.5]" />
            <span>Ce înveți în lecția asta:</span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Cum ajunge curentul din aer direct în cipul cartellei tale.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Anatomia fizică: bobina de cupru și micro-siliciul invizibil.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Ce este Modulația de Sarcină (cum vorbește cipul înapoi).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>De ce se strică cartelele când le îndoi sau le găurești.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Ai tăiat vreodată o cartelă veche de interfon sau ai analizat-o la o lumină puternică? Dacă te-ai întrebat cum de un bucată de plastic subțire, fără nicio baterie sau priză, reușește să aprindă un ecran și să deschidă o ușă grea de bloc — răspunsul se află într-un principiu fizic vechi de peste 100 de ani.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              <span>1. Magia din aer: Inducția Electromagnetică</span>
            </h2>

            <p>
              Cartela ta este un dispozitiv pasiv (nu are sursă proprie de energie). Ca să funcționeze, ea trebuie să primească "mâncare" direct de la cititorul de pe perete.
            </p>

            <p>
              Când apropii cartela, cititorul emite constant un câmp magnetic alternativ. În secunda în care antena de cupru din interiorul cartelei trece prin acest câmp, în ea se generează un curent electric minuscul.
            </p>

            <p>
              Gândește-te la asta ca la încărcarea wireless a telefonului, dar la o scară de o mie de ori mai mică: cititorul își "pumpează" energia direct în antenă, iar condensatorul intern din cartelă se încarcă în câteva milisecunde.
            </p>

            {/* CASATĂ TERMEN CHEIE */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700">
                <Key className="h-4 w-4" />
                <span>Termen cheie: Tag Pasiv</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Un cip RFID fără baterie care stă complet oprit (fără energie) până când intră în câmpul electromagnetic al unui cititor activ.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>2. Ce se află cu adevărat în interiorul bucății de plastic?</span>
            </h2>

            <p>
              Dacă spargi un card sau un breloc de interfon, nu vei găsi circuite complicate sau cabluri groase. Tot sistemul este compus din doar două elemente mari și late:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Activity className="h-4 w-4" />
                  <span>1. Antena de Cupru (Bobina)</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  O serie de spire din fir ultra-subțire de cupru sau aluminiu presat care rulează pe marginea cardului. Rolul ei este să prindă undele radio și să le transforme în curent electric.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Cpu className="h-4 w-4" />
                  <span>2. Microcipul (Cipul din Siliciu)</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  Un bob de oțel/siliciu mai mic decât un bob de orez, poziționat în centru. Conține memoria cu seria cardului (UID) și procesorul minuscul de criptare.
                </p>
              </div>

            </div>

            {/* CASETA PRACTIC */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Practic: De ce nu funcționează cardurile perforate?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Dacă dai o gaură cu perforatorul într-un card de acces ca să-l pui la chei și nimerești exact firul antenei din margine, ai tăiat circuitul. Fără o buclă închisă de cupru, inducția nu mai are loc, iar cipul rămâne "mort".
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Repeat className="h-5 w-5 text-amber-500" />
              <span>3. Modulația de Sarcină: Cum răspunde cartela fără să emită semnal?</span>
            </h2>

            <p>
              Aici apare adevărata inginerie deșteaptă. Cartela nu are un emițător radio puternic ca un telefon mobil. Deci cum reușește să-i trimită cititorului codul ei de acces?
            </p>

            <p>
              Prin Modulația de Sarcină (Load Modulation).
            </p>

            <p>
              Imaginează-ți că stai într-o cameră întunecată și cineva din exterior îndreaptă o lanternă puternică spre fereastra ta. Tu nu ai o altă lanternă ca să-i răspunzi, dar ai o foaie de hârtie. Dacă miști foaia în fața geamului (obstrucționezi și eliberezi lumina), cel de afară va vedea umbre și va înțelege codul tău Morse.
            </p>

            <p>
              Exact așa face și cipul: închide și deschide rapid un mic tranzistor intern, schimbând rezistența propriului circuit. Cititorul simte această mică variație în câmpul său magnetic și o traduce în binari (`1` și `0`).
            </p>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-500" />
              <span>4. Cronologia unei citiri (Tootul se întâmplă în 10 milisecunde)</span>
            </h2>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Apropierea:</strong>
                  <span className="text-zinc-300">Apropii cartela la sub 5 cm de cititorul de interfon.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Alimentarea:</strong>
                  <span className="text-zinc-300">Câmpul magnetic induce tensiune în bobină. Cipul se trezește la viață.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Răspunsul:</strong>
                  <span className="text-zinc-300">Cipul își execută codul din memorie și variază sarcina pentru a-și trimite seria unică.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">04</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Validarea:</strong>
                  <span className="text-zinc-300">Cititorul verifică seria în baza de date și declanșează relaiul care deschide ușa.</span>
                </div>
              </li>
            </ol>
          </section>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 border border-zinc-200/80 p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>Recapitulare rapidă (Ce ai reținut):</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Cartelele pasive nu au baterie; sunt alimentate wireless prin inducție electromagnetică direct de la cititor.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Orice cartelă conține o antena de cupru și un microcip minuscul din siliciu.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Cartela vorbește înapoi prin Modulația de Sarcină — schimbându-și consumul electric pentru a trimite biți de date.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Îndoielile severe sau perforarea marginii distrug antena de cupru și fac cartela complet nefuncțională.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/introducere-rfid-nfc"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 01
          </Link>

          <Link
            href="/rfid/clonare-interfon-125khz"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 03: Anatomia Clonării (125kHz)</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}