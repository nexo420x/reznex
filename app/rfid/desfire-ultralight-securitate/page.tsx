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
  Cpu,
  Key,
  ShieldCheck,
  Lock,
  Layers,
  FileKey2,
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

// ─── Pagina Lecției 8 ────────────────────────────────────────────────────────

export default function Lesson8Page() {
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
              Lecția 08
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Protecție Practică
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>6 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Mifare DESFire: Securitatea Modernă
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "O cartelă cu un microprocesor complet ce folosește criptare AES-128 – imposibil de duplicat simplu."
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
            Înveți diferența dintre cipuri ieftine necriptate și cipurile cu criptare hardware de nivel bancar.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>De ce tehnologia DESFire înlocuiește cipurile vechi Mifare Classic.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Funcționarea criptării hardware AES-128 și 3DES direct pe cip.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Arhitectura bazată pe fișiere și aplicații separate (EV1, EV2, EV3).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Mecanismul de autentificare mutuală împotriva atacurilor de clonare și replay.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              După ce atacurile matematice au compromis complet cipurile de generație veche (cum sunt EM4100 de 125kHz și Mifare Classic de 13.56MHz), clădirile moderne de birouri, băncile și sistemele de transport au avut nevoie de o soluție care să nu mai poată fi clonată la colț de stradă.
            </p>
            <p>
              Răspunsul a fost seria <span>Mifare DESFire</span>. Această cartelă nu mai este un simplu card de memorie, ci un veritabil microcalculator pasiv, echipat cu coprocesor criptografic și un sistem de operare intern securizat.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-amber-500" />
              <span>1. De la un card de memorie la un microcalculator</span>
            </h2>

            <p>
              La un card clasic, cititorul cerea un sector, iar cipul îl trimitea dacă primea o cheie slăbită. La <span>DESFire</span>, comunicarea se schimbă radical. Cipul conține o unitate de procesare cu motor de criptare hardware capabilă să execute algoritmi standardizați la nivel internațional: <span>AES-128</span>, <span>3DES</span> și <span>DES</span>.
            </p>

            <p>
              Spre deosebire de algoritmii proprietari menținuți secreți și spărți ulterior (cum a fost Crypto1), AES-128 este un standard deschis, verificat intensiv de matematicieni din întreaga lume și considerat imposibil de spart prin forță brută în prezent.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700">
                <Key className="h-4 w-4" />
                <span>Ce înseamnă cifrul AES-128?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Advanced Encryption Standard cu cheie de 128 de biți. Numărul de combinații posibile este atât de uriaș încât nici cel mai puternic supercalculator existent nu ar putea ghici cheia într-o durată de timp utilă.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Lock className="h-5 w-5 text-amber-500" />
              <span>2. Autentificarea Mutuală: Ambele părți se verifică</span>
            </h2>

            <p>
              O vulnerabilitate majoră a cardurilor vechi era că răspundeau la orice cititor care le trimitea o cerere. DESFire folosește un proces numit <span>Autentificare Mutuală</span> (Challenge-Response bazat auf AES).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4 text-amber-600" />
                  <span>Pasul 1: Cardul verifică cititorul</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  Înainte de a transmite orice fișier sau date din memorie, cardul provoacă cititorul să dovedească că deține cheia secretă AES. Dacă cititorul e fals, comunicarea se oprește instant.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <FileKey2 className="h-4 w-4" />
                  <span>Pasul 2: Cititorul verifică cardul</span>
                </div>
                <p className="text-xs font-medium text-zinc-700">
                  Cititorul confirmă la rândul său identitatea cardului. Toate datele transmise ulterior în sesiune sunt criptate și semnate cu un cod de integritate (CMAC) împotriva modificării din zbor.
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>3. Structura de fișiere flexibilă (EV1, EV2, EV3)</span>
            </h2>

            <p>
              Numele DESFire vine de la <span>Dual Interface, DES Encryption, Fast, Innovative, Reliable and Enhanced</span>. Spre deosebire de structura rigidă pe sectoare fixe, un card DESFire funcționează ca un mic disc cu sistem de fișiere.
            </p>

            <p>
              Poți crea aplicații separate pe același card, fiecare cu propriile chei de acces. De exemplu, o singură cartelă DESFire poate conține:
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200/80 p-4 rounded-2xl text-xs sm:text-sm font-semibold text-zinc-800">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span>Aplicația 1: Accesul la turnicheții din clădirea de birouri.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span>Aplicația 2: Abonamentul pentru rețeaua de transport public local.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span>Aplicația 3: Portofelul electronic pentru cantina companiei.</span>
              </li>
            </ul>

            <p>
              Administratorul sistemului de acces din clădire nu are acces la cheile aplicației de transport public, oferind o izolare completă între servicii pe un singur cip.
            </p>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>4. Se pot clona cardurile Mifare DESFire?</span>
            </h2>

            <p>
              Răspunsul scurt din perspectivă practică este <span>NU</span>.
            </p>

            <p>
              Procesul de clonare necesită citirea cheilor secrete din memoria cipului. La un card DESFire corect configurat, cheile AES nu părăsesc niciodată cipul de siliciu. Când apropii un Flipper Zero sau un Proxmark3 de un card DESFire, acestea pot citi doar numărul de serie public (UID) sau date necriptate dacă există.
            </p>

            <p>
              Chiar dacă un dispozitiv copiază UID-ul public și îl scrie pe o cartelă chinezească, cititorul securizat va cere autentificarea mutuală AES. Fără cheia secretă din interiorul cipului, clona va fi respinsă imediat.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Greșeala comună de instalare</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Singura modalitate prin care un sistem DESFire devine vulnerabil este dacă instalatorul configurează cititorul să verifice doar UID-ul public, ignorând complet criptarea AES. În acel caz, securitatea de nivel bancar este anulată din neglijență.
              </p>
            </div>
          </section>

          {/* CASATĂ AVERTISMENT / LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>Notă de Audit</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
              Când efectuezi un audit de securitate fizică, prima verificare la un sistem cu carduri DESFire este de a confirma dacă cititorul efectuează autentificare AES-128 completă sau dacă doar citește UID-ul pasiv.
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
                <span><strong>Mifare DESFire</strong> folosește un microprocesor dedicat cu criptare hardware <span>AES-128</span>.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Folosește <span>Autentificarea Mutuală</span>, unde atât cardul, cât și cititorul își dovedesc reciproc identitatea înainte de a trimite date.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Cheile criptografice nu pot fi extrase din memoria cipului, făcând clonarea imposibilă în condiții normale.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Sistemul permite găzduirea securizată a mai multor aplicații izolate pe o singură cartelă fizică.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/relay-attack-automotive"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 07
          </Link>

          <Link
            href="/rfid/ghid-protectie-rfid"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 09: Cum îți protejezi Cardurile și Accesul</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}