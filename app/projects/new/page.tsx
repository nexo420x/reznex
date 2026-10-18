"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircuitBoard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import AuthActionLink from "@/components/AuthActionLink";
import { useAuth } from "@/context/AuthContext";
import { useTranslations } from "@/context/LocaleContext";
import ProjectSubmissionEntry from "@/components/projects/ProjectSubmissionEntry";

export default function NewProjectPage() {
  const { user, loading } = useAuth();
  const t = useTranslations();

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f5f7] dark:bg-[#09090b] font-sans text-zinc-950 dark:text-white selection:bg-[#c8f044] selection:text-black">
      <Navbar />
      <main className="relative flex-1 overflow-hidden px-4 pb-20 pt-8 sm:px-6 sm:pb-28 sm:pt-12">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#c8f044]/15 blur-[130px]" />
        <div className="relative mx-auto max-w-5xl">
          <Link href="/projects" className="mb-7 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-white dark:hover:bg-[#18181b] hover:text-zinc-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8f044]">
            <ArrowLeft size={16} aria-hidden="true" />
            {t("projects.new.back", "Înapoi la proiecte")}
          </Link>

          <header className="relative mb-8 overflow-hidden rounded-[28px] border border-white/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#121215]/80 px-6 py-8 shadow-[0_16px_48px_rgba(24,24,27,0.055)] dark:shadow-none backdrop-blur-2xl sm:mb-10 sm:rounded-[36px] sm:px-10 sm:py-11">
            <svg aria-hidden="true" viewBox="0 0 520 220" className="pointer-events-none absolute right-0 top-0 hidden h-full w-[55%] text-zinc-900/[0.08] sm:block dark:text-zinc-100/[0.08]">
              <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M520 45H390l-36 36h-84l-28 28H156" />
                <path d="M520 108H425l-32 32h-70" />
                <path d="M520 170H335l-30-30h-56" />
              </g>
              <g fill="#c8f044"><circle cx="156" cy="109" r="4"/><circle cx="323" cy="140" r="4"/><circle cx="249" cy="109" r="4"/></g>
            </svg>
            <div className="relative max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-white/[0.08] bg-white/85 dark:bg-[#18181b] px-3 py-1.5 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 shadow-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8f044] text-zinc-950"><CircuitBoard size={12} /></span>
                {t("projects.new.eyebrow", "Publicare proiect")}
              </div>
              <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-zinc-950 dark:text-white [text-wrap:balance]">
                {t("projects.new.title", "Proiectul tău merită un loc al lui.")}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                {t("projects.new.description", "Adaugă imaginile și detaliile importante. Reznex le organizează într-o pagină clară, gata de împărtășit cu comunitatea.")}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#789a16]" />{t("projects.new.benefit1", "Ciornă salvată pe dispozitiv")}</span>
                <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#789a16]" />{t("projects.new.benefit2", "Codul este opțional")}</span>
              </div>
            </div>
          </header>

          {loading ? (
            <div role="status" aria-live="polite" className="rounded-3xl border border-white bg-white/75 p-8 shadow-sm dark:bg-zinc-900/75">
              <span className="sr-only">{t("projects.new.checkingAccount", "Verificăm sesiunea contului...")}</span>
              <div className="h-5 w-40 animate-pulse rounded-full bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
              <div className="mt-4 h-24 animate-pulse rounded-2xl bg-zinc-100 motion-reduce:animate-none dark:bg-zinc-800" />
            </div>
          ) : !user ? (
            <section className="rounded-[28px] border border-white dark:border-white/[0.08] bg-white/85 dark:bg-[#121215]/80 p-6 text-center shadow-[0_16px_48px_rgba(24,24,27,0.055)] dark:shadow-none backdrop-blur-2xl sm:p-10" aria-labelledby="projects-auth-title">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c8f044]/35 text-zinc-900 dark:text-zinc-100"><ShieldCheck size={25} /></div>
              <h2 id="projects-auth-title" className="mt-5 text-2xl font-semibold tracking-tight">{t("projects.new.signInTitle", "Intră în cont ca să publici")}</h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t("projects.new.signInDescription", "Publicarea este disponibilă membrilor Reznex. După autentificare, revii direct la formularul proiectului.")}</p>
              <Suspense fallback={null}><PublicationAuthLinks /></Suspense>
              <Link href="/projects" className="mt-5 inline-flex min-h-11 items-center gap-2 px-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100">
                <BookOpen size={14} />{t("projects.new.exploreFirst", "Explorează proiectele comunității")}
              </Link>
            </section>
          ) : (
            <Suspense fallback={<p role="status">{t("build.loading", "Se încarcă proiectul tău…")}</p>}>
              <ProjectSubmissionEntry key={user.id} userId={user.id} />
            </Suspense>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function PublicationAuthLinks() {
  const search = useSearchParams(); const t = useTranslations();
  const source = search.get("wip");
  const next = source ? `/projects/new?wip=${encodeURIComponent(source)}` : "/projects/new";
  return <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
    <AuthActionLink intent="publish" next={next} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-6 text-sm font-semibold text-white dark:text-zinc-950 transition hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98]">{t("projects.new.signIn", "Autentificare")}<ArrowRight size={16} /></AuthActionLink>
    <Link href={`/register?next=${encodeURIComponent(next)}&intent=publish`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#18181b] px-6 text-sm font-semibold text-zinc-800 dark:text-zinc-200 transition hover:bg-zinc-50 dark:hover:bg-[#202024] active:scale-[0.98]"><Sparkles size={15} />{t("projects.new.createAccount", "Creează un cont")}</Link>
  </div>;
}
