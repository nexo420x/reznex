"use client";

import { ElementType } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Radio,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Award,
  Layers,
  ShieldCheck,
} from "lucide-react";

const DISCORD_URL = "https://discord.gg/Uq762at3Sb";
const GITHUB_URL = "https://github.com";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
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
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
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
      { label: "Simulare Examen ANCOM", href: "/pregatire/simulare", badge: "NOU" },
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
      { label: "Portofoliu Tehnic", href: "/portofoliu", badge: "NOU" },
      { label: "Verificare Portofoliu ", href: "/verify", badge: "NOU" },
      { label: "Invită un prieten", href: "/invite", badge: "NOU" },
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

  return (
    <footer className="relative z-10 border-t border-zinc-200/80 bg-white/80 backdrop-blur-2xl text-zinc-600 pt-16 pb-10 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[320px] bg-[#c8f044]/15 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-4">
              <Link
                href="/"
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

              <p className="max-w-sm text-xs sm:text-sm font-semibold leading-relaxed text-zinc-500">
                Platformă completă dedicată electronicii, sistemelor embedded, IoT
                și pregătirii pentru examenul de radioamator din România.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Link
                href="/radio"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black text-xs font-black transition-all duration-300 shadow-[0_8px_20px_rgba(200,240,68,0.3)] hover:scale-105 active:scale-95 border border-[#b3ea13]"
              >
                <Radio size={15} className="stroke-[2.5]" />
                <span>Secțiunea Radio</span>
                <ArrowUpRight size={13} className="stroke-[3]" />
              </Link>

              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord Community"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white transition-all duration-300 shadow-md hover:scale-105 active:scale-95 border border-zinc-800"
              >
                <Image
                  src="/discord.svg"
                  alt="Discord"
                  width={18}
                  height={18}
                  className="w-4 h-4 object-contain brightness-0 invert"
                />
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="inline-flex items-center justify-center p-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 transition-all duration-300 hover:scale-105 active:scale-95 border border-zinc-200"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 pt-2">
            {linkColumns.map((col) => {
              const Icon = col.icon;
              return (
                <div key={col.title}>
                  <h3 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 mb-4 flex items-center gap-1.5">
                    <Icon size={14} className="text-[#84cc16]" />
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-zinc-600 transition-colors hover:text-zinc-950"
                          >
                            {link.label}
                            <ArrowUpRight size={11} className="text-zinc-400" />
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="inline-flex items-center gap-1.5 text-xs font-bold transition-all text-zinc-600 hover:text-zinc-950"
                          >
                            <span>{link.label}</span>
                            {link.badge && (
                              <span className="px-1.5 py-0.5 rounded-full bg-[#c8f044] text-[9px] font-black text-black tracking-wider uppercase">
                                {link.badge}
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

        <div className="pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-zinc-500">
          <p>© {year} Reznex. Toate drepturile rezervate.</p>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100/90 border border-zinc-200/70 text-[11px] font-black text-zinc-800 shadow-sm">
            <Sparkles size={13} className="text-[#84cc16]" />
            <span>COMUNITATEA MAKERILOR DIN ROMÂNIA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}