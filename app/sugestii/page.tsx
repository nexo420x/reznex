"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useTranslations } from "@/context/LocaleContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import {
  Lightbulb,
  Sparkles,
  Send,
  UserCheck,
  Bot,
  Zap,
  CheckCircle2,
  AlertCircle,
  MessageSquarePlus,
  Rocket,
  ShieldCheck,
  Bug,
  Palette,
  Radio,
  HelpCircle,
  User,
  Mail,
  RefreshCw,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

const PRESET_SUBJECTS = [
  {
    id: "Idee Funcționalitate Nouă 💡",
    label: "Funcționalitate Nouă",
    icon: Lightbulb,
    desc: "Ce altceva ți-ai dori să vezi creat pe Reznex?",
  },
  {
    id: "Design & Experiență Vizuală 🎨",
    label: "Design & UI/UX",
    icon: Palette,
    desc: "Cum putem face interfața mai intuitivă sau mai rapidă?",
  },
  {
    id: "Antene & Calculator RF 📡",
    label: "Antene & Telecomunicații",
    icon: Radio,
    desc: "Propuneri pentru modulul RF, calculator sau repetoare.",
  },
  {
    id: "Raportare Bug / Problemă 🐛",
    label: "Raportare Bug",
    icon: Bug,
    desc: "Ai găsit ceva care nu funcționează corect?",
  },
  {
    id: "Altă Sugestie 💬",
    label: "Altă Propunere",
    icon: Sparkles,
    desc: "Orice alt gând sau feedback pentru comunitate.",
  },
];

export default function SugestiiPage() {
  const { user } = useAuth();
  const t = useTranslations();
  const isAuthenticated = !!user;

  const PRESET_SUBJECTS = [
    {
      id: "Idee Funcționalitate Nouă 💡",
      label: t("suggestions.subject.newFeature", "Funcționalitate Nouă"),
      icon: Lightbulb,
      desc: t("suggestions.subject.newFeatureDesc", "Ce altceva ți-ai dori să vezi creat pe Reznex?"),
    },
    {
      id: "Design & Experiență Vizuală 🎨",
      label: t("suggestions.subject.design", "Design & UI/UX"),
      icon: Palette,
      desc: t("suggestions.subject.designDesc", "Cum putem face interfața mai intuitivă sau mai rapidă?"),
    },
    {
      id: "Antene & Calculator RF 📡",
      label: t("suggestions.subject.rf", "Antene & Telecomunicații"),
      icon: Radio,
      desc: t("suggestions.subject.rfDesc", "Propuneri pentru modulul RF, calculator sau repetoare."),
    },
    {
      id: "Raportare Bug / Problemă 🐛",
      label: t("suggestions.subject.bug", "Raportare Bug"),
      icon: Bug,
      desc: t("suggestions.subject.bugDesc", "Ai găsit ceva care nu funcționează corect?"),
    },
    {
      id: "Altă Sugestie 💬",
      label: t("suggestions.subject.other", "Altă Propunere"),
      icon: Sparkles,
      desc: t("suggestions.subject.otherDesc", "Orice alt gând sau feedback pentru comunitate."),
    },
  ];

  const [userProfile, setUserProfile] = useState<{ username?: string; avatar_url?: string; full_name?: string } | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(PRESET_SUBJECTS[0].id);
  const selectedSubjectLabel = PRESET_SUBJECTS.find((preset) => preset.id === selectedSubject)?.label || selectedSubject;
  const [customSubject, setCustomSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto-completare inteligentă când utilizatorul este conectat
  useEffect(() => {
    if (user?.id) {
      setEmail(user.email || "");
      supabase
        .from("profiles")
        .select("username, avatar_url, full_name")
        .eq("id", user.id)
        .maybeSingle()
        .then(({ data }) => {
          if (data) {
            setUserProfile(data);
            setName(data.username || data.full_name || user.email?.split("@")[0] || "");
          } else {
            setName(user.email?.split("@")[0] || "");
          }
        });
    } else {
      setUserProfile(null);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(t("suggestions.requiredFields", "Te rugăm să completezi toate câmpurile obligatorii."));
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    triggerHaptic("send");

    const finalSubject =
      selectedSubject === "Altă Sugestie 💬" && customSubject.trim()
        ? customSubject.trim()
        : selectedSubject;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: finalSubject,
          message: message.trim(),
          isSuggestion: true,
          username: userProfile?.username || undefined,
          userId: user?.id || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        triggerHaptic("success");
        setSubmitted(true);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#facc15", "#eab308", "#000000", "#10b981"],
        });
      } else {
        setErrorMsg(data.error || "A apărut o eroare la trimiterea sugestiei.");
      }
    } catch (err: any) {
      setErrorMsg("Eroare de rețea. Te rugăm să încerci din nou.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setMessage("");
    setCustomSubject("");
    triggerHaptic("click");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-[#facc15] selection:text-black">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10">
        {/* HERO SECTION CU TENTĂ AMUZANTĂ & DINAMICĂ */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-300/60 text-amber-900 font-black text-xs uppercase tracking-wider mb-5 shadow-xs animate-bounce dark:border-amber-400/25 dark:text-amber-300 ">
            <Lightbulb className="w-4 h-4 text-amber-600 stroke-[2.2] dark:text-amber-300 " />
            <span>{t("suggestions.badge", "MEREU ÎN EVOLUȚIE PE REZNEX")}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.15] mb-5">
            {t("suggestions.title", "Avem multe pe Reznex...")} <br className="hidden sm:inline" />
            <span className="inline-block bg-zinc-950 text-[#facc15] px-4 py-1 rounded-2xl shadow-lg mt-1">
              {t("suggestions.titleAccent", "dar vrem și mai mult!")}
            </span>
          </h1>

          <p className="text-xs sm:text-base text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl mx-auto">
            {t("suggestions.subtitle", "Deși avem deja proiecte cu ESP32, stații RF pe munți, ghiduri de securitate și cele mai tari glume IT, comunitatea noastră nu se oprește aici! Ai o idee genială, un bug de raportat sau o sugestie legată de platformă? Lasă-ne mai jos părerea ta!")}
          </p>
        </div>

        {/* FORMULAR SAU ECRAN SUCCES */}
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="bg-white dark:bg-[#121215] border border-amber-300/80 rounded-3xl p-8 sm:p-12 text-center shadow-xl max-w-xl mx-auto space-y-6 dark:border-amber-400/25 "
            >
              <div className="w-16 h-16 bg-amber-400/20 border border-amber-400 text-amber-700 rounded-3xl flex items-center justify-center mx-auto shadow-md dark:text-amber-300 ">
                <Rocket className="w-8 h-8 stroke-[2.2] animate-bounce" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-zinc-950 dark:text-white">{t("suggestions.successTitle", "Sugestie Trimisă cu Succes! 🎉")}</h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {t("suggestions.successText", "Mulțumim că ne ajuți să facem Reznex și mai bun! Mesajul tău a ajuns direct în inbox-ul echipei.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-bold text-left space-y-1 dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
                <p className="text-amber-800 font-black uppercase text-[10px] dark:text-amber-300 ">{t("suggestions.summary", "Rezumat trimitere:")}</p>
                <p>• {t("suggestions.subjectLabel", "Subiect")}: <span className="font-extrabold">{selectedSubjectLabel}</span></p>
                <p>• {t("suggestions.sentBy", "Trimis de")}: <span className="font-extrabold">{name} ({email})</span></p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/20 text-zinc-900 dark:text-white font-bold text-xs transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{t("suggestions.reset", "Trimite o Altă Sugestie")}</span>
                </button>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-[#facc15] font-black text-xs transition-all shadow-md"
                >
                  <span>{t("home.projects", "Explorează Proiectele")}</span>
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onSubmit={handleSubmit}
              className="bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-xl max-w-3xl mx-auto space-y-8"
            >
              {/* STARE AUTENTIFICARE — BANNER ANIMAT */}
              {isAuthenticated ? (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-gradient-to-r from-amber-400/20 via-amber-300/10 to-amber-100/30 border border-amber-300/70 dark:border-amber-400/30 text-zinc-900 dark:text-white flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-zinc-950 text-[#facc15] flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                      {userProfile?.avatar_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={userProfile.avatar_url}
                          alt={name}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      ) : (
                        name.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                        <span className="text-xs font-extrabold text-zinc-950 dark:text-white truncate">
                          {t("suggestions.connectedAs", "Conectat ca")} @{userProfile?.username || name}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 font-semibold truncate dark:text-zinc-400">{email}</p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black text-amber-900 bg-amber-400/40 px-2.5 py-1 rounded-full border border-amber-400/50 shrink-0 dark:text-amber-300 ">
                    <Sparkles className="w-3 h-3" /> {t("suggestions.autocomplete", "Auto-completat")}
                  </span>
                </motion.div>
              ) : (
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <User className="w-4 h-4 text-zinc-400 shrink-0" />
                    <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                      {t("suggestions.guestIntro", "Not signed in? No problem. Enter your name and email below.")}
                    </p>
                  </div>
                  <Link
                    href="/login"
                    className="text-xs font-extrabold text-amber-700 hover:text-amber-900 whitespace-nowrap dark:text-amber-300 dark:hover:text-amber-300 "
                  >
                    {t("auth.signIn", "Sign in")} →
                  </Link>
                </div>
              )}

              {/* SELECTOR CATEGORIE / PRESET SUBIECT */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
                  {t("suggestions.subjectPrompt", "1. What is your suggestion about?")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PRESET_SUBJECTS.map((preset) => {
                    const Icon = preset.icon;
                    const isSelected = selectedSubject === preset.id;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedSubject(preset.id);
                          triggerHaptic("click");
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? "border-amber-400 bg-amber-50/70 shadow-sm ring-2 ring-amber-400/40 dark:bg-amber-950/30 "
                            : "border-zinc-200 dark:border-white/[0.08] bg-zinc-50/50 hover:bg-zinc-50 hover:border-zinc-300 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 dark:hover:border-white/10 "
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "bg-zinc-950 text-[#facc15]"
                              : "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 "
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-zinc-950 dark:text-white">{preset.label}</p>
                          <p className="text-[11px] text-zinc-600 font-medium leading-tight mt-0.5 dark:text-zinc-400">
                            {preset.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedSubject === "Altă Sugestie 💬" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="pt-2"
                  >
                    <input
                      type="text"
                      required
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      placeholder="Specifică subiectul sugestiei tale..."
                      className="w-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#facc15] dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </motion.div>
                )}
              </div>

              {/* GRID DATE CONTACT (NUME & EMAIL) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-zinc-200 mb-1.5">
                    Nume / Username <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="ex: Alex / Maker99"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 pl-10 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                    <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-zinc-200 mb-1.5">
                    {t("auth.emailLabel", "Email address")} <span className="text-amber-600 dark:text-amber-300 ">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ex: alex@gmail.com"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl px-4 py-2.5 pl-10 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                    />
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
                  </div>
                </div>
              </div>

              {/* MESAJ SUGESTIE */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
                  2. Descrie sugestia sau ideea ta <span className="text-amber-600 dark:text-amber-300 ">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detaliază ideea ta cât mai clar: ce ți-ar plăcea să adăugăm, cum ar trebui să funcționeze sau de ce ar fi utilă comunității Reznex..."
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] rounded-2xl p-4 text-xs font-semibold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#facc15] leading-relaxed resize-none"
                />
              </div>

              {/* MESAJE DE EROARE */}
              {errorMsg && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold flex items-center gap-2 dark:bg-rose-950/30 dark:border-rose-400/25 dark:text-rose-300 ">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-300 " />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <div className="flex items-center justify-end pt-2 border-t border-zinc-100 dark:border-white/10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-[#facc15] font-black text-xs transition-all duration-200 shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Se trimite sugestia..." : "Trimite Sugestia pe Reznex"}</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
