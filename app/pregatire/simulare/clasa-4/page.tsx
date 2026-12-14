"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale } from "@/context/LocaleContext";
import FinishExamModal from "@/components/pregatire/FinishExamModal";
import ShareExamResultButton from "@/components/pregatire/ShareExamResultButton";
import {
  ANCOM_SIMULATOR_CLASSES,
  clearSavedExamState,
  loadSavedExamState,
  saveExamState,
  type SavedExamState,
} from "@/lib/ancom-simulator-config";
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

const ENGLISH_QUESTIONS: Partial<Record<number, Omit<Question, "id" | "category">>> = {
  1: { categoryLabel: "Electrical safety", question: "What safety measure is essential when working on a radio amplifier with high voltages?", options: ["Work with one hand to reduce the risk of current passing through the heart.", "Disconnect mains power and discharge the filter capacitors safely.", "Wear dry cotton gloves.", "Use an uninsulated metal tool for testing."], correctIndex: 1, explanation: "Filter capacitors can retain potentially lethal charge after equipment is unplugged. Follow the service manual and use a verified safe discharge procedure; do not assume the capacitors are empty." },
  2: { categoryLabel: "Electrical safety", question: "What should you do first if someone receives an electric shock in a radio lab?", options: ["Check the person's pulse.", "Pull them away with your bare hands.", "Cut off the electrical supply without putting yourself at risk.", "Call an ambulance before doing anything else."], correctIndex: 2, explanation: "Make the scene safe first. Disconnect the source if you can do so safely, call emergency services, and follow current first-aid guidance. Never touch a person who may still be in contact with live electricity." },
  3: { categoryLabel: "Operating procedures", question: "What does the Q-code “QRM” mean?", options: ["I am experiencing atmospheric noise.", "I am experiencing interference from other stations.", "Change the operating frequency.", "Increase transmit power."], correctIndex: 1, explanation: "QRM refers to man-made interference, including interference from other stations. QRN refers to natural or atmospheric noise." },
  4: { categoryLabel: "Operating procedures", question: "What does the Q-code “QSO” mean?", options: ["A radio contact or conversation between stations.", "The station's geographic location.", "The operator's name.", "The exact time of transmission."], correctIndex: 0, explanation: "QSO refers to a radio contact between stations." },
  5: { categoryLabel: "Operating procedures", question: "What is the correct ICAO/ITU phonetic-alphabet word for the letter R?", options: ["Radio", "Rome", "Romeo", "Roger"], correctIndex: 2, explanation: "In the ICAO/ITU spelling alphabet, R is represented by Romeo." },
  6: { categoryLabel: "Operating procedures", question: "What does the Q-code “QTH” refer to?", options: ["The exact operating frequency.", "The antenna's power.", "The amateur station's location.", "The UTC time when the contact began."], correctIndex: 2, explanation: "QTH refers to the geographic location or address from which a station is operating." },
  7: { categoryLabel: "Regulations & licensing", question: "Which authority in Romania regulates and authorises the amateur radio service?", options: ["ANCOM", "STS", "MAI", "SRR"], correctIndex: 0, explanation: "ANCOM (the National Authority for Management and Regulation in Communications) administers Romania's radio spectrum." },
  8: { categoryLabel: "Operating procedures", question: "What does the abbreviation “CQ” mean?", options: ["A general call to all stations.", "An urgent distress signal.", "A final end-of-transmission signal.", "A request to change bands."], correctIndex: 0, explanation: "CQ is a general call inviting any station that can hear it to make contact." },
  9: { categoryLabel: "Operating procedures", question: "What is a station logbook?", options: ["A record of radio contacts made.", "A list of equipment prices.", "The station's technical manual.", "A list of all authorisations issued by ANCOM."], correctIndex: 0, explanation: "A logbook records details of radio contacts, such as date, time, frequency, callsign, and signal report." },
  10: { categoryLabel: "Electrical safety", question: "What equipment helps protect a radio station from lightning-induced surges?", options: ["A 1:1 balun.", "A suitable surge arrester bonded to an appropriate grounding system.", "An RF ammeter.", "A mains filter."], correctIndex: 1, explanation: "A properly installed surge protection system can divert some induced surges. It does not make a station lightning-proof; follow local electrical and lightning-protection codes and use a qualified installer." },
  11: { categoryLabel: "Regulations & licensing", question: "What is an amateur radio callsign?", options: ["A secret access code for repeaters.", "A unique identifier assigned to an amateur radio station.", "The transceiver's serial number.", "The model of antenna in use."], correctIndex: 1, explanation: "A callsign is the station's radio identifier, assigned by the relevant national authority (for example, YO3ABC)." },
  12: { categoryLabel: "Operating procedures", question: "What does the Q-code “QSY” mean?", options: ["Reduce transmit power.", "Move to another frequency.", "Stop transmitting immediately.", "Repeat the last message."], correctIndex: 1, explanation: "QSY means changing the operating frequency." },
  13: { categoryLabel: "Operating procedures", question: "In the international phonetic alphabet, which word represents the letter F?", options: ["Florida", "Fox", "Foxtrot", "Frank"], correctIndex: 2, explanation: "In the ICAO/ITU spelling alphabet, F is represented by Foxtrot." },
  14: { categoryLabel: "Electrical safety", question: "What is a key hazard from intense radio-frequency (RF) fields?", options: ["Mechanical shock.", "Tissue heating and RF burns.", "Nuclear radiation.", "Degradation of the audio signal."], correctIndex: 1, explanation: "Strong RF fields can heat body tissue and cause burns. Keep within applicable exposure limits and maintain safe distances from transmitting antennas." },
  15: { categoryLabel: "Regulations & licensing", question: "May amateur-radio transmissions be encrypted to conceal their meaning?", options: ["Yes, at any time.", "Generally no; transmissions must be open, subject to specific legal exceptions.", "Yes, but only at night.", "Yes, but only on VHF."], correctIndex: 1, explanation: "Amateur-radio rules generally require communications to be readily understandable, with limited exceptions defined by applicable regulations. Check current national rules before transmitting." },
  16: { categoryLabel: "Operating procedures", question: "What does the Q-code “QRT” mean?", options: ["I am stopping transmission / closing the station.", "I am ready to receive.", "Increase the operating speed.", "Your signal is very weak."], correctIndex: 0, explanation: "QRT indicates that a station is stopping transmission or closing down." },
  17: { categoryLabel: "Regulations & licensing", question: "What is a primary purpose of the amateur-radio service?", options: ["Providing commercial telecommunications services.", "Self-training, technical experimentation, and non-commercial communication.", "Broadcasting music and news programmes.", "Commercial advertising over radio."], correctIndex: 1, explanation: "The amateur-radio service supports self-training, intercommunication, and technical investigation by radio amateurs, in line with applicable regulations." },
  18: { categoryLabel: "Operating procedures", question: "What does “73” mean among radio amateurs?", options: ["Attention, frequency occupied!", "Best regards.", "I need technical assistance.", "Transmission error."], correctIndex: 1, explanation: "73 is a traditional friendly sign-off meaning “best regards.”" },
  19: { categoryLabel: "Electrical safety", question: "What should you consider when installing an outdoor antenna on a mast?", options: ["Secure the mast properly and maintain safe clearance from overhead power lines.", "Install it as close as possible to high-voltage cables.", "Paint the antenna with oil-based paint.", "Use uninsulated iron supports directly on the house."], correctIndex: 0, explanation: "Masts must be secured against collapse and kept well clear of power lines. Follow local building and electrical-safety requirements; use a qualified installer when needed." },
  20: { categoryLabel: "Operating procedures", question: "What does the Q-code “QSL” mean?", options: ["I am ready to transmit.", "I acknowledge receipt / a confirmation of contact.", "I am transmitting on the wrong frequency.", "I have a power-supply problem."], correctIndex: 1, explanation: "QSL acknowledges receipt and can also refer to a physical or electronic confirmation of a radio contact." },
  21: { categoryLabel: "Regulations & licensing", question: "Which callsign prefixes are used by amateur radio stations in Romania?", options: ["YO, YP, YQ, YR.", "DL, DJ, DK.", "W, K, N.", "VE, VA."], correctIndex: 0, explanation: "Romania's ITU-assigned callsign blocks include YO, YP, YQ, and YR." },
  22: { categoryLabel: "Operating procedures", question: "In the RST signal report, what does the first digit (R) describe?", options: ["Readability.", "Real power.", "Range.", "Relative distance."], correctIndex: 0, explanation: "RST means Readability (1–5), Signal Strength (1–9), and Tone (1–9, for Morse/CW)." },
  23: { categoryLabel: "Electrical safety", question: "Why is grounding important for radio equipment at a station?", options: ["To increase receiver volume.", "To support electrical safety and manage static charges.", "To reduce mains electricity use.", "To eliminate the need for fuses."], correctIndex: 1, explanation: "A correctly designed grounding and bonding system can reduce certain shock and static risks. It must follow electrical codes; grounding alone does not guarantee protection from lightning or electric shock." },
  24: { categoryLabel: "Operating procedures", question: "What is a QSL card?", options: ["A postcard or electronic confirmation documenting a radio contact.", "An authorisation issued by ANCOM.", "The transceiver's circuit diagram.", "A club membership card."], correctIndex: 0, explanation: "A QSL card is a physical or digital confirmation exchanged between radio amateurs to document a contact." },
  25: { categoryLabel: "Conductivity", question: "What are electrical conductors?", options: ["Materials containing free electrons that can move within them.", "Materials that allow electrons to move only under special conditions.", "Metals, electrolytes, and mineral oils.", "None of the above."], correctIndex: 0, explanation: "Conductors contain mobile charge carriers, such as electrons, that can form an electric current when an electric field is applied." },
  26: { categoryLabel: "Electrical sources", question: "What unit is commonly used to state a battery's capacity?", options: ["Coulomb", "Ampere-hour (Ah)", "Farad", "Joule"], correctIndex: 1, explanation: "Battery capacity is commonly stated in ampere-hours (Ah) or milliampere-hours (mAh). It describes charge capacity, not energy by itself." },
  27: { categoryLabel: "Electric fields", question: "Approximately what is the relative permittivity of air?", options: ["εr = 0.66", "εr = 1", "εr = 1.5", "εr = 2"], correctIndex: 1, explanation: "The relative permittivity of dry air is close to 1, similar to a vacuum for many basic calculations." },
  28: { categoryLabel: "Magnetic fields", question: "Approximately what is the relative magnetic permeability of air?", options: ["μr = 0.66", "μr = 1", "μr = 1.5", "μr = 2"], correctIndex: 1, explanation: "For basic calculations, the relative magnetic permeability of air is approximately 1." },
  29: { categoryLabel: "Electromagnetic fields", question: "What is the polarization of a radio wave when its electric field is perpendicular to the ground?", options: ["Circular", "Horizontal", "Vertical", "Elliptical"], correctIndex: 2, explanation: "Polarization is defined by the orientation of the electric-field vector. If it is vertical relative to the ground, the wave is vertically polarized." },
  30: { categoryLabel: "Sinusoidal signals", question: "Mains power has a nominal frequency of 50 Hz. What is its period in milliseconds?", options: ["T = 10 ms", "T = 20 ms", "T = 50 ms", "T = 100 ms"], correctIndex: 1, explanation: "The period is T = 1 / f = 1 / 50 s = 0.02 s = 20 ms." },
  31: { categoryLabel: "Non-sinusoidal signals", question: "What waveform is commonly used for an oscilloscope time base?", options: ["Square wave", "Trapezoidal wave", "Triangle wave", "Sawtooth wave"], correctIndex: 3, explanation: "A sawtooth voltage sweeps the display horizontally at a nearly constant rate before quickly returning to the start." },
  32: { categoryLabel: "Modulated signals", question: "What is the bandwidth of an AM (A3E) signal when the modulating signal has a maximum frequency of 3 kHz?", options: ["2 kHz", "4 kHz", "6 kHz", "8 kHz"], correctIndex: 2, explanation: "For conventional AM, the occupied bandwidth is twice the highest modulating frequency: B = 2 × 3 kHz = 6 kHz." },
  33: { categoryLabel: "Power & energy", question: "Which of these units can be used to express electrical energy: joule (J) or watt-second (Ws)?", options: ["Joule only", "Watt-second only", "Neither", "Either one"], correctIndex: 3, explanation: "One joule equals one watt-second (1 J = 1 Ws); both are units of energy." },
  34: { categoryLabel: "Resistors", question: "What is a primary function of a resistor in an electronic circuit?", options: ["Store electric charge.", "Prevent a magnetic field.", "Match a low-impedance load to a high-impedance source.", "Limit current in a circuit."], correctIndex: 3, explanation: "A resistor opposes current and is commonly used to limit current or divide voltage." },
  35: { categoryLabel: "Capacitors", question: "Which component stores energy in an electrostatic field?", options: ["Current transformer", "Voltage transformer", "Capacitor", "Inductor"], correctIndex: 2, explanation: "A capacitor stores electrical energy in the electrostatic field between its plates." },
  36: { categoryLabel: "Inductors", question: "How does an aluminium shield generally affect the inductance of an un-cored cylindrical coil?", options: ["Inductance rises below a critical spacing and falls otherwise.", "Inductance rises whenever the shield is close.", "Inductance always increases.", "Inductance generally decreases due to induced eddy currents."], correctIndex: 3, explanation: "A nearby non-ferromagnetic metal shield can induce eddy currents that oppose the coil's magnetic field and reduce its inductance. The exact effect depends on geometry and spacing." },
  37: { categoryLabel: "Transformers", question: "An ideal transformer supplies a 5 V, 150 W valve heater from 220 V mains. How much power is drawn from the mains?", options: ["37.5 W", "75 W", "150 W", "300 W"], correctIndex: 2, explanation: "For an ideal transformer with no losses, input power equals output power: 150 W." },
  38: { categoryLabel: "Diodes", question: "Which diode is designed to act as a voltage-controlled capacitance?", options: ["Tunnel diode", "Varicap diode", "Plessey diode", "Schottky diode"], correctIndex: 1, explanation: "A varicap diode's junction capacitance changes with the reverse-bias voltage applied across it." },
  39: { categoryLabel: "LEDs", question: "How must an LED be biased to emit light?", options: ["Forward biased.", "Reverse biased only.", "In either direction.", "It does not need bias."], correctIndex: 0, explanation: "An LED emits light when forward biased within its rated current and voltage limits." },
  40: { categoryLabel: "Digital signal processors", question: "What is a digital signal processor (DSP)?", options: ["A digital signal-search system.", "A random signal-scanning system.", "An analogue signal-processing system.", "A processor designed for digital signal processing."], correctIndex: 3, explanation: "A DSP is a processor designed to efficiently perform mathematical operations used to process digitized signals." },
};

const CLASA4_CONFIG = ANCOM_SIMULATOR_CLASSES.clasa4;

export default function SimulareClasa4Page() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const localizedQuestions = QUESTIONS_DATABASE.map((question) => locale === "en" && ENGLISH_QUESTIONS[question.id] ? { ...question, ...ENGLISH_QUESTIONS[question.id] } : question);
  const [examStarted, setExamStarted] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(CLASA4_CONFIG.durationSeconds);
  const [savedExam, setSavedExam] = useState<SavedExamState | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const params = new URLSearchParams(window.location.search);
      if (params.get("fresh") === "1") {
        clearSavedExamState(CLASA4_CONFIG.storageKey);
        setSavedExam(null);
        return;
      }

      const existing = loadSavedExamState(CLASA4_CONFIG.storageKey);
      setSavedExam(existing);

      if (existing && params.get("resume") === "1") {
        setUserAnswers(existing.userAnswers);
        setFlagged(existing.flagged);
        setCurrentIdx(Math.min(existing.currentIdx, QUESTIONS_DATABASE.length - 1));
        setTimeLeft(existing.timeLeft);
        setExamFinished(false);
        setExamStarted(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!examStarted || examFinished) return;
    saveExamState(CLASA4_CONFIG.storageKey, {
      currentIdx,
      userAnswers,
      flagged,
      timeLeft,
      updatedAt: Date.now(),
    });
  }, [examStarted, examFinished, currentIdx, userAnswers, flagged, timeLeft]);

  const finishExam = () => {
    clearSavedExamState(CLASA4_CONFIG.storageKey);
    setSavedExam(null);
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
            clearSavedExamState(CLASA4_CONFIG.storageKey);
            setSavedExam(null);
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
    clearSavedExamState(CLASA4_CONFIG.storageKey);
    setSavedExam(null);
    setUserAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setTimeLeft(CLASA4_CONFIG.durationSeconds);
    setConfirmFinishOpen(false);
    setExamFinished(false);
    setExamStarted(true);
  };

  const handleResumeExam = () => {
    if (!savedExam) return;
    setUserAnswers(savedExam.userAnswers);
    setFlagged(savedExam.flagged);
    setCurrentIdx(Math.min(savedExam.currentIdx, QUESTIONS_DATABASE.length - 1));
    setTimeLeft(savedExam.timeLeft);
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

  const currentQ = localizedQuestions[currentIdx];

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
            {tr("Înapoi la centrul de pregătire", "Back to the exam prep centre")}
          </Link>
        </div>

        {/* ECRAN 1: START SIMULARE */}
        {!examStarted && !examFinished && (
          <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                {tr("Simulare de practică — clasa a IV-a", "Practice exam — Class IV")}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {tr("Simulare pentru certificatul de radioamator — clasa a IV-a", "Amateur radio certificate practice exam — Class IV")}
              </h1>
              <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed">
                {tr("Simularea conține 40 de întrebări cu un singur răspuns, despre reguli, proceduri de operare, siguranță și noțiuni de radiotehnică.", "This practice exam has 40 single-answer questions on regulations, operating procedures, safety, and radio fundamentals.")}
              </p>
            </div>

            {/* Grilă Bareme Promovare — din configurația comună */}
            <div className="bg-slate-50 dark:bg-[#18181b] rounded-2xl p-5 border border-slate-200 dark:border-white/[0.08] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-900 dark:text-white text-sm">
                  {tr("Praguri de promovare (clasa a IV-a):", "Passing thresholds (Class IV):")}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  {CLASA4_CONFIG.totalQuestions} {tr("întrebări", "questions")} ·{" "}
                  {CLASA4_CONFIG.durationMinutes} {tr("minute", "minutes")}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {CLASA4_CONFIG.sections.map((section) => (
                  <div
                    key={section.id}
                    className="p-4 bg-white rounded-xl border border-slate-200 dark:border-white/[0.08] space-y-1 dark:bg-zinc-900"
                  >
                    <span className="text-slate-500 dark:text-zinc-400 block">
                      {locale === "en" ? section.labelEn : section.labelRo}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white text-base">
                      {tr(
                        `Minimum ${section.minCorrect} / ${section.totalQuestions} corecte`,
                        `At least ${section.minCorrect} / ${section.totalQuestions} correct`
                      )}
                    </span>
                    <span className="text-slate-500 dark:text-zinc-400 block text-[11px]">
                      {locale === "en" ? section.noteEn : section.noteRo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {savedExam && (
                <button
                  onClick={handleResumeExam}
                  className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl text-base transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  {tr("Continuă simularea", "Continue simulation")} (
                  {Object.keys(savedExam.userAnswers).length}/{CLASA4_CONFIG.totalQuestions} ·{" "}
                  {formatTime(savedExam.timeLeft)})
                </button>
              )}

              <button
                onClick={handleStartExam}
                className={`w-full py-4 font-bold rounded-2xl text-base transition-all flex items-center justify-center gap-2 ${
                  savedExam
                    ? "bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-white border border-slate-200 dark:border-white/[0.08]"
                    : "bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg shadow-emerald-600/20"
                }`}
              >
                <Zap className="w-5 h-5" />
                {savedExam
                  ? tr("Începe o simulare nouă", "Start a new simulation")
                  : tr(
                      `Începe simularea (${CLASA4_CONFIG.durationMinutes} de minute · ${CLASA4_CONFIG.totalQuestions} de întrebări)`,
                      `Start practice exam (${CLASA4_CONFIG.durationMinutes} minutes · ${CLASA4_CONFIG.totalQuestions} questions)`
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
                  <span className="text-xs text-slate-500 dark:text-zinc-400 block font-medium">{tr("Timp rămas", "Time remaining")}</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>

              {/* Progres Întrebări */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Progres", "Progress")}</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                    {tr(`${Object.keys(userAnswers).length} din ${QUESTIONS_DATABASE.length}`, `${Object.keys(userAnswers).length} of ${QUESTIONS_DATABASE.length}`)}
                  </span>
                </div>
                <button
                  onClick={() => setConfirmFinishOpen(true)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all ml-auto sm:ml-0"
                >
                  {tr("Încheie simularea", "Finish exam")}
                </button>
              </div>
            </div>

            {/* Card Întrebare Curentă */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-white/[0.06] pb-4">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-400/25 ">
                  {tr(`Întrebarea ${currentIdx + 1} din ${QUESTIONS_DATABASE.length} • ${currentQ.categoryLabel}`, `Question ${currentIdx + 1} of ${QUESTIONS_DATABASE.length} • ${currentQ.categoryLabel}`)}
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
                  {flagged[currentQ.id] ? tr("Marcată", "Flagged") : tr("Marchează", "Flag for review")}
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
                  {tr("Înapoi", "Back")}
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
                {tr("Harta întrebărilor", "Question navigator")}
              </span>

              <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-20 gap-2">
                {localizedQuestions.map((q, idx) => {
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
                  {results.isOverallPassed ? tr("EXAMEN PROMOVAT!", "EXAM PASSED!") : tr("NEPROMOVAT", "NOT PASSED")}
                </h2>
                <p className="text-white/90 text-sm mt-1">
                  {results.isOverallPassed
                    ? tr("Felicitări! Ai atins pragurile stabilite pentru această simulare.", "Well done! You met the thresholds set for this practice exam.")
                    : tr("Nu ai atins pragurile minime. Recitește explicațiile de mai jos și încearcă din nou.", "You did not meet the minimum thresholds. Review the explanations below and try again.")}
                </p>
              </div>

              <div className="inline-flex items-center gap-6 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md text-sm font-semibold dark:bg-zinc-900/10">
                <div> {tr("Scor total", "Total score")}: {results.totalCorrect} / {QUESTIONS_DATABASE.length} </div>
                <div> {tr("Nivel", "Level")}: {tr("Clasa a IV-a (începători)", "Class IV (beginner)")} </div>
              </div>

              <div>
                <ShareExamResultButton
                  classLabel={tr("Clasa a IV-a", "Class IV")}
                  score={results.totalCorrect}
                  total={QUESTIONS_DATABASE.length}
                  passed={results.isOverallPassed}
                  shareUrl="https://www.reznex.ro/pregatire/simulare/clasa-4"
                  locale={locale}
                />
              </div>
            </div>

            {/* Detaliere Punctaj pe Categorii */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-2 dark:bg-zinc-900">
                <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Probă: reguli, operare și siguranță", "Section: regulations, operating procedures & safety")}</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">
                    {tr(`${results.scoreOperareLegislatie} din 24 corecte`, `${results.scoreOperareLegislatie} of 24 correct`)}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      results.passedOperare
                        ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300 "
                    }`}
                  >
                    {results.passedOperare ? tr("Promovată (minimum 18)", "Passed (18 minimum)") : tr("Sub prag", "Below threshold")}
                  </span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-2 dark:bg-zinc-900">
                <span className="text-xs text-slate-500 dark:text-zinc-400 block">{tr("Probă: radiotehnică și electronică", "Section: radio & electronics")}</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">
                    {tr(`${results.scoreRadiotehnica} din 16 corecte`, `${results.scoreRadiotehnica} of 16 correct`)}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      results.passedRadiotehnica
                        ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300 "
                    }`}
                  >
                    {results.passedRadiotehnica ? tr("Promovată (minimum 12)", "Passed (12 minimum)") : tr("Sub prag", "Below threshold")}
                  </span>
                </div>
              </div>
            </div>

            {/* Revizuire Detaliată Întrebări */}
            <div className="bg-white dark:bg-[#121215] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-white/[0.06] pb-4">
                {tr("Revizuirea răspunsurilor și explicațiilor", "Review answers & explanations")}
              </h3>

              <div className="space-y-6">
                {localizedQuestions.map((q, idx) => {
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
                                  {tr("Răspuns corect", "Correct answer")}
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
                  {tr("Încearcă o simulare nouă", "Try another practice exam")}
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
