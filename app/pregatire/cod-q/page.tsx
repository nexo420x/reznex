"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { 
  ArrowLeft, 
  Radio, 
  HelpCircle, 
  Search, 
  Volume2, 
  PhoneCall, 
  AlertTriangle, 
  CheckCircle2, 
  BookOpen,
  Zap,
  ShieldAlert,
  ExternalLink
} from "lucide-react";

export default function QCodeAndTrafficPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [activeTab, setActiveTab] = useState<"qcode" | "phonetic" | "abbreviations" | "rst" | "procedures">("qcode");
  const [searchTerm, setSearchTerm] = useState("");

  const qCodes = [
    { code: "QRG", question: "Îmi spuneți frecvența mea exactă?", answer: "Frecvența dumneavoastră este...", questionEn: "Will you tell me my exact frequency?", answerEn: "Your exact frequency is..." },
    { code: "QRL", question: "Frecvența este ocupată?", answer: "Frecvența este ocupată / Sunt ocupat.", questionEn: "Is this frequency in use?", answerEn: "This frequency is in use / I am busy." },
    { code: "QRM", question: "Aveți interferențe de la alte stații?", answer: "Am interferențe de la alte stații (artificiale).", questionEn: "Are you experiencing interference from other stations?", answerEn: "I am experiencing interference from other stations." },
    { code: "QRN", question: "Aveți interferențe atmosferice?", answer: "Am interferențe atmosferice / zgomot natural.", questionEn: "Are you experiencing atmospheric interference?", answerEn: "I am experiencing atmospheric interference / natural noise." },
    { code: "QRP", question: "Să reduc puterea de emisie?", answer: "Reduceți puterea / Emit cu putere mică.", questionEn: "Shall I reduce my transmit power?", answerEn: "Reduce your power / I am transmitting at low power." },
    { code: "QRT", question: "Să opresc emisiunea?", answer: "Opriți emisiunea / Opresc emisia (închid stația).", questionEn: "Shall I stop transmitting?", answerEn: "Stop transmitting / I am stopping transmission." },
    { code: "QRZ", question: "Cine mă apelează?", answer: "Sunteți apelat de...", questionEn: "Who is calling me?", answerEn: "You are being called by..." },
    { code: "QSB", question: "Semnalul meu are fluctuații (fading)?", answer: "Semnalul dumneavoastră are fading.", questionEn: "Is my signal fading?", answerEn: "Your signal is fading." },
    { code: "QSL", question: "Confirmați recepția?", answer: "Confirm recepția / Voi trimite card QSL.", questionEn: "Can you confirm receipt?", answerEn: "I confirm receipt / I will send a QSL card." },
    { code: "QSO", question: "Puteți comunica direct cu...?", answer: "Legătură radio directă confirmată.", questionEn: "Can you communicate directly with...?", answerEn: "Direct radio contact confirmed." },
    { code: "QSY", question: "Să schimb frecvența de lucru pe...?", answer: "Schimbați frecvența de lucru pe...", questionEn: "Shall I change to another frequency?", answerEn: "Change to another frequency..." },
    { code: "QTH", question: "Care este locația dumneavoastră?", answer: "Locația/poziția mea este...", questionEn: "What is your location?", answerEn: "My location is..." },
  ];

  const filteredQCodes = qCodes.filter(
    (item) =>
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (locale === "en" ? item.questionEn : item.question).toLowerCase().includes(searchTerm.toLowerCase()) ||
      (locale === "en" ? item.answerEn : item.answer).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const phonetics = [
    { letter: "A", word: "Alfa" }, { letter: "B", word: "Bravo" }, { letter: "C", word: "Charlie" },
    { letter: "D", word: "Delta" }, { letter: "E", word: "Echo" }, { letter: "F", word: "Foxtrot" },
    { letter: "G", word: "Golf" }, { letter: "H", word: "Hotel" }, { letter: "I", word: "India" },
    { letter: "J", word: "Juliett" }, { letter: "K", word: "Kilo" }, { letter: "L", word: "Lima" },
    { letter: "M", word: "Mike" }, { letter: "N", word: "November" }, { letter: "O", word: "Oscar" },
    { letter: "P", word: "Papa" }, { letter: "Q", word: "Quebec" }, { letter: "R", word: "Romeo" },
    { letter: "S", word: "Sierra" }, { letter: "T", word: "Tango" }, { letter: "U", word: "Uniform" },
    { letter: "V", word: "Victor" }, { letter: "W", word: "Whiskey" }, { letter: "X", word: "X-ray" },
    { letter: "Y", word: "Yankee" }, { letter: "Z", word: "Zulu" },
  ];

  const digits = [
    { digit: "0", standard: "Zero", itu: "Nadazero" },
    { digit: "1", standard: "One", itu: "Unaone" },
    { digit: "2", standard: "Two", itu: "Bissotwo" },
    { digit: "3", standard: "Three", itu: "Terrathree" },
    { digit: "4", standard: "Four", itu: "Kartefour" },
    { digit: "5", standard: "Five", itu: "Pantafive" },
    { digit: "6", standard: "Six", itu: "Soxisix" },
    { digit: "7", standard: "Seven", itu: "Setteseven" },
    { digit: "8", standard: "Eight", itu: "Oktoeight" },
    { digit: "9", standard: "Nine", itu: "Novanine" },
  ];

  const abbreviations = [
    { code: "73", meaning: "Toate cele bune / Salutări cordiale (Best regards)", meaningEn: "Best regards / All the best" },
    { code: "88", meaning: "Dragoste și îmbrățișări (Love and kisses - adresat YL/XYL)", meaningEn: "Love and kisses (traditionally exchanged between operators who are close to one another)" },
    { code: "RST", meaning: "Raport de recepție (Readability, Signal, Tone)", meaningEn: "Readability, Signal Strength, Tone — a reception report" },
    { code: "CQ", meaning: "Apel general (\"Seek you\")", meaningEn: "A general call to any station (often explained as ‘seek you’)" },
    { code: "OM", meaning: "Old Man (Operator radioamator bărbat)", meaningEn: "Old Man — an informal term for a male amateur radio operator" },
    { code: "YL", meaning: "Young Lady (Femeie radioamator necăsătorită / domnișoară)", meaningEn: "Young Lady — a female amateur radio operator" },
    { code: "XYL", meaning: "Ex-Young Lady (Soția radioamatorului)", meaningEn: "A radio operator’s wife; a traditional, dated term" },
    { code: "FB", meaning: "Fine Business (Foarte bine / Excelent)", meaningEn: "Fine business — very good / excellent" },
    { code: "PSE", meaning: "Please (Vă rog)", meaningEn: "Please" },
    { code: "RIG", meaning: "Echipamentul de radiocomunicații (transceiver / stație)", meaningEn: "Radio equipment (transceiver / station)" },
    { code: "OP", meaning: "Operator", meaningEn: "Operator" },
    { code: "BK", meaning: "Break (Întrerupere scurtă / solicitare de intrare rapidă)", meaningEn: "Break — a brief interruption or request to join a contact" },
    { code: "SK", meaning: "Silent Key (Radioamator decedat) / semnal CW de încheiere", meaningEn: "Silent Key — a deceased radio amateur; also a CW sign-off" },
    { code: "DE", meaning: "De la / Aici este (ex: CQ DE YO3XXX)", meaningEn: "From / This is (e.g. CQ DE YO3XXX)" },
    { code: "CUL", meaning: "See You Later (Pe curând)", meaningEn: "See you later" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        
        {/* BARA RETUR */}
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
                {t("pregatire.practical", "Modul Practic • ITU / IARU")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {t("pregatire.qcodeTitle", "Codul Q & Proceduri de Trafic Radio")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                {t("pregatire.qcodeDescription", "Ghid complet pentru comunicarea radio: codul Q, alfabetul fonetic internațional, raportul RST și normele de conduită pe bandă.")}
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/pregatire/simulare"
                className="w-full sm:w-auto bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                  <Radio size={16} /> {t("pregatire.practiceTraffic", "Exersează Grile Trafic")}
              </Link>
            </div>
          </div>
        </section>

        {/* NAVIGARE SUB-SECTIUNI */}
        <nav className="flex overflow-x-auto p-1 bg-slate-200/70 dark:bg-white/[0.06] rounded-2xl text-xs font-bold gap-1 no-scrollbar">
          {[
            { id: "qcode", label: t("pregatire.qcodeTab", "Codul Q"), icon: Radio },
            { id: "phonetic", label: t("pregatire.phoneticTab", "Alfabet Fonetic"), icon: Volume2 },
            { id: "abbreviations", label: t("pregatire.abbreviationsTab", "Abrevieri"), icon: BookOpen },
            { id: "rst", label: t("pregatire.rstTab", "Sistemul RST"), icon: Zap },
            { id: "procedures", label: t("pregatire.proceduresTab", "Proceduri & Pericol"), icon: ShieldAlert },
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

        {/* SUB-SECTIUNE 1: CODUL Q */}
        {activeTab === "qcode" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Radio className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Codul Q Esențial", "Essential Q Codes")}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 mt-0.5">
                    {tr("Sensul codului devine", "A Q code is phrased as a question")} <strong>{tr("interogativ", "a question")}</strong> {tr("atunci când este urmat de semnul întrebării", "when followed by a question mark")} (<strong>?</strong>).
                  </p>
                </div>

                {/* SEARCH INPUT */}
                <div className="relative min-w-[220px]">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                  <input
                    type="text"
                    placeholder={tr("Caută cod Q sau sens...", "Search Q codes or meanings...")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 dark:text-zinc-100 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 transition dark:placeholder:text-zinc-400"
                  />
                </div>
              </div>

              {/* TABLE COD Q */}
              <div className="overflow-x-auto border border-slate-200 dark:border-white/[0.08] rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-300 font-bold dark:bg-zinc-800">
                      <th className="p-3 w-24">Cod Q</th>
                      <th className="p-3">{tr("Semnificație ca Întrebare (cu ?)", "Meaning as a Question (with ?)")}</th>
                      <th className="p-3">{tr("Semnificație ca Afirmație / Răspuns", "Meaning as a Statement / Answer")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700 dark:text-zinc-300 dark:divide-white/10">
                    {filteredQCodes.map((item) => (
                      <tr key={item.code} className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-purple-700 text-sm dark:text-purple-300 ">{item.code}</td>
                        <td className="p-3 italic text-slate-600 dark:text-zinc-400">{locale === "en" ? item.questionEn : item.question}</td>
                        <td className="p-3 font-medium text-slate-900 dark:text-white">{locale === "en" ? item.answerEn : item.answer}</td>
                      </tr>
                    ))}
                    {filteredQCodes.length === 0 && (
                      <tr>
                        <td colSpan={3} className="p-4 text-center text-xs text-slate-500 dark:text-zinc-400">
                          {tr("Nu a fost găsit niciun cod Q conform căutării.", "No Q codes match your search.")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 2: ALFABET FONETIC & CIFRE */}
        {activeTab === "phonetic" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Volume2 className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Alfabetul Fonetic Internațional (ICAO / ITU)", "International Phonetic Alphabet (ICAO / ITU)")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Utilizat pentru deletarea clară a indicativelor și numelor pe frecvență.", "Used to spell callsigns and names clearly over the air.")}
                </p>
              </div>

              {/* GRID LITERE */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Litere (A – Z)", "Letters (A–Z)")}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-xs">
                  {phonetics.map((p) => (
                    <div key={p.letter} className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-2.5 rounded-xl flex items-center gap-2">
                      <span className="font-black text-purple-700 text-sm w-4 dark:text-purple-300 ">{p.letter}</span>
                      <span className="font-semibold text-slate-800 dark:text-zinc-100">{p.word}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GRID CIFRE */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/[0.06]">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Pronunția Cifrelor (ICAO / ITU)", "Number Pronunciation (ICAO / ITU)")}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5 text-xs">
                  {digits.map((d) => (
                    <div key={d.digit} className="bg-purple-50/60 border border-purple-200 p-3 rounded-xl space-y-0.5 dark:bg-purple-950/30 dark:border-purple-400/25 ">
                      <div className="flex justify-between items-center">
                        <span className="font-black text-slate-900 dark:text-white text-base">{d.digit}</span>
                        <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded dark:text-purple-300 dark:bg-purple-950/30 ">{d.standard}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-zinc-400 italic">{tr("Varianta ITU:", "ITU pronunciation:")} <strong>{d.itu}</strong></p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 3: ABREVIERI INTERNATIONALE */}
        {activeTab === "abbreviations" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Abrevieri Internaționale Uzuale (CW / Phone)", "Common International Abbreviations (CW / Voice)")}
              </h2>
              <p className="text-xs text-slate-600 dark:text-zinc-400">
                {tr("Abrevieri folosite frecvent în transmisiunile de telegrafie și fonie pentru eficientizarea comunicării.", "Common abbreviations used in Morse and voice communications to keep exchanges concise.")}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                {abbreviations.map((item) => (
                  <div key={item.code} className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-3.5 rounded-xl space-y-1">
                    <span className="text-sm font-black text-purple-700 block dark:text-purple-300 ">{item.code}</span>
                    <p className="text-xs text-slate-700 dark:text-zinc-300 leading-normal">{locale === "en" ? item.meaningEn : item.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 4: SISTEMUL RST */}
        {activeTab === "rst" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Zap className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Sistemul de Raportare RST", "RST Reporting System")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Sistem standardizat pentru evaluarea calității semnalului recepționat.", "A standard system for assessing the quality of a received signal.")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* R - READABILITY */}
                <div className="border border-slate-200 dark:border-white/[0.08] rounded-xl p-4 space-y-2 bg-slate-50 dark:bg-zinc-900">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide block dark:text-purple-300 ">R - Readability</span>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">{tr("Scara 1 – 5", "Scale: 1–5")}</p>
                  <ul className="text-xs text-slate-700 dark:text-zinc-300 space-y-1">
                    <li><strong>1:</strong> {tr("Unreadable (Neligibil)", "Unreadable")}</li>
                    <li><strong>2:</strong> {tr("Barely readable (Abia lizibil)", "Barely readable")}</li>
                    <li><strong>3:</strong> {tr("Readable with difficulty (Cu dificultate)", "Readable with difficulty")}</li>
                    <li><strong>4:</strong> Readable with practically no difficulty</li>
                    <li><strong>5:</strong> {tr("Perfectly readable (Perfect lizibil)", "Perfectly readable")}</li>
                  </ul>
                </div>

                {/* S - SIGNAL STRENGTH */}
                <div className="border border-slate-200 dark:border-white/[0.08] rounded-xl p-4 space-y-2 bg-slate-50 dark:bg-zinc-900">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide block dark:text-purple-300 ">S - Signal Strength</span>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">{tr("Scara 1 – 9", "Scale: 1–9")}</p>
                  <ul className="text-xs text-slate-700 dark:text-zinc-300 space-y-1">
                    <li><strong>1:</strong> {tr("Semnal abia perceptibil", "Barely perceptible signal")}</li>
                    <li><strong>5:</strong> {tr("Semnal moderat / bun", "Moderate / good signal")}</li>
                    <li><strong>9:</strong> {tr("Semnal extrem de puternic", "Extremely strong signal")}</li>
                  </ul>
                  <p className="text-[11px] text-purple-900 bg-purple-100 p-2 rounded-lg italic dark:text-purple-300 dark:bg-purple-950/30 ">
                    {tr("Peste S9 se exprimă în dB (ex: S9 + 20dB).", "Readings above S9 are expressed in dB (e.g. S9 + 20 dB).")}
                  </p>
                </div>

                {/* T - TONE */}
                <div className="border border-slate-200 dark:border-white/[0.08] rounded-xl p-4 space-y-2 bg-slate-50 dark:bg-zinc-900">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide block dark:text-purple-300 ">{tr("T - Tone (Calitate Ton)", "T - Tone Quality")}</span>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">{tr("Scara 1 – 9 (Exclusiv Morse / CW)", "Scale: 1–9 (Morse / CW only)")}</p>
                  <ul className="text-xs text-slate-700 dark:text-zinc-300 space-y-1">
                    <li><strong>1:</strong> {tr("Ton brut, alternativ, cu zgomot", "Very rough, alternating tone with strong hum")}</li>
                    <li><strong>9:</strong> {tr("Ton pur de curent continuu (Pure DC)", "Pure, steady tone")}</li>
                  </ul>
                  <p className="text-[11px] text-slate-600 dark:text-zinc-400 bg-slate-200/60 p-2 rounded-lg dark:bg-zinc-800/60">
                    <em>{tr("Notă:", "Note:")}</em> {tr("În fonie se folosește doar", "For voice contacts, use only")} <strong>RS</strong> (e.g. the standard report <strong>59</strong>).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 5: PROCEDURI QSO, REPETOARE SI URGENTA */}
        {activeTab === "procedures" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              {/* CQ CALL */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide flex items-center gap-2">
                  <PhoneCall size={16} className="text-purple-700 dark:text-purple-300 " /> {tr("Inițierea unui Apel General (CQ)", "Making a General Call (CQ)")}
                </h3>
                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2 text-xs">
                  <p className="text-slate-700 dark:text-zinc-300">
                    {tr("Înainte de emisie, se ascultă frecvența și se întreabă dacă este liberă:", "Before transmitting, listen to the frequency and check whether it is in use:")} <strong className="text-purple-700 dark:text-purple-300 ">"Is the frequency in use?"</strong> {tr("sau", "or")} <strong className="text-purple-700 dark:text-purple-300 ">"QRL?"</strong>.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div className="bg-white p-3 rounded-lg border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900">
                      <strong className="block text-slate-900 dark:text-white mb-1">{tr("În Fonie (SSB/FM):", "Voice (SSB/FM):")}</strong>
                      <code className="text-purple-800 text-[11px] dark:text-purple-300 ">"CQ CQ CQ, this is YO3XXX, YO3XXX calling and standing by"</code>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900">
                      <strong className="block text-slate-900 dark:text-white mb-1">{tr("În Telegrafie (CW):", "Morse (CW):")}</strong>
                      <code className="text-purple-800 text-[11px] dark:text-purple-300 ">CQ CQ CQ DE YO3XXX YO3XXX K</code>
                    </div>
                  </div>
                </div>
              </div>

              {/* REPETOARE & FRECVENTE APEL */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase">{tr("Reguli Utilizare Repetoare (RPT)", "Repeater Operating Etiquette (RPT)")}</h4>
                  <ul className="text-xs text-slate-600 dark:text-zinc-400 space-y-1.5 list-disc list-inside">
                    <li>{tr("Destinate extinderii razei în VHF/UHF, nu conversațiilor locale lungi.", "Repeaters extend VHF/UHF range; keep local conversations brief.")}</li>
                    <li>{tr("Nu se lansează", "Don’t call")} "CQ"; {tr("se transmite indicativul propriu (ex:", "identify yourself by callsign (e.g.")} <em>"YO3XXX listening"</em>).</li>
                    <li>{tr("Se lasă o pauză de 1-2 secunde între schimburi (squelch tail) pentru apeluri de urgență.", "Leave a 1–2 second pause between transmissions so emergency stations can break in.")}</li>
                  </ul>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase">{tr("Frecvențe de Apel Internaționale", "Common Calling Frequencies")}</h4>
                  <ul className="text-xs text-slate-600 dark:text-zinc-400 space-y-2">
                    <li>
                      <strong className="text-purple-700 dark:text-purple-300 ">145.500 MHz FM</strong> – {tr("Banda VHF (2 metri). După contact, stațiile fac QSY pe un alt canal (ex: 145.525 MHz).", "VHF (2-meter) band. After making contact, move to another channel (e.g. 145.525 MHz).")}
                    </li>
                    <li>
                      <strong className="text-purple-700 dark:text-purple-300 ">433.500 MHz FM</strong> – {tr("Banda UHF (70 cm).", "UHF (70-centimeter) band.")}
                    </li>
                  </ul>
                </div>
              </div>

              {/* PERICOL SI URGENTA */}
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl space-y-3 dark:bg-rose-950/30 dark:border-rose-400/25 ">
                <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-2 dark:text-rose-300 ">
                  <ShieldAlert size={18} className="text-rose-600 dark:text-rose-300 " /> {tr("Semnale de Pericol și Urgență", "Distress & Urgency Signals")}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-rose-200 dark:bg-zinc-900 dark:border-rose-400/25 ">
                    <strong className="text-rose-700 block text-sm dark:text-rose-300 ">MAYDAY</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px] mt-1">{tr("Pericol extrem și iminent (salvarea vieții). Prioritate absolută.", "Grave and imminent danger; life is at risk. Absolute priority.")}</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-rose-200 dark:bg-zinc-900 dark:border-rose-400/25 ">
                    <strong className="text-amber-700 block text-sm dark:text-amber-300 ">PAN PAN</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px] mt-1">{tr("Urgență privind siguranța unui vehicul/persoană, fără pericol iminent de moarte.", "Urgency concerning the safety of a person or vehicle, without immediate danger to life.")}</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-rose-200 dark:bg-zinc-900 dark:border-rose-400/25 ">
                    <strong className="text-rose-800 block text-sm dark:text-rose-300 ">CQ EMERGENCY / SOS</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px] mt-1">{tr("SOS (... --- ...) exclusiv în CW. Toate stațiile trebuie să oprească emisia și să acorde asistență.", "SOS (... --- ...) in CW only. All stations must stop transmitting and provide assistance.")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">{tr("Vrei să verifici dacă stăpânești Codul Q?", "Ready to check your Q-code knowledge?")}</h3>
            <p className="text-xs text-slate-400">{tr("Încearcă chestionarele dedicate procedurilor de trafic și etichetei radio.", "Try the quizzes on operating procedures and radio etiquette.")}</p>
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
