"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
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
            Înapoi la biblioteca de lecții
          </Link>

          {/* Header Lecție */}
          <header className="mb-8 sm:mb-12 border-b border-gray-100 pb-6 sm:pb-8">
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              <Zap className="h-3.5 w-3.5" />
              Protocoale de Comunicare de Mare Viteză
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              Protocolul SPI: Viteza Maximă în Electronică
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600">
              Autostrada de mare viteză pentru date. Află cum funcționează comunicarea Full-Duplex pe 4 fire și când să o folosești în locul I2C.
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-base">
            
            {/* Definiție Oficială și Limbaj Simplu */}
            <section className="space-y-3 sm:space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">1</span>
                Ce este SPI? (Definiția pe înțelesul tuturor)
              </h2>
              
              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-gray-500 font-mono uppercase tracking-wider">Definiție tehnică:</p>
                <p className="font-medium text-gray-900 italic">
                  „SPI (Serial Peripheral Interface) este un protocol de comunicare serială, sincronă, de tip Full-Duplex, dezvoltat de Motorola la mijlocul anilor '80. Este folosit pentru transmisii de date la distanțe scurte între un microcontroler și unul sau mai multe periferice.”
                </p>
              </div>

              <p className="pt-2">
                <strong>Traducerea simplă:</strong> Dacă I2C este ca un drum cu două benzi unde mașinile trebuie să își aștepte rândul să treacă (comunicare mai lentă, dar cu doar 2 fire), <strong>SPI este o autostradă cu 4 benzi dedicate</strong>. Pe SPI, microcontrolerul poate <strong>trimite și primi date simultan</strong> (*Full-Duplex*) la viteze uriașe. Este protocolul preferat atunci când ai de transferat volume mari de date: imagini pe ecrane color TFT sau citiri de fișiere de pe un card SD.
              </p>
            </section>

            {/* Cele 4 Fire SPI */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">2</span>
                Anatomia celor 4 Fire SPI
              </h2>

              <p>O magistrală SPI standard folosește 4 linii de semnal:</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Radio className="h-4 w-4 text-amber-600" />
                    <span>MOSI (Master Out Slave In)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Linia pe care microcontrolerul (Master) trimite comenzi și date către senzor sau ecran.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Radio className="h-4 w-4 text-amber-600" />
                    <span>MISO (Master In Slave Out)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Linia pe care senzorul/perifericul trimite datele înapoi către microcontroler.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Zap className="h-4 w-4 text-blue-500" />
                    <span>SCLK / SCK (Serial Clock)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Impulsul de ceas generat de microcontroler care menține sincronizarea perfectă a datelor.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Layers className="h-4 w-4 text-purple-600" />
                    <span>CS / SS (Chip / Slave Select)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Firul de selecție. Când este tras la LOW (0V), îi spune acelui senzor specific: <em>„Acum vorbesc cu tine!”</em></p>
                </div>
              </div>

              {/* Unde sunt pinii SPI */}
              <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                <h3 className="font-semibold text-amber-900 text-sm mb-2">📍 Unde găsești pinii SPI pe plăcile tale?</h3>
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
                Bătălia Protocoalelor: SPI vs I2C
              </h2>

              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 text-gray-900 font-semibold border-b border-gray-200">
                    <tr>
                      <th className="p-3">Criteriu</th>
                      <th className="p-3">Protocol SPI</th>
                      <th className="p-3">Protocol I2C</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Viteză de Transfer</td>
                      <td className="p-3 font-semibold text-emerald-600">Extrem de mare (10 - 80+ MHz)</td>
                      <td className="p-3 text-gray-600">Medie (100 kHz - 3.4 MHz)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Număr de Fire Necesare</td>
                      <td className="p-3 text-gray-600">4 fire + câte 1 fir extra per cip (CS)</td>
                      <td className="p-3 font-semibold text-emerald-600">Doar 2 fire (SDA, SCL)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Mod Comunicare</td>
                      <td className="p-3 text-gray-600">Full-Duplex (Trimite & Primeste simultan)</td>
                      <td className="p-3 text-gray-600">Half-Duplex (Un singur sens la un moment dat)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-gray-900">Aplicații Tipice</td>
                      <td className="p-3 text-gray-600">Ecrane TFT/LCD color, Carduri SD, RFID</td>
                      <td className="p-3 text-gray-600">Senzori de mediu, ecrane OLED mici, RTC</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Unde se folosește SPI */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">4</span>
                Când ar trebui să folosești SPI?
              </h2>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Gauge className="h-4 w-4 text-amber-600 shrink-0" />
                  Ecrane Grafice TFT Color (ST7789, ILI9341)
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <HardDrive className="h-4 w-4 text-blue-600 shrink-0" />
                  Cititoare de Carduri MicroSD
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Cpu className="h-4 w-4 text-purple-600 shrink-0" />
                  Senzori RFID (RC522) sau NRF24L01 (Radio)
                </li>
              </ul>
            </section>

            {/* Cod de Baza */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">5</span>
                Cod de Bază: Inițializarea Magistralei SPI
              </h2>
              
              <p>
                Iată structura minimală C++ pentru a inițializa biblioteca hardware <code>SPI.h</code> și pentru a trimite/primi un octet de date:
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
                    {copied ? "Copiat!" : "Copiază"}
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