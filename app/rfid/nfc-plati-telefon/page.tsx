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
  Smartphone,
  ShieldCheck,
  Lock,
  CreditCard,
  Key,
  Server,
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

// ─── Pagina Lecției 6 ────────────────────────────────────────────────────────

export default function Lesson6Page() {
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
              Lecția 06
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Protocol NFC
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>5 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Securitatea NFC la Plățile cu Telefonul
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "Google/Apple Pay creează o cartelă bancară unică de unică folosință (token) pentru fiecare atingere."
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
            Află cum funcționează Tokenizarea, Elementul Securizat (SE) și de ce nimeni nu îți poate fura banii doar trecând pe lângă tine.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Diferența dintre numărul real al cardului (PAN) și un Token virtual (DAN).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Rolul cipului izolat numit Secure Element (SE) și al arhitecturii HCE.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Mecanismul din spatele cryptogramei dinamice unice generată la fiecare tranzacție.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Demontarea mitului POS-ului portabil din transportul în comun.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Circulă de ani de zile pe rețelele sociale tot felul de clipuri alarmiste cu oameni care merg prin autobuz sau metrou cu un POS pornit, încercând să fure bani de pe cardurile sau telefoanele trecătorilor.
            </p>
            <p>
              În realitate, plățile contactless făcute prin <span>Apple Pay</span> sau <span>Google Pay</span> sunt unele dintre cele mai bine protejate tranzacții din istoria sistemului financiar. Chiar dacă cineva ar reuși să intercepteze semnalul radio dintre telefonul tău și POS, datele obținute nu i-ar folosi la nimic.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-amber-500" />
              <span>1. Tokenizarea: Cardul tău real nu părăsește niciodată telefonul</span>
            </h2>

            <p>
              Când adaugi un card bancar în telefon, aplicația nu stochează pe dispozitiv numărul fizic al cardului (cunoscut sub numele de <span>PAN - Primary Account Number</span>) și nici codul CVV de pe spate.
            </p>

            <p>
              Aplicația trimite datele către rețeaua bancară (Visa sau Mastercard), iar aceasta generează un <span>Token</span> (sau Device Account Number - DAN). Acest token este practic un număr virtual de card care este asociat strict dispozitivului tău.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider">
                  <CreditCard className="h-4 w-4" />
                  <span>Cardul Fizic (Fizic)</span>
                </div>
                <p className="text-xs font-medium text-zinc-600">
                  Are un număr fix de 16 cifre și un cod CVV static. Dacă cineva citește cipul sau le fotografiază, le poate refolosi online.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider">
                  <Smartphone className="h-4 w-4" />
                  <span>Token-ul NFC (Mobil)</span>
                </div>
                <p className="text-xs font-medium text-zinc-700">
                  Un număr mascat care funcționează doar combinat cu un cod unic dinamic generat pe loc. Este inutil pe orice alt dispozitiv sau site.
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Lock className="h-5 w-5 text-amber-500" />
              <span>2. Secure Element (SE) și Cryptograma Dinamică</span>
            </h2>

            <p>
              Procesoarele telefoanelor moderne au o zonă hardware complet izolată fizic de sistemul de operare (Android sau iOS), numită <span>Secure Element (SE)</span>. Sistemul de operare nu are acces direct la cheile de criptare salvate acolo, ceea ce înseamnă că niciun virus sau aplicație 악성 (malware) nu le poate extrage.
            </p>

            <p>
              Când apropii telefonul de POS și te autentifici cu amprenta sau Face ID, cipul Secure Element generează o <span>cryptogramă unică</span> (un cod criptografic de unică folosință).
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>De ce nu funcționează atacurile de tip Sniffing?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Dacă un atacator plasează o antenă lângă telefonul tău în timp ce plătești și capturează semnalul radio, va obține doar token-ul și cryptograma acelei tranzacții. Dacă încearcă să folosească aceste date pentru o altă plată, banca va respinge tranzacția instant, deoarece cryptograma expiră imediat după utilizare.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Server className="h-5 w-5 text-amber-500" />
              <span>3. Cum procesează banca o plată mobilă</span>
            </h2>

            <p>
              În spatele acelei secunde în care auzi bip-ul POS-ului, au loc următorii pași:
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Autentificarea Biometrică:</strong>
                  <span className="text-zinc-300">Confirmi plata cu Face ID, amprentă sau cod. Fără acest pas, antena NFC a telefonului refuză să transmită datele de plată.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Generarea cryptogramei:</strong>
                  <span className="text-zinc-300">Cipul SE combină token-ul cardului cu suma de plată și un număr unic de sesiune, trimitând pachetul criptat prin NFC către POS.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Validarea în Cloud:</strong>
                  <span className="text-zinc-300">Serviciul de Tokenizare al băncii decodifică pachetul, verifică cryptograma, traduce token-ul în numărul real de card și aprobă tranzacția.</span>
                </div>
              </li>
            </ol>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>4. De ce frica de POS-ul mobil este neîntemeiată</span>
            </h2>

            <p>
              Ideea că cineva poate merge cu un POS într-un ghiozdan și îți va retrage bani din buzunar nu rezistă la o analiză tehnică simplă:
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200/80 p-4 rounded-2xl text-xs sm:text-sm font-semibold text-zinc-800">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Distanța extrem de mică:</strong> NFC (Near Field Communication) funcționează de obicei la o distanță de sub 2-4 centimetri. Prin haine groase sau un portofel din piele, semnalul scade drastic.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Ecranul blocat oprește plățile:</strong> Telefoanele nu răspund la cererile de plată prin NFC dacă ecranul este stins sau blocate (cu excepția anumitor carduri de transport public configurate explicit).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>Identificarea comerciantului:</strong> Ca să procesezi plăți printr-un terminal POS, ai nevoie de un cont bancar verificat de firmă (KYC). Orice tranzacție frauduloasă ar duce la blocarea imediată a contului bancar al atacatorului.</span>
              </li>
            </ul>
          </section>

          {/* CASATĂ AVERTISMENT / CONCLUZIE */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>Concluzie privind securitatea</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
              Dacă îți pierzi cardul fizic, cineva poate face plăți contactless de valori mici până când îl blochezi. Dacă îți pierzi telefonul, nimeni nu poate plăti cu el fără amprenta, chipul sau codul tău PIN.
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
                <span>Plățile cu telefonul folosesc <span>Tokenizare</span>, ascunzând numărul real al cardului.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Fiecare plată este semnată cu o <span>cryptogramă unică</span> care nu mai poate fi refolosită.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Informațiile critice sunt izolate hardware în cipul <span>Secure Element</span>.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Tranzacțiile fără acordul tău biometric pe telefon sunt imposibil de realizat la distanță.</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/flipper-zero-rfid"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            ← Înapoi la Lecția 05
          </Link>

          <Link
            href="/rfid/relay-attack-automotive"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 07: Atacul Relay pe Mașini Keyless Go</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}