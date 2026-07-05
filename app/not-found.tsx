"use client";

import Link from 'next/link';
import { ArrowLeft, Home, HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white text-gray-900 overflow-hidden font-sans">
      
      {/* ─── BACKGROUND PREMIUM CU GRID ȘI AMBIENT GLOW ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Grid discret în stil SaaS modern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60" />
        
        {/* Bluri de lumină (Glow) de tip Apple în spate */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/10 to-violet-500/10 rounded-full blur-[120px] opacity-70" />
      </div>

      {/* ─── CONȚINUT CENTRAL ─── */}
      <div className="relative max-w-md w-full text-center space-y-8 px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
        
        {/* Iconiță plutitoare premium */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative group">
          <HelpCircle className="w-8 h-8 text-indigo-600 transition-transform duration-500 group-hover:rotate-12" strokeWidth={1.5} />
          
          {/* Micro-insignă cu puls de eroare */}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
          </span>
        </div>

        {/* Mesaj principal cu tipografie înaltă */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200/60 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-gray-500 shadow-sm">
            Eroare de sistem • 404
          </div>
          
          <h1 className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
            Rătăcit prin spațiu?
          </h1>
          
          <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
            Pagina pe care o cauți nu există sau a fost mutată pe o altă adresă permanentă din ecosistemul <span className="font-semibold text-gray-900">Reznex</span>.
          </p>
        </div>

        {/* ─── BUTOANE DE ACȚIUNE PREMIUM ─── */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 max-w-xs mx-auto sm:max-w-none">
          <Link 
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gray-950 text-white font-semibold text-sm hover:bg-gray-900 transition-all shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)] active:scale-[0.98]"
          >
            <Home size={16} strokeWidth={2} />
            Mergi spre Acasă
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-gray-200/80 text-gray-800 font-semibold text-sm hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm active:scale-[0.98]"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            Pasul Anterior
          </button>
        </div>

        {/* ─── FOOTER MINIMALIST ─── */}
        <div className="pt-10 flex flex-col items-center justify-center gap-2">
          <div className="h-px w-12 bg-gray-200" />
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Reznex Hub &copy; 2026
          </p>
        </div>

      </div>
    </div>
  );
}