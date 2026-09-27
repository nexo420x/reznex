"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [copied, setCopied] = useState(false);

  const codeExample = locale === "en" ? `#include <WiFi.h>

// Your Wi-Fi network credentials
const char* ssid = "YourNetworkName";
const char* password = "YourWiFiPassword";

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("\\nConnecting to Wi-Fi...");

  // Start the connection
  WiFi.begin(ssid, password);

  // Wait for the connection
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("");
  Serial.println("🎉 Wi-Fi connected successfully!");
  Serial.print("ESP32 IP address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Nothing to do in this simple test
}` : `#include <WiFi.h>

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
            {tr('Înapoi la biblioteca de lecții', 'Back to the lesson library')}
          </Link>

          {/* Header Lecție - Optimizat Mobile */}
          <header className="mb-8 sm:mb-12 border-b border-gray-100 pb-6 sm:pb-8">
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
              <Wifi className="h-3.5 w-3.5" />
              Internet of Things (IoT) & Wireless
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              {tr('Microcontrolerul ESP32: Ghid Complet', 'ESP32 Microcontroller: A Complete Guide')}
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600">
              {tr('Cipul care a revoluționat proiectele DIY. Învață cum să conectezi proiectele tăi la internet, să folosești Bluetooth și să optimizezi consumul de energie.', 'The chip that changed DIY projects. Learn to connect your builds to the internet, use Bluetooth, and optimize power consumption.')}
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-base">

            {/* Definiție Oficială & Accesibilă */}
            <section className="space-y-3 sm:space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">1</span>
                {tr('Definiția Oficială (pe înțelesul tuturor)', 'The official definition, made simple')}
              </h2>

              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-gray-500 font-mono uppercase tracking-wider">{tr('Definiție tehnică:', 'Technical definition:')}</p>
                <p className="font-medium text-gray-900 italic">
                  {tr('„ESP32 este o serie de sisteme pe cip (SoC - System on a Chip) de joasă putere și cost redus, dezvoltat de Espressif Systems, ce integrează un procesor dual-core Xtensa 32-bit, Wi-Fi 802.11 b/g/n și Bluetooth dual-mode (Classic și BLE).”', '“ESP32 is a family of low-power, low-cost systems-on-chip (SoCs) developed by Espressif Systems. It combines a 32-bit dual-core Xtensa processor with 802.11 b/g/n Wi-Fi and dual-mode Bluetooth (Classic and BLE).”')}
                </p>
              </div>

              <p className="pt-2">
                <strong>{tr('Traducerea simplă:', 'In plain English:')}</strong> {tr('ESP32 este un „creier” electronic extrem de rapid, de mărimea unei monede, care are deja încorporate antene de Wi-Fi și Bluetooth. Dacă un Arduino Uno este ca un telefon vechi cu taste (de încredere, dar simplu), ESP32 este ca un smartphone modern, poate trimite e-mailuri, poate găzdui un site web și poate vorbi direct cu telefonul tău.', 'The ESP32 is a fast, coin-sized electronic “brain” with Wi-Fi and Bluetooth built in. If an Arduino Uno is like a dependable old feature phone, the ESP32 is more like a modern smartphone: it can send email, host a website, and communicate directly with your phone.')}
              </p>
            </section>

            {/* Specificații Tehnice Cheie */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">2</span>
                {tr('De ce este atât de popular? (Specificații Cheie)', 'Why is it so popular? (Key specs)')}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Cpu className="h-4 w-4 text-red-500" />
                    <span>{tr('Procesor Dual-Core 240 MHz', '240 MHz dual-core processor')}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Poți rula un nucleu pentru a gestiona conexiunea Wi-Fi, în timp ce al doilea nucleu citește senzorii fără întrerupere.', 'One core can manage Wi-Fi while the other reads sensors without interruption.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Wifi className="h-4 w-4 text-blue-500" />
                    <span>Wi-Fi & Bluetooth (BLE)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Se conectează la routerul din casă sau direct la telefon prin Bluetooth Low Energy (consum redus).', 'Connect to your home router over Wi-Fi or directly to a phone using Bluetooth Low Energy (BLE).')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Moon className="h-4 w-4 text-indigo-500" />
                    <span>Mod Deep Sleep</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Consumă mai puțin de 10uA în somn adânc. Perfect pentru proiecte cu baterii sau panouri solare.', 'Deep-sleep current can be under 10 μA, making it useful for battery- or solar-powered projects.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <span>Senzori Tactili (Touch Pins)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Pinii pot detecta atingerea degetului direct pe un fir metalic, fără să ai nevoie de butoane fizice.', 'Touch-capable pins can detect a finger on a metal surface, so you can build touch controls without physical buttons.')}</p>
                </div>
              </div>
            </section>

            {/* Pinii GPIO și Capcane pe Mobil */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">3</span>
                {tr('Ghidul Pinilor (GPIO) & Atenționări Critice', 'GPIO pin guide and critical warnings')}
              </h2>

              <p>{tr('ESP32 are mulți pini, dar ', 'The ESP32 has many pins, but ')}<strong>{tr('nu toți pot fi folosiți în același mod', 'they cannot all be used the same way')}</strong>{tr('. Iată regulile de aur:', '. Here are the key rules:')}</p>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-amber-900 space-y-2">
                    <p><strong>⚠️ {tr('Regula celor 3.3V:', 'The 3.3 V rule:')}</strong> {tr('Spre deosebire de Arduino Uno (care lucrează la 5 V), pinii ESP32 acceptă maximum 3.3 V. Dacă aplici 5 V pe un pin, poți distruge definitiv cipul.', 'Unlike the Arduino Uno, which uses 5 V logic, ESP32 pins tolerate a maximum of 3.3 V. Applying 5 V to a pin can permanently damage the chip.')}</p>
                    <p><strong>⚠️ {tr('Pini doar de intrare (input only):', 'Input-only pins:')}</strong> {tr('Pinii', 'Pins')} <code>GPIO 34, 35, 36 (VP), 39 (VN)</code> {tr('pot fi folosiți doar pentru citire, de exemplu cu senzori. Nu poți aprinde un LED cu ei.', 'can only read signals, for example from sensors. You cannot use them to turn on an LED.')}</p>
                    <p><strong>⚠️ {tr('Pini de strapping (evită-i dacă poți):', 'Strapping pins (avoid them if possible):')}</strong> {tr('Pinii', 'Pins')} <code>GPIO 0, 2, 5, 12, 15</code> {tr('controlează modul în care pornește cipul. O conexiune greșită poate împiedica placa să pornească sau să încarce codul.', 'These pins affect the chip boot mode. A poor connection can stop the board from booting or accepting new code.')}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Ce poți construi cu el */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">4</span>
                {tr('Ce poți construi cu un ESP32?', 'What can you build with an ESP32?')}
              </h2>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Server className="h-4 w-4 text-blue-600 shrink-0" />
                  {tr('Mini-server web local', 'Local mini web server')}
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Radio className="h-4 w-4 text-emerald-600 shrink-0" />
                  {tr('Stație meteo IoT conectată la cloud', 'Cloud-connected IoT weather station')}
                </li>
                <li className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs sm:text-sm font-medium text-gray-800">
                  <Zap className="h-4 w-4 text-amber-600 shrink-0" />
                  {tr('Priză inteligentă controlată de pe telefon', 'Smart plug controlled from your phone')}
                </li>
              </ul>
            </section>

            {/* Cod Practic - Conectare Wi-Fi */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">5</span>
                {tr('Primul cod: conectarea la rețeaua Wi-Fi', 'Your first sketch: connecting to Wi-Fi')}
              </h2>

              <p>{tr('Înarcă acest cod folosind Arduino IDE (selectează placa ', 'Upload this sketch with the Arduino IDE (select the ')}<em>ESP32 Dev Module</em>{tr(') și deschide ', ') and open the ')}<strong>Serial Monitor</strong>{tr(' setat la viteza ', ' set to ')}<strong>115200 baud</strong>.</p>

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
                    {copied ? tr('Copiat!', 'Copied!') : tr('Copiază', 'Copy')}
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
              {tr('? Microcontrolere & Prototipare', '? Microcontrollers & Prototyping')}
            </Link>

            <Link
              href="/learn/i2c"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition text-center"
            >
              {tr('Lecția următoare: Protocolul I2C →', 'Next lesson: The I²C Protocol →')}
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
