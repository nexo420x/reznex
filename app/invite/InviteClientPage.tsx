"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  UserPlus,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Users,
  Sparkles,
  ShieldCheck,
  Zap,
  Gift,
  Mail,
  User,
  Lock,
  LogIn,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";

// ─── Animații ─────────────────────────────────────────────────────────────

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

// ─── Fundal Animat cu Logo ──────────────────────────────────────────────────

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
          alt="Reznex Background"
          fill
          priority
          className="object-contain"
        />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#c8f044]/8 blur-[180px] rounded-full" />
    </div>
  );
}

// ─── Badge-uri Plutitoare ──────────────────────────────────────────────────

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

// ─── Pagina Client Invite ──────────────────────────────────────────────────

export default function InviteClientPage({
  senderName,
  isLoggedIn,
}: {
  senderName?: string | null;
  isLoggedIn: boolean;
}) {
  const t = useTranslations();
  const [friendName, setFriendName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, friendName }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "A apărut o eroare.");
      }

      setStatus({
        type: "success",
        msg: t("invite.sendSuccess", "Invitația a fost trimisă cu succes către {name}!").replace("{name}", friendName || "prietenul"),
      });
      setEmail("");
      setFriendName("");
    } catch (err: any) {
      setStatus({
        type: "error",
        msg: err.message || "A apărut o eroare la trimitere.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-950 selection:bg-[#c8f044] selection:text-black relative flex flex-col justify-between">
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-36 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={superPunchyScroll}
          className="w-full max-w-2xl relative"
        >
          {/* BADGES PLUTITOARE */}
          <ScatteredGlassBadge
            variant="lime"
            className="-top-8 -left-2 sm:-left-10"
            rotateDeg={-11}
            delay={0.2}
            floatDuration={4.2}
          >
            <Users size={16} /> {t("nav.community", "Comunitatea Reznex")}
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="pink"
            className="-top-10 -right-2 sm:-right-8"
            rotateDeg={12}
            delay={0.4}
            floatDuration={3.8}
          >
            <Gift size={16} /> {t("invite.membersOnly", "Acces Gratuit")}
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-bottom-8 -left-4 sm:-left-6"
            rotateDeg={8}
            delay={0.6}
            floatDuration={4.5}
          >
            <Zap size={16} className="text-[#c8f044]" /> {t("invite.growCommunity", "Invitație Instantă")}
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="glass"
            className="-bottom-10 -right-4 sm:-right-6"
            rotateDeg={-9}
            delay={0.8}
            floatDuration={4}
          >
            <ShieldCheck size={16} /> 100% Verified
          </ScatteredGlassBadge>

          {/* CONTAINER PRINCIPAL */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white/85 backdrop-blur-2xl border border-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] relative overflow-hidden">
            
            {/* CAZ 1: UTILIZATOR NEAUTENTIFICAT */}
            {!isLoggedIn ? (
              <div className="text-center py-4 max-w-lg mx-auto">
                <div className="w-16 h-16 bg-[#c8f044] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_10px_25px_rgba(200,240,68,0.4)]">
                  <Lock className="w-8 h-8 text-black" />
                </div>

                <motion.div
                  whileHover={{ rotate: 4, scale: 1.05 }}
                  className="text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 border border-rose-200 px-4 py-1.5 rounded-full mb-4 shadow-sm inline-flex items-center gap-1.5 cursor-default"
                >
                  <Lock size={13} /> {t("invite.membersOnly", "Doar pentru Membri")}
                </motion.div>

                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950 mb-3">
                  {t("invite.needAccount", "Ai nevoie de un cont Reznex")}
                </h1>

                <p className="text-xs sm:text-sm text-zinc-600 font-semibold leading-relaxed mb-8">
                  {t("invite.needAccountText", "Pentru a trimite o invitație unui prieten și a o asocia cu numele tău de membru, trebuie mai întâi să fii autentificat în platformă.")}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    href="/login?next=/invite"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] text-black font-black text-xs sm:text-sm transition-all duration-300 shadow-[0_12px_30px_rgba(200,240,68,0.4)] hover:scale-105 active:scale-95"
                  >
                    <LogIn size={16} />
                    <span>{t("invite.login", "Autentifică-te")}</span>
                  </Link>

                  <Link
                    href="/register"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-black text-zinc-900 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 shadow-sm transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <span>{t("invite.register", "Creează un cont nou")}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ) : (
              /* CAZ 2: UTILIZATOR LOGAT (FORMULAR) */
              <>
                <div className="text-center mb-8">
                  <motion.div
                    whileHover={{ rotate: 4, scale: 1.05 }}
                    className="text-xs font-black uppercase tracking-widest text-[#c8f044] bg-black px-4 py-1.5 rounded-full mb-4 shadow-sm inline-flex items-center gap-1.5 cursor-default"
                  >
                    <Sparkles size={14} /> {t("invite.growCommunity", "Crește Comunitatea")}
                  </motion.div>

                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 mb-3">
                    {t("invite.inviteFriend", "Invită un prieten")}
                  </h1>

                  <p className="text-xs sm:text-sm text-zinc-600 font-semibold max-w-md mx-auto leading-relaxed">
                    {t("invite.senderText", "Invitația va fi trimisă personalizat din partea ta: {senderName}").replace("{senderName}", String(senderName || ""))}
                  </p>
                </div>

                <form onSubmit={handleInvite} className="space-y-4 max-w-md mx-auto">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-zinc-700 mb-1.5 ml-1">
                      {t("invite.friendName", "Numele prietenului")}
                    </label>
                    <div className="relative flex items-center">
                      <User className="absolute left-4 w-4 h-4 text-zinc-400" />
                      <input
                        type="text"
                        placeholder={t("invite.friendPlaceholder", "Ex: Andrei Popescu")}
                        value={friendName}
                        onChange={(e) => setFriendName(e.target.value)}
                        disabled={loading}
                        required
                        className="w-full rounded-2xl border border-zinc-200/90 bg-zinc-50/80 pl-11 pr-4 py-3.5 text-xs font-bold text-zinc-900 outline-none focus:border-zinc-950 focus:bg-white transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-zinc-700 mb-1.5 ml-1">
                      {t("invite.emailAddress", "Adresa de e-mail")}
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-4 w-4 h-4 text-zinc-400" />
                      <input
                        type="email"
                        placeholder={t("invite.emailPlaceholder", "andrei@exemplu.ro")}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                        required
                        className="w-full rounded-2xl border border-zinc-200/90 bg-zinc-50/80 pl-11 pr-4 py-3.5 text-xs font-bold text-zinc-900 outline-none focus:border-zinc-950 focus:bg-white transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  {status && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-center gap-2.5 rounded-2xl p-4 text-xs font-extrabold ${
                        status.type === "success"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "bg-rose-50 text-rose-800 border border-rose-200"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                      )}
                      <span>{status.msg}</span>
                    </motion.div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-4 text-xs sm:text-sm font-black text-black transition-all shadow-[0_12px_30px_rgba(200,240,68,0.4)] disabled:opacity-60 cursor-pointer mt-2"
                  >
                    {loading ? (
                      <>
                        <span>{t("invite.sending", "Se trimite invitația...")}</span>
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4 stroke-[2.5]" />
                        <span>{t("invite.sendNow", "Trimite Invitația Acum")}</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}