"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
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

export default function GrilePeCapitolePage() {
  const [selectedChapter, setSelectedChapter] = useState<string>("toate");
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<number, boolean>>({});

  // Filtrare întrebări în funcție de capitolul selectat
  const filteredQuestions = QUESTIONS_DATABASE.filter(
    (q) => selectedChapter === "toate" || q.chapterId === selectedChapter
  );

  const currentQ = filteredQuestions[currentIdx] || filteredQuestions[0];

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
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-slate-800">
      <Navbar />

      <main className="max-w-6xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 flex-grow">
        {/* Link Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la Centrul de Pregătire
          </Link>
        </div>

        {/* Titlu & Descriere */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            Învățare Tematică
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Grile pe Capitole &amp; Subiecte Examen
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            Exersați întrebările oficiale ANCOM filtrate direct pe domenii de studiu. Selectați capitolul dorit pentru a vă consolida materia pas cu pas, cu explicații tehnice imediate.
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
                    ? "border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <Icon
                  className={`w-6 h-6 mb-3 ${
                    isActive ? "text-emerald-600" : "text-slate-400"
                  }`}
                />
                <span
                  className={`text-xs sm:text-sm font-bold leading-tight ${
                    isActive ? "text-emerald-950" : "text-slate-700"
                  }`}
                >
                  {ch.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Zona de Întrebări & Zona Interactivă */}
        {filteredQuestions.length > 0 ? (
          <div className="space-y-6">
            {/* Header Progres & Navigare */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl">
                  {currentQ.chapterTitle}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Întrebarea {currentIdx + 1} din {filteredQuestions.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={resetChapterProgress}
                  className="px-3 py-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Resetează
                </button>
              </div>
            </div>

            {/* Cardul Întrebării Curente */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentQ.question}
              </h2>

              {/* Opțiunile de răspuns */}
              <div className="space-y-3">
                {currentQ.options.map((option, optIdx) => {
                  const userChoice = selectedAnswers[currentQ.id];
                  const hasAnswered = userChoice !== undefined;
                  const isSelected = userChoice === optIdx;
                  const isCorrect = currentQ.correctIndex === optIdx;

                  let cardStyle = "border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300";
                  let badgeStyle = "bg-slate-200 text-slate-600";

                  if (hasAnswered) {
                    if (isCorrect) {
                      cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-medium";
                      badgeStyle = "bg-emerald-600 text-white";
                    } else if (isSelected) {
                      cardStyle = "border-rose-400 bg-rose-50 text-rose-950 font-medium";
                      badgeStyle = "bg-rose-600 text-white";
                    } else {
                      cardStyle = "border-slate-200 bg-slate-50 text-slate-400 opacity-60";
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
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {hasAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explicația detaliată (afișată după selecție sau la cerere) */}
              {showExplanations[currentQ.id] && (
                <div className="p-4 sm:p-5 bg-amber-50/60 border border-amber-200 rounded-2xl text-xs sm:text-sm space-y-2 animate-in fade-in duration-200">
                  <div className="flex items-center gap-2 font-bold text-amber-900">
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    Explicație Tehnică &amp; Context:
                  </div>
                  <p className="text-amber-950 leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Navigare Înapoi / Înainte */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Întrebarea Anterioară
                </button>

                <button
                  onClick={() => setCurrentIdx((prev) => Math.min(filteredQuestions.length - 1, prev + 1))}
                  disabled={currentIdx === filteredQuestions.length - 1}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm disabled:opacity-40 hover:bg-emerald-700 flex items-center gap-1 shadow-sm transition-all"
                >
                  Următoarea Întrebare
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Selector de Întrebări (Harta Capitolului) */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                Index Întrebări Capitol ({filteredQuestions.length})
              </span>

              <div className="flex flex-wrap gap-2">
                {filteredQuestions.map((q, idx) => {
                  const userAns = selectedAnswers[q.id];
                  const isCurrent = idx === currentIdx;
                  const isAnswered = userAns !== undefined;
                  const isCorrect = userAns === q.correctIndex;

                  let btnColor = "bg-slate-100 text-slate-600 hover:bg-slate-200";
                  if (isAnswered) {
                    btnColor = isCorrect
                      ? "bg-emerald-500 text-white"
                      : "bg-rose-500 text-white";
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
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
            <p className="text-slate-500 font-medium">
              Nu există întrebări disponibile în acest moment pentru capitolul selectat.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}