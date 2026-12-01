"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

export interface ConfirmOptions {
  title?: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "default";
}

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFn | null>(null);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();
  const en = locale === "en";
  const [request, setRequest] = useState<ConfirmOptions | null>(null);
  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const settle = useCallback((accepted: boolean) => {
    const resolve = resolverRef.current;
    resolverRef.current = null;
    setRequest(null);
    resolve?.(accepted);
  }, []);

  const confirm = useCallback<ConfirmFn>((options) => {
    if (resolverRef.current) {
      resolverRef.current(false);
    }
    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
      setRequest(options);
    });
  }, []);

  useEffect(() => {
    if (!request) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") settle(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [request, settle]);

  useEffect(() => {
    return () => {
      if (resolverRef.current) {
        resolverRef.current(false);
        resolverRef.current = null;
      }
    };
  }, []);

  const isDanger = request?.tone === "danger";
  const titleText =
    request?.title ||
    (isDanger
      ? en
        ? "Confirm deletion"
        : "Confirmă ștergerea"
      : en
      ? "Confirm action"
      : "Confirmă acțiunea");

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {request && (
        <div
          className="fixed inset-0 z-[9998] flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => settle(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reznex-confirm-title"
          aria-describedby="reznex-confirm-desc"
        >
          <div
            className="w-full max-w-md rounded-[28px] border border-zinc-200/80 bg-white p-5 shadow-2xl dark:border-white/[0.08] dark:bg-[#121215] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                  isDanger
                    ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                    : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                }`}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="min-w-0 space-y-1.5">
                <h3
                  id="reznex-confirm-title"
                  className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-lg"
                >
                  {titleText}
                </h3>
                <p
                  id="reznex-confirm-desc"
                  className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                >
                  {request.description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => settle(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 active:scale-[0.98] dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {request.cancelLabel || (en ? "Cancel" : "Anulează")}
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => settle(true)}
                className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors active:scale-[0.98] ${
                  isDanger
                    ? "bg-rose-600 text-white hover:bg-rose-700"
                    : "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                }`}
              >
                {request.confirmLabel ||
                  (isDanger
                    ? en
                      ? "Delete"
                      : "Șterge"
                    : en
                    ? "Confirm"
                    : "Confirmă")}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm(): ConfirmFn {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    throw new Error("useConfirm must be used within a ConfirmProvider");
  }
  return ctx;
}
