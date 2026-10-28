"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig, type Variants } from "framer-motion";
import confetti from "canvas-confetti";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useTranslations } from "@/context/LocaleContext";
import { triggerHaptic } from "@/lib/audio-haptics";
import { supabase } from "@/lib/supabase";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

/* ─── Tokens (aceiași ca în restul platformei, în ambele teme) ─────────────
   Pagină #fbfbfd / #09090b · suprafețe #f5f5f7 / #161619 · galben doar pe acțiune și ca "pad" mic în iconițe. */

const YELLOW = "#facc15";
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;
const CARD = "rounded-[32px] bg-white shadow-[0_30px_80px_-50px_rgba(24,24,27,0.25)] ring-1 ring-black/[0.06] dark:bg-[#161619] dark:shadow-none dark:ring-white/[0.08] sm:rounded-[40px]";
const LABEL = "mb-2 block text-[13px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-zinc-100";
const FIELD =
  "w-full rounded-2xl bg-[#f5f5f7] px-4 text-[16px] text-zinc-950 outline-none transition-[background-color,box-shadow] duration-200 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-zinc-950 disabled:opacity-60 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-zinc-500 dark:focus:bg-white/10 dark:focus:ring-white";
const PRIMARY_BTN = `inline-flex items-center justify-center gap-2.5 rounded-full bg-[#facc15] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] disabled:cursor-wait disabled:opacity-60 ${PRESS} ${FOCUS}`;
const SECONDARY_BTN = `inline-flex items-center justify-center gap-2 rounded-full bg-[#f5f5f7] font-medium text-zinc-950 [@media(hover:hover)]:hover:bg-[#ebebef] dark:bg-white/10 dark:text-white dark:[@media(hover:hover)]:hover:bg-white/[0.16] ${PRESS} ${FOCUS}`;

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };

/* ─── Iconițe custom ─────────────────────────────────────────────────────────
   O singură grosime de linie (1.75), capete rotunjite și un mic "pad" galben în fiecare,
   ca semnătură de circuit imprimat. Se colorează prin currentColor în rest. */

type IconProps = { className?: string };

function Svg({ children, className = "h-5 w-5" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {children}
    </svg>
  );
}

const Pad = ({ cx, cy, r = 1.2 }: { cx: number; cy: number; r?: number }) => <circle cx={cx} cy={cy} r={r} fill={YELLOW} stroke="none" />;

/* Idee: bec cu filament și soclu */
const IdeaIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M12 2.75a6.25 6.25 0 0 0-3.7 11.28c.6.46.95 1.1.95 1.84v.13h5.5v-.13c0-.74.35-1.38.95-1.84A6.25 6.25 0 0 0 12 2.75z" />
    <path d="M9.5 19h5M10.5 21.5h3" />
    <path d="M10.4 10.6 12 12.2l1.6-1.6" />
    <Pad cx={12} cy={7.6} />
  </Svg>
);

/* Design: fereastră cu bară de sus și coloană laterală */
const DesignIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="3" y="4" width="18" height="16" rx="3.5" />
    <path d="M3 9h18M9.5 9v11" />
    <Pad cx={6.25} cy={6.5} r={1} />
    <path d="M13 13.5h5M13 16.5h3" />
  </Svg>
);

/* Radio / antene: unde în jurul unui emițător */
const RadioIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M8.2 8.2a5.3 5.3 0 0 0 0 7.6M15.8 8.2a5.3 5.3 0 0 1 0 7.6" />
    <path d="M5.2 5.2a9.5 9.5 0 0 0 0 13.6M18.8 5.2a9.5 9.5 0 0 1 0 13.6" />
    <Pad cx={12} cy={12} r={1.8} />
  </Svg>
);

/* Bug: corp, antene și picioare */
const BugIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M8.5 9.5a3.5 3.5 0 0 1 7 0V15a3.5 3.5 0 0 1-7 0V9.5z" />
    <path d="M10 6.2 8.6 4.2M14 6.2l1.4-2M8.5 12H4M15.5 12H20M8.8 9 5.5 7M15.2 9 18.5 7M8.8 16.2 5.5 18.2M15.2 16.2l3.3 2" />
    <Pad cx={12} cy={12.8} />
  </Svg>
);

/* Altă propunere: balon de conversație cu trei puncte */
const OtherIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M4 6.5A3.5 3.5 0 0 1 7.5 3h9A3.5 3.5 0 0 1 20 6.5v6a3.5 3.5 0 0 1-3.5 3.5H11l-4 4v-4h-.5A3.5 3.5 0 0 1 4 12.5v-6z" />
    <circle cx="8.6" cy="9.6" r="0.9" fill="currentColor" stroke="none" />
    <Pad cx={12} cy={9.6} r={0.95} />
    <circle cx="15.4" cy="9.6" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
);

/* Trimite: avion de hârtie */
const SendIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M21 3 3 10.4l7.2 2.6 2.6 7.2L21 3z" />
    <path d="m10.2 13 4.6-4.6" />
  </Svg>
);

/* Reîncarcă */
const RepeatIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7" />
    <path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7" />
  </Svg>
);

const AlertIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.2" />
    <circle cx="12" cy="16.4" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
);

const UserIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
  </Svg>
);

/* ─── Subiecte ───────────────────────────────────────────────────────────────
   `subject` este textul exact trimis la /api/contact (ca înainte, inclusiv emoji-ul),
   ca inbox-ul și filtrele existente să nu se strice. `id` e doar pentru interfață. */

const SUBJECT_DEFS = [
  { id: "feature", subject: "Idee Funcționalitate Nouă 💡", Icon: IdeaIcon, labelKey: "suggestions.subject.newFeature", labelFb: "Funcționalitate nouă", descKey: "suggestions.subject.newFeatureDesc", descFb: "Ce altceva ți-ai dori să vezi creat pe Reznex?" },
  { id: "design", subject: "Design & Experiență Vizuală 🎨", Icon: DesignIcon, labelKey: "suggestions.subject.design", labelFb: "Design & UI/UX", descKey: "suggestions.subject.designDesc", descFb: "Cum putem face interfața mai intuitivă sau mai rapidă?" },
  { id: "rf", subject: "Antene & Calculator RF 📡", Icon: RadioIcon, labelKey: "suggestions.subject.rf", labelFb: "Antene & Telecomunicații", descKey: "suggestions.subject.rfDesc", descFb: "Propuneri pentru modulul RF, calculator sau repetoare." },
  { id: "bug", subject: "Raportare Bug / Problemă 🐛", Icon: BugIcon, labelKey: "suggestions.subject.bug", labelFb: "Raportare bug", descKey: "suggestions.subject.bugDesc", descFb: "Ai găsit ceva care nu funcționează corect?" },
  { id: "other", subject: "Altă Sugestie 💬", Icon: OtherIcon, labelKey: "suggestions.subject.other", labelFb: "Altă propunere", descKey: "suggestions.subject.otherDesc", descFb: "Orice alt gând sau feedback pentru comunitate." },
] as const;

export default function SugestiiPage() {
  const { user } = useAuth();
  const t = useTranslations();
  const isAuthenticated = !!user;

  const subjects = SUBJECT_DEFS.map((s) => ({ ...s, label: t(s.labelKey, s.labelFb), desc: t(s.descKey, s.descFb) }));

  const [userProfile, setUserProfile] = useState<{ username?: string; avatar_url?: string; full_name?: string } | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedId, setSelectedId] = useState<string>(SUBJECT_DEFS[0].id);
  const [customSubject, setCustomSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const submitLock = useRef(false);
  const nameTouched = useRef(false);
  const emailTouched = useRef(false);
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selected = subjects.find((s) => s.id === selectedId) ?? subjects[0];
  const displayHandle = userProfile?.username || name;

  /* Autocompletare doar la schimbarea utilizatorului (nu la fiecare reînnoire de token) și fără să
     suprascrie ce a scris deja omul în câmpuri. */
  useEffect(() => {
    if (!user?.id) {
      setUserProfile(null);
      return;
    }
    let cancelled = false;
    const fallbackName = user.email?.split("@")[0] || "";
    if (!emailTouched.current) setEmail(user.email || "");

    (async () => {
      try {
        const { data } = await supabase.from("profiles").select("username, avatar_url, full_name").eq("id", user.id).maybeSingle();
        if (cancelled) return;
        if (data) {
          setUserProfile(data);
          if (!nameTouched.current) setName(data.username || data.full_name || fallbackName);
        } else if (!nameTouched.current) {
          setName(fallbackName);
        }
      } catch {
        if (!cancelled && !nameTouched.current) setName(fallbackName);
      }
    })();

    return () => { cancelled = true; };
  }, [user?.id, user?.email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLock.current) return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(t("suggestions.requiredFields", "Te rugăm să completezi toate câmpurile obligatorii."));
      return;
    }

    submitLock.current = true;
    setIsSubmitting(true);
    setErrorMsg(null);
    triggerHaptic("send");

    const finalSubject = selected.id === "other" && customSubject.trim() ? customSubject.trim() : selected.subject;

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

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        triggerHaptic("success");
        setSubmitted(true);
        confetti({
          particleCount: 60,
          spread: 65,
          startVelocity: 32,
          origin: { y: 0.65 },
          colors: [YELLOW, "#eab308", "#d4d4d8", "#34c759"],
          disableForReducedMotion: true,
        });
      } else {
        setErrorMsg(data.error || t("suggestions.sendError", "A apărut o eroare la trimiterea sugestiei."));
      }
    } catch {
      setErrorMsg(t("suggestions.networkError", "Eroare de rețea. Te rugăm să încerci din nou."));
    } finally {
      setIsSubmitting(false);
      submitLock.current = false;
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setMessage("");
    setCustomSubject("");
    setErrorMsg(null);
    triggerHaptic("click");
  };

  /* Navigare cu săgeți în grupul de subiecte (comportament standard de radio group) */
  const onRadioKey = (e: React.KeyboardEvent, index: number) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (index + dir + subjects.length) % subjects.length;
    setSelectedId(subjects[next].id);
    radioRefs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] text-zinc-950 antialiased selection:bg-[#facc15] selection:text-black dark:bg-[#09090b] dark:text-zinc-100`}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="relative z-10 mx-auto w-full max-w-[760px] flex-1 px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-44">
          {/* Hero */}
          <motion.section variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <motion.p variants={heroItem} className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400 lowercase first-letter:uppercase">
              {t("suggestions.badge", "Mereu în evoluție pe Reznex")}
            </motion.p>
            <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance] dark:text-white">
              {t("suggestions.title", "Avem multe pe Reznex...")}
              <span className="block text-zinc-500 dark:text-zinc-400">{t("suggestions.titleAccent", "dar vrem și mai mult!")}</span>
            </motion.h1>
            <motion.p variants={heroItem} className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400">
              {t(
                "suggestions.subtitle",
                "Ai o idee, un bug de raportat sau o sugestie legată de platformă? Lasă-ne părerea ta mai jos: o citește direct echipa Reznex."
              )}
            </motion.p>
          </motion.section>

          <div className="mt-12 sm:mt-16">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.section
                  key="success"
                  role="status"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: APPLE_EASE }}
                  className={`${CARD} flex flex-col items-center p-8 text-center sm:p-12`}
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#34c759] text-white">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <motion.path d="m6 12.5 4 4 8-9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: APPLE_EASE, delay: 0.15 }} />
                    </svg>
                  </span>

                  <h2 className="mt-6 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] [text-wrap:balance] dark:text-white">
                    {t("suggestions.successTitle", "Sugestie trimisă cu succes!")}
                  </h2>
                  <p className="mt-3 max-w-md text-[16px] leading-[1.5] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400">
                    {t("suggestions.successText", "Mulțumim că ne ajuți să facem Reznex și mai bun! Mesajul tău a ajuns direct în inbox-ul echipei.")}
                  </p>

                  <dl className="mt-8 w-full divide-y divide-zinc-200/80 rounded-[22px] bg-[#f5f5f7] px-5 text-left dark:divide-white/10 dark:bg-white/[0.05]">
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-[13px] text-zinc-500 dark:text-zinc-400">{t("suggestions.subjectLabel", "Subiect")}</dt>
                      <dd className="text-right text-[15px] font-medium dark:text-white">{selected.id === "other" && customSubject.trim() ? customSubject.trim() : selected.label}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-[13px] text-zinc-500 dark:text-zinc-400">{t("suggestions.sentBy", "Trimis de")}</dt>
                      <dd className="min-w-0 break-all text-right text-[15px] font-medium dark:text-white">
                        {name} <span className="font-normal text-zinc-500 dark:text-zinc-400">({email})</span>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex w-full flex-col-reverse gap-3 sm:w-auto sm:flex-row">
                    <button type="button" onClick={handleReset} className={`${SECONDARY_BTN} h-12 px-6 text-[15px]`}>
                      <RepeatIcon className="h-4 w-4" />
                      {t("suggestions.reset", "Trimite o altă sugestie")}
                    </button>
                    <Link href="/projects" className={`${PRIMARY_BTN} h-12 px-7 text-[15px]`}>
                      {t("home.projects", "Explorează proiectele")}
                    </Link>
                  </div>
                </motion.section>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6, ease: APPLE_EASE, delay: 0.2 }}
                  className={`${CARD} space-y-8 p-5 sm:space-y-9 sm:p-10`}
                >
                  {/* Cont */}
                  {isAuthenticated ? (
                    <div className="flex items-center justify-between gap-3 rounded-[22px] bg-[#f5f5f7] p-3.5 dark:bg-white/[0.05]">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-[15px] font-semibold text-white ring-2 ring-white dark:bg-zinc-800 dark:ring-[#161619]">
                          {userProfile?.avatar_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={userProfile.avatar_url} alt="" className="h-full w-full object-cover" />
                          ) : (
                            (name.charAt(0) || "?").toUpperCase()
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[15px] font-semibold tracking-[-0.01em]">
                            {t("suggestions.connectedAs", "Conectat ca")} @{displayHandle}
                          </p>
                          <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400">{email}</p>
                        </div>
                      </div>
                      <span className="hidden shrink-0 items-center gap-1.5 text-[13px] font-medium text-zinc-600 dark:text-zinc-300 sm:inline-flex">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                        {t("suggestions.autocomplete", "Completat automat")}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3 rounded-[22px] bg-[#f5f5f7] p-3.5 pl-4 dark:bg-white/[0.05]">
                      <div className="flex min-w-0 items-center gap-3 text-zinc-600 dark:text-zinc-400">
                        <UserIcon className="h-5 w-5 shrink-0" />
                        <p className="text-[14px] leading-[1.4]">{t("suggestions.guestIntro", "Nu ești conectat? Nicio problemă. Completează numele și emailul mai jos.")}</p>
                      </div>
                      <Link href="/login" className={`shrink-0 rounded-md px-1 py-2 text-[14px] font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-950 dark:text-white dark:decoration-zinc-600 dark:hover:decoration-white ${FOCUS}`}>
                        {t("auth.signIn", "Intră în cont")}
                      </Link>
                    </div>
                  )}

                  {/* Subiect */}
                  <div>
                    <span id="subject-label" className={LABEL}>
                      {t("suggestions.subjectPrompt", "Despre ce este sugestia ta?")} <span aria-hidden="true" className="text-zinc-400">*</span>
                    </span>

                    <div role="radiogroup" aria-labelledby="subject-label" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                      {subjects.map((s, i) => {
                        const isSelected = s.id === selectedId;
                        return (
                          <button
                            key={s.id}
                            ref={(el) => { radioRefs.current[i] = el; }}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            tabIndex={isSelected ? 0 : -1}
                            onClick={() => { setSelectedId(s.id); triggerHaptic("click"); }}
                            onKeyDown={(e) => onRadioKey(e, i)}
                            className={`flex items-start gap-3.5 rounded-[22px] p-4 text-left ${PRESS} ${FOCUS} ${i === subjects.length - 1 ? "sm:col-span-2" : ""} ${
                              isSelected
                                ? "bg-white ring-2 ring-zinc-950 dark:bg-white/10 dark:ring-white"
                                : "bg-[#f5f5f7] [@media(hover:hover)]:hover:bg-[#ebebef] dark:bg-white/[0.05] dark:[@media(hover:hover)]:hover:bg-white/[0.09]"
                            }`}
                          >
                            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] ${isSelected ? "bg-[#f5f5f7] dark:bg-white/10" : "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:bg-white/[0.08] dark:shadow-none"} text-zinc-900 dark:text-zinc-100`}>
                              <s.Icon className="h-[22px] w-[22px]" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[15px] font-semibold leading-snug tracking-[-0.01em]">{s.label}</span>
                              <span className="mt-0.5 block text-[13px] leading-[1.4] text-zinc-600 dark:text-zinc-400">{s.desc}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence initial={false}>
                      {selected.id === "other" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.35, ease: APPLE_EASE }}
                          className="overflow-hidden"
                        >
                          <input
                            type="text"
                            value={customSubject}
                            onChange={(e) => setCustomSubject(e.target.value)}
                            aria-label={t("suggestions.customSubject", "Specifică subiectul sugestiei tale")}
                            placeholder={t("suggestions.customSubjectPlaceholder", "Specifică subiectul sugestiei tale...")}
                            className={`${FIELD} h-12`}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Nume și email */}
                  <fieldset disabled={isSubmitting} className="grid min-w-0 grid-cols-1 gap-5 border-0 p-0 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sg-name" className={LABEL}>{t("suggestions.nameLabel", "Nume / Username")} <span aria-hidden="true" className="text-zinc-400">*</span></label>
                      <input
                        id="sg-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => { nameTouched.current = true; setName(e.target.value); }}
                        placeholder={t("suggestions.namePlaceholder", "ex: Alex / Maker99")}
                        className={`${FIELD} h-12`}
                      />
                    </div>
                    <div>
                      <label htmlFor="sg-email" className={LABEL}>{t("auth.emailLabel", "Adresă de email")} <span aria-hidden="true" className="text-zinc-400">*</span></label>
                      <input
                        id="sg-email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        value={email}
                        onChange={(e) => { emailTouched.current = true; setEmail(e.target.value); }}
                        placeholder={t("suggestions.emailPlaceholder", "ex: alex@gmail.com")}
                        className={`${FIELD} h-12`}
                      />
                    </div>
                  </fieldset>

                  {/* Mesaj */}
                  <div>
                    <label htmlFor="sg-message" className={LABEL}>{t("suggestions.messageLabel", "Descrie sugestia sau ideea ta")} <span aria-hidden="true" className="text-zinc-400">*</span></label>
                    <textarea
                      id="sg-message"
                      required
                      rows={6}
                      disabled={isSubmitting}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t("suggestions.messagePlaceholder", "Detaliază ideea ta cât mai clar: ce ți-ar plăcea să adăugăm, cum ar trebui să funcționeze sau de ce ar fi utilă comunității Reznex...")}
                      className={`${FIELD} resize-none py-3.5 leading-[1.5]`}
                    />
                  </div>

                  {errorMsg && (
                    <div role="alert" className="flex items-start gap-3 rounded-2xl bg-rose-50 p-4 text-[14px] leading-[1.45] text-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
                      <AlertIcon className="mt-0.5 h-[18px] w-[18px] shrink-0" />
                      <p>{errorMsg}</p>
                    </div>
                  )}

                  <div className="flex border-t border-zinc-200/80 pt-6 dark:border-white/10 sm:justify-end">
                    <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className={`${PRIMARY_BTN} group h-14 w-full px-8 text-[16px] sm:h-12 sm:w-auto sm:text-[15px]`}>
                      <SendIcon className={`h-[18px] w-[18px] transition-transform duration-300 ${EASE} ${isSubmitting ? "translate-x-1 -translate-y-1" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"}`} />
                      {isSubmitting ? t("suggestions.sending", "Se trimite sugestia...") : t("suggestions.submit", "Trimite sugestia pe Reznex")}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}