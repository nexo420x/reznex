"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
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
  const [activeTab, setActiveTab] = useState<"qcode" | "phonetic" | "abbreviations" | "rst" | "procedures">("qcode");
  const [searchTerm, setSearchTerm] = useState("");

  const qCodes = [
    { code: "QRG", question: "Îmi spuneți frecvența mea exactă?", answer: "Frecvența dumneavoastră este..." },
    { code: "QRL", question: "Frecvența este ocupată?", answer: "Frecvența este ocupată / Sunt ocupat." },
    { code: "QRM", question: "Aveți interferențe de la alte stații?", answer: "Am interferențe de la alte stații (artificiale)." },
    { code: "QRN", question: "Aveți interferențe atmosferice?", answer: "Am interferențe atmosferice / zgomot natural." },
    { code: "QRP", question: "Să reduc puterea de emisie?", answer: "Reduceți puterea / Emit cu putere mică." },
    { code: "QRT", question: "Să opresc emisiunea?", answer: "Opriți emisiunea / Opresc emisia (închid stația)." },
    { code: "QRZ", question: "Cine mă apelează?", answer: "Sunteți apelat de..." },
    { code: "QSB", question: "Semnalul meu are fluctuații (fading)?", answer: "Semnalul dumneavoastră are fading." },
    { code: "QSL", question: "Confirmați recepția?", answer: "Confirm recepția / Voi trimite card QSL." },
    { code: "QSO", question: "Puteți comunica direct cu...?", answer: "Legătură radio directă confirmată." },
    { code: "QSY", question: "Să schimb frecvența de lucru pe...?", answer: "Schimbați frecvența de lucru pe..." },
    { code: "QTH", question: "Care este locația dumneavoastră?", answer: "Locația/poziția mea este..." },
  ];

  const filteredQCodes = qCodes.filter(
    (item) =>
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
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
    { code: "73", meaning: "Toate cele bune / Salutări cordiale (Best regards)" },
    { code: "88", meaning: "Dragoste și îmbrățișări (Love and kisses - adresat YL/XYL)" },
    { code: "RST", meaning: "Raport de recepție (Readability, Signal, Tone)" },
    { code: "CQ", meaning: "Apel general (\"Seek you\")" },
    { code: "OM", meaning: "Old Man (Operator radioamator bărbat)" },
    { code: "YL", meaning: "Young Lady (Femeie radioamator necăsătorită / domnișoară)" },
    { code: "XYL", meaning: "Ex-Young Lady (Soția radioamatorului)" },
    { code: "FB", meaning: "Fine Business (Foarte bine / Excelent)" },
    { code: "PSE", meaning: "Please (Vă rog)" },
    { code: "RIG", meaning: "Echipamentul de radiocomunicații (transceiver / stație)" },
    { code: "OP", meaning: "Operator" },
    { code: "BK", meaning: "Break (Întrerupere scurtă / solicitare de intrare rapidă)" },
    { code: "SK", meaning: "Silent Key (Radioamator decedat) / semnal CW de încheiere" },
    { code: "DE", meaning: "De la / Aici este (ex: CQ DE YO3XXX)" },
    { code: "CUL", meaning: "See You Later (Pe curând)" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        
        {/* BARA RETUR */}
        <div>
          <Link 
            href="/radio/licenta-ancom" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition"
          >
            <ArrowLeft size={14} /> {t("pregatire.backToStudy", "Înapoi la Modulele de Studiu")}
          </Link>
        </div>

        {/* HEADER MODUL */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                {t("pregatire.practical", "Modul Practic • ITU / IARU")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t("pregatire.qcodeTitle", "Codul Q & Proceduri de Trafic Radio")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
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
        <nav className="flex overflow-x-auto p-1 bg-slate-200/70 rounded-2xl text-xs font-bold gap-1 no-scrollbar">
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
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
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
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Radio className="text-purple-700" size={18} /> Codul Q Esențial
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Sensul codului devine <strong>interogativ</strong> atunci când este urmat de semnul întrebării (<strong>?</strong>).
                  </p>
                </div>

                {/* SEARCH INPUT */}
                <div className="relative min-w-[220px]">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                  <input
                    type="text"
                    placeholder="Caută cod Q sau sens..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
              </div>

              {/* TABLE COD Q */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                      <th className="p-3 w-24">Cod Q</th>
                      <th className="p-3">Semnificație ca Întrebare (cu ?)</th>
                      <th className="p-3">Semnificație ca Afirmație / Răspuns</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {filteredQCodes.map((item) => (
                      <tr key={item.code} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-purple-700 text-sm">{item.code}</td>
                        <td className="p-3 italic text-slate-600">{item.question}</td>
                        <td className="p-3 font-medium text-slate-900">{item.answer}</td>
                      </tr>
                    ))}
                    {filteredQCodes.length === 0 && (
                      <tr>
                        <td colSpan={3} className="p-4 text-center text-xs text-slate-500">
                          Nu a fost găsit niciun cod Q conform căutării.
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
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Volume2 className="text-purple-700" size={18} /> Alfabetul Fonetic Internațional (ICAO / ITU)
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Utilizat pentru deletarea clară a indicativelor și numelor pe frecvență.
                </p>
              </div>

              {/* GRID LITERE */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Litere (A – Z)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-xs">
                  {phonetics.map((p) => (
                    <div key={p.letter} className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl flex items-center gap-2">
                      <span className="font-black text-purple-700 text-sm w-4">{p.letter}</span>
                      <span className="font-semibold text-slate-800">{p.word}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GRID CIFRE */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Pronunția Cifrelor (ICAO / ITU)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5 text-xs">
                  {digits.map((d) => (
                    <div key={d.digit} className="bg-purple-50/60 border border-purple-200 p-3 rounded-xl space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="font-black text-slate-900 text-base">{d.digit}</span>
                        <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded">{d.standard}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 italic">Varianta ITU: <strong>{d.itu}</strong></p>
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
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="text-purple-700" size={18} /> Abrevieri Internaționale Uzuale (CW / Phone)
              </h2>
              <p className="text-xs text-slate-600">
                Abrevieri folosite frecvent în transmisiunile de telegrafie și fonie pentru eficientizarea comunicării.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                {abbreviations.map((item) => (
                  <div key={item.code} className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-1">
                    <span className="text-sm font-black text-purple-700 block">{item.code}</span>
                    <p className="text-xs text-slate-700 leading-normal">{item.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 4: SISTEMUL RST */}
        {activeTab === "rst" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="text-purple-700" size={18} /> Sistemul de Raportare RST
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Sistem standardizat pentru evaluarea calității semnalului recepționat.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* R - READABILITY */}
                <div className="border border-slate-200 rounded-xl p-4 space-y-2 bg-slate-50">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide block">R - Readability (Lizibilitate)</span>
                  <p className="text-[11px] text-slate-500">Scara 1 – 5</p>
                  <ul className="text-xs text-slate-700 space-y-1">
                    <li><strong>1:</strong> Unreadable (Neligibil)</li>
                    <li><strong>2:</strong> Barely readable (Abia lizibil)</li>
                    <li><strong>3:</strong> Readable with difficulty (Cu dificultate)</li>
                    <li><strong>4:</strong> Readable with practically no difficulty</li>
                    <li><strong>5:</strong> Perfectly readable (Perfect lizibil)</li>
                  </ul>
                </div>

                {/* S - SIGNAL STRENGTH */}
                <div className="border border-slate-200 rounded-xl p-4 space-y-2 bg-slate-50">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide block">S - Signal Strength (Tărie)</span>
                  <p className="text-[11px] text-slate-500">Scara 1 – 9</p>
                  <ul className="text-xs text-slate-700 space-y-1">
                    <li><strong>1:</strong> Semnal abia perceptibil</li>
                    <li><strong>5:</strong> Semnal moderat / bun</li>
                    <li><strong>9:</strong> Semnal extrem de puternic</li>
                  </ul>
                  <p className="text-[11px] text-purple-900 bg-purple-100 p-2 rounded-lg italic">
                    Peste S9 se exprimă în dB (ex: S9 + 20dB).
                  </p>
                </div>

                {/* T - TONE */}
                <div className="border border-slate-200 rounded-xl p-4 space-y-2 bg-slate-50">
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide block">T - Tone (Calitate Ton)</span>
                  <p className="text-[11px] text-slate-500">Scara 1 – 9 (Exclusiv Morse / CW)</p>
                  <ul className="text-xs text-slate-700 space-y-1">
                    <li><strong>1:</strong> Ton brut, alternativ, cu zgomot</li>
                    <li><strong>9:</strong> Ton pur de curent continuu (Pure DC)</li>
                  </ul>
                  <p className="text-[11px] text-slate-600 bg-slate-200/60 p-2 rounded-lg">
                    <em>Notă:</em> În fonie se folosește doar <strong>RS</strong> (ex: raportul standard <strong>59</strong>).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 5: PROCEDURI QSO, REPETOARE SI URGENTA */}
        {activeTab === "procedures" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              {/* CQ CALL */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                  <PhoneCall size={16} className="text-purple-700" /> Inițierea unui Apel General (CQ)
                </h3>
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2 text-xs">
                  <p className="text-slate-700">
                    Înainte de emisie, se ascultă frecvența și se întreabă dacă este liberă: <strong className="text-purple-700">"Is the frequency in use?"</strong> sau <strong className="text-purple-700">"QRL?"</strong>.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <strong className="block text-slate-900 mb-1">În Fonie (SSB/FM):</strong>
                      <code className="text-purple-800 text-[11px]">"CQ CQ CQ de YO3XXX, YO3XXX apelează și ascultă"</code>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <strong className="block text-slate-900 mb-1">În Telegrafie (CW):</strong>
                      <code className="text-purple-800 text-[11px]">CQ CQ CQ DE YO3XXX YO3XXX K</code>
                    </div>
                  </div>
                </div>
              </div>

              {/* REPETOARE & FRECVENTE APEL */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Reguli Utilizare Repetoare (RPT)</h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                    <li>Destinate extinderii razei în VHF/UHF, nu conversațiilor locale lungi.</li>
                    <li>Nu se lansează "CQ"; se transmite indicativul propriu (ex: <em>"YO3XXX monitorizează"</em>).</li>
                    <li>Se lasă o pauză de 1-2 secunde între schimburi (squelch tail) pentru apeluri de urgență.</li>
                  </ul>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Frecvențe de Apel Internaționale</h4>
                  <ul className="text-xs text-slate-600 space-y-2">
                    <li>
                      <strong className="text-purple-700">145.500 MHz FM</strong> – Banda VHF (2 metri). După contact, stațiile fac QSY pe un alt canal (ex: 145.525 MHz).
                    </li>
                    <li>
                      <strong className="text-purple-700">433.500 MHz FM</strong> – Banda UHF (70 cm).
                    </li>
                  </ul>
                </div>
              </div>

              {/* PERICOL SI URGENTA */}
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-2">
                  <ShieldAlert size={18} className="text-rose-600" /> Semnale de Pericol și Urgență
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-rose-200">
                    <strong className="text-rose-700 block text-sm">MAYDAY</strong>
                    <p className="text-slate-600 text-[11px] mt-1">Pericol extrem și iminent (salvarea vieții). Prioritate absolută.</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-rose-200">
                    <strong className="text-amber-700 block text-sm">PAN PAN</strong>
                    <p className="text-slate-600 text-[11px] mt-1">Urgență privind siguranța unui vehicul/persoană, fără pericol iminent de moarte.</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-rose-200">
                    <strong className="text-rose-800 block text-sm">CQ EMERGENCY / SOS</strong>
                    <p className="text-slate-600 text-[11px] mt-1">SOS (... --- ...) exclusiv în CW. Toate stațiile trebuie să oprească emisia și să acorde asistență.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">Vrei să verifici dacă stăpânești Codul Q?</h3>
            <p className="text-xs text-slate-400">Încearcă chestionarele dedicate procedurilor de trafic și etichetei radio.</p>
          </div>
          <Link
            href="/pregatire/simulare"
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition shrink-0 flex items-center gap-2"
          >
            Porneste Simulatorul <ExternalLink size={14} />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}