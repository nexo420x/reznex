"use client";

/**
 * app/articles/page.tsx — PARTEA 1
 * ─────────────────────────────────────────────────────────────────────────
 * Platforma de Ghiduri și Documentație Tehnică Reznex.
 * Toate articolele sunt create exclusiv de Petru Hârjabă.
 * Arhitectură modulară bazată pe state local pentru încărcare instantanee.
 * ─────────────────────────────────────────────────────────────────────────
 */

import React, { useState } from "react";
import Navbar from "@/src/components/Navbar";
import { useTranslations } from "@/context/LocaleContext";
import { 
  BookOpen, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  ChevronRight,
  Layers,
  Cpu,
  ShieldAlert,
  Terminal,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Zap
} from "lucide-react";

interface Articol {
  id: string;
  titlu: string;
  descriere: string;
  categorie: string;
  data: string;
  citire: string;
  autor: string;
}

const LISTA_ARTICOLE: Articol[] = [
  {
    id: "breadboard-to-pcb",
    titlu: "De la Breadboard la PCB: Reguli de aur în designul circuitelor",
    descriere: "Ghid practic exhaustiv despre transformarea unui prototip instabil de pe breadboard într-un PCB profesional. Evită traseele subțiri, zgomotul electromagnetic și erorile de fabrică.",
    categorie: "Electronică",
    data: "4 Iulie 2026",
    citire: "12 min citire",
    autor: "Petru Hârjabă"
  },
  {
    id: "choose-microcontroller",
    titlu: "Cum alegi microcontrolerul potrivit pentru proiectul tău în 2026",
    descriere: "Un ghid decizional complet de la arhitecturi pe 8 biți până la nuclee ARM moderne. Cum echilibrezi consumul de energie, pinii disponibili și perifericele hardware.",
    categorie: "Hardware & IoT",
    data: "28 Iunie 2026",
    citire: "9 min citire",
    autor: "Petru Hârjabă"
  },
  {
    id: "esp32-vs-raspberrypi",
    titlu: "ESP32 vs Raspberry Pi: Ce alegi pentru ecosistemul tău?",
    descriere: "Analiză profundă între calculatoarele pe un singur cip (SBC) și microcontrolerele embedded în contextul tehnologiilor actuale.",
    categorie: "Embedded",
    data: "15 Iunie 2026",
    citire: "10 min citire",
    autor: "Petru Hârjabă"
  }
];

export default function ArticlesPage() {
  const t = useTranslations();
  const [articolSelectatId, setArticolSelectatId] = useState<string | null>(null);
 const articolCurent = LISTA_ARTICOLE.find(a => a.id === articolSelectatId);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-100 pb-32">
        
        {/* VIZUALIZARE 1: FEED DE ARTICOLE */}
        {!articolSelectatId && (
          <div style={{ animation: "fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both" }}>
            <section className="px-6 pt-20 pb-12 text-center lg:px-8">
              <div className="mx-auto max-w-[900px]">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-400 mb-4 ring-1 ring-gray-100">
                  <BookOpen className="h-4 w-4 text-gray-600" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  {t("articles.title", "Articole & Note Tehnice")}
                </h1>
                <p className="mx-auto mt-3 max-w-xl text-base text-gray-500">
                  Ghiduri clare axate pe implementări reale, bune practici în inginerie și depanare hardware.
                </p>
              </div>
            </section>

            <div className="mx-auto max-w-[760px] px-6 mt-8 space-y-6">
              {LISTA_ARTICOLE.map((articol) => (
                <article 
                  key={articol.id}
                  onClick={() => {
                    setArticolSelectatId(articol.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group relative rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-gray-200 hover:shadow-[0_4px_24px_rgba(0,0,0,0.015)] cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-medium text-gray-400 mb-3">
                      <span className="rounded-md bg-gray-50 px-2 py-0.5 text-gray-600 ring-1 ring-gray-100">
                        {articol.categorie}
                      </span>
                      <span>•</span>
                      <span>{articol.data}</span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-black transition-colors flex items-center justify-between gap-4">
                      {articol.titlu}
                      <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-all group-hover:translate-x-0.5 shrink-0" />
                    </h2>
                    <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                      {articol.descriere}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <User className="h-3 w-3" />
                      <span>{articol.autor}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      <span>{articol.citire}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* VIZUALIZARE 2: TEXTUL COMPLET AL ARTICOLULUI */}
        {articolSelectatId && articolCurent && (
          <div 
            className="mx-auto max-w-[720px] px-6 pt-16"
            style={{ animation: "scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both" }}
          >
            <button
              onClick={() => setArticolSelectatId(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors mb-10 group"
            >
              <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Înapoi la lista de articole
            </button>

            <div className="flex items-center gap-3 text-xs font-medium text-gray-400 mb-4">
              <span className="rounded-md bg-gray-50 px-2 py-0.5 text-gray-600 ring-1 ring-gray-100">
                {articolCurent.categorie}
              </span>
              <span>•</span>
              <div className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {articolCurent.data}</div>
              <span>•</span>
              <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {articolCurent.citire}</div>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl leading-tight mb-8 border-b border-gray-100 pb-6">
              {articolCurent.titlu}
            </h1>

            {/* ZONA DINAMICA A ARTICOLELOR */}
            {articolCurent.id === "breadboard-to-pcb" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6 animate-[fadeInUp_0.3s_ease-out]">
                <p className="text-base text-gray-700 font-medium leading-relaxed">
                  Aproape orice proiect hardware de succes își are originile pe o placă de testare (breadboard). Firele colorate și modulele interconectate rapid sunt ideale pentru a valida o idee sau pentru a scrie primele linii de cod. Totuși, breadboard-ul este un mediu fragil.
                </p>
                <p>
                  Contactele mecanice devin imperfecte în timp, liniile lungi de alimentare introduc rezistențe și capacități parazite, iar zgomotul electromagnetic extern poate altera semnalele logice de mare viteză. Trecerea proiectului pe un <strong>Circuit Imprimat (PCB)</strong> este singura metodă sigură de a obține un dispozitiv robust.
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  <Layers className="h-4 w-4 text-blue-500 shrink-0" />
                  1. Dimensionarea corectă a traseelor (Trace Width)
                </h2>
                <p>
                  Traseele de semnal pot fi subțiri (0.2 mm - 0.25 mm), în timp ce <strong>traseele de alimentare (VCC/GND) trebuie proiectate special pentru a susține curentul maxim estimat</strong>. O regulă de bază pentru un cupru standard de 1 oz este de a aloca minimum 0.5 mm lățime pentru fiecare Amper curent pe straturile exterioare.
                </p>

                <div className="my-4 rounded-xl border border-gray-100 bg-gray-50/50 p-4">
                  <span className="text-xs font-bold text-gray-900 uppercase block mb-2 tracking-wider">Ghid Rapid de Referință (Cupru Standard de 1 oz/ft²):</span>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-gray-500">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-700 font-semibold">
                          <th className="pb-1.5">Tip Traseu</th>
                          <th className="pb-1.5">Curent Estimativ</th>
                          <th className="pb-1.5">Lățime Recomandată</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-2 font-medium text-gray-700">Semnal Digital / Analogic</td>
                          <td className="py-2">&lt; 50 mA</td>
                          <td className="py-2 font-mono">0.25 mm (10 mils)</td>
                        </tr>
                        <tr>
                          <td className="py-2 font-medium text-gray-700">Alimentare Microcontroler</td>
                          <td className="py-2">100 - 300 mA</td>
                          <td className="py-2 font-mono">0.50 mm (20 mils)</td>
                        </tr>
                        <tr>
                          <td className="py-2 font-medium text-gray-700">Linii de Putere Moderată</td>
                          <td className="py-2">Până la 1.5 A</td>
                          <td className="py-2 font-mono">1.00 mm (40 mils)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  <Cpu className="h-4 w-4 text-emerald-500 shrink-0" />
                  2. Amplasarea critică a condensatorilor de decuplare
                </h2>
                <p>
                  Condensatorii de decuplare (ceramici, de <strong>100nF</strong>) funcționează ca niște mici rezervoare locale de energie. Când procesorul execută operațiuni intense, el trage curent în impulsuri extrem de rapide. Condensatorul trebuie să fie fizic prima piesă pe care traseul de alimentare o lovește înainte de a intra în pinul microcontrolerului.
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
                  3. Utilizarea corectă a Planului de Masă (Ground Plane)
                </h2>
                <p>
                  Pentru PCB-urile moderne cu două straturi, regula de aur este dedicarea întregului strat inferior unui <strong>Plan de Masă continuu (Copper Pour)</strong>. Toți pinii de masă ai componentelor se vor conecta direct în acest plan printr-un element de trecere scurt (via), reducând zgomotul electromagnetic (EMI).
                </p>

                <div className="border-t border-gray-100 pt-6 mt-10 flex items-center justify-between text-xs text-gray-400">
                  <span>Autor: {articolCurent.autor}</span>
                  <button onClick={() => { setArticolSelectatId(null); window.scrollTo({ top: 0 }); }} className="font-semibold text-gray-900 hover:underline">Înapoi la feed</button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                ARTICOLUL 2: CUM ALEGI MICROCONTROLERUL POTRIVIT
                ───────────────────────────────────────────────────────────── */}
            {articolCurent.id === "choose-microcontroller" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6 animate-[fadeInUp_0.3s_ease-out]">
                <p className="text-base text-gray-700 font-medium leading-relaxed">
                  Proiectarea unui dispozitiv hardware inteligent începe întotdeauna cu o decizie fundamentală: alegerea creierului. În trecut, arhitecturile pe 8 biți dominau industria, însă tehnologia actuală ne pune la dispoziție o gamă imensă de opțiuni, de la microcontrolere ultra-low-power la chip-uri care rulează sisteme de operare în timp real (RTOS).
                </p>
                <p>
                  O greșeală comună este alegerea unui procesor exagerat de puternic pentru sarcini simple sau, invers, utilizarea unei platforme rigide pentru o aplicație care necesită procesare de semnal sau conectivitate criptată.
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  <Terminal className="h-4 w-4 text-purple-500 shrink-0" />
                  1. Arhitectură pe 8 biți vs. 32 de biți
                </h2>
                <p>
                  Pentru aplicații extrem de simple (citirea unui senzor de temperatură și afișarea lui pe un ecran text), microcontrolerele pe 8 biți (cum sunt clasicele microchip-uri ATmega sau PIC) rămân excelente datorită determinismului hardware și consumului redus. Totuși, dacă ai nevoie de calcule matematice complexe, protocoale ca TLS/SSL sau stive de rețea, o arhitectură pe 32 de biți pe nucleu <strong>Cortex-M (ARM)</strong> sau <strong>RISC-V</strong> devine obligatorie.
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  <Compass className="h-4 w-4 text-amber-500 shrink-0" />
                  2. Periferice dedicate (Hardware Peripherals)
                </h2>
                <p>
                  Nu alege chip-ul doar după frecvența ceasului (MHz). Verifică perifericele interne:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>ADC (Analog-to-Digital Converter):</strong> Rezoluția (10-bit, 12-bit, 16-bit) determină precizia cu care poți citi senzori analogici liniari.</li>
                  <li><strong>Linii PWM speciale:</strong> Critice pentru controlul motoarelor electrice sau modificarea intensității luminoase fără a bloca nucleul procesorului.</li>
                  <li><strong>DMA (Direct Memory Access):</strong> Permite transferul datelor de la periferice (cum ar fi un modul UART sau SPI) direct în RAM fără intervenția CPU-ului, economisind cicluri de procesare masive.</li>
                </ul>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  <AlertTriangle className="h-4 w-4 text-orange-500 shrink-0" />
                  3. Managementul energiei (Deep Sleep)
                </h2>
                <p>
                  Dacă dispozitivul tău va funcționa pe baterie, curentul consumat în modul activ contează mai puțin decât cel din modul de veghe. Caută microcontrolere capabile să scadă sub valoarea de <strong>1-2 µA în Deep Sleep</strong> și care se pot trezi instantaneu la o întrerupere hardware externă.
                </p>

                <div className="border-t border-gray-100 pt-6 mt-10 flex items-center justify-between text-xs text-gray-400">
                  <span>Autor: {articolCurent.autor}</span>
                  <button onClick={() => { setArticolSelectatId(null); window.scrollTo({ top: 0 }); }} className="font-semibold text-gray-900 hover:underline">Înapoi la feed</button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                ARTICOLUL 3: ESP32 VS RASPBERRY PI
                ───────────────────────────────────────────────────────────── */}
            {articolCurent.id === "esp32-vs-raspberrypi" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6 animate-[fadeInUp_0.3s_ease-out]">
                <p className="text-base text-gray-700 font-medium leading-relaxed">
                  În comunitatea de inginerie și IoT, ESP32 și Raspberry Pi sunt două dintre cele mai populare platforme. Cu toate acestea, ele fac parte din categorii complet diferite de hardware. Compararea lor directă fără contextul aplicației este una dintre cele mai frecvente capcane de design.
                </p>

                <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-gray-100 p-4 bg-gray-50/30">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      ESP32: Microcontroler (MCU)
                    </h3>
                    <p className="text-xs text-gray-500">
                      Rulează cod bare-metal (fără OS) sau un RTOS ușor. Ideal pentru sarcini repetitive de control hardware, citire senzori și transmisii IoT rapide prin Wi-Fi/BLE. Pornire instantanee în sub 50 ms.
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-100 p-4 bg-gray-50/30">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Zap className="h-3.5 w-3.5 text-blue-500" />
                      Raspberry Pi: Computer (SBC)
                    </h3>
                    <p className="text-xs text-gray-500">
                      Un calculator complet, cu procesor multi-core, memorie RAM mare și un sistem de operare Linux (Debian/Ubuntu). Dispune de ieșiri video HDMI, interfețe USB complexe și putere mare de procesare.
                    </p>
                  </div>
                </div>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  1. Determinism hardware și Real-Time Application
                </h2>
                <p>
                  Un mare avantaj al platformei <strong>ESP32</strong> este că procesorul execută instrucțiunile exact atunci când îi ceri. Pe un <strong>Raspberry Pi</strong>, sistemul de operare Linux împarte timpul procesorului între sute de procese de fundal. Dacă ai nevoie să generezi un semnal de timp cu o precizie de microsecunde pentru a controla un motor pas cu pas, Linux-ul poate introduce întârzieri imprevizibile (jitter).
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  2. Consumul electric și stocarea datelor
                </h2>
                <p>
                  ESP32 poate rula luni de zile dintr-o baterie LiPo mică dacă utilizează corect modurile sleep. Raspberry Pi consumă în mod constant între 500mA și 2A, generând căldură și necesitând o sursă de alimentare stabilă la priză. În plus, întreruperea bruscă a curentului pe un Raspberry Pi poate corupe cardul MicroSD pe care rulează sistemul, pe când ESP32 nu suferă de această vulnerabilitate datorită memoriei sale Flash stabile.
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50">
                  Concluzia decizională
                </h2>
                <p>
                  Alege <strong>ESP32</strong> pentru noduri de senzori, sisteme smart home miniaturale, actuatoare și automatizări dedicate. Mergi pe <strong>Raspberry Pi</strong> dacă ai nevoie de inteligență artificială locală (Edge AI), procesare video de la camere web, servere locale de baze de date sau interfețe grafice complexe pe monitoare de mari dimensiuni.
                </p>

                <div className="border-t border-gray-100 pt-6 mt-10 flex items-center justify-between text-xs text-gray-400">
                  <span>Autor: {articolCurent.autor}</span>
                  <button onClick={() => { setArticolSelectatId(null); window.scrollTo({ top: 0 }); }} className="font-semibold text-gray-900 hover:underline">Înapoi la feed</button>
                </div>
              </div>
            )}

          </div>
        )}

      </main>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.99); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}