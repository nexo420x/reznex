"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import quixilirLogo from "@/public/quixilir.png";
import { 
  Phone, 
  Globe, 
  ArrowUpRight, 
  ShieldCheck, 
  Handshake, 
  Sparkles,
  ArrowRight,
  Crown,
  Cpu,
  ShoppingBag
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
  descriptionEn: string;
  logoPath: string;
  website?: string;
  phone?: string;
  tiktok?: string;
  instagram?: string;
  github?: string;
  youtube?: string;
  vinted?: string;
  badge?: string;
  badgeEn?: string;
  isAmbassador?: boolean;
}

const FEATURED_PARTNER: Partner = {
  id: "qx-robotics",
  name: "QX Robotics",
  description: "Pasionat de electronică aplicată, IoT și securitate defensivă. Ajută activ comunitatea Reznex prin promovarea platformei și dezvoltarea de proiecte hardware proprii. În plus, construiește și vinde componente, module electronice și sisteme de securitate gata asamblate pe bază de ESP32 și alte microcontrolere.",
  descriptionEn: "A maker focused on applied electronics, IoT, and defensive security. They support the Reznex community by promoting the platform and building their own hardware projects. They also build and sell components, electronic modules, and ready-to-use security systems based on ESP32 and other microcontrollers.",
  logoPath: quixilirLogo.src,
  tiktok: "https://www.tiktok.com/@quixilir",
  github: "https://github.com/quixilir",
  youtube: "https://www.youtube.com/@Quixilir",
  vinted: "https://www.vinted.ro/member/252497020-quixilir",
  badge: "Securitate Defensivă & ESP32 Dev",
  badgeEn: "Defensive Security & ESP32 Development",
};

const SECONDARY_PARTNERS: Partner[] = [
  {
    id: "electrofun",
    name: "ElectroFun",
    description: "Ambasador Reznex dedicat educării noii generații de creatori de tehnologie. Te învață electronică aplicată de la zero, de la Arduino și ESP32, până la senzori și microcontrolere. Susține activ extinderea comunității noastre hardware.",
    descriptionEn: "A Reznex ambassador helping the next generation of makers learn technology. They teach applied electronics from the ground up, from Arduino and ESP32 to sensors and microcontrollers, and actively support the growth of our hardware community.",
    logoPath: "/logo electrofun.jpeg",
    tiktok: "https://www.tiktok.com/@electrofun.ro",
    instagram: "https://www.instagram.com/electrofun.ro",
    badge: "Educație Hardware & DIY",
    badgeEn: "Hardware & DIY Education",
    isAmbassador: true,
  },
  {
    id: "alinutz-service",
    name: "Alinutz Service",
    description: "Service GSM profesional specializat în diagnosticarea și repararea rapidă a telefoanelor mobile, tabletelor și gadgeturilor. Reparații de micro-lipituri pe placa de bază, înlocuire ecrane/baterii și garanție asigurată.",
    descriptionEn: "A professional mobile repair shop specializing in fast diagnostics and repairs for phones, tablets, and gadgets. Services include motherboard microsoldering, screen and battery replacements, and warranty-backed repairs.",
    logoPath: "/logo alin.png",
    website: "https://www.alinutzservice.ro/",
    phone: "+40730381465",
    tiktok: "https://www.tiktok.com/@alinutz.service",
    badge: "Service GSM Autorizat",
    badgeEn: "Authorized Mobile Repair Service",
    isAmbassador: false,
  }
];

// ─── Animații Framer Motion ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 15 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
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
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "lime" | "dark" | "glass";
  delay?: number;
}) {
  const bgStyles = {
    lime: "bg-[#c8f044] text-black font-extrabold shadow-[0_12px_35px_rgba(200,240,68,0.45)] border border-[#e1f88a]",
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
        whileHover={{ scale: 1.05 }}
        className={`px-4 py-2 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Componenta Principală ────────────────────────────────────────────────

export default function PartnersPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* HEADER COMPACT SECȚIUNE */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 shadow-sm backdrop-blur-md">
              <Handshake className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                {t("partners.badge", "colaborări reznex")}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950">
              {t("partners.title", "parteneri oficiali.")}
            </h1>
            
            <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed px-2">
              {t("partners.subtitle", "lucrăm îndeaproape cu experți și business-uri de încredere pentru a aduce soluții de calitate comunității noastre.")}
            </p>
          </motion.div>

          {/* ─── BENTO GRID LAYOUT ─── */}
          <div className="space-y-6 max-w-4xl mx-auto mb-16">
            
            {/* CARD PRINCIPAL (FULL WIDTH) - QX ROBOTICS */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white border-2 border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.2)] ring-1 ring-cyan-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                
                {/* Logo Box */}
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl p-3 shadow-md flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 to-black border border-indigo-500/60 ring-2 ring-cyan-400/40 shadow-[0_0_20px_rgba(99,102,241,0.25)]">
                  <img
                    src={FEATURED_PARTNER.logoPath}
                    alt={`Logo ${FEATURED_PARTNER.name}`}
                    className="max-h-full max-w-full object-contain filter drop-shadow-sm rounded-xl"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<span class="text-xs font-black text-zinc-500">QX</span>');
                    }}
                  />
                </div>

                {/* Informații QX Robotics */}
                <div className="flex-1 space-y-2.5 min-w-0 w-full">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-cyan-300 flex items-center gap-2">
                      {FEATURED_PARTNER.name}
                      <Cpu className="h-5 w-5 text-cyan-400 animate-pulse" />
                    </h2>

                    {FEATURED_PARTNER.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider bg-indigo-500/10 border border-indigo-400/40 text-cyan-300">
                        <ShieldCheck className="h-3 w-3" />
                        {locale === "en" ? FEATURED_PARTNER.badgeEn : FEATURED_PARTNER.badge}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-xs sm:text-sm font-medium leading-relaxed text-zinc-300">
                    {locale === "en" ? FEATURED_PARTNER.descriptionEn : FEATURED_PARTNER.description}
                  </p>

                  {/* Social Actions */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {FEATURED_PARTNER.vinted && (
                      <a
                        href={FEATURED_PARTNER.vinted}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/40 bg-teal-500/10 hover:bg-teal-500/20 px-3 py-1.5 text-xs font-extrabold text-teal-300 transition-all"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-teal-400" />
                        <span>{t("partners.vintedShop", "Vinted Shop")}</span>
                        <ArrowUpRight className="h-3 w-3 text-teal-400" />
                      </a>
                    )}

                    {FEATURED_PARTNER.github && (
                      <a
                        href={FEATURED_PARTNER.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 px-3 py-1.5 text-xs font-extrabold transition-all"
                      >
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        <span>{t("partners.github", "GitHub")}</span>
                      </a>
                    )}

                    {FEATURED_PARTNER.youtube && (
                      <a
                        href={FEATURED_PARTNER.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 text-xs font-extrabold text-red-400 transition-all"
                      >
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        <span>{t("partners.youtube", "YouTube")}</span>
                      </a>
                    )}

                    {FEATURED_PARTNER.tiktok && (
                      <a
                        href={FEATURED_PARTNER.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 px-3 py-1.5 text-xs font-extrabold transition-all"
                      >
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.15 2.27 1.95 3.71 2.26v3.85c-1.78-.05-3.5-.67-4.9-1.8-.1-.08-.18-.17-.28-.27v7.24c0 3.81-2.48 7.37-6.2 8.16-3.83.95-7.98-1.2-9.15-4.97-1.32-3.97.94-8.5 5.16-9.35.53-.12 1.07-.16 1.61-.16v3.91c-1.59.04-3.15.93-3.79 2.4-.76 1.63-.12 3.73 1.45 4.6 1.52.92 3.65.26 4.39-1.38.16-.34.22-.72.22-1.1V0h3.99z"/>
                        </svg>
                        <span>{t("partners.tiktok", "TikTok")}</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>

            {/* CARDURI SECUNDARE (2 COLOANE SIDE-BY-SIDE PE DESKTOP) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SECONDARY_PARTNERS.map((partner) => (
                <motion.div
                  key={partner.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  className={`group relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 ${
                    partner.isAmbassador
                      ? "bg-zinc-950/95 backdrop-blur-2xl border border-zinc-800 text-white shadow-lg"
                      : "bg-white/85 backdrop-blur-2xl border border-zinc-200/80 text-zinc-950 shadow-sm"
                  }`}
                >
                  {/* Badge Ambasador */}
                  {partner.isAmbassador && (
                    <ScatteredGlassBadge 
                      variant="lime" 
                      className="-top-3 -right-2" 
                      delay={0.1}
                    >
                      <Crown size={13} className="fill-black" /> {t("partners.ambassador", "Ambassador")}
                    </ScatteredGlassBadge>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      {/* Logo Box Compact */}
                      <div className={`relative h-16 w-16 shrink-0 rounded-2xl p-2 shadow-sm flex items-center justify-center overflow-hidden ${
                        partner.isAmbassador 
                          ? "bg-black border border-zinc-700 ring-1 ring-[#c8f044]/30" 
                          : "bg-zinc-900 border border-zinc-800"
                      }`}>
                        <img
                          src={partner.logoPath}
                          alt={`Logo ${partner.name}`}
                          className="max-h-full max-w-full object-contain filter drop-shadow-sm rounded-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<span class="text-[10px] font-black text-zinc-500">LOGO</span>');
                          }}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className={`text-lg font-black tracking-tight truncate ${
                          partner.isAmbassador ? "text-white" : "text-zinc-950"
                        }`}>
                          {partner.name}
                        </h3>
                        {partner.badge && (
                          <span className={`inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider ${
                            partner.isAmbassador ? "text-[#c8f044]" : "text-zinc-500"
                          }`}>
                            <ShieldCheck className="h-3 w-3" />
                            {locale === "en" ? partner.badgeEn : partner.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className={`text-xs font-semibold leading-relaxed line-clamp-4 ${
                      partner.isAmbassador ? "text-zinc-400" : "text-zinc-600"
                    }`}>
                      {locale === "en" ? partner.descriptionEn : partner.description}
                    </p>
                  </div>

                  {/* Acțiuni Contact / Social */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/20 mt-4">
                    {partner.website && (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-zinc-800 hover:bg-zinc-50 transition-all"
                      >
                        <Globe className="h-3 w-3 text-zinc-500" />
                        <span>Website</span>
                        <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                      </a>
                    )}

                    {partner.tiktok && (
                      <a
                        href={partner.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition-all ${
                          partner.isAmbassador
                            ? "border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
                            : "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                        }`}
                      >
                        <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24">
                          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.15 2.27 1.95 3.71 2.26v3.85c-1.78-.05-3.5-.67-4.9-1.8-.1-.08-.18-.17-.28-.27v7.24c0 3.81-2.48 7.37-6.2 8.16-3.83.95-7.98-1.2-9.15-4.97-1.32-3.97.94-8.5 5.16-9.35.53-.12 1.07-.16 1.61-.16v3.91c-1.59.04-3.15.93-3.79 2.4-.76 1.63-.12 3.73 1.45 4.6 1.52.92 3.65.26 4.39-1.38.16-.34.22-.72.22-1.1V0h3.99z"/>
                        </svg>
                        <span>TikTok</span>
                      </a>
                    )}

                    {partner.instagram && (
                      <a
                        href={partner.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition-all ${
                          partner.isAmbassador
                            ? "border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
                            : "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                        }`}
                      >
                        <svg className="h-3 w-3 fill-current text-pink-500" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                        <span>Instagram</span>
                      </a>
                    )}

                    {partner.phone && (
                      <a
                        href={`tel:${partner.phone}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#c8f044] hover:bg-[#b5db30] px-2.5 py-1.5 text-[11px] font-extrabold text-black transition-all"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{tr("Sună", "Call")}</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* BANER COMPACT "DEVENIȚI PARTENER" */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl text-center bg-zinc-900 text-white border border-zinc-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="text-left space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#c8f044] block">
                {tr("vrei să colaborăm?", "Want to work together?")}
              </span>
              <h4 className="text-lg font-black">
                {tr("hai să construim ceva împreună.", "Let's build something together.")}
              </h4>
            </div>
            
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 shrink-0 rounded-full bg-[#c8f044] hover:bg-[#b5db30] px-5 py-2.5 text-xs font-black text-black transition-all hover:scale-105"
            >
              <span>{tr("Aplică acum", "Apply now")}</span>
              <ArrowRight size={14} className="stroke-[3]" />
            </Link>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
