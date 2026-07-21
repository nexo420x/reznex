"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import {
  ArrowLeft,
  Wifi,
  Cpu,
  Zap,
  Check,
  Copy,
  Code2,
  AlertTriangle,
  Radio,
  Moon,
  Layers,
  Sparkles,
  Server,
} from "lucide-react";

export default function ESP32LessonPage() {
  const [copied, setCopied] = useState(false);

  const codeExample = `#include <WiFi.h>

// Datele rețelei tale Wi-Fi
const char* ssid = "NumeleReteleiTale";
const char* password = "ParolaTaWiFi";

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("\\nSe conectează la Wi-Fi...");
  
  // Inițializăm conexiunea
  WiFi.begin(ssid, password);

  // Așteptăm până se stabilește conexiunea
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("");
  Serial.println("🎉 Wi-Fi conectat cu succes!");
  Serial.print("Adresa IP asignată ESP32: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Nimic în loop pentru acest test simplu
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

          {/* Header Lecție - Optimizat Mobile */}
          <header className="mb-8 sm:mb-12 border-b border-gray-100 pb-6 sm:pb-8">
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
              <Wifi className="h-3.5 w-3.5" />
              Internet of Things (IoT) & Wireless
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              Microcontrolerul ESP32: Ghid Complet
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600">
              Cipul care a revoluționat proiectele DIY. Învață cum să conectezi proiectele tăi la internet, să folosești Bluetooth și să optimizezi consumul de energie.
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-base">
            
            {/* Definiție Oficială & Accesibilă */}
            <section className="space-y-3 sm:space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">1</span>
                Definiția Oficială (pe înțelesul tuturor)
              </h2>
              
              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-gray-500 font-mono uppercase tracking-wider">Definiție tehnică:</p>
                <p className="font-medium text-gray-900 italic">
                  „ESP32 este o serie de sisteme pe cip (SoC - System on a Chip) de joasă putere și cost redus, dezvoltat de Espressif Systems, ce integrează un procesor dual-core Xtensa 32-bit, Wi-Fi 802.11 b/g/n și Bluetooth dual-mode (Classic și BLE).”
                </p>
              </div>

              <p className="pt-2">
                <strong>Traducerea simplă:</strong> ESP32 este un „creier” electronic extrem de rapid, de mărimea unei monede, care are deja încorporate antene de Wi-Fi și Bluetooth. Dacă un Arduino Uno este ca un telefon vechi cu taste (de încredere, dar simplu), ESP32 este ca un smartphone modern, poate trimite e-mailuri, poate găzdui un site web și poate vorbi direct cu telefonul tău.
              </p>
            </section>

            {/* Specificații Tehnice Cheie */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">2</span>
                De ce este atât de popular? (Specificații Cheie)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Cpu className="h-4 w-4 text-red-500" />
                    <span>Procesor Dual-Core 240 MHz</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Poți rula un nucleu pentru a gestiona conexiunea Wi-Fi, în timp ce al doilea nucleu citește senzorii fără întrerupere.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Wifi className="h-4 w-4 text-blue-500" />
                    <span>Wi-Fi & Bluetooth (BLE)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Se conectează la routerul din casă sau direct la telefon prin Bluetooth Low Energy (consum redus).</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Moon className="h-4 w-4 text-indigo-500" />
                    <span>Mod Deep Sleep</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Consumă mai puțin de 10uA în somn adânc. Perfect pentru proiecte cu baterii sau panouri solare.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <span>Senzori Tactili (Touch Pins)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Pinii pot detecta atingerea degetului direct pe un fir metalic, fără să ai nevoie de butoane fizice.</p>
                </div>
              </div>
            </section>

            {/* Pinii GPIO și Capcane pe Mobil */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">3</span>
                Ghidul Pinilor (GPIO) & Atenționări Critice
              </h2>
              
              <p>ESP32 are mulți pini, dar <strong>nu toți pot fi folosiți în același mod</strong>. Iată regulile de aur:</p>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-amber-900 space-y-2">
                    <p><strong>⚠️ Regula celor 3.3V:</strong> Spre deosebire de Arduino Uno (care lucrează pe 5V), pinii ESP32 suportă MAXIM 3.3V. Dacă pui 5V pe un pin, cipul se distruge permanent!</p>
                    <p><strong>⚠️ Pini doar de Intrare (Input Only):</strong> Pinii <code>GPIO 34, 35, 36 (VP), 39 (VN)</code> pot fi folosiți DOAR pentru citire (ex: senzori). Nu poți aprinde un LED cu ei!</p>
                    <p><strong>⚠️ Pini de Strapping (Evită-i dacă poți):</strong> Pinii <code>GPIO 0, 2, 5, 12, 15</code> controlează modul în care pornește cipul. Dacă legi componente la ei în mod greșit, plăcuța nu își va mai încărca codul.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Ce poți construi cu el */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">4</span>
                Ce poți construi cu un ESP32?
              </h2>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Server className="h-4 w-4 text-blue-600 shrink-0" />
                  Minit-Server Web local
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Radio className="h-4 w-4 text-emerald-600 shrink-0" />
                  Stație Meteo IoT conectată în Cloud
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Zap className="h-4 w-4 text-amber-600 shrink-0" />
                  Priză Inteligentă controlată din telefon
                </li>
              </ul>
            </section>

            {/* Cod Practic - Conectare Wi-Fi */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">5</span>
                Primul Cod: Conectarea la rețeaua Wi-Fi
              </h2>
              
              <p>Încarcă acest cod folosind mediu Arduino IDE (selectează placa <em>ESP32 Dev Module</em>) și deschide <strong>Serial Monitor</strong> setat la viteza <strong>115200 baud</strong>.</p>

              {/* Bloc Cod Responsiv */}
              <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 shadow-md">
                <div className="flex items-center justify-between bg-gray-800/90 px-4 py-2.5 text-xs text-gray-300 border-b border-gray-700">
                  <div className="flex items-center gap-2 font-mono">
                    <Code2 className="h-4 w-4 text-red-400" />
                    <span>wifi_connect.ino</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 rounded-md bg-gray-700 px-2.5 py-1 text-xs text-white transition hover:bg-gray-600 active:scale-95"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copiat!" : "Copiază"}
                  </button>
                </div>
                
                {/* Scroll orizontal lin pe mobil */}
                <pre className="p-4 font-mono text-xs sm:text-sm leading-relaxed text-emerald-300 overflow-x-auto whitespace-pre">
                  <code>{codeExample}</code>
                </pre>
              </div>
            </section>

          </article>

          {/* Footer Navigare Lecții - Stivuite pe Mobil */}
          <footer className="mt-12 sm:mt-16 border-t border-gray-100 pt-6 sm:pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0">
            <Link
              href="/learn/microcontroller"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition text-center"
            >
              ← Microcontrolere & Prototipare
            </Link>

            <Link
              href="/learn/i2c"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition text-center"
            >
              Lecția următoare: Protocolul I2C →
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}