"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import {
  ArrowLeft,
  Network,
  Cpu,
  Zap,
  Check,
  Copy,
  Code2,
  AlertTriangle,
  Radio,
  Layers,
  HelpCircle,
  Search,
} from "lucide-react";

export default function I2CLessonPage() {
  const [copied, setCopied] = useState(false);

  const codeExample = `#include <Wire.h>

void setup() {
  Wire.begin();
  Serial.begin(115200);
  while (!Serial); // Așteptăm deschiderea Serial Monitor
  Serial.println("\\n--- I2C Scanner Reznex ---");
}

void loop() {
  byte error, address;
  int nDevices = 0;

  Serial.println("Se scanează magistrala I2C...");

  for (address = 1; address < 127; address++) {
    // Trimitem un pachet gol de test la adresă
    Wire.beginTransmission(address);
    error = Wire.endTransmission();

    if (error == 0) {
      Serial.print("✅ Dispozitiv I2C găsit la adresa 0x");
      if (address < 16) Serial.print("0");
      Serial.print(address, HEX);
      Serial.println(" !");
      nDevices++;
    }
  }

  if (nDevices == 0) {
    Serial.println("❌ Nu s-a găsit niciun dispozitiv I2C.");
  } else {
    Serial.println("Gata! Scanare completă.\\n");
  }

  delay(5000); // Scanează din nou la fiecare 5 secunde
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
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
              <Network className="h-3.5 w-3.5" />
              Protocoale de Comunicare Serială
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              Protocolul I2C: Comunicare pe 2 Fire
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600">
              Cum poți conecta zeci de senzori, ecrane OLED și memorii pe doar două fire fizice, fără să rămâi fără pini pe plăcuță.
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-base">
            
            {/* Definiție Oficială și Limbaj Simplu */}
            <section className="space-y-3 sm:space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">1</span>
                Ce este I2C? (Definiția pe înțelesul tuturor)
              </h2>
              
              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-gray-500 font-mono uppercase tracking-wider">Definiție tehnică:</p>
                <p className="font-medium text-gray-900 italic">
                  „I2C (Inter-Integrated Circuit, pronunțat I-pătrat-C sau I-two-C) este un bus de comunicare serială, sincroană, multi-master/multi-slave, inventat în 1982 de Philips Semiconductor (acum NXP).”
                </p>
              </div>

              <p className="pt-2">
                <strong>Traducerea simplă:</strong> În loc să tragi câte 4-8 fire pentru fiecare senzor sau ecran în parte și să rămâi rapid fără pini pe Arduino sau ESP32, <strong>I2C creează o „magistrală” (o linie comună de autobuz)</strong>. Legi toate componentele la aceleași 2 fire, iar fiecare componentă are o <strong>adresă unică</strong> (ca un număr de casă pe o stradă). Microcontrolerul strigă adresa: <em>„Hei, senzorule 0x68, cât e temperatura?”</em>, iar doar acel senzor răspunde.
              </p>
            </section>

            {/* Cele 2 fire magice: SDA și SCL */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">2</span>
                Cele 2 Fire Magice: SDA și SCL
              </h2>

              <p>O conexiune I2C folosește doar două linii de semnal (pe lângă alimentare 5V/3.3V și GND):</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Radio className="h-4 w-4 text-purple-600" />
                    <span>SDA (Serial Data)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Linia de DATE. Pe aici călătoresc pachetele de informație în ambele sensuri (de la microcontroler la senzor și înapoi).</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span>SCL (Serial Clock)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">Linia de CEAS (Ritm). Microcontrolerul trimite impulsuri regulate pentru a sincroniza citirea datelor pe ambele părți.</p>
                </div>
              </div>

              {/* Unde sunt pinii pe plăcuțe? */}
              <div className="mt-4 rounded-xl border border-purple-100 bg-purple-50/50 p-4">
                <h3 className="font-semibold text-purple-900 text-sm mb-2">📍 Unde găsești pinii I2C pe plăcile tale?</h3>
                <ul className="text-xs sm:text-sm text-purple-800 space-y-1">
                  <li>• <strong>Arduino Uno:</strong> SDA = Pin A4 | SCL = Pin A5 (sau pinii dedicați de sus)</li>
                  <li>• <strong>ESP32:</strong> SDA = GPIO 21 | SCL = GPIO 22 (implicit)</li>
                  <li>• <strong>Raspberry Pi Pico:</strong> SDA = GPIO 4 | SCL = GPIO 5</li>
                </ul>
              </div>
            </section>

            {/* Cum funcționează adresele I2C */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">3</span>
                Adresele I2C: Cum știi cui vorbești?
              </h2>

              <p>
                Fiecare cip I2C vine din fabrică cu o <strong>adresă pe 7 biți</strong> scrisă în format hexazecimal (ex: <code>0x27</code>, <code>0x68</code>, <code>0x3C</code>).
              </p>

              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <h3 className="font-semibold text-gray-900 text-sm">Adrese I2C comune în proiecte DIY:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200">
                    <span className="font-mono font-bold text-purple-600">0x3C</span> sau <span className="font-mono font-bold text-purple-600">0x3D</span>
                    <p className="text-gray-500 mt-0.5">Ecrane OLED SSD1306</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200">
                    <span className="font-mono font-bold text-purple-600">0x27</span> sau <span className="font-mono font-bold text-purple-600">0x3F</span>
                    <p className="text-gray-500 mt-0.5">Ecrane LCD 16x2 cu adaptor</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200">
                    <span className="font-mono font-bold text-purple-600">0x68</span>
                    <p className="text-gray-500 mt-0.5">Giroscop MPU6050 / Ceas DS3231</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Atenționări & Rezistoare Pull-up */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">4</span>
                Atenționare Tehnică: Rezistoarele Pull-Up
              </h2>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-amber-900 space-y-2">
                    <p><strong>⚠️ Liniile I2C sunt de tip "Open-Drain":</strong> Asta înseamnă că dispozitivele pot doar să tragă linia la GND (0V), dar nu o pot ridica singure la 5V sau 3.3V.</p>
                    <p><strong>💡 Soluția:</strong> Liniile SDA și SCL au nevoie de două rezistoare de <strong>4.7 kΩ</strong> legate între ele și linia de alimentare (VCC). Majoritatea modulelor cumpărate (ex: senzor BME280 sau ecran OLED) au deja aceste rezistoare integrate pe plăcuța lor mică, deci nu trebuie să le pui tu separat decât dacă folosești cipuri brute.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Cod Utilitate - I2C Scanner */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">5</span>
                Proiect Practic: "I2C Scanner"
              </h2>
              
              <p>
                Ai cumpărat un senzor și nu știi ce adresă are? Încarcă acest cod utilitar pe placa ta (Arduino/ESP32). El va verifica toate cele 128 de adrese posibile și îți va afișa în Serial Monitor adresa exactă a senzorului conectat!
              </p>

              {/* Bloc Cod Responsiv */}
              <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 shadow-md">
                <div className="flex items-center justify-between bg-gray-800/90 px-4 py-2.5 text-xs text-gray-300 border-b border-gray-700">
                  <div className="flex items-center gap-2 font-mono">
                    <Search className="h-4 w-4 text-purple-400" />
                    <span>i2c_scanner.ino</span>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 rounded-md bg-gray-700 px-2.5 py-1 text-xs text-white transition hover:bg-gray-600 active:scale-95"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copiat!" : "Copiază"}
                  </button>
                </div>
                
                <pre className="p-4 font-mono text-xs sm:text-sm leading-relaxed text-purple-300 overflow-x-auto whitespace-pre">
                  <code>{codeExample}</code>
                </pre>
              </div>
            </section>

          </article>

          {/* Footer Navigare Lecții */}
          <footer className="mt-12 sm:mt-16 border-t border-gray-100 pt-6 sm:pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0">
            <Link
              href="/learn/esp32"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition text-center"
            >
              ← ESP32: Ghid Complet
            </Link>

            <Link
              href="/learn/spi"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition text-center"
            >
              Lecția următoare: Protocolul SPI →
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}