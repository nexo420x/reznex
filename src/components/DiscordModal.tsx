"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function DiscordModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const hasJoinedOrClosed = localStorage.getItem("reznex_discord_modal_closed");
    
    if (!hasJoinedOrClosed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        // Declanșează animația de intrare la o fracțiune de secundă după montare
        setTimeout(() => setShowContent(true), 100);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShowContent(false);
    // Permite finalizarea animației de ieșire înainte de a demonta complet componenta
    setTimeout(() => {
      setIsOpen(false);
      localStorage.setItem("reznex_discord_modal_closed", "true");
    }, 400);
  };

  if (!isMounted || !isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/20 backdrop-blur-md transition-all duration-500 ease-out ${
        showContent ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      
      {/* Container Premium Liquid Glass */}
      <div 
        className={`relative w-full max-w-[380px] overflow-hidden rounded-[32px] border border-white/60 bg-white/70 p-8 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.8)] backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          showContent ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
        }`}
      >
        
        {/* --- EFECTE DE STICLĂ LICHIDĂ (Animated Liquid Blobs) --- */}
        {/* Blob-ul fluid 1 */}
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#5865F2]/10 rounded-full blur-3xl animate-[pulse_6s_infinite_alternate] pointer-events-none" />
        {/* Blob-ul fluid 2 */}
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-indigo-400/[0.08] rounded-full blur-3xl animate-[pulse_8s_infinite_alternate_reverse] pointer-events-none" />
        {/* Reflexie liniară fluidă pe fundal */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#5865F2]/[0.03] via-transparent to-[#5865F2]/[0.02] mix-blend-overlay pointer-events-none" />

        {/* Buton Închidere Minimalist */}
        <button 
          onClick={handleClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors p-1.5 rounded-full hover:bg-black/[0.03]"
        >
          <X size={16} />
        </button>

        {/* Brand Discord Premium - Fără Reznex */}
        <div className="flex flex-col items-center text-center mt-6 mb-8 select-none">
          <div className="relative w-16 h-16 rounded-2xl bg-[#5865F2] flex items-center justify-center shadow-[0_12px_24px_-8px_rgba(88,101,242,0.5)] transition-transform duration-500 hover:scale-105">
            {/* Strălucire în spatele logo-ului */}
            <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
            <Image 
              src="/discord.svg" 
              alt="Discord Logo" 
              width={34}
              height={34}
              priority
              className="object-contain filter brightness-0 invert"
            />
          </div>
        </div>

        {/* Conținut textual minimalist */}
        <div className="text-center space-y-3 mb-8 relative z-10">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">
            Comunitatea Discord
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed px-2">
            Discută în timp real cu alți makeri din România. Primești feedback instant pentru proiectele tale, idei noi și suport direct.
          </p>
        </div>

        {/* Buton Oficial de Acțiune */}
        <div className="space-y-4 relative z-10">
          <a
            href="https://discord.gg/Uq762at3Sb"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5865F2] hover:bg-[#4752C4] text-white px-5 py-4 text-sm font-medium shadow-[0_8px_20px_-6px_rgba(88,101,242,0.35)] transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
          >
            Alătură-te comunității
          </a>
          
          <button
            onClick={handleClose}
            className="w-full text-center text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors"
          >
            Poate mai târziu
          </button>
        </div>

      </div>
    </div>
  );
}