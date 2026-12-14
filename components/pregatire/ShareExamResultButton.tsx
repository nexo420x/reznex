"use client";

import React, { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useToast } from "@/context/ToastContext";

interface ShareExamResultButtonProps {
  classLabel: string;
  score: number;
  total: number;
  passed: boolean;
  shareUrl: string;
  locale: string;
}

export default function ShareExamResultButton({
  classLabel,
  score,
  total,
  passed,
  shareUrl,
  locale,
}: ShareExamResultButtonProps) {
  const en = locale === "en";
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const statusText = passed
      ? en
        ? "Passed"
        : "Promovat"
      : en
      ? "In progress"
      : "În pregătire";

    const text = en
      ? `I scored ${score}/${total} (${statusText}) on the ANCOM ${classLabel} practice exam on Reznex! Try it:`
      : `Am obținut ${score}/${total} (${statusText}) la simularea ANCOM ${classLabel} pe Reznex! Testează-te și tu:`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `Reznex · ANCOM ${classLabel}`,
          text,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${text} ${shareUrl}`);
      setCopied(true);
      toast.success(
        en ? "Result copied to clipboard!" : "Rezultatul a fost copiat!"
      );
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(
        en
          ? "Could not copy automatically. Share the page URL."
          : "Nu s-a putut copia automat. Poți copia linkul paginii."
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25 active:scale-[0.98]"
    >
      {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      {copied
        ? en
          ? "Copied"
          : "Copiat"
        : en
        ? "Share result"
        : "Distribuie rezultatul"}
    </button>
  );
}
