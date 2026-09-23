"use client";

import { useEffect, useState, useMemo } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { FileText, Loader2, Download } from "lucide-react";
import TechnicalSpecPDF, { SpecItemData } from "./TechnicalSpecPDF";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";

interface DownloadSpecPDFButtonProps {
  item: SpecItemData;
}

export default function DownloadSpecPDFButton({ item }: DownloadSpecPDFButtonProps) {
  const [isClient, setIsClient] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [isGeneratingQr, setIsGeneratingQr] = useState(true);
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

  if (!isClient) return null;

  if (isGeneratingQr) {
    return (
      <button
        disabled
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-bold text-zinc-400 shadow-xs cursor-wait"
      >
        <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-500" />
        <span>{t("pdf.preparing", "Se pregătește PDF...")}</span>
      </button>
    );
  }

  const fileName = `Fisa_Tehnica_Reznex_${(item.title || "Proiect").replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;

  return (
    <PDFDownloadLink
      document={
        <TechnicalSpecPDF
          item={item}
          qrCodeUrl={qrCodeUrl}
          securityHash={securityHash}
        />
      }
      fileName={fileName}
    >
      {({ loading }) => (
        <button
          type="button"
          onClick={() => triggerHaptic("click")}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-400/70 bg-amber-400/15 hover:bg-amber-400/25 text-amber-950 px-3.5 py-2 text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-xs cursor-pointer"
          title={t("pdf.downloadSpecTitle", "Descarcă fișa tehnică PDF cu cod QR către pagina antenei")}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-amber-700" />
          ) : (
            <FileText className="h-4 w-4 text-amber-700" />
          )}
          <span>{loading ? t("pdf.generating", "Se generează PDF...") : t("pdf.spec", "Fișă Tehnică PDF")}</span>
          <Download className="h-3.5 w-3.5 text-amber-800 opacity-80" />
        </button>
      )}
    </PDFDownloadLink>
  );
}
