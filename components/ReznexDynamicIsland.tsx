"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDynamicIsland, IslandType } from "@/context/DynamicIslandContext";

// ─── CUSTOM SVG ICONS WITH GOLD/AMBER/EMERALD GRADIENTS (NO EMOJIS) ────────

function IconWelcome({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="8" r="4" fill="url(#island-gold)" />
      <path d="M4 20C4 16 7.5 14 12 14C16.5 14 20 16 20 20" stroke="url(#island-gold)" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="island-gold" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IconFavorite({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        fill="url(#star-gold)"
        stroke="#f59e0b"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="star-gold" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde047" />
          <stop offset="1" stopColor="#eab308" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IconRezAi({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" fill="url(#ai-gold)" stroke="#f59e0b" strokeWidth="0.75" />
      <circle cx="12" cy="11" r="2" fill="#fff" />
      <defs>
        <linearGradient id="ai-gold" x1="3" y1="2" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IconCopy({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M16 4H8C6.89543 4 6 4.89543 6 6V18M10 8H18C19.1046 8 20 8.89543 20 10V20C20 21.1046 19.1046 22 18 22H10C8.89543 22 8 21.1046 8 20V10C8 8.89543 8.89543 8 10 8Z" stroke="url(#copy-emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 15L15 17L18 13" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="copy-emerald" x1="6" y1="4" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IconSearch({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="11" cy="11" r="7" stroke="url(#search-cyan)" strokeWidth="2" />
      <path d="M20 20L16 16" stroke="url(#search-cyan)" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="search-cyan" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IconWifi({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M5 12.55C7.2 10.4 10.1 9.25 13.2 9.25C16.3 9.25 19.2 10.4 21.4 12.55" stroke="url(#wifi-grad)" strokeWidth="2" strokeLinecap="round" />
      <path d="M8.5 16C10 14.5 11.8 13.75 13.7 13.75C15.6 13.75 17.4 14.5 18.9 16" stroke="url(#wifi-grad)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="13.7" cy="19.5" r="1.5" fill="#34d399" />
      <defs>
        <linearGradient id="wifi-grad" x1="5" y1="9" x2="21.4" y2="19.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#10b981" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function renderIslandIcon(type?: IslandType) {
  switch (type) {
    case "welcome":
      return <IconWelcome className="w-4 h-4 shrink-0" />;
    case "favorite":
      return <IconFavorite className="w-4 h-4 shrink-0" />;
    case "rezai":
      return <IconRezAi className="w-4 h-4 shrink-0" />;
    case "copy":
      return <IconCopy className="w-4 h-4 shrink-0" />;
    case "search":
      return <IconSearch className="w-4 h-4 shrink-0" />;
    case "wifi":
      return <IconWifi className="w-4 h-4 shrink-0" />;
    default:
      return <IconRezAi className="w-4 h-4 shrink-0" />;
  }
}

export default function ReznexDynamicIsland() {
  const { isVisible, payload, hideIsland } = useDynamicIsland();

  if (!payload) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed top-2.5 left-1/2 -translate-x-1/2 z-[9999999] pointer-events-none select-none">
          <motion.div
            // Animație specifică iPhone Dynamic Island: Extindere și strângere stânga-dreapta (horizontal expansion)
            initial={{ opacity: 0, scaleX: 0.15, scaleY: 0.6, y: -6 }}
            animate={{ opacity: 1, scaleX: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scaleX: 0.15, scaleY: 0.6, y: -6 }}
            transition={{
              type: "spring",
              stiffness: 520,
              damping: 32,
              mass: 0.6,
            }}
            onClick={hideIsland}
            className="pointer-events-auto cursor-pointer relative flex items-center gap-3 px-4 py-2.5 bg-black/95 text-white shadow-[0_12px_40px_rgba(0,0,0,0.65)] border border-amber-500/40 backdrop-blur-2xl rounded-full max-w-sm sm:max-w-md overflow-hidden"
          >
            {/* Ambient Gold Glow Halo în interiorul capsulei */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />

            {/* Container Iconiță SVG Custom cu Glow */}
            <div className="relative flex items-center justify-center h-7 w-7 rounded-full bg-zinc-900 border border-zinc-800 shrink-0 p-1">
              {renderIslandIcon(payload.type)}
            </div>

            {/* Text Titlu & Detalii Personalizate */}
            <div className="flex flex-col min-w-0 pr-1">
              <span className="text-xs font-black text-white tracking-tight leading-tight truncate">
                {payload.title}
              </span>
              {payload.detail && (
                <span className="text-[10px] font-semibold text-amber-300/80 truncate leading-tight mt-0.5">
                  {payload.detail}
                </span>
              )}
            </div>

            {/* Indicator Punct Pulsatoriu Activ */}
            <div className="ml-auto flex items-center shrink-0 pl-1">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
