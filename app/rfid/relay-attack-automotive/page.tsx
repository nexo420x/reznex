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
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Radio,
  Key,
  ShieldCheck,
  Car,
  Wifi,
  RadioTower,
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

// ─── Pagina Lecției 7 ────────────────────────────────────────────────────────

export default function Lesson7Page() {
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
              Lecția 07
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Protecție Practică
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>7 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Atacul Relay pe Mașini Keyless Go
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "Doi hoți folosesc două stații radio ca să prelungească vocea cheii tale din casă până la mașina din parcare."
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
            Înțelegi atacurile de tip amplificarea de semnal și de ce funcționează husele Faraday.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Principiul de funcționare al sistemelor Keyless Entry și Keyless Go.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Anatomia atacului Relay: Emițătorul de lângă casă și Receptorul de lângă mașină.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>De ce atacatorii nu au nevoie să spargă criptografia cheii.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Soluții de protecție: huse Faraday, senzor de mișcare în cheie și tehnologia UWB.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Imaginează-ți următoarea scenă surprinsă frecvent pe camerele de supraveghere: o mașină premium este parcată în fața unei case. Un individ se apropie de ușa mașinii ținând o geantă, în timp ce un altul stă lângă ușa de la intrarea casei cu un dispozitiv similar. În 5 secunde, mașina clipește din faruri, se descuie, pornește din buton și pleacă, fără să declanșeze vreo alarmă și fără ca geamurile sau încuietorile să fie atinse.
            </p>
            <p>
              Acesta este <span>Atacul Relay</span> (sau amplificarea de semnal), una dintre cele mai răspândite metode folosite pentru furtul vehiculelor dotate cu sisteme Keyless Go.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Car className="h-5 w-5 text-amber-500" />
              <span>1. Cum funcționează normal sistemul Keyless Go?</span>
            </h2>

            <p>
              La o mașină modernă, nu mai trebuie să apeși pe butonul cheii pentru a o descuia. Când pui mâna pe mânerul ușii, mașina emite un semnal radio pe frecvență joasă (de obicei <span>125 kHz</span>) pe o rază mică, de aproximativ 1-2 metri.
            </p>

            <p>
              Dacă cheia se află în buzunarul tău, ea recepționează semnalul și răspunde instant pe o frecvență înaltă (de obicei <span>433 MHz</span> sau <span>868 MHz</span>) cu un cod criptat. Mașina verifică codul și descuie ușile. Totul se întâmplă în fracțiuni de secundă, presupunând că tu te afli fizic lângă vehicul.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700">
                <Key className="h-4 w-4" />
                <span>Ipoteza de securitate greșită</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Producătorii au presupus că, dacă mașina aude răspunsul cheii, înseamnă automat că proprietarul este chiar lângă mașină. Atacul Relay exploatează tocmai această presupunere legată de distanță.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <RadioTower className="h-5 w-5 text-amber-500" />
              <span>2. Mecanismul Atacului Relay: Puntea Radio</span>
            </h2>

            <p>
              Marea problemă este că hoții <span>nu încearcă să spargă cifrul criptografic</span> al cheii. Ei doar păcălesc mașina și cheia să creadă că sunt una lângă cealaltă, deși le despart zeci de metri și câțiva pereți.
            </p>

            <p>
              Atacul necesită doi operatori și două dispozitive radio numite transpondere:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider">
                  <Radio className="h-4 w-4 text-amber-600" />
                  <span>Atacatorul 1 (Lângă Mașină)</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  Atinge mânerul ușii. Mașina emite cererea de 125 kHz. Dispozitivul atacatorului captează semnalul, îl amplifică și îl retransmite prin unde radio de mare putere către complice.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Wifi className="h-4 w-4" />
                  <span>Atacatorul 2 (Lângă Casă)</span>
                </div>
                <p className="text-xs font-medium text-zinc-700">
                  Proiectează semnalul amplificat prin ușa sau geamul casei. Cheia aflată pe cuier sau pe masă recepționează semnalul, crede că e lângă mașină și răspunde. Răspunsul este retrimis înapoi la mașină.
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>3. De ce pornește motorul și mașina poate fi condusă?</span>
            </h2>

            <p>
              Odată ușile deblocate, atacatorul intră în mașină și apasă butonul Start/Stop. Procesul de relay se repetă pentru verificarea pornirii motorului.
            </p>

            <p>
              Din motive de siguranță rutieră (de exemplu, dacă bateria cheii moare în timp ce conduci pe autostradă), mașinile sunt proiectate să <span>nu oprească motorul</span> în mers dacă pierd semnalul cheii. Pe bord va apărea doar un avertisment (Key Not Detected), dar vehiculul poate fi condus până când este oprit manual.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Cum funcționează o husă Faraday?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                O husă sau o cutie Faraday contine o plasă din țesătură metalică conductoare (cum ar fi cuprul sau nichelul) care creează o cușcă electromagnetică. Aceasta blochează complet trecerea undelor radio în ambele sensuri, făcând cheia invizibilă pentru orice amplificator de semnal.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-amber-500" />
              <span>4. Cum se apără producătorii și ce poți face tu?</span>
            </h2>

            <p>
              Atât industria auto, cât și proprietarii au adoptat măsuri pentru a contracara acest tip de vulnerabilitate:
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200/80 p-4 rounded-2xl text-xs sm:text-sm font-semibold text-zinc-800">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Senzori de mișcare în cheie:</strong> Cheile moderne intră în modul sleep dacă nu sunt mișcate timp de 2-3 minute. Dacă cheia stă pe cuier, ea nu mai răspunde la niciun semnal radio.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Tehnologia UWB (Ultra-Wideband):</strong> Modelele noi folosesc măsurarea timpului de zbor al undelor radio (Time-of-Flight). Mașina măsoară nanosecundele în care circulă semnalul și își dă seama dacă cheia este la 1 metru sau dacă semnalul a fost întârziat prin amplificare.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Dezactivarea Keyless din meniu:</strong> Multe vehicule permit oprirea funcției Keyless Entry din setările de pe ecranul central sau printr-o combinație de taste de pe cheie.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Păstrarea cheii în husă ecranată:</strong> Depozitarea cheii de rezervă și a celei principale în huse ecranate Faraday atunci când ești acasă.</span>
              </li>
            </ul>
          </section>

          {/* CASATĂ AVERTISMENT / LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>Avertisment Legal</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
              Deținerea, fabricarea sau utilizarea neautorizată de echipamente destinate interceptării și retransmiterii semnalelor de acces auto reprezintă infracțiuni penale grave privind furtul calificat și operarea de dispozitive ilegale.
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
                <span>Atacul Relay nu sparge codul criptat, ci <span>amplifică și prelungește semnalul</span> radio dintre mașină și cheie.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Mașina este păcălită să creadă că proprietarul se află chiar lângă ușă.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>O <span>husă Faraday</span> blochează complet undele radio, oprind încercările de amplificare.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Sistemele moderne contracarează atacul prin chei cu senzori de mișcare și tehnologie de măsurare a distanței <span>UWB</span>.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/nfc-plati-telefon"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 06
          </Link>

          <Link
            href="/rfid/desfire-ultralight-securitate"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 08: Mifare DESFire: Securitatea Modernă</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}