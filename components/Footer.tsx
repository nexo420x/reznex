"use client";

import Link from "next/link";
import Image from "next/image";
import { Radio, ArrowUpRight, Sparkles, MessageSquare } from "lucide-react";

const DISCORD_URL = "https://discord.gg/Uq762at3Sb";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
}

const linkColumns: {
  title: string;
  links: FooterLink[];
}[] = [
  {
    title: "Platformă",
    links: [
      { label: "Proiecte", href: "/projects" },
      { label: "Radio & ANCOM", href: "/radio", highlight: true },
      { label: "Lecții", href: "/learn" },
      { label: "Articole", href: "/articole" },
      { label: "Resurse", href: "/resurse" },
    ],
  },
  {
    title: "Comunitate & Despre",
    links: [
      { label: "Despre Reznex", href: "/despre" },
      { label: "Contact", href: "/contact" },
      { label: "Comunitatea Discord", href: DISCORD_URL, external: true },
    ],
  },
  {
    title: "Legal & Termeni",
    links: [
      { label: "Termeni și condiții", href: "/terms" },
      { label: "Politica de confidențialitate", href: "/privacy" },
    ],
  },
];

interface FooterProps {
  /** Reglare lățime logo (px) */
  logoWidth?: number;
  /** Reglare înălțime logo (px) */
  logoHeight?: number;
}

export default function Footer({
  logoWidth = 180,
  logoHeight = 54,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-zinc-200/80 bg-white/70 backdrop-blur-2xl text-zinc-600 pt-16 pb-12 overflow-hidden">
      {/* Glow discret în fundal */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#c8f044]/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block transition-transform duration-300 hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="Reznex Logo"
                  width={logoWidth}
                  height={logoHeight}
                  className="h-auto object-contain object-left mix-blend-multiply"
                  priority
                />
              </Link>
              
              <p className="mt-4 max-w-md text-xs sm:text-sm font-semibold leading-relaxed text-zinc-500">
                Platformă dedicată dezvoltării, ingineriei în electronică, sisteme embedded, IoT și comunității de radioamatori din România.
              </p>
            </div>

            {/* Butoane Acțiuni (Radio & Discord) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/radio"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black text-xs font-black transition-all duration-300 shadow-[0_8px_20px_rgba(200,240,68,0.35)] hover:scale-105 active:scale-95 border border-[#b3ea13]"
              >
                <Radio size={16} className="stroke-[2.5]" />
                <span>Secțiunea Radio</span>
                <ArrowUpRight size={14} className="stroke-[3]" />
              </Link>

              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-black transition-all duration-300 shadow-md hover:scale-105 active:scale-95 border border-zinc-800"
              >
                <MessageSquare size={15} className="text-[#c8f044]" />
                <span>Discord Community</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 pt-2">
            {linkColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-950 mb-5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8f044]" />
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-zinc-600 transition-colors hover:text-zinc-950"
                        >
                          {link.label}
                          <ArrowUpRight size={12} className="text-zinc-400" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className={`inline-flex items-center gap-1.5 text-xs font-extrabold transition-all ${
                            link.highlight
                              ? "text-zinc-950 font-black hover:text-[#7bb000]"
                              : "text-zinc-600 hover:text-[#7bb000]"
                          }`}
                        >
                          {link.label}
                          {link.highlight && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#c8f044] text-[9px] font-black text-black tracking-wider uppercase">
                              Nou
                            </span>
                          )}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-zinc-500">
          <p>© {year} Reznex. Toate drepturile rezervate.</p>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100/80 border border-zinc-200/60 text-[11px] font-black text-zinc-800">
            <Sparkles size={13} className="text-[#88ba00]" />
            <span>Conceput pentru ingineri, makeri & radioamatori.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}