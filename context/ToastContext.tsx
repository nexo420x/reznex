"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  AlertTriangle, 
  X,
  Sparkles 
} from "lucide-react";

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastContextType {
  toast: {
    success: (title: string, description?: string, options?: Partial<ToastItem>) => void;
    error: (title: string, description?: string, options?: Partial<ToastItem>) => void;
    info: (title: string, description?: string, options?: Partial<ToastItem>) => void;
    warning: (title: string, description?: string, options?: Partial<ToastItem>) => void;
    show: (item: Omit<ToastItem, "id">) => void;
    dismiss: (id: string) => void;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback((item: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const duration = item.duration ?? 4500;
    const newToast: ToastItem = { ...item, id, duration };

    setToasts((prev) => [...prev.slice(-4), newToast]); // max 5 toasts

    if (duration > 0) {
      setTimeout(() => {
        dismiss(id);
      }, duration);
    }
  }, [dismiss]);

  const success = useCallback((title: string, description?: string, options?: Partial<ToastItem>) => {
    show({ type: "success", title, description, ...options });
  }, [show]);

  const error = useCallback((title: string, description?: string, options?: Partial<ToastItem>) => {
    show({ type: "error", title, description, ...options });
  }, [show]);

  const info = useCallback((title: string, description?: string, options?: Partial<ToastItem>) => {
    show({ type: "info", title, description, ...options });
  }, [show]);

  const warning = useCallback((title: string, description?: string, options?: Partial<ToastItem>) => {
    show({ type: "warning", title, description, ...options });
  }, [show]);

  return (
    <ToastContext.Provider value={{ toast: { success, error, info, warning, show, dismiss } }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context.toast;
}

// ─── COMPONENTA CONTAINER SI TOAST INDIVIDUAL LIQUID GLASS ─────────────────

function ToastContainer({ toasts, onDismiss }: { toasts: ToastItem[]; onDismiss: (id: string) => void }) {
  return (
    <div 
      aria-live="polite" 
      className="fixed top-5 right-4 sm:right-6 z-[9999] flex flex-col gap-3 max-w-[400px] w-full pointer-events-none"
    >
      <AnimatePresence mode="sync">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 stroke-[2.5]" />,
    error: <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 stroke-[2.5]" />,
    info: <Sparkles className="h-5 w-5 text-amber-500 shrink-0 stroke-[2.5]" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 stroke-[2.5]" />,
  };

  const accentStyles = {
    success: "border-emerald-500/30 bg-emerald-500/5 shadow-[0_15px_35px_rgba(16,185,129,0.12)]",
    error: "border-rose-500/30 bg-rose-500/5 shadow-[0_15px_35px_rgba(244,63,94,0.12)]",
    info: "border-[#c8f044]/50 bg-[#c8f044]/10 shadow-[0_15px_35px_rgba(200,240,68,0.15)]",
    warning: "border-amber-500/30 bg-amber-500/5 shadow-[0_15px_35px_rgba(245,158,11,0.12)]",
  };

  const progressBarColors = {
    success: "bg-emerald-500",
    error: "bg-rose-500",
    info: "bg-[#c8f044]",
    warning: "bg-amber-500",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.92, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -15, scale: 0.95, filter: "blur(6px)" }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className={`pointer-events-auto relative overflow-hidden rounded-3xl border bg-white/85 backdrop-blur-2xl p-4 sm:p-4.5 ${accentStyles[toast.type]}`}
    >
      {/* Liquid Glow Blob Background */}
      <div 
        className={`absolute -top-10 -left-10 h-28 w-28 rounded-full blur-2xl opacity-40 pointer-events-none ${
          toast.type === "success" ? "bg-emerald-400" :
          toast.type === "error" ? "bg-rose-400" :
          toast.type === "info" ? "bg-[#c8f044]" : "bg-amber-400"
        }`} 
      />

      <div className="relative z-10 flex items-start gap-3.5">
        {/* Icon Container */}
        <div className="mt-0.5 rounded-2xl bg-white/80 p-2 border border-white shadow-xs backdrop-blur-md">
          {icons[toast.type]}
        </div>

        {/* Text Content */}
        <div className="flex-1 min-w-0 pr-6">
          <h4 className="text-xs font-black tracking-tight text-zinc-950 leading-snug">
            {toast.title}
          </h4>
          {toast.description && (
            <p className="mt-1 text-[11px] font-semibold text-zinc-500 leading-relaxed">
              {toast.description}
            </p>
          )}

          {toast.action && (
            <button
              onClick={() => {
                toast.action?.onClick();
                onDismiss();
              }}
              className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-black text-zinc-950 underline decoration-zinc-300 hover:text-black transition-colors cursor-pointer"
            >
              {toast.action.label}
            </button>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={onDismiss}
          className="absolute top-3.5 right-3.5 rounded-xl p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-950 transition-colors cursor-pointer"
          aria-label="Închide"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Progress Bar Animation */}
      {toast.duration && toast.duration > 0 && (
        <motion.div
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: toast.duration / 1000, ease: "linear" }}
          style={{ originX: 0 }}
          className={`absolute bottom-0 left-0 right-0 h-1 ${progressBarColors[toast.type]} opacity-60`}
        />
      )}
    </motion.div>
  );
}
