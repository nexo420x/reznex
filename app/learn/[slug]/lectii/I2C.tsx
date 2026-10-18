"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import {
  ArrowLeft,
  Network,
  Cpu,
  Zap,
  CheckCircle2,
  Sliders,
  Activity,
  Code2,
  Copy,
  Check,
  ShieldAlert,
} from 'lucide-react';

export default function I2CLessonPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  const [copied, setCopied] = useState(false);
  const [selectedAddr, setSelectedAddr] = useState<'0x3C' | '0x68' | '0x27' | '0x76'>('0x3C');

  // Calculator Rezistențe de Pull-Up I2C (Standard NXP UM10204)
  // Rmin = (Vdd - Vol) / Iol = (Vdd - 0.4V) / 3mA
  // Rmax = tr / (0.8473 * Cb)
  const [vdd, setVdd] = useState<number>(3.3); // 3.3V sau 5.0V
  const [busSpeed, setBusSpeed] = useState<'standard' | 'fast'>('fast'); // 100kHz vs 400kHz
  const [busCapacitancePf, setBusCapacitancePf] = useState<number>(120); // 120 pF

  const trMaxNs = busSpeed === 'standard' ? 1000 : 300; // ns
  const rMinKohm = ((vdd - 0.4) / 3.0); // kOhmi
  const rMaxKohm = (trMaxNs / (0.8473 * busCapacitancePf)); // kOhmi
  const rRecommendedKohm = Math.min(
    Math.max(rMinKohm * 1.5, 2.2),
    Math.max(rMinKohm + 0.5, (rMinKohm + rMaxKohm) / 2)
  ).toFixed(1);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExample = `#include <Wire.h>

void setup() {
  Wire.begin(); // Initializare magistrala I2C in mod Master
  Serial.begin(115200);
  while (!Serial);
  Serial.println("\\n--- Reznex I2C Bus Diagnostic Scanner ---");
}

void loop() {
  byte error, address;
  int deviceCount = 0;

  Serial.println("Scanare adrese periferice (0x01 ... 0x7E)...");

  for (address = 1; address < 127; address++) {
    // Trimitem semnal START si pachet de adresare ACK
    Wire.beginTransmission(address);
    error = Wire.endTransmission();

    if (error == 0) {
      Serial.print("✅ Gasit periferic raspunzand la adresa: 0x");
      if (address < 16) Serial.print("0");
      Serial.print(address, HEX);
      Serial.println();
      deviceCount++;
    } else if (error == 4) {
      Serial.print("⚠️ Eroare necunoscuta la adresa: 0x");
      Serial.println(address, HEX);
    }
  }

  if (deviceCount == 0) {
    Serial.println("❌ Niciun periferic gasit. Verifica rezistentele de pull-up!");
  } else {
    Serial.print("Scanare terminata. Total periferice active: ");
    Serial.println(deviceCount);
  }

  delay(5000); // Re-scaneaza la fiecare 5 secunde
}`;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 w-full text-zinc-900 dark:text-zinc-100">
      
      {/* Buton Înapoi Stil Apple */}
      <div className="mb-8">
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-black transition-all group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>{tr('Înapoi la toate lecțiile', 'Back to all lessons')}</span>
        </Link>
      </div>

      {/* Header-ul ghidului */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#facc15]/20 border border-[#facc15]/50 text-[11px] font-black text-amber-950 dark:text-amber-300 uppercase tracking-wider mb-4">
          <Network size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Protocoale de Comunicație Seriale', 'Serial Bus Protocols')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Protocolul I2C: Magistrala cu 2 Fire & Rezistențe Pull-Up', 'The I2C Protocol: Two-Wire Bus & Pull-Up Engineering')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum conectezi până la 127 de senzori independenți folosind doar 2 pini (SDA & SCL), topologia Open-Drain și calculul precis al rezistențelor de pull-up conform standardului NXP UM10204.',
            'Connecting up to 127 independent sensors using only 2 pins (SDA & SCL), open-drain topology, and NXP UM10204 pull-up resistor calculations.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: PRINCIPIUL OPEN-DRAIN ȘI DE CE PULL-UP ESTE OBLIGATORIU */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Topologia Open-Drain: De ce nu apar scurtcircuite?', '1. Open-Drain Topology: Why Short-Circuits Never Occur')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Într-un sistem clasic push-pull (cum este SPI), dacă două cipuri încearcă să transmită simultan (unul trimițând 5V iar celălalt 0V), pinii lor s-ar scurtcircuita și s-ar arde. Soluția ingenioasă din protocolul I2C este ',
            'In standard push-pull interfaces (like SPI), if two devices drive the line simultaneously (one pulling HIGH to 5V, the other LOW to 0V), a dead short destroys both pins. I2C solves this with '
          )}
          <strong>{tr('arhitectura Open-Drain (Colector Deschis)', 'Open-Drain (Open-Collector) topology')}</strong>:
          {tr(
            ' cipurile pot doar să tragă linia la MASĂ (0V - starea activă LOW). Când nimeni nu vorbește, o pereche de rezistențe de pull-up externe readuc linia la tensiunea de alimentare (HIGH).',
            ' chips can only pull lines down to GND (active LOW). When all devices release the line, external pull-up resistors passively restore it to Vcc (HIGH).'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block dark:text-amber-300 ">SDA (Serial Data)</span>
            <div className="text-sm font-black text-zinc-950 dark:text-white">{tr('Linia Bidirecțională de Date', 'Bidirectional Data Line')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Transmite adresele dispozitivelor, octeții de comandă și răspunsurile senzorilor. Se schimbă DOAR când SCL este LOW.', 'Carries 7-bit device addresses, register pointers, and payloads. Transitions occur ONLY while SCL is LOW.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">SCL (Serial Clock)</span>
            <div className="text-sm font-black text-zinc-950 dark:text-white">{tr('Linia de Ceas Generată de Master', 'Master Clock Line')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Sincronizează fiecare bit transferat. Datele de pe SDA sunt considerate valide și eșantionate exact pe palierul HIGH al SCL.', 'Clock pulses generated by Master. SDA bits are officially sampled and latched on SCL rising/high edges.')}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: CALCULATORUL INGINERESC PENTRU PULL-UP */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Inginerec: Rezistențe Pull-Up I2C (NXP UM10204)', 'Engineering Calculator: I2C Pull-Up Resistors (NXP UM10204)')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Dacă rezistența este prea mică, cipurile nu pot trage linia la 0V (depășire curent de sink). Dacă este prea mare, capacitatea parazită a cablului rotunjește frontul crescător, corupând datele.',
            'Undersized pull-ups overwhelm the 3mA sink driver; oversized pull-ups cause RC rise-time slew that corrupts data packets.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Tensiune Alimentare Bus (V_dd):', 'Bus Voltage Rail (V_dd):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{vdd.toFixed(1)} V</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setVdd(3.3)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${vdd === 3.3 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  3.3V (ESP32 / STM32)
                </button>
                <button
                  type="button"
                  onClick={() => setVdd(5.0)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${vdd === 5.0 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  5.0V (Arduino / AVR)
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Viteză Comunicație Bus:', 'Bus Operating Speed:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{busSpeed === 'standard' ? '100 kHz (Standard)' : '400 kHz (Fast-Mode)'}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBusSpeed('standard')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${busSpeed === 'standard' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  100 kHz (Standard)
                </button>
                <button
                  type="button"
                  onClick={() => setBusSpeed('fast')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${busSpeed === 'fast' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  400 kHz (Fast-Mode)
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Capacitate Parazită Est. a Cablului (Cb):', 'Bus Capacitance (Cb):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{busCapacitancePf} pF</span>
              </div>
              <input
                type="range"
                min="30"
                max="400"
                step="10"
                value={busCapacitancePf}
                onChange={(e) => setBusCapacitancePf(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400 block mt-1">
                {tr('Trasee PCB scurte = 30-80 pF • Cablu lung de 1 metru = 150-300 pF', 'Short PCB traces = 30-80 pF • 1 meter cable = 150-300 pF')}
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 font-mono dark:border-white/10">
              <div>
                <span className="text-[10px] font-sans font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  R_min (Limita Vol)
                </span>
                <div className="text-lg font-black text-zinc-950 dark:text-white">
                  {rMinKohm.toFixed(2)} kΩ
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-sans font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  R_max (Timp Front Tr)
                </span>
                <div className="text-lg font-black text-amber-700 dark:text-amber-300 ">
                  {rMaxKohm.toFixed(2)} kΩ
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block mb-1 dark:text-amber-300 ">
                {tr('Valoare Optimă Recomandată de Pull-Up', 'Optimal Recommended Pull-Up Value')}
              </span>
              <div className="text-3xl font-black text-amber-950 dark:text-amber-300 font-mono">
                {rRecommendedKohm} kΩ
              </div>
              <span className="text-[11px] text-amber-900 font-medium block mt-1 dark:text-amber-300 ">
                {tr(
                  'Plasează două rezistențe cu această valoare: una între SDA și Vdd, cealaltă între SCL și Vdd.',
                  'Place two identical resistors: one from SDA to Vdd, the other from SCL to Vdd.'
                )}
              </span>
            </div>

            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Timpul maxim permis de creștere al semnalului: ',
                'Maximum allowable signal rise time: '
              )}
              <strong>{trMaxNs} ns</strong> (standard NXP UM10204).
            </div>
          </div>

        </div>
      </section>

      {/* SECȚIUNEA 3: ADRESE UZUALE ALE PERIFERICELOR I2C */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Ghid Rapid: Adrese Hexazecimale Ale Modulelor Populare', '2. Cheat Sheet: Common Hex Addresses for I2C Devices')}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setSelectedAddr('0x3C')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              selectedAddr === '0x3C' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-800 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-white/10 '
            }`}
          >
            <div className="font-mono font-black text-base">0x3C / 0x3D</div>
            <div className="text-xs font-bold mt-1">Ecran OLED SSD1306</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedAddr('0x68')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              selectedAddr === '0x68' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-800 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-white/10 '
            }`}
          >
            <div className="font-mono font-black text-base">0x68</div>
            <div className="text-xs font-bold mt-1">RTC DS3231 / MPU6050</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedAddr('0x27')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              selectedAddr === '0x27' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-800 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-white/10 '
            }`}
          >
            <div className="font-mono font-black text-base">0x27 / 0x3F</div>
            <div className="text-xs font-bold mt-1">Adaptor LCD 1602/2004</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedAddr('0x76')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              selectedAddr === '0x76' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-800 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-white/10 '
            }`}
          >
            <div className="font-mono font-black text-base">0x76 / 0x77</div>
            <div className="text-xs font-bold mt-1">Senzor BMP280 / BME280</div>
          </button>
        </div>
      </section>

      {/* SECȚIUNEA 4: SCANNER I2C COPIABIL */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('3. Utilitar Diagnostic: Scanner I2C Universal', '3. Diagnostic Tool: Universal I2C Bus Scanner')}
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-white shadow-xs dark:border-white/10">
          <div className="flex items-center justify-between bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2 font-mono text-zinc-300">
              <Code2 size={15} className="text-amber-400" />
              <span>i2c_bus_scanner.ino</span>
            </div>
            <button
              onClick={copyCode}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-800 text-xs font-bold text-zinc-200 hover:bg-zinc-700 transition active:scale-95 cursor-pointer"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? tr('Copiat!', 'Copied!') : tr('Copiază', 'Copy')}</span>
            </button>
          </div>

          <pre className="p-4 sm:p-6 font-mono text-xs sm:text-sm text-zinc-300 overflow-x-auto leading-relaxed">
            <code>{codeExample}</code>
          </pre>
        </div>
      </section>

    </main>
  );
}
