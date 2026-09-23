"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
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
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-slate-800">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-8 flex-grow">
        {/* Navigare Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("pregatire.backToStudy", "Înapoi la Centrul de Pregătire")}
          </Link>
        </div>

        {/* Header Principal */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            {t("pregatire.officialGuide", "Ghid Oficial de Înscriere")}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t("pregatire.legislationTitle", "Cum te înscrii la Examenul ANCOM?")}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            {t("pregatire.legislationDescription", "Obținerea certificatului de operator radioamator se face în urma susținerii examenului organizat de Autoritatea Națională pentru Administrare și Reglementare în Comunicații (ANCOM). Urmează pașii de mai jos pentru a-ți pregăti dosarul de înscriere fără griji.")}
          </p>
        </div>

        {/* 1. Acte Necesare */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                1. Acte &amp; Documente Necesare
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Ce trebuie să conțină dosarul tău de înscriere
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Cerere-tip de Înscriere
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Completată și semnată de candidat. În cazul minorilor, este necesar și acordul scris al părintelui/tutorelui legal.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Copie Act de Identitate (C.I. / Pașaport)
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                O copie simplă, lizibilă, a cărții de identitate sau a pașaportului aflat în perioada de valabilitate.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Fotografie Color Recentă
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tip pașaport (3x4 cm) sau transmisă în format digital (min. 300 dpi, raport 9:7). Poate fi transmisă și ulterior promovării examenului pentru eliberarea certificatului.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Dovadă de Absolvire (Dacă se aplică)
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Necesară doar dacă dorești obținerea suplimentară a certificatului pentru serviciul mobil terestru (minim învățământ gimnazial).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold block mb-0.5">Notă Importantă privind Taxele:</strong>
              Examinarea și eliberarea certificatului de radioamator de către ANCOM sunt <strong>gratuite</strong> (nu se percep taxe de examinare).
            </div>
          </div>
        </div>

        {/* 2. Pașii de Înscriere */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                2. Unde și Cum se Trimite Dosarul?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Opțiunile disponibile pentru depunerea cererii
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs">
                Opțiunea A
              </div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600" />
                Online prin E-mail
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trimite cererea și copia CI scanate pe adresa oficială <strong>ancom@ancom.ro</strong>. Dacă deții semnătură electronică calificată, o poți aplica pe documente.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs">
                Opțiunea B
              </div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-600" />
                Depunere Fizică
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mergând personal la registratura Sediului Central ANCOM din București sau la Direcțiile Regionale (București, Cluj, Iași, Timișoara).
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs">
                Opțiunea C
              </div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                Servicii Poștale
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trimiterea dosarului prin poștă sau curierat cu confirmare de primire la adresa sediului regional unde susții examenul.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Desfășurarea Examenului */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                3. Sesiuni Examen &amp; Procedură
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Cum decurge ziua examenului
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <span>
                <strong>Sesiuni Ordinare &amp; Extraordinare:</strong> ANCOM organizează examinări în sesiuni de primăvară și toamnă în marile orașe, precum și sesiuni extraordinare locale.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <span>
                <strong>Data Limită de Înscriere:</strong> Dosarul complet trebuie transmis cu cel puțin 7–10 zile înainte de data programată a sesiunii de examinare.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <span>
                <strong>Formatul Examenului:</strong> Teste grilă pe calculator sau foaie, grila conținând întrebări din Legislație, Proceduri de Operare, Radiotehnică și Protecția Muncii.
              </span>
            </li>
          </ul>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href="https://www.ancom.ro/category/autorizare-ro/radioamatori/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Calendar Sesiuni pe site-ul ANCOM
            </a>
            <Link
              href="/pregatire/grile-pe-capitole"
              className="px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              Exersează Grilele de Examen
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}