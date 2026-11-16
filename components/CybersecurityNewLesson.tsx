"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  CircleHelp,
  Clock3,
  Lightbulb,
  ListChecks,
  Sparkles,
  X,
} from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { NEW_CYBERSECURITY_LESSONS } from "@/data/cybersecurity-new-lessons";
import { CYBERSECURITY_COURSE_CONTENT } from "@/data/cybersecurity-course-content";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

export default function CybersecurityNewLesson({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const t = useTranslations();
  const isEnglish = locale === "en";
  const lessonIndex = NEW_CYBERSECURITY_LESSONS.findIndex((item) => item.slug === slug);
  const lesson = NEW_CYBERSECURITY_LESSONS[lessonIndex]!;
  const content = CYBERSECURITY_COURSE_CONTENT[slug]!;
  const previous = NEW_CYBERSECURITY_LESSONS[lessonIndex - 1];
  const next = NEW_CYBERSECURITY_LESSONS[lessonIndex + 1];
  const localized = (value: { ro: string; en: string }) => isEnglish ? value.en : value.ro;
  const sectionIds = content.sections.map((section, index) => ({
    id: `lesson-${slug}-${index + 1}`,
    label: localized(section.title),
  }));

  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState<number[]>(() => content.quiz.map(() => -1));
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    try {
      setCompleted(window.localStorage.getItem(`reznex:cybersecurity:lesson:${slug}:complete`) === "1");
    } catch {
      setCompleted(false);
    }
  }, [slug]);

  const allAnswered = answers.every((answer) => answer >= 0);
  const score = answers.reduce((total, answer, index) => total + (answer === content.quiz[index].answer ? 1 : 0), 0);

  const toggleComplete = () => {
    const nextState = !completed;
    setCompleted(nextState);
    try {
      if (nextState) window.localStorage.setItem(`reznex:cybersecurity:lesson:${slug}:complete`, "1");
      else window.localStorage.removeItem(`reznex:cybersecurity:lesson:${slug}:complete`);
    } catch {
      // The lesson remains usable when browser storage is unavailable.
    }
  };

  const changeAnswer = (questionIndex: number, answerIndex: number) => {
    if (showResults) return;
    setAnswers((current) => current.map((answer, index) => index === questionIndex ? answerIndex : answer));
  };

  const resetQuiz = () => {
    setAnswers(content.quiz.map(() => -1));
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-zinc-950 antialiased dark:bg-[#09090b] dark:text-zinc-100">
      <Navbar />

      <main className="mx-auto w-full max-w-[1180px] px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <Link href="/cybersecurity" className={`inline-flex min-h-10 items-center gap-2 rounded-full pr-3 text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-950 dark:hover:text-white ${FOCUS}`}>
          <ArrowLeft size={16} aria-hidden="true" />{t("cyber.newLessons.back", "Înapoi la toate lecțiile")}
        </Link>

        <header className="mx-auto max-w-4xl pb-9 pt-8 sm:pb-12 sm:pt-11">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-zinc-950">
              <Sparkles size={13} aria-hidden="true" />{t("cyber.newLessons.new", "Nou")}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
              {t("cyber.newLessons.series", "Traseu extins · lecția")} {lesson.number} {t("cyber.newLessons.of", "din")} 7
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-[clamp(2.3rem,6.6vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.045em] [text-wrap:balance]">
            {isEnglish ? lesson.titleEn : lesson.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[17px] font-medium leading-[1.6] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400 sm:text-xl">
            {isEnglish ? lesson.descriptionEn : lesson.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex min-h-9 items-center gap-2 rounded-full bg-[#f1f1f4] px-3.5 text-xs font-semibold text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300"><Clock3 size={14} aria-hidden="true" />{isEnglish ? lesson.durationLabelEn : lesson.durationLabel}</span>
            <span className="inline-flex min-h-9 items-center rounded-full bg-[#f1f1f4] px-3.5 text-xs font-semibold text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300">{isEnglish ? lesson.difficultyEn : lesson.difficulty}</span>
            <span className="inline-flex min-h-9 items-center rounded-full bg-[#f1f1f4] px-3.5 text-xs font-semibold text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300">{isEnglish ? lesson.categoryLabelEn : lesson.categoryLabel}</span>
          </div>
        </header>

        <aside className="mx-auto mb-9 flex max-w-4xl items-start gap-4 rounded-[24px] border border-[#facc15]/40 bg-[#fff9dc] p-5 dark:bg-[#2a2513] sm:p-6" aria-label={t("cyber.newLessons.keyIdea", "Ideea principală")}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#facc15] text-zinc-950"><Lightbulb size={19} aria-hidden="true" /></span>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-zinc-600 dark:text-amber-100/70">{t("cyber.newLessons.keyIdea", "Ideea principală")}</p>
            <p className="mt-1.5 text-[15px] font-semibold leading-[1.6] text-zinc-900 dark:text-zinc-100 sm:text-base">{localized(content.keyIdea)}</p>
          </div>
        </aside>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <nav aria-label={t("cyber.newLessons.contents", "În această lecție")} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:block lg:overflow-visible lg:px-0">
            <p className="hidden pb-3 text-[11px] font-extrabold uppercase tracking-[0.12em] text-zinc-400 lg:block">{t("cyber.newLessons.contents", "În această lecție")}</p>
            {sectionIds.map((section, index) => (
              <a key={section.id} href={`#${section.id}`} className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-[#f1f1f4] px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-[#e8e8ed] dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.1] lg:mb-1 lg:flex lg:min-h-0 lg:items-start lg:rounded-xl lg:bg-transparent lg:px-2.5 lg:py-2 lg:text-[13px] lg:leading-snug lg:hover:bg-[#f1f1f4] dark:lg:bg-transparent dark:lg:hover:bg-white/[0.06] ${FOCUS}`}>
                <span className="hidden shrink-0 text-[10px] font-bold text-zinc-400 lg:block">{String(index + 1).padStart(2, "0")}</span>{section.label}
              </a>
            ))}
          </nav>

          <div className="min-w-0 space-y-12 sm:space-y-16">
            {content.sections.map((section, sectionIndex) => (
              <section id={sectionIds[sectionIndex].id} key={sectionIds[sectionIndex].id} className="scroll-mt-28">
                <div className="max-w-3xl">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-zinc-400">{t("cyber.newLessons.section", "Secțiunea")} {String(sectionIndex + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-[clamp(1.65rem,4vw,2.35rem)] font-bold leading-[1.1] tracking-[-0.035em] [text-wrap:balance]">{localized(section.title)}</h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400 sm:text-base">{localized(section.intro)}</p>
                </div>

                <div className={section.layout === "steps" ? "mt-6 space-y-3" : "mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"}>
                  {section.cards.map((card, cardIndex) => (
                    <article key={card.title.ro} className={`rounded-[22px] border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#121215] sm:p-6 ${section.layout === "steps" ? "flex gap-4" : "min-h-[165px]"}`}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-[11px] font-bold text-zinc-500 dark:bg-white/[0.07] dark:text-zinc-300">
                        {section.layout === "steps" ? String(cardIndex + 1).padStart(2, "0") : <Check size={15} aria-hidden="true" />}
                      </span>
                      <div>
                        <h3 className="text-[15px] font-bold leading-snug tracking-[-0.015em] text-zinc-950 dark:text-white sm:text-base">{localized(card.title)}</h3>
                        <p className="mt-2 text-[14px] leading-[1.65] text-zinc-600 dark:text-zinc-400">{localized(card.body)}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}

            <section aria-labelledby="takeaways-title" className="rounded-[28px] bg-zinc-950 p-6 text-white dark:bg-[#151518] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10"><ListChecks size={19} aria-hidden="true" /></span>
                <h2 id="takeaways-title" className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">{t("cyber.newLessons.takeaways", "De reținut")}</h2>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {content.takeaways.map((item, index) => <li key={index} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-4 text-sm font-medium leading-relaxed text-zinc-200"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#facc15]" aria-hidden="true" />{localized(item)}</li>)}
              </ul>
            </section>

            <section aria-labelledby="quiz-title" className="scroll-mt-24">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#f5f5f7] dark:bg-white/[0.07]"><CircleHelp size={19} aria-hidden="true" /></span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-zinc-400">{t("cyber.newLessons.quizEyebrow", "Verifică ce ai reținut")}</p>
                  <h2 id="quiz-title" className="mt-1 text-[clamp(1.65rem,4vw,2.35rem)] font-bold leading-tight tracking-[-0.035em]">{t("cyber.newLessons.quizTitle", "Un test scurt")}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t("cyber.newLessons.quizDescription", "Alege un răspuns pentru fiecare întrebare, apoi verifică rezultatul.")}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {content.quiz.map((question, questionIndex) => (
                  <fieldset key={questionIndex} className="rounded-[22px] border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#121215] sm:p-6">
                    <legend className="w-full text-[15px] font-bold leading-relaxed text-zinc-950 dark:text-white sm:text-base">
                      <span className="mr-2 text-xs font-extrabold text-zinc-400">{String(questionIndex + 1).padStart(2, "0")}</span>{localized(question.prompt)}
                    </legend>
                    <div className="mt-3 grid gap-2">
                      {question.options.map((option, optionIndex) => {
                        const selected = answers[questionIndex] === optionIndex;
                        const isCorrect = question.answer === optionIndex;
                        const resultClass = showResults
                          ? isCorrect ? "border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/25" : selected ? "border-red-400/50 bg-red-50 dark:bg-red-950/20" : "border-zinc-200 dark:border-white/[0.08]"
                          : selected ? "border-zinc-950 bg-zinc-100 dark:border-white dark:bg-white/[0.1]" : "border-zinc-200 hover:border-zinc-400 dark:border-white/[0.08] dark:hover:border-white/30";
                        return (
                          <button key={optionIndex} type="button" aria-pressed={selected} disabled={showResults} onClick={() => changeAnswer(questionIndex, optionIndex)} className={`flex min-h-12 w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm leading-relaxed transition-colors disabled:cursor-default ${resultClass} ${FOCUS}`}>
                            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950" : "border-zinc-300 dark:border-white/25"}`}>
                              {showResults && isCorrect ? <Check size={12} /> : showResults && selected ? <X size={12} /> : null}
                            </span>
                            <span className="text-zinc-700 dark:text-zinc-300">{localized(option)}</span>
                          </button>
                        );
                      })}
                    </div>
                    {showResults && (
                      <div className="mt-3 rounded-xl bg-[#f5f5f7] px-4 py-3 dark:bg-white/[0.05]">
                        <p className={`text-sm font-bold ${answers[questionIndex] === question.answer ? "text-emerald-800 dark:text-emerald-300" : "text-red-800 dark:text-red-300"}`}>
                          {answers[questionIndex] === question.answer ? t("cyber.newLessons.answerCorrect", "Corect") : t("cyber.newLessons.answerIncorrect", "Răspunsul corect")}
                          {answers[questionIndex] !== question.answer && <>: {localized(question.options[question.answer])}</>}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{localized(question.explanation)}</p>
                      </div>
                    )}
                  </fieldset>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {!showResults ? (
                  <button type="button" disabled={!allAnswered} onClick={() => setShowResults(true)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-sm font-bold text-zinc-950 transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white">
                    {t("cyber.newLessons.checkQuiz", "Verifică răspunsurile")}<ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <>
                    <p role="status" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f5f5f7] px-5 text-sm font-bold dark:bg-white/[0.07]"><CheckCircle2 size={17} aria-hidden="true" />{t("cyber.newLessons.quizScore", "Rezultat")}: {score}/{content.quiz.length}</p>
                    <button type="button" onClick={resetQuiz} className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white ${FOCUS}`}>{t("cyber.newLessons.retryQuiz", "Încearcă din nou")}</button>
                  </>
                )}
                {!allAnswered && !showResults && <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{t("cyber.newLessons.answerAll", "Alege câte un răspuns la fiecare întrebare.")}</p>}
              </div>
            </section>

            <section className="rounded-[26px] border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#121215] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5f5f7] dark:bg-white/[0.07]"><BookOpen size={17} aria-hidden="true" /></span>
                <div>
                  <h2 className="font-bold">{t("cyber.newLessons.finishTitle", "Ai parcurs lecția?")}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t("cyber.newLessons.finishDescription", "Păstrează-ți progresul pe acest dispozitiv.")}</p>
                </div>
              </div>
              <button type="button" aria-pressed={completed} onClick={toggleComplete} className={`mt-4 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition-colors sm:mt-0 ${completed ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200" : "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"} ${FOCUS}`}>
                {completed ? <Check size={16} aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />}{completed ? t("cyber.newLessons.completed", "Lecție parcursă") : t("cyber.newLessons.markComplete", "Marchează ca parcursă")}
              </button>
            </section>

            <nav aria-label={t("cyber.newLessons.lessonNavigation", "Navigarea lecțiilor")} className="grid gap-3 border-t border-zinc-200 pt-6 dark:border-white/[0.08] sm:grid-cols-2">
              {previous ? (
                <Link href={`/cybersecurity/${previous.slug}`} className={`rounded-2xl bg-[#f5f5f7] p-5 transition-colors hover:bg-[#ececf0] dark:bg-[#121215] dark:hover:bg-[#18181b] ${FOCUS}`}>
                  <span className="flex items-center gap-2 text-xs font-bold text-zinc-500"><ArrowLeft size={14} aria-hidden="true" />{t("cyber.newLessons.previous", "Lecția anterioară")}</span>
                  <span className="mt-2 block font-bold leading-snug">{isEnglish ? previous.titleEn : previous.title}</span>
                </Link>
              ) : <Link href="/cybersecurity" className={`rounded-2xl bg-[#f5f5f7] p-5 dark:bg-[#121215] ${FOCUS}`}><span className="text-xs font-bold text-zinc-500">{t("cyber.newLessons.allLessons", "Toate lecțiile")}</span><span className="mt-2 block font-bold">{t("cyber.newLessons.backToCatalog", "Înapoi la catalogul Cybersecurity")}</span></Link>}
              {next ? (
                <Link href={`/cybersecurity/${next.slug}`} className={`rounded-2xl bg-[#f5f5f7] p-5 text-right transition-colors hover:bg-[#ececf0] dark:bg-[#121215] dark:hover:bg-[#18181b] ${FOCUS}`}>
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500">{t("cyber.newLessons.next", "Lecția următoare")}<ArrowRight size={14} aria-hidden="true" /></span>
                  <span className="mt-2 block font-bold leading-snug">{isEnglish ? next.titleEn : next.title}</span>
                </Link>
              ) : <Link href="/cybersecurity" className={`rounded-2xl bg-[#f5f5f7] p-5 text-right dark:bg-[#121215] ${FOCUS}`}><span className="text-xs font-bold text-zinc-500">{t("cyber.newLessons.allLessons", "Toate lecțiile")}</span><span className="mt-2 block font-bold">{t("cyber.newLessons.backToCatalog", "Înapoi la catalogul Cybersecurity")}</span></Link>}
            </nav>
          </div>
        </div>
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
