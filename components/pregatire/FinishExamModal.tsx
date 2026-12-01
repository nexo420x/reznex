"use client";

import React, { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

interface FinishExamModalProps {
  open: boolean;
  unansweredCount: number;
  locale: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function FinishExamModal({
  open,
  unansweredCount,
  locale,
  onCancel,
  onConfirm,
}: FinishExamModalProps) {
  const en = locale === "en";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const title = en ? "Finish exam simulation?" : "Închei simularea?";
  const message =
    unansweredCount === 0
      ? en
        ? "You have answered all questions. Are you sure you want to submit your simulation?"
        : "Ai răspuns la toate întrebările. Sigur vrei să închei și să vezi rezultatele?"
      : unansweredCount === 1
      ? en
        ? "You still have 1 unanswered question. Are you sure you want to finish?"
        : "Mai ai 1 întrebare fără răspuns. Sigur închei?"
      : en
      ? `You still have ${unansweredCount} unanswered questions. Are you sure you want to finish?`
      : `Mai ai ${unansweredCount} întrebări fără răspuns. Sigur închei?`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="finish-exam-title"
    >
      <div
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/[0.08] dark:bg-[#121215]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h3
              id="finish-exam-title"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              {title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.08] dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {en ? "Keep going" : "Continuă simularea"}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            {en ? "Yes, finish exam" : "Da, încheie simularea"}
          </button>
        </div>
      </div>
    </div>
  );
}
