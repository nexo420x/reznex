"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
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
  const [copied, setCopied] = useState(false);

  const codeExample = `// Definim pinul la care am conectat LED-ul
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
            Înapoi la biblioteca de lecții
          </Link>

          {/* Header Lecție */}
          <header className="mb-12 border-b border-gray-100 pb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <Cpu className="h-4 w-4" />
              Ghid Fundamentare & Hardware
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Microcontrolere & Prototipare
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-gray-600">
              Ghidul complet pentru makeri: de la creierul cipului de siliciu până la primul tău proiect interactiv cu LED-uri și senzori.
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-12 text-gray-700 leading-relaxed">
            {/* Secțiunea 1 */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">1</span>
                Ce este, de fapt, un Microcontroler?
              </h2>
              <p>
                Gândește-te la un calculator obișnuit (PC). El are procesor (CPU), memorie RAM separat (plăcuțele pe care le montezi), un hard disk/SSD separat pentru fișiere și placă video separat.
              </p>
              <p>
                Un <strong>microcontroler</strong> (scurtat adesea <strong>MCU</strong> - <em>Microcontroller Unit</em>) le ia pe toate acestea și le împachetează într-un singur cip de siliciu de câțiva milimetri.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-4">
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Activity className="h-4 w-4 text-blue-600" /> CPU (Procesorul)
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">Execută instrucțiunile din codul tău, una câte una, în fracțiuni de secundă.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-amber-600" /> Memoria Flash
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">Echivalentul hard disk-ului. Codul rămâne salvat chiar și după ce oprești alimentarea.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-emerald-600" /> Memoria RAM (SRAM)
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">Memoria temporară pentru variabile. Se șterge complet când deconectezi curentul.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-purple-600" /> Periferice I/O
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">Circuitul de conexiune dintre creierul cipului și pinii exteriori.</p>
                </div>
              </div>

              <blockquote className="rounded-xl border-l-4 border-blue-600 bg-blue-50/50 p-4 text-sm text-blue-900">
                <strong>💡 Exemplu practic:</strong> Cipul <strong>ATmega328P</strong> (creierul de pe Arduino Uno) are <strong>32 KB Flash</strong> și <strong>2 KB RAM</strong>. Pare minuscul pe lângă un telefon mobil, dar pentru a citi un senzor de temperatură și a deschide o supapă, 32 KB înseamnă un spațiu uriaș!
              </blockquote>
            </section>

            {/* Secțiunea 2 */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">2</span>
                Microcontroler vs. Placă de Dezvoltare
              </h2>
              <p>
                Deseori auzi oamenii spunând <em>„am cumpărat un microcontroler Arduino”</em>. Tehnic, este o mică greșeală de exprimare:
              </p>

              <div className="space-y-3">
                <div className="flex gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xs">
                  <span className="font-bold text-gray-900 shrink-0">1.</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">Microcontrolerul</h3>
                    <p className="text-sm text-gray-600">Este doar cipul negru cu piciorușe (ex: <em>ATmega328P</em> sau <em>ESP32-DWD</em>). Fără un circuit de suport, nu îl poți conecta ușor la un PC.</p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xs">
                  <span className="font-bold text-gray-900 shrink-0">2.</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">Placa de Dezvoltare</h3>
                    <p className="text-sm text-gray-600">Este PCB-ul complet (albastru, verde sau negru) care include convertorul USB-Serial, regulatorul de tensiune de 5V/3.3V, cristalul de cuart și pinii (headers) ușor de folosit.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Secțiunea 3 - Tabel Comparativ */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">3</span>
                Bătălia Uriașilor: Arduino vs. ESP32 vs. Raspberry Pi
              </h2>
              <p>Alegerea plăcii potrivite îți va salva ore întregi de muncă. Iată diferențele majore:</p>

              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 text-gray-900 font-semibold border-b border-gray-200">
                    <tr>
                      <th className="p-3">Caracteristică</th>
                      <th className="p-3">Arduino (Uno / Nano)</th>
                      <th className="p-3">ESP32</th>
                      <th className="p-3">Raspberry Pi (SBC)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Arhitectură</td>
                      <td className="p-3 text-gray-600">8-bit (Microcontroler)</td>
                      <td className="p-3 text-gray-600">32-bit Dual-Core</td>
                      <td className="p-3 text-gray-600">64-bit Quad-Core (PC complet)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Viteză Procesor</td>
                      <td className="p-3 text-gray-600">16 MHz</td>
                      <td className="p-3 text-gray-600">240 MHz</td>
                      <td className="p-3 text-gray-600">~1.8 GHz</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Conectivitate</td>
                      <td className="p-3 text-gray-600">Fără (necesită module)</td>
                      <td className="p-3 font-semibold text-emerald-600">Wi-Fi & Bluetooth Integrate</td>
                      <td className="p-3 text-gray-600">Wi-Fi, BT, HDMI, Ethernet</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Consum Curent</td>
                      <td className="p-3 text-gray-600">Foarte Mic (~20 mA)</td>
                      <td className="p-3 text-gray-600">Mic (are mod Deep Sleep)</td>
                      <td className="p-3 text-gray-600">Mare (Sursă 5V/3A)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Secțiunea 4 - Reguli de aur */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">4</span>
                Reguli de Aur: Cum să NU îți prăjești placa
              </h2>

              <div className="rounded-2xl border border-red-200 bg-red-50/40 p-6 space-y-4">
                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">1. Masa Comună (GND) este OBLIGATORIE</h3>
                    <p className="text-sm text-red-700 mt-1">Dacă folosești o sursă externă de alimentare (ex: baterii pentru motoare), leagă <strong>GND-ul sursei cu GND-ul plăcii</strong>. Fără masa comună, semnalele nu funcționează sau poți distruge pinii.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">2. Atenție la Tensiunea Pinilor (5V vs 3.3V)</h3>
                    <p className="text-sm text-red-700 mt-1">Arduino Uno lucrează pe <strong>5V</strong>, pe când ESP32 și Raspberry Pi pe <strong>3.3V</strong>. Dacă trimiți 5V direct într-un pin de ESP32, cipul se va arde instantaneu.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">3. Nu alimenta motoare directe din pinii GPIO</h3>
                    <p className="text-sm text-red-700 mt-1">Un pin de microcontroler suportă doar ~20mA. Un motor mic cere peste 200mA. Folosește mereu un tranzistor sau un driver dedicat (ex: L298N).</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Secțiunea 5 - Proiect Practic */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-gray-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-white">5</span>
                Primul Proiect Practic: "Blink"
              </h2>
              <p>În lumea hardware, primul proiect este aprinderea și stingerea unui LED la intervale regulate.</p>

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
                    {copied ? "Copiat!" : "Copiază codul"}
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
              ← Lecția anterioară: Rezistorul
            </Link>

            <Link
              href="/learn/esp32"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition"
            >
              Lecția următoare: ESP32 →
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}