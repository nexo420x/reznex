"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import {
  ArrowLeft,
  Cpu,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Copy,
  Check,
  Layers,
  Activity,
  Terminal,
  HelpCircle,
} from "lucide-react";

export default function MicrocontrollersLessonPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [copied, setCopied] = useState(false);

  const codeExample = locale === "en" ? `// Set the pin connected to the LED
const int ledPin = 13;

void setup() {
  // Set the pin as an OUTPUT
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH); // Send 5 V to the pin -> LED turns on
  delay(1000);                // Wait 1,000 milliseconds (1 second)

  digitalWrite(ledPin, LOW);  // Send 0 V to the pin -> LED turns off
  delay(1000);                // Wait another second
}` : `// Definim pinul la care am conectat LED-ul
const int ledPin = 13;

void setup() {
  // Configurăm pinul ca fiind de tip IEȘIRE (Output)
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH); // Trimitem 5V la pin -> LED-ul se aprinde
  delay(1000);                // Așteptăm 1000 milisecunde (1 secundă)

  digitalWrite(ledPin, LOW);  // Trimitem 0V la pin -> LED-ul se stinge
  delay(1000);                // Așteptăm încă o secundă
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {/* Înapoi la cuprins */}
          <Link
            href="/learn"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            {tr('Înapoi la biblioteca de lecții', 'Back to the lesson library')}
          </Link>

          {/* Header Lecție */}
          <header className="mb-12 border-b border-gray-100 pb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <Cpu className="h-4 w-4" />
              {tr('Ghid Fundamentare & Hardware', 'Foundations & hardware guide')}
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              {tr('Microcontrolere & Prototipare', 'Microcontrollers & prototyping')}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-gray-600">
              {tr('Ghidul complet pentru makeri: de la creierul cipului de siliciu până la primul tău proiect interactiv cu LED-uri și senzori.', 'A maker’s guide to microcontrollers, from the silicon chip at the heart of a board to your first interactive LED and sensor project.')}
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-12 text-gray-700 leading-relaxed">
            {/* Secțiunea 1 */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">1</span>
                {tr('Ce este, de fapt, un Microcontroler?', 'What is a microcontroller, really?')}
              </h2>
              <p>
                {tr('Gândește-te la un calculator obișnuit (PC). El are procesor (CPU), memorie RAM separat (plăcuțele pe care le montezi), un hard disk/SSD separat pentru fișiere și placă video separat.', 'A desktop computer has separate parts: a processor (CPU), RAM, a drive for files, and often a graphics card.')}
              </p>
              <p>
                {tr('Un ', 'A ')}<strong>{tr('microcontroler', 'microcontroller')}</strong>{tr(' (scurtat adesea ', ' (often shortened to ')}<strong>MCU</strong> – <em>Microcontroller Unit</em>){tr(' le ia pe toate acestea și le împachetează într-un singur cip de siliciu de câțiva milimetri.', ' combines these functions on a single silicon chip just a few millimetres across.')}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-4">
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Activity className="h-4 w-4 text-blue-600" /> {tr('CPU (Procesorul)', 'CPU (processor)')}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">{tr('Execută instrucțiunile din codul tău, una câte una, în fracțiuni de secundă.', 'Runs your code instructions one by one, in fractions of a second.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-amber-600" /> {tr('Memoria Flash', 'Flash memory')}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">{tr('Echivalentul hard disk-ului. Codul rămâne salvat chiar și după ce oprești alimentarea.', 'Like a hard drive: your code stays saved even when the power is off.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-emerald-600" /> {tr('Memoria RAM (SRAM)', 'RAM (SRAM)')}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">{tr('Memoria temporară pentru variabile. Se șterge complet când deconectezi curentul.', 'Temporary storage for variables. It clears when you disconnect the power.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-purple-600" /> I/O peripherals
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">{tr('Circuitul de conexiune dintre creierul cipului și pinii exteriori.', 'The circuitry that connects the chip’s core to its external pins.')}</p>
                </div>
              </div>

              <blockquote className="rounded-xl border-l-4 border-blue-600 bg-blue-50/50 p-4 text-sm text-blue-900">
                <strong>💡 {tr('Exemplu practic:', 'Example:')}</strong> {tr('Cipul ', 'The ')}<strong>ATmega328P</strong>{tr(' (creierul de pe Arduino Uno) are ', ' (the chip used on the Arduino Uno) has ')}<strong>32 KB Flash</strong> {tr('și ', 'and ')}<strong>2 KB RAM</strong>{tr('. Pare minuscul pe lângă un telefon mobil, dar pentru a citi un senzor de temperatură și a deschide o supapă, 32 KB înseamnă un spațiu uriaș!', '. That seems tiny next to a phone, but it’s plenty of room to read a temperature sensor and control a valve.')}
              </blockquote>
            </section>

            {/* Secțiunea 2 */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">2</span>
                {tr('Microcontroler vs. Placă de Dezvoltare', 'Microcontroller vs. development board')}
              </h2>
              <p>
                {tr('Deseori auzi oamenii spunând ', 'You’ll often hear people say ')}<em>{tr('„am cumpărat un microcontroler Arduino”', '“I bought an Arduino microcontroller”')}</em>{tr('. Tehnic, este o mică greșeală de exprimare:', '. Technically, that’s not quite right:')}
              </p>

              <div className="space-y-3">
                <div className="flex gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xs">
                  <span className="font-bold text-gray-900 shrink-0">1.</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{tr('Microcontrolerul', 'The microcontroller')}</h3>
                    <p className="text-sm text-gray-600">{tr('Este doar cipul negru cu piciorușe (ex: ', 'Just the chip itself (for example, ')}<em>ATmega328P</em> {tr('sau ', 'or ')}<em>ESP32-DWD</em>{tr('). Fără un circuit de suport, nu îl poți conecta ușor la un PC.', '). Without supporting circuitry, it’s not easy to connect directly to a PC.')}</p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xs">
                  <span className="font-bold text-gray-900 shrink-0">2.</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{tr('Placa de Dezvoltare', 'The development board')}</h3>
                    <p className="text-sm text-gray-600">{tr('Este PCB-ul complet (albastru, verde sau negru) care include convertorul USB-Serial, regulatorul de tensiune de 5V/3.3V, cristalul de cuart și pinii (headers) ușor de folosit.', 'A complete circuit board, with a USB-to-serial converter, 5 V or 3.3 V regulator, crystal oscillator, and easy-to-use headers.')}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Secțiunea 3 - Tabel Comparativ */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">3</span>
                {tr('Bătălia Uriașilor: Arduino vs. ESP32 vs. Raspberry Pi', 'The contenders: Arduino vs. ESP32 vs. Raspberry Pi')}
              </h2>
              <p>{tr('Alegerea plăcii potrivite îți va salva ore întregi de muncă. Iată diferențele majore:', 'Choosing the right board can save you hours. Here are the main differences:')}</p>

              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 text-gray-900 font-semibold border-b border-gray-200">
                    <tr>
                      <th className="p-3">{tr('Caracteristică', 'Feature')}</th>
                      <th className="p-3">Arduino (Uno / Nano)</th>
                      <th className="p-3">ESP32</th>
                      <th className="p-3">Raspberry Pi (SBC)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Arhitectură', 'Architecture')}</td>
                      <td className="p-3 text-gray-600">{tr('8-bit (Microcontroler)', '8-bit (microcontroller)')}</td>
                      <td className="p-3 text-gray-600">32-bit Dual-Core</td>
                      <td className="p-3 text-gray-600">{tr('64-bit Quad-Core (PC complet)', '64-bit quad-core (full computer)')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Viteză Procesor', 'CPU speed')}</td>
                      <td className="p-3 text-gray-600">16 MHz</td>
                      <td className="p-3 text-gray-600">240 MHz</td>
                      <td className="p-3 text-gray-600">~1.8 GHz</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Conectivitate', 'Connectivity')}</td>
                      <td className="p-3 text-gray-600">{tr('Fără (necesită module)', 'None (modules required)')}</td>
                      <td className="p-3 font-semibold text-emerald-600">{tr('Wi-Fi & Bluetooth Integrate', 'Built-in Wi-Fi & Bluetooth')}</td>
                      <td className="p-3 text-gray-600">Wi-Fi, BT, HDMI, Ethernet</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Consum Curent', 'Power draw')}</td>
                      <td className="p-3 text-gray-600">{tr('Foarte Mic (~20 mA)', 'Very low (~20 mA)')}</td>
                      <td className="p-3 text-gray-600">{tr('Mic (are mod Deep Sleep)', 'Low (deep-sleep mode)')}</td>
                      <td className="p-3 text-gray-600">{tr('Mare (Sursă 5V/3A)', 'High (5 V / 3 A supply)')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Secțiunea 4 - Reguli de aur */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">4</span>
                {tr('Reguli de Aur: Cum să NU îți prăjești placa', 'Golden rules: how not to fry your board')}
              </h2>

              <div className="rounded-2xl border border-red-200 bg-red-50/40 p-6 space-y-4">
                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">{tr('1. Masa Comună (GND) este OBLIGATORIE', '1. A common ground (GND) is essential')}</h3>
                    <p className="text-sm text-red-700 mt-1">{tr('Dacă folosești o sursă externă de alimentare (ex: baterii pentru motoare), leagă ', 'If you use an external power supply (such as batteries for a motor), connect ')}<strong>{tr('GND-ul sursei cu GND-ul plăcii', 'the supply ground to the board ground')}</strong>{tr('. Fără masa comună, semnalele nu funcționează sau poți distruge pinii.', '. Without a shared ground, signals may not work and pins could be damaged.')}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">{tr('2. Atenție la Tensiunea Pinilor (5V vs 3.3V)', '2. Check pin voltage levels (5 V vs 3.3 V)')}</h3>
                    <p className="text-sm text-red-700 mt-1">{tr('Arduino Uno lucrează pe ', 'Arduino Uno uses ')}<strong>5 V</strong>{tr(', pe când ESP32 și Raspberry Pi pe ', ', while ESP32 and Raspberry Pi use ')}<strong>3.3 V</strong>{tr('. Dacă trimiți 5V direct într-un pin de ESP32, cipul se va arde instantaneu.', '. Sending 5 V directly to an ESP32 pin can destroy the chip.')}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">{tr('3. Nu alimenta motoare direct din pinii GPIO', '3. Don’t power motors from GPIO pins')}</h3>
                    <p className="text-sm text-red-700 mt-1">{tr('Un pin de microcontroler suportă doar ~20mA. Un motor mic cere peste 200mA. Folosește mereu un tranzistor sau un driver dedicat (ex: L298N).', 'A microcontroller pin may support only about 20 mA, while even a small motor can draw over 200 mA. Use a transistor or motor driver such as the L298N.')}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Secțiunea 5 - Proiect Practic */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">5</span>
                {tr('Primul Proiect Practic: "Blink"', 'Your first hands-on project: Blink')}
              </h2>
              <p>{tr('În lumea hardware, primul proiect este aprinderea și stingerea unui LED la intervale regulate.', 'A classic first hardware project: blinking an LED at regular intervals.')}</p>

              {/* Codul Sursă cu Buton de Copy */}
              <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
                <div className="flex items-center justify-between bg-gray-800/80 px-4 py-2.5 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-emerald-400" />
                    <span>main.cpp (Arduino IDE)</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 rounded-md bg-gray-700 px-2.5 py-1 text-xs text-white transition hover:bg-gray-600"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? tr('Copiat!', 'Copied!') : tr('Copiază codul', 'Copy code')}
                  </button>
                </div>
                <pre className="p-4 font-mono text-xs sm:text-sm leading-relaxed text-emerald-300 overflow-x-auto">
                  <code>{codeExample}</code>
                </pre>
              </div>
            </section>
          </article>

          {/* Footer Navigare Lecții */}
          <footer className="mt-16 border-t border-gray-100 pt-8 flex items-center justify-between">
            <Link
              href="/learn/rezistor"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition"
            >
              {tr('← Lecția anterioară: Rezistorul', '← Previous lesson: Resistors')}
            </Link>

            <Link
              href="/learn/esp32"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition"
            >
              {tr('Lecția următoare: ESP32 →', 'Next lesson: ESP32 →')}
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
