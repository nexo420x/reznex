"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import ContactSendButton from "@/components/ui/contact-send-button";
import { useTranslations } from "@/context/LocaleContext";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { Mail, ArrowLeft, AlertCircle, Clock, Check, Copy, UserRound } from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

/* Tokens: pagină #fbfbfd, suprafețe #f5f5f7, galben doar pe acțiunea principală. */
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;
const CARD = "rounded-[32px] bg-white dark:bg-[#121215] shadow-[0_30px_80px_-50px_rgba(24,24,27,0.25)] dark:shadow-none ring-1 ring-black/[0.06] dark:ring-white/[0.08] sm:rounded-[40px]";
const LABEL = "mb-2 block text-[13px] font-semibold tracking-[-0.01em] text-zinc-900 dark:text-zinc-200";
const FIELD =
  "w-full rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-4 text-[16px] text-zinc-950 dark:text-white outline-none transition-[background-color,box-shadow] duration-200 placeholder:text-zinc-400 dark:text-zinc-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-[#1f1f23] focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20 disabled:opacity-60";

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };
const cardIn: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE, delay: 0.25 + i * 0.1 } }),
};

/* Subiectele au id stabil: nu mai comparăm text tradus (care se strică la schimbarea limbii). */
const SUBJECTS = [
  { id: "partnership", key: "contact.subject.partnership", fb: "Parteneriat" },
  { id: "accountDeletion", key: "contact.subject.accountDeletion", fb: "Ștergere cont" },
  { id: "websiteIssues", key: "contact.subject.websiteIssues", fb: "Probleme website Reznex" },
  { id: "question", key: "contact.subject.question", fb: "Întrebare" },
  { id: "project", key: "contact.subject.project", fb: "Proiect" },
  { id: "other", key: "contact.subject.other", fb: "Altul..." },
] as const;

const CONTACT_EMAIL = "contact@reznex.ro";

export default function ContactPage() {
  const { user } = useAuth();
  const t = useTranslations();

  const [selectedSubject, setSelectedSubject] = useState<string>(SUBJECTS[0].id);
  const [customSubject, setCustomSubject] = useState<string>("");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [userProfile, setUserProfile] = useState<{ id: string; username?: string; avatar_url?: string; full_name?: string } | null>(null);
  const nameTouched = useRef(false);
  const emailTouched = useRef(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isDelivered, setIsDelivered] = useState(false);
  const [sendAttempt, setSendAttempt] = useState(0);
  const submitLock = useRef(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const displayHandle = (userProfile && userProfile.id === user?.id ? userProfile.username : undefined) || formState.name;

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    let cancelled = false;
    const fallbackName = user.email?.split("@")[0] || "";
    queueMicrotask(() => {
      if (cancelled) return;
      setFormState((current) => ({
        ...current,
        name: nameTouched.current ? current.name : current.name || fallbackName,
        email: emailTouched.current ? current.email : user.email || "",
      }));
    });

    (async () => {
      try {
        const { data } = await supabase
          .from("profiles")
          .select("username, avatar_url, full_name")
          .eq("id", user.id)
          .maybeSingle();
        if (cancelled) return;
        if (data) {
          setUserProfile({ ...data, id: user.id });
          if (!nameTouched.current) {
            setFormState((current) => ({ ...current, name: data.username || data.full_name || fallbackName }));
          }
        } else if (!nameTouched.current && fallbackName) {
          setFormState((current) => ({ ...current, name: fallbackName }));
        }
      } catch {
        if (!cancelled && !nameTouched.current && fallbackName) {
          setFormState((current) => ({ ...current, name: fallbackName }));
        }
      }
    })();

    return () => { cancelled = true; };
  }, [user?.id, user?.email]);

  const subjectLabel = (id: string) => {
    const s = SUBJECTS.find((x) => x.id === id) ?? SUBJECTS[0];
    return t(s.key, s.fb);
  };

  const finishSendAnimation = useCallback(() => {
    setIsSuccess(true);
    setIsDelivered(false);
    setFormState((current) => ({ ...current, message: "" }));
    setCustomSubject("");
    setSelectedSubject(SUBJECTS[0].id);
    submitLock.current = false;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLock.current) return;
    submitLock.current = true;
    setSendAttempt((attempt) => attempt + 1);
    setIsSubmitting(true);
    setErrorMessage(null);

    const finalSubject = selectedSubject === "other" ? customSubject : subjectLabel(selectedSubject);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formState, subject: finalSubject }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrorMessage(response.status === 429
          ? t("contact.rateLimited", "Ai trimis prea multe mesaje într-un timp scurt. Te rugăm să revii mai târziu.")
          : data.error || t("contact.sendError", "Mesajul nu a putut fi trimis. Te rugăm să încerci din nou."));
        submitLock.current = false;
        return;
      }

      setIsDelivered(true);
    } catch {
      setErrorMessage(t("contact.connectionError", "Nu s-a putut stabili conexiunea cu serverul. Te rugăm să încerci din nou."));
      submitLock.current = false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard indisponibil: adresa rămâne selectabilă */
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} relative min-h-screen overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black`}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="relative z-10 mx-auto w-full max-w-[1120px] px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-44">
          {/* Hero */}
          <motion.section variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <motion.p variants={heroItem} className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 first-letter:uppercase dark:text-zinc-400">
              {t("contact.badge", "Suport și colaborare")}
            </motion.p>
            <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance] first-letter:uppercase">
              {t("contact.title", "Hai să discutăm.")}
            </motion.h1>
            <motion.p variants={heroItem} className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 dark:text-zinc-400 [text-wrap:pretty] first-letter:uppercase">
              {t("contact.subtitle", "Ai o sugestie, o propunere sau vrei să raportezi ceva? Lasă-ne un mesaj mai jos și îți vom răspunde în cel mai scurt timp.")}
            </motion.p>
          </motion.section>

          <div className="mt-14 grid grid-cols-1 items-start gap-5 sm:mt-20 lg:grid-cols-12 lg:gap-6">
            {/* Contact direct */}
            <motion.aside variants={cardIn} custom={0} initial="hidden" animate="visible" className="space-y-5 lg:col-span-5">
              <section aria-labelledby="direct-title" className={`${CARD} p-6 sm:p-8`}>
                <h2 id="direct-title" className="text-[13px] font-semibold tracking-[-0.01em] text-zinc-500 first-letter:uppercase dark:text-zinc-400">
                  {t("contact.direct", "Contact direct")}
                </h2>

                <div className="mt-5 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#f5f5f7] text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                    <Mail size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400">{t("contact.emailPrimary", "Email principal")}</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className={`mt-0.5 block truncate rounded-sm text-[17px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-white underline decoration-zinc-300 dark:decoration-zinc-600 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:hover:decoration-white ${FOCUS}`}>
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email"
                    title="Copy email"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-white/10 text-zinc-700 dark:text-zinc-300 dark:border dark:border-white/[0.08] [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-white/20 ${PRESS} ${FOCUS}`}
                  >
                    {copied ? <Check size={16} className="text-emerald-600 dark:text-emerald-300 " aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  </button>
                  <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-zinc-200/80 pt-5 text-[15px] text-zinc-600 dark:text-zinc-400 dark:border-white/10">
                  <Clock size={18} strokeWidth={1.75} className="shrink-0 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  <span>
                    {t("contact.responseTime", "Timp de răspuns")}:{" "}
                    <strong className="font-semibold text-zinc-950 dark:text-white">{t("contact.responseTimeValue", "24 - 48 ore")}</strong>
                  </span>
                </div>
              </section>

              <Link href="/" className={`group inline-flex items-center gap-2 rounded-md px-2 text-[15px] font-medium text-zinc-600 dark:text-zinc-400 transition-colors hover:text-zinc-950 dark:hover:text-white ${FOCUS}`}>
                <ArrowLeft size={16} strokeWidth={2} className={`transition-transform duration-200 ${EASE} group-hover:-translate-x-0.5`} aria-hidden="true" />
                {t("contact.backHome", "Înapoi pe prima pagină")}
              </Link>
            </motion.aside>

            {/* Formular */}
            <motion.div variants={cardIn} custom={1} initial="hidden" animate="visible" className="lg:col-span-7">
              <div className={`${CARD} p-6 sm:p-10`}>
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      role="status"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.5, ease: APPLE_EASE }}
                      className="flex flex-col items-center py-10 text-center sm:py-14"
                    >
                      <motion.span
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#34c759] text-white"
                      >
                        <Check size={32} strokeWidth={3} aria-hidden="true" />
                      </motion.span>
                      <h2 className="mt-6 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] [text-wrap:balance]">
                        {t("contact.successTitle", "Mesaj trimis cu succes!")}
                      </h2>
                      <p className="mx-auto mt-3 max-w-sm text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400 dark:text-zinc-400 [text-wrap:pretty] first-letter:uppercase">
                        {t("contact.successText", "Îți mulțumim pentru mesaj. L-am recepționat și vom reveni cu un răspuns în 24-48 de ore.")}
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsSuccess(false)}
                        className={`mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#f5f5f7] dark:bg-white/10 dark:border dark:border-white/[0.08] px-7 text-[15px] font-medium text-zinc-950 dark:text-white [@media(hover:hover)]:hover:bg-[#ebebef] dark:[@media(hover:hover)]:hover:bg-white/20 ${PRESS} ${FOCUS}`}
                      >
                        {t("contact.sendAnother", "Trimite un alt mesaj")}
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-7"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {errorMessage && (
                        <motion.div
                          role="alert"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-start gap-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-transparent dark:border-rose-900/50 p-4 text-[14px] leading-[1.45] text-rose-800 dark:text-rose-300"
                        >
                          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                          <p>{errorMessage}</p>
                        </motion.div>
                      )}

                      {user ? (
                        <div className="flex items-center justify-between gap-3 rounded-[22px] bg-[#f5f5f7] p-3.5 dark:bg-white/[0.05]">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-[15px] font-semibold text-white ring-2 ring-white dark:bg-zinc-800 dark:ring-[#121215]">
                              {userProfile && userProfile.id === user.id && userProfile.avatar_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={userProfile.avatar_url} alt="" className="h-full w-full object-cover" />
                              ) : (
                                formState.name.charAt(0)
                                  ? formState.name.charAt(0).toUpperCase()
                                  : <UserRound size={19} aria-hidden="true" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-semibold tracking-[-0.01em]">
                                {t("contact.connectedAs", "Conectat ca")} {displayHandle ? `@${displayHandle}` : user.email}
                              </p>
                              <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400">{formState.email || user.email}</p>
                            </div>
                          </div>
                          <span className="hidden shrink-0 items-center gap-1.5 text-[12px] font-medium text-zinc-600 dark:text-zinc-300 sm:inline-flex">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                            {t("contact.autocomplete", "Completat automat")}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3 rounded-[22px] bg-[#f5f5f7] p-3.5 dark:bg-white/[0.05]">
                          <div className="flex min-w-0 items-center gap-3 text-zinc-600 dark:text-zinc-400">
                            <UserRound size={19} className="shrink-0" aria-hidden="true" />
                            <p className="text-[13px] leading-[1.4]">{t("contact.guestIntro", "Nu ești conectat? Completează numele și emailul mai jos.")}</p>
                          </div>
                          <Link href="/login" className={`shrink-0 rounded-md px-1 py-2 text-[14px] font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-950 dark:text-white dark:decoration-zinc-600 dark:hover:decoration-white ${FOCUS}`}>
                            {t("auth.signIn", "Intră în cont")}
                          </Link>
                        </div>
                      )}

                      <fieldset disabled={isSubmitting || isDelivered} className="min-w-0 space-y-7 border-0 p-0">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="name" className={LABEL}>{t("contact.name", "Nume / Prenume")}</label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              required
                              autoComplete="name"
                              value={formState.name}
                              onChange={(e) => { nameTouched.current = true; setFormState((current) => ({ ...current, name: e.target.value })); }}
                              placeholder={t("contact.placeholderName", "Ex: Andrei Popa")}
                              className={`${FIELD} h-12`}
                            />
                          </div>

                          <div>
                            <label htmlFor="email" className={LABEL}>{t("contact.email", "Adresă de email")}</label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              autoComplete="email"
                              inputMode="email"
                              value={formState.email}
                              onChange={(e) => { emailTouched.current = true; setFormState((current) => ({ ...current, email: e.target.value })); }}
                              placeholder={t("contact.placeholderEmail", "nume@exemplu.com")}
                              className={`${FIELD} h-12`}
                            />
                          </div>
                        </div>

                        {/* Subiect */}
                        <div role="radiogroup" aria-labelledby="subject-label">
                          <span id="subject-label" className={LABEL}>{t("contact.formTitle", "Alege subiectul mesajului")}</span>

                          <div className="flex flex-wrap gap-2">
                            {SUBJECTS.map((s) => {
                              const isSelected = selectedSubject === s.id;
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={isSelected}
                                  onClick={() => setSelectedSubject(s.id)}
                                  className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium ${PRESS} ${FOCUS} ${isSelected ? "bg-zinc-950 text-white" : "bg-[#f5f5f7] text-zinc-700 [@media(hover:hover)]:hover:bg-[#ebebef] dark:bg-zinc-900 dark:text-zinc-200  dark:[@media(hover:hover)]:hover:bg-zinc-800 "}`}
                                >
                                  {isSelected && <Check size={14} strokeWidth={2.5} aria-hidden="true" />}
                                  {t(s.key, s.fb)}
                                </button>
                              );
                            })}
                          </div>

                          <AnimatePresence initial={false}>
                            {selectedSubject === "other" && (
                              <motion.div
                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                transition={{ duration: 0.35, ease: APPLE_EASE }}
                                className="overflow-hidden"
                              >
                                <input
                                  type="text"
                                  required
                                  aria-label={t("contact.placeholderCustom", "Scrie cu ce te putem ajuta...")}
                                  value={customSubject}
                                  onChange={(e) => setCustomSubject(e.target.value)}
                                  placeholder={t("contact.placeholderCustom", "Scrie cu ce te putem ajuta...")}
                                  className={`${FIELD} h-12`}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Mesaj */}
                        <div>
                          <label htmlFor="message" className={LABEL}>{t("contact.message", "Mesajul tău")}</label>
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={6}
                            value={formState.message}
                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            placeholder={t("contact.placeholderMessage", "Scrie detaliile mesajului tău aici...")}
                            className={`${FIELD} resize-none py-3.5 leading-[1.5]`}
                          />
                        </div>
                      </fieldset>

                      {/* key: remontează butonul la fiecare încercare, ca animația să pornească de la zero */}
                      <ContactSendButton key={sendAttempt} sending={isSubmitting} delivered={isDelivered} onComplete={finishSendAnimation} />
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
