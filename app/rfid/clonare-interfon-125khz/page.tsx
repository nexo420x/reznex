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
  Copy,
  Terminal,
  ShieldX,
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

// ─── Pagina Lecției 3 ────────────────────────────────────────────────────────

export default function Lesson3Page() {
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
              Lecția 03
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Clonare & Atacuri
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>7 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Anatomia Clonării: Cartelele de Interfon (125kHz)
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "Ca o cheie din plastilină: cipul EM4100 își strigă ID-ul necriptat oricui ascultă."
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
              <span>De ce sistemele de 125kHz nu oferă nicio formă de securitate.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Cum funcționează cipul clasic EM4100 și de ce este numit Read-Only.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Secretul clonării: Cipul rescriibil T5577 care imită orice tag.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Procesul tehnic exact prin care un clonator handheld sau Flipper Zero face o copie.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Ai văzut probabil vreodată prin mall-uri sau la centre de copiat chei anunțuri de genul: <span>Multiplicăm cartele de interfon pe loc – 10 lei</span>. Te-ai întrebat vreodată de ce procesul durează doar două secunde și de ce nu au nevoie de nicio aprobare de la administratorul blocului?
            </p>
            <p>
              În această lecție desfacem mecanismul din spatele celei mai vulnerabile tehnologii de acces folosite în România și în lume: <span>frecvența de 125kHz</span>.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <ShieldX className="h-5 w-5 text-amber-500" />
              <span>1. De ce 125kHz nu are securitate?</span>
            </h2>

            <p>
              Majoritatea interfoanelor ieftine (Electra, Poptech etc.) folosesc cipurile din familia <span>EM4100 / EM4102 / TK4100</span>. Aceste cipuri au fost proiectate acum câteva decenii cu un singur scop: să fie cât mai ieftine posibil.
            </p>

            <p>
              Ele nu au memorie criptată, nu pot executa algoritmi matematici și nu pot verifica dacă cititorul este autorizat. Când primesc curent prin inducție, își trimit codul unic de identificare (<span>UID</span>-ul) în aer, în clar.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700">
                <Key className="h-4 w-4" />
                <span>Termen cheie: UID (Unique Identifier)</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Un număr de identificare format de obicei din 5 până la 10 biți (ex: 0008392811). Este echivalentul strigării numelui tău cu voce tare.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Copy className="h-5 w-5 text-amber-500" />
              <span>2. Cipul Camelon: T5577</span>
            </h2>

            <p>
              Iată dilema: dacă cipul original EM4100 este <span>Read-Only</span> (scris din fabrică și imposibil de modificat), cum reușesc centrele de copiat să creeze o cartelă nouă cu același cod?
            </p>

            <p>
              Folosind un alt tip de cip numit <span>T5577</span> (sau variante similare ca EM4305). Cipul T5577 este un cip rescriibil special conceput pentru testare și emulare.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider">
                  <Cpu className="h-4 w-4" />
                  <span>Cipul Original: EM4100</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  Are un cod fix gravat pe siliciu în fabrică. Nu poți schimba codul din el, dar îl poți citi cu orice dispozitiv de la câțiva centimetri.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Zap className="h-4 w-4" />
                  <span>Cipul Clonă: T5577</span>
                </div>
                <p className="text-xs font-medium text-zinc-700">
                  Punctul de plecare este gol. Poți scrie pe el codul extras din EM4100 și poți seta T5577 să se comporte identic cu cipul original.
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Terminal className="h-5 w-5 text-amber-500" />
              <span>3. Pas cu pas: Cum are loc o clonare</span>
            </h2>

            <p>
              Procesul tehnic se desfășoară în trei etape simple:
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Citirea (Read):</strong>
                  <span className="text-zinc-300">Un dispozitiv (clonator albastru ieftin, Proxmark3 sau Flipper Zero) emite un semnal de 125kHz. Cartela originală se alimentează și își trimite UID-ul. Dispozitivul salvează acest cod în memorie.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Configurarea cipului T5577:</strong>
                  <span className="text-zinc-300">Se așează cartela goală (T5577) pe cititor. Cititorul trimite o comandă specială de scriere programând blocul de configurare al cipului T5577 în modul de emulare EM4100.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Scrierea UID-ului (Write):</strong>
                  <span className="text-zinc-300">Codul salvat la pasul 1 este scris în blocurile de memorie ale noului tag. Din acest moment, interfonul nu va putea face nicio diferență între original și clonă.</span>
                </div>
              </li>
            </ol>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Radio className="h-5 w-5 text-amber-500" />
              <span>4. Atacul de tip Replay și Emularea live</span>
            </h2>

            <p>
              Pentru că cartelele de 125kHz nu fac altceva decât să-și transmită codul fix, nici măcar nu ai nevoie fizic de o cartelă T5577 nouă pentru a deschide ușa.
            </p>

            <p>
              O unealtă ca Flipper Zero poate stoca UID-ul citit în memoria sa internă și poate emula antena cartelei direct din circuitul propriu. Când îl apropii de interfon, Flipper Zero joacă rolul cartelei originale, generând exact aceeași modulație de sarcină.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>De ce se mai folosesc încă aceste sisteme?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Costul extrem de redus. Un cip EM4100 costă câțiva bani, iar cititoarele de 125kHz sunt foarte simplu de integrat în plăci electronice de interfon ieftine.
              </p>
            </div>
          </section>

          {/* CASATĂ AVERTISMENT LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>Atenție / Legal</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
              Multiplicarea propriilor cartele de acces pentru rezervă personală este permisă. Totuși, clonarea cartelelor terțelor persoane sau clonarea neautorizată pentru acces în spații restricționate reprezintă o infracțiune penală conform legislației privind securitatea sistemelor informatice.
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
                <span>Cartelele de 125kHz folosesc un cod necriptat numit UID care este transmis în clar prin aer.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Cipul original EM4100 este Read-Only și nu poate fi modificat.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Clonarea se face prin copierea UID-ului pe un cip rescriibil special precum T5577.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Sistemele de 125kHz nu oferă protecție împotriva copierii sau emulării directe.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/cum-functioneaza-tagurile"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 02
          </Link>

          <Link
            href="/rfid/mifare-classic-vulnerabilitati"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 04: Securitate NFC & Mifare Classic</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}