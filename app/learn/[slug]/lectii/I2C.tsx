"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [copied, setCopied] = useState(false);

  const codeExample = `#include <Wire.h>

void setup() {
  Wire.begin();
  Serial.begin(115200);
  while (!Serial); // ${tr("Așteptăm deschiderea Serial Monitor", "Wait for the Serial Monitor")}
  Serial.println("\\n--- I2C Scanner Reznex ---");
}

void loop() {
  byte error, address;
  int nDevices = 0;

  Serial.println("${tr("Se scanează magistrala I2C...", "Scanning the I2C bus...")}");

  for (address = 1; address < 127; address++) {
    // Trimitem un pachet gol de test la adresă
    Wire.beginTransmission(address);
    error = Wire.endTransmission();

    if (error == 0) {
      Serial.print("✅ ${tr("Dispozitiv I2C găsit la adresa", "I2C device found at address")} 0x");
      if (address < 16) Serial.print("0");
      Serial.print(address, HEX);
      Serial.println(" !");
      nDevices++;
    }
  }

  if (nDevices == 0) {
    Serial.println("❌ ${tr("Nu s-a găsit niciun dispozitiv I2C.", "No I2C devices found.")}");
  } else {
    Serial.println("${tr("Gata! Scanare completă.", "Done! Scan complete.")}\\n");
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
              {tr('Înapoi la biblioteca de lecții', 'Back to the lesson library')}
          </Link>

          {/* Header Lecție */}
          <header className="mb-8 sm:mb-12 border-b border-gray-100 pb-6 sm:pb-8">
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
              <Network className="h-3.5 w-3.5" />
              {tr('Protocoale de Comunicare Serială', 'Serial Communication Protocols')}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              {tr('Protocolul I2C: Comunicare pe 2 Fire', 'I²C: Communication Over Two Wires')}
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600">
              {tr('Cum poți conecta zeci de senzori, ecrane OLED și memorii pe doar două fire fizice, fără să rămâi fără pini pe plăcuță.', 'Connect dozens of sensors, OLED displays and memory devices using just two signal wires—without running out of pins on your board.')}
            </p>
          </header>

          {/* Conținut Ghid */}
          <article className="space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-base">
            
            {/* Definiție Oficială și Limbaj Simplu */}
            <section className="space-y-3 sm:space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">1</span>
                {tr('Ce este I2C? (Definiția pe înțelesul tuturor)', 'What is I²C? (A plain-English definition)')}
              </h2>
              
              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-gray-500 font-mono uppercase tracking-wider">{tr('Definiție tehnică:', 'Technical definition:')}</p>
                <p className="font-medium text-gray-900 italic">
                  {tr('„I2C (Inter-Integrated Circuit, pronunțat I-pătrat-C sau I-two-C) este un bus de comunicare serială, sincronă, multi-master/multi-slave, inventat în 1982 de Philips Semiconductor (acum NXP).”', '“I²C (Inter-Integrated Circuit, pronounced ‘I-squared-C’ or ‘I-two-C’) is a synchronous, multi-master, multi-slave serial bus introduced by Philips Semiconductor (now NXP) in 1982.”')}
                </p>
              </div>

              <p className="pt-2">
                <><strong>{tr('Pe scurt:', 'In plain English:')}</strong> {tr('În loc să folosești 4–8 fire pentru fiecare senzor sau ecran ?i să rămâi fără pini pe Arduino ori ESP32, ', 'Instead of running 4?8 wires to every sensor or display and running out of pins on your Arduino or ESP32, ')}<strong>{tr('I2C creează o magistrală comună', 'I²C creates a shared bus')}</strong>{tr('. Conectezi toate componentele la aceleași două fire, iar fiecare are o ', '. All devices share the same two wires, and each one has a ')}<strong>{tr('adresă unică', 'unique address')}</strong>{tr(', ca numărul unei case. Microcontrolerul apelează adresa unui dispozitiv, iar doar acesta răspunde.', ', like a house number. The microcontroller calls a device by its address, and only that device responds.')}</>
              </p>
            </section>

            {/* Cele 2 fire magice: SDA și SCL */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">2</span>
                {tr('Cele două fire: SDA și SCL', 'The two wires: SDA and SCL')}
              </h2>

              <p>{tr('O conexiune I2C folosește doar două linii de semnal, pe lângă alimentare (5 V/3.3 V) și GND:', 'An I²C connection uses just two signal lines, alongside power (5 V/3.3 V) and ground:')}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Radio className="h-4 w-4 text-purple-600" />
                    <span>SDA (Serial Data)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Linia de date. Pachetele de informații circulă în ambele sensuri, între microcontroler și dispozitiv.', 'The data line. Information travels both ways between the microcontroller and the device.')}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2.5 font-semibold text-gray-900 mb-1">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span>SCL (Serial Clock)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{tr('Linia de ceas. Microcontrolerul trimite impulsuri regulate pentru a sincroniza transferul de date.', 'The clock line. The microcontroller sends regular pulses to keep data transfers in sync.')}</p>
                </div>
              </div>

              {/* Unde sunt pinii pe plăcuțe? */}
              <div className="mt-4 rounded-xl border border-purple-100 bg-purple-50/50 p-4">
                <h3 className="font-semibold text-purple-900 text-sm mb-2">{tr('📍 Unde găsești pinii I2C pe plăcile tale?', '📍 Where to find I²C pins on your board')}</h3>
                <ul className="text-xs sm:text-sm text-purple-800 space-y-1">
                  <li>• <strong>Arduino Uno:</strong> SDA = Pin A4 | SCL = Pin A5 {tr('(sau pinii dedicați de sus)', '(or the dedicated header pins)')}</li>
                  <li>• <strong>ESP32:</strong> SDA = GPIO 21 | SCL = GPIO 22 (implicit)</li>
                  <li>• <strong>Raspberry Pi Pico:</strong> SDA = GPIO 4 | SCL = GPIO 5</li>
                </ul>
              </div>
            </section>

            {/* Cum funcționează adresele I2C */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">3</span>
                {tr('Adresele I2C: cum găsești dispozitivul?', 'I²C addresses: how to identify a device')}
              </h2>

              <p>
                {tr('Fiecare cip I2C are din fabrică o adresă pe 7 biți, scrisă în format hexazecimal (de exemplu, ', 'Every I²C chip has a factory-set 7-bit address written in hexadecimal (for example, ')}<code>0x27</code>{tr(', ', ', ')}<code>0x68</code>{tr(' sau ', ' or ')}<code>0x3C</code>{tr(').', ').')}
              </p>

              <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-6 space-y-3">
                <h3 className="font-semibold text-gray-900 text-sm">{tr('Adrese I2C frecvente în proiectele DIY:', 'Common I²C addresses in DIY projects:')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200">
                    <span className="font-mono font-bold text-purple-600">0x3C</span> {tr("sau", "or")} <span className="font-mono font-bold text-purple-600">0x3D</span>
                    <p className="text-gray-500 mt-0.5">SSD1306 OLED displays</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200">
                    <span className="font-mono font-bold text-purple-600">0x27</span> {tr("sau", "or")} <span className="font-mono font-bold text-purple-600">0x3F</span>
                    <p className="text-gray-500 mt-0.5">{tr("Ecrane LCD 16x2 cu adaptor", "16×2 LCD displays with adapter")}</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200">
                    <span className="font-mono font-bold text-purple-600">0x68</span>
                    <p className="text-gray-500 mt-0.5">MPU6050 gyroscope / DS3231 clock</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Atenționări & Rezistoare Pull-up */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">4</span>
                {tr('Atenționare Tehnică: Rezistoarele Pull-Up', 'Technical Note: Pull-Up Resistors')}
              </h2>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-amber-900 space-y-2">
                    <p><strong>⚠️ {tr('Liniile I2C sunt de tip open-drain:', 'I²C lines are open-drain:')}</strong> {tr('Dispozitivele pot doar să tragă linia la GND (0 V); nu o pot ridica singure la tensiunea de alimentare.', 'Devices can pull a line down to ground (0 V), but cannot drive it high on their own.')}</p>
                    <p><strong>💡 {tr('Soluția:', 'The fix:')}</strong> {tr('Liniile SDA și SCL au nevoie de două rezistoare de', 'SDA and SCL need two')} <strong>4.7 kΩ</strong> {tr('rezistoare pull-up conectate la VCC. Majoritatea modulelor (de exemplu, senzorul BME280 sau un ecran OLED) le au deja integrate, așa că nu trebuie să le adaugi separat decât dacă folosești cipuri fără modul.', 'pull-up resistors connected to VCC. Most breakout boards (such as a BME280 sensor or OLED display) already include them, so you usually do not need to add your own unless you are using bare chips.')}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Cod Utilitate - I2C Scanner */}
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gray-900 text-xs sm:text-sm font-bold text-white shrink-0">5</span>
                {tr('Proiect practic: „I2C Scanner”', 'Hands-on project: “I2C scanner”')}
              </h2>
              
              <p>
                {tr('Ai cumpărat un senzor și nu știi ce adresă are? Încarcă acest cod utilitar pe placa ta (Arduino/ESP32). El va verifica toate cele 128 de adrese posibile și îți va afișa în Serial Monitor adresa exactă a senzorului conectat!', 'Not sure which address your sensor uses? Upload this utility to your Arduino or ESP32. It scans all 128 possible addresses and prints the connected device’s address in the Serial Monitor.')}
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
                    {copied ? tr('Copiat!', 'Copied!') : tr('Copiază', 'Copy')}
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
              {tr('← ESP32: Ghid Complet', '← ESP32: Complete Guide')}
            </Link>

            <Link
              href="/learn/spi"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition text-center"
            >
              {tr('Lecția următoare: Protocolul SPI →', 'Next lesson: The SPI Protocol →')}
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
