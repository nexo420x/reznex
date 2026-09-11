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
  AlertTriangle,
  Lightbulb,
  Key,
  CheckCircle2,
  HelpCircle,
  Terminal,
  ShieldAlert,
  Lock,
  Layers,
  Code2,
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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-amber-500/10 blur-[160px] rounded-full" />
    </div>
  );
}

// ─── Pagina Lecției 4 ────────────────────────────────────────────────────────

export default function Lesson4Page() {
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
              Lecția 04
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Criptografie & Exploatare
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>8 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Mifare Classic & Atacul Nested/DarkSide
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "Un seif cu un cifru vechi unde poți ghici combinația ascultând ticăitul mecanismului."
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
            <span>Ce înveți din asta:</span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
            Descoperi cum se sparg cheile Crypto1 utilizând vulnerabilitățile din RNG și autentificarea Mifare Classic.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Arhitectura memoriei Mifare Classic (Sectoare, Blocuri, Key A / Key B).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Criptoanaliza cifrului proprietar Crypto1.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Atacul DarkSide când nu cunoști nicio cheie de acces.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Atacul Nested când cunoști deja o cheie dintr-un sector.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Spre deosebire de cartelele ieftine de 125kHz care își strigă codul în gura mare, cardurile <span>Mifare Classic (13.56MHz)</span> au fost concepute ca un seif digital. Memoria lor este divizată în sectoare protejate prin chei secrete.
            </p>
            <p>
              Cu toate acestea, din cauza unei cryptografii slabe create în anii '90 și menținute secretă de producători, astăzi aceste carduri pot fi sparte în câteva secunde folosind atacuri matematice avansate precum <span>DarkSide</span> și <span>Nested</span>.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>1. Structura Memoriei: Cum arată un card Mifare Classic 1K</span>
            </h2>

            <p>
              Un card Mifare Classic 1K are o capacitate de stocare de 1024 octeți, împărțită în <span>16 sectoare</span>. Fiecare sector conține 4 blocuri de date, iar ultimul bloc din fiecare sector este numit <span>Sector Trailer</span>.
            </p>

            <div className="bg-zinc-900 text-white p-5 rounded-3xl space-y-3 border border-zinc-800 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-black uppercase text-amber-400">
                <Code2 className="h-4 w-4" />
                <span>Anatomia unui Sector Trailer</span>
              </div>
              <p className="text-zinc-300">
                Fiecare Sector Trailer conține două chei de acces de 48 de biți și permisiunile de citire/scriere:
              </p>
              <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-center bg-black/50 p-3 rounded-xl border border-zinc-800">
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40">
                  Key A (6 bytes)
                </div>
                <div className="p-2 bg-zinc-800 text-zinc-300 rounded border border-zinc-700">
                  Access Bits (4 bytes)
                </div>
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40">
                  Key B (6 bytes)
                </div>
              </div>
            </div>

            <p>
              Pentru a citi sau scrie date într-un sector, cititorul trebuie mai întâi să se autentifice cu <span>Key A</span> sau <span>Key B</span> folosind algoritmul criptografic <span>Crypto1</span>.
            </p>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-500" />
              <span>2. Călcâiul lui Ahile: Algoritmul Crypto1 și Pseudo-RNG Slăbit</span>
            </h2>

            <p>
              Algoritmul <span>Crypto1</span> este un cifru pe flux de 48 de biți. Securitatea lui s-a prăbușit din două motive majore:
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200/80 p-4 rounded-2xl text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Generatoare de numere aleatorii previzibile (PRNG):</strong> Când cipul trimite un număr "aleatoriu" (nonce) în timpul autentificării, valoarea acestuia depinde strict de timpul trecut de la pornirea cipului.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Scurgeri de informație prin erori:</strong> Dacă cititorul trimite un cod incorect, cipul răspunde cu mesaje de eroare specifice (NACK) care trădează starea internă a cifrului.</span>
              </li>
            </ul>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              <span>3. Atacul DarkSide: Când nu cunoști nicio cheie</span>
            </h2>

            <p>
              Atacul <span>DarkSide</span> se folosește atunci când nu cunoști nicio cheie de acces pentru niciun sector din card.
            </p>

            <p>
              Dispozitivul de atac (ex: Proxmark3 sau Flipper Zero) trimite încercări repetate de autentificare către un sector, exploatând răspunsurile rapide NACK emise de cip când ghicește parțial starea cifrului.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Cum funcționează DarkSide pe înțelesul tuturor</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Este ca și cum ai încerca să deschizi un seif, iar la fiecare cifră rotită greșit, broasca scoate un sunet diferit dacă te-ai apropiat de combinația corectă. Ascultând aceste "sunete" (răspunsuri NACK), un algoritm deduce prima cheie validă în doar câteva minute.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Unlock className="h-5 w-5 text-amber-500" />
              <span>4. Atacul Nested (Cuibărit): Eficiență în câteva secunde</span>
            </h2>

            <p>
              Dacă ai obținut deja cel puțin o cheie validă (de exemplu prin atacul DarkSide, dintr-un dicționar de chei implicite precum <span>FFFFFFFFFFFF</span> sau prin citirea unui sector neprotejat), poți executa atacul <span>Nested</span>.
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Autentificarea Cunoscută:</strong>
                  <span className="text-zinc-300">Atacatorul se autentifică mai întâi în sectorul cu cheia cunoscută. Cifrul Crypto1 este acum activat și sincronizat.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Tranziția la Sectorul Țintă (Nested Auth):</strong>
                  <span className="text-zinc-300">Fără a închide sesiunea, atacatorul cere o nouă autentificare către un sector necunoscut. Pentru că PRNG-ul este previzibil, se poate calcula exact ce număr va genera cipul.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Deducerea Cheii:</strong>
                  <span className="text-zinc-300">Matematica din spatele cifrului redus la o stivă restrânsă de posibilități permite aflarea cheii sectorului țintă în mai puțin de 2 secunde.</span>
                </div>
              </li>
            </ol>
          </section>

          {/* CASATĂ AVERTISMENT LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>Atenție / Legal</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
              Analiza criptografică și testarea sistemelor de acces proprii au scop strict educațional și de audit de securitate. Spargerea neautorizată a cheilor de acces pentru carduri de terți încalcă legislația privind securitatea cibernetică și drepturile de proprietate.
            </p>
          </div>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 border border-zinc-200/80 p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>Recapitulare rapidă (Ce ai reținut):</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><strong>Mifare Classic 1K</strong> stochează datele în 16 sectoare protejate prin cheile Crypto1.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><strong>Atacul DarkSide</strong> sparge prima cheie atunci când nu se cunoaște nicio cheie din card, exploatând erorile NACK și un PRNG slab.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><strong>Atacul Nested</strong> folosește o cheie deja cunoscută pentru a afla instantaneu toate celelalte chei din memoria cardului.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Din cauza acestor vulnerabilități criptografice, tehnologia Mifare Classic este considerată complet nesigură astăzi.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/clonare-interfon-125khz"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 03
          </Link>

          <Link
            href="/rfid/flipper-zero-rfid"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 05: Flipper Zero</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}