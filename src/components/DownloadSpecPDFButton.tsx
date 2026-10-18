"use client";

import { useEffect, useState, useMemo } from "react";
import { pdf } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { FileText, Loader2, Download } from "lucide-react";
import TechnicalSpecPDF, { SpecItemData } from "./TechnicalSpecPDF";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";
import { ensurePdfFonts } from "@/lib/pdf-fonts";

interface DownloadSpecPDFButtonProps {
  item: SpecItemData;
}

async function toDataUrl(url: string): Promise<string | null> {
  let objectUrl: string | null = null;
  try {
    if (url.startsWith("data:")) return url;
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    objectUrl = URL.createObjectURL(blob);

    // react-pdf cannot decode every browser format (notably WebP/AVIF).
    // Rasterize the downloaded image to JPEG before passing it to the PDF.
    return await new Promise<string>((resolve, reject) => {
      const image = new window.Image();
      image.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const maxDimension = 1600;
          const scale = Math.min(
            1,
            maxDimension / Math.max(image.naturalWidth, image.naturalHeight)
          );
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          if (!canvas.width || !canvas.height) {
            reject(new Error("Imagine fără dimensiuni valide"));
            return;
          }
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("Canvas indisponibil"));
            return;
          }
          context.fillStyle = "#FFFFFF";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.9));
        } catch (error) {
          reject(error);
        }
      };
      image.onerror = () => reject(new Error("Imaginea nu poate fi decodată"));
      image.src = objectUrl as string;
    });
  } catch (error) {
    console.warn("Imaginea nu a putut fi pregătită pentru PDF:", url, error);
    return null;
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
}

export default function DownloadSpecPDFButton({ item }: DownloadSpecPDFButtonProps) {
  const [isClient, setIsClient] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [isGeneratingQr, setIsGeneratingQr] = useState(true);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [generatedPdfUrl, setGeneratedPdfUrl] = useState<string | null>(null);
  const t = useTranslations();

  // Link direct către pagina antenei sau a proiectului de pe Reznex
  const itemSlug = item.slug || item.id || "";
  const pagePath = item.type === "antenna" ? `antene/${itemSlug}` : `projects/${itemSlug}`;
  const targetUrl = `https://reznex.ro/${pagePath}`;

  const securityHash = useMemo(() => {
    const cleanId = item.id ? item.id.replace(/-/g, "").toUpperCase() : "00000000";
    return `RZX-${cleanId.slice(0, 4)}-${cleanId.slice(-4)}`;
  }, [item.id]);

  useEffect(() => {
    setIsClient(true);

    async function generateQr() {
      try {
        const url = await QRCode.toDataURL(targetUrl, {
          margin: 1,
          width: 120,
          color: {
            dark: "#0F172A",
            light: "#FFFFFF",
          },
        });
        setQrCodeUrl(url);
      } catch (err) {
        console.error("Eroare generare QR spec PDF:", err);
      } finally {
        setIsGeneratingQr(false);
      }
    }

    generateQr();
  }, [targetUrl]);

  useEffect(() => () => {
    if (generatedPdfUrl) URL.revokeObjectURL(generatedPdfUrl);
  }, [generatedPdfUrl]);

  if (!isClient) return null;

  if (isGeneratingQr) {
    return (
      <button
        disabled
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-xs font-bold text-zinc-400 shadow-xs cursor-wait"
      >
        <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-500" />
        <span>{t("pdf.preparing", "Se pregătește PDF...")}</span>
      </button>
    );
  }

  const fileName = `Fisa_Tehnica_Reznex_${(item.title || "Proiect").replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;

  const handleDownload = async () => {
    if (isGeneratingPdf) return;

    setIsGeneratingPdf(true);
    setPdfError(null);
    if (generatedPdfUrl) {
      URL.revokeObjectURL(generatedPdfUrl);
      setGeneratedPdfUrl(null);
    }
    triggerHaptic("click");

    // iOS blocks a new tab opened only after an async operation. Reserve it
    // during the user gesture, then navigate it to the generated PDF.
    const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const mobileTab = isMobileDevice ? window.open("", "_blank") : null;
    if (mobileTab) mobileTab.opener = null;

    try {
      await ensurePdfFonts();
      const sourceImages = (item.imageUrls?.length
        ? item.imageUrls
        : item.imageUrl
          ? [item.imageUrl]
          : []
      ).slice(0, 4);
      const preparedImages = (await Promise.all(sourceImages.map(toDataUrl))).filter(
        (image): image is string => Boolean(image)
      );
      const pdfItem: SpecItemData = {
        ...item,
        imageUrl: preparedImages[0],
        imageUrls: preparedImages,
      };
      const pdfDocument = (
        <TechnicalSpecPDF
          item={pdfItem}
          qrCodeUrl={qrCodeUrl}
          securityHash={securityHash}
        />
      );
      const pdfInstance = pdf(pdfDocument);
      // React 19 commits the renderer container asynchronously. Wait for the
      // document to mount before react-pdf reads its props.
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
      const blob = await pdfInstance.toBlob();
      const blobUrl = URL.createObjectURL(blob);
      setGeneratedPdfUrl(blobUrl);
      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = fileName;
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      if (mobileTab) {
        mobileTab.location.href = blobUrl;
      }

    } catch (error) {
      console.error("Eroare la generarea fișei tehnice PDF:", error);
      if (mobileTab) mobileTab.close();
      const detail = error instanceof Error && error.message ? ` (${error.message})` : "";
      setPdfError(`${t("pdf.error", "Nu s-a putut genera PDF-ul. Încearcă din nou.")}${detail}`);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleDownload}
        disabled={isGeneratingPdf}
        className="inline-flex items-center gap-2 rounded-xl border border-amber-400/70 dark:border-amber-400/30 bg-amber-400/15 dark:bg-amber-400/10 hover:bg-amber-400/25 dark:hover:bg-amber-400/20 text-amber-950 dark:text-amber-300 px-3.5 py-2 text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-xs cursor-pointer disabled:cursor-wait disabled:opacity-70"
        title={t("pdf.downloadSpecTitle", "Descarcă fișa tehnică PDF cu cod QR către pagina antenei")}
      >
        {isGeneratingPdf ? (
          <Loader2 className="h-4 w-4 animate-spin text-amber-700 dark:text-amber-300 " />
        ) : (
          <FileText className="h-4 w-4 text-amber-700 dark:text-amber-400" />
        )}
        <span>{isGeneratingPdf ? t("pdf.generating", "Se generează PDF...") : t("pdf.spec", "Fișă Tehnică PDF")}</span>
        <Download className="h-3.5 w-3.5 text-amber-800 dark:text-amber-300 opacity-80" />
      </button>
      {pdfError && <span className="text-xs font-semibold text-rose-600 dark:text-rose-300 ">{pdfError}</span>}
      {generatedPdfUrl && (
        <a
          href={generatedPdfUrl}
          download={fileName}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2"
        >
          {t("pdf.downloadFallback", "PDF-ul e pregătit. Apasă aici dacă descărcarea nu a pornit.")}
        </a>
      )}
    </div>
  );
}
