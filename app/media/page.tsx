"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ArrowRight, Mail, Phone } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
import { MEDIA_APPEARANCES } from "@/lib/media-appearances";
import zenithLogo from "@/public/logo-zenith.png";
import instapressLogo from "@/public/logo-instapress.png";

// ─── Constante de stil ─────────────────────────────────────────────────────

const LIME = "#c8f044";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950";
const FOCUS_DARK =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8f044]";
// Feedback instant la apăsare, fără întârzieri pe calea de input
const PRESS =
  "transition-[color,background-color,border-color,box-shadow,transform] duration-200 active:scale-[0.97] active:duration-75 motion-reduce:transform-none motion-reduce:transition-none";

// ─── Reveal: spring critic amortizat, fade simplu la reduced-motion ────────

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: 0.35, ease: "easeOut", delay }
      }
    >
      {children}
    </motion.div>
  );
}

// ─── Pagina ────────────────────────────────────────────────────────────────

export default function MediaPage() {
  const t = useTranslations();
  const newTab = t("media.newTab", "Se deschide într-o filă nouă");

  return (
    <div
      className="min-h-screen bg-[#fafafa] text-zinc-950 antialiased selection:bg-[#c8f044] selection:text-black dark:bg-[#09090b] dark:text-zinc-100 "
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif",
        fontOpticalSizing: "auto",
      }}
    >
      <Navbar />

      <main className="mx-auto max-w-[1200px] px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
        {/* ── Header compact: lasă Zenith să domine prima vedere ──────────── */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-600 dark:text-zinc-400 ">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: LIME }}
            />
            {t("media.eyebrow", "Media & Presă")}
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
            {t("media.title", "Reznex, dincolo de platformă.")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-zinc-600 [text-wrap:pretty] dark:text-zinc-400 ">
            {t(
              "media.intro",
              "Partenerii care ne susțin. Publicațiile care ne spun povestea. Descoperă cum ajung ideile Reznex mai departe."
            )}
          </p>
          <a
            href="#aparitii"
            className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950  dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 ${PRESS} ${FOCUS}`}
          >
            {t("media.browse", "Explorează aparițiile")}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </header>

        {/* ── Parteneri ──────────────────────────────────────────────────── */}
        <section aria-labelledby="media-partners" className="mt-12 sm:mt-16">
          <h2 id="media-partners" className="sr-only">
            {t("media.partners", "Parteneri media")}
          </h2>

          {/* ZENITH — elementul dominant al paginii */}
          <Reveal>
            <article
              aria-labelledby="zenith-media-title"
              className="relative isolate overflow-hidden rounded-[2rem] bg-[#09090b] text-white shadow-[0_40px_100px_-40px_rgba(0,0,0,0.65)] ring-1 ring-white/10 sm:rounded-[3rem]"
            >
              {/* Un singur strat de lumină lime, static */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_85%_0%,rgba(200,240,68,0.16),transparent_70%)]"
              />

              <div className="px-7 pb-10 pt-8 sm:px-14 sm:pb-16 sm:pt-12 lg:px-20 lg:pb-20 lg:pt-16">
                <div className="flex flex-wrap items-start justify-between gap-8">
                  <div>
                    <p className="inline-flex items-center gap-2 text-[13px] font-medium text-white/70">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: LIME }}
                      />
                      {t("media.zenith.badge", "Partener media principal")}
                    </p>
                    <h3
                      id="zenith-media-title"
                      className="mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-none tracking-[-0.035em]"
                    >
                      Zenith Advertising
                    </h3>
                  </div>

                  {/* Logo mare, pe un strat solid ca să rămână lizibil */}
                  <div className="w-36 shrink-0 rounded-3xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(200,240,68,0.35)] sm:w-48 sm:p-5 lg:w-60 lg:p-6 dark:bg-zinc-900 ">
                    <Image
                      src={zenithLogo}
                      alt="Zenith Advertising"
                      priority
                      sizes="(min-width: 1024px) 192px, (min-width: 640px) 152px, 112px"
                      className="h-auto w-full"
                    />
                  </div>
                </div>

                <p className="mt-14 max-w-5xl text-[clamp(2.5rem,7.5vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.055em] [text-wrap:balance] sm:mt-20 lg:mt-24">
                  {t("media.zenith.statement", "O comunitate online.")}
                  <span className="mt-1 block" style={{ color: LIME }}>
                    {t("media.zenith.statementAccent", "O prezență în oraș.")}
                  </span>
                </p>

                <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-[1.4fr_1fr] md:gap-16">
                  <p className="max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl">
                    {t(
                      "media.zenith.story",
                      "Prin spoturile Reznex difuzate pe un ecran LED de mari dimensiuni, Zenith Advertising duce povestea comunității din mediul digital în viața orașului."
                    )}
                  </p>
                  <div className="border-l border-white/15 pl-6">
                    <p className="text-[15px] font-semibold text-white">
                      {t(
                        "media.zenith.impactTitle",
                        "Mai multă vizibilitate. Mai multe posibilități."
                      )}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                      {t(
                        "media.zenith.impact",
                        "Un sprijin esențial pentru ca proiectele, resursele și oamenii Reznex să fie descoperiți de un public nou."
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 border-t border-white/10 px-7 py-7 sm:px-14 lg:flex-row lg:items-center lg:justify-between lg:px-20">
                <a
                  href="https://zenithadvertising.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full px-7 text-[15px] font-semibold text-zinc-950 hover:brightness-95 dark:text-zinc-950 ${PRESS} ${FOCUS_DARK}`}
                  style={{ backgroundColor: LIME }}
                >
                  {t("partners.zenith.visit", "Descoperă Zenith")}
                  <ArrowUpRight size={17} aria-hidden="true" />
                  <span className="sr-only">{newTab}</span>
                </a>

                <div className="flex min-w-0 flex-col gap-x-8 sm:flex-row sm:flex-wrap lg:justify-end">
                  <a
                    href="mailto:zenithadvertising26@gmail.com"
                    className={`inline-flex min-h-11 min-w-0 items-center gap-2 rounded-md text-sm text-white/65 hover:text-white ${FOCUS_DARK}`}
                  >
                    <Mail size={16} className="shrink-0" aria-hidden="true" />
                    <span className="break-all">zenithadvertising26@gmail.com</span>
                  </a>
                  <a
                    href="tel:+40727017116"
                    className={`inline-flex min-h-11 items-center gap-2 rounded-md text-sm tabular-nums text-white/65 hover:text-white ${FOCUS_DARK}`}
                  >
                    <Phone size={16} aria-hidden="true" />
                    0727 017 116
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* INSTAPRESS — secundar, liniștit */}
          <Reveal delay={0.05}>
            <article
              aria-labelledby="instapress-media-title"
              className="mt-4 grid items-center gap-6 rounded-[1.75rem] bg-white p-6 ring-1 ring-black/[0.06] sm:p-8 md:grid-cols-[140px_1fr_auto] dark:bg-[#18181b] dark:ring-white/10"
            >
              <div className="relative h-14 w-36 overflow-hidden rounded-xl bg-white">
                <Image
                  src={instapressLogo}
                  alt="InstaPress"
                  sizes="144px"
                  className="absolute top-1/2 h-auto w-full -translate-y-1/2"
                />
              </div>
              <div>
                <h3
                  id="instapress-media-title"
                  className="text-lg font-semibold tracking-[-0.02em]"
                >
                  InstaPress
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(
                    "media.instapress",
                    "Partenerul nostru pentru publicarea de advertoriale și articole pe site-uri mass-media. Un sprijin pentru a aduce proiectele Reznex în fața unui public mai larg."
                  )}
                </p>
              </div>
              <div>
                <a
                  href="https://instapress.ro/?affid=1XNHL"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-100 px-5 text-sm font-medium hover:bg-zinc-200  dark:bg-zinc-800 dark:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}
                >
                  {t("media.discover", "Descoperă")}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">InstaPress. {newTab}</span>
                </a>
                <p className="mt-2 text-xs text-zinc-600 md:text-center dark:text-zinc-400">
                  {t("media.affiliate", "Link de afiliere")}
                </p>
              </div>
            </article>
          </Reveal>
        </section>

        {/* ── Apariții în presă ──────────────────────────────────────────── */}
        <section
          id="aparitii"
          aria-labelledby="press-title"
          className="scroll-mt-28 pt-24 sm:pt-32"
        >
          <Reveal>
            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-600 dark:text-zinc-400 ">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: LIME }}
              />
              {t("media.press.eyebrow", "Reznex în publicații")}
            </p>
            <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2
                id="press-title"
                className="max-w-lg text-[clamp(1.875rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.04em] [text-wrap:balance]"
              >
                {t("media.press.title", "Povestea noastră, văzută de alții.")}
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 ">
                {t(
                  "media.press.intro",
                  "Articole și prezentări despre Reznex. Citește fiecare material direct pe site-ul publicației."
                )}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-2 lg:gap-6">
            {MEDIA_APPEARANCES.map((entry, i) => (
              <Reveal key={entry.id} className="h-full min-w-0" delay={(i % 2) * 0.06}>
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full min-h-60 flex-col justify-between rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.025)] hover:border-zinc-300 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-8 dark:border-white/[0.12] dark:bg-[#18181b] dark:hover:border-white/20 dark:hover:bg-[#202024] ${PRESS} ${FOCUS}`}
                >
                  <div>
                    <p className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400 ">
                      {entry.name}
                    </p>
                    <h3 className="mt-4 max-w-md text-[1.375rem] font-semibold leading-snug tracking-[-0.025em]">
                      {t(`media.article.${entry.id}`, entry.title)}
                    </h3>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400 ">
                    <span>{entry.domain}</span>
                    <span className="inline-flex items-center gap-2 font-medium text-zinc-950 dark:text-zinc-100 ">
                      {t("media.read", "Citește articolul")}
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-950 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                        style={{ backgroundColor: LIME }}
                      >
                        <ArrowUpRight size={14} />
                      </span>
                    </span>
                  </div>
                  <span className="sr-only">{newTab}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="media-contact-title"
          className="mx-auto max-w-2xl pt-24 text-center sm:pt-32"
        >
          <Reveal>
            <p className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400 ">
              {t("media.contact.eyebrow", "Presă & Colaborări")}
            </p>
            <h2
              id="media-contact-title"
              className="mt-3 text-[clamp(1.875rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.04em] [text-wrap:balance]"
            >
              {t("media.contact.title", "Următoarea poveste începe cu o conversație.")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 ">
              {t(
                "media.contact.description",
                "Scrii despre tehnologie sau vrei să susții comunitatea Reznex? Hai să vorbim despre un articol, un interviu sau o colaborare."
              )}
            </p>
            <Link
              href="/contact"
              className={`mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 text-[15px] font-semibold text-zinc-950 hover:brightness-95  dark:text-zinc-950 ${PRESS} ${FOCUS}`}
              style={{ backgroundColor: LIME }}
            >
              {t("media.contact.action", "Hai să vorbim")}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
