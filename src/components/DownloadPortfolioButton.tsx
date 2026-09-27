"use client";

import { useEffect, useState, useMemo } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { Download, Loader2 } from "lucide-react";
import PortfolioPDF, { Project, UserProfile } from "./PortfolioPDF";
import { supabase } from "@/lib/supabase";
import { useLocale, useTranslations } from "@/context/LocaleContext";

interface Props {
  user: UserProfile;
  projects?: Project[];
}

export default function DownloadPortfolioButton({ user, projects: initialProjects = [] }: Props) {
  const [isClient, setIsClient] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [fetchedProjects, setFetchedProjects] = useState<Project[]>(initialProjects);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const { locale } = useLocale();
  const t = useTranslations();

  const userId = user?.id || "";

  // Hash unic și stabil derivat din ID-ul utilizatorului (fără Math.random)
  const securityHash = useMemo(() => {
    if (!userId) return "GUEST-0000";
    const cleanId = userId.replace(/-/g, "").toUpperCase();
    return `RZX-${cleanId.slice(0, 4)}-${cleanId.slice(-4)}`;
  }, [userId]);

  // URL-ul direct pe care îl scanează codul QR
  const verifyUrl = `https://reznex.ro/verify/${userId}`;

  useEffect(() => {
    setIsClient(true);

    async function loadDataAndQr() {
      if (!userId) {
        setLoadingProjects(false);
        return;
      }

      // 1. Generare QR Code cu link direct
      try {
        const url = await QRCode.toDataURL(verifyUrl, { margin: 1, width: 120 });
        setQrCodeUrl(url);
      } catch (err) {
        console.error("Eroare generare QR:", err);
      }

      // 2. Preluare proiecte
      try {
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Eroare Supabase:", error);
        } else if (data) {
          setFetchedProjects(data);
        }
      } catch (err) {
        console.error("Eroare preluare proiecte:", err);
      } finally {
        setLoadingProjects(false);
      }
    }

    loadDataAndQr();
  }, [userId, verifyUrl]);

  if (!isClient) return null;

  if (loadingProjects) {
    return (
      <button disabled className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-200 text-zinc-500 text-xs font-black">
        <Loader2 size={15} className="animate-spin" />
        <span>{t("pdf.loadingData", "Se încarcă datele...")}</span>
      </button>
    );
  }

  const pdfKey = `pdf-${fetchedProjects.length}-${qrCodeUrl ? "qr" : "noqr"}`;

  return (
    <PDFDownloadLink
      key={pdfKey}
      document={
        <PortfolioPDF
          user={user}
          projects={fetchedProjects}
          qrCodeUrl={qrCodeUrl}
          securityHash={securityHash}
          locale={locale}
          assetBaseUrl={window.location.origin}
        />
      }
      fileName={`Portofoliu_Reznex_${(user?.full_name || "Utilizator").replace(/\s+/g, "_")}.pdf`}
    >
      {({ loading }) => (
        <button
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black text-xs font-black transition-all shadow-md hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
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
      )}
    </PDFDownloadLink>
  );
}
