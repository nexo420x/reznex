"use client";

import React, { useState } from "react";
import { Download, Loader2, Sparkles, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";

interface DownloadDiplomaButtonProps {
  userName: string;
}

export default function DownloadDiplomaButton({ userName }: DownloadDiplomaButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { locale } = useLocale();
  const t = useTranslations();
  const toast = useToast();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleDownloadPDF = async () => {
    if (!userName.trim()) {
      toast.warning(t("diploma.enterName", "Te rugăm să îți introduci numele pentru a genera diploma!"));
      return;
    }

    setIsGenerating(true);
    triggerConfetti();
    triggerHaptic("success");

    try {
      // Import dinamic exact ca în modulul de portofoliu
      const jsPDFModule = await import("jspdf");
      const html2canvasModule = await import("html2canvas");

      const jsPDF = jsPDFModule.default || jsPDFModule;
      const html2canvas = html2canvasModule.default || html2canvasModule;

      const element = document.getElementById("reznex-certificate-template");

      if (!element) {
        toast.error(t("diploma.identifyError", "Eroare la identificarea diplomei în pagina curentă."));
        setIsGenerating(false);
        return;
      }

      // Generare Canvas
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#09090b",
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
      console.error("Eroare la generarea diplomei PDF:", err);
      toast.error(t("diploma.downloadError", "A apărut o eroare la descărcarea PDF-ului."));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      {/* BUTONUL DE GENERARE/DESCARCARE */}
      <button
        onClick={handleDownloadPDF}
        disabled={isGenerating}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_10px_30px_rgba(250,204,21,0.3)] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
      >
        {isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            <span>{t("diploma.generating", "Se generează diploma...")}</span>
          </>
        ) : (
          <>
            <Download size={18} />
            <span>{t("diploma.download", "Descarcă Diploma PDF")}</span>
          </>
        )}
      </button>

      {/* TEMPLATE DIPLOMA PDF (Isolat de layout-ul vizual) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: -9999,
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <div
          id="reznex-certificate-template"
          className="w-[1123px] h-[794px] bg-[#09090b] text-white p-16 relative flex flex-col justify-between font-sans"
          style={{ boxSizing: "border-box" }}
        >
          {/* BORDURĂ */}
          <div className="absolute inset-4 border border-zinc-800 rounded-2xl pointer-events-none" />
          <div className="absolute inset-6 border border-[#facc15]/30 rounded-xl pointer-events-none" />

          {/* BACKGROUND GLOW */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#facc15]/5 blur-[120px] rounded-full pointer-events-none" />

          {/* HEADER */}
          <div className="relative z-10 flex items-center justify-between border-b border-zinc-800/80 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#facc15] text-black flex items-center justify-center font-black text-xl">
                R
              </div>
              <div>
                <span className="text-xs font-black tracking-widest text-[#facc15] uppercase block">
                  REZNEX
                </span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                  Engineering Network
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block dark:text-zinc-400">
                {tr("ID Certificat", "Certificate ID")}: RZN-SH-2026-10L
              </span>
              <span className="text-[10px] font-bold text-zinc-400 block">
                {tr("Data", "Date")}: 03.09.2026
              </span>
            </div>
          </div>

          {/* BODY */}
          <div className="relative z-10 text-center my-auto space-y-6">
            <div className="inline-flex items-center gap-2 text-[#facc15] text-xs font-black uppercase tracking-widest bg-[#facc15]/10 px-4 py-1 rounded-full border border-[#facc15]/20">
              <Sparkles size={14} /> {tr("CERTIFICAT DE ABSOLVIRE", "CERTIFICATE OF COMPLETION")}
            </div>

            <h1 className="text-2xl font-medium tracking-wide text-zinc-300">
              {tr("Se atestă prin prezenta că", "This certifies that")}
            </h1>

            <div className="py-2">
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight underline decoration-[#facc15] underline-offset-8">
                {userName || tr("Numele Tău Aici", "Your Name Here")}
              </h2>
            </div>

            <p className="max-w-2xl mx-auto text-sm text-zinc-300 font-medium leading-relaxed">
              {tr("a parcurs cu succes cursul practic cuprinzând cele", "has successfully completed the practical course covering the")} <strong className="text-white">{tr("10 lecții fundamentale Smart Home", "10 core Smart Home lessons")}</strong> {tr("(structura valabilă până la data de 03.09.2026), dovedind cunoștințe în automatizări, ecosisteme, senzori, siguranță și climatizare inteligentă.", "(curriculum valid as of September 3, 2026), demonstrating knowledge of automation, ecosystems, sensors, safety, and smart climate control.")}
            </p>
          </div>

          {/* FOOTER */}
          <div className="relative z-10 pt-6 border-t border-zinc-800/80 flex items-end justify-between">
            <div className="space-y-1 max-w-md">
              <p className="text-[9px] text-zinc-500 font-medium leading-tight dark:text-zinc-400">
                * {tr("NOTĂ: Acest certificat atestă parcurgerea celor 10 ghiduri educaționale pe platforma Reznex până la data de 03.09.2026 și nu reprezintă o diplomă acreditată de stat. Este un simbol de recunoaștere oferit comunității noastre.", "DISCLAIMER: This certificate recognizes completion of the 10 educational guides on Reznex as of September 3, 2026. It is not a state-accredited diploma; it is a token of recognition from our community.")}
              </p>
            </div>

            <div className="text-right space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#facc15]">
                <CheckCircle size={14} />
                <span>REZNEX ENGINEERING NETWORK 2026</span>
              </div>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                SMART HOME ACADEMY
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
