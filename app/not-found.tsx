"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

// ─── Tipografie: fontul de sistem (SF pe Apple) are optical sizing nativ ──

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, "Segoe UI", Roboto, sans-serif';

// ─── Mișcare: spring critic amortizat (fără bounce) pentru intrări ────────
// Bounce apare doar acolo unde gestul are momentum (cifra 0 trasă de utilizator).

const SPRING = { type: "spring", bounce: 0, duration: 0.7 } as const;

function buildVariants(reduced: boolean): { card: Variants; item: Variants } {
  if (reduced) {
    // Reduced motion: doar cross-fade scurt, fără translate / scale / blur
    const fade: Variants = {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.2 } },
    };
    return { card: fade, item: fade };
  }

  return {
    // "Materialize": blur + scale + opacity împreună, suprafața pare că sosește
    card: {
      hidden: { opacity: 0, scale: 0.96, y: 12, filter: "blur(14px)" },
      visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { ...SPRING, staggerChildren: 0.06, delayChildren: 0.1 },
      },
    },
    item: {
      hidden: { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0, transition: { ...SPRING, duration: 0.5 } },
    },
  };
}

// ─── Pagina 404 ───────────────────────────────────────────────────────────

export default function NotFound() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const reduced = useReducedMotion() ?? false;
  const { card, item } = buildVariants(reduced);

  return (
    <div
      className="min-h-screen bg-[#f5f5f7] dark:bg-[#09090b] text-[#1d1d1f] dark:text-white flex flex-col justify-between relative overflow-x-hidden selection:bg-[#facc15] selection:text-black"
      style={{ fontFamily: SYSTEM_FONT }}
    >
      {/* Accesibilitate: transparență redusă & contrast ridicat */}
      <style>{`
        @media (prefers-reduced-transparency: reduce) {
          .r-glass { background: #fff !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
        }
        @media (prefers-contrast: more) {
          .r-glass { background: #fff !important; border-color: rgba(0,0,0,0.45) !important; }
        }
      `}</style>

      {/* Fundal: un singur glow static, fără animații în buclă pe tot viewportul */}
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none"
      >
        <div className="absolute w-[620px] h-[420px] rounded-full bg-[#facc15]/[0.14] blur-[150px]" />
        {/* 404 uriaș, foarte discret — se vede prin sticla cardului (adâncime) */}
        <span
          className="text-[30vw] font-bold text-black/[0.035] dark:text-white/[0.03] leading-none -translate-y-[2vh]"
          style={{ letterSpacing: "-0.06em" }}
        >
          404
        </span>
      </div>

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={card}
          aria-labelledby="nf-title"
          className="r-glass relative w-full max-w-[460px] rounded-[28px] px-8 py-12 sm:px-12 sm:py-14 text-center
                     bg-white/70 dark:bg-[#121215]/80 backdrop-blur-2xl backdrop-saturate-[1.8]
                     border border-white/60 dark:border-white/[0.08]
                     shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_rgba(0,0,0,0.04),0_30px_80px_-24px_rgba(0,0,0,0.14)] dark:shadow-none"
        >
          {/* Logo — singurul element de brand, discret */}
          <motion.div variants={item} className="flex justify-center mb-8">
            <Image
              src="/logo-nobg.png"
              alt="Reznex"
              width={28}
              height={28}
              className="object-contain opacity-90"
              priority
            />
          </motion.div>

          {/* 4 0 4 — cifra 0 poate fi trasă: urmărește degetul 1:1,
              rezistență progresivă (rubber-band) și revine cu spring + velocity handoff */}
          <motion.div
            variants={item}
            className="flex items-center justify-center gap-1.5 sm:gap-2 mb-8 select-none leading-none"
            style={{ letterSpacing: "-0.05em" }}
            aria-hidden
          >
            <span className="text-[6.5rem] sm:text-[8rem] font-semibold">4</span>

            <motion.span
              drag={!reduced}
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.35}
              dragTransition={{ bounceStiffness: 420, bounceDamping: 24 }}
              whileDrag={{ scale: 1.06, cursor: "grabbing" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              style={{ touchAction: "none" }}
              className="inline-flex items-center justify-center text-[6.5rem] sm:text-[8rem] font-semibold
                         text-black bg-[#facc15] rounded-[2rem] px-5 sm:px-7 pb-1
                         shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_32px_-10px_rgba(250,204,21,0.55)]
                         cursor-grab"
              title={tr("Trage-mă", "Drag me")}
            >
              0
            </motion.span>

            <span className="text-[6.5rem] sm:text-[8rem] font-semibold">4</span>
          </motion.div>

          {/* Titlu: tracking negativ + leading strâns (text mare) */}
          <motion.h1
            id="nf-title"
            variants={item}
            className="text-[1.75rem] sm:text-[2rem] font-semibold mb-3"
            style={{ letterSpacing: "-0.03em", lineHeight: 1.1 }}
          >
            {tr("Pagina nu a fost găsită", "Page not found")}
          </motion.h1>

          {/* Body: tracking ~0, leading mai relaxat */}
          <motion.p
            variants={item}
            className="text-[15px] text-[#6e6e73] dark:text-zinc-400 max-w-[320px] mx-auto mb-9"
            style={{ lineHeight: 1.5 }}
          >
            {tr(
              "Resursa solicitată nu există sau a fost mutată. Verifică adresa URL sau revino la pagina principală.",
              "The page you requested doesn't exist or has moved. Check the URL or return to the home page."
            )}
          </motion.p>

          {/* Butoane: feedback instant la press (active), nu la release */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full
                         bg-[#facc15] text-black text-[15px] font-semibold
                         shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]
                         hover:bg-[#f5c400] active:scale-[0.97] active:bg-[#eab308]
                         transition-[transform,background-color] duration-100 ease-out
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
            >
              <Home size={16} strokeWidth={2.25} />
              <span>{tr("Pagina principală", "Go to home")}</span>
            </Link>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full
                         bg-black/[0.05] dark:bg-white/[0.08] text-[#1d1d1f] dark:text-white border border-transparent dark:border-white/[0.08] text-[15px] font-semibold
                         hover:bg-black/[0.08] active:scale-[0.97] active:bg-black/[0.11]
                         transition-[transform,background-color] duration-100 ease-out
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1d1f]"
            >
              <ArrowLeft size={16} strokeWidth={2.25} />
              <span>{tr("Înapoi", "Go back")}</span>
            </button>
          </motion.div>

          {/* Subsol: status static (fără puls în buclă), tracking pozitiv la text mic */}
          <motion.div
            variants={item}
            className="mt-10 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between
                       text-[11px] font-medium uppercase text-[#86868b] dark:text-zinc-400"
            style={{ letterSpacing: "0.08em" }}
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34c759]" />
              Reznex Engineering Network
            </span>
            <span>&copy; {new Date().getFullYear()}</span>
          </motion.div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}