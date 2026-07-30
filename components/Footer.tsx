"use client";

import Link from "next/link";
import Image from "next/image";

const DISCORD_URL = "https://discord.gg/Uq762at3Sb";

const linkColumns: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}[] = [
  {
    title: "Platformă",
    links: [
      { label: "Proiecte", href: "/projects" },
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
  logoWidth = 190,
  logoHeight = 56,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] text-slate-600">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block transition-opacity hover:opacity-90">
                <Image
                  src="/logo.png"
                  alt="Reznex Logo"
                  width={logoWidth}
                  height={logoHeight}
                  style={{
                    width: `${logoWidth}px`,
                    height: `${logoHeight}px`,
                  }}
                  className="object-contain object-left"
                  priority
                />
              </Link>
              
              <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-slate-500">
                Platformă dedicată dezvoltării și ingineriei în electronică, sisteme embedded și IoT.
              </p>
            </div>

            <div className="mt-6">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition-all hover:border-emerald-600 hover:text-emerald-700"
              >
                Comunitatea Discord
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {linkColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-slate-600 transition-colors hover:text-emerald-600"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-xs text-slate-600 transition-colors hover:text-emerald-600"
                        >
                          {link.label}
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
        <div className="mt-12 border-t border-slate-200 pt-8 text-xs text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {year} Reznex. Toate drepturile rezervate.</p>
          <p className="text-slate-400 text-[11px] font-mono">
            Conceput pentru ingineri și creatori.
          </p>
        </div>
      </div>
    </footer>
  );
}