"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Cpu,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Server,
  Smartphone,
  CloudOff,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Lock,
  Workflow,
  Award,
  Download,
  CheckCircle,
  Loader2,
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

// ─── COMPONENTĂ IZOLATĂ DE GENERARE PDF & TEMPLATE ───────────────────────────

function DownloadDiplomaButton({ userName }: { userName: string }) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const toast = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerConfetti = async () => {
    try {
      const confetti = (await import("canvas-confetti")).default;
      const count = 200;
      const defaults = {
        origin: { y: 0.7 },
        zIndex: 9999,
      };

      function fire(particleRatio: number, opts: confetti.Options) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
        colors: ["#facc15", "#000000"],
      });
      fire(0.2, {
        spread: 60,
        colors: ["#facc15", "#18181b"],
      });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
        colors: ["#facc15", "#000000", "#e4e4e7"],
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        colors: ["#facc15", "#eab308"],
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 45,
        colors: ["#000000", "#facc15"],
      });
    } catch (e) {
      console.log("Confetti effect ready", e);
    }
  };

  const handleDownloadPDF = async () => {
    if (!userName.trim()) {
      toast.warning(tr("Te rugăm să îți introduci numele pentru a genera diploma!", "Enter your name to generate the certificate."));
      return;
    }

    setIsGenerating(true);
    triggerConfetti();

    try {
      const jsPDFModule = await import("jspdf");
      const html2canvasModule = await import("html2canvas");

      const jsPDF = jsPDFModule.default || jsPDFModule;
      const html2canvas = html2canvasModule.default || html2canvasModule;

      const element = document.getElementById("reznex-certificate-template");

      if (!element) {
        toast.error(tr("Eroare la identificarea diplomei.", "Could not find the certificate template."));
        setIsGenerating(false);
        return;
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      pdf.addImage(imgData, "PNG", 0, 0, 297, 210);
      pdf.save(`${locale === "en" ? "SmartHome_Certificate_Reznex" : "Certificat_SmartHome_Reznex"}_${userName.replace(/\s+/g, "_")}.pdf`);
    } catch (err) {
      console.error("Eroare generare PDF:", err);
      toast.error(tr("A apărut o eroare la descărcarea PDF-ului. Vă rugăm încercați din nou.", "Could not download the PDF. Please try again."));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <button
        onClick={handleDownloadPDF}
        disabled={isGenerating}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#facc15] text-zinc-950 font-black text-xs uppercase tracking-wider hover:bg-amber-400 transition-all shadow-lg hover:shadow-[#facc15]/20 active:scale-95 disabled:opacity-50 shrink-0"
      >
        {isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={16} />
            <span>{tr("Se generează PDF...", "Generating PDF...")}</span>
          </>
        ) : (
          <>
            <Download size={16} />
            <span>{tr("Finalizează cursul", "Complete the course")}</span>
          </>
        )}
      </button>

      {/* TEMPLATE DIPLOMĂ LIGHT MODE REFA CUT */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "-9999px",
          opacity: 1,
          pointerEvents: "none",
        }}
      >
        <div
          id="reznex-certificate-template"
          style={{
            width: "1123px",
            height: "794px",
            backgroundColor: "#ffffff",
            color: "#09090b",
            padding: "52px 60px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            fontFamily: "sans-serif",
            boxSizing: "border-box",
          }}
        >
          {/* Bordură dublă clasică */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              bottom: "20px",
              left: "20px",
              right: "20px",
              border: "1px solid #e4e4e7",
              borderRadius: "12px",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "26px",
              bottom: "26px",
              left: "26px",
              right: "26px",
              border: "2px solid #facc15",
              borderRadius: "8px",
              pointerEvents: "none",
            }}
          />

          {/* HEADER CERTIFICAT - LOGO EXTRA MARE */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: "10px",
            }}
          >
            {/* LOGO REZNEX MULT MAI MARE */}
            <div style={{ display: "flex", alignItems: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Reznex Logo"
                style={{
                  height: "150px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </div>

            <div style={{ textAlign: "right" }}>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#71717a",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                {tr("Data absolvirii", "Completion date")}
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "#09090b",
                  display: "block",
                }}
              >
                {new Date().toLocaleDateString(locale === "en" ? "en-GB" : "ro-RO", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* CORPUL CERTIFICATULUI */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              textAlign: "center",
              margin: "auto 0",
              padding: "10px 0",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#854d0e",
                fontSize: "12px",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                backgroundColor: "#fef9c3",
                padding: "8px 24px",
                borderRadius: "9999px",
                border: "1px solid #fef08a",
                marginBottom: "28px",
              }}
            >
              <Sparkles size={15} /> {tr("CERTIFICAT DE ABSOLVIRE", "COURSE COMPLETION CERTIFICATE")}
            </div>

            <p
              style={{
                fontSize: "16px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "#71717a",
                marginBottom: "16px",
                textTransform: "uppercase",
              }}
            >
              {tr("Se atestă prin prezenta că", "This certifies that")}
            </p>

            {/* NUMELE UTILIZATORULUI */}
            <div style={{ margin: "16px 0 24px 0" }}>
              <h2
                style={{
                  fontSize: "46px",
                  fontWeight: 600,
                  fontFamily: "Georgia, 'Playfair Display', serif",
                  color: "#09090b",
                  letterSpacing: "-0.01em",
                  lineHeight: "1.2",
                  margin: 0,
                  padding: "0 10px",
                }}
              >
                {userName || tr("Numele tău aici", "Your name here")}
              </h2>
              <div
                style={{
                  width: "120px",
                  height: "2px",
                  backgroundColor: "#facc15",
                  margin: "12px auto 0 auto",
                }}
              />
            </div>

            <p
              style={{
                maxWidth: "680px",
                margin: "0 auto",
                fontSize: "15px",
                color: "#3f3f46",
                fontWeight: 400,
                lineHeight: "1.7",
              }}
            >
              {tr("a absolvit cu succes cursul practic cuprinzând cele ", "has successfully completed the practical course, including the ")}
              <strong style={{ color: "#09090b", fontWeight: 700 }}>
                {tr("10 lecții fundamentale Smart Home", "10 core Smart Home lessons")}
              </strong>
              {tr(", demonstrând competențe în automatizări, ecosisteme locale, senzori, securitate și climatizare inteligentă.", ", demonstrating skills in automation, local ecosystems, sensors, security, and smart climate control.")}
            </p>
          </div>

          {/* FOOTER CERTIFICAT */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              paddingTop: "20px",
              borderTop: "1px solid #f4f4f5",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            {/* TEXT DISCLAIMER ACTUALIZAT */}
            <div style={{ maxWidth: "460px" }}>
              <p
                style={{
                  fontSize: "9px",
                  color: "#a1a1aa",
                  fontWeight: 400,
                  lineHeight: "1.5",
                  margin: 0,
                }}
              >
                {tr("* Acest certificat nu are valoare legală sau de acreditare oficială. Este o diplomă simbolică oferită pentru parcurgerea modulelor educaționale în cadrul comunității Reznex.", "* This certificate is not a legal or officially accredited qualification. It is a symbolic award for completing the educational modules in the Reznex community.")}
              </p>
            </div>

            {/* CREDIT REZNEX PREMIUM UȘOR OPAC */}
            <div style={{ textAlign: "right", opacity: 0.85 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  fontWeight: 900,
                  color: "#09090b",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                <CheckCircle size={15} style={{ color: "#ca8a04" }} />
                <span>REZNEX ENGINEERING NETWORK 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
// ─── PAGINA PRINCIPALĂ ────────────────────────────────────────────────────────

export default function EcosistemeSiHuburiLesson() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [userName, setUserName] = useState("");

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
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
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors bg-white/80 dark:bg-[#121215]/80 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white px-3.5 py-2 rounded-full shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>{tr("Înapoi la toate ghidurile", "Back to all guides")}</span>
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
              <Cpu size={12} className="text-[#facc15]" />
              {tr("Lecția 10 • Arhitectură și control", "Lesson 10 • Architecture and control")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("9 minute de citit", "9-minute read")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Creierul casei: Home Assistant vs. Apple și Google", "The smart home hub: Home Assistant vs. Apple and Google")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Descoperă cine comandă cu adevărat dispozitivele tale: aplicațiile comerciale simple din cloud sau un server local dedicat care îți oferă mai multă intimitate și funcționare fără internet.", "Find out what really controls your devices: simple cloud apps or a dedicated local server that can keep your smart home private and running without internet access.")}
          </p>
        </motion.header>

        {/* ANALOGIA DE BAZĂ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/20 dark:border-amber-500/20 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#facc15] text-black rounded-2xl shrink-0 hidden sm:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
                {tr("Lecția într-o singură frază", "The lesson in one sentence")}
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug dark:text-zinc-100">
                {tr("\"Ecosistemele ca Apple, Google și Tuya sunt ca niște mașini de închiriat: ușor de folosit, dar nu le deții. Home Assistant este mașina ta, pe care o poți modifica și conduce chiar și când se întrerupe internetul.\"", "\"Platforms like Apple, Google, and Tuya are like rental cars: easy to use, but not yours to customize. Home Assistant is your own car—you can modify it and keep driving even when the internet goes down.\"")}
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONȚINUT PRINCIPAL DETALIAT */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-12 text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: ECOSISTEMELE COMMERCIAL PLUG & PLAY */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Smartphone className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("1. Ecosistemele marilor platforme (Apple Home, Google Home, Amazon Alexa, Tuya)", "1. Big tech ecosystems (Apple Home, Google Home, Amazon Alexa, Tuya)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Acestea sunt aplicațiile de pe telefon sau asistenții vocali din casă. Accentul cade pe simplitate: scanezi un cod QR și dispozitivul este gata de folosit.", "These are the apps on your phone and the voice assistants around your home. They focus on simplicity: scan a QR code and the device is ready to use.")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1 dark:text-emerald-300 ">
                  <CheckCircle2 size={14} /> {tr("Avantaje", "The upsides")}
                </span>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {tr("Configurare rapidă, interfețe simple și control vocal intuitiv de pe telefon, ceas sau boxe inteligente.", "Quick setup, simple interfaces, and easy voice control from your phone, watch, or smart speaker.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-rose-900 flex items-center gap-1 dark:text-rose-300 ">
                  <AlertTriangle size={14} /> {tr("Limite și riscuri", "The trade-offs")}
                </span>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {tr("Automatizările pot fi limitate la reguli simple, iar unele funcții depind de serverele companiei și de conexiunea la internet.", "Automations may be limited to simple rules, and some features rely on the provider’s servers and your internet connection.")}
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: HOME ASSISTANT */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Server className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("2. Home Assistant: platforma pentru pasionați", "2. Home Assistant: the platform for enthusiasts")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              <strong>Home Assistant (HA)</strong> {tr("este o platformă open-source care rulează pe un computer mic instalat în locuință, precum un Raspberry Pi, un mini PC sau un Home Assistant Green.", "is an open-source platform that runs on a small computer in your home, such as a Raspberry Pi, mini PC, or Home Assistant Green.")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Workflow size={16} /> {tr("Ce îl face special?", "What makes it stand out?")}
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>{tr("Integrează produse de la diferite branduri:", "Bring different brands together:")}</strong> {tr("Controlează din aceeași aplicație becuri Philips Hue, senzori Xiaomi, aer condiționat Daikin, panouri solare și chiar mașina din garaj.", "Control Philips Hue lights, Xiaomi sensors, a Daikin air conditioner, solar panels, and even your car from one app.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>{tr("Automatizări flexibile:", "Flexible automations:")}</strong> {tr("Poți crea scenarii de tipul:", "For example:")} <em>{tr("\"Dacă producția panourilor solare depășește 2 kW, bateria mașinii este sub 80% și nimănui nu îi este frig, pornește încărcarea mașinii.\"", "\"If solar production is above 2 kW, the car battery is below 80%, and everyone is comfortable, start charging the car.\"")}</em></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>{tr("Tablouri de bord personalizate:", "Custom dashboards:")}</strong> {tr("Îți poți crea propriile ecrane de control pentru tabletele montate pe perete.", "Build your own control screens for tablets mounted on the wall.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 3: PROCESARE LOCALĂ VS CLOUD */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <CloudOff className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("3. Control local sau în cloud?", "3. Local control or cloud?")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Diferența dintre controlul local și cel prin cloud contează pentru viteza și confidențialitatea casei tale inteligente.", "Knowing the difference between local and cloud control matters for your smart home’s speed and privacy.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2 dark:bg-zinc-900">
                <span className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5 dark:text-rose-300 ">
                  <AlertTriangle size={14} /> {tr("Soluții în cloud (Tuya, Smart Life, Sonoff Cloud)", "Cloud services (Tuya, Smart Life, Sonoff Cloud)")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {tr("Comanda pleacă din telefon către serverul furnizorului și apoi se întoarce la dispozitiv. Dacă internetul sau serviciul cloud nu este disponibil, unele comenzi și automatizări pot să nu funcționeze.", "A command travels from your phone to the provider’s server and back to the device. If your internet connection or the cloud service is unavailable, some controls and automations may stop working.")}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2 dark:bg-zinc-900">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1.5 dark:text-emerald-300 ">
                  <Lock size={14} /> {tr("Soluții locale (Home Assistant, Zigbee local, Matter)", "Local setups (Home Assistant, local Zigbee, Matter)")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {locale === "en" ? "Local commands stay on your Wi-Fi or Zigbee network. They can respond faster, and occupancy data can stay at home, depending on your setup." : "Comanda circulează exclusiv în rețeaua ta locală de Wi-Fi sau Zigbee. Reacția este instantanee (sub 50 milisecunde), iar datele tale personale despre când ești acasă nu părăsesc niciodată locuința."}
                </p>
              </div>
            </div>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Comparație directă între platforme", "Platform comparison")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Platformă", "Platform")}</th>
                    <th className="py-3 px-2">{tr("Nivel de dificultate", "Setup")}</th>
                    <th className="py-3 px-2">{tr("Execuție locală", "Local control")}</th>
                    <th className="py-3 px-2">{tr("Complexitatea automatizărilor", "Automation flexibility")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Apple Home (HomeKit)</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Ușor", "Easy")}</td>
                    <td className="py-3 px-2 text-emerald-600 font-bold dark:text-emerald-300 ">{tr("Da (cu HomePod / Apple TV)", "Yes (with HomePod / Apple TV)")}</td>
                    <td className="py-3 px-2">{tr("Medie", "Moderate")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Google Home / Alexa</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Ușor", "Easy")}</td>
                    <td className="py-3 px-2 text-rose-600 font-bold dark:text-rose-300 ">{tr("Parțial / în principal prin cloud", "Partial / mostly cloud-based")}</td>
                    <td className="py-3 px-2">{tr("Redusă", "Basic")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Tuya / Smart Life</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Ușor", "Easy")}</td>
                    <td className="py-3 px-2 text-rose-600 font-bold dark:text-rose-300 ">{tr("Nu (cloud)", "No (cloud-based)")}</td>
                    <td className="py-3 px-2">{tr("Medie", "Moderate")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Home Assistant</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("Mediu / avansat", "Intermediate / advanced")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("100% local", "100% local")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Foarte flexibilă", "Highly flexible")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              {tr("Întrebări frecvente și clarificări", "Frequently asked questions")}
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Am nevoie de cunoștințe de programare pentru Home Assistant?", "Do I need to know how to code to use Home Assistant?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  <strong>{tr("Nu mai este cazul.", "Not anymore.")}</strong> {tr("În trecut necesita scrierea de cod, dar astăzi interfața sa grafică permite configurarea integrărilor și automatizărilor direct din interfața vizuală.", "Home Assistant used to require more coding. Today, you can set up integrations and automations directly through its visual interface.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Pot folosi Apple Home sau Google Home împreună cu Home Assistant?", "Can I use Apple Home or Google Home with Home Assistant?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  <strong>{tr("Da, funcționează bine împreună.", "Yes, they work well together.")}</strong> {tr("Home Assistant poate gestiona dispozitivele local, iar cele compatibile pot fi conectate la Apple Home sau Google Home pentru comenzi rapide prin Siri sau Google Assistant.", "Home Assistant can manage devices locally, while compatible devices can also appear in Apple Home or Google Home for quick Siri or Google Assistant voice commands.")}
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <ShieldCheck size={18} />
              {tr("Recomandarea Reznex:", "The Reznex take:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              {tr("Dacă vrei să configurezi rapid câteva becuri și prize, începe cu ", "For a quick setup with a few lights and plugs, start with ")}<strong>Apple Home</strong>{tr(" sau ", " or ")}<strong>Google Home</strong>{tr(". Dacă vrei automatizări mai complexe și control local, ia în calcul un sistem bazat pe ", ". If you want more complex automations and local control, consider a system built around ")}<strong>Home Assistant</strong>.
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION & SECTIUNE DIPLOMĂ PREMIUM (FINAL CURS) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-16 pt-10 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-8"
        >
          {/* NAVIGARE ANTERIOARĂ & HUB */}
          <div className="flex items-center justify-between">
            <Link
              href="/smarthome/asistenti-vocali-si-rutine"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
            >
              <ArrowLeft size={14} />
              <span>{tr("Lecția anterioară", "Previous lesson")}</span>
            </Link>

            <Link
              href="/smarthome"
              className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <span>{tr("Închide și revino la hub", "Back to the hub")}</span>
            </Link>
          </div>

          {/* CARD DIPLOMĂ FINALA (AWARDS CARD) */}
          <div className="relative rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white p-8 sm:p-12 shadow-2xl border border-zinc-800 text-center overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#facc15]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#facc15]/10 border border-[#facc15]/30 text-[#facc15] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                <Award size={16} />
                <span>{tr("Certificat de absolvire", "Course completion certificate")}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {tr("Felicitări! Ai finalizat cursul Smart Home", "Congratulations! You’ve completed the Smart Home course")}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed">
                {tr("Trece-ți numele mai jos pentru a primi certificatul de parcurgere a celor 10 lecții oferite de ", "Enter your name below to receive a certificate for completing the 10 lessons from ")}<strong className="text-white">REZNEX Engineering Network</strong>.
              </p>

              {/* INPUT NUME + BUTON GENERARE */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <input
                  type="text"
                  placeholder={tr("Scrie numele tău complet...", "Enter your full name...")}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full sm:w-72 px-5 py-3.5 rounded-full bg-zinc-900/90 border border-zinc-700 text-white placeholder-zinc-500 text-sm font-bold focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all"
                />

                <DownloadDiplomaButton userName={userName} />
              </div>

              <p className="text-[11px] text-zinc-500 font-medium dark:text-zinc-400">
                {tr("* Introdu-ți numele, iar certificatul se descarcă automat în format PDF A4.", "* Enter your name and the certificate will download as an A4 PDF.")}
              </p>
            </div>
          </div>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
