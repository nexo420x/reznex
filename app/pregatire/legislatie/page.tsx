"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { 
  ArrowLeft, 
  FileText, 
  ShieldCheck, 
  Radio, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  ExternalLink
} from "lucide-react";

export default function LegislationPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [activeTab, setActiveTab] = useState<"framework" | "bands" | "callsigns" | "logbook" | "classes">("framework");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        
        {/* BARA DE RETUR */}
        <div>
          <Link 
            href="/radio/licenta-ancom" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition dark:text-purple-300 dark:hover:text-purple-300 dark:bg-purple-950/30 dark:hover:bg-purple-950/30 "
          >
            <ArrowLeft size={14} /> {t("pregatire.backToStudy", "Înapoi la Modulele de Studiu")}
          </Link>
        </div>

        {/* HEADER MODUL */}
        <section className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 dark:text-purple-300 dark:bg-purple-950/30 dark:border-purple-400/25 ">
                {t("pregatire.moduleLabel", "Modul Obligatoriu • ANCOM")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {t("pregatire.legislationTitle", "Legislație & Reglementări Radioamator")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                {t("pregatire.legislationDescription", "Sinteza completă a normelor tehnice și legale stabilite de ANCOM pentru serviciul de amator din România.")}
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/pregatire/simulare"
                className="w-full sm:w-auto bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Radio size={16} /> {t("pregatire.legislationPractice", "Testează Grile Legislație")}
              </Link>
            </div>
          </div>
        </section>

        {/* NAVIGARE INTERNĂ SUB-SECTIUNI (TABS) */}
        <nav className="flex overflow-x-auto p-1 bg-slate-200/70 dark:bg-white/[0.06] rounded-2xl text-xs font-bold gap-1 no-scrollbar">
          {[
            { id: "framework", label: tr("Cadru Reglementar", "Regulatory Framework"), icon: FileText },
            { id: "bands", label: tr("Benzi & Puteri", "Bands & Power Limits"), icon: Radio },
            { id: "callsigns", label: tr("Indicative & Trafic", "Callsigns & Operating"), icon: ShieldCheck },
            { id: "logbook", label: tr("Jurnal de Trafic", "Station Log"), icon: BookOpen },
            { id: "classes", label: tr("Clase & Licențe", "License Classes"), icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-white dark:bg-[#18181b] text-purple-900 dark:text-purple-300 shadow-sm"
                    : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* CONTINUT SUB-SECTIUNI */}

        {/* 1. CADRU REGLEMENTAR */}
        {activeTab === "framework" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Cadrul Reglementar de Referință (ANCOM)", "Key Regulations (ANCOM)")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Cadrul legislativ și normele tehnice privind serviciul de amator din România sunt reglementate exclusiv de Autoritatea Națională pentru Administrare și Reglementare în Comunicații (ANCOM).", "Amateur radio in Romania is governed by the legislation and technical rules issued by the National Authority for Management and Regulation in Communications (ANCOM).")}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded dark:text-purple-300 dark:bg-purple-950/30 ">
                    {tr("Decizie de bază", "Primary Decision")}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Decizia ANCOM nr. 245/2017</h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-normal">
                    {tr("Actul normativ principal privind reglementarea completă a serviciului de amator pe teritoriul României.", "The main regulation governing the amateur radio service throughout Romania.")}
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded dark:text-emerald-300 dark:bg-emerald-950/30 ">
                    {tr("Formă Consolidată", "Consolidated Version")}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Decizia ANCOM nr. 139/2022</h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-normal">
                    {tr("Modifică și completează Decizia 245/2017. A introdus transmiterea și eliberarea electronică a documentelor și actualizări de interoperabilitate.", "Amends and supplements Decision 245/2017. It introduced electronic submission and issuance of documents, along with interoperability updates.")}
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-blue-700 bg-blue-100 px-2 py-0.5 rounded dark:text-blue-300 dark:bg-blue-950/30 ">
                    {tr("Certificare", "Certification")}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Decizia ANCOM nr. 543/2017</h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-normal">
                    {tr("Stabilește normele privind certificarea personalului operator și regulile de examinare pentru obținerea certificatului.", "Sets the rules for operator certification and the exams required to obtain a certificate.")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. BENZI SI PUTERI MAXIME */}
        {activeTab === "bands" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Radio className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Benzi de Frecvență și Puteri Maxime Admise (PEP)", "Frequency Bands & Maximum Permitted Power (PEP)")}
                </h2>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {tr("Puterile de emisie sunt exprimate în", "Transmitter power is expressed as")} <strong>PEP</strong> ({tr("Putere la Vârf de Modulație", "peak envelope power")}) {tr("și variază strict în funcție de clasa autorizației deținute.", "and depends on the license class held.")}
              </p>

              {/* TABEL RESPONSIVE */}
              <div className="overflow-x-auto border border-slate-200 dark:border-white/[0.08] rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-300 font-bold dark:bg-zinc-800">
                      <th className="p-3">{tr("Bandă de Frecvență", "Frequency Band")}</th>
                      <th className="p-3 text-center">Clasa I</th>
                      <th className="p-3 text-center">Clasa II</th>
                      <th className="p-3 text-center">Clasa III</th>
                      <th className="p-3 text-center">Clasa IV</th>
                      <th className="p-3">{tr("Observații / Statut", "Notes / Status")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700 dark:text-zinc-300 dark:divide-white/10">
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">VLF / LF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">135,7–137,8 kHz; 472–479 kHz</span></td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-center font-bold">1 W (PAR)</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">Statut secundar</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">HF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">1,8 MHz – 29,7 MHz</span></td>
                      <td className="p-3 text-center font-bold text-purple-700 dark:text-purple-300 ">400 W *</td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">{tr("Primară/Secundară", "Primary/Secondary")} <br/><span className="text-[10px]">(e.g. 60 m / 5.3 MHz – ERP limits)</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">VHF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">50 – 52 MHz</span></td>
                      <td className="p-3 text-center font-bold">400 W</td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">{tr("Statut secundar", "Secondary status")}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">VHF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">70 – 70,3 MHz</span></td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-center font-bold">20 W</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">{tr("BW max 12.5 kHz, necesită acord prealabil", "Max. bandwidth 12.5 kHz; prior approval required")}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">VHF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">144 – 146 MHz</span></td>
                      <td className="p-3 text-center font-bold text-purple-700 dark:text-purple-300 ">400 W *</td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">{tr("Statut primar", "Primary status")} <br/><span className="text-[10px]">(144–144.4 MHz special power limits)</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">UHF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">430 – 440 MHz</span></td>
                      <td className="p-3 text-center font-bold text-purple-700 dark:text-purple-300 ">200 W *</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-center font-bold">30 W</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">{tr("Statut primar/secundar", "Primary/secondary status")}</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-semibold">SHF / EHF <br/><span className="text-[10px] text-slate-500 dark:text-zinc-400 font-normal">1,2 GHz – 250 GHz</span></td>
                      <td className="p-3 text-center font-bold">200 W</td>
                      <td className="p-3 text-center font-bold">100 W</td>
                      <td className="p-3 text-center font-bold">50 W</td>
                      <td className="p-3 text-center font-bold">30 W</td>
                      <td className="p-3 text-slate-500 dark:text-zinc-400">{tr("Restricții protecție RNSS (Galileo) pe 23 cm (1,2 GHz)", "RNSS (Galileo) protection restrictions on 23 cm (1.2 GHz)")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* NOTA DEROGARE */}
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/20 p-4 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-amber-700 shrink-0 mt-0.5 dark:text-amber-300 " size={18} />
                <p className="text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
                  <strong>{tr("* Notă Autorizații Speciale:", "* Special Authorization Note:")}</strong> {tr("Titularii de Clasa I pot solicita ANCOM autorizări speciale temporare pentru puteri de până la", "Class I license holders may apply to ANCOM for temporary special authorization to use up to")} <strong>1 kW PEP</strong> {tr("în benzile HF și VHF în cadrul unor concursuri sau experimente radio autorizate.", "on HF and VHF bands during authorized contests or radio experiments.")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. INDICATIVE DE APEL SI REGULI DE TRAFIC */}
        {activeTab === "callsigns" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Structura Indicativului de Apel (Callsign)", "Callsign Structure")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Formatul standard al unui indicativ românesc:", "A standard Romanian callsign follows this format:")} <strong className="text-purple-700 dark:text-purple-300 ">{tr("Prefix + Cifra Zonei + Sufix", "Prefix + Area Number + Suffix")}</strong>.
                </p>
              </div>

              {/* PREFIXE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Prefixe Oficiale", "Official Prefixes")}</h3>
                  <ul className="text-xs text-slate-600 dark:text-zinc-400 space-y-1.5">
                    <li><strong className="text-purple-700 dark:text-purple-300 ">YO</strong> – {tr("Indicativ standard permanent pentru stații individuale și radiocluburi.", "Standard permanent prefix for individual stations and radio clubs.")}</li>
                    <li><strong className="text-purple-700 dark:text-purple-300 ">YP, YQ, YR</strong> – {tr("Indicative speciale sau temporare (concursuri, evenimente, selecționate naționale).", "Special or temporary callsigns (contests, events, national teams).")}</li>
                  </ul>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Sufixul și Extensii Temporare", "Suffixes & Temporary Extensions")}</h3>
                  <ul className="text-xs text-slate-600 dark:text-zinc-400 space-y-1.5">
                    <li><strong>{tr("Stații individuale:", "Individual stations:")}</strong> {tr("2 sau 3 litere (prima literă nu poate fi K). Sufixele de 2 litere sunt rezervate claselor superioare.", "2 or 3 letters (the first cannot be K). Two-letter suffixes are reserved for higher license classes.")}</li>
                    <li><strong>{tr("Radiocluburi:", "Radio clubs:")}</strong> {tr("Sufix din 3 litere, cu prima literă obligatoriu", "A three-letter suffix whose first letter must be")} <strong>K</strong> (e.g. <em>YO3KAX</em>).</li>
                    <li><strong>{tr("Operare mobilă/portabilă:", "Mobile/portable operation:")}</strong> {tr("Se adaugă", "Add")} <strong>/M</strong> ({tr("mobil", "mobile")}) {tr("sau", "or")} <strong>/P</strong> ({tr("portabil", "portable")}) – e.g. <em>YO3XXX/P</em>.</li>
                  </ul>
                </div>
              </div>

              {/* ZONE DE APEL */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Repartizarea Zonei de Apel pe Județe (Cifra 1 – 9)", "Call Areas by County (Numbers 1–9)")}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO2</strong> {tr("Arad, Caraș-Severin, Hunedoara, Timiș", "Arad, Caraș-Severin, Hunedoara, Timiș")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO3</strong> {tr("Mun. București, jud. Ilfov", "Bucharest Municipality, Ilfov County")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO4</strong> {tr("Brăila, Constanța, Galați, Tulcea, Vrancea", "Brăila, Constanța, Galați, Tulcea, Vrancea")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO5</strong> {tr("Alba, Bihor, Bistrița-N., Cluj, Maramureș, Satu Mare, Sălaj", "Alba, Bihor, Bistrița-N., Cluj, Maramureș, Satu Mare, Sălaj")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO6</strong> {tr("Brașov, Covasna, Harghita, Mureș, Sibiu", "Brașov, Covasna, Harghita, Mureș, Sibiu")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO7</strong> {tr("Argeș, Dolj, Gorj, Mehedinți, Olt, Vâlcea", "Argeș, Dolj, Gorj, Mehedinți, Olt, Vâlcea")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO8</strong> {tr("Bacău, Botoșani, Iași, Neamț, Suceava, Vaslui", "Bacău, Botoșani, Iași, Neamț, Suceava, Vaslui")}</div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900"><strong className="text-purple-700 block text-sm dark:text-purple-300 ">YO9</strong> {tr("Buzău, Călărași, Dâmbovița, Giurgiu, Ialomița, Prahova, Teleorman", "Buzău, Călărași, Dâmbovița, Giurgiu, Ialomița, Prahova, Teleorman")}</div>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 italic">
                  {tr("* Zonele", "* Call areas")} <strong>YO0</strong> {tr("și", "and")} <strong>YO1</strong> {tr("sunt destinate exclusiv indicativelor administrative sau speciale.", "are reserved exclusively for administrative or special callsigns.")}
                </p>
              </div>

              {/* REGULĂ TRAFIC */}
              <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/20 p-4 rounded-xl space-y-1">
                <h4 className="text-xs font-bold text-purple-900 flex items-center gap-1.5 dark:text-purple-300 ">
                  <CheckCircle2 size={16} /> {tr("Regulă de Identificare în Trafic", "Station Identification Rule")}
                </h4>
                <p className="text-xs text-purple-950 leading-relaxed dark:text-purple-300 ">
                  {tr("Radioamatorul este obligat să își transmită indicativul de apel la", "Amateur radio operators must transmit their callsign at the")} <strong>{tr("începutul", "start")}</strong> {tr("și la", "and end of")} <strong>{tr("sfârșitul", "end")}</strong> {tr("fiecărei legături radio, precum și periodic, la intervale de", "every contact, and periodically at intervals of no more than")} <strong>10 minutes</strong> {tr("în timpul emisiilor prelungite.", "during extended transmissions.")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. JURNALUL DE TRAFIC */}
        {activeTab === "logbook" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Jurnalul de Trafic (Logbook)", "Station Log (Logbook)")}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase">{tr("Obligativitate & Format", "Requirements & Format")}</h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Păstrarea jurnalului este obligatorie. Acesta poate fi ținut în format:", "Keeping a station log is mandatory. It may be kept in either of these formats:")}
                  </p>
                  <ul className="text-xs text-slate-600 dark:text-zinc-400 list-disc list-inside space-y-1">
                    <li><strong>{tr("Fizic:", "Paper:")}</strong> {tr("pe hârtie (registru tipărit).", "a printed logbook.")}</li>
                    <li><strong>{tr("Electronic:", "Digital:")}</strong> {tr("fișiere software specifice (format ADIF, Cabrillo) sau baze de date eLog.", "dedicated logging software (ADIF or Cabrillo format) or an electronic logbook database.")}</li>
                  </ul>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase">{tr("Date Minime Obligatorii", "Minimum Required Details")}</h3>
                  <ul className="text-xs text-slate-600 dark:text-zinc-400 space-y-1">
                    <li>• {tr("Data (ziua, luna, anul)", "Date (day, month, year)")}</li>
                    <li>• Ora <strong>UTC</strong> (Coordinated Universal Time)</li>
                    <li>• {tr("Banda de frecvență / frecvența de lucru", "Frequency band / operating frequency")}</li>
                    <li>• {tr("Modul de lucru / Clasa de emisie", "Operating mode / emission type")} (CW, SSB, FT8, FM)</li>
                    <li>• {tr("Indicativul de apel al stației corespondente", "The other station’s callsign")}</li>
                  </ul>
                </div>
              </div>

              {/* TERMEN DE PASTRARE */}
              <div className="bg-slate-100 p-4 rounded-xl space-y-2 dark:bg-zinc-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Clock size={16} className="text-purple-700 dark:text-purple-300 " /> {tr("Termen de Păstrare Obligatoriu", "Required Retention Period")}
                </h4>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Jurnalul de trafic trebuie păstrat timp de cel puțin 6 luni de la data ultimei legături înregistrate.", "The station log must be kept for at least six months from the date of the last recorded contact.")} <br/>
                  <em>{tr("Excepție:", "Exception:")}</em> {tr("Pentru stațiile operate de la distanță (remote), se păstrează și înregistrările audio sau jurnalele specifice de acces timp de 1 an.", "For remotely operated stations, audio recordings or access logs must also be kept for one year.")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. CLASE DE CERTIFICAT SI LICENTIERE */}
        {activeTab === "classes" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Clasificarea Certificatelor și Echivalări CEPT", "License Classes & CEPT Equivalencies")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Certificatul de radioamator atestă pregătirea teoretică și practică și este structurat pe 4 clase de autorizare.", "The amateur radio certificate confirms theoretical and practical training and is divided into four license classes.")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-purple-900 dark:text-purple-300 ">{tr("Clasa I (Avansat)", "Class I (Advanced)")}</span>
                    <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-2 py-0.5 rounded dark:bg-purple-950/30 dark:text-purple-300 ">HAREC</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">
                    {tr("Acces complet în toate benzile, putere maximă (400W). Echivalent internațional", "Full access to all bands, with maximum power (400 W). International equivalent:")} <strong>CEPT T/R 61-02</strong>.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">{tr("Clasa II (Intermediar)", "Class II (Intermediate)")}</span>
                    <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-2 py-0.5 rounded dark:bg-purple-950/30 dark:text-purple-300 ">HAREC</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">
                    {tr("Acces complet în benzi, puteri medii (200W). Echivalent internațional", "Full band access, with medium power (200 W). International equivalent:")} <strong>HAREC</strong>.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">{tr("Clasa III (Restrâns / Începător)", "Class III (Restricted / Beginner)")}</span>
                    <span className="text-[10px] font-extrabold bg-blue-100 text-blue-700 px-2 py-0.5 rounded dark:bg-blue-950/30 dark:text-blue-300 ">CEPT NOVICE</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">
                    {tr("Limite de putere reduse (100W). Echivalent internațional", "Reduced power limit (100 W). International equivalent:")} <strong>ECC/REC 05-06</strong>.
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">{tr("Clasa IV (Debutant)", "Class IV (Entry Level)")}</span>
                    <span className="text-[10px] font-extrabold bg-slate-200 text-slate-700 dark:text-zinc-300 px-2 py-0.5 rounded dark:bg-zinc-800">ENTRY-CLASS</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">
                    {tr("Nivel de intrare, puteri mici (50W/30W). Echivalent", "Entry-level class with lower power limits (50 W / 30 W). Equivalent:")} <strong>ECC/REC (04)03</strong>.
                  </p>
                </div>
              </div>

              {/* VALABILITATE SI REINNOIRE */}
              <div className="border-t border-slate-100 dark:border-white/[0.06] pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white">{tr("Valabilitatea Autorizației", "License Validity")}</h4>
                  <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Autorizația de radioamator are o valabilitate de", "The amateur radio license is valid for")} <strong>5 {tr("ani", "years")}</strong>.
                  </p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white">{tr("Procedura de Reînnoire", "Renewal Process")}</h4>
                  <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Solicitarea de prelungire se depune la ANCOM cu cel puțin 30 de zile înainte de expirare (și cu cel mult 6 luni înainte). Cererile și actele se transmit electronic prin portalul ANCOM sau e-mail (ancom@ancom.ro).", "Submit a renewal request to ANCOM at least 30 days before expiry, but no earlier than six months beforehand. Applications and supporting documents can be sent through the ANCOM portal or by email (ancom@ancom.ro).")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">{tr("Ești pregătit să testezi materia?", "Ready to test your knowledge?")}</h3>
            <p className="text-xs text-slate-400">{tr("Exersează grilele oficiale din capitolul Legislație și Reglementări ANCOM.", "Practice with the official questions in the ANCOM Legislation & Regulations chapter.")}</p>
          </div>
          <Link
            href="/pregatire/simulare"
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition shrink-0 flex items-center gap-2"
          >
            {tr("Pornește Simulatorul", "Start the Simulator")} <ExternalLink size={14} />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
