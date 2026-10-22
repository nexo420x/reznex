"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight, Radio, ShieldCheck, Zap, FileText } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const button = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors active:bg-yellow-400 ${focus}`;
const surface = "rounded-[2rem] bg-[#f5f5f7] p-6 sm:p-9 dark:bg-[#161619]";
const heading = "text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl";

export default function ExamPreparationPage() {
  const t = useTranslations();
  const [examClass, setExamClass] = useState<"IV" | "III">("IV");
  const [answer, setAnswer] = useState<number | null>(null);
  const modules = [
    { icon: Zap, href: "/pregatire/radiotehnica", title: t("radioPrep.technical", "Înțelege undele."), desc: t("radioPrep.technicalDesc", "De la tensiune și curent la antene, propagare și modulație.") },
    { icon: Radio, href: "/pregatire/cod-q", title: t("radioPrep.operating", "Vorbește pe aceeași frecvență."), desc: t("radioPrep.operatingDesc", "Codul Q, alfabetul fonetic și primii pași într-o legătură radio.") },
    { icon: FileText, href: "/pregatire/legislatie", title: t("radioPrep.rules", "Cunoaște regulile."), desc: t("radioPrep.rulesDesc", "Certificate, autorizații și regulile de utilizare a spectrului radio.") },
    { icon: ShieldCheck, href: "/pregatire/siguranta", title: t("radioPrep.safety", "Construiește în siguranță."), desc: t("radioPrep.safetyDesc", "Protecție electrică, împământare și lucrul cu antene și echipamente RF.") },
  ];
  const paths = [
    { title: t("radioPrep.beginner", "Sunt la început"), desc: t("radioPrep.beginnerDesc", "Înțelege conceptele înainte să memorezi răspunsuri. Începe cu bazele radiotehnicii."), href: "/pregatire/radiotehnica", action: t("radioPrep.firstLesson", "Prima lecție") },
    { title: t("radioPrep.practice", "Vreau să exersez"), desc: t("radioPrep.practiceDesc", "Lucrează pe capitole și citește explicațiile. Revino la lecții când ceva nu este clar."), href: "/pregatire/grile-pe-capitole", action: t("radioPrep.byTopic", "Întrebări pe capitole") },
    { title: t("radioPrep.exam", "Mă pregătesc de examen"), desc: t("radioPrep.examDesc", "Alege simulatorul și verifică-ți cunoștințele. Folosește rezultatul ca reper pentru recapitulare."), href: "#simulare", action: t("radioPrep.chooseExam", "Alege simularea") },
  ];
  const options = [t("radioPrep.option0", "Rezistența se înjumătățește."), t("radioPrep.option1", "Curentul se dublează."), t("radioPrep.option2", "Curentul rămâne neschimbat.")];

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", bounce: 0, duration: 0.35 }}>
      <div className="min-h-screen bg-[#fbfbfd] text-zinc-950 dark:bg-[#09090b] dark:text-white">
        <Navbar />
        <main className="mx-auto max-w-[1120px] px-5 pb-24 sm:px-8">
          <nav aria-label={t("radioPrep.breadcrumb", "Navigare radio")} className="flex items-center gap-2 pt-8 text-xs text-zinc-600 dark:text-zinc-400">
            <Link href="/radio" className={focus}>{t("radioPrep.radio", "Radioamatorism")}</Link><ChevronRight size={13} aria-hidden="true" /><span>{t("radioPrep.preparation", "Pregătire")}</span>
          </nav>
          <section className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em]">{t("radioPrep.eyebrow", "REZNEX · ȘCOALA DE RADIO")}</p>
              <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em] [text-wrap:balance]">{t("radioPrep.hero", "Din curiozitate.")}<br /><span className="text-zinc-500 dark:text-zinc-400">{t("radioPrep.heroAccent", "Pe frecvență.")}</span></h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioPrep.intro", "Descoperă radioamatorismul și pregătește-te pentru examenul ANCOM. Lecții, întrebări explicate și simulări, într-un singur loc.")}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#traseu" className={`${button} bg-[#facc15] text-zinc-950 hover:bg-yellow-400`}>{t("radioPrep.start", "Găsește-ți punctul de start")}<ArrowRight size={17} aria-hidden="true" /></a>
                <a href="#incearca" className={`${button} hover:bg-zinc-100 dark:hover:bg-zinc-800`}>{t("radioPrep.try", "Încearcă o întrebare")}</a>
              </div>
              <p className="mt-5 text-xs text-zinc-500 dark:text-zinc-400">{t("radioPrep.open", "Explorează lecțiile și exercițiul de mai jos fără cont.")}</p>
            </div>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#161619] px-8 py-12 text-white sm:px-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-white/10 p-10"><div className="size-full rounded-full border border-white/10 p-10"><div className="size-full rounded-full border border-white/15" /></div></div>
              <Radio aria-hidden="true" className="relative mb-16 size-10 text-[#facc15]" strokeWidth={1.3} />
              <p className="relative text-xs font-medium uppercase tracking-[0.15em] text-zinc-400">{t("radioPrep.signalLabel", "O pasiune. Mai multe conexiuni.")}</p>
              <p className="relative mt-4 text-4xl font-medium leading-tight tracking-[-0.04em]">{t("radioPrep.signalTitle", "Învață. Experimentează. Comunică.")}</p>
              <div className="mt-10 flex items-end gap-1.5" aria-hidden="true">{[12,20,32,18,42,60,32,20,48,72,44,26,38,56,30,16,24,12].map((height,index) => <div key={index} className="min-w-0 flex-1 rounded-full bg-[#facc15]" style={{ height, opacity: 0.35 + height / 110 }} />)}</div>
              <p className="mt-5 text-sm text-zinc-400">{t("radioPrep.signalDesc", "De la primul circuit la prima conversație radio.")}</p>
            </div>
          </section>
          <section id="traseu" className="scroll-mt-28 py-10">
            <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">{t("radioPrep.pathEyebrow", "Un pas potrivit pentru tine")}</p>
            <h2 className={heading}>{t("radioPrep.pathTitle", "Tu de unde începi?")}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">{paths.map((item,index) => <Link key={item.href} href={item.href} className={`${surface} flex flex-col transition-colors hover:bg-zinc-200/70 dark:hover:bg-zinc-800 ${focus}`}><span className="text-sm text-zinc-500 dark:text-zinc-400">0{index+1}</span><h3 className="mt-8 text-xl font-semibold tracking-tight">{item.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.desc}</p><span className="mt-7 flex items-center gap-2 text-sm font-medium">{item.action}<ArrowRight size={16} aria-hidden="true" /></span></Link>)}</div>
          </section>
          <section id="incearca" className="grid scroll-mt-28 gap-8 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="self-center"><p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">{t("radioPrep.previewLabel", "Un minut de curiozitate")}</p><h2 className={heading}>{t("radioPrep.previewTitle", "Înțelegi mai bine când încerci.")}</h2><p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioPrep.previewDesc", "Un exercițiu de radiotehnică, cu explicație imediată. Nu este o evaluare a pregătirii tale pentru examen.")}</p></div>
            <div className={surface}>
              <fieldset><legend className="mb-6 text-lg font-medium leading-relaxed">{t("radioPrep.question", "La un rezistor cu rezistență constantă, ce se întâmplă cu intensitatea curentului dacă dublezi tensiunea?")}</legend>
                <div className="space-y-3">{options.map((option,index) => <label key={index} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm transition-colors ${answer === index ? "border-zinc-900 bg-white dark:border-zinc-200 dark:bg-zinc-800" : "border-zinc-200 hover:bg-white dark:border-white/15 dark:hover:bg-zinc-800"}`}><input type="radio" name="radio-preview" checked={answer === index} onChange={() => setAnswer(index)} className="size-4 shrink-0 accent-zinc-900 dark:accent-yellow-400" /><span>{option}</span>{answer === index && index === 1 && <Check size={18} className="ml-auto shrink-0" aria-hidden="true" />}</label>)}</div>
              </fieldset>
              <div role="status" aria-live="polite" aria-atomic="true" className="mt-5">{answer !== null && <div className="rounded-2xl bg-white p-5 dark:bg-zinc-900"><p className="font-medium">{answer === 1 ? t("radioPrep.correct", "Exact. Curentul se dublează.") : t("radioPrep.incorrect", "Nu chiar. Urmărește relația dintre mărimi.")}</p><p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioPrep.explanation", "Legea lui Ohm: I = U / R. Dacă R rămâne constantă, dublarea tensiunii U dublează curentul I. De exemplu, la 100 Ω: 5 V înseamnă 50 mA, iar 10 V înseamnă 100 mA.")}</p><Link href="/pregatire/grile-pe-capitole" className={`mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium ${focus}`}>{t("radioPrep.continuePractice", "Continuă cu alte întrebări")}<ArrowRight size={16} aria-hidden="true" /></Link></div>}</div>
            </div>
          </section>
          <section className="py-12"><h2 className={heading}>{t("radioPrep.modulesTitle", "Bazele unei pasiuni de durată.")}</h2><p className="mt-4 text-zinc-600 dark:text-zinc-400">{t("radioPrep.modulesDesc", "Patru teme de explorat. Revino la oricare, în ritmul tău.")}</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{modules.map(({icon: Icon,href,title,desc}) => <Link key={href} href={href} className={`${surface} flex items-start gap-5 transition-colors hover:bg-zinc-200/70 dark:hover:bg-zinc-800 ${focus}`}><Icon size={25} strokeWidth={1.5} className="mt-1 shrink-0" aria-hidden="true" /><div><h3 className="text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{desc}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">{t("radioPrep.readLesson", "Explorează lecția")}<ArrowUpRight size={16} aria-hidden="true" /></span></div></Link>)}</div></section>
          <section id="simulare" className={`${surface} my-12 grid scroll-mt-28 gap-10 lg:grid-cols-2`}>
            <div><p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">{t("radioPrep.examLabel", "Din teorie în practică")}</p><h2 className={heading}>{t("radioPrep.examTitle", "Fă loc următorului pas.")}</h2><p className="mt-5 leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioPrep.examIntro", "Simulările Reznex te ajută să exersezi. Pentru programa, condițiile și calendarul oficial, consultă ANCOM.")}</p></div>
            <div className="self-center">
              <div role="group" aria-label={t("radioPrep.classPicker", "Alege clasa simulatorului")} className="relative flex rounded-full bg-zinc-200/70 p-1.5 dark:bg-zinc-800">
                {(["IV","III"] as const).map(value => <button key={value} type="button" aria-pressed={examClass === value} onClick={() => setExamClass(value)} className={`relative min-h-12 flex-1 rounded-full px-4 text-sm font-medium ${focus}`}>{examClass === value && <motion.span layoutId="exam-class" className="absolute inset-0 rounded-full bg-white shadow-sm dark:bg-zinc-600" />}<span className="relative">{value === "IV" ? t("radioPrep.classIV", "Clasa a IV-a") : t("radioPrep.classIII", "Clasa a III-a")}</span></button>)}
              </div>
              <div className="mt-6" aria-live="polite"><h3 className="text-xl font-semibold">{examClass === "IV" ? t("radioPrep.entryTitle", "Începe cu simulatorul clasei a IV-a.") : t("radioPrep.noviceTitle", "Explorează simulatorul clasei a III-a.")}</h3><p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{examClass === "IV" ? t("radioPrep.entryDesc", "Exersează siguranța, procedurile de operare și reglementările.") : t("radioPrep.noviceDesc", "Include și pregătire tehnică. Recapitulează circuitele, propagarea și antenele.")}</p></div>
              <Link href={examClass === "IV" ? "/pregatire/simulare/clasa-4" : "/pregatire/simulare"} className={`${button} mt-6 w-full bg-[#facc15] text-zinc-950 hover:bg-yellow-400`}>{t("radioPrep.launch", "Deschide simulatorul")}<ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/pregatire/ghid-ancom" className={`mt-3 flex min-h-12 items-center justify-center gap-2 text-sm font-medium ${focus}`}>{t("radioPrep.registration", "Cum mă înscriu la examen?")}<ChevronRight size={16} aria-hidden="true" /></Link>
            </div>
          </section>
          <section className="py-12"><h2 className={heading}>{t("radioPrep.beyondTitle", "Mai mult decât un examen.")}</h2><p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">{t("radioPrep.beyondDesc", "Descoperă ce construiește comunitatea și cum arată radioamatorismul în practică.")}</p><div className="mt-7 flex flex-wrap gap-3">{[{href:"/antene",label:t("radioPrep.antennas", "Antenele comunității")},{href:"/radio/repetoare",label:t("radioPrep.repeaters", "Explorează repetoarele")},{href:"/radio",label:t("radioPrep.tools", "Unelte și proiecte radio")}].map(item => <Link key={item.href} href={item.href} className={`${button} bg-[#f5f5f7] hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700`}>{item.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div></section>
          <aside className="mt-8 flex items-start gap-3 border-t border-zinc-200 pt-7 text-sm leading-relaxed text-zinc-600 dark:border-white/10 dark:text-zinc-400"><BookOpen size={20} className="mt-1 shrink-0" aria-hidden="true" /><p>{t("radioPrep.sourceNote", "Reznex este o platformă independentă de învățare, neafiliată ANCOM. Exercițiile sunt pentru pregătire; sursa oficială pentru programă și înscriere rămâne ANCOM.")} <a href="https://www.ancom.ro/category/autorizare-ro/radioamatori/" target="_blank" rel="noopener noreferrer" className={`font-medium underline underline-offset-4 ${focus}`}>{t("radioPrep.official", "Resurse oficiale ANCOM (filă nouă)")}</a></p></aside>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
