"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import jsPDF from "jspdf";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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



// ─── Pagina Lecției 9 ────────────────────────────────────────────────────────

export default function Lesson9Page() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
      ctx.fillText(locale === "en" ? "✦  CERTIFICATE OF COMPLETION  ✦" : "✦  CERTIFICAT DE ABSOLVIRE  ✦", baseW / 2, 110);

      ctx.fillStyle = "#09090b";
      ctx.font = "900 38px sans-serif";
      ctx.fillText("REZNEX ENGINEERING NETWORK", baseW / 2, 160);

      ctx.fillStyle = "#d97706";
      ctx.fillRect(baseW / 2 - 80, 180, 160, 3);
// 4. Corp Diplomă
      ctx.fillStyle = "#71717a";
      ctx.font = "700 15px sans-serif";
      ctx.fillText(locale === "en" ? "THIS CERTIFIES THAT" : "SE ATESTĂ PRIN PREZENTA CĂ", baseW / 2, 240);

      ctx.fillStyle = "#b45309";
      ctx.font = "900 42px sans-serif";
      ctx.fillText(userName.trim().toUpperCase(), baseW / 2, 310);

      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(baseW / 2 - 180, 325, 360, 2);

      ctx.fillStyle = "#3f3f46";
      ctx.font = "600 17px sans-serif";
      ctx.fillText(locale === "en" ? "has successfully completed the Reznex RFID & NFC course" : "a absolvit cu succes cursul complet de tehnologii RFID & NFC pe Reznex", baseW / 2, 375);
      ctx.fillText(locale === "en" ? "and has learned the fundamentals of radio analysis and security:" : "și a învățat noțiunile fundamentale de analiză radio și securitate:", baseW / 2, 405);

      // Box Curs
      ctx.fillStyle = "#fef3c7";
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1.5;
      const boxW = 580; const boxH = 50; const boxX = baseW / 2 - boxW / 2; const boxY = 445;
      ctx.beginPath(); ctx.roundRect(boxX, boxY, boxW, boxH, 12); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#78350f";
      ctx.font = "900 17px sans-serif";
      ctx.fillText(locale === "en" ? "RFID, NFC & HARDWARE SECURITY ARCHITECTURE" : "RFID, NFC ȘI SECURITATE HARDWARE", baseW / 2, 477);

      // 5. Subsemnătură & Subsol cu Dată Automată
      ctx.fillStyle = "#f3f4f6";
      ctx.strokeStyle = "#e5e7eb";
      ctx.beginPath(); ctx.roundRect(60, 660, baseW - 120, 70, 16); ctx.fill(); ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#a1a1aa";
      ctx.font = "700 11px sans-serif";
      ctx.fillText(locale === "en" ? "ISSUE DATE" : "DATA ELIBERĂRII", 90, 688);
      ctx.fillStyle = "#09090b";
      ctx.font = "800 14px sans-serif";
      ctx.fillText(new Date().toLocaleDateString(locale === "en" ? "en-GB" : "ro-RO"), 90, 710);

      ctx.textAlign = "center";
      ctx.fillStyle = "#b45309";
      ctx.font = "900 13px sans-serif";
      ctx.fillText(locale === "en" ? "✓ VERIFIED CURRICULUM" : "✓ CURRICULUM VERIFICAT", baseW / 2, 700);

      ctx.textAlign = "right";
      ctx.fillStyle = "#b45309";
      ctx.font = "900 13px sans-serif";
      ctx.fillText("REZNEX ENGINEERING NETWORK", baseW - 90, 690);
      ctx.fillStyle = "#71717a";
      ctx.font = "700 11px sans-serif";
      ctx.fillText(locale === "en" ? "VERIFIED HARDWARE & CYBERSECURITY" : "HARDWARE ȘI SECURITATE VERIFICATE", baseW - 90, 710);

      // Export A4 PDF
      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      pdf.addImage(imgData, "PNG", 0, 0, 297, 210, undefined, "FAST");
      pdf.save(`${locale === "en" ? "RFID_Certificate_Reznex" : "Diploma_RFID_Reznex"}_${userName.trim().replace(/\s+/g, "_")}.pdf`);
    } catch (error) {
      console.error("Eroare la generarea diplomei:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-amber-500 selection:text-white relative flex flex-col justify-between`}>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <div className="mb-6">
          <Link
            href="/rfid"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors bg-white/80 dark:bg-[#121215]/80 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white px-3.5 py-2 rounded-full shadow-xs"
          >
            <ChevronLeft size={14} />
            <span>{tr("Înapoi la toate lecțiile RFID", "Back to all RFID lessons")}</span>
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
            <span className="text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-zinc-950 px-3 py-1 rounded-full shadow-xs dark:text-zinc-950">
              {tr("Lecția 09", "Lesson 09")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Protecție practică", "Practical protection")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("5 minute de lectură", "5-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Cum îți protejezi cardurile și accesul", "Protecting your cards and access")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("\"Protejează datele și sistemele de acces prin măsuri fizice și tehnologii criptografice moderne.\"", "\"Protect your data and access systems with physical safeguards and modern cryptography.\"")}
          </p>
        </motion.header>

        {/* BOX WHAT YOU LEARN */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white p-6 mb-10 border border-zinc-800 dark:border-white/[0.08] shadow-xl space-y-3 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-400 tracking-wider">
            <Unlock className="h-4 w-4 stroke-[2.5]" />
            <span>{tr("Ce înveți din asta:", "What you’ll learn:")}</span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
            {tr("Măsuri de reducere a riscului de citire neautorizată și de modernizare a sistemelor de acces.", "Ways to reduce unauthorized-read risk and improve access-control security.")}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum funcționează portofelele și husele ecranate.", "How shielded wallets and sleeves work.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Limitările cardurilor active de blocare a semnalului.", "The limitations of active signal-blocking cards.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Migrarea de la taguri vechi de 125 kHz la sisteme cu autentificare criptografică.", "Moving from legacy 125 kHz tags to systems with cryptographic authentication.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("De ce un UID singur nu este suficient pentru autentificare sigură.", "Why a UID alone is not enough for secure authentication.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          <div className="space-y-3">
            <p>
              {tr("Acum că ai înțeles semnalele radio, modulația de sarcină și vulnerabilitățile unor sisteme vechi, poți analiza măsuri practice de protecție.", "Now that you understand radio signals, load modulation, and weaknesses in some legacy systems, you can look at practical safeguards.")}
            </p>
            <p>
            {tr("Protejarea infrastructurii și a datelor ține de folosirea combinată a ", "Protecting infrastructure and data means combining ")}<span>{tr("măsurilor fizice", "physical safeguards")}</span>{tr(" cu ", " with ")}<span>{tr("autentificarea criptografică", "cryptographic authentication")}</span>.
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Wallet className="h-5 w-5 text-amber-500" />
              <span>{tr("1. Portofele și huse ecranate", "1. Shielded wallets and sleeves")}</span>
            </h2>

            <p>
              {tr("O husă ecranată compatibilă poate reduce citirea fără contact atunci când cardul este înăuntru, dar nu este o garanție împotriva tuturor metodelor de atac.", "A compatible shielded sleeve can reduce contactless reads while the card is inside, but it is not a guarantee against every attack method.")}
            </p>

            <p>
              {tr("Portofelele sau husele ", "Wallets and sleeves marketed as ")}<span>RFID-blocking</span>{tr(" folosesc materiale conductive pentru a atenua câmpurile radio. Eficiența depinde de produs, frecvență, închidere și felul în care este păstrat cardul. Alege un produs testat pentru tehnologia cardului tău.", " use conductive material to attenuate radio fields. Effectiveness depends on the product, frequency, closure, and how the card is stored. Choose one tested for your card’s technology.")}
            </p>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <EyeOff className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Carduri active de blocare a semnalului", "2. Active signal-blocking cards")}</span>
            </h2>

            <p>
              {tr("Unele produse numite ", "Some products marketed as ")}<span>{tr("carduri active de blocare", "active blocking cards")}</span>{tr(" conțin circuite care reacționează la un câmp radio. Performanța diferă și nu ar trebui tratate drept protecție garantată.", " contain circuitry that reacts to a radio field. Performance varies, so they should not be treated as guaranteed protection.")}
            </p>

            <p>
              {tr("Aceste dispozitive pot emite sau modula un semnal pentru a perturba comunicația, dar efectul depinde de implementare și de cititor. Unele pot interfera cu echipamente legitime și pot să nu protejeze toate cardurile din portofel.", "These devices may emit or modulate a signal to disrupt communication, but the effect depends on their design and the reader. They may interfere with legitimate equipment and may not protect every card in a wallet.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("Cât de eficiente sunt?", "How effective are they?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Nu există o rază universală de protecție. Verifică testele independente ale modelului și nu te baza pe el ca unic mijloc de protecție.", "There is no universal protection range. Check independent tests for the specific model and do not rely on it as your only safeguard.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>{tr("3. Recomandări pentru sistemele de acces din clădiri", "3. Recommendations for building access systems")}</span>
            </h2>

            <p>
              {tr("Dacă administrezi un sistem de acces, discută aceste priorități cu un specialist autorizat:", "If you manage an access system, discuss these priorities with an authorized professional:")}
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-500 text-zinc-950 font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Înlocuirea tagurilor vulnerabile de 125 kHz:", "Replace vulnerable 125 kHz tags:")}</strong>
                  <span className="text-zinc-300">{tr("Tagurile care transmit doar un identificator fix nu oferă autentificare criptografică.", "Tags that transmit only a fixed identifier do not provide cryptographic authentication.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-500 text-zinc-950 font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Migrarea la un sistem cu autentificare criptografică:", "Move to a system with cryptographic authentication:")}</strong>
                  <span className="text-zinc-300">{tr("Alege carduri și cititoare moderne, configurate corect pentru autentificare mutuală și gestionarea sigură a cheilor. Nicio tehnologie nu oferă protecție absolută.", "Choose modern cards and readers configured for mutual authentication and secure key management. No technology offers absolute protection.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-500 text-zinc-950 font-black text-xs shrink-0">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Activarea regulilor anti-passback:", "Enable anti-passback rules:")}</strong>
                  <span className="text-zinc-300">{tr("Configurează regulile de intrare și ieșire pentru a limita reutilizarea neautorizată a unei legitimații într-o sesiune.", "Configure entry and exit rules to limit unauthorized reuse of a credential during a session.")}</span>
                </div>
              </li>
            </ol>
          </section>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2 dark:text-zinc-100">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>{tr("Ghid rapid de securitate:", "Quick security guide:")}</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Plățile cu telefonul folosesc tokenizare; pentru cardurile fizice, o husă ecranată compatibilă poate reduce citirea fără contact.", "Phone payments use tokenization. For physical cards, a compatible shielded sleeve can reduce contactless reads.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Păstrează cheile auto keyless departe de uși și ferestre; o husă ecranată testată poate ajuta la reducerea riscului de relay.", "Keep keyless car keys away from doors and windows; a tested signal-blocking pouch can help reduce relay risk.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Alege sisteme de acces care folosesc autentificare criptografică și gestionare sigură a cheilor.", "Choose access systems that use cryptographic authentication and secure key management.")}</span>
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
            className="rounded-3xl bg-white border border-zinc-200 dark:border-white/[0.08] shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden dark:bg-zinc-900"
          >
            {/* DECORATIVE LIGHT ACCENT */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />

            {/* HEADER COMPACT */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-5 dark:border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-amber-500 text-zinc-950 shrink-0 shadow-sm">
                  <Award className="h-6 w-6 stroke-[2.5]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-300 ">
                      Reznex Engineering Network
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight">
                    {tr("Descarcă certificatul de absolvire", "Download your course certificate")}
                  </h3>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 dark:border-white/[0.08] text-xs font-bold text-zinc-600 dark:text-zinc-400 dark:bg-zinc-800">
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300 " />
                <span>{tr("PDF A4", "A4 PDF")}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
              {tr("Felicitări pentru parcurgerea celor 9 lecții! Introdu numele complet mai jos pentru a genera și descărca certificatul simbolic Reznex.", "Congratulations on completing all 9 lessons! Enter your full name below to generate and download your Reznex course certificate.")}
            </p>

            {/* FORMULAR COMPACT - CAMP NUME & BUTON */}
            <div className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-300 block">
                  {tr("Numele tău pe certificat:", "Name on certificate:")}
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder={tr("Ex.: Alex Popescu", "e.g. Alex Smith")}
                  className="w-full bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-zinc-950 placeholder-zinc-400 rounded-2xl px-4 py-3.5 text-sm font-bold outline-none transition-all dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>

              <button
                onClick={handleDownloadPDF}
                disabled={isGenerating || !userName.trim()}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:brightness-105 disabled:opacity-50 text-zinc-950 font-black px-6 py-4 rounded-2xl text-sm shadow-md hover:shadow-lg transition-all cursor-pointer dark:text-zinc-950"
              >
                <Download size={18} />
                <span>
                  {isGenerating
                    ? tr("Se generează PDF-ul...", "Generating PDF...")
                    : !userName.trim()
                    ? tr("Scrie numele mai sus pentru descărcare", "Enter your name above to download")
                    : tr("Descarcă certificatul PDF", "Download certificate PDF")}
                </span>
              </button>
            </div>

            {/* SUBTITLU INFORMATIV COMPACT */}
            <div className="pt-2 flex flex-wrap items-center justify-between text-[11px] font-bold text-zinc-400 border-t border-zinc-100 dark:border-white/10">
              <span>{tr("Program RFID și securitate verificat", "Verified RFID & Security Curriculum")}</span>
              <span>{tr("Data eliberării se generează automat", "Issue date is generated automatically")}</span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/desfire-ultralight-securitate"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 08", "← Back to lesson 08")}
          </Link>

          <Link
            href="/rfid"
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>{tr("Revino la indexul cursului RFID", "Back to the RFID course index")}</span>
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
