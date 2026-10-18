"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import quixilirLogo from "@/public/quixilir.png";
import instapressLogo from "@/public/logo-instapress.png";
import zenithLogo from "@/public/logo-zenith.png";
import { Phone, Mail, Globe, ArrowUpRight, ArrowRight, ShoppingBag, Check } from "lucide-react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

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
  website: "https://quixilir.pages.dev/",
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
  },
];

/* Tokens: pagină #fbfbfd, suprafețe #f5f5f7, cobalt pentru Zenith. */
const APPLE_EASE: [number, number, number, number] = [0.28, 0.11, 0.32, 1];
const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";
const PRESS = `transition-[transform,background-color,box-shadow,color] duration-200 ${EASE} active:scale-[0.97] active:duration-75`;

const heroContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const heroItem: Variants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };
const reveal: Variants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: APPLE_EASE } } };

/* ─── Iconițe de rețele (currentColor, un singur stil) ───────────────────── */

type IconProps = { className?: string };

const GithubIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const YouTubeIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const TikTokIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.15 2.27 1.95 3.71 2.26v3.85c-1.78-.05-3.5-.67-4.9-1.8-.1-.08-.18-.17-.28-.27v7.24c0 3.81-2.48 7.37-6.2 8.16-3.83.95-7.98-1.2-9.15-4.97-1.32-3.97.94-8.5 5.16-9.35.53-.12 1.07-.16 1.61-.16v3.91c-1.59.04-3.15.93-3.79 2.4-.76 1.63-.12 3.73 1.45 4.6 1.52.92 3.65.26 4.39-1.38.16-.34.22-.72.22-1.1V0h3.99z" />
  </svg>
);

const InstagramIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

/* ─── Componente mici ────────────────────────────────────────────────────── */

/* Logo cu rezervă în stare React (în loc de insertAdjacentHTML). Logo-urile partenerilor stau pe fundal închis. */
function LogoTile({ src, name, className }: { src: string; name: string; className: string }) {
  const [broken, setBroken] = useState(false);
  const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[20px] bg-zinc-950 p-3 ring-1 ring-black/10 ${className}`}>
      {broken ? (
        <span className="text-[15px] font-semibold text-zinc-400" aria-hidden="true">{initials}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Logo ${name}`} loading="lazy" onError={() => setBroken(true)} className="max-h-full max-w-full rounded-lg object-contain" />
      )}
    </div>
  );
}

type LinkItem = { key: string; label: string; href: string; Icon: React.ComponentType<IconProps>; external: boolean };

function PartnerLink({ item, newTab }: { item: LinkItem; newTab: string }) {
  const { Icon, label, href, external } = item;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex h-10 items-center gap-2 rounded-full bg-white dark:bg-[#121215] px-4 text-[14px] font-medium text-zinc-950 dark:text-white ring-1 ring-zinc-950/[0.08] [@media(hover:hover)]:hover:bg-zinc-50  dark:[@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}
    >
      <Icon className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
      {label}
      {external && <ArrowUpRight size={14} strokeWidth={2} className="text-zinc-400" aria-hidden="true" />}
      {external && <span className="sr-only">{newTab}</span>}
    </a>
  );
}

function PartnerLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">
      <Check size={14} strokeWidth={2.5} aria-hidden="true" />
      {children}
    </p>
  );
}

/* ─── Pagina ─────────────────────────────────────────────────────────────── */

export default function PartnersPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, enText: string) => (en ? enText : ro);
  const newTab = tr(" (se deschide într-o filă nouă)", " (opens in a new tab)");

  const linksFor = (p: Partner): LinkItem[] => {
    const items: (LinkItem | null)[] = [
      p.website ? { key: "web", label: p.id === "qx-robotics" ? t("partners.website", "Site web") : "Website", href: p.website, Icon: Globe, external: true } : null,
      p.vinted ? { key: "vinted", label: t("partners.vintedShop", "Vinted Shop"), href: p.vinted, Icon: ShoppingBag, external: true } : null,
      p.github ? { key: "github", label: t("partners.github", "GitHub"), href: p.github, Icon: GithubIcon, external: true } : null,
      p.youtube ? { key: "youtube", label: t("partners.youtube", "YouTube"), href: p.youtube, Icon: YouTubeIcon, external: true } : null,
      p.tiktok ? { key: "tiktok", label: t("partners.tiktok", "TikTok"), href: p.tiktok, Icon: TikTokIcon, external: true } : null,
      p.instagram ? { key: "instagram", label: "Instagram", href: p.instagram, Icon: InstagramIcon, external: true } : null,
      p.phone ? { key: "phone", label: tr("Sună", "Call"), href: `tel:${p.phone}`, Icon: Phone, external: false } : null,
    ];
    return items.filter((i): i is LinkItem => i !== null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} relative min-h-screen overflow-x-clip bg-[#fbfbfd] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black dark:bg-zinc-900 `}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, var(--font-sans), 'Segoe UI', system-ui, sans-serif" }}
      >
        <Navbar />

        <main className="relative z-10 mx-auto w-full max-w-[1120px] px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-44">
          {/* Hero */}
          <motion.section variants={heroContainer} initial="hidden" animate="visible" className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.p variants={heroItem} className="text-[15px] font-semibold tracking-[-0.01em] text-zinc-500 first-letter:uppercase dark:text-zinc-400">
              {t("partners.badge", "Colaborări Reznex")}
            </motion.p>
            <motion.h1 variants={heroItem} className="mt-3 [font-size:clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] [text-wrap:balance] first-letter:uppercase">
              {t("partners.title", "Parteneri oficiali.")}
            </motion.h1>
            <motion.p variants={heroItem} className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty] first-letter:uppercase">
              {t("partners.subtitle", "Lucrăm îndeaproape cu experți și business-uri de încredere pentru a aduce soluții de calitate comunității noastre.")}
            </motion.p>
          </motion.section>

          <div className="mx-auto mt-14 max-w-[960px] space-y-5 sm:mt-20">
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              aria-labelledby="zenith-title"
              className="relative overflow-hidden rounded-[32px] bg-[#eef3fc] dark:bg-[#101a2b] dark:ring-blue-400/15 shadow-[0_24px_70px_-40px_rgba(22,62,145,0.35)] ring-1 ring-[#163e91]/10 sm:rounded-[40px]"
            >
              <div aria-hidden="true" className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#285bd4]/40 to-transparent" />
              <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_260px] lg:gap-12 lg:p-12">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[-0.01em] text-[#1948a5] dark:text-blue-300">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2459cc]" />
                    {t("partners.zenith.badge", "Partener principal")}
                  </p>
                  <h2 id="zenith-title" className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-[#10234b] dark:text-zinc-100">
                    Zenith<span className="block">Advertising</span>
                  </h2>
                  <p className="mt-5 text-[clamp(1.125rem,2vw,1.375rem)] font-medium leading-snug tracking-[-0.025em] text-[#1948a5] dark:text-blue-200 [text-wrap:balance]">
                    {t("partners.zenith.headline", "Ideile noastre. Pe marele ecran.")}
                  </p>
                  <p className="mt-3 max-w-lg text-[16px] leading-[1.65] text-[#4b5c77] dark:text-zinc-300 [text-wrap:pretty]">
                    {t("partners.zenith.description", "Zenith Advertising aduce Reznex în oraș prin spoturi difuzate pe un ecran LED de mari dimensiuni. Un sprijin esențial care oferă vizibilitate proiectului nostru și îl aduce mai aproape de oameni.")}
                  </p>
                  <a
                    href="https://zenithadvertising.ro/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("partners.zenith.visitLabel", "Vizitează Zenith Advertising (se deschide într-o filă nouă)")}
                    className={`mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1948a5] px-6 py-3 text-[14px] font-medium text-white shadow-sm hover:bg-[#123984] ${PRESS} ${FOCUS}`}
                  >
                    {t("partners.zenith.visit", "Descoperă Zenith")}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="mx-auto w-full max-w-[260px] rounded-[28px] bg-white p-7 shadow-[0_16px_40px_-24px_rgba(16,35,75,0.3)] ring-1 ring-[#163e91]/[0.06]">
                  <Image src={zenithLogo} alt="Zenith Advertising" sizes="204px" className="h-auto w-full" />
                </div>
              </div>
              <div className="flex flex-col gap-3 border-t border-[#163e91]/10 bg-white dark:bg-[#121215] px-6 py-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                <p className="text-[12px] font-medium text-[#4b5c77] dark:text-zinc-400">{t("partners.zenith.contact", "În legătură directă cu Zenith")}</p>
                <div className="flex min-w-0 flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap">
                  <a href="mailto:zenithadvertising26@gmail.com" className={`inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg text-[13px] font-medium text-[#1948a5] dark:text-blue-300 hover:underline ${FOCUS}`}>
                    <Mail size={16} className="shrink-0" aria-hidden="true" />
                    <span className="break-all">zenithadvertising26@gmail.com</span>
                  </a>
                  <a href="tel:+40727017116" className={`inline-flex min-h-11 items-center gap-2 rounded-lg text-[13px] font-medium tabular-nums text-[#1948a5] dark:text-blue-300 hover:underline ${FOCUS}`}>
                    <Phone size={16} className="shrink-0" aria-hidden="true" />
                    0727 017 116
                  </a>
                </div>
              </div>
            </motion.article>

            {/* InstaPress */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              aria-labelledby="instapress-title"
              className="rounded-[32px] bg-white dark:bg-[#121215] p-6 shadow-[0_30px_80px_-50px_rgba(24,24,27,0.25)] ring-1 ring-black/[0.06] dark:ring-white/10 sm:rounded-[40px] sm:p-9"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
                <div className="relative h-24 w-full max-w-60 shrink-0 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.08] sm:w-56">
                  <Image src={instapressLogo} alt="InstaPress" sizes="(min-width: 640px) 224px, 240px" className="absolute top-1/2 h-auto w-full -translate-y-1/2" />
                </div>

                <div className="min-w-0 flex-1">
                  <PartnerLabel>{t("partners.instapress.badge", "Partener media")}</PartnerLabel>
                  <h2 id="instapress-title" className="mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em]">InstaPress</h2>
                  <p className="mt-3 text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
                    {t("partners.instapress.description", "InstaPress este o platformă românească de publicare a advertorialelor și articolelor de presă. Sprijină Reznex prin accesul la un mediu în care publicăm articole pe diverse site-uri mass-media, aducând proiectele și comunitatea noastră mai aproape de public.")}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href="https://instapress.ro/?affid=1XNHL"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      aria-label={t("partners.instapress.visitLabel", "Vizitează InstaPress (se deschide într-o filă nouă)")}
                      className={`group inline-flex h-11 items-center gap-2 rounded-full bg-[#facc15] px-6 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] ${PRESS} ${FOCUS}`}
                    >
                      {t("partners.instapress.visit", "Descoperă InstaPress")}
                      <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                    </a>
                    {/* Transparență: linkul conține un cod de afiliere */}
                    <span className="text-[12px] text-zinc-500 dark:text-zinc-400">{tr("Link de afiliere", "Affiliate link")}</span>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* QX Robotics */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              aria-labelledby="qx-title"
              className="rounded-[32px] bg-[#f5f5f7] dark:bg-[#18181b] p-6 sm:rounded-[40px] sm:p-10"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-9">
                <LogoTile src={FEATURED_PARTNER.logoPath} name={FEATURED_PARTNER.name} className="h-28 w-28 md:h-32 md:w-32" />

                <div className="min-w-0 flex-1">
                  {FEATURED_PARTNER.badge && <PartnerLabel>{en ? FEATURED_PARTNER.badgeEn : FEATURED_PARTNER.badge}</PartnerLabel>}
                  <h2 id="qx-title" className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{FEATURED_PARTNER.name}</h2>
                  <p className="mt-4 max-w-2xl text-[17px] leading-[1.55] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
                    {en ? FEATURED_PARTNER.descriptionEn : FEATURED_PARTNER.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {linksFor(FEATURED_PARTNER).map((item) => (
                      <PartnerLink key={item.key} item={item} newTab={newTab} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Ceilalți parteneri */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {SECONDARY_PARTNERS.map((partner, i) => (
                <motion.article
                  key={partner.id}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ delay: i * 0.08 }}
                  aria-labelledby={`${partner.id}-title`}
                  className="flex flex-col justify-between rounded-[32px] bg-white dark:bg-[#121215] p-6 shadow-[0_30px_80px_-50px_rgba(24,24,27,0.25)] ring-1 ring-black/[0.06] dark:ring-white/10 sm:p-8"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <LogoTile src={partner.logoPath} name={partner.name} className="h-16 w-16" />
                      <div className="min-w-0">
                        <h3 id={`${partner.id}-title`} className="text-[1.375rem] font-semibold leading-tight tracking-[-0.025em]">{partner.name}</h3>
                        {partner.isAmbassador && (
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                            {t("partners.ambassador", "Ambasador")}
                          </p>
                        )}
                      </div>
                    </div>

                    {partner.badge && <p className="mt-5 text-[13px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">{en ? partner.badgeEn : partner.badge}</p>}
                    <p className="mt-2 text-[16px] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">{en ? partner.descriptionEn : partner.description}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200 dark:border-white/[0.08] pt-5">
                    {linksFor(partner).map((item) => (
                      <PartnerLink key={item.key} item={item} newTab={newTab} />
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Devino partener */}
            <motion.section
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              aria-labelledby="join-title"
              className="flex flex-col items-start justify-between gap-6 rounded-[32px] bg-[#f5f5f7] dark:bg-[#18181b] p-7 sm:flex-row sm:items-center sm:rounded-[40px] sm:p-10"
            >
              <div>
                <p className="text-[13px] font-semibold tracking-[-0.01em] text-zinc-500 dark:text-zinc-400">{tr("Vrei să colaborăm?", "Want to work together?")}</p>
                <h2 id="join-title" className="mt-2 max-w-md text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] [text-wrap:balance]">
                  {tr("Hai să construim ceva împreună.", "Let's build something together.")}
                </h2>
              </div>

              <Link
                href="/contact"
                className={`group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#facc15] px-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 [@media(hover:hover)]:hover:bg-[#eab308] ${PRESS} ${FOCUS}`}
              >
                {tr("Aplică acum", "Apply now")}
                <ArrowRight size={16} strokeWidth={2} className={`transition-transform duration-200 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
              </Link>
            </motion.section>
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}