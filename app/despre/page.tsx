"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FOUNDER_IMAGE_PATH } from "@/lib/founder-identity";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
import { 
  Users, 
  Lightbulb, 
  BookOpen, 
  Heart, 
  ShieldCheck, 
  Compass, 
  ArrowRight,
  ExternalLink,
  Mail,
  Sparkles,
  Newspaper
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații Framer Motion ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 20, rotate: -10 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 14, delay: customDelay },
  }),
};

// ─── Badge Liquid Glass ───────────────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "lime",
  rotateDeg = 0,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "lime" | "pink" | "dark" | "glass";
  rotateDeg?: number;
  delay?: number;
}) {
  const bgStyles = {
    lime: "bg-[#c8f044] text-black font-extrabold shadow-[0_12px_35px_rgba(200,240,68,0.45)] border border-[#e1f88a]",
    pink: "bg-[#ff9e99]/90 backdrop-blur-2xl text-black font-extrabold shadow-[0_12px_35px_rgba(255,158,153,0.35)] border border-[#ffc4c1]",
    dark: "bg-zinc-900/90 backdrop-blur-2xl text-white font-extrabold shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-white/20",
    glass: "bg-white/85 backdrop-blur-2xl text-zinc-950 font-extrabold shadow-[0_12px_35px_rgba(255,255,255,0.4)] border border-white dark:bg-zinc-900/85 dark:text-zinc-100",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [rotateDeg, rotateDeg + 3, rotateDeg] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        className={`px-4 py-2 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Date Structurate SEO (JSON-LD) ───────────────────────────────────────

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://reznex.ro/despre#webpage",
      url: "https://reznex.ro/despre",
      name: "Despre Reznex și Petru Hârjabă – Fondator",
      description:
        "Povestea platformei Reznex și a fondatorului Petru Hârjabă, dezvoltator software și pasionat de sisteme embedded, creatorul ecosistemului Reznex și al asistentului AI Tellnex.",
      mainEntity: { "@id": "https://reznex.ro/despre#founder" },
      about: { "@id": "https://reznex.ro/#organization" },
      inLanguage: "ro-RO",
    },
    {
      "@type": "Person",
      "@id": "https://reznex.ro/despre#founder",
      name: "Petru Hârjabă",
      alternateName: ["Petru Harjaba"],
      givenName: "Petru",
      familyName: "Hârjabă",
      url: "https://reznex.ro/despre",
      image: `https://reznex.ro${FOUNDER_IMAGE_PATH}`,
      jobTitle: "Founder & Software / Embedded Systems Developer",
      description:
        "Petru Hârjabă este un tânăr dezvoltator român originar din Bârlad, fondatorul platformei de electronică și IoT Reznex și creatorul asistentului conversațional AI Tellnex.",
      email: "mailto:petru@reznex.ro",
      nationality: {
        "@type": "Country",
        name: "România",
      },
      birthPlace: {
        "@type": "Place",
        name: "Bârlad, România",
      },
      worksFor: { "@id": "https://reznex.ro/#organization" },
      founder: [
        { "@id": "https://reznex.ro/#organization" },
        {
          "@type": "SoftwareApplication",
          name: "Tellnex",
          url: "https://tellnex.site",
          applicationCategory: "Artificial Intelligence Assistant",
        },
      ],
      knowsAbout: [
        "Embedded Systems",
        "ESP32",
        "Arduino",
        "Raspberry Pi",
        "Internet of Things (IoT)",
        "Electronics & PCB Design",
        "Amateur Radio & RF Communications",
        "Next.js & Web Development",
        "Artificial Intelligence",
        "Cybersecurity",
      ],
      sameAs: [
        "https://www.linkedin.com/in/petru-h/",
        "https://tellnex.site",
        "https://playtech.ro/2026/un-elev-de-16-ani-din-romania-a-creat-tellnex-propriul-asistent-ai-conversational-construit-de-la-zero/",
        "https://ziare.com/tehnologie/licean-roman-chatbot-ai-1997803",
        "https://www.bacau.net/un-elev-de-16-ani-din-bacau-a-lansat-propriul-asistent-ai-proiectul-tellnex-este-deja-online/",
        "https://spinos.ro/are-doar-16-ani-si-a-creat-doua-platforme-tech-povestea-lui-petru-harjaba-adolescentul-din-barlad-care-viseaza-la-cea-mai-mare-comunitate-de-tehnologie-din-romania/",
        "https://vremeanoua.ro/licean-din-barlad-creatorul-unei-platforme-dedicate-pasionatilor-de-electronica-programare-si-tehnologie/",
        "https://embeddednerd.com/reznex-review/",
        "https://webby.ro/reznex-platforma-romaneasca-pentru-electronica-esp-32-si-io-t/",
        "https://fii-informat.ro/reznex-platforma-creata-de-un-tanar-de-16-ani-care-te-ajuta-sa-inveti-electronica-prin-proiecte-practice/",
        "https://newsiasi.ro/reznex-platforma-romaneasca-pentru-o-casa-inteligenta-si-proiecte-de-electronica/",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://reznex.ro/#organization",
      name: "Reznex",
      alternateName: "Reznex Engineering Network",
      url: "https://reznex.ro",
      founder: { "@id": "https://reznex.ro/despre#founder" },
      foundingDate: "2026-07-04",
      email: "contact@reznex.ro",
      description:
        "Platformă și comunitate online gratuită dedicată pasionaților de electronică, sisteme embedded, IoT, programare și radioamatorism din România.",
    },
  ],
};

// ─── Componenta Principală ────────────────────────────────────────────────
export default function AboutPage() {
  const t = useTranslations();
  const VALUES = [
    { Icon: Users, title: t("about.values.community", "Comunitate"), desc: t("about.values.communityDesc", "Mediul în care creatorii se sprijină reciproc.") },
    { Icon: Lightbulb, title: t("about.values.innovation", "Inovație"), desc: t("about.values.innovationDesc", "Experimente tehnice și abordări noi.") },
    { Icon: BookOpen, title: t("about.values.learning", "Învățare"), desc: t("about.values.learningDesc", "Resurse constante pentru evoluție.") },
    { Icon: Heart, title: t("about.values.respect", "Respect"), desc: t("about.values.respectDesc", "Atmosferă civilizată și constructivă.") },
    { Icon: ShieldCheck, title: t("about.values.quality", "Calitate"), desc: t("about.values.qualityDesc", "Standarde ridicate în documentații.") },
    { Icon: Compass, title: t("about.values.simplicity", "Simplitate"), desc: t("about.values.simplicityDesc", "Fără complexitate inutilă în calea creației.") },
  ];

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#c8f044] selection:text-black relative`}>
      {/* Schema.org JSON-LD pentru Google Knowledge Graph & Entity Recognition */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Navbar />
      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6">

        <div className="max-w-5xl mx-auto">
          
          {/* HERO REZNEX */}
          <motion.section initial="hidden" animate="visible" variants={fadeInUp} className="relative mb-12 text-center sm:mb-14">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d9ed9b] dark:border-white/[0.08] bg-white/85 dark:bg-[#18181b] text-[#769b0c] shadow-[0_8px_24px_rgba(118,155,12,0.12)] backdrop-blur-xl"><Compass size={26} /></div>
            <span className="mb-3 block text-xs font-black uppercase tracking-[0.2em] text-[#789a16]">{t("about.reznexEyebrow", "Despre platformă")}</span>
            <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl" style={{ fontFamily: "var(--font-sans)" }}>{t("about.platformTitle", "Reznex aduce ideile tehnice laolaltă.")}</h1>
            <p className="mx-auto max-w-2xl text-sm font-semibold leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">{t("about.platformIntro", "Un spațiu pentru cei pasionați de electronică, programare și tehnologie: înveți, construiești și îți împărtășești proiectele cu o comunitate care înțelege ce faci.")}</p>
          </motion.section>

          {/* POVESTEA REZNEX */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="p-8 sm:p-12 rounded-3xl bg-white/85 dark:bg-[#121215]/85 backdrop-blur-2xl border border-white dark:border-white/[0.08] shadow-[0_15px_45px_rgba(0,0,0,0.03)] dark:shadow-none mb-16 relative"
          >
            <ScatteredGlassBadge variant="lime" className="-top-5 -right-3 sm:right-6" rotateDeg={8} delay={0.2}>
              <Sparkles size={14} /> Open Source
            </ScatteredGlassBadge>

            <span className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-2 block">
              {t("about.reznexWhy", "de ce reznex?")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white mb-4 tracking-tight">
              {t("about.reznexWhyTitle", "we ditched old forums. am construit reznex")}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {t("about.reznexWhyText", "let s be real, forumurile vechi au un UI outdated și sunt greu de navigat. am lansat reznex ca să avem un spațiu clean unde să împărtășim scheme, cod sursă și proiecte fără tot spam-ul ăla obositor. un loc creat de builderi, pentru builderi.")}
            </p>
          </motion.section>

          {/* DESPRE FONDATOR */}
          <motion.section 
            id="petru-harjaba"
            aria-label="Despre Petru Hârjabă"
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeInUp} 
            className="mb-16 flex flex-col items-center gap-6 rounded-3xl border border-white dark:border-white/[0.08] bg-white/80 dark:bg-[#121215]/80 p-6 shadow-[0_15px_45px_rgba(0,0,0,0.04)] dark:shadow-none backdrop-blur-2xl sm:flex-row sm:gap-8 sm:p-8"
          >
            <Image 
              src={FOUNDER_IMAGE_PATH} 
              alt={t("about.founderPhotoAlt", "Petru Hârjabă – fondatorul Reznex și creatorul asistentului AI Tellnex")} 
              width={112} 
              height={112} 
              className="h-24 w-24 shrink-0 rounded-2xl border border-zinc-200 object-cover object-top shadow-sm sm:h-28 sm:w-28 dark:border-white/10" 
            />
            <div className="text-center sm:text-left">
              <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.18em] text-zinc-400">{t("about.founderEyebrow", "Fondatorul Reznex")}</span>
              <h2 className="mb-2 text-xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-2xl">Petru Hârjabă</h2>
              <p className="mb-4 max-w-2xl text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t(
                  "about.founderShortBio",
                  "Sunt dezvoltator software și pasionat de sisteme embedded, originar din Bârlad. Am creat Reznex și asistentul conversațional AI Tellnex din dorința de a construi instrumente moderne și un spațiu practic în care ideile din electronică, ESP32, IoT și programare pot deveni proiecte reale."
                )}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 sm:justify-start">
                <a 
                  href="https://www.linkedin.com/in/petru-h/" 
                  target="_blank" 
                  rel="me noopener noreferrer" 
                  aria-label={t("about.founderLinkedIn", "Profilul lui Petru Hârjabă pe LinkedIn")} 
                  className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-amber-300/80 bg-gradient-to-r from-amber-100 via-orange-100 to-amber-50 px-4 py-2.5 text-[13px] font-semibold text-zinc-900 shadow-[0_5px_16px_rgba(234,138,36,0.14)] transition-[transform,border-color,box-shadow] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-[0_8px_22px_rgba(234,138,36,0.24)] dark:text-zinc-950 dark:border-amber-400/25"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.98V9.02h2.95v9.32ZM6.45 7.75a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.04 10.59h-2.94v-4.53c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61H9.36V9.02h2.82v1.27h.04c.39-.73 1.35-1.51 2.78-1.51 2.98 0 3.53 1.96 3.53 4.5v5.06Z" /></svg>
                  </span>
                  LinkedIn
                  <ExternalLink size={12} className="text-orange-700 dark:text-orange-300" />
                </a>
                <a 
                  href="mailto:petru@reznex.ro" 
                  aria-label={t("about.founderEmail", "Trimite un e-mail către Petru Hârjabă la petru@reznex.ro")} 
                  className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 px-4 py-2.5 text-[13px] font-semibold shadow-sm transition-[transform,background-color,border-color,box-shadow] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-50/80 hover:shadow-md dark:hover:border-amber-400/25 dark:hover:bg-amber-950/30"
                >
                  <Mail size={15} className="text-orange-600 transition-transform duration-300 group-hover:scale-110 dark:text-orange-300" />
                  petru@reznex.ro
                </a>
              </div>
            </div>
          </motion.section>

          {/* BLOC NOU: APARIȚII ÎN MEDIA REZNEX */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-white/85 dark:bg-[#121215]/85 backdrop-blur-2xl border border-white dark:border-white/[0.08] shadow-[0_15px_45px_rgba(0,0,0,0.03)] dark:shadow-none">
              <div className="flex items-center gap-2 mb-2">
                <Newspaper size={18} className="text-[#8cb808]" />
                <span className="text-xs font-black uppercase tracking-widest text-zinc-400 block">
                  Ecosistemul Reznex
                </span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white mb-3 tracking-tight">
                {t("about.mediaTitle", "Apariții în Media - Reznex")}
              </h2>
              <Link href="/media" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:text-blue-300">
                {t("media.aboutLink", "Descoperă partenerii media și toate aparițiile")}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              
              <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 max-w-2xl">
                {t("about.mediaDescription", "Impactul platformei Reznex și misiunea de a aduce o alternativă modernă pentru comunitățile de electroniști și radioamatori din România au atras atenția presei locale și regionale.")}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://vremeanoua.ro/licean-din-barlad-creatorul-unei-platforme-dedicate-pasionatilor-de-electronica-programare-si-tehnologie/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-black transition-all shadow-sm hover:scale-105 border border-zinc-800"
                >
                  <span>Vremea Nouă</span>
                  <ExternalLink size={14} className="text-[#c8f044]" />
                </a>

                <a
                  href="https://spinos.ro/are-doar-16-ani-si-a-creat-doua-platforme-tech-povestea-lui-petru-harjaba-adolescentul-din-barlad-care-viseaza-la-cea-mai-mare-comunitate-de-tehnologie-din-romania/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-black transition-all shadow-sm hover:scale-105 border border-zinc-800"
                >
                  <span>Spinos</span>
                  <ExternalLink size={14} className="text-[#c8f044]" />
                </a>

                <a
                  href="https://embeddednerd.com/reznex-review/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("about.embeddedNerdReview", "Citește articolul despre Reznex pe EmbeddedNerd (se deschide într-o filă nouă)")}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-3 text-xs font-black text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
                >
                  <span>EmbeddedNerd</span>
                  <ExternalLink size={14} className="text-[#c8f044]" aria-hidden="true" />
                </a>
                <a
                  href="https://webby.ro/reznex-platforma-romaneasca-pentru-electronica-esp-32-si-io-t/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("about.webbyArticle", "Citește articolul despre Reznex pe Webby (se deschide într-o filă nouă)")}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-3 text-xs font-black text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
                >
                  <span>Webby</span>
                  <ExternalLink size={14} className="text-[#c8f044]" aria-hidden="true" />
                </a>
                <a
                  href="https://fii-informat.ro/reznex-platforma-creata-de-un-tanar-de-16-ani-care-te-ajuta-sa-inveti-electronica-prin-proiecte-practice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("about.fiiInformatArticle", "Citește articolul despre Reznex pe Fii Informat (se deschide într-o filă nouă)")}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-3 text-xs font-black text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
                >
                  <span>Fii Informat</span>
                  <ExternalLink size={14} className="text-[#c8f044]" aria-hidden="true" />
                </a>
                <a
                  href="https://newsiasi.ro/reznex-platforma-romaneasca-pentru-o-casa-inteligenta-si-proiecte-de-electronica/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("about.newsIasiArticle", "Citește articolul despre Reznex pe News Iași (se deschide într-o filă nouă)")}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-3 text-xs font-black text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
                >
                  <span>News Iași</span>
                  <ExternalLink size={14} className="text-[#c8f044]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.section>

          {/* RECONOAȘTERE ÎN PRESĂ (TELLNEX & PERSONAL) */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <div className="p-8 rounded-3xl bg-zinc-900 text-white border border-zinc-800 shadow-xl">
              <span className="text-xs font-black uppercase tracking-widest text-[#c8f044] mb-2 block">
                {t("about.press", "Presă & Media")}
              </span>
              <h3 className="text-lg sm:text-xl font-black mb-6">
                {t("about.pressPraise", "Apreciat în presa națională.")}
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "Playtech", url: "https://playtech.ro/2026/un-elev-de-16-ani-din-romania-a-creat-tellnex-propriul-asistent-ai-conversational-construit-de-la-zero/" },
                  { name: "Ziare.com", url: "https://ziare.com/tehnologie/licean-roman-chatbot-ai-1997803" },
                  { name: "Bacau.Net", url: "https://www.bacau.net/un-elev-de-16-ani-din-bacau-a-lansat-propriul-asistent-ai-proiectul-tellnex-este-deja-online/" },
                ].map((media) => (
                  <a
                    key={media.name}
                    href={media.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-xs font-black text-zinc-200 transition-colors border border-zinc-700"
                  >
                    <span>{media.name}</span>
                    <ExternalLink size={12} className="text-zinc-400" />
                  </a>
                ))}
              </div>
            </div>
          </motion.section>

          {/* VALORI GRID */}
          <section className="mb-20">
            <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-8 text-center sm:text-left">
              Principiile Reznex
            </h2>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {VALUES.map((v) => (
                <motion.div
                  key={v.title}
                  variants={fadeInUp}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="p-6 rounded-2xl bg-white/85 backdrop-blur-xl border border-zinc-200/80 shadow-sm hover:shadow-md transition-all dark:bg-zinc-900/85 dark:border-white/10"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#c8f044] text-black font-extrabold flex items-center justify-center mb-3">
                    <v.Icon size={18} />
                  </div>
                  <h3 className="text-sm font-black text-zinc-950 mb-1 dark:text-zinc-100">{v.title}</h3>
                  <p className="text-xs font-semibold text-zinc-500 leading-relaxed dark:text-zinc-400">{v.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* CTA FINAL */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-xl mx-auto pt-8"
          >
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white mb-4 tracking-tight">
              {t("about.joinTitle", "Alătură-te comunității.")}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 mb-8">
              {t("about.joinDescription", "Contribuie la dezvoltarea primului ecosistem complet pentru makeri și radioamatori din România.")}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black font-black text-xs sm:text-sm shadow-[0_10px_25px_rgba(200,240,68,0.4)] transition-all hover:scale-105"
            >
              <span>{t("about.explore", "Explorează Platforma")}</span>
              <ArrowRight size={16} className="stroke-[3]" />
            </Link>
          </motion.section>

        </div>
      </main>

      <Footer />
    </div>
  );
}