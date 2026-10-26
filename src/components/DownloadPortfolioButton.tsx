"use client";

import { useEffect, useRef, useState } from "react";
import { pdf } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { Download, FileText, Loader2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import PortfolioPDF, { Project, UserProfile } from "./PortfolioPDF";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { ensurePdfFonts } from "@/lib/pdf-fonts";
import type { PortfolioDraft } from "@/lib/portfolio";
import { portfolioMessages, type PortfolioMessageKey } from "@/lib/portfolio-messages";

interface Props { user: UserProfile; projects?: Project[]; draft?: PortfolioDraft }

async function fetchAssetAsDataUrl(url: string): Promise<string> {
  const response = await fetch(url, { credentials: "same-origin", cache: "force-cache" });
  if (!response.ok) throw new Error(`PDF asset request failed (${response.status})`);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Invalid asset"));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export default function DownloadPortfolioButton({ user, projects = [], draft }: Props) {
  const { locale } = useLocale();
  const t = useTranslations();
  const p = (key: PortfolioMessageKey) => t(`portfolioStudio.${key}`, portfolioMessages[key][0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [result, setResult] = useState<{ url: string; fingerprint: string } | null>(null);
  const fingerprint = JSON.stringify({ user, projects, draft, locale });
  const currentFingerprint = useRef(fingerprint);
  const mounted = useRef(true);
  const generating = useRef(false);
  useEffect(() => { currentFingerprint.current = fingerprint; }, [fingerprint]);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url); }, [result]);
  const validResult = result?.fingerprint === fingerprint ? result : null;
  const filename = `${locale === "en" ? "Portfolio" : "Portofoliu"}_Reznex_${(user.full_name || user.username || "Reznex").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9_-]+/g, "_")}.pdf`;

  async function generate() {
    if (generating.current || !projects.length || !draft) return;
    generating.current = true;
    setBusy(true);
    setError(false);
    setResult(null);
    try {
      await ensurePdfFonts();
      const [logo, signature, stamp, qrCodeUrl] = await Promise.all([
        fetchAssetAsDataUrl("/logo-nobg.png"),
        fetchAssetAsDataUrl("/petru%20sign.png"),
        fetchAssetAsDataUrl("/reznex%20stamp.png"),
        QRCode.toDataURL(`https://reznex.ro/verify/${encodeURIComponent(user.id)}`, { margin: 1, width: 160 }),
      ]);
      const blob = await pdf(<PortfolioPDF user={user} projects={projects} draft={draft} qrCodeUrl={qrCodeUrl} locale={locale} assetBaseUrl={window.location.origin} assets={{ logo, signature, stamp }} />).toBlob();
      if (mounted.current && currentFingerprint.current === fingerprint) setResult({ url: URL.createObjectURL(blob), fingerprint });
    } catch (cause) {
      console.error("Portfolio PDF generation failed:", cause);
      if (mounted.current) setError(true);
    } finally {
      generating.current = false;
      if (mounted.current) setBusy(false);
    }
  }

  if (!draft) return <Link href="/portofoliu" className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-5 py-3 text-sm font-semibold text-zinc-950"><FileText size={16} />{p("open")}<ArrowUpRight size={16} /></Link>;

  return <div className="space-y-4">
    <p className="text-sm text-zinc-500 dark:text-zinc-400">{p("previewHelp")}</p>
    <button type="button" onClick={() => void generate()} disabled={busy || !projects.length} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-sm font-semibold text-zinc-950 transition hover:bg-[#eab308] disabled:opacity-50">
      {busy ? <Loader2 size={17} className="animate-spin" /> : <FileText size={17} />}
      {busy ? t("pdf.generating", "Se generează PDF...") : p("preview")}
    </button>
    {!projects.length && <p role="status" className="text-sm">{p("noSelection")}</p>}
    {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{t("pdf.error", "Nu s-a putut genera PDF-ul. Încearcă din nou.")}</p>}
    {validResult && <div className="space-y-4">
      <p role="status" className="text-sm">{p("previewReady")}</p>
      <div className="flex flex-wrap gap-3">
        <a href={validResult.url} download={filename} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-950 px-5 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"><Download size={16} />{p("download")}</a>
        <a href={validResult.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">{p("openPdf")}<ArrowUpRight size={15} /></a>
      </div>
      <iframe title={p("previewTitle")} src={validResult.url} className="h-[70vh] min-h-96 w-full rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-700" />
    </div>}
  </div>;
}
