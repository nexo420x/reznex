"use client";

import React from "react";
import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import { FileText, Lock, QrCode, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import DownloadPortfolioButton from "@/src/components/DownloadPortfolioButton";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─────────────────────────────────────────────────────────────────────────
   Same tokens as the homepage, so the two pages read as one product.
   Yellow = the primary action (and the solder pads). Nothing else.
   ───────────────────────────────────────────────────────────────────────── */

const YELLOW = "#facc15";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center rounded-full bg-[#facc15] px-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  FOCUS;

const LEDE = "text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]";

/* ─── Hero motion ──────────────────────────────────────────────────────── */

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/* PCB traces draw once on load, then stay still (same moment as the homepage). */
const TRACES: { d: string; pad: [number, number] }[] = [
  { d: "M-40 560H150L200 510H340L400 450H520", pad: [520, 450] },
  { d: "M-40 630H230L266 594H390", pad: [390, 594] },
  { d: "M1480 510H1290L1240 460H1100L1040 400H920", pad: [920, 400] },
  { d: "M1480 590H1230L1194 554H1080", pad: [1080, 554] },
];

function HeroTraces() {
  const reduce = useReducedMotion();
  const mask = "radial-gradient(ellipse 62% 72% at 50% 38%, transparent 34%, #000 86%)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {TRACES.map((trace, i) => {
        const delay = 0.35 + i * 0.12;
        return (
          <g key={trace.d}>
            <motion.path
              d={trace.d}
              fill="none"
              stroke="currentColor" className="text-zinc-900 dark:text-zinc-300"
              strokeOpacity={0.16}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay }}
            />
            <motion.circle
              cx={trace.pad[0]}
              cy={trace.pad[1]}
              r={4}
              fill={YELLOW}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: delay + 1.4 }}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function PortofoliuPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const { user, loading } = useAuth();

  const formattedUser = user
    ? {
        id: user.id,
        full_name:
          user.user_metadata?.full_name ||
          user.displayName ||
          user.email?.split("@")[0] ||
          "Utilizator Reznex",
        email: user.email || "",
        avatar_url: user.user_metadata?.avatar_url || user.photoURL || "",
        bio: user.user_metadata?.bio || "",
      }
    : null;

  const FACTS = [
    {
      Icon: FileText,
      title: tr("Tot ce ai publicat, într-un document", "Everything you published, in one document"),
      desc: tr(
        "Proiectele, schemele și articolele tale de pe Reznex, puse cap la cap într-un PDF.",
        "Your Reznex projects, schematics and articles, assembled into a single PDF."
      ),
    },
    {
      Icon: QrCode,
      title: tr("Cod QR de verificare", "Verification QR code"),
      desc: tr(
        "Oricine are documentul îl poate scana și poate verifica de unde vine.",
        "Anyone holding the document can scan it and check where it came from."
      ),
    },
    {
      Icon: ShieldCheck,
      title: tr("Microtext de atestare", "Verification microtext"),
      desc: tr(
        "Un microtext securizat arată că proiectele sunt verificate de platforma Reznex.",
        "A secure microtext shows the projects were verified by the Reznex platform."
      ),
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black dark:bg-zinc-900 `}
        style={{
          fontFamily:
            "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />

        <main className="flex-1">
          {/* Hero + download */}
          <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
            <HeroTraces />

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto flex max-w-4xl flex-col items-center text-center"
            >
              <motion.h1
                variants={heroItem}
                className="[font-size:clamp(2.5rem,6.5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
              >
                {t("portfolio.title", "Toate proiectele tale")}
                <span className="block text-zinc-400">{tr("într-o singură imagine.", "all in one place.")}</span>
              </motion.h1>

              <motion.p variants={heroItem} className="mt-6 max-w-[36rem] text-[clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">
                {tr(
                  "Exportă proiectele, schemele și articolele tale de pe Reznex într-un PDF cu cod QR și microtext de atestare.",
                  "Export your Reznex projects, schematics and articles as a PDF with a QR code and verification microtext."
                )}
              </motion.p>

              <motion.div
                variants={heroItem}
                className="mt-12 w-full max-w-2xl rounded-[32px] bg-[#f5f5f7] dark:bg-[#18181b] px-6 py-10 sm:px-12 sm:py-12"
              >
                {loading ? (
                  <div
                    role="status"
                    aria-label={tr("Se încarcă", "Loading")}
                    className="mx-auto h-12 w-full max-w-xs animate-pulse rounded-full bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800"
                  />
                ) : formattedUser ? (
                  <div className="flex flex-col items-center gap-6">
                    <p className="text-[15px] text-zinc-500 dark:text-zinc-400">
                      {tr("Conectat ca", "Signed in as")}{" "}
                      <span className="font-medium text-zinc-950 dark:text-white">{formattedUser.full_name}</span>
                    </p>
                    <DownloadPortfolioButton user={formattedUser} />
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <Lock size={24} strokeWidth={1.75} className="text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                    <h2 className="mt-5 text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 dark:text-white">
                      {tr("Conectează-te ca să-ți descarci portofoliul", "Sign in to download your portfolio")}
                    </h2>
                    <p className={`${LEDE} mt-3 max-w-md`}>
                      {tr(
                        "Conectează-te pe Reznex pentru a putea extrage proiectele salvate și a descărca fișierul PDF direct.",
                        "Sign in to Reznex to collect your saved projects and download your PDF portfolio."
                      )}
                    </p>
                    <Link href="/login" className={`${PRIMARY_BTN} mt-8`}>
                      {tr("Intră în cont", "Sign in")}
                    </Link>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </section>

          {/* What's inside the PDF: a calm list, not floating badges */}
          <section aria-labelledby="inside-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
            <div className="mx-auto max-w-2xl">
              <h2
                id="inside-title"
                className="text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 dark:text-white"
              >
                {tr("Ce găsești în PDF", "What's inside the PDF")}
              </h2>
              <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 dark:border-white/[0.08] dark:divide-white/10">
                {FACTS.map(({ Icon, title, desc }) => (
                  <li key={title} className="flex items-start gap-4 py-5">
                    <Icon size={24} strokeWidth={1.75} className="mt-0.5 shrink-0 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                    <div>
                      <h3 className="text-[17px] font-medium leading-snug tracking-[-0.01em] text-zinc-950 dark:text-white">{title}</h3>
                      <p className="mt-1 text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Verify: the one dark moment */}
          <section aria-labelledby="verify-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
            <div className="mx-auto max-w-[1120px]">
              <div className="flex flex-col items-start justify-between gap-10 rounded-[32px] bg-zinc-950 px-7 py-12 sm:px-14 sm:py-16 md:flex-row md:items-end">
                <div>
                  <h2
                    id="verify-title"
                    className="max-w-[24ch] [font-size:clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white [text-wrap:balance]"
                  >
                    {tr(
                      "Ai primit un portofoliu și vrei să-i verifici autenticitatea?",
                      "Received a portfolio and want to verify it?"
                    )}
                  </h2>
                  <p className="mt-4 max-w-md text-[17px] leading-[1.5] text-zinc-400">
                    {tr(
                      "Scanează codul QR de pe document sau introdu codul de identificare pentru a confirma dacă proiectele sunt verificate de platforma Reznex.",
                      "Scan the document's QR code or enter its verification ID to confirm that the projects were verified by Reznex."
                    )}
                  </p>
                </div>

                <Link href="/verify" className={`${PRIMARY_BTN} shrink-0 focus-visible:outline-white`}>
                  {tr("Verifică un document", "Verify a document")}
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <DiscordModal />
      </div>
    </MotionConfig>
  );
}