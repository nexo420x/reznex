"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, CircleHelp, Clock3, ExternalLink, Lightbulb, ListChecks, Radio, RotateCcw, XCircle } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale } from "@/context/LocaleContext";
import { RADIO_COURSE_MODULES, RADIO_LESSON_ICONS, RADIO_PROPAGATION_CHECKS, RADIO_PROPAGATION_LESSONS, RADIO_PROPAGATION_PRACTICE, type RadioPropagationLesson } from "@/data/radio-propagation";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

export default function RadioPropagationLessonView({ lesson }: { lesson: RadioPropagationLesson }) {
  const { locale } = useLocale();
  const en = locale === "en";
  const localized = en ? lesson.english : lesson;
  const check = RADIO_PROPAGATION_CHECKS[lesson.slug];
  const checkCopy = en ? check.english : check;
  const practice = RADIO_PROPAGATION_PRACTICE[lesson.slug];
  const practiceCopy = en ? practice.english : practice;
  const index = RADIO_PROPAGATION_LESSONS.findIndex((item) => item.slug === lesson.slug);
  const moduleTitle = en ? lesson.english.moduleTitle : RADIO_COURSE_MODULES.find((module) => module.id === lesson.module)?.title ?? "";
  const previous = index > 0 ? RADIO_PROPAGATION_LESSONS[index - 1] : null;
  const next = index < RADIO_PROPAGATION_LESSONS.length - 1 ? RADIO_PROPAGATION_LESSONS[index + 1] : null;
  const tr = (ro: string, english: string) => en ? english : ro;
  const Icon = RADIO_LESSON_ICONS[lesson.icon];
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#fbfbfd] font-sans text-zinc-950 antialiased selection:bg-[#facc15] selection:text-zinc-950 dark:bg-[#09090b] dark:text-white">
      <Navbar />
      <main className="mx-auto w-full max-w-[1120px] px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link href="/radio/propagare" className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white ${focus}`}><ArrowLeft size={16} aria-hidden="true" />{tr("Toate lecțiile", "All lessons")}</Link>
          <p className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500 dark:text-zinc-400">{moduleTitle}</p>
        </div>

        <article>
          <header className="relative overflow-hidden rounded-[30px] bg-[#f0f0f3] p-6 dark:bg-[#141416] sm:rounded-[38px] sm:p-10 lg:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.18),transparent_68%)]" />
            <div className="relative max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-white text-zinc-950 dark:bg-white/10 dark:text-white"><Icon size={18} aria-hidden="true" /></span>
                <span>{tr("LECȚIA", "LESSON")} {String(index + 1).padStart(2, "0")} / {String(RADIO_PROPAGATION_LESSONS.length).padStart(2, "0")}</span>
                <span aria-hidden="true">·</span><span>{en ? lesson.english.level : lesson.level}</span>
                <span aria-hidden="true">·</span><span className="inline-flex items-center gap-1"><Clock3 size={13} aria-hidden="true" />{lesson.minutes} {tr("min de citit", "min read")}</span>
              </div>
              <h1 className="mt-8 max-w-4xl text-[clamp(2.4rem,6vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.05em] [text-wrap:balance]">{localized.title}</h1>
              <p className="mt-5 max-w-3xl text-[clamp(1.05rem,2vw,1.25rem)] font-medium leading-relaxed text-zinc-600 [text-wrap:pretty] dark:text-zinc-300">{localized.subtitle}</p>
              <div className="mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-white/80 bg-white/80 p-4 dark:border-white/10 dark:bg-black/20 sm:p-5">
                <Lightbulb size={19} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
                <p className="text-sm font-semibold leading-relaxed sm:text-[15px]">{localized.takeaway}</p>
              </div>
              <div className="mt-7 h-1.5 max-w-3xl overflow-hidden rounded-full bg-zinc-300/70 dark:bg-white/10" role="progressbar" aria-label={tr("Progresul cursului", "Course progress")} aria-valuemin={1} aria-valuemax={RADIO_PROPAGATION_LESSONS.length} aria-valuenow={index + 1}>
                <div className="h-full rounded-full bg-[#eab308] transition-[width] duration-300" style={{ width: `${((index + 1) / RADIO_PROPAGATION_LESSONS.length) * 100}%` }} />
              </div>
            </div>
          </header>

          <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
            <div className="min-w-0">
              <div className="max-w-[46rem] space-y-10 sm:space-y-12">
                {localized.blocks.map((block, blockIndex) => <section key={block.title} className="scroll-mt-28">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-xs font-bold text-white dark:bg-white dark:text-zinc-950">{blockIndex + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xl font-bold leading-tight tracking-[-0.025em] sm:text-2xl">{block.title}</h2>
                      <p className="mt-4 text-[16px] font-medium leading-[1.78] text-zinc-700 [text-wrap:pretty] dark:text-zinc-300">{block.body}</p>
                      {block.bullets && <ul className="mt-4 space-y-3">{block.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-[15px] font-medium leading-relaxed text-zinc-700 dark:text-zinc-300"><Check size={17} className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /><span>{bullet}</span></li>)}</ul>}
                    </div>
                  </div>
                  </section>)}
              </div>

              <aside className="mt-12 rounded-[26px] border border-amber-200/80 bg-amber-50/80 p-5 dark:border-amber-400/15 dark:bg-amber-950/20 sm:p-7">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-300"><Lightbulb size={16} aria-hidden="true" />{localized.example.title}</p>
                <p className="mt-3 text-[15px] font-medium leading-[1.7] text-amber-950 dark:text-amber-100">{localized.example.body}</p>
              </aside>

              <section className="mt-8 rounded-[26px] border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-[#121215] sm:p-7" aria-labelledby="check-title">
                <h2 id="check-title" className="flex items-center gap-2 text-lg font-bold tracking-tight"><CircleHelp size={19} aria-hidden="true" />{tr("Verifică ce ai înțeles", "Check your understanding")}</h2>
                <p className="mt-4 text-[15px] font-semibold leading-relaxed">{checkCopy.question}</p>
                <div className="mt-4 space-y-2" role="group" aria-label={tr("Alege un răspuns", "Choose an answer")}>
                  {checkCopy.options.map((option, answerIndex) => {
                    const isSelected = selectedAnswer === answerIndex;
                    const isCorrectAnswer = selectedAnswer !== null && answerIndex === check.answerIndex;
                    const isWrongSelection = isSelected && answerIndex !== check.answerIndex;
                    return <button key={option} type="button" aria-pressed={isSelected} onClick={() => setSelectedAnswer(answerIndex)} className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold leading-relaxed transition-colors active:bg-zinc-100 dark:active:bg-white/10 ${isCorrectAnswer ? "border-emerald-500/50 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100" : isWrongSelection ? "border-rose-500/50 bg-rose-50 text-rose-950 dark:bg-rose-950/30 dark:text-rose-100" : "border-zinc-200 bg-[#fafafa] hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"} ${focus}`}>
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-current/30 text-xs">{String.fromCharCode(65 + answerIndex)}</span>{option}
                    </button>;
                  })}
                </div>
                {selectedAnswer !== null && <div className="mt-4 rounded-2xl bg-[#f1f1f4] p-4 dark:bg-white/[0.05]" role="status" aria-live="polite">
                  <p className={`flex items-center gap-2 text-sm font-bold ${selectedAnswer === check.answerIndex ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
                    {selectedAnswer === check.answerIndex ? <CheckCircle2 size={17} aria-hidden="true" /> : <XCircle size={17} aria-hidden="true" />}
                    {selectedAnswer === check.answerIndex ? tr("Corect", "Correct") : tr("Nu chiar - încearcă din nou sau consultă explicația.", "Not quite - try again or read the explanation.")}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">{checkCopy.explanation}</p>
                  <button type="button" onClick={() => setSelectedAnswer(null)} className={`mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold underline underline-offset-4 ${focus}`}><RotateCcw size={14} aria-hidden="true" />{tr("Resetează răspunsul", "Reset answer")}</button>
                </div>}
              </section>

              <section className="mt-10 rounded-[26px] bg-[#f0f0f3] p-5 dark:bg-[#141416] sm:p-7" aria-labelledby="recap-title">
                <h2 id="recap-title" className="flex items-center gap-2 text-lg font-bold tracking-tight"><ListChecks size={19} aria-hidden="true" />{tr("Ce să reții", "What to remember")}</h2>
                <ul className="mt-5 space-y-3">{localized.recap.map((point) => <li key={point} className="flex gap-3 text-sm font-semibold leading-relaxed text-zinc-700 dark:text-zinc-300"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /><span>{point}</span></li>)}</ul>
              </section>

              <section className="mt-8 rounded-[26px] border border-sky-200/80 bg-sky-50/80 p-5 dark:border-sky-400/15 dark:bg-sky-950/20 sm:p-7" aria-labelledby="practice-title">
                <h2 id="practice-title" className="flex items-center gap-2 text-lg font-bold tracking-tight"><Radio size={19} aria-hidden="true" />{practiceCopy.title}</h2>
                <ol className="mt-4 space-y-3">{practiceCopy.steps.map((step, stepIndex) => <li key={step} className="flex gap-3 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-zinc-800 dark:bg-white/10 dark:text-white">{stepIndex + 1}</span><span>{step}</span></li>)}</ol>
                <p className="mt-5 rounded-2xl bg-white/80 p-4 text-sm font-semibold leading-relaxed text-zinc-700 dark:bg-black/20 dark:text-zinc-200"><span className="font-bold">{tr("Ce ar trebui să observi", "What to look for")}: </span>{practiceCopy.expected}</p>
              </section>

              <section className="mt-10 border-t border-zinc-200 pt-8 dark:border-white/10" aria-labelledby="sources-title">
                <h2 id="sources-title" className="flex items-center gap-2 text-lg font-bold tracking-tight"><BookOpen size={18} aria-hidden="true" />{tr("Surse și lecturi suplimentare", "Sources and further reading")}</h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">{tr("Explicația este o introducere; documentele de mai jos oferă terminologia și detaliile tehnice de referință.", "This explanation is an introduction; the documents below provide reference terminology and technical detail.")}</p>
                <ul className="mt-4 space-y-2">{lesson.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-10 max-w-full items-center gap-2 text-sm font-semibold text-zinc-700 underline decoration-zinc-400/60 underline-offset-4 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white ${focus}`}><span className="break-words">{source.label}</span><ExternalLink size={14} className="shrink-0" aria-hidden="true" /><span className="sr-only">{tr("(se deschide într-o filă nouă)", "(opens in a new tab)")}</span></a></li>)}</ul>
                <p className="mt-5 text-xs font-medium leading-relaxed text-zinc-500 dark:text-zinc-400">{tr("Verifică întotdeauna ediția curentă a documentelor și manualul echipamentului tău. Valorile de operare se pot schimba în funcție de sursă și configurație.", "Always check the current edition of documents and your equipment manual. Operating values can vary by source and configuration.")}</p>
              </section>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[24px] border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-[#121215]">
                <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400">{tr("ÎN ACEST CURS", "IN THIS COURSE")}</h2>
                <p className="mt-2 text-lg font-bold">{index + 1} <span className="text-zinc-400">/ {RADIO_PROPAGATION_LESSONS.length}</span></p>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10"><div className="h-full bg-[#eab308]" style={{ width: `${((index + 1) / RADIO_PROPAGATION_LESSONS.length) * 100}%` }} /></div>
                <Link href="/radio/propagare" className={`mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold underline underline-offset-4 ${focus}`}><BookOpen size={15} aria-hidden="true" />{tr("Cuprinsul cursului", "Course contents")}</Link>
              </div>
              <div className="mt-4 hidden rounded-[24px] bg-[#f0f0f3] p-5 dark:bg-[#141416] lg:block">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400">{tr("LECTURA URMĂTOARE", "UP NEXT")}</p>
                {next ? <Link href={`/radio/propagare/${next.slug}`} className={`mt-3 block rounded-2xl p-2 transition-colors hover:bg-white dark:hover:bg-white/5 ${focus}`}><span className="text-[15px] font-bold leading-snug">{en ? next.english.title : next.title}</span><span className="mt-2 flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400">{next.minutes} {tr("min", "min")} <ArrowRight size={13} aria-hidden="true" /></span></Link> : <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">{tr("Ai ajuns la ultima lecție. Poți reveni oricând la curs.", "You have reached the final lesson. You can return to the course at any time.")}</p>}
              </div>
            </aside>
          </div>
        </article>

        <nav aria-label={tr("Navigare între lecții", "Lesson navigation")} className="mx-auto mt-14 grid max-w-5xl gap-3 border-t border-zinc-200 pt-7 dark:border-white/10 sm:grid-cols-2">
          {previous ? <Link href={`/radio/propagare/${previous.slug}`} className={`group min-h-[92px] rounded-[22px] border border-zinc-200 bg-white p-5 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-[#121215] dark:hover:bg-[#18181b] ${focus}`}><span className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400">{tr("ÎNAPOI", "PREVIOUS")}</span><span className="mt-2 flex items-center gap-2 text-sm font-bold"><ArrowLeft size={15} aria-hidden="true" />{en ? previous.english.title : previous.title}</span></Link> : <Link href="/radio/propagare" className={`group min-h-[92px] rounded-[22px] border border-zinc-200 bg-white p-5 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-[#121215] dark:hover:bg-[#18181b] ${focus}`}><span className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400">{tr("CURS", "COURSE")}</span><span className="mt-2 flex items-center gap-2 text-sm font-bold"><ArrowLeft size={15} aria-hidden="true" />{tr("Înapoi la cuprins", "Back to course contents")}</span></Link>}
          {next ? <Link href={`/radio/propagare/${next.slug}`} className={`group min-h-[92px] rounded-[22px] border border-zinc-200 bg-white p-5 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-[#121215] dark:hover:bg-[#18181b] sm:text-right ${focus}`}><span className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400">{tr("URMĂTOAREA", "NEXT")}</span><span className="mt-2 flex items-center justify-end gap-2 text-sm font-bold">{en ? next.english.title : next.title}<ArrowRight size={15} aria-hidden="true" /></span></Link> : <Link href="/radio/propagare" className={`group min-h-[92px] rounded-[22px] bg-zinc-950 p-5 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focus}`}><span className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 dark:text-zinc-500">{tr("CURS ÎNCHEIAT", "COURSE COMPLETE")}</span><span className="mt-2 flex items-center justify-end gap-2 text-sm font-bold">{tr("Revino la toate lecțiile", "Return to all lessons")}<ArrowRight size={15} aria-hidden="true" /></span></Link>}
        </nav>
        <div className="mx-auto mt-6 max-w-5xl text-right"><Link href="/radio" className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white ${focus}`}>{tr("Mai multe resurse radio", "More radio resources")}<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </main>
      <Footer />
    </div>
  );
}
