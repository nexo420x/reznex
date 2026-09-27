"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import {
  ArrowLeft,
  Zap,
  Check,
  Copy,
  Code2,
  AlertTriangle,
  Radio,
  Layers,
  Cpu,
  Gauge,
  HardDrive,
} from "lucide-react";

export default function SPILessonPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [copied, setCopied] = useState(false);

  const codeExample = `#include <SPI.h>

// Definim pinul Chip Select (CS)
const int chipSelectPin = 10;

void setup() {
  Serial.begin(115200);
  
  // Configuram pinul CS ca fiind iesire
  pinMode(chipSelectPin, OUTPUT);
  digitalWrite(chipSelectPin, HIGH); // Inactiv (HIGH)

  // Initializam magistrala SPI
  SPI.begin();
  
  Serial.println("Magistrala SPI a fost initializata cu succes!");
}

void loop() {
  // Selectam cipul tinta (tragem CS la LOW)
  digitalWrite(chipSelectPin, LOW);

  // Trimitem un octet de date si primim raspunsul simultan
  byte raspuns = SPI.transfer(0x42); 

  // Deselectam cipul (tragem CS inapoi la HIGH)
  digitalWrite(chipSelectPin, HIGH);

  Serial.print("Date trimise: 0x42 | Raspuns primit: 0x");
  Serial.println(raspuns, HEX);

  delay(2000);
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Înapoi la cuprins */}
          <Link
            href="/learn"
            className="mb-6 sm:mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            {tr('Înapoi la biblioteca de lecții', 'Back to the lesson library')}
          </Link>

          {/* Header Lecție */}
          <header className="mb-8 sm:mb-12 border-b border-gray-100 pb-6 sm:pb-8">
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              <Zap className="h-3.5 w-3.5" />
              {tr('Protocoale de Comunicare de Mare Viteză', 'High-Speed Communication Protocols')}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              {tr('Protocolul SPI: Viteza Maximă în Electronică', 'SPI: High-Speed Communication for Electronics')}
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600">
              {tr('Autostrada de mare viteză pentru date. Află cum funcționează comunicarea Full-Duplex pe 4 fire și când să o folosești în locul I2C.', 'The high-speed highway for data. Learn how four-wire full-duplex communication works and when to choose SPI over I²C.')}
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-base">
            
            {/* Definiție Oficială și Limbaj Simplu */}
            <section className="space-y-3 sm:space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">1</span>
                {tr('Ce este SPI? (Definiția pe înțelesul tuturor)', 'What is SPI? (A plain-English definition)')}
              </h2>
              
              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-gray-500 font-mono uppercase tracking-wider">{tr('Definiție tehnică:', 'Technical definition:')}</p>
                <p className="font-medium text-gray-900 italic">
                  {tr('„SPI (Serial Peripheral Interface) este un protocol de comunicare serială, sincronă, de tip Full-Duplex, dezvoltat de Motorola la mijlocul anilor ’80. Este folosit pentru transmisii de date la distanțe scurte între un microcontroler și unul sau mai multe periferice.”', '“SPI (Serial Peripheral Interface) is a synchronous, full-duplex serial communication protocol developed by Motorola in the mid-1980s. It is used to transfer data over short distances between a microcontroller and one or more peripherals.”')}
                </p>
              </div>

              <p className="pt-2">
                <><strong>{tr('Pe scurt:', 'In plain English:')}</strong> {tr('Dacă I2C este ca un drum cu două benzi unde mașinile trebuie să aștepte să treacă pe rând (mai lent, dar cu doar 2 fire), ', 'If I²C is a two-lane road where traffic takes turns (slower, but using only two wires), ')}<strong>{tr('SPI este o autostradă cu 4 benzi dedicate', 'SPI is a four-lane highway with dedicated lanes')}</strong>{tr('. Pe SPI, microcontrolerul poate ', '. With SPI, a microcontroller can ')}<strong>{tr('trimite și primi date simultan', 'send and receive data at the same time')}</strong>{tr(' (full-duplex), la viteze mari. Este o alegere bună pentru volume mari de date, cum ar fi imaginile afișate pe un ecran TFT sau citirea fișierelor de pe un card SD.', ' (full-duplex) at high speeds. It is a good choice for large data transfers, such as drawing images on a TFT display or reading files from an SD card.')}</>
              </p>
            </section>

            {/* Cele 4 Fire SPI */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">2</span>
                {tr('Anatomia celor 4 fire SPI', 'The four SPI signal lines')}
              </h2>

              <p>{tr('O magistrală SPI standard folosește 4 linii de semnal:', 'A standard SPI bus uses four signal lines:')}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Radio className="h-4 w-4 text-amber-600" />
                    <span>MOSI (Master Out Slave In)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Linia pe care microcontrolerul (master) trimite comenzi și date către un senzor sau un ecran.', 'The line used by the microcontroller (master) to send commands and data to a sensor or display.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Radio className="h-4 w-4 text-amber-600" />
                    <span>MISO (Master In Slave Out)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Linia pe care senzorul sau perifericul trimite date înapoi către microcontroler.', 'The line used by a sensor or peripheral to send data back to the microcontroller.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Zap className="h-4 w-4 text-blue-500" />
                    <span>SCLK / SCK (Serial Clock)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Semnalul de ceas generat de microcontroler, care sincronizează transferul de date.', 'The clock signal generated by the microcontroller to keep data transfers in sync.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Layers className="h-4 w-4 text-purple-600" />
                    <span>CS / SS (Chip / Slave Select)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Linia de selecție. Când este trasă la LOW (0 V), îi indică perifericului selectat: ', 'The chip-select line. When pulled LOW (0 V), it tells the selected peripheral: ')}<em>{tr('„Acum vorbesc cu tine!”', 'I’m talking to you now!')}</em></p>
                </div>
              </div>

              {/* Unde sunt pinii SPI */}
              <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                <h3 className="font-semibold text-amber-900 text-sm mb-2">{tr('📍 Unde găsești pinii SPI pe placa ta?', '📍 Where to find SPI pins on your board')}</h3>
                <ul className="text-xs sm:text-sm text-amber-800 space-y-1">
                  <li>• <strong>Arduino Uno:</strong> MOSI = Pin 11 | MISO = Pin 12 | SCK = Pin 13 | CS = Pin 10 (implicit)</li>
                  <li>• <strong>ESP32:</strong> MOSI = GPIO 23 | MISO = GPIO 19 | SCK = GPIO 18 | CS = GPIO 5</li>
                </ul>
              </div>
            </section>

            {/* SPI vs I2C Comparison */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">3</span>
                {tr('Comparație între protocoale: SPI vs I2C', 'Protocol Showdown: SPI vs I²C')}
              </h2>

              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 text-gray-900 font-semibold border-b border-gray-200">
                    <tr>
                      <th className="p-3">{tr('Criteriu', 'Criteria')}</th>
                      <th className="p-3">Protocol SPI</th>
                      <th className="p-3">Protocol I2C</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Viteză de Transfer', 'Data Rate')}</td>
                      <td className="p-3 font-semibold text-emerald-600">{tr('Foarte mare (10–80+ MHz)', 'Very high (10–80+ MHz)')}</td>
                      <td className="p-3 text-gray-600">{tr('Medie (100 kHz–3,4 MHz)', 'Moderate (100 kHz?3.4 MHz)')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Număr de Fire Necesare', 'Wires Required')}</td>
                      <td className="p-3 text-gray-600">{tr('4 fire + câte 1 fir extra per cip (CS)', '4 wires + 1 extra chip-select (CS) wire per device')}</td>
                      <td className="p-3 font-semibold text-emerald-600">{tr('Doar 2 fire (SDA, SCL)', 'Just 2 wires (SDA, SCL)')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Mod de comunicare', 'Communication mode')}</td>
                      <td className="p-3 text-gray-600">{tr('Full-duplex (trimite și primește simultan)', 'Full-duplex (sends and receives simultaneously)')}</td>
                      <td className="p-3 text-gray-600">{tr('Half-duplex (un singur sens odată)', 'Half-duplex (one direction at a time)')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">{tr('Aplicații Tipice', 'Typical Uses')}</td>
                      <td className="p-3 text-gray-600">{tr('Ecrane TFT/LCD color, carduri SD, RFID', 'Color TFT/LCD displays, SD cards, RFID')}</td>
                      <td className="p-3 text-gray-600">{tr('Senzori de mediu, ecrane OLED mici, RTC', 'Environmental sensors, small OLED displays, RTCs')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Unde se folosește SPI */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">4</span>
                {tr('Când ar trebui să folosești SPI?', 'When should you use SPI?')}
              </h2>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Gauge className="h-4 w-4 text-amber-600 shrink-0" />
                  {tr('Ecrane grafice TFT color (ST7789, ILI9341)', 'Color TFT displays (ST7789, ILI9341)')}
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <HardDrive className="h-4 w-4 text-blue-600 shrink-0" />
                  {tr('Cititoare de carduri MicroSD', 'MicroSD card readers')}
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Cpu className="h-4 w-4 text-purple-600 shrink-0" />
                  {tr('Cititoare RFID (RC522) sau module radio NRF24L01', 'RFID readers (RC522) or NRF24L01 radio modules')}
                </li>
              </ul>
            </section>

            {/* Cod de Baza */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">5</span>
                {tr('Cod de Bază: Inițializarea Magistralei SPI', 'Basic Example: Initializing the SPI Bus')}
              </h2>
              
              <p>
                {tr('Iată structura minimală C++ pentru a inițializa biblioteca hardware', 'Here is a minimal C++ example that initializes the hardware library')} <code>SPI.h</code> {tr('și pentru a trimite/primi un octet de date:', 'and sends and receives a byte of data:')}
              </p>

              {/* Bloc Cod Responsiv */}
              <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 shadow-md">
                <div className="flex items-center justify-between bg-gray-800/90 px-4 py-2.5 text-xs text-gray-300 border-b border-gray-700">
                  <div className="flex items-center gap-2 font-mono">
                    <Code2 className="h-4 w-4 text-amber-400" />
                    <span>spi_basic.ino</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 rounded-md bg-gray-700 px-2.5 py-1 text-xs text-white transition hover:bg-gray-600 active:scale-95"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? tr('Copiat!', 'Copied!') : tr('Copiază', 'Copy')}
                  </button>
                </div>
                
                <pre className="p-4 font-mono text-xs sm:text-sm leading-relaxed text-amber-300 overflow-x-auto whitespace-pre">
                  <code>{codeExample}</code>
                </pre>
              </div>
            </section>

          </article>
        </div>
      </main>
    </>
  );
}
