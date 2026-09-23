"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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
  Cpu,
  Sparkles,
  MapPin,
  Calendar,
  Code,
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

// ─── Background Subtil Reznex ──────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.05, 1] }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.02] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Logo Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#c8f044]/10 blur-[180px] rounded-full" />
    </div>
  );
}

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
    glass: "bg-white/85 backdrop-blur-2xl text-zinc-950 font-extrabold shadow-[0_12px_35px_rgba(255,255,255,0.4)] border border-white",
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

// ─── Componenta Principală ────────────────────────────────────────────────
function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Petru Hârjabă",
    "birthDate": "2009-10-17",
    "gender": "Male",
    "nationality": {
      "@type": "Country",
      "name": "România"
    },
    "birthPlace": {
      "@type": "Place",
      "name": "Bârlad, România"
    },
    "jobTitle": "Independent Full-Stack Software & Hardware Engineer",
    "description": "Founder of Reznex and Tellnex. Independent developer specializing in Next.js, React, ESP32 microcontrollers, and conversational AI product engineering.",
    "url": "https://reznex.ro",
    "sameAs": [
      "https://linkedin.com",
      "https://reznex.ro",
      "https://reznex.ro",
      "https://playtech.ro",
      "https://ziare.com",
      "https://bacau.net"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "email": "contact@reznex.ro",
        "contactType": "technical support",
        "availableLanguage": ["Romanian", "English"]
      },
      {
        "@type": "ContactPoint",
        "email": "tellnex.contact@gmail.com",
        "contactType": "product inquiries",
        "availableLanguage": ["Romanian", "English"]
      }
    ],
    "brand": [
      {
        "@type": "Brand",
        "name": "Reznex",
        "url": "https://reznex.ro",
        "description": "Full-scale engineering platform and open-source community for Romanian makers and radio amateurs featuring 50+ technical pages."
      },
      {
        "@type": "Brand",
        "name": "Tellnex",
        "url": "https://tellnex.site",
        "description": "Context-aware conversational Artificial Intelligence platform built from scratch."
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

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
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative`}>
      <ReznexBackgroundLogo />
      
      {/* INJECTARE DATE STRUCTURATE PENTRU ROBOȚII GOOGLE ȘI AI */}
      <StructuredData />
      
      <Navbar />
      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6">

        <div className="max-w-5xl mx-auto">
          
          {/* HERO SECTION */}
          <motion.section 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center relative mb-20"
          >
            {/* Imagine Avatar */}
            <div className="relative mx-auto mb-6 h-44 w-44 sm:h-48 sm:w-48">
              <Image
                src="/petru2.png"
                alt="Petru Hârjabă"
                width={192}
                height={192}
                priority
                className="h-full w-full rounded-full border-4 border-white bg-white object-cover object-top shadow-[0_15px_35px_rgba(0,0,0,0.08)] transition-transform duration-500 hover:scale-105"
              />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 mb-3" style={{ fontFamily: "var(--font-sans)" }}>
              {t("about.greeting", "Salut! Sunt Petru Hârjabă.")}
            </h1>

            <p className="text-sm sm:text-base font-bold text-zinc-600 mb-4">
              {t("about.role", "Fondator Reznex & Tellnex")}
            </p>

            {/* Badges rapide */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-extrabold text-zinc-800 shadow-sm">
                <MapPin size={13} className="text-rose-500" /> {t("about.location", "Municipiul Bârlad")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-extrabold text-zinc-800 shadow-sm">
                <Calendar size={13} className="text-amber-500" /> {t("about.age", "16 Ani")}
              </span>
              <a
                href="https://www.linkedin.com/in/petru-h/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0a66c2] text-white text-xs font-extrabold shadow-sm hover:opacity-90 transition-opacity"
              >
                LinkedIn
              </a>
            </div>

            <p className="max-w-xl mx-auto text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed italic">
              {t("about.bio", "„Născut în Municipiul Bârlad, pasionat de inginerie, electronica și electricitate. Demonstrez că vârsta este doar un număr atunci când construiești din pasiune.”")}
            </p>
          </motion.section>

          {/* GRID CINE SUNT & TELLNEX */}
          <section className="grid md:grid-cols-12 gap-6 mb-16 items-stretch">
            
            {/* Card Despre Mine */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:col-span-7 p-8 sm:p-10 rounded-3xl bg-white/85 backdrop-blur-2xl border border-white text-zinc-950 shadow-[0_15px_45px_rgba(0,0,0,0.03)] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-3 block">
                  {t("about.whoAmI", "Cine sunt?")}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-950 mb-4 tracking-tight">
                  {t("about.whoAmITitle", "Construiesc tehnologie direct din practică.")}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed mb-4">
                  {t("about.whoAmISubtitle", "Mă fascinează tot ce ține de circuite electronice, unde radio, rețelistică și software. În loc de teorie seacă, prefer să învăț construind soluții funcționale și tangibile. simple as that.")}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center gap-2 text-xs font-black text-zinc-900">
                <Code size={16} className="text-[#c8f044]" /> {t("about.softwareHardware", "Software & Hardware Engineering")}
              </div>
            </motion.div>

            {/* Card Tellnex */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:col-span-5 p-8 sm:p-10 rounded-3xl bg-[#18181b] text-white border border-zinc-800 shadow-2xl flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#c8f044]/15 blur-[80px] rounded-full pointer-events-none" />

              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#c8f044] text-black font-extrabold flex items-center justify-center mb-4">
                  <Cpu size={20} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-[#c8f044] mb-1 block">
                  {t("about.aiProject", "Proiect AI Personal")}
                </span>
                <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                  Tellnex <span className="text-[10px] bg-zinc-800 text-zinc-300 font-bold px-2 py-0.5 rounded-full border border-zinc-700">Martie 2026</span>
                </h3>
                <p className="text-xs font-semibold text-zinc-400 leading-relaxed mb-6">
                  {t("about.tellnexDescription", "Asistentul AI creat integral de mine, o aplicație practică prin care explorez inteligența artificială și produsele digitale moderne.")}
                </p>
              </div>

              <a
                href="https://tellnex.site"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-black text-xs hover:bg-zinc-200 transition-colors shadow-md w-fit"
              >
                <span>{t("about.visitTellnex", "Vizitează Tellnex")}</span>
                <ExternalLink size={14} />
              </a>
            </motion.div>
          </section>

          {/* POVESTEA REZNEX */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="p-8 sm:p-12 rounded-3xl bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] mb-16 relative"
          >
            <ScatteredGlassBadge variant="lime" className="-top-5 -right-3 sm:right-6" rotateDeg={8} delay={0.2}>
              <Sparkles size={14} /> Open Source
            </ScatteredGlassBadge>

            <span className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-2 block">
              {t("about.reznexWhy", "de ce reznex?")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mb-4 tracking-tight">
              {t("about.reznexWhyTitle", "we ditched old forums. am construit reznex")}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed max-w-3xl">
              {t("about.reznexWhyText", "let s be real, forumurile vechi au un UI outdated și sunt greu de navigat. am lansat reznex ca să avem un spațiu clean unde să împărtășim scheme, cod sursă și proiecte fără tot spam-ul ăla obositor. un loc creat de builderi, pentru builderi.")}
            </p>
          </motion.section>

        {/* BLOC NOU: APARIȚII ÎN MEDIA REZNEX */}
<motion.section 
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeInUp}
  className="mb-16"
>
  <div className="p-8 sm:p-10 rounded-3xl bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)]">
    <div className="flex items-center gap-2 mb-2">
      <Newspaper size={18} className="text-[#8cb808]" />
      <span className="text-xs font-black uppercase tracking-widest text-zinc-400 block">
        Ecosistemul Reznex
      </span>
    </div>
    
    <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mb-3 tracking-tight">
      {t("about.mediaTitle", "Apariții în Media - Reznex")}
    </h2>
    
    <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed mb-6 max-w-2xl">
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
                  className="p-6 rounded-2xl bg-white/85 backdrop-blur-xl border border-zinc-200/80 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#c8f044] text-black font-extrabold flex items-center justify-center mb-3">
                    <v.Icon size={18} />
                  </div>
                  <h3 className="text-sm font-black text-zinc-950 mb-1">{v.title}</h3>
                  <p className="text-xs font-semibold text-zinc-500 leading-relaxed">{v.desc}</p>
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
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mb-4 tracking-tight">
              {t("about.joinTitle", "Alătură-te comunității.")}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-zinc-600 mb-8">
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