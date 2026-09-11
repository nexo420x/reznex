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
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Terminal,
  Smartphone,
  HardDrive,
  Activity,
  Layers,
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

// ─── Pagina Lecției 5 ────────────────────────────────────────────────────────

export default function Lesson5Page() {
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
              Lecția 05
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Clonare & Atacuri
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>6 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Flipper Zero & Hardware-ul RFID Portabil
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "Un briceag elvețian digital capabil să citească, să emuleze și să scrie semnale de înaltă și joasă frecvență."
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
            Înțelegi modul de emulare RFID/NFC, salvarea dump-urilor de date și capturarea de date din zbor.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Sistemul dublu de antene RFID (125kHz LF și 13.56MHz HF) integrat în Flipper.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Mecanismul intern de emulare active-load modulation.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Cum se creează, salvează și editează dump-urile de date (.rfid / .nfc).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Comparația dintre Flipper Zero, Proxmark3 și clonatoarele portabile ieftine.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Până nu demult, pentru a analiza sau emula semnale radio de acces aveai nevoie de plăci de dezvoltare voluminoase, antene externe lipite cu flori și laptopuri conectate prin cabluri USB. Dispozitivele moderne portabile, în frunte cu <span>Flipper Zero</span>, au schimbat complet regulile jocului.
            </p>
            <p>
              Acest mic gadget integrează într-o singură carcasă din plastic cititoare, emițătoare și emulatoare pentru ambele frecvențe majore RFID, permițând auditul rapid al sistemelor de control acces direct pe teren.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>1. Arhitectura Hardware: Antena Duală</span>
            </h2>

            <p>
              Unul dintre cele mai impresionante aspecte inginerești ale Flipper Zero este modul în care combină două antene complet diferite sub același ecran:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Radio className="h-4 w-4" />
                  <span>Antena 125kHz (LF RFID)</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  O bobină de inductanță mare plasată în partea de jos a carcasei. Poate citi și emula chip-uri precum EM4100, HID Prox sau Indala prin comutarea sarcinii electrice.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Smartphone className="h-4 w-4" />
                  <span>Antena 13.56MHz (NFC / HF)</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  O antenă de tip PCB integrată pe placa de bază, controlată de un cip dedicat ST25R3916. Poate comunica cu carduri Mifare, NTAG, Ultralight și chiar telefoane.
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Activity className="h-5 w-5 text-amber-500" />
              <span>2. Cum funcționează Emularea în Timp Real?</span>
            </h2>

            <p>
              Când selectezi opțiunea <span>Emulate</span> pe Flipper Zero, dispozitivul oprește funcția de cititor și își transformă circuitele interne pentru a pretinde că este o cartelă pasivă.
            </p>

            <p>
              Când îl apropii de cititorul de pe perete, energia transmisă de cititor alimentează antena Flipper-ului. Microcontroller-ul intern (STM32) detectează semnalul de sincronizare și își modifică rapid impedanța antenei.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Ce este un "Dump" de date?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Un fișier salvat pe cardul microSD al Flipper-ului (cu extensia .rfid sau .nfc) ce conține hexadecimalele exacte ale cartelei originale (UID, blocuri de memorie, chei de acces). Acest fișier poate fi trimis prietenilor, modificat pe calculator sau scris pe o cartelă fizică nouă.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Terminal className="h-5 w-5 text-amber-500" />
              <span>3. Fluxul de Lucru: De la Citire la Emulare</span>
            </h2>

            <p>
              Utilizarea Flipper-ului pentru analiza unei cartele de acces urmează un traseu foarte intuitiv:
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Detectarea Frecvenței (Read):</strong>
                  <span className="text-zinc-300">Apropii cartela de spatele dispozitivului. Flipper testează automat dacă este un semnal de 125kHz sau 13.56MHz și extrage UID-ul în câteva milisecunde.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Atacul pe Dicționar / Criptoanaliză (NFC):</strong>
                  <span className="text-zinc-300">În cazul cardurilor Mifare Classic, Flipper rulează automat o listă internă de chei cunoscute pentru a decoda sectoarele protejate direct pe ecran.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Salvarea și Emularea (Save & Emulate):</strong>
                  <span className="text-zinc-300">Salvezi fișierul cu un nume descriptiv (ex: "Interfon_Apartament") și apeși Emulate. În acel moment, Flipper Zero înlocuiește plasticul fizic.</span>
                </div>
              </li>
            </ol>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-amber-500" />
              <span>4. Flipper Zero vs. Proxmark3: Când ai nevoie de artilerie grea?</span>
            </h2>

            <p>
              Deși Flipper Zero este ideal pentru portabilitate și sarcini rapide, el nu înlocuiește complet instrumentele folosite de specialiștii în securitate cibernetică:
            </p>

            <div className="p-5 rounded-3xl bg-zinc-100 border border-zinc-200/80 space-y-3 text-xs sm:text-sm font-medium">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                <span className="font-black text-zinc-950">Dispozitiv</span>
                <span className="font-black text-zinc-950">Puncte Forte</span>
                <span className="font-black text-zinc-950">Puncte Slabe</span>
              </div>
              
              <div className="flex items-center justify-between py-1 border-b border-zinc-200/60">
                <span className="font-bold text-amber-700">Flipper Zero</span>
                <span className="text-zinc-600">Portabil, ecran autonom, emulare ușoară</span>
                <span className="text-zinc-500">Putere limitată pentru atacuri complexe</span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-zinc-200/60">
                <span className="font-bold text-zinc-900">Proxmark3 Easy/RDV4</span>
                <span className="text-zinc-600">Snoop de semnal, atacuri avansate de decriptare</span>
                <span className="text-zinc-500">Necesită PC / Terminal, fără baterie</span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="font-bold text-zinc-700">Clonatoare Chinezești</span>
                <span className="text-zinc-600">Extrem de ieftine (50 lei), simplu de folosit</span>
                <span className="text-zinc-500">Suportă doar 125kHz necriptat, zero analiză</span>
              </div>
            </div>
          </section>

          {/* CASATĂ AVERTISMENT LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>Atenție / Legal</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
              Utilizarea dispozitivelor hardware precum Flipper Zero pentru auditarea propriilor sisteme sau învățare este legală. Interceptarea semnalelor radio, copierea sau emularea cardurilor de acces aparținând altor persoane fără permisiune scrisă constituie infracțiune penală.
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
                <span><span>Flipper Zero</span> integrează antene duale pentru frecvențele de 125kHz (LF) și 13.56MHz (HF/NFC).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><span>Emularea</span> permite dispozitivului să se comporte exact ca o cartelă fizică în fața cititorului.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Datele citite pot fi salvate sub formă de <span>dump-uri</span> pe cardul SD pentru analiză ulterioară sau clonare.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Deși foarte practical, Flipper Zero nu înlocuiește complet instrumentele dedicate precum Proxmark3 pentru analiza criptografică avansată.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/mifare-classic-vulnerabilitati"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 04
          </Link>

          <Link
            href="/rfid/nfc-plati-telefon"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 06: Securitatea NFC la Plățile cu Telefonul</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}