"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ArrowRight } from "lucide-react";

export default function DiscordModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const hasJoinedOrClosed = localStorage.getItem("reznex_discord_modal_closed");
    
    if (!hasJoinedOrClosed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("reznex_discord_modal_closed", "true");
  };

  if (!isMounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/[0.4] backdrop-blur-md transition-all duration-500 animate-fade-in">
      
      {/* Dark Liquid Glass Container */}
      <div className="relative w-full max-w-[440px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-gray-950/75 p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl transition-all duration-300">
        
        {/* Reflexie fluidă super discretă în fundal */}
        <div className="absolute -top-24 -right-24 w-56 h-56 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

        {/* Închidere minimalistă integrată în sticlă */}
        <button 
          onClick={handleClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-white transition-colors p-2 rounded-full hover:bg-white/[0.05] border border-transparent"
        >
          <X size={16} />
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mt-3 mb-6 select-none">
          <div className="relative w-44 h-11 filter brightness-0 invert opacity-90 drop-shadow-[0_2px_10px_rgba(255,255,255,0.05)]">
            <Image 
              src="/logo.png" 
              alt="Reznex Logo" 
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>

        {/* Conținut simplu, curat */}
        <div className="text-center space-y-2.5 mb-8">
          <h2 className="text-xl font-medium tracking-tight text-white">
            Continuăm discuția pe Discord
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed px-1">
            Comunitatea makerilor din România se strânge la o cafea virtuală. Intreabă, împărtășește hardware sau scrie cod alături de noi.
          </p>
        </div>

        {/* Buton Premium Solid Liquid */}
        <div className="space-y-3 relative z-10">
          <a
            href="https://discord.gg/Uq762at3Sb" // <--- Pune link-ul tău permanent aici
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="group flex w-full items-center justify-center gap-2 rounded-[16px] bg-white text-gray-950 px-5 py-3.5 text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(255,255,255,0.2)] transition-all duration-300 hover:bg-gray-100 hover:scale-[1.01] active:scale-[0.99]"
          >
            Alătură-te comunității
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          
          <button
            onClick={handleClose}
            className="w-full text-center py-2 text-xs font-normal text-gray-500 hover:text-gray-300 transition-colors"
          >
            Mai târziu
          </button>
        </div>

      </div>
    </div>
  );
}