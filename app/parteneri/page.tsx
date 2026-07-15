"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar"; 
import { Phone, Globe, ArrowUpRight, ShieldCheck, Handshake, Users2 } from "lucide-react";

interface Partner {
  id: string;
  name: string;
  description: string;
  logoPath: string;
  website: string;
  phone: string;
  tiktok: string;
  badge?: string;
}

const PARTNERS_DATA: Partner[] = [
  {
    id: "alinutz-service",
    name: "Alinutz Service",
    description: "Service GSM profesional specializat în diagnosticarea și repararea rapidă a telefoanelor mobile, tabletelor și gadgeturilor. De la înlocuirea ecranelor și a bateriilor degradate, până la intervenții complexe de micro-lipituri pe placa de bază și curățare după contactul cu lichide, Alinutz Service oferă reparații de încredere, piese de calitate și garanție.",
    logoPath: "/logo alin.png",
    website: "https://www.alinutzservice.ro/",
    phone: "+40730381465",
    tiktok: "https://www.tiktok.com/@alinutz.service",
    badge: "Service GSM Autorizat"
  }
];

export default function PartnersPage() {
  return (
    /* 
      Am adăugat overflow-x-hidden și w-full pe containerul de bază. 
      Asta forțează browserul de mobil să nu permită scroll-ul stânga-dreapta.
    */
    <div className="relative min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 font-sans selection:bg-slate-200">
      
      {/* NAVBAR */}
      <Navbar />

      {/* CONTAINER PENTRU CONȚINUTUL PAGINII */}
      <div className="relative z-10 w-full overflow-x-hidden">
        
        {/* BACKGROUND DECORATIVE EFFECTS */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />
        
        {/* 
          ORB DE LUMINĂ REDIMENSIONAT: 
          Pe mobil are w-[280px], iar pe ecrane mai mari crește la w-[600px] ca să nu mai împingă ecranul.
        */}
        <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[280px] sm:w-[600px] h-[250px] sm:h-[350px] rounded-full bg-slate-300/30 blur-[80px] sm:blur-[130px] pointer-events-none" />

        {/* CONȚINUT PAGINĂ */}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
          
          {/* HEADER SECȚIUNE */}
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200/80 bg-white/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-md">
              <Handshake className="h-4 w-4 text-slate-600 animate-pulse" />
              <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500">
                Colaborări Reznex
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              Parteneri Oficiali
            </h1>
            
            <p className="text-xs sm:text-base text-slate-500 leading-relaxed px-2">
              Lucrăm îndeaproape cu experți și business-uri locale de încredere pentru a aduce soluții rapide, sigure și de calitate întregii comunități.
            </p>
          </div>

          {/* SECȚIUNE GRID PARTENERI */}
          <div className="max-w-3xl mx-auto">
            {PARTNERS_DATA.length === 0 ? (
              <div className="text-center py-16 px-4 rounded-3xl border border-slate-200/60 bg-white/40 backdrop-blur-xl">
                <Users2 className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-400 font-medium">Momentan nu sunt parteneri înregistrați.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-10">
                {PARTNERS_DATA.map((partner) => (
                  <div
                    key={partner.id}
                    className="group relative rounded-3xl p-5 sm:p-8 transition-all duration-500 hover:-translate-y-1"
                  >
                    
                    {/* LIQUID GLASS EFFECT */}
                    <div className="absolute inset-0 rounded-3xl bg-white/40 border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.06)] backdrop-blur-xl transition-all duration-500 group-hover:bg-white/65 group-hover:shadow-[0_20px_45px_0_rgba(0,0,0,0.08)]" />
                    
                    {/* ACCENT METALIC */}
                    <div className="absolute inset-0 rounded-3xl border border-slate-200/80 transition-colors duration-500 group-hover:border-slate-300/90 pointer-events-none" />
                    <div className="absolute inset-x-0 top-0 h-[1px] rounded-t-3xl bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* CONȚINUTUL CARDULUI */}
                    <div className="relative flex flex-col md:flex-row gap-6 sm:gap-8 items-start md:items-center">
                      
                      {/* Zona de Logo */}
                      <div className="relative h-20 w-20 sm:h-28 sm:w-28 shrink-0 rounded-2xl bg-white/90 border border-white/60 p-3 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.04)] flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-105">
                        <img
                          src={partner.logoPath}
                          alt={`Logo ${partner.name}`}
                          className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<span class="text-xs font-bold text-slate-400">LOGO</span>');
                          }}
                        />
                      </div>

                      {/* Zona de Text */}
                      <div className="flex-1 space-y-3 min-w-0 w-full">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-950">
                            {partner.name}
                          </h3>
                          {partner.badge && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100/90 border border-slate-200/60 px-2 py-0.5 text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                              <ShieldCheck className="h-3 w-3 text-slate-500" />
                              {partner.badge}
                            </span>
                          )}
                        </div>
                        
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {partner.description}
                        </p>

                        {/* Contact & Butoane Sociale */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          {/* Website */}
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all hover:border-slate-300"
                          >
                            <Globe className="h-3.5 w-3.5 text-slate-500" />
                            <span>Website</span>
                            <ArrowUpRight className="h-3 w-3 text-slate-400 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>

                          {/* TikTok */}
                          <a
                            href={partner.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all hover:border-slate-300"
                          >
                            <svg className="h-3.5 w-3.5 text-slate-500 fill-current" viewBox="0 0 24 24">
                              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.15 2.27 1.95 3.71 2.26v3.85c-1.78-.05-3.5-.67-4.9-1.8-.1-.08-.18-.17-.28-.27v7.24c0 3.81-2.48 7.37-6.2 8.16-3.83.95-7.98-1.2-9.15-4.97-1.32-3.97.94-8.5 5.16-9.35.53-.12 1.07-.16 1.61-.16v3.91c-1.59.04-3.15.93-3.79 2.4-.76 1.63-.12 3.73 1.45 4.6 1.52.92 3.65.26 4.39-1.38.16-.34.22-.72.22-1.1V0h3.99z"/>
                            </svg>
                            <span>TikTok</span>
                          </a>

                          {/* Sună acum */}
                          <a
                            href={`tel:${partner.phone}`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-transparent bg-slate-950 px-3 py-2 text-xs font-semibold text-white shadow-md hover:bg-slate-800 transition-all shadow-slate-950/10"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>Sună acum</span>
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* BANER "DEVENIȚI PARTENER" */}
          <div className="relative max-w-lg mx-auto mt-20 p-6 sm:p-8 rounded-3xl text-center overflow-hidden border border-slate-200 bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.03)] backdrop-blur-xl">
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-30" />
            <h4 className="text-base sm:text-lg font-bold text-slate-950 mb-2">Vrei să colaborăm?</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-5 max-w-xs mx-auto">
              Oferim vizibilitate strategică brandurilor care susțin ecosistemul nostru. Contactează-ne pentru mai multe detalii.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-all shadow-sm"
            >
              Aplică pentru parteneriat
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}