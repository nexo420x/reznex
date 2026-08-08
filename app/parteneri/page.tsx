"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Phone, 
  Globe, 
  ArrowUpRight, 
  ShieldCheck, 
  Handshake, 
  Users2, 
  Sparkles,
  ArrowRight
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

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

// ─── Animații Framer Motion ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 20, rotate: -10 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 14, delay: customDelay },
  }),
};

// ─── Background Subtil Reznex ──────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.05, 1] }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.02] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Logo Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#c8f044]/10 blur-[180px] rounded-full" />
    </div>
  );
}

// ─── Badge Liquid Glass ───────────────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "lime",
  rotateDeg = 0,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "lime" | "pink" | "dark" | "glass";
  rotateDeg?: number;
  delay?: number;
}) {
  const bgStyles = {
    lime: "bg-[#c8f044] text-black font-extrabold shadow-[0_12px_35px_rgba(200,240,68,0.45)] border border-[#e1f88a]",
    pink: "bg-[#ff9e99]/90 backdrop-blur-2xl text-black font-extrabold shadow-[0_12px_35px_rgba(255,158,153,0.35)] border border-[#ffc4c1]",
    dark: "bg-zinc-900/90 backdrop-blur-2xl text-white font-extrabold shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-white/20",
    glass: "bg-white/85 backdrop-blur-2xl text-zinc-950 font-extrabold shadow-[0_12px_35px_rgba(255,255,255,0.4)] border border-white",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [rotateDeg, rotateDeg + 3, rotateDeg] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        className={`px-4 py-2 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Componenta Principală ────────────────────────────────────────────────

export default function PartnersPage() {
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* HEADER SECȚIUNE */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 shadow-sm backdrop-blur-md">
              <Handshake className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                colaborări reznex
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950">
              parteneri oficiali.
            </h1>
            
            <p className="text-xs sm:text-base font-semibold text-zinc-600 leading-relaxed px-2">
              lucrăm îndeaproape cu experți și business-uri de încredere pentru a aduce soluții rapide și de calitate întregii comunități.
            </p>
          </motion.div>

          {/* SECȚIUNE GRID PARTENERI */}
          <div className="max-w-3xl mx-auto mb-16">
            {PARTNERS_DATA.length === 0 ? (
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-center py-16 px-4 rounded-3xl border border-zinc-200 bg-white/80 backdrop-blur-xl"
              >
                <Users2 className="h-12 w-12 text-zinc-300 mx-auto mb-3" />
                <p className="text-xs sm:text-sm font-semibold text-zinc-500">
                  momentan nu sunt alți parteneri înregistrați.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 gap-8">
                {PARTNERS_DATA.map((partner) => (
                  <motion.div
                    key={partner.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="group relative rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white text-zinc-950 shadow-[0_15px_45px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start md:items-center">
                      
                      {/* Logo Box */}
                      <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl bg-zinc-900 border border-zinc-800 p-3 shadow-md flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                        <img
                          src={partner.logoPath}
                          alt={`Logo ${partner.name}`}
                          className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<span class="text-xs font-black text-zinc-500">LOGO</span>');
                          }}
                        />
                      </div>

                      {/* Informații Partener */}
                      <div className="flex-1 space-y-3 min-w-0 w-full">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950">
                            {partner.name}
                          </h3>
                          {partner.badge && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 border border-zinc-200/80 px-2.5 py-1 text-[10px] font-black text-zinc-700 uppercase tracking-wider">
                              <ShieldCheck className="h-3 w-3 text-zinc-900" />
                              {partner.badge}
                            </span>
                          )}
                        </div>
                        
                        <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
                          {partner.description}
                        </p>

                        {/* Social & Contact Actions */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          {/* Website */}
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-extrabold text-zinc-800 shadow-sm hover:bg-zinc-50 transition-all"
                          >
                            <Globe className="h-3.5 w-3.5 text-zinc-500" />
                            <span>Website</span>
                            <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>

                          {/* TikTok */}
                          <a
                            href={partner.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-extrabold text-zinc-800 shadow-sm hover:bg-zinc-50 transition-all"
                          >
                            <svg className="h-3.5 w-3.5 text-zinc-700 fill-current" viewBox="0 0 24 24">
                              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.15 2.27 1.95 3.71 2.26v3.85c-1.78-.05-3.5-.67-4.9-1.8-.1-.08-.18-.17-.28-.27v7.24c0 3.81-2.48 7.37-6.2 8.16-3.83.95-7.98-1.2-9.15-4.97-1.32-3.97.94-8.5 5.16-9.35.53-.12 1.07-.16 1.61-.16v3.91c-1.59.04-3.15.93-3.79 2.4-.76 1.63-.12 3.73 1.45 4.6 1.52.92 3.65.26 4.39-1.38.16-.34.22-.72.22-1.1V0h3.99z"/>
                            </svg>
                            <span>TikTok</span>
                          </a>

                          {/* Sună acum */}
                          <a
                            href={`tel:${partner.phone}`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#c8f044] hover:bg-[#b5db30] px-3.5 py-2 text-xs font-extrabold text-black transition-all shadow-[0_8px_20px_rgba(200,240,68,0.3)]"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>Sună acum</span>
                          </a>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

        {/* BANER "DEVENIȚI PARTENER" */}
<motion.div 
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeInUp}
  className="relative max-w-xl mx-auto p-8 sm:p-10 rounded-3xl text-center bg-zinc-900 text-white border border-zinc-800 shadow-2xl"
>
  <ScatteredGlassBadge variant="lime" className="-top-5 -right-3 sm:-right-4" rotateDeg={6} delay={0.1}>
    <Sparkles size={14} /> Colaborări
  </ScatteredGlassBadge>

  <span className="text-xs font-black uppercase tracking-widest text-[#c8f044] mb-2 block">
    vrei să colaborăm?
  </span>
  
  <h4 className="text-xl sm:text-2xl font-black mb-2">
    hai să construim ceva împreună.
  </h4>
  
  <p className="text-xs sm:text-sm font-semibold text-zinc-400 leading-relaxed mb-6 max-w-sm mx-auto">
    oferim vizibilitate strategică brandurilor și serviciilor care susțin ecosistemul nostru de tech și makeri.
  </p>
  
  <Link
    href="/contact"
    className="inline-flex items-center gap-2 rounded-full bg-[#c8f044] hover:bg-[#b5db30] px-6 py-3 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.3)] hover:scale-105"
  >
    <span>Aplică pentru parteneriat</span>
    <ArrowRight size={14} className="stroke-[3]" />
  </Link>
</motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}