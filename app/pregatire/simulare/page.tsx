"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import FinishExamModal from "@/components/pregatire/FinishExamModal";
import ShareExamResultButton from "@/components/pregatire/ShareExamResultButton";
import {
  ANCOM_SIMULATOR_CLASSES,
  clearSavedExamState,
  loadSavedExamState,
  saveExamState,
  type SavedExamState,
  type SimulatorClassId,
} from "@/lib/ancom-simulator-config";
import {
  ArrowLeft,
  Timer,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Flag,
  HelpCircle,
  RotateCcw,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Radio,
  FileText,
  BotOff
} from "lucide-react";

// Structură Tipuri Date
interface Question {
  id: number;
  category: "legislație" | "operare" | "electronica" | "protectia_muncii";
  categoryLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

// Setul complet de 40 de întrebări
const QUESTIONS_DATABASE: Question[] = [
  // A. Legislație & Proceduri de Operare
  {
    id: 1,
    category: "operare",
    categoryLabel: "Reguli & Proceduri de Operare",
    question: "Ce se înțelege prin modulație?",
    options: [
      "Procedura prin care un semnal de audiofrecvență este însumat cu unul care poartă o informație.",
      "Procedura prin care un semnal de audiofrecvență este însumat cu unul de frecvență mai mare.",
      "Procedura prin care este suprimată purtătoarea unui semnal complex DSB.",
      "Procedura prin care parametrii unui semnal (purtător) sunt modificați pentru a transmite informații."
    ],
    correctIndex: 3,
    explanation: "Modulația reprezintă modificarea unuia sau mai multor parametri ai semnalului purtător de înaltă frecvență în funcție de semnalul modulator."
  },
  {
    id: 2,
    category: "operare",
    categoryLabel: "Reguli & Proceduri de Operare",
    question: "Care dintre următoarele tipuri de emisiune ocupă cea mai restrânsă lățime de bandă?",
    options: [
      "Emisiuni cu modulație de frecvență cu bandă îngustă.",
      "Emisiuni cu modulație de fază.",
      "Emisiuni cu bandă laterală unică (SSB).",
      "Emisiuni cu bandă laterală dublă."
    ],
    correctIndex: 2,
    explanation: "Emisiunea SSB (Single Sideband) suprimă purtătoarea și una dintre benzile laterale, ocupând o lățime de bandă restrânsă de aprox. 2.4 - 2.8 kHz."
  },
  {
    id: 3,
    category: "operare",
    categoryLabel: "Reguli & Proceduri de Operare",
    question: "Ce particularități ale semnalului F3E îl recomandă pentru traficul local în VHF/UHF?",
    options: [
      "Inteligibilitate bună la semnale slabe.",
      "Fidelitate audio și raport semnal/zgomot bune dacă nivelul semnalului este rezonabil.",
      "Nu este sensibil la schimbarea polarizării undelor din cauza reflexiilor de obstacole.",
      "O foarte bună stabilitate de frecvență a semnalului purtător."
    ],
    correctIndex: 1,
    explanation: "F3E (FM audio) oferă o claritate sonoră excelentă și rezistență la zgomote parazite când semnalul depășește pragul de recepție."
  },
  {
    id: 4,
    category: "operare",
    categoryLabel: "Reguli & Proceduri de Operare",
    question: "Care este avantajul principal al utilizării semnalului SSB în locul DSB?",
    options: [
      "Se simplifică echipamentul necesar la recepție.",
      "Se simplifică echipamentul necesar atât la emisie, cât și la recepție.",
      "Este fructificată mai bine puterea pe care o poate livra emițătorul în regim liniar.",
      "Se poate obține un procentaj de modulație mai ridicat fără o creștere notabilă a distorsiunilor."
    ],
    correctIndex: 2,
    explanation: "Trecerea la SSB concentrează întreaga putere utilă a etajului final exclusiv în banda laterală care poartă informația."
  },
  {
    id: 5,
    category: "operare",
    categoryLabel: "Reguli & Proceduri de Operare",
    question: "Ce componentă a spectrului unei emisiuni A3E este situată în centrul acestuia?",
    options: [
      "Banda laterală inferioară.",
      "Subpurtătoarea benzii laterale superioare.",
      "Tonul pilot pentru refacerea semnalului.",
      "Purtătoarea neatenuată."
    ],
    correctIndex: 3,
    explanation: "La emisiunile A3E (AM clasic), purtătoarea centrală neatenuată se află la mijlocul spectrului, încadrată de cele două benzi laterale."
  },

  // B. Electrotehnică și Semnale
  {
    id: 6,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce curent circulă printr-o rezistență de 10 kΩ când la capetele acesteia se aplică o tensiune continuă de 15 V?",
    options: ["150 mA", "15 mA", "1,5 mA", "0,15 mA"],
    correctIndex: 2,
    explanation: "Conform legii lui Ohm: I = U / R = 15 V / 10.000 Ω = 0,0015 A = 1,5 mA."
  },
  {
    id: 7,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Trei rezistențe R1=150 Ω, R2=350 Ω și R3 sunt conectate în serie la o sursă ideală de 12 V. Dacă tensiunea la bornele lui R3 este de 2 V, cât este valoarea lui R3?",
    options: ["100 Ω", "200 Ω", "300 Ω", "400 Ω"],
    correctIndex: 0,
    explanation: "U_(R1+R2) = 12V - 2V = 10V. R_(1+2) = 500 Ω. Curentul I = 10V / 500Ω = 0.02A. R3 = 2V / 0.02A = 100 Ω."
  },
  {
    id: 8,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Dacă tensiunea la bornele unui rezistor se menține constantă, dar rezistența sa crește de două ori, cum se modifică puterea disipată?",
    options: ["Se dublează.", "Rămâne aceeași.", "Se înjumătățește.", "Scade de 1,41 ori."],
    correctIndex: 2,
    explanation: "Formula puterii este P = U² / R. Dacă rezistența R se dublează, puterea P devine jumătate din valoarea inițială."
  },
  {
    id: 9,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Pentru ce tensiune aplicată la bornele unei rezistențe de 100 Ω puterea disipată de aceasta este de 100 W?",
    options: ["50 V", "100 V", "150 V", "200 V"],
    correctIndex: 1,
    explanation: "P = U² / R => U² = P × R = 100 W × 100 Ω = 10.000 => U = √10.000 = 100 V."
  },
  {
    id: 10,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Două rezistențe (R1 = 100 Ω și R2 = 50 Ω) sunt legate în paralel și alimentate de la o sursă ideală. Dacă prin R1 circulă un curent I1 = 0,1 A, cât este curentul I2 prin R2?",
    options: ["0,1 A", "0,2 A", "0,3 A", "0,4 A"],
    correctIndex: 1,
    explanation: "Tensiunea la borne U = I1 × R1 = 0,1 A × 100 Ω = 10 V. Curentul prin R2 este I2 = U / R2 = 10 V / 50 Ω = 0,2 A."
  },
  {
    id: 11,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Câți microamperi (μA) corespund unui curent de 0,00002 A?",
    options: ["0,2 μA", "2 μA", "20 μA", "200 μA"],
    correctIndex: 2,
    explanation: "1 A = 1.000.000 μA. Astfel, 0,00002 A × 10^6 = 20 μA."
  },
  {
    id: 12,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Câtă energie electrică consumă un receptor cu puterea absorbită de 200 W care funcționează continuu timp de 5 ore?",
    options: ["1500 Vah", "1 kWh", "2000 Wh", "437 J"],
    correctIndex: 1,
    explanation: "Energia W = P × t = 200 W × 5 h = 1000 Wh = 1 kWh."
  },
  {
    id: 13,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Tensiunea la bornele unei baterii scade de la 9 V la mersul în gol până la 4,5 V când debitează pe o sarcină de 10 Ω. Cât este rezistența internă Ri a bateriei?",
    options: ["Ri = 0,45 Ω", "Ri = 0,9 Ω", "Ri = 4,5 Ω", "Ri = 10 Ω"],
    correctIndex: 3,
    explanation: "Tensiunea fiind înjumătățită la borne, căderea de tensiune pe rezistența internă este egală cu cea pe sarcină, deci Ri = Rs = 10 Ω."
  },
  {
    id: 14,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "La bornele unei baterii cu tensiunea electromotoare E și rezistența internă Ri se conectează o sarcină reglabilă Rs. Pentru ce valoare a acesteia se obține puterea maximă pe sarcină?",
    options: ["Rs = Ri / 2", "Rs = Ri", "Rs = 2Ri", "Rs = 4Ri"],
    correctIndex: 1,
    explanation: "Conform teoremei transferului maxim de putere, randamentul de transfer maxim al puterii active pe sarcină are loc atunci când Rs = Ri."
  },
  {
    id: 15,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Care este valoarea de vârf (Uv) a unui semnal sinusoidal cu valoarea eficace Uef = 1 V?",
    options: ["Uv = 0,7 V", "Uv = 1,41 V", "Uv = 1,83 V", "Uv = 2,28 V"],
    correctIndex: 1,
    explanation: "Pentru un semnal sinusoidal: Uv = Uef × √2 = 1 V × 1,414 ≈ 1,41 V."
  },
  {
    id: 16,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Rețeaua electrică de alimentare are frecvența nominală f = 50 Hz. Cât este perioada T în milisecunde (ms)?",
    options: ["T = 10 ms", "T = 20 ms", "T = 50 ms", "T = 100 ms"],
    correctIndex: 1,
    explanation: "Perioada T = 1 / f = 1 / 50 s = 0,02 s = 20 ms."
  },
  {
    id: 17,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Cât este frecvența f a unui semnal sinusoidal a cărui perioadă este T = 10 μs?",
    options: ["1 kHz", "10 kHz", "100 kHz", "1000 kHz"],
    correctIndex: 2,
    explanation: "f = 1 / T = 1 / (10 × 10^-6 s) = 100.000 Hz = 100 kHz."
  },
  {
    id: 18,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce defazaj φ (în grade) este între două semnale sinusoidale de 50 Hz dacă atunci când unul trece din semialternanța pozitivă în cea negativă, celălalt trece din semialternanța negativă în cea pozitivă?",
    options: ["φ = 45°", "φ = 90°", "φ = 180°", "φ = 270°"],
    correctIndex: 2,
    explanation: "Schimbarea simultană a semialternanțelor în sens opus indică faptul că semnalele sunt în opoziție de fază (defazaj de 180°)."
  },
  {
    id: 19,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce curent consumă de la rețeaua de 220 V c.a. un amplificator cu puterea utilă de 1100 W și cu un randament global de 50%?",
    options: ["6 A", "8 A", "10 A", "15 A"],
    correctIndex: 2,
    explanation: "Puterea absorbită de la rețea P_abs = P_utilă / η = 1100 W / 0,5 = 2200 W. Curentul I = P_abs / U = 2200 W / 220 V = 10 A."
  },
  {
    id: 20,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Cum se numește semnalul periodic nesinusoidal la care timpul de creștere și cel de revenire diferă foarte mult între ele și nu are palier?",
    options: ["Dreptunghiular", "Trapezoidal", "Triunghiular", "Dinte de fierăstrău"],
    correctIndex: 3,
    explanation: "Semnalul în 'dinte de fierăstrău' se caracterizează printr-o pantă lină de creștere și o scădere abruptă fără palier orizontal."
  },

  // C. Componente Electronice
  {
    id: 21,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Care este funcția principală a unui rezistor în montajele electronice?",
    options: [
      "Să stocheze sarcina electrică.",
      "Să prevină câmpul magnetic.",
      "Să adapteze o sarcină de impedanță mică la un generator de impedanță mare.",
      "Să limiteze curentul din circuit."
    ],
    correctIndex: 3,
    explanation: "Rezistorul limitează curentul electric și creează căderi de tensiune controlate conform legii lui Ohm."
  },
  {
    id: 22,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce tip de potențiometru este recomandabil pentru reglajul volumului în audiofrecvență?",
    options: ["Logaritmic", "Exponențial", "Liniar", "Invers logaritmic"],
    correctIndex: 0,
    explanation: "Urechea umană percepe intensitatea sonoră în mod logaritmic, astfel că potențiometrele logaritmice asigură un reglaj lin al volumului."
  },
  {
    id: 23,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Care este unitatea fundamentală pentru măsurarea capacității condensatoarelor?",
    options: ["Coulomb", "Joule", "Farad", "Erg"],
    correctIndex: 2,
    explanation: "Unitatea de măsură în Sistemul Internațional pentru capacitatea electrică este Faradul (F)."
  },
  {
    id: 24,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Inductanța unui circuit oscilant acordat pe 7 MHz este realizată pe un tor de ferită folosind w = 10 spire. Ce număr de spire este necesar pentru a obține acordul pe 14 MHz folosind același condensator și miez?",
    options: ["w = 5 spire", "w = 7 spire", "w = 20 spire", "w = 14 spire"],
    correctIndex: 0,
    explanation: "Dublarea frecvenței necesită o inductanță de 4 ori mai mică (f ∝ 1/√L). Deoarece L ∝ w², numărul de spire w trebuie înjumătățit: 10 / 2 = 5 spire."
  },
  {
    id: 25,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Pe un tor din ferită cu AL = 20 nH/spire² se realizează o bobină cu w = 10 spire. Cât este inductanța L?",
    options: ["0,08 μH", "0,32 μH", "0,5 μH", "2 μH"],
    correctIndex: 3,
    explanation: "L = AL × w² = 20 nH/spire² × (10)² = 2000 nH = 2 μH."
  },
  {
    id: 26,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Un transformator ideal conectat la rețeaua de 220 V alimentează în secundar un consumator ce absoarbe 150 W la 5 V. Ce putere se consumă de la rețea?",
    options: ["37,5 W", "75 W", "150 W", "300 W"],
    correctIndex: 2,
    explanation: "Într-un transformator ideal (fără pierderi), puterea primară consumată de la rețea este egală cu puterea din secundar (150 W)."
  },
  {
    id: 27,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Un transformator ideal conectat la o rețea de 200 V c.a. este compus dintr-un primar cu 2000 spire și un secundar cu 100 spire. Cât este tensiunea secundară de mers în gol?",
    options: ["5 V", "10 V", "15 V", "20 V"],
    correctIndex: 1,
    explanation: "Raportul de transformare: U2 = U1 × (N2 / N1) = 200 V × (100 / 2000) = 200 V × 0.05 = 10 V."
  },
  {
    id: 28,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce tip de diodă este conceput special pentru a fi folosit ca o capacitate controlată electronic?",
    options: ["Dioda Tunnel.", "Dioda Varicap.", "Dioda Plessey.", "Dioda Schottky."],
    correctIndex: 1,
    explanation: "Dioda Varicap (sau varactor) își modifică capacitatea joncțiunii în funcție de tensiunea de polarizare inversă aplicată."
  },
  {
    id: 29,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce tip de polarizare necesită o diodă LED pentru a produce luminescență?",
    options: ["Numai în sensul de conducție.", "Numai în sensul de blocare.", "În ambele sensuri.", "Nu necesită polarizare."],
    correctIndex: 0,
    explanation: "Emisia de lumină (recombinarea purtătorilor) are loc numai la polarizarea directă (în sens de conducție) a joncțiunii LED."
  },
  {
    id: 30,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce tip special de diode se folosește cu precădere pentru comutarea semnalelor de radiofrecvență la puteri mici și mijlocii?",
    options: ["Diode Schottky.", "Diode PIN.", "Diode Tunnel.", "Diode Varactor."],
    correctIndex: 1,
    explanation: "Diodele PIN au o rezistență RF variabilă invers proporțională cu curentul continuu de comandă, fiind ideale ca comutatoare RF."
  },

  // D. Câmp Electromagnetic, Antene & Propagare
  {
    id: 31,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce sunt materialele conductoare?",
    options: [
      "Materiale ce conțin în structura lor electroni liberi care se pot deplasa în interior.",
      "Materiale care permit deplasarea electronilor numai în condiții speciale.",
      "Metale, electroliți și uleiuri minerale.",
      "Materiale izolatoare tratate termic."
    ],
    correctIndex: 0,
    explanation: "Conductoarele au concentrații mari de electroni liberi ce se pot deplasa ușor sub acțiunea unui câmp electric."
  },
  {
    id: 32,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "În ce unități de măsură se exprimă energia stocată în câmpul electrostatic sau magnetic?",
    options: ["Coulombi", "Jouli", "Wați", "Volți"],
    correctIndex: 1,
    explanation: "Energia (indiferent dacă este stocată în câmp electric sau magnetic) se măsoară în Jouli (J)."
  },
  {
    id: 33,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Cât este (aproximativ) permeabilitatea magnetică relativă (μr) a aerului?",
    options: ["μr = 0,66", "μr = 1", "μr = 1,5", "μr = 2"],
    correctIndex: 1,
    explanation: "Permeabilitatea magnetică relativă a aerului uscat este practic egală cu 1 (aceeași cu a vidului)."
  },
  {
    id: 34,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Care este direcția de propagare a unei unde electromagnetice în spațiul liber față de câmpul electric și cel magnetic?",
    options: [
      "În direcția câmpului electric.",
      "În direcția câmpului magnetic.",
      "În planul care conține ambele câmpuri.",
      "Perpendiculară pe planul care conține cele două câmpuri."
    ],
    correctIndex: 3,
    explanation: "Unda EM este o undă transversală: vectorul de propagare (Poynting) este perpendicular pe planul format de câmpul electric (E) și cel magnetic (H)."
  },
  {
    id: 35,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce polarizare are o undă radio în cazul în care câmpul electric este perpendicular pe suprafața pământului?",
    options: ["Circulară", "Orizontală", "Verticală", "Eliptică"],
    correctIndex: 2,
    explanation: "Polarizarea unei unde radio este dată de orientarea vectorului câmp electric (E). Dacă E este perpendicular pe Pământ, polarizarea este verticală."
  },
  {
    id: 36,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce polarizare are o undă radio în cazul în care câmpul electric este paralel cu suprafața pământului?",
    options: ["Circulară", "Orizontală", "Verticală", "Eliptică"],
    correctIndex: 1,
    explanation: "Orientarea paralelă a vectorului câmp electric (E) față de sol corespunde polarizării orizontale."
  },
  {
    id: 37,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce modificări suferă inductanța L a unei bobine cilindrice fără miez atunci când i se montează un ecran din aluminiu?",
    options: [
      "Dacă distanța ecran-bobină este sub cea critică L crește.",
      "Totdeauna inductanța crește.",
      "Totdeauna inductanța scade.",
      "Inductanța rămâne neschimbată."
    ],
    correctIndex: 2,
    explanation: "Curenții Foucault induși în ecranul neferomagnetic creează un câmp magnetic de sens opus, reducând inductanța bobinei."
  },
  {
    id: 38,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Cum se numește cea mai mică tensiune care provoacă trecerea unui curent electric printr-un izolator?",
    options: ["Tensiunea de avalanșă.", "Tensiunea anodică.", "Tensiunea de străpungere.", "Tensiunea Zener."],
    correctIndex: 2,
    explanation: "Tensiunea de străpungere reprezintă limita peste care un material dielectric își pierde proprietățile electroizolante."
  },
  {
    id: 39,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Un amplificator audio de ieșire necesită o impedanță optimă de sarcină de 4000 Ω. Pentru a conecta o cască de 40 Ω, ce raport de transformare al numărului de spire este necesar?",
    options: ["8:1", "10:1", "40:1", "100:1"],
    correctIndex: 1,
    explanation: "Raportul de impedanțe Z1/Z2 = (N1/N2)² => 4000 / 40 = 100 => Raportul de spire N1/N2 = √100 = 10:1."
  },
  {
    id: 40,
    category: "electronica",
    categoryLabel: "Radiotehnică & Electronică",
    question: "Ce este un procesor digital de semnal (DSP)?",
    options: [
      "Un sistem digital de căutare a semnalelor.",
      "Un sistem aleatoriu de scanare a semnalelor.",
      "Un sistem analogic de prelucrare a semnalelor.",
      "Un sistem de prelucrare digitală a semnalelor cu un procesor dedicat."
    ],
    correctIndex: 3,
    explanation: "DSP (Digital Signal Processor) este un microprocesor optimizat pentru prelucrarea matematică rapidă și în timp real a semnalelor digitale."
  }
];

export default function SimulareExamenPage() {
  const { locale } = useLocale();
  const t = useTranslations();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const router = useRouter();
  const [examStarted, setExamStarted] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(ANCOM_SIMULATOR_CLASSES.clasa3.durationSeconds);
  const [selectedClass, setSelectedClass] = useState<SimulatorClassId>("clasa3");
  const [savedByClass, setSavedByClass] = useState<Partial<Record<SimulatorClassId, SavedExamState>>>({});

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setSavedByClass({
        clasa3: loadSavedExamState(ANCOM_SIMULATOR_CLASSES.clasa3.storageKey) ?? undefined,
        clasa4: loadSavedExamState(ANCOM_SIMULATOR_CLASSES.clasa4.storageKey) ?? undefined,
      });
    });
    return () => {
      active = false;
    };
  }, [examStarted, examFinished]);

  useEffect(() => {
    if (!examStarted || examFinished || selectedClass !== "clasa3") return;
    saveExamState(ANCOM_SIMULATOR_CLASSES.clasa3.storageKey, {
      currentIdx,
      userAnswers,
      flagged,
      timeLeft,
      updatedAt: Date.now(),
    });
  }, [examStarted, examFinished, selectedClass, currentIdx, userAnswers, flagged, timeLeft]);

  const finishExam = () => {
    if (selectedClass === "clasa3") {
      clearSavedExamState(ANCOM_SIMULATOR_CLASSES.clasa3.storageKey);
    }
    setConfirmFinishOpen(false);
    setExamFinished(true);
  };

  // Cronometru Examen
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (examStarted && !examFinished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearSavedExamState(ANCOM_SIMULATOR_CLASSES.clasa3.storageKey);
            setConfirmFinishOpen(false);
            setExamFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, examFinished, timeLeft]);

  // Formatare timp MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartExam = () => {
    if (selectedClass === "clasa4") {
      clearSavedExamState(ANCOM_SIMULATOR_CLASSES.clasa4.storageKey);
      router.push("/pregatire/simulare/clasa-4?fresh=1");
      return;
    }

    clearSavedExamState(ANCOM_SIMULATOR_CLASSES.clasa3.storageKey);
    setUserAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setTimeLeft(ANCOM_SIMULATOR_CLASSES.clasa3.durationSeconds);
    setConfirmFinishOpen(false);
    setExamFinished(false);
    setExamStarted(true);
  };

  const handleResumeExam = () => {
    if (selectedClass === "clasa4") {
      router.push("/pregatire/simulare/clasa-4?resume=1");
      return;
    }
    const saved = savedByClass.clasa3;
    if (!saved) return;
    setUserAnswers(saved.userAnswers);
    setFlagged(saved.flagged);
    setCurrentIdx(Math.min(saved.currentIdx, QUESTIONS_DATABASE.length - 1));
    setTimeLeft(saved.timeLeft);
    setConfirmFinishOpen(false);
    setExamFinished(false);
    setExamStarted(true);
  };

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (examFinished) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const toggleFlag = (questionId: number) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const currentQ = QUESTIONS_DATABASE[currentIdx];

  // Calculare Rezultate & Evaluare după Baremele ANCOM
  const calculateResults = () => {
    let scoreOperare = 0;
    let scoreElectronica = 0;

    QUESTIONS_DATABASE.forEach((q) => {
      const isCorrect = userAnswers[q.id] === q.correctIndex;
      if (isCorrect) {
        if (q.category === "operare") scoreOperare++;
        if (q.category === "electronica") scoreElectronica++;
      }
    });

    const passedOperare = scoreOperare >= 4; // Ajustat proporțional pentru setul curent
    const passedElectronica = scoreElectronica >= 26;
    const isOverallPassed = passedOperare && (selectedClass === "clasa4" || passedElectronica);

    return {
      scoreOperare,
      scoreElectronica,
      totalCorrect: scoreOperare + scoreElectronica,
      passedOperare,
      passedElectronica,
      isOverallPassed
    };
  };

  const results = examFinished ? calculateResults() : null;

  return (
    <div className="bg-slate-50 dark:bg-[#09090b] min-h-screen flex flex-col font-sans text-slate-800 dark:text-zinc-100 dark:text-zinc-100">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 flex-grow">
        {/* Link Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors dark:hover:text-emerald-300 "
          >
            <ArrowLeft className="w-4 h-4" />
            {tr("Înapoi la Centrul de Învățare", "Back to the Learning Centre")}
          </Link>
        </div>

        {/* ECRAN 1: START SIMULARE */}
        {!examStarted && !examFinished && (
          <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                {t("radioPrep.simulatorLabel", "Simulator de pregătire Reznex")}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {tr("Simulare Examen Certificat Radioamator", "Amateur Radio Licence Exam Practice")}
              </h1>
              <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed">
                {tr("Evaluează-ți cunoștințele înainte de examenul real ANCOM. Testul conține întrebări grilă cu răspuns unic din legislație, proceduri de operare și radiotehnică.", "Check your knowledge before the official ANCOM exam. This practice test contains single-answer multiple-choice questions on regulations, operating procedures, and radio technology.")}
              </p>
            </div>

            {/* Selectare Clasă */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-900 dark:text-white">
                {tr("Selectează Clasa de Examen:", "Choose your exam class:")}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(["clasa3", "clasa4"] as const).map((classId) => {
                  const cfg = ANCOM_SIMULATOR_CLASSES[classId];
                  const isSelected = selectedClass === classId;
                  return (
                    <button
                      key={classId}
                      onClick={() => setSelectedClass(classId)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20 dark:bg-emerald-950/30 "
                          : "border-slate-200 dark:border-white/[0.08] bg-slate-50 hover:border-slate-300 dark:bg-zinc-900 dark:hover:border-white/10 "
                      }`}
                    >
                      <div className="font-bold text-slate-900 dark:text-white text-base">
                        {en ? cfg.titleEn : cfg.titleRo}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                        {en ? cfg.descriptionEn : cfg.descriptionRo}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DISCLAIMER PROFESIONAL BLOCARE REZAI */}
            <div className="bg-amber-50/60 dark:bg-amber-950/20 rounded-2xl p-4 sm:p-5 border border-amber-200/80 dark:border-amber-500/20 flex items-start gap-3.5">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0 mt-0.5 dark:bg-amber-950/30 dark:text-amber-300 ">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs sm:text-sm">
                <h4 className="font-bold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
                  {tr("Politică de Integritate & Asistență AI", "Exam Integrity & AI Assistance")}
                </h4>
                <p className="text-amber-900 dark:text-amber-300/80 leading-relaxed text-xs">
                  {tr("Pentru a simula fidel condițiile reale ale examenului ANCOM și pentru a garanta o evaluare obiectivă a cunoștințelor tale, ", "To mirror the real ANCOM exam and keep your results objective, ")}<strong>{tr("asistentul AI RezAI este complet dezactivat", "RezAI is disabled")}</strong>{tr(" pe toate paginile de examinare. Orice tentativă de consultare a asistentului inteligent în timpul simulării este blocată automat.", " on all exam pages. Attempts to use the AI assistant during a practice exam are automatically blocked.")}
                </p>
              </div>
            </div>

            {/* Grilă Bareme Promovare — sincronizată cu clasa selectată */}
            <div className="bg-slate-50 dark:bg-[#18181b] rounded-2xl p-5 border border-slate-200 dark:border-white/[0.08] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-900 dark:text-white text-sm">
                  {en
                    ? `Passing thresholds (${ANCOM_SIMULATOR_CLASSES[selectedClass].titleEn}):`
                    : `Praguri de evaluare (${ANCOM_SIMULATOR_CLASSES[selectedClass].titleRo}):`}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  {ANCOM_SIMULATOR_CLASSES[selectedClass].totalQuestions}{" "}
                  {tr("întrebări", "questions")} · {ANCOM_SIMULATOR_CLASSES[selectedClass].durationMinutes}{" "}
                  {tr("minute", "minutes")}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {ANCOM_SIMULATOR_CLASSES[selectedClass].sections.map((section) => {
                  const maxMistakes = section.totalQuestions - section.minCorrect;
                  return (
                    <div
                      key={section.id}
                      className="p-3.5 bg-white rounded-xl border border-slate-200 dark:border-white/[0.08] space-y-1 dark:bg-zinc-900"
                    >
                      <span className="text-slate-500 dark:text-zinc-400 block">
                        {en ? section.labelEn : section.labelRo}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        Min. {section.minCorrect} / {section.totalQuestions}
                      </span>
                      <span className="text-rose-600 block text-[11px] dark:text-rose-300">
                        {en
                          ? `Fail after ${maxMistakes + 1} mistakes`
                          : `Picat la ${maxMistakes + 1} greșeli`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {savedByClass[selectedClass] && (
                <button
                  onClick={handleResumeExam}
                  className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl text-base transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  {tr("Continuă simularea", "Continue simulation")} (
                  {Object.keys(savedByClass[selectedClass]!.userAnswers).length}/
                  {ANCOM_SIMULATOR_CLASSES[selectedClass].totalQuestions} ·{" "}
                  {formatTime(savedByClass[selectedClass]!.timeLeft)})
                </button>
              )}

              <button
                onClick={handleStartExam}
                className={`w-full py-4 font-bold rounded-2xl text-base transition-all flex items-center justify-center gap-2 ${
                  savedByClass[selectedClass]
                    ? "bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-white border border-slate-200 dark:border-white/[0.08]"
                    : "bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg shadow-emerald-600/20"
                }`}
              >
                <Zap className="w-5 h-5" />
                {savedByClass[selectedClass]
                  ? tr("Începe o simulare nouă", "Start a new simulation")
                  : tr(
                      `Începe Simularea (${ANCOM_SIMULATOR_CLASSES[selectedClass].durationMinutes} minute / ${ANCOM_SIMULATOR_CLASSES[selectedClass].totalQuestions} Întrebări)`,
                      `Start practice exam (${ANCOM_SIMULATOR_CLASSES[selectedClass].durationMinutes} minutes / ${ANCOM_SIMULATOR_CLASSES[selectedClass].totalQuestions} questions)`
                    )}
              </button>
            </div>
          </div>
        )}

        {/* ECRAN 2: EXAMEN ÎN DESFĂȘURARE */}
        {examStarted && !examFinished && (
          <div className="space-y-6">
            {/* Header Simulare: Timer & Progress */}
            <div className="bg-white dark:bg-[#121215] rounded-2xl p-4 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl dark:bg-emerald-950/30 dark:text-emerald-300 ">
                  <Timer className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 block font-medium">{tr("Timp Rămas", "Time remaining")}</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>

              {/* Progres Întrebări */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="text-right hidden sm:block">
                   <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Progres Completare", "Questions answered")}</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                    {Object.keys(userAnswers).length} {tr("din", "of")} {QUESTIONS_DATABASE.length}
                  </span>
                </div>
                <button
                  onClick={() => setConfirmFinishOpen(true)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all ml-auto sm:ml-0"
                >
                  {tr("Finalizează Examenul", "Finish exam")}
                </button>
              </div>
            </div>

            {/* Card Întrebare Curentă */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-white/[0.06] pb-4">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-400/25 ">
                  {tr("Întrebarea", "Question")} {currentIdx + 1} {tr("din", "of")} {QUESTIONS_DATABASE.length} • {en ? ({"Reguli & Proceduri de Operare":"Operating Rules & Procedures", "Radiotehnică & Electronică":"Radio Technology & Electronics", "Protecția Muncii":"Workplace Safety", "Legislație & Reglementări":"Legislation & Regulations"}[currentQ.categoryLabel] || currentQ.categoryLabel) : currentQ.categoryLabel}
                </span>

                <button
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full transition-all ${
                    flagged[currentQ.id]
                      ? "bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-400/25 "
                      : "text-slate-400 hover:text-slate-600 dark:text-zinc-400 bg-slate-100 dark:hover:text-zinc-400 dark:bg-zinc-800 "
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {flagged[currentQ.id] ? tr("Marcat", "Flagged") : tr("Marchează", "Flag for review")}
                </button>
              </div>

              {/* Text Întrebare */}
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {currentQ.question}
              </h2>

              {/* Opțiuni de Răspuns */}
              <div className="space-y-3">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = userAnswers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(currentQ.id, optIdx)}
                      className={`w-full p-4 rounded-2xl text-left text-sm transition-all flex items-start gap-3 border ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-50/60 font-semibold text-slate-900 dark:text-white ring-2 ring-emerald-500/20 dark:bg-emerald-950/30 "
                          : "border-slate-200 dark:border-white/[0.08] bg-slate-50/50 text-slate-700 dark:text-zinc-300 hover:bg-slate-100/80 hover:border-slate-300 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/80 dark:hover:border-white/10 "
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          isSelected
                            ? "bg-emerald-700 text-white"
                            : "bg-slate-200 text-slate-600 dark:text-zinc-400 dark:bg-zinc-800 "
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Navigare Întrebări */}
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-white/[0.06] pt-6">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white text-slate-700 dark:text-zinc-300 font-semibold text-sm disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1 dark:bg-zinc-900 dark:hover:bg-zinc-900"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {tr("Înapoi", "Previous")}
                </button>

                <button
                  onClick={() => setCurrentIdx((prev) => Math.min(QUESTIONS_DATABASE.length - 1, prev + 1))}
                  disabled={currentIdx === QUESTIONS_DATABASE.length - 1}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm disabled:opacity-40 hover:bg-emerald-700 flex items-center gap-1 shadow-sm"
                >
                  {tr("Următoarea", "Next")}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Paletă Navigare Rapidă Grilă */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-5 border border-slate-200 dark:border-white/[0.08] shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 block uppercase tracking-wider">
                {tr("Harta Întrebărilor", "Question navigator")}
              </span>

              <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-20 gap-2">
                {QUESTIONS_DATABASE.map((q, idx) => {
                  const isAnswered = userAnswers[q.id] !== undefined;
                  const isCurrent = idx === currentIdx;
                  const isFlagged = flagged[q.id];

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-xl font-bold text-xs transition-all flex items-center justify-center relative ${
                        isCurrent
                          ? "ring-2 ring-slate-900 border-2 border-white bg-slate-800 text-white"
                          : isAnswered
                          ? "bg-emerald-700 text-white"
                          : "bg-slate-100 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-800 "
                      }`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ECRAN 3: REZULTATE SIMULARE EXAMEN */}
        {examFinished && results && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Banner Rezultat General */}
            <div
              className={`rounded-3xl p-6 sm:p-8 border shadow-sm text-center space-y-4 ${
                results.isOverallPassed
                  ? "bg-emerald-700 text-white border-emerald-600"
                  : "bg-rose-600 text-white border-rose-700"
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-white/20 mx-auto flex items-center justify-center backdrop-blur-md dark:bg-zinc-900/20">
                {results.isOverallPassed ? (
                  <CheckCircle2 className="w-10 h-10 text-white" />
                ) : (
                  <XCircle className="w-10 h-10 text-white" />
                )}
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  {results.isOverallPassed ? tr("EXAMEN PROMOVAT!", "EXAM PASSED!") : tr("RESPINS", "NOT PASSED")}
                </h2>
                <p className="text-white/90 text-sm mt-1">
                  {results.isOverallPassed
                    ? tr("Felicitări! Ai îndeplinit baremele minime cerute de ANCOM pentru certificat.", "Congratulations! You’ve met ANCOM’s minimum score requirements for the licence.")
                    : tr("Nu ai atins punctajul minim la una sau mai multe probe. Revizuiește greșelile de mai jos.", "You didn’t reach the minimum score in one or more sections. Review your mistakes below.")}
                </p>
              </div>

              <div className="inline-flex items-center gap-6 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md text-sm font-semibold dark:bg-zinc-900/10">
                <div> {tr("Scor Total", "Total score")}: {results.totalCorrect} / {QUESTIONS_DATABASE.length} </div>
                <div> {tr("Clasa", "Class")}: {selectedClass === "clasa3" ? tr("Clasa a III-a", "Class III") : tr("Clasa a IV-a", "Class IV")} </div>
              </div>

              <div>
                <ShareExamResultButton
                  classLabel={selectedClass === "clasa3" ? tr("Clasa a III-a", "Class III") : tr("Clasa a IV-a", "Class IV")}
                  score={results.totalCorrect}
                  total={QUESTIONS_DATABASE.length}
                  passed={results.isOverallPassed}
                  shareUrl="https://www.reznex.ro/pregatire/simulare"
                  locale={locale}
                />
              </div>
            </div>

            {/* Detaliere Punctaj pe Categorii */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-2 dark:bg-zinc-900">
                <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Proba: Operare & Proceduri", "Section: Operating Procedures")}</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">
                    {results.scoreOperare} {tr("din 5 corecte", "of 5 correct")}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      results.passedOperare
                        ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300 "
                    }`}
                  >
                    {results.passedOperare ? tr("Promovat", "Passed") : tr("Incomplet", "Not passed")}
                  </span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-2 dark:bg-zinc-900">
                <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Proba: Radiotehnică & Electronică", "Section: Radio Technology & Electronics")}</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">
                    {results.scoreElectronica} {tr("din 35 corecte", "of 35 correct")}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      results.passedElectronica
                        ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300 "
                    }`}
                  >
                    {results.passedElectronica ? tr("Promovat", "Passed") : tr("Incomplet", "Not passed")}
                  </span>
                </div>
              </div>
            </div>

            {/* Revizuire Detaliată Întrebări */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-white/[0.06] pb-4">
                {tr("Revizuire Răspunsuri & Explicații Tehnice", "Review answers & explanations")}
              </h3>

              <div className="space-y-6">
                {QUESTIONS_DATABASE.map((q, idx) => {
                  const userAns = userAnswers[q.id];
                  const isCorrect = userAns === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-2xl border text-sm space-y-3 ${
                        isCorrect
                          ? "bg-emerald-50/30 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-400/25 "
                          : "bg-rose-50/30 border-rose-200 dark:bg-rose-950/30 dark:border-rose-400/25 "
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {idx + 1}. {q.question}
                        </span>
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 dark:text-emerald-300 " />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0 dark:text-rose-300 " />
                        )}
                      </div>

                      <div className="space-y-1.5 text-xs">
                        {q.options.map((opt, oIdx) => {
                          const isUserChoice = userAns === oIdx;
                          const isAnswerCorrect = q.correctIndex === oIdx;

                          let btnStyle = "bg-white text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900 ";
                          if (isAnswerCorrect)
                            btnStyle = "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/25 font-bold";
                          if (isUserChoice && !isAnswerCorrect)
                            btnStyle = "bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-400/10 dark:text-rose-200 dark:border-rose-400/25 font-bold line-through";

                          return (
                            <div
                              key={oIdx}
                              className={`p-2.5 rounded-xl border ${btnStyle} flex items-center justify-between`}
                            >
                              <span>
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </span>
                              {isAnswerCorrect && (
                                <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-300 ">
                                  {tr("Răspuns Corect", "Correct answer")}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {q.explanation && (
                        <div className="p-3 bg-white/80 rounded-xl border border-slate-200 dark:border-white/[0.08] text-xs text-slate-600 dark:text-zinc-400 space-y-1 dark:bg-zinc-900/80">
                          <strong className="text-slate-800 dark:text-zinc-100 block">{tr("Explicație:", "Explanation:")}</strong>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  onClick={handleStartExam}
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl text-sm transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  {tr("Încearcă o nouă simulare", "Try another practice exam")}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <FinishExamModal
        open={confirmFinishOpen}
        unansweredCount={QUESTIONS_DATABASE.length - Object.keys(userAnswers).length}
        locale={locale}
        onCancel={() => setConfirmFinishOpen(false)}
        onConfirm={finishExam}
      />

      <Footer />
    </div>
  );
}
