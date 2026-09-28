"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  Lock,
  Sparkles,
  CheckCircle2,
  LogIn,
  UserCheck,
  Cpu,
  Zap,
  QrCode,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import DownloadPortfolioButton from "@/src/components/DownloadPortfolioButton";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Variants Framer Motion Reznex ────────────────────────────────────────

const superPunchyScroll: Variants = {
  hidden: { opacity: 0, y: 90, scale: 0.88, filter: "blur(16px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 18,
      mass: 0.9,
    },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 50, rotate: -20 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 280,
      damping: 12,
      delay: customDelay,
    },
  }),
};

// ─── Background Subtil Reznex ─────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.06, 1],
        }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image
          src="/vercel.svg"
          alt="Reznex Logo Background"
          fill
          priority
          className="object-contain"
        />
      </motion.div>

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#c8f044]/8 blur-[180px] rounded-full" />
    </div>
  );
}

// ─── Componentă Badge Liquid Glass Reznex ─────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "lime",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 4,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "lime" | "pink" | "dark" | "glass";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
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
        animate={{
          y: [0, -14, 0],
          rotate: [rotateDeg, rotateDeg + 5, rotateDeg],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.3,
        }}
        whileHover={{
          scale: 1.15,
          rotate: 0,
          transition: { type: "spring", stiffness: 400, damping: 12 },
        }}
        whileTap={{ scale: 0.9 }}
        className={`px-4.5 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Pagina Principală Portofoliu ─────────────────────────────────────────

export default function PortofoliuPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const { user, loading } = useAuth();

  const formattedUser = user
    ? {
        id: user.id,
        full_name:
          user.user_metadata?.full_name ||
          user.displayName ||
          user.email?.split("@")[0] ||
          "Utilizator Reznex",
        email: user.email || "",
        avatar_url: user.user_metadata?.avatar_url || user.photoURL || "",
        bio: user.user_metadata?.bio || "",
      }
    : null;

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative flex flex-col justify-between`}
    >
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 overflow-hidden my-auto py-24 sm:py-28">
        {/* HERO UNIC CU ZONĂ DESCĂRCARE PDF */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={superPunchyScroll}
          className="px-4 sm:px-6 relative flex flex-col items-center text-center"
        >
          <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
            {/* BADGE CENTRAL */}
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 15 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff9e99]/15 backdrop-blur-md border border-[#ff9e99]/30 text-xs font-black text-rose-950 mb-8 shadow-sm cursor-default"
            >
              <span className="px-2.5 py-0.5 rounded-full bg-[#ff9e99] text-black text-[11px] uppercase font-black tracking-wider shadow-sm flex items-center gap-1">
                <Sparkles size={12} /> NOU
              </span>
              <span>Portofoliu PDF Generat Automat</span>
            </motion.div>

            {/* TITLU HERO */}
            <motion.h1
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-zinc-950 leading-[1.05] mb-6"
            >
              {t("portfolio.title", "Toate proiectele tale")} <br />
              {tr("într-o singură", "all in one")} {" "}
              <motion.span
                whileHover={{ scale: 1.08, rotate: 2 }}
                transition={{ type: "spring", stiffness: 350 }}
                className="text-black bg-[#c8f044] px-4 py-1 rounded-2xl inline-block -rotate-1 shadow-[0_10px_30px_rgba(200,240,68,0.5)] border border-[#b3ea13] cursor-pointer"
              >
                {tr("imagine.", "place.")}
              </motion.span>
            </motion.h1>

            {/* SUBTITLU */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base sm:text-lg text-zinc-600 font-semibold leading-relaxed mb-10 max-w-2xl mx-auto tracking-tight"
            >
              {tr("Exportă proiectele, schemele și articolele tale de pe Reznex într-un document PDF securizat cu cod QR și microtext de atestare.", "Export your Reznex projects, schematics, and articles as a secure PDF with a QR code and verification microtext.")}
            </motion.p>

            {/* CARD PRINCIPAL UNIC CU BADGES SI DESCARCARE */}
            <div className="w-full max-w-3xl relative mt-4">
              <ScatteredGlassBadge
                variant="lime"
                className="-top-8 -left-2 sm:-left-8"
                rotateDeg={-12}
                delay={0.2}
                floatDuration={4.2}
              >
                <ShieldCheck size={16} /> {tr("Microtext Securizat", "Secure microtext")}
              </ScatteredGlassBadge>

              <ScatteredGlassBadge
                variant="glass"
                className="-top-9 -right-2 sm:-right-6"
                rotateDeg={10}
                delay={0.45}
                floatDuration={3.8}
              >
                <FileText size={16} /> QR Verification
              </ScatteredGlassBadge>

              <ScatteredGlassBadge
                variant="dark"
                className="-bottom-7 -left-3 sm:left-2"
                rotateDeg={7}
                delay={0.7}
                floatDuration={4.5}
              >
                <Cpu size={16} className="text-[#c8f044]" /> {tr("Proiecte & Hardware", "Projects & hardware")}
              </ScatteredGlassBadge>

              <ScatteredGlassBadge
                variant="pink"
                className="-bottom-9 -right-3 sm:right-2"
                rotateDeg={-8}
                delay={0.95}
                floatDuration={4}
              >
                <Zap size={16} /> {tr("Atestat Reznex", "Reznex credential")}
              </ScatteredGlassBadge>

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="w-full p-8 sm:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border border-zinc-200 shadow-xl relative overflow-hidden"
              >
                {loading ? (
                  <div className="h-20 w-full animate-pulse rounded-2xl bg-zinc-200/60" />
                ) : formattedUser ? (
                  /* STARE AUTENTIFICAT: SINGURA ZONĂ DE DOWNLOAD */
                  <div className="flex flex-col items-center gap-6">
                    <div className="inline-flex items-center gap-2 text-xs font-black text-emerald-950 bg-[#c8f044]/30 border border-[#c8f044] px-4 py-1.5 rounded-full">
                      <UserCheck size={14} className="text-emerald-700" />
                      <span>{tr("Conectat ca", "Signed in as")} {formattedUser.full_name}</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 text-left w-full text-xs font-bold text-zinc-700 my-2">
                      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                        <CheckCircle2 className="text-[#c8f044] fill-black shrink-0" size={16} />
                        <span>{tr("Centralizare proiecte publicate", "Published projects in one place")}</span>
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                        <CheckCircle2 className="text-[#c8f044] fill-black shrink-0" size={16} />
                        <span>{tr("Cod QR & microtext securizat", "Secure QR code and microtext")}</span>
                      </div>
                    </div>

                    <DownloadPortfolioButton user={formattedUser} />
                  </div>
                ) : (
                  /* STARE NEAUTENTIFICAT */
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="text-xs font-black uppercase tracking-wider bg-amber-100 border border-amber-300 px-3 py-1 rounded-full text-amber-900 inline-flex items-center gap-1.5">
                      <Lock size={12} /> {tr("Autentificare Necesară", "Sign-in required")}
                    </div>

                    <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-600 max-w-md">
                      {tr("Conectează-te pe Reznex pentru a putea extrage proiectele salvate și a descărca fișierul PDF direct.", "Sign in to Reznex to collect your saved projects and download your PDF portfolio.")}
                    </p>

                    <Link
                      href="/login"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-zinc-950 hover:bg-black text-white font-black text-sm transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 border border-zinc-800"
                    >
                      <LogIn size={18} />
                      <span>{tr("Intră în cont / Înregistrează-te", "Sign in / Create an account")}</span>
                    </Link>
                  </div>
                )}
              </motion.div>
            </div>

            {/* SECTIUNE NOUĂ: VERIFICARE AUTENTICITATE PDF */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full max-w-3xl mt-16 relative"
            >
              <ScatteredGlassBadge
                variant="dark"
                className="-top-6 -right-2 sm:-right-4"
                rotateDeg={6}
                delay={0.3}
                floatDuration={4.1}
              >
                <ShieldAlert size={16} className="text-[#c8f044]" /> {tr("Validare Criptografică", "Cryptographic verification")}
              </ScatteredGlassBadge>

              <div className="w-full p-8 sm:p-10 rounded-3xl bg-[#18181b] text-white border border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#c8f044]/10 blur-[100px] rounded-full pointer-events-none" />

                <div className="relative z-10 max-w-lg">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-[11px] font-black text-[#c8f044] uppercase tracking-wider mb-3">
                    <QrCode size={13} /> {tr("Verificare PDF", "PDF verification")}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight mb-2">
                    {tr("Ai primit un portofoliu și vrei să-i verifici autenticitatea?", "Received a portfolio and want to verify it?")}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 font-semibold leading-relaxed">
                    {tr("Scanează codul QR de pe document sau introdu codul de identificare pentru a confirma dacă proiectele sunt verificate de platforma Reznex.", "Scan the document's QR code or enter its verification ID to confirm that the projects were verified by Reznex.")}
                  </p>
                </div>

                <div className="relative z-10 shrink-0 w-full sm:w-auto">
                  <Link
                    href="/verify"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#c8f044] hover:bg-[#b3ea13] text-black font-black text-xs sm:text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(200,240,68,0.3)] hover:scale-105 active:scale-95"
                  >
                    <span>{tr("Verifică un Document", "Verify a document")}</span>
                    <ArrowRight size={16} className="stroke-[3]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
