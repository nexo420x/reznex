"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import {
  ArrowLeft,
  FileText,
  Calendar,
  CheckCircle2,
  Mail,
  Building2,
  UserCheck,
  AlertCircle,
  Clock,
  Send,
  Download,
  HelpCircle,
  ExternalLink
} from "lucide-react";

export default function GhidAncomPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div className="bg-slate-50 dark:bg-[#09090b] min-h-screen flex flex-col font-sans text-slate-800 dark:text-zinc-100 dark:text-zinc-100">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-8 flex-grow">
        {/* Navigare Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors dark:hover:text-emerald-300 "
          >
            <ArrowLeft className="w-4 h-4" />
            {t("pregatire.backToStudy", "Înapoi la Centrul de Pregătire")}
          </Link>
        </div>

        {/* Header Principal */}
        <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            {t("pregatire.officialGuide", "Ghid Oficial de Înscriere")}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("radioPrep.registrationTitle", "Cum te înscrii la Examenul ANCOM?")}
          </h1>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base max-w-3xl leading-relaxed">
            {t("radioPrep.registrationDescription", "Obținerea certificatului de operator radioamator se face în urma susținerii examenului organizat de Autoritatea Națională pentru Administrare și Reglementare în Comunicații (ANCOM). Urmează pașii de mai jos pentru a-ți pregăti dosarul de înscriere fără griji.")}
          </p>
        </div>

        {/* 1. Acte Necesare */}
        <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 dark:bg-emerald-950/30 dark:text-emerald-300 ">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {tr("1. Acte & Documente Necesare", "1. Required Documents")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                {tr("Ce trebuie să conțină dosarul tău de înscriere", "What to include in your application")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                {tr("Cerere-tip de Înscriere", "Application Form")}
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Completată și semnată de candidat. În cazul minorilor, este necesar și acordul scris al părintelui/tutorelui legal.", "Completed and signed by the applicant. Applicants under 18 also need written consent from a parent or legal guardian.")}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                {tr("Copie Act de Identitate (C.I. / Pașaport)", "Copy of ID (Identity Card / Passport)")}
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("O copie simplă, lizibilă, a cărții de identitate sau a pașaportului aflat în perioada de valabilitate.", "A clear copy of a valid identity card or passport.")}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                {tr("Fotografie Color Recentă", "Recent Color Photo")}
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Tip pașaport (3x4 cm) sau transmisă în format digital (min. 300 dpi, raport 9:7). Poate fi transmisă și ulterior promovării examenului pentru eliberarea certificatului.", "Passport-style (3 × 4 cm) or a digital image (at least 300 dpi, 9:7 aspect ratio). You may also submit it after passing the exam when your certificate is issued.")}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                {tr("Dovadă de Absolvire (Dacă se aplică)", "Proof of Education (If Applicable)")}
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Necesară doar dacă dorești obținerea suplimentară a certificatului pentru serviciul mobil terestru (minim învățământ gimnazial).", "Required only if you are also applying for a land mobile service certificate (at least lower-secondary education).")}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/20 text-amber-950 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
            <div>
              <strong className="font-semibold block mb-0.5">{tr("Notă Importantă privind Taxele:", "Important: Fees")}</strong>
              {tr("Examinarea și eliberarea certificatului de radioamator de către ANCOM sunt", "ANCOM does not charge for the amateur radio exam or certificate. Both are")} <strong>{tr("gratuite", "free")}</strong>.
            </div>
          </div>
        </div>

        {/* 2. Pașii de Înscriere */}
        <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 dark:bg-emerald-950/30 dark:text-emerald-300 ">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {tr("2. Unde și Cum se Trimite Dosarul?", "2. Where and How to Submit Your Application")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                {tr("Opțiunile disponibile pentru depunerea cererii", "Available ways to submit your application")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white space-y-3 dark:bg-zinc-900">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 dark:text-zinc-300 font-bold text-xs dark:bg-zinc-800">
                {tr("Opțiunea A", "Option A")}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-300 " />
                {tr("Online prin E-mail", "Submit by Email")}
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Trimite cererea și copia CI scanate pe adresa oficială", "Email your application and a scanned copy of your ID to")} <strong>ancom@ancom.ro</strong>. {tr("Dacă deții semnătură electronică calificată, o poți aplica pe documente.", "If you have a qualified electronic signature, you can use it to sign the documents.")}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white space-y-3 dark:bg-zinc-900">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 dark:text-zinc-300 font-bold text-xs dark:bg-zinc-800">
                {tr("Opțiunea B", "Option B")}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300 " />
                {tr("Depunere Fizică", "Submit in Person")}
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Mergi la registratura sediului central ANCOM din București sau la una dintre direcțiile regionale (București, Cluj, Iași, Timișoara).", "Visit the registry at ANCOM’s central office in Bucharest or one of its regional offices (Bucharest, Cluj, Iași or Timișoara).")}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white space-y-3 dark:bg-zinc-900">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 dark:text-zinc-300 font-bold text-xs dark:bg-zinc-800">
                {tr("Opțiunea C", "Option C")}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-300 " />
                {tr("Servicii Poștale", "Post or Courier")}
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Trimiterea dosarului prin poștă sau curierat cu confirmare de primire la adresa sediului regional unde susții examenul.", "Send your application by post or courier with delivery confirmation to the regional office where you plan to take the exam.")}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Desfășurarea Examenului */}
        <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 dark:bg-emerald-950/30 dark:text-emerald-300 ">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {tr("3. Sesiuni Examen & Procedură", "3. Exam Sessions & What to Expect")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                {tr("Cum decurge ziua examenului", "How exam day works")}
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-zinc-300">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <span>
                <strong>{tr("Sesiuni Ordinare & Extraordinare:", "Regular & Special Sessions:")}</strong> {tr("ANCOM organizează examinări în sesiuni de primăvară și toamnă în marile orașe, precum și sesiuni extraordinare locale.", "ANCOM holds exams in major cities during spring and autumn sessions, along with occasional local sessions.")}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <span>
                <strong>{tr("Data Limită de Înscriere:", "Application Deadline:")}</strong> {tr("Dosarul complet trebuie transmis cu cel puțin 7–10 zile înainte de data programată a sesiunii de examinare.", "Submit the complete application at least 7–10 days before the scheduled exam date.")}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <span>
                <strong>{tr("Formatul Examenului:", "Exam Format:")}</strong> {tr("Teste grilă pe calculator sau foaie, grila conținând întrebări din Legislație, Proceduri de Operare, Radiotehnică și Protecția Muncii.", "A multiple-choice test taken on a computer or paper, covering legislation, operating procedures, radio engineering and workplace safety.")}
              </span>
            </li>
          </ul>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href="https://www.ancom.ro/category/autorizare-ro/radioamatori/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <ExternalLink className="w-4 h-4" />
              {tr("Calendar Sesiuni pe site-ul ANCOM", "Exam Schedule on ANCOM’s Website")}
            </a>
            <Link
              href="/pregatire/grile-pe-capitole"
              className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white hover:bg-slate-50 text-slate-800 dark:text-zinc-100 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-900"
            >
              {tr("Exersează Grilele de Examen", "Practice Exam Questions")}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
