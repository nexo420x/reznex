"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Ban, CircuitBoard } from "lucide-react";
import NewsletterWidget from "./NewsletterWidget";
import socialStyles from "./footer-socials.module.css";
import { useLocale, useTranslations } from "@/context/LocaleContext";

const DISCORD_URL = "https://discord.gg/Uq762at3Sb";
const INSTAGRAM_URL = "https://www.instagram.com/reznex.ro";
const TIKTOK_URL = "https://www.tiktok.com/@reznex.ro";
const FACEBOOK_URL = "https://www.facebook.com/reznex";
const LINKEDIN_URL = "https://linkedin.com/company/reznex";

const footerEnglishLabels: Record<string, string> = {
  "/learn": "Learn",
  "/smarthome": "Smart Home Guide",
  "/rfid": "RFID & NFC Guide",
  "/pinouts": "Pinouts & Diagrams",
  "/compare": "Hardware Comparison",
  "/dictionar": "Technical Dictionary",
  "/radio": "Amateur Radio",
  "/antene": "Antennas & RF Systems",
  "/pregatire/simulare": "ANCOM Exam Practice",
  "/radio/repetoare": "Radio Repeater Map",
  "/radio/calculator-antene": "Antenna Calculator",
  "/radio/rtl-sdr": "RTL-SDR Guide",
  "/pregatire/cod-q": "Q Code & Radio Regulations",
  "/cybersecurity": "Cybersecurity",
  "/terminal": "Reznex CLI Terminal",
  "/api-key": "API Keys & Sync",
  "/memes": "Memes",
  "/portofoliu": "Technical Portfolio",
  "/verify": "Portfolio Verification",
  "/invite": "Invite a Friend",
  "/articole": "Articles & News",
  "/biblioteca": "Technical Library",
  "/resurse": "Resource Hub",
  "/despre": "About Reznex",
  "/sugestii": "Suggest a Feature",
  "/parteneri": "Partners",
  "/media": "Media & Press",
  "/contact": "Contact & Support",
  "/terms": "Terms & Conditions",
  "/privacy": "Privacy Policy",
};

/* ─── Icons ────────────────────────────────────────────────────────────── */

type IconProps = { className?: string };

const FacebookIcon = ({ className = "h-[18px] w-[18px]" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const TikTokIcon = ({ className = "h-[18px] w-[18px]" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.65 6.34 6.34 0 0 0 9.35 22a6.3 6.3 0 0 0 6.3-6.28V9.38a8.16 8.16 0 0 0 4.94 1.62V7.55a4.85 4.85 0 0 1-1-.06z" />
  </svg>
);

const InstagramIcon = ({ className = "h-[18px] w-[18px]" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedInIcon = ({ className = "h-[18px] w-[18px]" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.98V9.02h2.95v9.32ZM6.45 7.75a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.04 10.59h-2.94v-4.53c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61H9.36V9.02h2.82v1.27h.04c.39-.73 1.35-1.51 2.78-1.51 2.98 0 3.53 1.96 3.53 4.5v5.06Z" />
  </svg>
);

/* ─── Date ─────────────────────────────────────────────────────────────── */

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  badge?: string;
}

const linkColumns: { title: string; titleKey: string; links: FooterLink[] }[] = [
  {
    title: "Învățare & Hardware",
    titleKey: "footer.learningHardware",
    links: [
      { label: "Învață", href: "/learn" },
      { label: "Ghid Smart Home", href: "/smarthome" },
      { label: "Ghid RFID & NFC", href: "/rfid", badge: "NOU" },
      { label: "Lecții Electronică", href: "/learn" },
      { label: "Microcontrollere & PCB", href: "/learn/microcontroller" },
      { label: "Pinouts & Diagrame", href: "/pinouts" },
      { label: "Comparație Hardware", href: "/compare" },
      { label: "Dicționar Tehnic", href: "/dictionar" },
    ],
  },
  {
    title: "Radio & ANCOM",
    titleKey: "footer.radioAncom",
    links: [
      { label: "Radio", href: "/radio" },
      { label: "Antene & Sisteme RF", href: "/antene", badge: "NOU" },
      { label: "Simulare Examen ANCOM", href: "/pregatire/simulare" },
      { label: "Hartă Repetoare Radio", href: "/radio/repetoare" },
      { label: "Calculator Antene", href: "/radio/calculator-antene" },
      { label: "Ghid RTL-SDR", href: "/radio/rtl-sdr" },
      { label: "Codul Q & Legislație", href: "/pregatire/cod-q" },
    ],
  },
  {
    title: "Comunitate & Hub",
    titleKey: "footer.communityHub",
    links: [
      { label: "Cybersecurity", href: "/cybersecurity" },
      { label: "Reznex CLI Terminal", href: "/terminal", badge: "CLI" },
      { label: "API Key & Sincronizare", href: "/api-key", badge: "NOU" },
      { label: "Memes", href: "/memes", badge: "NOU" },
      { label: "Portofoliu Tehnic", href: "/portofoliu" },
      { label: "Verificare Portofoliu", href: "/verify" },
      { label: "Invită un prieten", href: "/invite" },
      { label: "Articole & Știri", href: "/articole" },
      { label: "Biblioteca Tehnică", href: "/biblioteca" },
      { label: "Hub Resurse", href: "/resurse" },
      { label: "Discord Community", href: DISCORD_URL, external: true },
    ],
  },
  {
    title: "Companie & Legal",
    titleKey: "footer.companyLegal",
    links: [
      { label: "Despre Reznex", href: "/despre" },
      { label: "Sugestii Platformă", href: "/sugestii", badge: "NOU" },
      { label: "Parteneri", href: "/parteneri" },
      { label: "Media & Presă", href: "/media" },
      { label: "Contact & Suport", href: "/contact" },
      { label: "Termeni și condiții", href: "/terms" },
      { label: "Confidențialitate", href: "/privacy" },
    ],
  },
];

const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const LINK_CLS = `inline-flex items-center gap-1.5 py-1.5 text-[13px] leading-[1.4] tracking-[-0.01em] text-zinc-600 transition-colors duration-200 ${EASE} [@media(hover:hover)]:hover:text-zinc-950 [@media(hover:hover)]:hover:underline [@media(hover:hover)]:hover:underline-offset-2 ${FOCUS}`;

interface FooterProps {
  logoWidth?: number;
  logoHeight?: number;
}

export default function Footer({ logoWidth = 220, logoHeight = 64 }: FooterProps) {
  const year = new Date().getFullYear();
  const { locale, setLocale } = useLocale();
  const t = useTranslations();
  const en = locale === "en";

  const socials = [
    { network: "instagram", href: INSTAGRAM_URL, label: "Instagram @reznex.ro", node: <InstagramIcon /> },
    { network: "tiktok", href: TIKTOK_URL, label: "TikTok @reznex.ro", node: <TikTokIcon /> },
    { network: "facebook", href: FACEBOOK_URL, label: "Facebook @reznex", node: <FacebookIcon /> },
    { network: "linkedin", href: LINKEDIN_URL, label: en ? "Reznex on LinkedIn" : "Compania Reznex pe LinkedIn", node: <LinkedInIcon /> },
    {
      network: "discord",
      href: DISCORD_URL,
      label: "Discord Community",
      node: <Image src="/discord.svg" alt="" width={20} height={20} className="object-contain brightness-0 invert" />,
    },
  ];

  return (
    <footer data-site-chrome className="relative z-10 bg-[linear-gradient(to_bottom,transparent_0%,rgba(245,245,247,0.45)_55%,#f5f5f7_100%)] pb-10 pt-14 text-zinc-600 sm:pt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <NewsletterWidget className="mb-14" />

        <div className="grid grid-cols-1 gap-12 lg:gap-16 border-b border-zinc-300/70 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" className={`relative -ml-3 block max-w-full ${FOCUS}`} style={{ width: logoWidth, height: logoHeight }} aria-label="Reznex">
              <Image src="/logo.png" alt="Reznex Logo" fill sizes={`${logoWidth}px`} className="object-cover object-center mix-blend-multiply" priority />
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.55] tracking-[-0.01em] text-zinc-500 [text-wrap:pretty]">
              {t(
                "footer.description",
                "Platformă completă dedicată electronicii, sistemelor embedded, IoT, cybersecurity și pregătirii pentru examenul de radioamator din România."
              )}
            </p>
            <div className={socialStyles.card}>
              {socials.map(({ network, href, label, node }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  data-network={network} className={socialStyles.button}>
                  <span className={socialStyles.background} aria-hidden="true" />
                  <span className={socialStyles.glass} aria-hidden="true">{node}</span>
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={en ? "Footer" : "Subsol"} className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-9">
            {linkColumns.map((col) => (
              <div key={col.titleKey}>
                <h3 className="mb-3 text-[13px] font-semibold leading-[1.4] tracking-[-0.01em] text-zinc-950">{t(col.titleKey, col.title)}</h3>
                <ul>
                  {col.links.map((link, idx) => {
                    const label = en ? footerEnglishLabels[link.href] || link.label : link.label;
                    return (
                      <li key={`${link.label}-${idx}`}>
                        {link.external ? (
                          <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK_CLS}>
                            {label}
                            <ArrowUpRight size={11} strokeWidth={2} className="text-zinc-400" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link href={link.href} className={LINK_CLS}>
                            <span>{label}</span>
                            {link.badge && (
                              <span className="rounded-full bg-[#facc15] px-1.5 py-px text-[10px] font-semibold leading-[1.4] text-zinc-950">
                                {en && link.badge === "NOU" ? "NEW" : link.badge}
                              </span>
                            )}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 pt-7 text-[13px] leading-[1.4] tracking-[-0.01em] text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex flex-col items-start gap-5">
            <p>
              © {year} REZNEX ENGINEERING NETWORK. {en ? "All rights reserved." : "Toate drepturile rezervate."}
            </p>
            <a
              href="https://sellwithboost.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex shrink-0 items-center ${FOCUS}`}
            >
              {/* Preserve the provider's direct image URL for badge verification. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://sellwithboost.com/badge/listing.svg"
                alt={t("footer.swbListing", "Listat pe Sell With boost")}
                style={{ height: 40, width: "auto" }}
                className="block"
              />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="inline-flex items-center gap-1.5">
              <Ban size={13} strokeWidth={2} aria-hidden="true" />
              {en ? "100% Ad-Free" : "100% Fără Reclame"}
            </span>

            <span className="inline-flex items-center gap-2">
              <CircuitBoard size={14} strokeWidth={1.75} aria-hidden="true" />
              {en ? "A Maker Community from" : "Comunitatea Makerilor din"}
              <span
                className="relative inline-flex h-3.5 w-5 shrink-0 select-none overflow-hidden rounded-[3px] ring-1 ring-black/10"
                title={en ? "Romania" : "România"}
                role="img"
                aria-label={en ? "Romania" : "România"}
              >
                <span className="h-full w-1/3 bg-[#002B7F]" />
                <span className="h-full w-1/3 bg-[#FCD116]" />
                <span className="h-full w-1/3 bg-[#CE1126]" />
              </span>
            </span>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("reznex:open-cookie-settings"))}
              className={`rounded-sm text-zinc-500 transition-colors duration-200 [@media(hover:hover)]:hover:text-zinc-950 [@media(hover:hover)]:hover:underline [@media(hover:hover)]:hover:underline-offset-2 ${FOCUS}`}
            >
              {en ? "Cookie settings" : "Setări cookie"}
            </button>

            <label className="inline-flex h-8 items-center gap-2 rounded-full bg-white pl-3.5 pr-2 text-zinc-600 ring-1 ring-zinc-950/10 transition-shadow duration-200 focus-within:ring-2 focus-within:ring-zinc-950">
              <span>{en ? "Language" : "Limbă"}</span>
              <select
                aria-label={en ? "Choose language" : "Alege limba"}
                value={locale}
                onChange={(event) => setLocale(event.target.value as "ro" | "en")}
                className="cursor-pointer bg-transparent font-medium text-zinc-950 outline-none"
              >
                <option value="ro">{en ? "Romanian" : "Română"}</option>
                <option value="en">English</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </footer>
  );
}
