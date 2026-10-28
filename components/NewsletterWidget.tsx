"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, CheckCircle2, Mail, Send, ShieldCheck, UserCheck } from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";

export default function NewsletterWidget({ className = "" }: { className?: string }) {
  const { user } = useAuth();
  const authenticatedEmail = user?.email;
  const { locale } = useLocale();
  const t = useTranslations();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const effectiveEmail = emailTouched ? email : email || authenticatedEmail || "";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const isAlreadySubscribed = !!subscribedEmail && subscribedEmail.toLowerCase() === effectiveEmail.toLowerCase();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authenticatedEmail) {
      return;
    }
    fetch("/api/newsletter/subscribe")
      .then((res) => res.json())
      .then((data) => {
        setSubscribedEmail(data.isSubscribed ? authenticatedEmail : null);
      })
      .catch(() => {});
  }, [authenticatedEmail]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!effectiveEmail.trim() || !effectiveEmail.includes("@")) {
      setErrorMsg(t("newsletter.invalid", "Introdu o adresă de e-mail validă."));
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    triggerHaptic("send");

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: effectiveEmail.trim(), locale }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        triggerHaptic("success");
        if (data.isAlreadySubscribed || data.message?.includes("deja abonat")) {
          setSubscribedEmail(effectiveEmail.trim());
        } else {
          setIsSuccess(true);
        }
      } else {
        setErrorMsg(locale === "en" && data.error
          ? "We couldn't subscribe you. Please try again."
          : data.error || t("newsletter.error", "A apărut o eroare la abonare."));
      }
    } catch {
      setErrorMsg(t("newsletter.network", "Eroare de rețea. Te rugăm să încerci din nou."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const stateMotion = {
    initial: reduceMotion ? false : { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className={`mx-auto w-full max-w-3xl rounded-[28px] border border-zinc-200/60 bg-white/85 p-5 shadow-[0_8px_32px_-12px_rgba(24,24,27,0.08)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#121215]/90 dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-[#121215] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none sm:rounded-[32px] sm:p-8 ${className}`}
    >
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-zinc-500 dark:text-zinc-400">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f7] text-zinc-800 dark:bg-white/[0.08] dark:text-zinc-200">
            <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span>{tr("NEWSLETTER REZNEX", "REZNEX NEWSLETTER")}</span>
        </div>

        <div className="mt-4">
          <h2 id="newsletter-title" className="text-[22px] font-semibold leading-[1.12] tracking-[-0.035em] text-zinc-950 dark:text-white sm:text-[26px]">
            {t("newsletter.title", "Noutăți din tehnologie și RF, direct în inbox.")}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
            {t("newsletter.description", "Proiecte, ghiduri și noutăți tehnice. Fără spam, doar conținut util.")}
          </p>
        </div>

        {isAlreadySubscribed ? (
          <motion.div
            role="status"
            {...stateMotion}
            className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/20 dark:bg-amber-950/20 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" strokeWidth={1.8} aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.015em] text-zinc-950 dark:text-white">
                  {t("newsletter.already", "Ești deja abonat la newsletterul Reznex.")}
                </h3>
                <p className="mt-1 break-words text-sm leading-[1.5] text-zinc-700 dark:text-zinc-300">
                  {tr("Adresa", "The address")} <strong className="font-semibold text-zinc-950 dark:text-white">{email || user?.email}</strong> {tr("este activă și va primi edițiile viitoare.", "is active and will receive future editions.")}
                </p>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail(null)}
                  className="mt-3 rounded-sm text-sm font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  {t("newsletter.subscribeAnother", "Vrei să abonezi o altă adresă de e-mail?")}
                </button>
              </div>
            </div>
          </motion.div>
        ) : isSuccess ? (
          <motion.div
            role="status"
            {...stateMotion}
            className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-500/20 dark:bg-emerald-950/20 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.015em] text-zinc-950 dark:text-white">
                  {t("newsletter.confirm", "Verifică-ți inboxul")}
                </h3>
                <p className="mt-1 text-sm leading-[1.5] text-zinc-700 dark:text-zinc-300">
                  {t("newsletter.confirmDescription", "Am trimis un link de confirmare la")} <strong className="break-all font-semibold text-zinc-950 dark:text-white">{email}</strong>. {tr("Accesează-l pentru a confirma abonarea.", "Open it to confirm your subscription.")}
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            {user?.email && (
              <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#f5f5f7] px-3 py-2 text-xs leading-snug text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-300">
                <UserCheck className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                <span className="min-w-0">{tr("Completat din contul tău:", "From your account:")} <strong className="break-all font-semibold text-zinc-900 dark:text-white">{user.email}</strong></span>
              </div>
            )}

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-zinc-400" strokeWidth={1.8} aria-hidden="true" />
                <input
                  type="email"
                  required
                  value={effectiveEmail}
                  onChange={(event) => { setEmailTouched(true); setEmail(event.target.value); }}
                  placeholder={tr("nume@domeniu.ro", "name@example.com")}
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? "newsletter-error" : undefined}
                  className="h-12 w-full rounded-full border border-zinc-200 bg-[#fbfbfd] pl-11 pr-4 text-[15px] text-zinc-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-950/10 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:placeholder:text-zinc-500 dark:focus:ring-white/20"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 transition-[transform,background-color] duration-200 ease-out hover:bg-[#eab308] active:scale-[0.97] active:duration-75 disabled:cursor-wait disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none"
              >
                <span>{isSubmitting ? tr("Se trimite…", "Sending…") : t("newsletter.submit", "Abonează-te")}</span>
                <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            {errorMsg && (
              <p id="newsletter-error" role="alert" className="flex items-center gap-2 text-sm font-medium text-rose-700 dark:text-rose-300 ">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs leading-[1.4] text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-300 " strokeWidth={1.8} aria-hidden="true" />
                {tr("Fără spam", "No spam")}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-300 sm:block" aria-hidden="true" />
              <span>{tr("Te poți dezabona oricând, cu un singur clic.", "Unsubscribe anytime with one click.")}</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
