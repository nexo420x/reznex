"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Clock3, Radio, Waves } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale } from "@/context/LocaleContext";
import { RADIO_COURSE_MODULES, RADIO_LESSON_ICONS, RADIO_PROPAGATION_LESSONS } from "@/data/radio-propagation";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

export default function RadioPropagationCatalog() {
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const totalMinutes = RADIO_PROPAGATION_LESSONS.reduce((total, lesson) => total + lesson.minutes, 0);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#fbfbfd] font-sans text-zinc-950 antialiased selection:bg-[#facc15] selection:text-zinc-950 dark:bg-[#09090b] dark:text-white">
      <Navbar />
      <main>
        <header className="relative isolate overflow-hidden border-b border-zinc-200/70 px-5 pb-16 pt-28 dark:border-white/10 sm:px-8 sm:pb-24 sm:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-36 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.13),transparent_68%)]" />
            <svg viewBox="0 0 700 300" className="absolute -bottom-10 right-0 w-[min(70vw,700px)] text-zinc-400/40 dark:text-zinc-500/30" fill="none">
              {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-20 + i * 15} ${220 - i * 25} C 160 ${40 - i * 8}, 280 ${40 + i * 12}, 370 ${150 + i * 12} S 570 ${250 - i * 15}, 740 ${35 + i * 30}`} stroke="currentColor" strokeWidth="1" />)}
              <circle cx="369" cy="150" r="5" fill="#facc15" />
            </svg>
          </div>
          <div className="mx-auto max-w-[1120px]">
            <Link href="/radio" className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white ${focus}`}>
              <Radio size={16} aria-hidden="true" /> {tr("Reznex Radio", "Reznex Radio")}
            </Link>
            <div className="grid items-end gap-10 pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:pt-14">
              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">{tr(`CURS GRATUIT · ${RADIO_PROPAGATION_LESSONS.length} LECȚII`, `FREE COURSE · ${RADIO_PROPAGATION_LESSONS.length} LESSONS`)}</p>
                <h1 className="max-w-4xl text-[clamp(2.8rem,7vw,5.7rem)] font-bold leading-[0.98] tracking-[-0.055em] [text-wrap:balance]">
                  {tr("Propagarea radio,", "Radio propagation,")}<span className="block text-zinc-400 dark:text-zinc-500">{tr("explicată clar.", "made clear.")}</span>
                </h1>
                <p className="mt-7 max-w-2xl text-[clamp(1.05rem,2vw,1.25rem)] font-medium leading-relaxed text-zinc-600 [text-wrap:pretty] dark:text-zinc-300">
                  {tr("Un curs practic despre drumul semnalului, antene și lucrurile pe care le reglezi pe stație. Pornim de la noțiunile de bază și ajungem la depanarea unei legături reale.", "A practical course on how signals travel, antennas, and the settings you use on a radio. Start with the basics and work up to troubleshooting a real link.")}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/radio/propagare/${RADIO_PROPAGATION_LESSONS[0].slug}`} className={`inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition-[transform,background-color] active:scale-[0.97] dark:bg-white dark:text-zinc-950 ${focus}`}>
                    {tr("Începe cursul", "Start the course")} <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <a href="#traseu" className={`inline-flex min-h-12 items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-6 text-sm font-semibold transition-colors hover:bg-white dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10 ${focus}`}>
                    {tr("Vezi lecțiile", "Browse lessons")} <ArrowDown size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-zinc-200 pt-5 dark:border-white/10 lg:mb-2 lg:border-t-0 lg:pt-0">
                {[
                  { value: String(RADIO_PROPAGATION_LESSONS.length), label: tr("lecții", "lessons"), Icon: BookOpen },
                  { value: "4", label: tr("module", "modules"), Icon: Waves },
                  { value: `${totalMinutes}′`, label: tr("timp de lectură estimat", "estimated reading time"), Icon: Clock3 },
                ].map(({ value, label, Icon }) => <div key={label} className="min-w-0 rounded-2xl bg-[#f1f1f4]/85 p-4 dark:bg-white/[0.06] sm:p-5">
                  <Icon size={17} className="mb-5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  <p className="text-2xl font-bold tracking-tight sm:text-3xl">{value}</p>
                  <p className="mt-1 text-xs font-medium leading-snug text-zinc-500 dark:text-zinc-400">{label}</p>
                </div>)}
              </div>
            </div>
            <p className="mt-12 max-w-3xl border-l-2 border-[#facc15] pl-5 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">
              {tr("Fără promisiuni de rază magică: fiecare explicație separă principiul fizic de condițiile care pot schimba rezultatul în teren.", "No promises of magic range: each lesson separates the physical principle from the conditions that can change the result in the field.")}
            </p>
          </div>
        </header>

        <section id="traseu" className="mx-auto max-w-[1120px] scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">{tr("TRASEUL DE ÎNVĂȚARE", "THE LEARNING PATH")}</p><h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.04em]">{tr("De la undă la legătură.", "From wave to working link.")}</h2></div>
            <p className="max-w-md text-[15px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">{tr("Urmează ordinea propusă sau sari direct la subiectul de care ai nevoie. Fiecare lecție se poate citi separat.", "Follow the suggested order or jump to the topic you need. Each lesson also works on its own.")}</p>
          </div>
          <div className="space-y-14 sm:space-y-20">
            {RADIO_COURSE_MODULES.map((module, moduleIndex) => {
              const lessons = RADIO_PROPAGATION_LESSONS.filter((lesson) => lesson.module === module.id);
              const ModuleIcon = module.icon;
              return <section key={module.id} aria-labelledby={`module-${module.id}`}>
                <div className="mb-5 flex items-start gap-4 border-b border-zinc-200 pb-5 dark:border-white/10 sm:mb-7 sm:items-end sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"><ModuleIcon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                    <div><p className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500 dark:text-zinc-400">{tr("MODUL", "MODULE")} 0{moduleIndex + 1}</p><h3 id={`module-${module.id}`} className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{en ? module.en : module.title}</h3><p className="mt-1 max-w-xl text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">{en ? module.descriptionEn : module.description}</p></div>
                  </div>
                  <span className="hidden shrink-0 text-sm font-semibold text-zinc-500 dark:text-zinc-400 sm:block">{lessons.length} {tr("lecții", "lessons")}</span>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {lessons.map((lesson, index) => {
                    const localized = en ? lesson.english : lesson;
                    const Icon = RADIO_LESSON_ICONS[lesson.icon];
                    return <Link key={lesson.slug} href={`/radio/propagare/${lesson.slug}`} className={`group flex min-h-[220px] flex-col rounded-[26px] border border-zinc-200/80 bg-[#f4f4f6] p-6 transition-[transform,background-color,border-color] duration-200 active:scale-[0.99] active:duration-75 hover:border-zinc-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#121215] dark:hover:border-white/15 dark:hover:bg-[#18181b] sm:p-7 ${focus}`}>
                      <div className="flex items-center justify-between gap-3"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400"><span className="flex size-8 items-center justify-center rounded-full bg-white dark:bg-white/10"><Icon size={16} aria-hidden="true" /></span>{tr("LECȚIA", "LESSON")} {String(index + RADIO_PROPAGATION_LESSONS.filter((item) => RADIO_COURSE_MODULES.findIndex((m) => m.id === item.module) < moduleIndex).length + 1).padStart(2, "0")}</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400"><Clock3 size={13} aria-hidden="true" />{lesson.minutes} {tr("min", "min")}</span></div>
                      <h4 className="mt-6 text-[1.35rem] font-bold leading-tight tracking-[-0.025em] [text-wrap:balance]">{localized.title}</h4>
                      <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]">{localized.takeaway}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-white/10"><span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">{en ? lesson.english.level : lesson.level}</span><span className="inline-flex items-center gap-1 text-sm font-bold">{tr("Deschide lecția", "Open lesson")}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" /></span></div>
                    </Link>;
                  })}
                </div>
              </section>;
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="grid gap-8 rounded-[30px] bg-zinc-950 p-7 text-white dark:bg-[#141416] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-zinc-400">{tr("TEORIE CU SURSE", "SOURCED THEORY")}</p><h2 className="max-w-2xl text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">{tr("Învață principiul. Verifică detaliul actual.", "Learn the principle. Check current details.")}</h2><p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-zinc-400">{tr("Lecțiile indică surse tehnice și oficiale. Valorile de frecvență, tonurile și condițiile de operare pot depinde de repetor, echipament și reglementările în vigoare.", "Lessons point to technical and official sources. Frequencies, tones, and operating conditions can depend on the repeater, equipment, and current regulations.")}</p></div>
            <Link href="/radio/repetoare" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-sm font-bold text-zinc-950 transition-transform active:scale-[0.97] ${focus}`}>{tr("Deschide directorul de repetoare", "Open the repeater directory")}<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#f2f2f4] p-5 text-sm font-medium leading-relaxed text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-300"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /><p>{tr("Cursul este educațional. Pentru emisie, verifică întotdeauna autorizația, planul de bandă, limitele tehnice și manualul echipamentului. Pagina ANCOM rămâne referința pentru documentele curente din România.", "This course is educational. Before transmitting, always check your authorization, band plan, technical limits, and equipment manual. ANCOM remains the reference for current Romanian documents.")} <a className="underline underline-offset-4 hover:text-zinc-950 dark:hover:text-white" href="https://www.ancom.ro/category/autorizare-ro/radioamatori/" target="_blank" rel="noreferrer">ANCOM</a>.</p></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
