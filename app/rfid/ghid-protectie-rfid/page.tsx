"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import jsPDF from "jspdf";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Clock,
  ChevronLeft,
  Unlock,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Award,
  Download,
  Wallet,
  EyeOff,
  Sparkles,
  Check,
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

// ─── Pagina Lecției 9 ────────────────────────────────────────────────────────

export default function Lesson9Page() {
  const [userName, setUserName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Generare PDF Ultra-HD A4 (Fără preview DOM, 100% Vector Canvas)
  const handleDownloadPDF = async () => {
    if (!userName.trim()) return;
    setIsGenerating(true);

    try {
      const scale = 3;
      const baseW = 1200;
      const baseH = 800;

      const canvas = document.createElement("canvas");
      canvas.width = baseW * scale;
      canvas.height = baseH * scale;
      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.scale(scale, scale);

      // 1. Fundal Light Premium
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, baseW, baseH);

      const gradient = ctx.createRadialGradient(baseW / 2, baseH / 2, 50, baseW / 2, baseH / 2, 550);
      gradient.addColorStop(0, "#fffbeb");
      gradient.addColorStop(1, "#ffffff");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, baseW, baseH);

      // 2. Chenare decorative
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 6;
      ctx.strokeRect(30, 30, baseW - 60, baseH - 60);

      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(42, 42, baseW - 84, baseH - 84);

      // Colțuri accentuate
      const cornerSize = 40;
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#b45309";

      ctx.beginPath(); ctx.moveTo(20, 20 + cornerSize); ctx.lineTo(20, 20); ctx.lineTo(20 + cornerSize, 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(baseW - 20 - cornerSize, 20); ctx.lineTo(baseW - 20, 20); ctx.lineTo(baseW - 20, 20 + cornerSize); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, baseH - 20 - cornerSize); ctx.lineTo(20, baseH - 20); ctx.lineTo(20 + cornerSize, baseH - 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(baseW - 20 - cornerSize, baseH - 20); ctx.lineTo(baseW - 20, baseH - 20); ctx.lineTo(baseW - 20, baseH - 20 - cornerSize); ctx.stroke();

      // 3. Text Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#d97706";
      ctx.font = "900 16px sans-serif";
      ctx.fillText("✦  CERTIFICATE OF COMPLETION  ✦", baseW / 2, 110);

      ctx.fillStyle = "#09090b";
      ctx.font = "900 38px sans-serif";
      ctx.fillText("REZNEX ENGINEERING NETWORK", baseW / 2, 160);

      ctx.fillStyle = "#d97706";
      ctx.fillRect(baseW / 2 - 80, 180, 160, 3);
// 4. Corp Diplomă
      ctx.fillStyle = "#71717a";
      ctx.font = "700 15px sans-serif";
      ctx.fillText("ATESTAȚI PRIN PREZENTA CĂ", baseW / 2, 240);

      ctx.fillStyle = "#b45309";
      ctx.font = "900 42px sans-serif";
      ctx.fillText(userName.trim().toUpperCase(), baseW / 2, 310);

      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(baseW / 2 - 180, 325, 360, 2);

      ctx.fillStyle = "#3f3f46";
      ctx.font = "600 17px sans-serif";
      ctx.fillText("a absolvit cu succes cursul complet de tehnologii RFID & NFC pe Reznex", baseW / 2, 375);
      ctx.fillText("și stăpânește noțiunile fundamentale de analiză radio și securitate:", baseW / 2, 405);

      // Box Curs
      ctx.fillStyle = "#fef3c7";
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1.5;
      const boxW = 580; const boxH = 50; const boxX = baseW / 2 - boxW / 2; const boxY = 445;
      ctx.beginPath(); ctx.roundRect(boxX, boxY, boxW, boxH, 12); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#78350f";
      ctx.font = "900 17px sans-serif";
      ctx.fillText("RFID, NFC & HARDWARE SECURITY ARCHITECTURE", baseW / 2, 477);

      // 5. Subsemnătură & Subsol cu Dată Automată
      ctx.fillStyle = "#f3f4f6";
      ctx.strokeStyle = "#e5e7eb";
      ctx.beginPath(); ctx.roundRect(60, 660, baseW - 120, 70, 16); ctx.fill(); ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#a1a1aa";
      ctx.font = "700 11px sans-serif";
      ctx.fillText("DATA ELIBERĂRII", 90, 688);
      ctx.fillStyle = "#09090b";
      ctx.font = "800 14px sans-serif";
      ctx.fillText(new Date().toLocaleDateString("ro-RO"), 90, 710);

      ctx.textAlign = "center";
      ctx.fillStyle = "#b45309";
      ctx.font = "900 13px sans-serif";
      ctx.fillText("✓ VERIFIED CURRICULUM", baseW / 2, 700);

      ctx.textAlign = "right";
      ctx.fillStyle = "#b45309";
      ctx.font = "900 13px sans-serif";
      ctx.fillText("REZNEX ENGINEERING NETWORK", baseW - 90, 690);
      ctx.fillStyle = "#71717a";
      ctx.font = "700 11px sans-serif";
      ctx.fillText("VERIFIED HARDWARE & CYBERSECURITY", baseW - 90, 710);

      // Export A4 PDF
      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      pdf.addImage(imgData, "PNG", 0, 0, 297, 210, undefined, "FAST");
      pdf.save(`Diploma_RFID_Reznex_${userName.trim().replace(/\s+/g, "_")}.pdf`);
    } catch (error) {
      console.error("Eroare la generarea diplomei:", error);
    } finally {
      setIsGenerating(false);
    }
  };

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
              Lecția 09
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Protecție Practică
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>5 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Cum îți protejezi Cardurile și Accesul
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1">
            "Schimbarea pachetului de cartele: blocarea citirilor neautorizate prin scuturi fizice și cripte moderne."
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
            5 metode practice pentru a bloca skimming-ul RFID și pentru a trece la control acces securizat.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Scuturile Faraday pasive (portofele și manșoane din aluminiu).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Cardurile de blocare active (Jamming Card cu bruiaj electro-magnetic).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Tranziția de la cartele vechi (125kHz) la sisteme cu criptare AES.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Configurarea corectă a filtrelor UID la cititoarele profesionale.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          <div className="space-y-3">
            <p>
              Acum că ai înțeles cum funcționează semnalele radio, ce înseamnă modulația de sarcină și cum se pot ataca sistemele vulnerabile precum 125kHz sau Mifare Classic, ultimul pas este aplicarea măsurilor practice de protecție.
            </p>
            <p>
              Securizarea infrastructurii și a datelor personale nu necesită bugete enorme, ci înțelegerea corectă a diferenței dintre <span>scuturile fizice pasive</span> și <span>migrarea criptografică</span>.
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Wallet className="h-5 w-5 text-amber-500" />
              <span>1. Portofelele RFID Blocking (Scutul Pasiv)</span>
            </h2>

            <p>
              Cel mai simplu mod de a preveni citirile neautorizate ale cardurilor bancare sau ale legitimațiilor de birou este blocarea fizică a câmpului magnetic.
            </p>

            <p>
              Portofelele sau manșoanele <span>RFID Blocking</span> au integrate straturi subțiri din folie de aluminiu sau cupru. Când un cititor încearcă să trimită un semnal de 13.56MHz către buzunarul tău, undele electromagnetice sunt absorbite și distribuite pe suprafața metalică, fără ca antena cardului să primească energie pentru a porni cipul.
            </p>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <EyeOff className="h-5 w-5 text-amber-500" />
              <span>2. Cardurile de Bruiaj Activ (Jamming Cards)</span>
            </h2>

            <p>
              Spre deosebire de o simplă folie de aluminiu, un <span>Card de Blocare Activ</span> conține un cip și o antenă care funcționează invers:
            </p>

            <p>
              Când simte prezența unui câmp magnetic provenit de la un scanner din apropiere, cardul se alimentează automat din acel câmp și începe să emită un semnal puternic de zgomot pe frecvența de 13.56MHz. Scanner-ul va primi date corupte și va eșua în încercarea de a stabili o conexiune cu cardurile tale.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Masa de protecție: Câte carduri blochează?</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Un singur card de bruiaj activ protejează un portofel standard pe o rază de aproximativ 2.5 cm în ambele direcții (acoperind între 5 și 8 carduri suprapuse).
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>3. Recomandări pentru Controlul de Acces în Clădiri</span>
            </h2>

            <p>
              Dacă administrezi o rețea de acces sau vrei să modernizezi sistemul blocului tău, iată lista de priorități tehnice:
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Eliminarea completă a cipurilor 125kHz:</strong>
                  <span className="text-zinc-300">Cartelele simple EM4100 trebuie înlocuite deoarece se clonează pe loc fără restricții.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Migrarea la Mifare DESFire EV2/EV3:</strong>
                  <span className="text-zinc-300">Garantează criptare AES-128 și protecție totală împotriva multiplicării pe unelte de tip Flipper Zero.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Activarea opțiunii Anti-Passback:</strong>
                  <span className="text-zinc-300">Sistemul nu permite folosirea aceluiași card de două ori consecutiv pentru intrare fără ca mai întâi să înregistreze o ieșire.</span>
                </div>
              </li>
            </ol>
          </section>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 border border-zinc-200/80 p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>Ghidul rapid de securitate:</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Plățile cu telefonul (Apple/Google Pay) sunt deja protejate prin tokenizare; cardurile fizice pot fi protejate cu o husă RFID.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Cheile auto Keyless Go se depozitează acasă într-o husă ecranată Faraday.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>Sistemele profesionale de acces trebuie să folosească cipuri criptate hardware (Mifare DESFire sau HID iCLASS SE).</span>
              </li>
            </ul>
          </div>

        </article>

        {/* ─── SECȚIUNE GENERARE DIPLOMĂ CARD MINIMALIST & PROFESIONAL ──────────────────────── */}
        <div className="mt-14 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white border border-zinc-200/90 shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
          >
            {/* DECORATIVE LIGHT ACCENT */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />

            {/* HEADER COMPACT */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-amber-500 text-zinc-950 shrink-0 shadow-sm">
                  <Award className="h-6 w-6 stroke-[2.5]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-600">
                      Reznex Engineering Network
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight">
                    Descarcă Diploma de Absolvire
                  </h3>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-bold text-zinc-600">
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span>Format A4 PDF Vectorial</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 font-medium leading-relaxed">
              Felicitări pentru parcurgerea integrala a celor 9 lecții! Introdu numele tău complet mai jos pentru a genera și descărca direct diploma oficială simbolică oferită de Reznex.
            </p>

            {/* FORMULAR COMPACT - CAMP NUME & BUTON */}
            <div className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-wider text-zinc-700 block">
                  Numele tău pe diplomă:
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Ex: Alex Popescu"
                  className="w-full bg-zinc-50 border border-zinc-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-zinc-950 placeholder-zinc-400 rounded-2xl px-4 py-3.5 text-sm font-bold outline-none transition-all"
                />
              </div>

              <button
                onClick={handleDownloadPDF}
                disabled={isGenerating || !userName.trim()}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:brightness-105 disabled:opacity-50 text-zinc-950 font-black px-6 py-4 rounded-2xl text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Download size={18} />
                <span>
                  {isGenerating
                    ? "Se generează PDF-ul Ultra-HD..."
                    : !userName.trim()
                    ? "Scrie numele mai sus pentru a descarca"
                    : "Descarcă Diploma PDF"}
                </span>
              </button>
            </div>

            {/* SUBTITLU INFORMATIV COMPACT */}
            <div className="pt-2 flex flex-wrap items-center justify-between text-[11px] font-bold text-zinc-400 border-t border-zinc-100">
              <span>Verified Curriculum RFID & Security</span>
              <span>Data eliberării se generează automat</span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/desfire-ultralight-securitate"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors flex items-center gap-1"
          >
            ← Înapoi la Lecția 08
          </Link>

          <Link
            href="/rfid"
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Revino la Indexul Cursului RFID</span>
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}