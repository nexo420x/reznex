"use client";

import Link from "next/link";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Antenna, BookOpen, Calculator, Cpu, MapPin, Radio, RadioReceiver } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const BUTTON = `inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium transition-colors active:bg-yellow-400 ${FOCUS}`;
const SURFACE = "rounded-[2rem] bg-[#f5f5f7] dark:bg-[#161619] dark:ring-1 dark:ring-inset dark:ring-white/[0.08]";
const H2 = "text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]";

/** Decorative receiver illustration, not a live signal or operating control. */
function Receiver() {
  return (
    <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className="h-auto w-full text-zinc-900 dark:text-zinc-200">
      <defs>
        <linearGradient id="radio-metal" x1="100" y1="110" x2="540" y2="350" gradientUnits="userSpaceOnUse">
          <stop stopColor="#71717a" /><stop offset=".45" stopColor="#27272a" /><stop offset="1" stopColor="#18181b" />
        </linearGradient>
        <linearGradient id="radio-dial" x1="453" y1="202" x2="529" y2="288" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d4d4d8" /><stop offset=".5" stopColor="#71717a" /><stop offset="1" stopColor="#3f3f46" />
        </linearGradient>
      </defs>
      <ellipse cx="322" cy="352" rx="224" ry="15" fill="currentColor" opacity=".06" />
      <path d="M493 139 551 29" stroke="#a1a1aa" strokeWidth="7" strokeLinecap="round" />
      <path d="m499 125 52-96" stroke="#e4e4e7" strokeWidth="2" strokeLinecap="round" />
      <path d="M100 159a25 25 0 0 1 25-25h398a25 25 0 0 1 25 25v154a25 25 0 0 1-25 25H125a25 25 0 0 1-25-25Z" fill="url(#radio-metal)" stroke="#71717a" />
      <rect x="115" y="149" width="418" height="174" rx="17" fill="#202023" stroke="#52525b" />
      <rect x="139" y="171" width="270" height="104" rx="9" fill="#09090b" stroke="#3f3f46" />
      {[190,215,240,260].map(y => <path key={y} d={`M153 ${y}H396`} stroke="#27272a" />)}
      {[175,215,255,295,335,375].map(x => <path key={x} d={`M${x} 182V260`} stroke="#27272a" />)}
      <path d="m153 245 22-3 15 2 12-8 12 4 15-12 10 9 11-38 9 43 10-14 11 8 12-7 12 15 12-6 14 5 11-17 12 14 14-4 15 7 17-3" stroke="#facc15" strokeWidth="2" strokeLinejoin="round" />
      <path d="M249 182v79" stroke="#facc15" strokeOpacity=".3" strokeDasharray="3 5" />
      <circle cx="477" cy="225" r="43" fill="#09090b" stroke="#52525b" />
      <circle cx="477" cy="225" r="35" fill="url(#radio-dial)" stroke="#a1a1aa" />
      <circle cx="477" cy="225" r="28" fill="#27272a" stroke="#52525b" />
      <path d="m477 203 0-6" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
      {[152,177,202,227].map(x => <rect key={x} x={x} y="291" width="14" height="7" rx="3.5" fill="#52525b" />)}
      <circle cx="387" cy="295" r="5" fill="#facc15" />
      <path d="M442 286h68m-68 7h68m-68 7h68" stroke="#52525b" strokeLinecap="round" />
      <path d="M145 338v7m353-7v7" stroke="#3f3f46" strokeWidth="18" strokeLinecap="round" />
      <path d="M151 111c70-52 159-52 229 0M185 87c49-33 111-33 161 0" stroke="currentColor" strokeOpacity=".12" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function RadioHubPage() {
  const t = useTranslations();
  const reducedMotion = useReducedMotion();
  const resources = [
    { icon: Calculator, number: "01", tag: "HF · VHF · UHF", title: t("radioHub.calc", "O antenă bună începe cu un calcul."), desc: t("radioHub.calcDesc", "Dimensionează dipoli, Yagi, Slim Jim și J-Pole. Transformă frecvența de lucru într-un punct de plecare pentru construcție."), href: "/radio/calculator-antene", action: t("radioHub.calcAction", "Deschide calculatorul") },
    { icon: RadioReceiver, number: "02", tag: "SDR", title: t("radioHub.sdr", "Descoperă ce nu se vede."), desc: t("radioHub.sdrDesc", "Explorează recepția radio cu RTL-SDR. Înțelege echipamentele, semnalele și instrumentele de decodare."), href: "/radio/rtl-sdr", action: t("radioHub.sdrAction", "Explorează ghidul SDR") },
    { icon: Cpu, number: "03", tag: "ESP32 · LoRa · Arduino", title: t("radioHub.build", "Idei care prind semnal."), desc: t("radioHub.buildDesc", "Conectează radiofrecvența cu microcontrolerele. Explorează proiecte DIY, noduri LoRa și experimente cu ESP32."), href: "/radio/proiecte-esp32", action: t("radioHub.buildAction", "Descoperă proiectele") },
    { icon: MapPin, number: "04", tag: t("radioHub.romania", "ROMÂNIA"), title: t("radioHub.map", "Găsește următoarea conexiune."), desc: t("radioHub.mapDesc", "Explorează harta repetoarelor și consultă frecvențele, subtonurile și modurile de lucru din director."), href: "/radio/repetoare", action: t("radioHub.mapAction", "Deschide harta") },
  ];

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", bounce: 0, duration: 0.35 }}>
      <div className="min-h-screen bg-[#fbfbfd] font-sans text-zinc-950 antialiased selection:bg-yellow-200 selection:text-zinc-950 dark:bg-[#09090b] dark:text-white">
        <Navbar />
        <main className="mx-auto w-full max-w-[1120px] px-5 pb-24 sm:px-8">
          <section className="grid items-center gap-2 pb-10 pt-14 sm:pb-16 sm:pt-20 lg:grid-cols-[1fr_1fr] lg:gap-6">
            <div className="relative z-10">
              <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"><Radio size={16} strokeWidth={1.5} aria-hidden="true" />{t("radioHub.eyebrow", "REZNEX RADIO")}</p>
              <h1 className="text-[clamp(3rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em]">{t("radioHub.hero", "O lume întreagă.")}<br /><span className="text-zinc-500 dark:text-zinc-400">{t("radioHub.heroAccent", "Pe frecvența ta.")}</span></h1>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioHub.intro", "Ascultă, învață și construiește. Locul tău pentru radioamatorism, antene, SDR și proiecte care conectează oameni.")}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#exploreaza" className={`${BUTTON} bg-[#facc15] text-zinc-950 hover:bg-[#eab308]`}>{t("radioHub.explore", "Explorează radio")}<ArrowRight size={17} aria-hidden="true" /></a>
                <Link href="/radio/licenta-ancom" className={`${BUTTON} hover:bg-zinc-100 dark:hover:bg-zinc-800`}>{t("radioHub.start", "Sunt la început")}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="relative -mx-4 sm:mx-0">
              <Receiver />
              <p className="-mt-4 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">{t("radioHub.caption", "Curiozitatea este cel mai bun receptor.")}</p>
            </div>
          </section>

          <nav aria-label={t("radioHub.navigation", "Explorează resursele radio")} className="flex flex-wrap gap-x-6 gap-y-1 border-y border-zinc-200 py-4 text-sm dark:border-white/10 sm:gap-x-9">
            {[{href:"#exploreaza",label:t("radioHub.tools", "Unelte și ghiduri")},{href:"#scoala-radio",label:t("radioHub.school", "Școala de radio")},{href:"#comunitate",label:t("radioHub.community", "Comunitate")},{href:"#asculta",label:t("radioHub.listen", "Ascultă online")}].map(item => <a key={item.href} href={item.href} className={`inline-flex min-h-11 items-center text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white ${FOCUS}`}>{item.label}</a>)}
          </nav>

          <section id="exploreaza" className="scroll-mt-28 py-16 sm:py-20">
            <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><h2 className={H2}>{t("radioHub.resourcesTitle", "Mai puțină căutare.")}<br /><span className="text-zinc-500 dark:text-zinc-400">{t("radioHub.resourcesAccent", "Mai multă explorare.")}</span></h2><p className="max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioHub.resourcesDesc", "De la prima recepție la antena construită de tine. Alege ce vrei să descoperi.")}</p></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {resources.map(({icon: Icon,...item}) => <motion.article key={item.href} whileHover={reducedMotion ? undefined : {y:-4}} className={`${SURFACE} flex flex-col p-7 sm:p-9`}>
                <div className="mb-10 flex items-center justify-between"><Icon size={28} strokeWidth={1.35} aria-hidden="true" /><span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{item.number}</span></div>
                <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{item.tag}</p>
                <h3 className="max-w-sm text-[28px] font-semibold leading-[1.13] tracking-[-0.03em]">{item.title}</h3>
                <p className="mb-8 mt-4 max-w-md flex-1 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{item.desc}</p>
                <Link href={item.href} className={`inline-flex min-h-11 items-center justify-between gap-4 text-sm font-medium ${FOCUS}`}>{item.action}<span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white dark:bg-zinc-800"><ArrowUpRight size={18} aria-hidden="true" /></span></Link>
              </motion.article>)}
            </div>
          </section>

          <section id="scoala-radio" className="relative grid scroll-mt-28 gap-10 overflow-hidden rounded-[2rem] bg-[#161619] p-8 text-white sm:rounded-[2.5rem] sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:p-14">
            <div className="relative z-10"><p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-400"><BookOpen size={16} aria-hidden="true" />{t("radioHub.school", "Școala de radio")}</p><h2 className={H2}>{t("radioHub.schoolTitle", "Primul pas spre") }<br /><span className="text-zinc-400">{t("radioHub.schoolAccent", "prima ta legătură.")}</span></h2><p className="mt-5 max-w-lg text-[17px] leading-relaxed text-zinc-400">{t("radioHub.schoolDesc", "Înțelege bazele, exersează cu explicații și pregătește-te pentru examenul ANCOM. Un traseu clar, în ritmul tău.")}</p><div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link href="/radio/propagare" className={`${BUTTON} w-full bg-[#facc15] text-zinc-950 hover:bg-[#eab308] sm:w-auto`}>{t("radioHub.propagation", "Învață propagarea radio")}<ArrowRight size={17} aria-hidden="true" /></Link><Link href="/radio/licenta-ancom" className={`${BUTTON} w-full border border-white/15 text-white hover:bg-white/10 sm:w-auto`}>{t("radioHub.schoolAction", "Intră în școala de radio")}<ArrowUpRight size={16} aria-hidden="true" /></Link></div></div>
            <div className="relative flex flex-col justify-center gap-0 border-t border-white/10 pt-6 lg:border-t-0 lg:pt-0">
              {[t("radioHub.step1", "Înțelege conceptele"),t("radioHub.step2", "Exersează pe capitole"),t("radioHub.step3", "Încearcă o simulare")].map((step,i)=><div key={step} className="flex items-center gap-4 border-b border-white/10 py-6 last:border-0"><span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs text-zinc-400">0{i+1}</span><span className="text-base font-medium">{step}</span></div>)}
            </div>
          </section>

          <section id="comunitate" className="grid scroll-mt-28 items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16">
            <div className={`${SURFACE} relative flex min-h-72 items-center justify-center overflow-hidden p-10 sm:min-h-96`}>
              <svg viewBox="0 0 400 290" fill="none" aria-hidden="true" className="w-full max-w-sm text-zinc-800 dark:text-zinc-300">
                <path d="M20 250h360M200 50v200m-66 0 66-116 66 116m-105-48h78m-55-41h32M155 91l90-30m-120 5 150-50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M145 116a78 78 0 0 1 0-99m110 99a78 78 0 0 0 0-99M118 136a110 110 0 0 1-20-105m184 105a110 110 0 0 0 20-105" stroke="currentColor" strokeOpacity=".15" strokeWidth="2" />
                <circle cx="200" cy="75" r="7" fill="#facc15" />
                <path d="M40 250v-25h38v25m244 0v-38h38v38" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" />
              </svg>
            </div>
            <div><p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"><Antenna size={16} aria-hidden="true" />{t("radioHub.communityLabel", "CONSTRUIT DE COMUNITATE")}</p><h2 className={H2}>{t("radioHub.communityTitle", "Antene reale.")}<br /><span className="text-zinc-500 dark:text-zinc-400">{t("radioHub.communityAccent", "Idei pentru ale tale.")}</span></h2><p className="mt-5 text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioHub.communityDesc", "Descoperă antene, stații și experimente RF documentate de comunitate. Inspiră-te din construcțiile celorlalți sau împărtășește propriul proiect.")}</p><Link href="/antene" className={`${BUTTON} mt-7 bg-[#f5f5f7] hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700`}>{t("radioHub.communityAction", "Explorează antenele")}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
          </section>

          <section id="asculta" className={`${SURFACE} flex scroll-mt-28 flex-col gap-7 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between`}>
            <div className="max-w-xl"><p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">WEBSDR</p><h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{t("radioHub.listenTitle", "Prima recepție? Direct din browser.")}</h2><p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioHub.listenDesc", "Descoperă receptoare online în directorul WebSDR. Alege o stație și explorează benzile, fără un receptor propriu.")}</p></div>
            <a href="http://websdr.org/" target="_blank" rel="noopener noreferrer" className={`${BUTTON} shrink-0 bg-white hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700`}>{t("radioHub.listenAction", "Deschide WebSDR")}<ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">{t("radioHub.newTab", "(site extern, filă nouă)")}</span></a>
          </section>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
