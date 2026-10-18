"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale } from "@/context/LocaleContext";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Zap,
  Filter,
  Layers,
  Award,
  BookMarked
} from "lucide-react";

interface Question {
  id: number;
  chapterId: string;
  chapterTitle: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// Baza de date cu întrebări structurate pe capitole
const CHAPTERS_DATA = [
  { id: "toate", name: "Toate Capitolele", icon: Layers },
  { id: "legislatie", name: "1. Legislație & Reglementări", icon: BookMarked },
  { id: "operare", name: "2. Proceduri de Operare", icon: Zap },
  { id: "electronica", name: "3. Electrotehnică & Radiotehnică", icon: BookOpen },
  { id: "antene", name: "4. Antene & Propagare", icon: Award },
];

const QUESTIONS_DATABASE: Question[] = [
  // Capitolul 1: Legislație
  {
    id: 1,
    chapterId: "legislatie",
    chapterTitle: "Legislație & Reglementări",
    question: "Care este autoritatea națională din România care reglementează și administrează spectrul de frecvențe radio?",
    options: [
      "Ministerul Transporturilor și Infrastructurii",
      "Autoritatea Națională pentru Administrare și Reglementare în Comunicații (ANCOM)",
      "Serviciul de Telecomunicații Speciale (STS)",
      "Consiliul Național al Audiovizualului (CNA)"
    ],
    correctIndex: 1,
    explanation: "ANCOM este autoritatea unică din România care administrează spectrul radio și eliberează autorizațiile de radioamator."
  },
  {
    id: 2,
    chapterId: "legislatie",
    chapterTitle: "Legislație & Reglementări",
    question: "Ce document atestă capacitatea tehnică și cunoștințele operative ale unui radioamator?",
    options: [
      "Permisul de conducere radio",
      "Certificatul de armonizare HREC",
      "Certificatul de operator radioamator",
      "Licența de emisie comercială"
    ],
    correctIndex: 2,
    explanation: "Certificatul de operator radioamator se obține în urma examenului ANCOM și atestă pregătirea de specialitate."
  },

  // Capitolul 2: Proceduri de Operare
  {
    id: 3,
    chapterId: "operare",
    chapterTitle: "Proceduri de Operare",
    question: "Ce reprezintă codul Q 'QTH' în traficul radiotelegrafic și radiotelefonic?",
    options: [
      "Puterea emițătorului dumneavoastră",
      "Locația sau poziția geografică a stației",
      "Ora exactă a apelului",
      "Frecvența exactă de lucru"
    ],
    correctIndex: 1,
    explanation: "QTH indică locația/adresa stației. Ex: 'QTH-ul meu este București'."
  },
  {
    id: 4,
    chapterId: "operare",
    chapterTitle: "Proceduri de Operare",
    question: "Ce înseamnă codul 'CQ' transmis în fonie sau telegrafie?",
    options: [
      "Apel general către toate stațiile",
      "Încheierea definitivă a transmisiei",
      "Solicitare de schimbare a frecvenței",
      "Semnal de urgență extremă"
    ],
    correctIndex: 0,
    explanation: "'CQ' este apelul general prin care o stație invită orice altă stație disponibilă la un contact radio."
  },
  {
    id: 5,
    chapterId: "operare",
    chapterTitle: "Proceduri de Operare",
    question: "Ce tip de modulație este utilizat preponderent în benzile de HF (unde scurte) pentru semnalul SSB pe 20 de metri (14 MHz)?",
    options: [
      "LSB (Lower Sideband)",
      "USB (Upper Sideband)",
      "AM (Modulație de Amplitudine)",
      "FM (Modulație de Frecvență)"
    ],
    correctIndex: 1,
    explanation: "Conform convențiilor internaționale, în benzile peste 10 MHz (inclusiv banda de 20m) se utilizează modulația USB."
  },

  // Capitolul 3: Electrotehnică & Radiotehnică
  {
    id: 6,
    chapterId: "electronica",
    chapterTitle: "Electrotehnică & Radiotehnică",
    question: "Ce curent circulă printr-o rezistență de 10 kΩ când la capetele acesteia se aplică o tensiune continuă de 15 V?",
    options: ["150 mA", "15 mA", "1,5 mA", "0,15 mA"],
    correctIndex: 2,
    explanation: "Conform legii lui Ohm: I = U / R = 15 V / 10.000 Ω = 0,0015 A = 1,5 mA."
  },
  {
    id: 7,
    chapterId: "electronica",
    chapterTitle: "Electrotehnică & Radiotehnică",
    question: "Pentru ce tensiune aplicată la bornele unei rezistențe de 100 Ω puterea disipată de aceasta este de 100 W?",
    options: ["50 V", "100 V", "150 V", "200 V"],
    correctIndex: 1,
    explanation: "Formula puterii: P = U² / R => U² = P × R = 100 W × 100 Ω = 10.000 => U = √10.000 = 100 V."
  },
  {
    id: 8,
    chapterId: "electronica",
    chapterTitle: "Electrotehnică & Radiotehnică",
    question: "Care este valoarea de vârf (Uv) a unui semnal sinusoidal cu valoarea eficace Uef = 1 V?",
    options: ["Uv = 0,7 V", "Uv = 1,41 V", "Uv = 1,83 V", "Uv = 2,28 V"],
    correctIndex: 1,
    explanation: "Pentru un semnal sinusoidal: Uv = Uef × √2 = 1 V × 1,414 ≈ 1,41 V."
  },

  // Capitolul 4: Antene & Propagare
  {
    id: 9,
    chapterId: "antene",
    chapterTitle: "Antene & Propagare",
    question: "Care este lungimea fizică aproximativă a unui dipol simetric de jumătate de undă (λ/2) pentru frecvența de 14 MHz?",
    options: ["5,15 metri", "10,25 metri", "20,5 metri", "40 metri"],
    correctIndex: 1,
    explanation: "Formula aproximativă: L (m) = 142.5 / f (MHz) => 142.5 / 14 ≈ 10.18 - 10.25 metri."
  },
  {
    id: 10,
    chapterId: "antene",
    chapterTitle: "Antene & Propagare",
    question: "Ce strat al ionosferei este responsabil pentru reflectarea undelor scurte (HF) pe distanțe lungi în timpul nopții?",
    options: ["Stratul D", "Stratul E", "Stratul F (F2)", "Tropopauza"],
    correctIndex: 2,
    explanation: "Stratul F (care noaptea rămâne ca o singură regiune ionizată) permite propagarea la mare distanță (DX) pe unde scurte."
  }
];

const ENGLISH_QUESTIONS: Record<number, Omit<Question, "id" | "chapterId" | "correctIndex">> = {
  1: { chapterTitle: "Regulations & licensing", question: "Which national authority in Romania regulates and administers the radio-frequency spectrum?", options: ["Ministry of Transport and Infrastructure", "National Authority for Management and Regulation in Communications (ANCOM)", "Special Telecommunications Service (STS)", "National Audiovisual Council (CNA)"], explanation: "ANCOM is Romania's authority for managing the radio spectrum and issuing amateur-radio authorisations." },
  2: { chapterTitle: "Regulations & licensing", question: "Which document certifies an amateur radio operator's technical knowledge and operating skills?", options: ["Radio driving permit", "HREC harmonisation certificate", "Amateur radio operator certificate", "Commercial transmission licence"], explanation: "The amateur radio operator certificate is obtained by passing the ANCOM examination and confirms the required specialist knowledge." },
  3: { chapterTitle: "Operating procedures", question: "What does the Q-code “QTH” mean in radiotelegraphy and radiotelephony?", options: ["Your transmitter power", "The station's location or geographic position", "The exact time of the call", "The exact operating frequency"], explanation: "QTH refers to a station's location. For example: “My QTH is Bucharest.”" },
  4: { chapterTitle: "Operating procedures", question: "What does “CQ” mean when sent by voice or Morse code?", options: ["A general call to all stations", "A final end-of-transmission signal", "A request to change frequency", "An extreme emergency signal"], explanation: "CQ is a general call inviting any available station to make contact." },
  5: { chapterTitle: "Operating procedures", question: "Which sideband is commonly used for SSB voice operation on the 20-metre (14 MHz) amateur band?", options: ["LSB (lower sideband)", "USB (upper sideband)", "AM (amplitude modulation)", "FM (frequency modulation)"], explanation: "Amateur-radio convention uses USB for SSB above 10 MHz, including the 20-metre band." },
  6: { chapterTitle: "Electronics & radio", question: "What current flows through a 10 kΩ resistor when 15 V DC is applied across it?", options: ["150 mA", "15 mA", "1.5 mA", "0.15 mA"], explanation: "By Ohm's law, I = V / R = 15 V / 10,000 Ω = 0.0015 A = 1.5 mA." },
  7: { chapterTitle: "Electronics & radio", question: "What voltage across a 100 Ω resistor causes it to dissipate 100 W?", options: ["50 V", "100 V", "150 V", "200 V"], explanation: "Using P = V² / R, V = √(P × R) = √(100 W × 100 Ω) = 100 V." },
  8: { chapterTitle: "Electronics & radio", question: "What is the peak voltage (Vp) of a sine wave with an RMS voltage of 1 V?", options: ["Vp = 0.7 V", "Vp = 1.41 V", "Vp = 1.83 V", "Vp = 2.28 V"], explanation: "For a sine wave, Vp = Vrms × √2 = 1 V × 1.414 ≈ 1.41 V." },
  9: { chapterTitle: "Antennas & propagation", question: "What is the approximate physical length of a half-wave dipole at 14 MHz?", options: ["5.15 metres", "10.25 metres", "20.5 metres", "40 metres"], explanation: "A common estimate for a half-wave dipole is L (m) ≈ 142.5 / f (MHz), giving about 10.2 metres at 14 MHz. Final length depends on the installation and should be tuned." },
  10: { chapterTitle: "Antennas & propagation", question: "Which ionospheric region supports long-distance HF propagation at night?", options: ["D region", "E region", "F region (F2)", "Tropopause"], explanation: "The F region supports long-distance HF propagation. At night, the F1 and F2 regions generally merge into a single F region." },
};

export default function GrilePeCapitolePage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [selectedChapter, setSelectedChapter] = useState<string>("toate");
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<number, boolean>>({});

  // Filtrare întrebări în funcție de capitolul selectat
  const filteredQuestions = QUESTIONS_DATABASE.filter(
    (q) => selectedChapter === "toate" || q.chapterId === selectedChapter
  );

  const localizedQuestions = filteredQuestions.map((question) => {
    const english = ENGLISH_QUESTIONS[question.id];
    return locale === "en" && english ? { ...question, ...english } : question;
  });
  const currentQ = localizedQuestions[currentIdx] || localizedQuestions[0];

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapter(chapterId);
    setCurrentIdx(0);
  };

  const handleOptionClick = (questionId: number, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    // Deschide automat explicația după selecție
    setShowExplanations((prev) => ({ ...prev, [questionId]: true }));
  };

  const resetChapterProgress = () => {
    setSelectedAnswers({});
    setShowExplanations({});
    setCurrentIdx(0);
  };

  return (
    <div className="bg-slate-50 dark:bg-[#09090b] min-h-screen flex flex-col font-sans text-slate-800 dark:text-zinc-100 dark:text-zinc-100">
      <Navbar />

      <main className="max-w-6xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 flex-grow">
        {/* Link Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors dark:hover:text-emerald-300 "
          >
            <ArrowLeft className="w-4 h-4" />
            {tr("Înapoi la centrul de pregătire", "Back to the exam prep centre")}
          </Link>
        </div>

        {/* Titlu & Descriere */}
        <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            {tr("Învățare pe capitole", "Topic-based practice")}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {tr("Întrebări de examen pe capitole", "Exam questions by topic")}
          </h1>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base max-w-3xl leading-relaxed">
            {tr("Exersează întrebări organizate pe domenii de studiu. Alege un capitol pentru a recapitula materia pas cu pas și consultă explicațiile după fiecare răspuns.", "Practise questions grouped by subject. Choose a chapter to review each topic step by step, with an explanation after every answer.")}
          </p>
        </div>

        {/* Selector de Capitole */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CHAPTERS_DATA.map((ch) => {
            const Icon = ch.icon;
            const isActive = selectedChapter === ch.id;
            return (
              <button
                key={ch.id}
                onClick={() => handleSelectChapter(ch.id)}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  isActive
                    ? "border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20 shadow-sm dark:bg-emerald-950/30 "
                    : "border-slate-200 dark:border-white/[0.08] bg-white hover:border-slate-300 hover:bg-slate-50 dark:bg-zinc-900 dark:hover:border-white/10 dark:hover:bg-zinc-900 "
                }`}
              >
                <Icon
                  className={`w-6 h-6 mb-3 ${
                    isActive ? "text-emerald-600 dark:text-emerald-300 " : "text-slate-400"
                  }`}
                />
                <span
                  className={`text-xs sm:text-sm font-bold leading-tight ${
                    isActive ? "text-emerald-950 dark:text-emerald-300 " : "text-slate-700 dark:text-zinc-300"
                  }`}
                >
                  {locale === "en" ? ({ toate: "All topics", legislatie: "1. Regulations & licensing", operare: "2. Operating procedures", electronica: "3. Electronics & radio", antene: "4. Antennas & propagation" } as Record<string, string>)[ch.id] : ch.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Zona de Întrebări & Zona Interactivă */}
        {filteredQuestions.length > 0 ? (
          <div className="space-y-6">
            {/* Header Progres & Navigare */}
            <div className="bg-white dark:bg-[#121215] rounded-2xl p-4 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl dark:text-emerald-300 dark:bg-emerald-950/30 ">
                  {currentQ.chapterTitle}
                </span>
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                  {tr(`Întrebarea ${currentIdx + 1} din ${filteredQuestions.length}`, `Question ${currentIdx + 1} of ${filteredQuestions.length}`)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={resetChapterProgress}
                  className="px-3 py-1.5 border border-slate-200 dark:border-white/[0.08] hover:bg-slate-100 text-slate-600 dark:text-zinc-400 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all dark:hover:bg-zinc-800"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {tr("Resetează", "Reset progress")}
                </button>
              </div>
            </div>

            {/* Cardul Întrebării Curente */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {currentQ.question}
              </h2>

              {/* Opțiunile de răspuns */}
              <div className="space-y-3">
                {currentQ.options.map((option, optIdx) => {
                  const userChoice = selectedAnswers[currentQ.id];
                  const hasAnswered = userChoice !== undefined;
                  const isSelected = userChoice === optIdx;
                  const isCorrect = currentQ.correctIndex === optIdx;

                  let cardStyle = "border-slate-200 dark:border-white/[0.08] bg-slate-50/50 text-slate-700 dark:text-zinc-300 hover:bg-slate-100/80 hover:border-slate-300 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/80 dark:hover:border-white/10 ";
                  let badgeStyle = "bg-slate-200 text-slate-600 dark:text-zinc-400 dark:bg-zinc-800 ";

                  if (hasAnswered) {
                    if (isCorrect) {
                      cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/40 font-medium";
                      badgeStyle = "bg-emerald-700 text-white";
                    } else if (isSelected) {
                      cardStyle = "border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-400/10 dark:text-rose-200 dark:border-rose-400/40 font-medium";
                      badgeStyle = "bg-rose-600 text-white";
                    } else {
                      cardStyle = "border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-zinc-900 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={hasAnswered}
                      onClick={() => handleOptionClick(currentQ.id, optIdx)}
                      className={`w-full p-4 rounded-2xl text-left text-sm transition-all flex items-start gap-3 border ${cardStyle}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 transition-all ${badgeStyle}`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="leading-relaxed flex-grow">{option}</span>
                      {hasAnswered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                      )}
                      {hasAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0 dark:text-rose-300 " />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explicația detaliată (afișată după selecție sau la cerere) */}
              {showExplanations[currentQ.id] && (
                <div className="p-4 sm:p-5 bg-amber-50/60 border border-amber-200 rounded-2xl text-xs sm:text-sm space-y-2 animate-in fade-in duration-200 dark:bg-amber-950/30 dark:border-amber-400/25 ">
                  <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300">
                    <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-300 " />
                    {tr("Explicație și context:", "Explanation & context:")}
                  </div>
                  <p className="text-amber-950 dark:text-amber-200 leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Navigare Înapoi / Înainte */}
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-white/[0.06] pt-6">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white text-slate-700 dark:text-zinc-300 font-semibold text-sm disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-900"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {tr("Întrebarea anterioară", "Previous question")}
                </button>

                <button
                  onClick={() => setCurrentIdx((prev) => Math.min(filteredQuestions.length - 1, prev + 1))}
                  disabled={currentIdx === filteredQuestions.length - 1}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm disabled:opacity-40 hover:bg-emerald-700 flex items-center gap-1 shadow-sm transition-all"
                >
                  {tr("Întrebarea următoare", "Next question")}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Selector de Întrebări (Harta Capitolului) */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-5 border border-slate-200 dark:border-white/[0.08] shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 block uppercase tracking-wider">
                {tr(`Indexul întrebărilor (${filteredQuestions.length})`, `Question index (${filteredQuestions.length})`)}
              </span>

              <div className="flex flex-wrap gap-2">
                {filteredQuestions.map((q, idx) => {
                  const userAns = selectedAnswers[q.id];
                  const isCurrent = idx === currentIdx;
                  const isAnswered = userAns !== undefined;
                  const isCorrect = userAns === q.correctIndex;

                  let btnColor = "bg-slate-100 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-800 ";
                  if (isAnswered) {
                    btnColor = isCorrect
                      ? "bg-emerald-700 text-white"
                      : "bg-rose-700 text-white";
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`w-9 h-9 rounded-xl font-bold text-xs transition-all flex items-center justify-center ${btnColor} ${
                        isCurrent ? "ring-2 ring-slate-900 border-2 border-white" : ""
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#121215] rounded-3xl p-12 text-center border border-slate-200 dark:border-white/[0.08] space-y-3">
            <p className="text-slate-500 dark:text-zinc-400 font-medium">
              {tr("Nu există întrebări disponibile pentru acest capitol.", "There are no questions available for this topic right now.")}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
