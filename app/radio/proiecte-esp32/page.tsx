"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import {
  Cpu,
  Radio,
  ExternalLink,
  AlertTriangle,
  ArrowRight,
  Code2,
  MapPin,
  ShoppingBag,
  Wrench,
  Box,
  CheckCircle2,
  HelpCircle,
  Activity,
  Zap,
  Info
} from "lucide-react";

export default function RadioMicrocontrollersPage() {
  // Stare pentru Proiectul Selectat
  const [activeProject, setActiveProject] = useState<"lora" | "vfo" | "cw">("lora");

  // Stare pentru Tab-urile din Detaliile Proiectului
  const [activeTab, setActiveTab] = useState<"why" | "hardware" | "pinout" | "code" | "pitfalls">("why");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800 font-sans selection:bg-purple-100 selection:text-purple-900">
      <Navbar />

      {/* AMBIENT LIGHTING GLOWS - DESIGN LUMINOS */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-purple-100 via-sky-50 to-transparent blur-[120px] pointer-events-none -z-10 rounded-full" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* 1. HERO SECTION - CLAR ȘI DIRECT PE SUBIECT */}
        <header className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold">
            <Cpu size={14} className="text-purple-600" />
            <span>Hardware Radio DIY • ESP32 & Arduino</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Când Radio-ul Clasic Întâlnește Codul
            </h1>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Aici construiești propriul echipament radio folosind microcontrollere mici și ieftine (ESP32, Arduino). Fie că vrei să-ți trimiți locația GPS pe sute de kilometri fără internet, să-ți faci propriul emițător/receptor reglabil sau să traduci automat codul Morse pe un ecran, găsești totul explicat pas cu pas mai jos.
            </p>
          </div>

          {/* DOAR LINKUL PENTRU CARCASE 3D */}
          <div className="pt-2">
            <a
              href="https://www.printables.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 font-medium text-xs hover:bg-purple-100 transition shadow-sm"
            >
              <Box size={16} className="text-purple-600" />
              <span>Descarcă Modele 3D pentru Carcase (.STL)</span>
              <ExternalLink size={12} className="text-purple-500" />
            </a>
          </div>
        </header>

        {/* 2. SELECȚIE PROIECTE RADIO */}
        <section className="space-y-4">
          <div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">Alege Proiectul</span>
            <h2 className="text-2xl font-bold text-slate-900">Ce vrei să construiești astăzi?</h2>
            <p className="text-xs text-slate-500 mt-1">Apasă pe un proiect ca să vezi piesele, schema de legături și explicațiile complete:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Proiect 1 */}
            <button
              onClick={() => {
                setActiveProject("lora");
                setActiveTab("why");
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-3 ${
                activeProject === "lora"
                  ? "bg-purple-50/70 border-purple-300 ring-2 ring-purple-400/20 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-purple-100 text-purple-700">
                  <MapPin size={20} />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                  Locație & Date
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">1. Nod Radio LoRa APRS</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">
                  Trimiți coordonatele tale GPS prin unde radio direct pe hartă, complet offline.
                </p>
              </div>
            </button>

            {/* Proiect 2 */}
            <button
              onClick={() => {
                setActiveProject("vfo");
                setActiveTab("why");
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-3 ${
                activeProject === "vfo"
                  ? "bg-sky-50/70 border-sky-300 ring-2 ring-sky-400/20 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700">
                  <Radio size={20} />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                  Generare Semnal
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">2. Generator Frecvență VFO</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">
                  Inima electronică care generează semnal radio stabil de la 8 kHz la 160 MHz.
                </p>
              </div>
            </button>

            {/* Proiect 3 */}
            <button
              onClick={() => {
                setActiveProject("cw");
                setActiveTab("why");
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-3 ${
                activeProject === "cw"
                  ? "bg-amber-50/70 border-amber-300 ring-2 ring-amber-400/20 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700">
                  <Code2 size={20} />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  Traducere Audio
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">3. Decoder Morse (CW)</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">
                  Prinde beep-urile Morse din aer și le afișează automat ca text simplu pe ecran.
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* 3. STRUCTURA EXPLICATIVĂ A PROIECTULUI SELECTAT */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">Ghid Detaliat</span>
              <h2 className="text-xl font-bold text-slate-900">
                {activeProject === "lora" && "Nod Radio LoRa APRS (ESP32 + GPS + Radio)"}
                {activeProject === "vfo" && "Generator de Semnal VFO (Si5351 + Arduino)"}
                {activeProject === "cw" && "Decoder Morse Automulat (Arduino + Ecran LCD)"}
              </h2>
            </div>

            {/* MENIU TAB-URI */}
            <div className="flex flex-wrap bg-slate-100 p-1 rounded-xl text-xs font-bold gap-1 self-start sm:self-auto">
              <button
                onClick={() => setActiveTab("why")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "why" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                La ce te ajută?
              </button>
              <button
                onClick={() => setActiveTab("hardware")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "hardware" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Lista de Piese
              </button>
              <button
                onClick={() => setActiveTab("pinout")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "pinout" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Diagramă Conexiuni
              </button>
              <button
                onClick={() => setActiveTab("code")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "code" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Cum funcționează
              </button>
              <button
                onClick={() => setActiveTab("pitfalls")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "pitfalls" ? "bg-white text-purple-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Greșeli de evitat
              </button>
            </div>
          </div>

          {/* TAB 1: LA CE TE AJUTĂ (EXPLICAT PE ÎNȚELES) */}
          {activeTab === "why" && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeProject === "lora" && (
                <>
                  <p>
                    <strong>Ce face mai exact:</strong> Acest mic dispozitiv ia coordonatele tale GPS și le emite sub formă de pachete de date radio pe frecvența liberă de <strong>433 MHz</strong> (fără să ai nevoie de rețea de telefonie sau internet).
                  </p>
                  <p>
                    <strong>De ce te ajută:</strong> Dacă ești pe munte, în drumeție sau în zone izolate unde telefonul nu are semnal, un alt radioamator sau un repetor (iGate) aflat la 20-30 km distanță îți va recepționa semnalul și îți va afișa poziția exactă pe harta globală APRS.fi.
                  </p>
                </>
              )}

              {activeProject === "vfo" && (
                <>
                  <p>
                    <strong>Ce face mai exact:</strong> Un VFO (Variable Frequency Oscillator) este „inima” oricărui radio. Cipul Si5351 generează unde radio extrem de stabile și precise, de la 8 kHz până la 160 MHz, controlat direct de butonul rotativ (encoder).
                  </p>
                  <p>
                    <strong>De ce te ajută:</strong> În loc să cumperi un generator de semnal scump de laborator, îți poți construi propriul modul cu 30 lei. Te ajută să acordezi receptoare de radio vechi, să-ți construiești propriul emițător de la zero sau să testezi filtre radio.
                  </p>
                </>
              )}

              {activeProject === "cw" && (
                <>
                  <p>
                    <strong>Ce face mai exact:</strong> Plăcuța Arduino ascultă semnalul audio recepționat din radio (beep-urile din codul Morse / CW), măsoară durata punctelor și liniilor, iar cipul le traduce instantaneu în litere și cifre pe un ecran.
                  </p>
                  <p>
                    <strong>De ce te ajută:</strong> Transmisiile în cod Morse au cea mai mare rază de acoperire dintre toate tipurile de radio, dar durează timp să înveți să le descifrezi „după ureche”. Acest modul face traducerea automat în timp real.
                  </p>
                </>
              )}
            </div>
          )}

          {/* TAB 2: LISTA DE PIESE (CE AI NEVOIE) */}
          {activeTab === "hardware" && (
            <div className="space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <ShoppingBag size={14} className="text-purple-600" /> Componente necesare
              </h3>

              {activeProject === "lora" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">1. Modul ESP32 + LoRa (SX1278)</span>
                    <p className="text-slate-500">Procesorul principal care gestionează datele și le trimite prin unde radio pe 433 MHz.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">2. Modul GPS (u-blox NEO-6M)</span>
                    <p className="text-slate-500">Află coordonatele tale exacte (latitudine, longitudine, altitudine) din spațiu.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">3. Antenă acordată pe 433 MHz</span>
                    <p className="text-slate-500">Esențială pentru a proiecta energia radio în aer la distanță mare.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">4. Acumulator Li-Ion 18650</span>
                    <p className="text-slate-500">Asigură alimentarea portabilă fără să depinzi de nicio priză.</p>
                  </div>
                </div>
              )}

              {activeProject === "vfo" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">1. Modul Cip Si5351</span>
                    <p className="text-slate-500">Sintetizatorul de frecvență propriu-zis care scoate semnalul radio pe mufă.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">2. Placă Arduino Nano / Uno</span>
                    <p className="text-slate-500">Microcontrollerul care îi spune cipului ce frecvență să genereze.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">3. Rotary Encoder (Buton rotativ)</span>
                    <p className="text-slate-500">Îți permite să schimbi frecvența pas cu pas rotind de buton.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">4. Ecran OLED I2C (0.96 inch)</span>
                    <p className="text-slate-500">Afișează frecvența exactă pe care ești acordat (ex: 7.074.000 Hz).</p>
                  </div>
                </div>
              )}

              {activeProject === "cw" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">1. Placă Arduino Uno sau Nano</span>
                    <p className="text-slate-500">Procesează semnalul audio și calculează timpii dintre beep-uri.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">2. Ecran LCD 16x2 cu Modul I2C</span>
                    <p className="text-slate-500">Afișează textul tradus pe 2 rânduri de caractere.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">3. Modul Amplificator Audio / Filtru</span>
                    <p className="text-slate-500">Curăță zgomotul de fond din radio ca să lase doar tonalitatea curată.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-900 block">4. Mufă Jack Audio (3.5mm)</span>
                    <p className="text-slate-500">Pentru legarea directă la ieșirea de căști a receptorului radio.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DIAGRAMĂ CONEXIUNI (PINOUT CLAR) */}
          {activeTab === "pinout" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                <span className="flex items-center gap-1.5">
                  <Wrench size={16} className="text-purple-600" /> Schema de legare a firelor între piese:
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs space-y-2">
                {activeProject === "lora" && (
                  <div className="space-y-2">
                    <div className="text-purple-400 font-bold border-b border-slate-800 pb-1">
                      Conexiuni ESP32 ➔ Modul Radio LoRa & GPS
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      <div><span className="text-amber-400">LoRa NSS (CS)</span> ➔ ESP32 Pin GPIO 18</div>
                      <div><span className="text-amber-400">LoRa RST</span> ➔ ESP32 Pin GPIO 14</div>
                      <div><span className="text-amber-400">LoRa DIO0</span> ➔ ESP32 Pin GPIO 26</div>
                      <div><span className="text-sky-400">GPS TX</span> ➔ ESP32 Pin GPIO 34 (RX)</div>
                      <div><span className="text-sky-400">GPS RX</span> ➔ ESP32 Pin GPIO 12 (TX)</div>
                      <div><span className="text-emerald-400">Alimentare</span> ➔ 3.3V și GND</div>
                    </div>
                  </div>
                )}

                {activeProject === "vfo" && (
                  <div className="space-y-2">
                    <div className="text-sky-400 font-bold border-b border-slate-800 pb-1">
                      Conexiuni Arduino ➔ Cip Si5351 & Ecran
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      <div><span className="text-amber-400">Si5351 SDA</span> ➔ Arduino Pin A4</div>
                      <div><span className="text-amber-400">Si5351 SCL</span> ➔ Arduino Pin A5</div>
                      <div><span className="text-purple-400">Encoder Pin A</span> ➔ Arduino Pin D2</div>
                      <div><span className="text-purple-400">Encoder Pin B</span> ➔ Arduino Pin D3</div>
                      <div><span className="text-sky-400">OLED SDA/SCL</span> ➔ Paralele pe A4/A5</div>
                      <div><span className="text-emerald-400">Alimentare</span> ➔ 5V și GND</div>
                    </div>
                  </div>
                )}

                {activeProject === "cw" && (
                  <div className="space-y-2">
                    <div className="text-amber-400 font-bold border-b border-slate-800 pb-1">
                      Conexiuni Arduino ➔ Intrare Audio & Ecran LCD
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      <div><span className="text-amber-400">Intrare Audio Jack</span> ➔ Arduino Pin A0</div>
                      <div><span className="text-sky-400">Ecran LCD SDA</span> ➔ Arduino Pin A4</div>
                      <div><span className="text-sky-400">Ecran LCD SCL</span> ➔ Arduino Pin A5</div>
                      <div><span className="text-purple-400">Potențometru Sensibilitate</span> ➔ Arduino Pin A1</div>
                      <div><span className="text-emerald-400">Alimentare</span> ➔ 5V și GND</div>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-slate-500 italic">
                Sfat: Poți folosi fire de conexiune de tip "Dupont" pe o placă de teste (breadboard) fără să lipiți firele cu letconul.
              </p>
            </div>
          )}

          {/* TAB 4: CUM FUNCȚIONEAZĂ CODUL */}
          {activeTab === "code" && (
            <div className="space-y-3 font-mono text-xs">
              <span className="text-slate-600 font-sans font-bold text-xs block">
                Cum procesează cipul undele radio:
              </span>
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 overflow-x-auto leading-relaxed text-[11px]">
                {activeProject === "lora" && (
                  <code>
                    <span className="text-slate-500">// 1. Citește coordonatele de la satelit</span><br />
                    String gpsData = <span className="text-amber-300">getGPSLocation</span>();<br />
                    <br />
                    <span className="text-slate-500">// 2. Empachetează datele în format APRS radio</span><br />
                    LoRa.<span className="text-sky-300">beginPacket</span>();<br />
                    LoRa.<span className="text-amber-300">print</span>(<span className="text-emerald-300">"YO3ABC-9&gt;APRS:"</span> + gpsData);<br />
                    LoRa.<span className="text-sky-300">endPacket</span>(); <span className="text-slate-500">// Emite în aer pe 433 MHz</span>
                  </code>
                )}

                {activeProject === "vfo" && (
                  <code>
                    <span className="text-slate-500">// Schimbă frecvența generatorului când rotești butonul</span><br />
                    si5351.<span className="text-sky-300">set_freq</span>(frequency * 100ULL, SI5351_CLK0);<br />
                    display.<span className="text-amber-300">print</span>(frequency / 1000000.0); <span className="text-slate-500">// Afișează MHz</span>
                  </code>
                )}

                {activeProject === "cw" && (
                  <code>
                    <span className="text-slate-500">// Măsoară lungimea impulsului audio recepționat</span><br />
                    <span className="text-purple-400">if</span> (audioSignal &gt; threshold) &#123;<br />
                    &nbsp;&nbsp;duration = <span className="text-sky-300">pulseIn</span>(audioPin, HIGH);<br />
                    &nbsp;&nbsp;<span className="text-purple-400">if</span> (duration &lt; 200) <span className="text-amber-300">printToLCD</span>(<span className="text-emerald-300">"."</span>); <span className="text-slate-500">// Punct</span><br />
                    &nbsp;&nbsp;<span className="text-purple-400">else</span> <span className="text-amber-300">printToLCD</span>(<span className="text-emerald-300">"-"</span>); <span className="text-slate-500">// Linie</span><br />
                    &#125;
                  </code>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: CE SĂ NU FACI (GREȘELI CRITICE RADIO) */}
          {activeTab === "pitfalls" && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-800">
                  <AlertTriangle size={16} />
                  <span>Cea mai mare greșeală: Emisia fără antenă montată!</span>
                </div>
                <p className="leading-relaxed">
                  Dacă alimentezi modulul LoRa sau generatorul VFO fără să ai o antenă înșurubată pe mufă, energia emisiilor radio nu are unde să se disipeze și se întoarce direct în cip, prăjindu-i etajul final în doar câteva secunde.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1">
                <span className="font-bold text-slate-900 block">Lungimea firelor de conexiune:</span>
                <p className="leading-relaxed">
                  Frecvențele înalte urăsc firele lungi și întortocheate. Păstrează legăturile dintre microcontroler și modulele radio cât mai scurte posibile pentru a evita paraziții și pierderile de semnal.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 4. SECTIUNE MODEL 3D CARCASĂ */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">Protecție & Carcase</span>
            <h3 className="text-lg font-bold text-slate-900">Ai nevoie de o carcasă rezistentă pentru teren?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Am proiectat carcase special optimizate pentru printare 3D, cu locașuri dedicate pentru bateria 18650, ecran și mufa de antenă SMA.
            </p>
          </div>

          <a
            href="https://www.printables.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition shadow-sm shrink-0 flex items-center gap-2"
          >
            <Box size={16} className="text-purple-400" />
            <span>Descarcă Carcasă (.STL)</span>
            <ExternalLink size={12} className="text-slate-400" />
          </a>
        </section>

        {/* 5. FOOTER COMMUNITY */}
        <section className="rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-800 text-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-200 uppercase tracking-wider block">
              Comunitatea Reznex Hardware
            </span>
            <h3 className="text-xl sm:text-2xl font-black">Ai construit unul dintre proiecte?</h3>
            <p className="text-xs sm:text-sm text-purple-100 max-w-lg leading-relaxed font-normal">
              Trimite-ne o poză cu montaje tale radio sau cu carcasele printate și le publicăm în secțiunea proiectelor comunității!
            </p>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-white text-purple-900 font-bold text-xs hover:bg-purple-50 transition shadow-sm shrink-0 flex items-center gap-2"
          >
            <span>Trimite Proiectul</span>
            <ArrowRight size={14} />
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}