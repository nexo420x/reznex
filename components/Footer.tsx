"use client";

import { ElementType } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Radio,
  ArrowUpRight,
  BookOpen,
  Award,
  Layers,
  ShieldCheck,
  Shield,
  CircuitBoard,
  Ban,
} from "lucide-react";
import HapticsToggle from "./HapticsToggle";
import NewsletterWidget from "./NewsletterWidget";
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
  "/contact": "Contact & Support",
  "/terms": "Terms & Conditions",
  "/privacy": "Privacy Policy",
};

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.65 6.34 6.34 0 0 0 9.35 22a6.3 6.3 0 0 0 6.3-6.28V9.38a8.16 8.16 0 0 0 4.94 1.62V7.55a4.85 4.85 0 0 1-1-.06z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.98V9.02h2.95v9.32ZM6.45 7.75a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.04 10.59h-2.94v-4.53c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61H9.36V9.02h2.82v1.27h.04c.39-.73 1.35-1.51 2.78-1.51 2.98 0 3.53 1.96 3.53 4.5v5.06Z" />
    </svg>
  );
}

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
  badge?: string;
}

const linkColumns: {
  title: string;
  icon: ElementType;
  links: FooterLink[];
}[] = [
  {
    title: "Învățare & Hardware",
    icon: BookOpen,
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
    icon: Award,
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
    icon: Layers,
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
    icon: ShieldCheck,
    links: [
      { label: "Despre Reznex", href: "/despre" },
      { label: "Sugestii Platformă", href: "/sugestii", badge: "NOU" },
      { label: "Parteneri", href: "/parteneri" },
      { label: "Contact & Suport", href: "/contact" },
      { label: "Termeni și condiții", href: "/terms" },
      { label: "Confidențialitate", href: "/privacy" },
    ],
  },
];

interface FooterProps {
  logoWidth?: number;
  logoHeight?: number;
}

export default function Footer({
  logoWidth = 180,
  logoHeight = 54,
}: FooterProps) {
  const year = new Date().getFullYear();
  const { locale, setLocale } = useLocale();
  const t = useTranslations();
  const localizedHref = (href: string) =>
    href;

  return (
    <footer data-site-chrome className="relative z-10 border-t border-white/60 bg-white/35 backdrop-blur-md text-zinc-700 pt-16 pb-10 overflow-hidden shadow-[0_-10px_30px_rgba(255,255,255,0.4)]">
      {/* Glow ambiental portocaliu */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[350px] bg-gradient-to-b from-amber-400/15 via-orange-400/5 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* WIDGET NEWSLETTER REZNEX */}
        <NewsletterWidget className="mb-12" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-4">
              <Link
                href={localizedHref("/")}
                className="inline-block transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src="/logo.png"
                  alt="Reznex Logo"
                  width={logoWidth}
                  height={logoHeight}
                  className="h-auto object-contain object-left mix-blend-multiply"
                  priority
                />
              </Link>

              <p className="max-w-sm text-xs sm:text-sm font-semibold leading-relaxed text-zinc-600">
                {t(
                  "footer.description",
                  "Platformă completă dedicată electronicii, sistemelor embedded, IoT, cybersecurity și pregătirii pentru examenul de radioamator din România."
                )}
              </p>
            </div>

            {/* Butoane de acțiune și social media */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Link
                href={localizedHref("/radio")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-black text-xs font-black transition-all duration-300 shadow-[0_8px_25px_rgba(251,146,60,0.4)] hover:scale-105 active:scale-95 border border-amber-300/80"
              >
                <Radio size={15} className="stroke-[2.5]" />
                <span>{t("footer.radio", "Secțiunea Radio")}</span>
                <ArrowUpRight size={13} className="stroke-[3]" />
              </Link>

              <Link
                href={localizedHref("/cybersecurity")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-black text-xs font-black transition-all duration-300 shadow-[0_8px_25px_rgba(251,146,60,0.4)] hover:scale-105 active:scale-95 border border-amber-300/80"
              >
                <Shield size={15} className="stroke-[2.5]" />
                <span>Cybersecurity</span>
                <ArrowUpRight size={13} className="stroke-[3]" />
              </Link>

              {/* Discord */}
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord Community"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-zinc-950/90 hover:bg-zinc-900 text-white transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 border border-zinc-800/80 backdrop-blur-sm"
              >
                <Image
                  src="/discord.svg"
                  alt="Discord"
                  width={18}
                  height={18}
                  className="w-4 h-4 object-contain brightness-0 invert"
                />
              </a>

              {/* Instagram */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @reznex.ro"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-white/70 hover:bg-white text-zinc-900 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/80 shadow-sm backdrop-blur-sm"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              {/* TikTok */}
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok @reznex.ro"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-white/70 hover:bg-white text-zinc-900 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/80 shadow-sm backdrop-blur-sm"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>

              {/* Facebook */}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook @reznex"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-white/70 hover:bg-white text-zinc-900 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/80 shadow-sm backdrop-blur-sm"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>

              {/* LinkedIn */}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={locale === "en" ? "Reznex on LinkedIn" : "Compania Reznex pe LinkedIn"}
                title="LinkedIn"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-white/70 hover:bg-white text-zinc-900 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/80 shadow-sm backdrop-blur-sm"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 pt-2">
            {linkColumns.map((col) => {
              const Icon = col.icon;
              return (
                <div key={col.title}>
                  <h3 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 mb-4 flex items-center gap-1.5">
                    <Icon size={14} className="text-amber-500" />
                    {t(
                      col.title === "Învățare & Hardware"
                        ? "footer.learningHardware"
                        : col.title === "Radio & ANCOM"
                          ? "footer.radioAncom"
                          : col.title === "Comunitate & Hub"
                            ? "footer.communityHub"
                            : "footer.companyLegal",
                      col.title
                    )}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link, idx) => (
                      <li key={`${link.label}-${idx}`}>
                        {link.external ? (
                          <a
                            href={localizedHref(link.href)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-zinc-600 transition-colors hover:text-zinc-950"
                          >
                            {locale === "en" ? footerEnglishLabels[link.href] || link.label : link.label}
                            <ArrowUpRight size={11} className="text-zinc-400" />
                          </a>
                        ) : (
                          <Link
                            href={localizedHref(link.href)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold transition-all text-zinc-600 hover:text-zinc-950"
                          >
                            <span>{locale === "en" ? footerEnglishLabels[link.href] || link.label : link.label}</span>
                            {link.badge && (
                              <span className="px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-[9px] font-black text-black tracking-wider uppercase shadow-xs">
                                {locale === "en" && link.badge === "NOU" ? "NEW" : link.badge}
                              </span>
                            )}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-950/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-zinc-600">
          <p>© {year} REZNEX ENGINEERING NETWORK. {locale === "en" ? "All rights reserved." : "Toate drepturile rezervate."}</p>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white/70 px-3 py-1.5 text-[11px] font-bold text-zinc-700 shadow-xs">
              <span>{locale === "en" ? "Language" : "Limbă"}</span>
              <select
                aria-label={locale === "en" ? "Choose language" : "Alege limba"}
                value={locale}
                onChange={(event) => setLocale(event.target.value as "ro" | "en")}
                className="cursor-pointer bg-transparent font-black text-zinc-900 outline-none"
              >
                <option value="ro">{locale === "en" ? "Romanian" : "Română"}</option>
                <option value="en">English</option>
              </select>
            </label>
            {/* Badge 100% Ad-Free */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] font-bold text-amber-900 shadow-xs backdrop-blur-md">
              <Ban size={13} className="text-amber-600 stroke-[2.2]" />
              <span>{locale === "en" ? "100% Ad-Free" : "100% Fără Reclame"}</span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-white/80 text-[11px] font-black text-zinc-800 shadow-sm backdrop-blur-md">
              <CircuitBoard size={14} className="text-amber-500 stroke-[2.2]" />
              <span>{locale === "en" ? "A Maker Community from" : "Comunitatea Makerilor din"}</span>

              {/* Steag România Premium CSS */}
              <span
                className="relative inline-flex items-center w-5 h-3.5 rounded-[3px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.3)] border border-black/10 shrink-0 select-none"
                title={locale === "en" ? "Romania" : "România"}
              >
                <span className="w-1/3 h-full bg-[#002B7F]" />
                <span className="w-1/3 h-full bg-[#FCD116]" />
                <span className="w-1/3 h-full bg-[#CE1126]" />
                <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/35 to-white/10 pointer-events-none" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
