"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
import { 
  Mail, 
  MessageSquare, 
  Send, 
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  Check
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── ANIMAȚII FRAMER MOTION ───────────────────────────────────────────────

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

// ─── BACKGROUND SUBTIL REZNEX ──────────────────────────────────────────────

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

// ─── BADGE LIQUID GLASS ───────────────────────────────────────────────────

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

// ─── COMPONENTA PRINCIPALĂ ────────────────────────────────────────────────

export default function ContactPage() {
  const t = useTranslations();
  const subjectOptions = [
    t("contact.subject.partnership", "Parteneriat"),
    t("contact.subject.accountDeletion", "Ștergere cont"),
    t("contact.subject.websiteIssues", "Probleme website Reznex"),
    t("contact.subject.question", "Întrebare"),
    t("contact.subject.project", "Proiect"),
    t("contact.subject.other", "Altul...")
  ];

  const [selectedSubject, setSelectedSubject] = useState<string>(subjectOptions[0]);
  const [customSubject, setCustomSubject] = useState<string>("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    
    const finalSubject = selectedSubject === t("contact.subject.other", "Altul...") ? customSubject : selectedSubject;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formState,
          subject: finalSubject
        }),
      });

      if (!response.ok) {
        throw new Error("A apărut o eroare la trimiterea mesajului. Te rugăm să încerci din nou.");
      }

      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setSelectedSubject(subjectOptions[0]);
      setCustomSubject("");
    } catch (error: any) {
      setErrorMessage(error.message || "Nu s-a putut stabili conexiunea cu serverul.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* HEADER HERO */}
          <motion.section 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 shadow-sm backdrop-blur-md">
              <MessageSquare className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                {t("contact.badge", "suport & colaborare")}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950">
              {t("contact.title", "hai să discutăm.")}
            </h1>
            
            <p className="text-xs sm:text-base font-semibold text-zinc-600 leading-relaxed px-2">
              {t("contact.subtitle", "ai o sugestie, o propunere sau vrei să raportezi ceva? lasă-ne un mesaj mai jos și îți vom răspunde în cel mai scurt timp.")}
            </p>
          </motion.section>

          {/* GRID PRINCIPAL CONTACT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* CARD INFORMAȚII CONTACT (STÂNGA - LĂRGIT LA 5 COLOANE) */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-5 space-y-6"
            >
              <div className="relative rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white text-zinc-950 shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-6">
                
                <span className="text-xs font-black uppercase tracking-widest text-zinc-400 block">
                  {t("contact.direct", "contact direct")}
                </span>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#c8f044] text-black shadow-[0_8px_20px_rgba(200,240,68,0.3)]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                      {t("contact.emailPrimary", "Email principal")}
                    </p>
                    <a 
                      href="mailto:contact@reznex.ro" 
                      className="mt-0.5 block text-xs sm:text-sm font-black text-zinc-950 hover:text-zinc-600 transition-colors whitespace-nowrap"
                    >
                      contact@reznex.ro
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center gap-2.5 text-xs font-bold text-zinc-500">
                  <Clock className="h-4 w-4 text-zinc-800 shrink-0" />
                  <span>{t("contact.responseTime", "Timp de răspuns")}: <strong className="text-zinc-900 font-extrabold">{t("contact.responseTimeValue", "24 - 48 ore")}</strong></span>
                </div>

              </div>

              {/* Link navigare prima pagină */}
              <Link 
                href="/"
                className="inline-flex items-center gap-2 px-3 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors group"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span>{t("contact.backHome", "Înapoi pe prima pagină")}</span>
              </Link>
            </motion.div>

            {/* FORMULAR DE CONTACT (DREAPTA - AJUSTAT LA 7 COLOANE) */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-7 relative"
            >
              <ScatteredGlassBadge variant="lime" className="-top-5 -right-2 sm:-right-4" rotateDeg={5} delay={0.1}>
                <Sparkles size={14} /> Fast Reply
              </ScatteredGlassBadge>

              <div className="rounded-3xl p-6 sm:p-10 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)]">
                
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center py-12 space-y-4"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c8f044] text-black shadow-[0_10px_25px_rgba(200,240,68,0.4)]">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h3 className="text-2xl font-black text-zinc-950">{t("contact.successTitle", "Mesaj trimis cu succes!")}</h3>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-600 max-w-sm mx-auto leading-relaxed">
                        {t("contact.successText", "îți mulțumim pentru mesaj. l-am recepționat și vom reveni cu un răspuns în 24-48 de ore.")}
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsSuccess(false)}
                        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white text-xs font-black hover:bg-zinc-800 transition-all shadow-md"
                      >
                        {t("contact.sendAnother", "Trimite un alt mesaj")}
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key="form"
                      onSubmit={handleSubmit} 
                      className="space-y-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      
                      {/* EROARE LA TRIMITERE */}
                      {errorMessage && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-3 rounded-2xl bg-rose-50 p-4 text-xs font-extrabold text-rose-600 border border-rose-200"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <p>{errorMessage}</p>
                        </motion.div>
                      )}

                      {/* INPUTURI DATE PERSONALE */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Nume */}
                        <div className="space-y-2">
                          <label htmlFor="name" className="block text-[11px] font-black text-zinc-500 uppercase tracking-wider">
                            {t("contact.name", "Nume / Prenume")}
                          </label>
                          <input
                            type="text"
                            id="name"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            placeholder={t("contact.placeholderName", "Ex: Andrei Popa")}
                            className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 px-4 py-3.5 text-xs font-bold text-zinc-900 placeholder-zinc-400 shadow-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900"
                          />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <label htmlFor="email" className="block text-[11px] font-black text-zinc-500 uppercase tracking-wider">
                            {t("contact.email", "Adresă de email")}
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            placeholder={t("contact.placeholderEmail", "nume@exemplu.com")}
                            className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 px-4 py-3.5 text-xs font-bold text-zinc-900 placeholder-zinc-400 shadow-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900"
                          />
                        </div>
                      </div>

                      {/* SELECTOR SUBIECT PREMIUM */}
                      <div className="space-y-3">
                        <label className="block text-[11px] font-black text-zinc-500 uppercase tracking-wider">
                          {t("contact.formTitle", "Alege subiectul mesajului")}
                        </label>
                        
                        <div className="flex flex-wrap gap-2">
                          {subjectOptions.map((opt) => {
                            const isSelected = selectedSubject === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setSelectedSubject(opt)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all duration-200 border ${
                                  isSelected
                                    ? "bg-zinc-950 text-[#c8f044] border-zinc-950 shadow-md scale-[1.02]"
                                    : "bg-white/80 text-zinc-700 border-zinc-200/80 hover:bg-zinc-100 hover:border-zinc-300"
                                }`}
                              >
                                {isSelected && <Check size={12} className="stroke-[3]" />}
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {/* CÂMP DINAMIC PENTRU "ALTUL..." */}
                        <AnimatePresence>
                          {selectedSubject === t("contact.subject.other", "Altul...") && (
                            <motion.div
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              className="overflow-hidden"
                            >
                              <input
                                type="text"
                                required
                                value={customSubject}
                                onChange={(e) => setCustomSubject(e.target.value)}
                                placeholder={t("contact.placeholderCustom", "Scrie cu ce te putem ajuta...")}
                                className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 px-4 py-3.5 text-xs font-bold text-zinc-900 placeholder-zinc-400 shadow-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900"
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* MESAJ */}
                      <div className="space-y-2">
                        <label htmlFor="message" className="block text-[11px] font-black text-zinc-500 uppercase tracking-wider">
                          {t("contact.message", "Mesajul tău")}
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={5}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          placeholder={t("contact.placeholderMessage", "Scrie detaliile mesajului tău aici...")}
                          className="w-full resize-none rounded-2xl border border-zinc-200/80 bg-white/80 px-4 py-3.5 text-xs font-bold text-zinc-900 placeholder-zinc-400 shadow-sm outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900"
                        />
                      </div>

                      {/* BUTON TRIMITERE */}
                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 rounded-full bg-[#c8f044] hover:bg-[#b5db30] px-7 py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                        >
                          {isSubmitting ? (
                            <>
                              <span>{t("contact.sending", "Se trimite...")}</span>
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                            </>
                          ) : (
                            <>
                              <span>{t("contact.submit", "Trimite mesajul")}</span>
                              <Send className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>

                    </motion.form>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}