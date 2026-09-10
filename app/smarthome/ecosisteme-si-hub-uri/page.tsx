"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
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
      alert("Te rugăm să îți introduci numele pentru a genera diploma!");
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
        alert("Eroare la identificarea diplomei.");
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
      pdf.save(`Certificat_SmartHome_Reznex_${userName.replace(/\s+/g, "_")}.pdf`);
    } catch (err) {
      console.error("Eroare generare PDF:", err);
      alert("A apărut o eroare la descărcarea PDF-ului. Vă rugăm încercați din nou.");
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
            <span>Se generează PDF...</span>
          </>
        ) : (
          <>
            <Download size={16} />
            <span>Finalizează Cursul</span>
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
                Data Absolvirii
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: "#09090b",
                  display: "block",
                }}
              >
                {new Date().toLocaleDateString("ro-RO", {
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
              <Sparkles size={15} /> CERTIFICAT DE ABSOLVIRE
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
              Se atestă prin prezenta că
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
                {userName || "Numele Tău Aici"}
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
              a absolvit cu succes cursul practic cuprinzând cele{" "}
              <strong style={{ color: "#09090b", fontWeight: 700 }}>
                10 lecții fundamentale Smart Home
              </strong>
              , demonstrând competențe în automatizări, ecosisteme locale, senzori, securitate și climatizare inteligentă.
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
                * Acest certificat nu are valoare legală sau de acreditare oficială. Este o diplomă simbolică oferită pentru parcurgerea modulelor educaționale în cadrul comunității Reznex.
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
  const [userName, setUserName] = useState("");

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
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
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors bg-white/80 border border-zinc-200/80 px-3.5 py-2 rounded-full shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>Înapoi la toate ghidurile</span>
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
              Lecția 10 • Arhitectură & Control
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 9 minute de citit
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Creierul Casei: Home Assistant vs Apple/Google
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Descoperă cine comandă cu adevărat dispozitivele tale: aplicațiile comerciale simple din Cloud sau un server local dedicat care îți garantează intimitatea și funcționarea fără internet.
          </p>
        </motion.header>

        {/* ANALOGIA DE BAZĂ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-amber-500/10 border border-amber-500/20 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#facc15] text-black rounded-2xl shrink-0 hidden sm:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                Lecția într-o singură frază
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug">
                "Ecosistemele ca Apple, Google și Tuya sunt ca niște mașini de închiriat: ușor de condus, dar nu le deții. Home Assistant este propria ta mașină pe care o poți modifica, repara și conduce chiar și când se blochează drumul spre internet."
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
          className="space-y-12 text-zinc-800 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: ECOSISTEMELE COMMERCIAL PLUG & PLAY */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Smartphone className="text-zinc-400 stroke-[2.5]" size={22} />
              1. Ecosistemele Big Tech (Apple Home, Google Home, Amazon Alexa, Tuya)
            </h2>
            <p className="font-medium text-zinc-600">
              Acestea sunt aplicațiile gata instalate pe telefon sau asistenții vocali de pe noptieră. Ele pun accentul pe simplitate extremă: scanezi un cod QR și dispozitivul funcționează.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1">
                  <CheckCircle2 size={14} /> Avantaje Big Tech
                </span>
                <p className="text-xs font-semibold text-zinc-700">
                  Instalare în 30 de secunde, interfețe foarte curate, control vocal intuitiv din telefon, ceas sau boxe inteligente.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-rose-900 flex items-center gap-1">
                  <AlertTriangle size={14} /> Limite & Riscuri
                </span>
                <p className="text-xs font-semibold text-zinc-700">
                  Automatizări rigide (ex: "dacă X atunci Y", fără reguli complexe), dependență de serverele companiei și risc de întrerupere dacă pătrunde o pană de internet.
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: HOME ASSISTANT */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Server className="text-zinc-400 stroke-[2.5]" size={22} />
              2. Home Assistant (Standardul Suprem pentru Pasionați)
            </h2>
            <p className="font-medium text-zinc-600">
              <strong>Home Assistant (HA)</strong> este un sistem de operare open-source care rulează pe un mic microcalculator instalat la tine în casă (ex: Raspberry Pi, Mini PC sau un server dedicat numit Home Assistant Green).
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Workflow size={16} /> De ce este Home Assistant lider incontestabil?
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Integrează ORICE brand:</strong> Pune în aceeași aplicație becuri Philips Hue, senzori Xiaomi, aer condiționat Daikin, panouri solare și mașina din garaj.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Automatizări Fără Limite:</strong> Poți crea scenarii de tipul: <em>"Dacă producția panourilor solare depășește 2kW ȘI bateria mașinii e sub 80% ȘI nimănui nu îi e frig în casă, pornește încărcarea mașinii."</em></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Tablouri de Bord (Dashboards) Custom:</strong> Îți poți crea propriile ecrane de control pe tablete montate pe perete.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 3: PROCESARE LOCALĂ VS CLOUD */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <CloudOff className="text-zinc-400 stroke-[2.5]" size={22} />
              3. Bătălia Decisivă: Control Local vs. Cloud
            </h2>
            <p className="font-medium text-zinc-600">
              Înțelegerea diferenței dintre controlul local și cel bazat pe Cloud este cel mai important pas pentru securitatea și viteza casei tale.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                  <AlertTriangle size={14} /> Soluții Cloud (Tuya, Smart Life, Sonoff Cloud)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                  Când apeși pe butonul din telefon, semnalul pleacă de la tine din casă spre un server din China sau Europa, iar de acolo se întoarce la becul tău. Dacă pică conexiunea la internet sau serverul producătorului intră în mentenanță, automatizările se opresc complet.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
                  <Lock size={14} /> Soluții Locale (Home Assistant, Zigbee Local, Matter)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                  Comanda circulează exclusiv în rețeaua ta locală de Wi-Fi sau Zigbee. Reacția este instantanee (sub 50 milisecunde), iar datele tale personale despre când ești acasă nu părăsesc niciodată locuința.
                </p>
              </div>
            </div>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Comparație Directă Platforme</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Platformă</th>
                    <th className="py-3 px-2">Nivel Dificultate</th>
                    <th className="py-3 px-2">Execuție Locală</th>
                    <th className="py-3 px-2">Complexitate Automatizări</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Apple Home (HomeKit)</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Ușor</td>
                    <td className="py-3 px-2 text-emerald-600 font-bold">Da (cu HomePod / Apple TV)</td>
                    <td className="py-3 px-2">Medie</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Google Home / Alexa</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Ușor</td>
                    <td className="py-3 px-2 text-rose-600 font-bold">Partial / Mai ales Cloud</td>
                    <td className="py-3 px-2">Scăzută</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Tuya / Smart Life</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Ușor</td>
                    <td className="py-3 px-2 text-rose-600 font-bold">Nu (Cloud)</td>
                    <td className="py-3 px-2">Medie</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Home Assistant</td>
                    <td className="py-3 px-2 font-bold text-amber-600">Mediu / Avansat</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">100% Local</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Nelimitată</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200/80">
            <h3 className="text-lg font-black text-zinc-950 flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              Întrebări Frecvente & Clarificări
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Am nevoie de cunoștințe de programare pentru Home Assistant?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  <strong>Nu mai este cazul.</strong> În trecut necesita scrierea de cod, dar astăzi interfața sa grafică permite configurarea integrărilor, crearea automatizărilor și crearea filtrelor direct prin apăsări de butoane în interfața vizuală.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Pot folosi Apple Home sau Google Home ÎMPREUNĂ cu Home Assistant?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  <strong>Da, este combinația ideală!</strong> Home Assistant poate funcționa ca "creierul" din spate care gestionează totul local, iar prin expunerea dispozitivelor către Apple Home sau Google Home poți folosi Siri sau Google Assistant pentru comenzi vocale rapide pe telefon.
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <ShieldCheck size={18} />
              Verdictul Reznex:
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              Dacă vrei o configurare rapidă fără bătăi de cap pentru câteva becuri și prize, începe cu <strong>Apple Home</strong> sau <strong>Google Home</strong>. Dar dacă construiești o casă de la zero, dorești automatizări complexe și pui preț pe confidențialitatea datelor tale, investește de la început într-un sistem bazat pe <strong>Home Assistant</strong>!
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION & SECTIUNE DIPLOMĂ PREMIUM (FINAL CURS) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-16 pt-10 border-t border-zinc-200/80 space-y-8"
        >
          {/* NAVIGARE ANTERIOARĂ & HUB */}
          <div className="flex items-center justify-between">
            <Link
              href="/smarthome/asistenti-vocali-si-rutine"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
            >
              <ArrowLeft size={14} />
              <span>Lecția anterioară</span>
            </Link>

            <Link
              href="/smarthome"
              className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
            >
              <span>Închide și revino la Hub</span>
            </Link>
          </div>

          {/* CARD DIPLOMĂ FINALA (AWARDS CARD) */}
          <div className="relative rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white p-8 sm:p-12 shadow-2xl border border-zinc-800 text-center overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#facc15]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#facc15]/10 border border-[#facc15]/30 text-[#facc15] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                <Award size={16} />
                <span>Certificat de Absolvire</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Felicitări! Ai finalizat cursul Smart Home
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed">
                Trece-ți numele mai jos pentru a primi certificatul oficial de parcurgere a celor 10 lecții esențiale oferite de <strong className="text-white">REZNEX Engineering Network</strong>.
              </p>

              {/* INPUT NUME + BUTON GENERARE */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <input
                  type="text"
                  placeholder="Scrie numele tău complet..."
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full sm:w-72 px-5 py-3.5 rounded-full bg-zinc-900/90 border border-zinc-700 text-white placeholder-zinc-500 text-sm font-bold focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all"
                />

                <DownloadDiplomaButton userName={userName} />
              </div>

              <p className="text-[11px] text-zinc-500 font-medium">
                * Tu doar trebuie să îți treci numele. Diploma se descarcă automat în format PDF A4.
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