"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { pdf } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { Download, Loader2 } from "lucide-react";
import PortfolioPDF, { Project, UserProfile } from "./PortfolioPDF";
import { supabase } from "@/lib/supabase";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { ensurePdfFonts } from "@/lib/pdf-fonts";

interface Props {
  user: UserProfile;
  projects?: Project[];
}

const EMPTY_PROJECTS: Project[] = [];

async function fetchAssetAsDataUrl(url: string): Promise<string> {
  const response = await fetch(url, { credentials: "same-origin", cache: "force-cache" });
  if (!response.ok) {
    throw new Error(`PDF asset request failed (${response.status}): ${url}`);
  }

  const blob = await response.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error(`PDF asset could not be converted: ${url}`));
    };
    reader.onerror = () => reject(reader.error || new Error(`PDF asset could not be read: ${url}`));
    reader.readAsDataURL(blob);
  });
}

export default function DownloadPortfolioButton({ user, projects: initialProjects = EMPTY_PROJECTS }: Props) {
  const [isClient, setIsClient] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [fetchedProjects, setFetchedProjects] = useState<Project[]>(initialProjects);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [projectsError, setProjectsError] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [generatedPdfUrl, setGeneratedPdfUrl] = useState<string | null>(null);
  const { locale } = useLocale();
  const t = useTranslations();
  const userId = user?.id || "";

  const securityHash = useMemo(() => {
    if (!userId) return "GUEST-0000";
    const cleanId = userId.replace(/-/g, "").toUpperCase();
    return `RZX-${cleanId.slice(0, 4)}-${cleanId.slice(-4)}`;
  }, [userId]);

  const verifyUrl = `https://reznex.ro/verify/${userId}`;

  const loadProjects = useCallback(async () => {
    if (!userId) {
      setFetchedProjects(initialProjects);
      setProjectsError(false);
      setLoadingProjects(false);
      return;
    }

    setLoadingProjects(true);
    setProjectsError(false);
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setFetchedProjects(data || []);
    } catch (error) {
      console.error("Portfolio project query failed:", error);
      setProjectsError(true);
    } finally {
      setLoadingProjects(false);
    }
  }, [initialProjects, userId]);

  useEffect(() => {
    setIsClient(true);
    void loadProjects();

    QRCode.toDataURL(verifyUrl, { margin: 1, width: 120 })
      .then(setQrCodeUrl)
      .catch((error) => console.error("Portfolio QR generation failed:", error));
  }, [loadProjects, verifyUrl]);

  useEffect(() => () => {
    if (generatedPdfUrl) URL.revokeObjectURL(generatedPdfUrl);
  }, [generatedPdfUrl]);

  const handleDownload = async () => {
    if (isGeneratingPdf || projectsError) return;

    setIsGeneratingPdf(true);
    setPdfError(null);
    if (generatedPdfUrl) {
      URL.revokeObjectURL(generatedPdfUrl);
      setGeneratedPdfUrl(null);
    }
    triggerHaptic("click");

    const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const mobileTab = isMobileDevice ? window.open("", "_blank") : null;
    if (mobileTab) mobileTab.opener = null;

    try {
      await ensurePdfFonts();
      const assetOrigin = window.location.origin;
      const [logo, signature, stamp] = await Promise.all([
        fetchAssetAsDataUrl(new URL("/logo-nobg.png", assetOrigin).href),
        fetchAssetAsDataUrl(new URL("/petru%20sign.png", assetOrigin).href),
        fetchAssetAsDataUrl(new URL("/reznex%20stamp.png", assetOrigin).href),
      ]);
      const pdfDocument = (
        <PortfolioPDF
          user={user}
          projects={fetchedProjects}
          qrCodeUrl={qrCodeUrl}
          securityHash={securityHash}
          locale={locale}
          assetBaseUrl={window.location.origin}
          assets={{
            logo,
            signature,
            stamp,
          }}
        />
      );
      const pdfInstance = pdf(pdfDocument);
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
      const blob = await pdfInstance.toBlob();
      const blobUrl = URL.createObjectURL(blob);
      setGeneratedPdfUrl(blobUrl);
      const safeName = (user?.full_name || "Utilizator")
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9_-]+/g, "_");
      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = `Portofoliu_Reznex_${safeName}.pdf`;
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      if (mobileTab) mobileTab.location.href = blobUrl;
    } catch (error) {
      console.error("Portfolio PDF generation failed:", error);
      mobileTab?.close();
      const detail = error instanceof Error && error.message ? ` (${error.message})` : "";
      setPdfError(`${t("pdf.error", "Nu s-a putut genera PDF-ul. Încearcă din nou.")}${detail}`);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  if (!isClient) return null;

  if (loadingProjects) {
    return (
      <button disabled className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-200 text-zinc-500 text-xs font-black dark:bg-zinc-800 dark:text-zinc-400">
        <Loader2 size={15} className="animate-spin" />
        <span>{t("pdf.loadingData", "Se încarcă datele...")}</span>
      </button>
    );
  }

  if (projectsError) {
    return (
      <div className="flex flex-col items-start gap-1">
        <button
          type="button"
          onClick={() => void loadProjects()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-black"
        >
          {t("pdf.retryProjects", "Reîncearcă încărcarea proiectelor")}
        </button>
        <span role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-300 ">
          {t("pdf.projectsError", "Proiectele nu s-au încărcat. Verifică sesiunea și încearcă din nou.")}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleDownload}
        disabled={isGeneratingPdf}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black text-xs font-black transition-all shadow-md hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
      >
        {isGeneratingPdf ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            <span>{t("pdf.generating", "Se generează PDF...")}</span>
          </>
        ) : (
          <>
            <Download size={15} />
            <span>{t("pdf.downloadPortfolio", "Descarcă Portofoliu PDF")} ({fetchedProjects.length})</span>
          </>
        )}
      </button>
      {pdfError && <span role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-300 ">{pdfError}</span>}
      {generatedPdfUrl && (
        <a
          href={generatedPdfUrl}
          download={`Portofoliu_Reznex_${(user?.full_name || "Utilizator").replace(/[^a-zA-Z0-9_-]+/g, "_")}.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-zinc-700 underline underline-offset-2 dark:text-zinc-200"
        >
          {t("pdf.portfolioFallback", "Portofoliul e pregătit. Apasă aici dacă descărcarea nu a pornit.")}
        </a>
      )}
    </div>
  );
}
