"use client";

import React, { useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";

const SPRING = { type: "spring", bounce: 0, duration: 0.55 } as const;
const PRESS = { type: "spring", bounce: 0, duration: 0.25 } as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: SPRING },
};

const riseReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

// ─── Componente mici ───────────────────────────────────────────────────────

function Field({
  id,
  label,
  type,
  value,
  placeholder,
  disabled,
  autoComplete,
  onChange,
}: {
  id: string;
  label: string;
  type: "text" | "email";
  value: string;
  placeholder: string;
  disabled: boolean;
  autoComplete: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[13px] font-medium text-zinc-500 dark:text-zinc-400"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        required
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#18181b] px-4 text-[15px] text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition-[border-color,box-shadow] duration-200 hover:border-zinc-300 dark:hover:border-white/20 focus:border-zinc-950 dark:focus:border-white/20 focus:ring-4 focus:ring-zinc-950/5 disabled:opacity-60"
      />
    </div>
  );
}

const primaryBtn =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c8f044] px-6 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 transition-[background-color,opacity] duration-200 hover:bg-[#bfe83a] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8f044]/40";

// ─── Pagina Client Invite ──────────────────────────────────────────────────

export default function InviteClientPage({
  senderName,
  isLoggedIn,
}: {
  senderName?: string | null;
  isLoggedIn: boolean;
}) {
  const t = useTranslations();
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();

  const [friendName, setFriendName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, friendName, locale }),
      });

      if (!res.ok) {
        throw new Error(t("invite.sendError", "Invitația nu a putut fi trimisă. Încearcă din nou mai târziu."));
      }

      setStatus({
        type: "success",
        msg: t(
          "invite.sendSuccess",
          "Invitația a fost trimisă cu succes către {name}!"
        ).replace("{name}", friendName || "prietenul"),
      });
      setEmail("");
      setFriendName("");
    } catch {
      setStatus({
        type: "error",
        msg: t("invite.sendError", "Invitația nu a putut fi trimisă. Încearcă din nou mai târziu."),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#fafafa] text-zinc-950 antialiased selection:bg-[#c8f044] selection:text-black [font-family:system-ui,-apple-system,'SF_Pro_Text','Segoe_UI',sans-serif] dark:bg-zinc-900 dark:text-zinc-100 ">
      {/* Un singur strat de lumină, static: adâncime fără distragere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(200,240,68,0.14),transparent)]"
      />

      <Navbar />

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 pb-24 pt-36 sm:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={reduceMotion ? riseReduced : rise}
          className="w-full max-w-[460px]"
        >
          <div className="rounded-[28px] border border-zinc-200/70 dark:border-white/[0.08] bg-white/80 dark:bg-[#121215]/80 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-12px_rgba(0,0,0,0.08)] backdrop-blur-xl [@media(prefers-reduced-transparency:reduce)]:bg-white [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none sm:p-10">
            {!isLoggedIn ? (
              /* ── Neautentificat ─────────────────────────────────────── */
              <div className="text-center">
                <p className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c8f044]" />
                  {t("invite.membersOnly", "Doar pentru Membri")}
                </p>

                <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[36px]">
                  {t("invite.needAccount", "Ai nevoie de un cont Reznex")}
                </h1>

                <p className="mx-auto mt-4 max-w-[34ch] text-[15px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {t(
                    "invite.needAccountText",
                    "Pentru a trimite o invitație unui prieten și a o asocia cu numele tău de membru, trebuie mai întâi să fii autentificat în platformă."
                  )}
                </p>

                <div className="mt-9 space-y-3">
                  <motion.div whileTap={{ scale: 0.97 }} transition={PRESS}>
                    <Link href="/login?next=/invite" className={primaryBtn}>
                      {t("invite.login", "Autentifică-te")}
                    </Link>
                  </motion.div>

                  <Link
                    href="/register"
                    className="group inline-flex h-11 items-center justify-center gap-1.5 text-[15px] font-medium text-zinc-500 transition-colors duration-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 dark:focus-visible:text-zinc-100"
                  >
                    {t("invite.register", "Creează un cont nou")}
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            ) : (
              /* ── Autentificat: formular ─────────────────────────────── */
              <>
                <div className="mb-9 text-center">
                  <p className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c8f044]" />
                    {t("nav.community", "Comunitatea Reznex")}
                  </p>

                  <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[40px]">
                    {t("invite.inviteFriend", "Invită un prieten")}
                  </h1>

                  <p className="mx-auto mt-4 max-w-[36ch] text-[15px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {t(
                      "invite.senderText",
                      "Invitația va fi trimisă personalizat din partea ta: {senderName}"
                    ).replace("{senderName}", String(senderName || ""))}
                  </p>
                </div>

                <form onSubmit={handleInvite} className="space-y-5" noValidate={false}>
                  <Field
                    id="friend-name"
                    label={t("invite.friendName", "Numele prietenului")}
                    type="text"
                    value={friendName}
                    placeholder={t("invite.friendPlaceholder", "Ex: Andrei Popescu")}
                    disabled={loading}
                    autoComplete="off"
                    onChange={setFriendName}
                  />

                  <Field
                    id="friend-email"
                    label={t("invite.emailAddress", "Adresa de e-mail")}
                    type="email"
                    value={email}
                    placeholder={t("invite.emailPlaceholder", "andrei@exemplu.ro")}
                    disabled={loading}
                    autoComplete="off"
                    onChange={setEmail}
                  />

                  {/* Feedback de stare: apare lin, anunțat de cititoare de ecran */}
                  <div aria-live="polite">
                    {status && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={reduceMotion ? { duration: 0.15 } : SPRING}
                        className={`flex items-start gap-2.5 text-[14px] leading-snug ${
                          status.type === "success"
                            ? "text-emerald-700 dark:text-emerald-300 "
                            : "text-rose-600 dark:text-rose-300 "
                        }`}
                      >
                        {status.type === "success" ? (
                          <CheckCircle2 className="mt-px h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                        ) : (
                          <AlertCircle className="mt-px h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                        )}
                        <span>{status.msg}</span>
                      </motion.div>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileTap={loading ? undefined : { scale: 0.97 }}
                    transition={PRESS}
                    className={`${primaryBtn} !mt-7 cursor-pointer`}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{t("invite.sending", "Se trimite invitația...")}</span>
                      </>
                    ) : (
                      <span>{t("invite.sendNow", "Trimite Invitația Acum")}</span>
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
