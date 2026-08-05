"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  Timer,
  CheckCircle2,
  XCircle,
  Flag,
  RotateCcw,
  Award,
  ChevronLeft,
  ChevronRight,
  Zap
} from "lucide-react";

// Structură Tipuri Date
interface Question {
  id: number;
  category: "operare_legislatie" | "radiotehnica";
  categoryLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

// Setul complet de 40 de întrebări pentru Clasa a IV-a (Debutanți)
const QUESTIONS_DATABASE: Question[] = [
  // Secțiunea I: Legislație, Proceduri de Operare și Protecția Muncii
  {
    id: 1,
    category: "operare_legislatie",
    categoryLabel: "Protecția Muncii",
    question: "Ce măsură de siguranță este obligatorie la intervenția asupra unui amplificator radio cu tensiuni înalte?",
    options: [
      "Operarea cu o singură mână pentru a evita trecerea curentului prin inimă.",
      "Deconectarea de la rețea și descărcarea condensatoarelor de filtraj.",
      "Purtarea de mănuși din bumbac uscat.",
      "Utilizarea unei unelte metalice neizolate pentru testare."
    ],
    correctIndex: 1,
    explanation: "Condensatoarele de filtraj pot reține sarcini electrice mortale chiar și după deconectarea echipamentului de la rețea, motiv pentru care descărcarea lor este obligatorie."
  },
  {
    id: 2,
    category: "operare_legislatie",
    categoryLabel: "Protecția Muncii",
    question: "Care este primul lucru ce trebuie făcut în cazul electrocutării unei persoane în laboratorul radio?",
    options: [
      "Verificarea pulsului victimei.",
      "Îndepărtarea victimei cu mâinile goale.",
      "Întreruperea imediată a sursei de tensiune / energie electrică.",
      "Apelarea la ambulanță înainte de orice altă acțiune."
    ],
    correctIndex: 2,
    explanation: "Prima acțiune este eliminarea pericolului direct prin întreruperea alimentării electrice pentru a nu pune în pericol și viața salvatorului."
  },
  {
    id: 3,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce înseamnă codul Q „QRM”?",
    options: [
      "Am paraziți atmosferici.",
      "Am interferențe/bruiaj de la alte stații.",
      "Modificați frecvența de lucru.",
      "Măriți puterea de emisie."
    ],
    correctIndex: 1,
    explanation: "Codul QRM indică prezența interferențelor provocate de om sau de alte stații radio (față de QRN care indică zgomotul atmosferic)."
  },
  {
    id: 4,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce semnifică codul Q „QSO”?",
    options: [
      "O legătură radio directă / conversație între radiocluburi sau radioamatori.",
      "Locația geografică a stației.",
      "Numele operatorului.",
      "Ora exactă a transmisiunii."
    ],
    correctIndex: 0,
    explanation: "QSO desemnează o comunicare directă bilaterală finalizată cu succes între doi radioamatori."
  },
  {
    id: 5,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Cum se transmite corect litera „R” în alfabetul fonetic internațional ICAO/ITU?",
    options: ["Radio", "Rome", "Romeo", "Roger"],
    correctIndex: 2,
    explanation: "Standardul internațional ICAO/ITU atribuie literei R cuvântul de cod Romeo."
  },
  {
    id: 6,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce reprezintă codul „QTH”?",
    options: [
      "Frecvența exactă de lucru.",
      "Puterea antenei.",
      "Locația/poziția stației de radioamator.",
      "Ora UTC la care a început legătura."
    ],
    correctIndex: 2,
    explanation: "QTH desemnează poziția geografică sau adresa de unde operează stația radio."
  },
  {
    id: 7,
    category: "operare_legislatie",
    categoryLabel: "Reglementări & Legislație",
    question: "Care este autoritatea din România ce reglementează și autorizează serviciul de radioamator?",
    options: ["ANCOM", "STS", "MAI", "SRR"],
    correctIndex: 0,
    explanation: "ANCOM (Autoritatea Națională pentru Administrare și Reglementare în Comunicații) este organismul de stat ce administrează spectrul radio în România."
  },
  {
    id: 8,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce înseamnă abrevierea „CQ”?",
    options: [
      "Apel general adresat tuturor stațiilor.",
      "Semnal de urgență maximă.",
      "Încheierea definitivă a transmisiei.",
      "Schimbarea benzii de frecvență."
    ],
    correctIndex: 0,
    explanation: "Apelul CQ este invitația universală prin care un radioamator solicită o legătură cu orice altă stație care îl aude."
  },
  {
    id: 9,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce este un registru de trafic (Logbook)?",
    options: [
      "Un document de evidență a legăturilor radio efectuate.",
      "O listă cu prețurile echipamentelor.",
      "Manualul tehnic al stației de emisie.",
      "Lista tuturor autorizațiilor emise de ANCOM."
    ],
    correctIndex: 0,
    explanation: "Registrul de trafic (Logbook) servește la înregistrarea oficială sau personală a datelor despre QSO-urile realizate (data, ora, frecvența, indicativul, raportul RST)."
  },
  {
    id: 10,
    category: "operare_legislatie",
    categoryLabel: "Protecția Muncii",
    question: "Ce dispozitiv se folosește pentru protecția stației împotriva descărcărilor electrice atmosferice (fulgere)?",
    options: [
      "Balun 1:1.",
      "Descărcător de gaze / paratrăsnet conectat la priza de pământ.",
      "Ampermetru de radiofrecvență.",
      "Filtru de rețea."
    ],
    correctIndex: 1,
    explanation: "Descărcătorul de gaze preia supratensiunile induse atmosferic și le direcționează în siguranță către linia de împământare."
  },
  {
    id: 11,
    category: "operare_legislatie",
    categoryLabel: "Reglementări & Legislație",
    question: "Ce este un indicativ de apel (Callsign)?",
    options: [
      "Un cod secret de acces la repetoare.",
      "Identificatorul unic atribuit unei stații de radioamator.",
      "Numărul de serie al transceptorului.",
      "Modelul de antenă utilizat."
    ],
    correctIndex: 1,
    explanation: "Indicativul reprezintă 'numele de buletin' radio al stației, atribuit de autoritatea națională (ex. YO3ABC)."
  },
  {
    id: 12,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce înseamnă codul Q „QSY”?",
    options: [
      "Scădeți puterea de emisie.",
      "Treceți la operarea pe o altă frecvență.",
      "Opriți transmisia imediat.",
      "Retransmiteți ultimul mesaj."
    ],
    correctIndex: 1,
    explanation: "QSY este instrucțiunea sau intenția de mutare a frecvenței de transmisie/recepție."
  },
  {
    id: 13,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "În alfabetul fonetic internațional, cum se pronunță litera „F”?",
    options: ["Florida", "Fox", "Foxtrot", "Frank"],
    correctIndex: 2,
    explanation: "Conform standardului ICAO/ITU, litera F este codificată prin Foxtrot."
  },
  {
    id: 14,
    category: "operare_legislatie",
    categoryLabel: "Protecția Muncii",
    question: "Ce pericol principal prezintă undele electromagnetice de mare putere (RF)?",
    options: [
      "Șocul mecanic.",
      "Încălzirea țesuturilor corporale (arsuri RF).",
      "Radiativitatea nucleară.",
      "Ostracizarea semnalului audio."
    ],
    correctIndex: 1,
    explanation: "Câmpurile RF intense interacționează cu celulele umane producând efecte termice severe și arsuri profunde în țesuturi."
  },
  {
    id: 15,
    category: "operare_legislatie",
    categoryLabel: "Reglementări & Legislație",
    question: "Este permisă transmiterea de mesaje codificate/criptate în serviciul de radioamator?",
    options: [
      "Da, oricând.",
      "Nu, toate transmisiile trebuie să fie în clar.",
      "Da, dar numai pe timpul nopții.",
      "Da, doar dacă se folosește banda de VHF."
    ],
    correctIndex: 1,
    explanation: "Secretizarea sau cifrarea transmisiei este strict interzisă în radioamatorism, scopul fiind instruirea transparentă și deschisă."
  },
  {
    id: 16,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce reprezintă codul Q „QRT”?",
    options: [
      "Opresc transmisia / închid stația.",
      "Sunt gata de recepție.",
      "Mărește viteza de lucru.",
      "Semnalul tău este foarte slab."
    ],
    correctIndex: 0,
    explanation: "QRT semnalează încetarea lucrului sau închiderea stației radio."
  },
  {
    id: 17,
    category: "operare_legislatie",
    categoryLabel: "Reglementări & Legislație",
    question: "Care este scopul principal al serviciului de radioamator?",
    options: [
      "Furnizarea de servicii comerciale de telecomunicații.",
      "Auto-instruirea, interconectarea tehnică și cercetările necomerciale.",
      "Difuzarea de programe de muzică și știri.",
      "Reclama comercială pe cale radio."
    ],
    correctIndex: 1,
    explanation: "Serviciul de radioamator este exclusiv necomercial, destinat studiului individual, experimentării tehnice și sprijinului în situații de urgență."
  },
  {
    id: 18,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce înseamnă abrevierea „73” în comunitatea radioamatorilor?",
    options: [
      "Atenție, frecvență ocupată!",
      "Cu cele mai bune salutări / Cu stimă.",
      "Solicit asistență tehnică.",
      "Eroare de transmisie."
    ],
    correctIndex: 1,
    explanation: "Codul numeric '73' este formula tradițională de salut amical și respect la finalul unui QSO."
  },
  {
    id: 19,
    category: "operare_legislatie",
    categoryLabel: "Protecția Muncii",
    question: "Ce trebuie făcut la montarea unei antene exterioare pe pilon?",
    options: [
      "Ancorarea corespunzătoare și menținerea distanței față de liniile electrice aeriene.",
      "Montarea ei cât mai aproape de cablurile de înaltă tensiune.",
      "Vopsirea antenei cu vopsea de ulei.",
      "Utilizarea de elemente de susținere din fier neizolat direct pe casă."
    ],
    correctIndex: 0,
    explanation: "Pilonii de antenă trebuie asigurați împotriva prăbușirii mecanice și amplasați la distanțe sigure de rețelele electrice."
  },
  {
    id: 20,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce reprezintă codul Q „QSL”?",
    options: [
      "Sunt pregătit pentru emisie.",
      "Confirm primirea / Chitanță de confirmare a legăturii radio.",
      "Transmit pe o frecvență greșită.",
      "Am probleme cu alimentarea."
    ],
    correctIndex: 1,
    explanation: "QSL indică confirmarea primirii unui mesaj sau chitanța fizică/electronică de atestare a unui QSO."
  },
  {
    id: 21,
    category: "operare_legislatie",
    categoryLabel: "Reglementări & Legislație",
    question: "Ce prefixe caracterizează stațiile de radioamator din România?",
    options: [
      "YO, YP, YQ, YR.",
      "DL, DJ, DK.",
      "W, K, N.",
      "VE, VA."
    ],
    correctIndex: 0,
    explanation: "Blocul de indicative alocate României de către ITU începe cu literele YO, YP, YQ și YR."
  },
  {
    id: 22,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "În cadrul sistemului RST, ce evaluează prima cifră (R)?",
    options: [
      "Readability (Lizibilitatea/Claritatea semnalului).",
      "Real Power (Puterea reală).",
      "Range (Raza de acoperire).",
      "Relative distance (Distanța relativă)."
    ],
    correctIndex: 0,
    explanation: "Sistemul RST evaluează: R - Readability (1-5), S - Signal Strength (1-9), T - Tone (1-9)."
  },
  {
    id: 23,
    category: "operare_legislatie",
    categoryLabel: "Protecția Muncii",
    question: "De ce este necesară împământarea echipamentelor radio din stație?",
    options: [
      "Pentru a crește volumul recepției.",
      "Pentru protecția împotriva electrocutării și scurgerea sarcinilor electrostatice.",
      "Pentru a reduce consumul de curent din rețea.",
      "Pentru a elimina necesitatea folosirii siguranțelor fuzibile."
    ],
    correctIndex: 1,
    explanation: "O legătură solidă la pământ protejează operatorul contra electrocutării și scurge sarcinile parazite acumulate pe antenă."
  },
  {
    id: 24,
    category: "operare_legislatie",
    categoryLabel: "Proceduri de Operare",
    question: "Ce este un „Card QSL”?",
    options: [
      "O carte poștală sau confirmare electronică care atestă realizarea unui QSO.",
      "Autorizația emisă de ANCOM.",
      "Schema tehnică a transceptorului.",
      "O legitimație de membru în club."
    ],
    correctIndex: 0,
    explanation: "Cardul QSL este un document fizic sau digital trimis între radioamatori pentru a dovedi oficial contactul efectuat."
  },

  // Secțiunea II: Radiotehnică și Electronică
  {
    id: 25,
    category: "radiotehnica",
    categoryLabel: "Conductibilitate",
    question: "Ce sunt materialele conductoare?",
    options: [
      "Materiale ce conțin în structura lor electroni liberi care se pot deplasa în interior.",
      "Materiale care permit deplasarea electronilor numai în condiții speciale.",
      "Metale, electroliți și uleiuri minerale.",
      "Niciunul din răspunsurile precedente nu este corect."
    ],
    correctIndex: 0,
    explanation: "Conductoarele electrice se remarcă prin prezența purtătorilor liberi de sarcină (electroni) ce pot forma un curent sub acțiunea unui câmp electric."
  },
  {
    id: 26,
    category: "radiotehnica",
    categoryLabel: "Surse de Electricitate",
    question: "Care este unitatea de măsură a capacității unui acumulator?",
    options: ["Coulomb", "Amperoră (Ah)", "Farad", "Joule"],
    correctIndex: 1,
    explanation: "Capacitatea bateriilor/acumulatoarelor exprimă sarcina stocată și se măsoară uzual în Amperi-oră (Ah) sau miliamperi-oră (mAh)."
  },
  {
    id: 27,
    category: "radiotehnica",
    categoryLabel: "Câmpul Electric",
    question: "Cât este (aproximativ) permitivitatea dielectrică relativă a aerului?",
    options: ["εr = 0,66", "εr = 1", "εr = 1,5", "εr = 2"],
    correctIndex: 1,
    explanation: "Permitivitatea dielectrică relativă a aerului uscat este considerată practic 1 (egală cu cea a vidului)."
  },
  {
    id: 28,
    category: "radiotehnica",
    categoryLabel: "Câmpul Magnetic",
    question: "Cât este (aproximativ) permeabilitatea magnetică relativă a aerului?",
    options: ["μr = 0,66", "μr = 1", "μr = 1,5", "μr = 2"],
    correctIndex: 1,
    explanation: "Permeabilitatea magnetică relativă a aerului are valoarea 1."
  },
  {
    id: 29,
    category: "radiotehnica",
    categoryLabel: "Câmpul Electromagnetic",
    question: "Ce polarizare are o undă radio în cazul în care câmpul electric este perpendicular pe suprafața pământului?",
    options: ["Circulară", "Orizontală", "Verticală", "Eliptică"],
    correctIndex: 2,
    explanation: "Polarizarea undei electromagnetic este dată de direcția vectorului câmp electric E. Dacă E este vertical față de sol, polarizarea este verticală."
  },
  {
    id: 30,
    category: "radiotehnica",
    categoryLabel: "Semnale Sinusoidale",
    question: "Se știe că rețeaua de alimentare electrică are frecvența nominală F = 50 Hz. Cât este perioada T în milisecunde (ms)?",
    options: ["T = 10 ms", "T = 20 ms", "T = 50 ms", "T = 100 ms"],
    correctIndex: 1,
    explanation: "Perioada T = 1 / F = 1 / 50 s = 0,02 s = 20 ms."
  },
  {
    id: 31,
    category: "radiotehnica",
    categoryLabel: "Semnale Nesinusoidale",
    question: "Ce fel de semnale generează baza de timp a osciloscoapelor?",
    options: ["Dreptunghiular", "Trapezoidal", "Triunghiular", "Dinte de fierăstrău"],
    correctIndex: 3,
    explanation: "Baza de timp generează o tensiune în dinte de fierăstrău pentru a deplasa fasciculul de electroni de-a lungul ecranului la viteză constantă."
  },
  {
    id: 32,
    category: "radiotehnica",
    categoryLabel: "Semnale Modulate",
    question: "Care este lățimea de bandă a unui semnal modulat în amplitudine (A3E) dacă semnalul modulator are frecvența maximă de 3 kHz?",
    options: ["2 kHz", "4 kHz", "6 kHz", "8 kHz"],
    correctIndex: 2,
    explanation: "La modulația AM (A3E), lățimea de bandă ocupată este dublul frecvenței maxime modulatoare: B = 2 × F_max = 2 × 3 kHz = 6 kHz."
  },
  {
    id: 33,
    category: "radiotehnica",
    categoryLabel: "Puterea și Energia",
    question: "Dintre unitățile de măsură Joule (J) și Wattsecundă (Ws), care se poate folosi pentru exprimarea energiei electrice?",
    options: ["Numai Joule", "Numai Wattsecundă", "Niciuna", "Oricare dintre ele"],
    correctIndex: 3,
    explanation: "1 Joule este prin definiție egal cu 1 Watt-secundă (1 J = 1 Ws), ambele fiind unități de măsură ale energiei."
  },
  {
    id: 34,
    category: "radiotehnica",
    categoryLabel: "Rezistorul",
    question: "Care este funcția principală a unui rezistor în montajele electronice?",
    options: [
      "Să stocheze sarcina electrică.",
      "Să prevină câmpul magnetic.",
      "Să adapteze o sarcină de impedanță mică la un generator de impedanță mare.",
      "Să limiteze curentul din circuit."
    ],
    correctIndex: 3,
    explanation: "Rezistorul opune rezistență la trecerea curentului electric, fiind utilizat la limitarea curentului și divizarea tensiunii."
  },
  {
    id: 35,
    category: "radiotehnica",
    categoryLabel: "Condensatorul",
    question: "Ce componentă se poate folosi în circuit pentru stocarea energiei în câmp electrostatic?",
    options: [
      "Un transformator de curent.",
      "Un transformator de tensiune.",
      "Un condensator.",
      "Un inductor."
    ],
    correctIndex: 2,
    explanation: "Condensatorul înmagazinează energie electrică în câmpul electrostatic creat între armăturile sale."
  },
  {
    id: 36,
    category: "radiotehnica",
    categoryLabel: "Bobina",
    question: "Ce modificări suferă inductanța unei bobine cilindrice fără miez atunci când i se montează un ecran din aluminiu?",
    options: [
      "Dacă distanța ecran-bobină este sub cea critică L crește, iar în caz contrar scade.",
      "Dacă distanța ecran-bobină este sub cea critică L crește.",
      "Totdeauna inductanța crește.",
      "Totdeauna inductanța scade."
    ],
    correctIndex: 3,
    explanation: "Ecranul metalic neferomagnetic (aluminiu/cupru) reduce câmpul magnetic util prin curenții Foucault induși, scăzând inductanța bobinei."
  },
  {
    id: 37,
    category: "radiotehnica",
    categoryLabel: "Transformatorul",
    question: "Un transformator ideal conectat la rețeaua de 220 V alimentează în secundar filamentul unui tub electronic care consumă 150 W la 5 V. Ce putere se consumă de la rețea?",
    options: ["37,5 W", "75 W", "150 W", "300 W"],
    correctIndex: 2,
    explanation: "Într-un transformator ideal (fără pierderi), puterea extrasă din secundar este egală cu puterea absorbită din primar: P_primar = P_secundar = 150 W."
  },
  {
    id: 38,
    category: "radiotehnica",
    categoryLabel: "Dioda",
    question: "Ce tip de diodă este conceput special pentru a fi folosit ca o capacitate controlată electronic?",
    options: [
      "Dioda Tunnel.",
      "Dioda Varicap.",
      "Dioda Plessey.",
      "Dioda Schottky."
    ],
    correctIndex: 1,
    explanation: "Dioda Varicap își modifică capacitatea joncțiunii p-n în funcție de tensiunea continuă de polarizare inversă aplicată."
  },
  {
    id: 39,
    category: "radiotehnica",
    categoryLabel: "Diode LED",
    question: "Ce tip de polarizare necesită o diodă LED pentru a produce luminescență?",
    options: [
      "Numai în sensul de conducție.",
      "Numai în sensul de blocare.",
      "În ambele sensuri.",
      "Nu necesită polarizare."
    ],
    correctIndex: 0,
    explanation: "Dioda emite lumină doar când este polarizată direct (în sensul de conducție)."
  },
  {
    id: 40,
    category: "radiotehnica",
    categoryLabel: "Procesoare DSP",
    question: "Ce este un procesor digital de semnal (DSP)?",
    options: [
      "Un sistem digital de căutare a semnalelor.",
      "Un sistem aleatoriu de scanare a semnalelor.",
      "Un sistem analogic de prelucrare a semnalelor.",
      "Un sistem de prelucrare digitală a semnalelor cu un procesor dedicat."
    ],
    correctIndex: 3,
    explanation: "DSP (Digital Signal Processor) este un microprocesor conceput special pentru prelucrarea matematică ultra-rapidă a semnalelor digitizate."
  }
];

export default function SimulareClasa4Page() {
  const [examStarted, setExamStarted] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minute în secunde

  // Cronometru Examen
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (examStarted && !examFinished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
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
    setUserAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setTimeLeft(45 * 60);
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

  // Calculare Rezultate & Evaluare după Bareme
  const calculateResults = () => {
    let scoreOperareLegislatie = 0;
    let scoreRadiotehnica = 0;

    QUESTIONS_DATABASE.forEach((q) => {
      const isCorrect = userAnswers[q.id] === q.correctIndex;
      if (isCorrect) {
        if (q.category === "operare_legislatie") scoreOperareLegislatie++;
        if (q.category === "radiotehnica") scoreRadiotehnica++;
      }
    });

    // Bareme recomandate Clasa a IV-a:
    // Legislație, Operare & Protecția Muncii (24 intrebari): minim 18 corecte
    // Radiotehnică / Electronică (16 intrebari): minim 12 corecte
    const passedOperare = scoreOperareLegislatie >= 18;
    const passedRadiotehnica = scoreRadiotehnica >= 12;
    const isOverallPassed = passedOperare && passedRadiotehnica;

    return {
      scoreOperareLegislatie,
      scoreRadiotehnica,
      totalCorrect: scoreOperareLegislatie + scoreRadiotehnica,
      passedOperare,
      passedRadiotehnica,
      isOverallPassed
    };
  };

  const results = examFinished ? calculateResults() : null;

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-slate-800">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6 flex-grow">
        {/* Link Înapoi */}
        <div>
          <Link
            href="/radio/licenta-ancom"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la Centrul de Învățare
          </Link>
        </div>

        {/* ECRAN 1: START SIMULARE */}
        {!examStarted && !examFinished && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                Simulator Oficial Clasa IV (Debutanți)
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Simulare Examen Certificat Radioamator – Clasa a IV-a
              </h1>
              <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                Testul include 40 de întrebări grilă cu răspuns unic din Legislație, Proceduri de Operare, Protecția Muncii și Bazele Radiotehnicii, ideale pentru debutanți.
              </p>
            </div>

            {/* Grilă Bareme Promovare */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
              <span className="font-bold text-slate-900 text-sm block">
                Bareme de Promovare Examen (Clasa IV):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="text-slate-500 block">Legislație, Operare &amp; Protecția Muncii</span>
                  <span className="font-bold text-slate-900 text-base">Min. 18 / 24 corecte</span>
                  <span className="text-slate-500 block text-[11px]">Subiecte generale și reguli de protecție</span>
                </div>
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="text-slate-500 block">Radiotehnică &amp; Electronică</span>
                  <span className="font-bold text-slate-900 text-base">Min. 12 / 16 corecte</span>
                  <span className="text-slate-500 block text-[11px]">Cunoștințe de bază ale componentelor și undelor</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartExam}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-base transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Începe Simularea Clasa a IV-a (45 minute / 40 Întrebări)
            </button>
          </div>
        )}

        {/* ECRAN 2: EXAMEN ÎN DESFĂȘURARE */}
        {examStarted && !examFinished && (
          <div className="space-y-6">
            {/* Header Simulare: Timer & Progress */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
                  <Timer className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Timp Rămas</span>
                  <span className="text-xl font-black text-slate-900 tracking-tight">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>

              {/* Progres Întrebări */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-slate-500 block">Progres Completare</span>
                  <span className="text-sm font-bold text-slate-800">
                    {Object.keys(userAnswers).length} din {QUESTIONS_DATABASE.length}
                  </span>
                </div>
                <button
                  onClick={() => setExamFinished(true)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all ml-auto sm:ml-0"
                >
                  Finalizează Examenul
                </button>
              </div>
            </div>

            {/* Card Întrebare Curentă */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  Întrebarea {currentIdx + 1} din {QUESTIONS_DATABASE.length} • {currentQ.categoryLabel}
                </span>

                <button
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full transition-all ${
                    flagged[currentQ.id]
                      ? "bg-amber-100 text-amber-800 border border-amber-200"
                      : "text-slate-400 hover:text-slate-600 bg-slate-100"
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {flagged[currentQ.id] ? "Marcat" : "Marchează"}
                </button>
              </div>

              {/* Text Întrebare */}
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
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
                          ? "border-emerald-600 bg-emerald-50/60 font-semibold text-slate-900 ring-2 ring-emerald-500/20"
                          : "border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          isSelected
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-200 text-slate-600"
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
              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Înapoi
                </button>

                <button
                  onClick={() => setCurrentIdx((prev) => Math.min(QUESTIONS_DATABASE.length - 1, prev + 1))}
                  disabled={currentIdx === QUESTIONS_DATABASE.length - 1}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm disabled:opacity-40 hover:bg-emerald-700 flex items-center gap-1 shadow-sm"
                >
                  Următoarea
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Paletă Navigare Rapidă Grilă */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                Harta Întrebărilor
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
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                  ? "bg-emerald-500 text-white border-emerald-600"
                  : "bg-rose-600 text-white border-rose-700"
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-white/20 mx-auto flex items-center justify-center backdrop-blur-md">
                {results.isOverallPassed ? (
                  <CheckCircle2 className="w-10 h-10 text-white" />
                ) : (
                  <XCircle className="w-10 h-10 text-white" />
                )}
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  {results.isOverallPassed ? "EXAMEN PROMOVAT!" : "RESPINS"}
                </h2>
                <p className="text-white/90 text-sm mt-1">
                  {results.isOverallPassed
                    ? "Felicitări! Ai obținut punctajul necesar pentru obținerea certificatului Clasa a IV-a."
                    : "Nu ai atins pragul minim la una din categorii. Reanalizează explicațiile de mai jos și încearcă din nou."}
                </p>
              </div>

              <div className="inline-flex items-center gap-6 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md text-sm font-semibold">
                <div> Scor Total: {results.totalCorrect} / {QUESTIONS_DATABASE.length} </div>
                <div> Nivel: Clasa a IV-a (Debutanți) </div>
              </div>
            </div>

            {/* Detaliere Punctaj pe Categorii */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs text-slate-500 block">Proba: Legislație, Operare &amp; Protecția Muncii</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">
                    {results.scoreOperareLegislatie} din 24 corecte
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      results.passedOperare
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {results.passedOperare ? "Promovat (min. 18)" : "Incomplet"}
                  </span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs text-slate-500 block">Proba: Radiotehnică &amp; Electronică</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">
                    {results.scoreRadiotehnica} din 16 corecte
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      results.passedRadiotehnica
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {results.passedRadiotehnica ? "Promovat (min. 12)" : "Incomplet"}
                  </span>
                </div>
              </div>
            </div>

            {/* Revizuire Detaliată Întrebări */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                Revizuire Răspunsuri &amp; Explicații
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
                          ? "bg-emerald-50/30 border-emerald-200"
                          : "bg-rose-50/30 border-rose-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-slate-900">
                          {idx + 1}. {q.question}
                        </span>
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                      </div>

                      <div className="space-y-1.5 text-xs">
                        {q.options.map((opt, oIdx) => {
                          const isUserChoice = userAns === oIdx;
                          const isAnswerCorrect = q.correctIndex === oIdx;

                          let btnStyle = "bg-white text-slate-600 border-slate-200";
                          if (isAnswerCorrect)
                            btnStyle = "bg-emerald-100 text-emerald-900 border-emerald-300 font-bold";
                          if (isUserChoice && !isAnswerCorrect)
                            btnStyle = "bg-rose-100 text-rose-900 border-rose-300 font-bold line-through";

                          return (
                            <div
                              key={oIdx}
                              className={`p-2.5 rounded-xl border ${btnStyle} flex items-center justify-between`}
                            >
                              <span>
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </span>
                              {isAnswerCorrect && (
                                <span className="text-[10px] uppercase font-bold text-emerald-700">
                                  Răspuns Corect
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {q.explanation && (
                        <div className="p-3 bg-white/80 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                          <strong className="text-slate-800 block">Explicație:</strong>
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
                  Încearcă o nouă simulare
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}