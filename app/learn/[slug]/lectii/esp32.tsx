"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import {
  ArrowLeft,
  Cpu,
  Wifi,
  Moon,
  ShieldAlert,
  CheckCircle2,
  Sliders,
  Activity,
  Copy,
  Check,
  Code2,
  Radio,
  Zap,
} from 'lucide-react';

export default function ESP32LessonPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  const [copied, setCopied] = useState(false);
  const [selectedPin, setSelectedPin] = useState<'gpio0' | 'gpio2' | 'gpio12' | 'gpio34' | 'gpio4'>('gpio0');

  // Calculator Autonomie Baterie & Deep Sleep
  const [batteryMah, setBatteryMah] = useState<number>(2000); // Baterie Li-Ion 18650 2000mAh
  const [wakeIntervalMin, setWakeIntervalMin] = useState<number>(15); // La fiecare 15 minute
  const [activeTimeSec, setActiveTimeSec] = useState<number>(2); // 2 secunde activ
  const [activeCurrentMa, setActiveCurrentMa] = useState<number>(120); // 120mA în transmitere Wi-Fi
  const sleepCurrentUa = 15; // 15µA în deep sleep

  // Calcule autonomie
  const totalCycleSec = wakeIntervalMin * 60;
  const sleepTimeSec = Math.max(0, totalCycleSec - activeTimeSec);
  const averageCurrentMa =
    (activeCurrentMa * activeTimeSec + (sleepCurrentUa / 1000) * sleepTimeSec) / totalCycleSec;
  const hoursLifetime = Math.round(batteryMah / averageCurrentMa);
  const daysLifetime = (hoursLifetime / 24).toFixed(1);
  const monthsLifetime = (Number(daysLifetime) / 30.5).toFixed(1);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExample = `#include <WiFi.h>

const char* ssid = "NumeleReteleiTale";
const char* password = "ParolaTaWiFi";

void setup() {
  Serial.begin(115200);
  delay(500);

  Serial.println("\\n[ESP32] Initializare Wi-Fi...");
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\\n[ESP32] Conexiune stabilita cu succes!");
  Serial.print("Adresa IP alocata: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Masurare senzor si intrare in deep-sleep
  Serial.println("Trimitere telemetrie... Somn 15 minute.");
  esp_sleep_enable_timer_wakeup(15 * 60 * 1000000ULL); // 15 minute in microsecunde
  esp_deep_sleep_start();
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
          <Cpu size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Microcontrolere & IoT Wireless', 'Microcontrollers & Wireless IoT')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('ESP32: Arhitectură Dual-Core, Wi-Fi & Deep Sleep', 'ESP32: Dual-Core Architecture, Wi-Fi & Deep Sleep')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Stăpânește SoC-ul favorit pentru IoT: pinii critici de strapping, conflictul ADC2 cu stiva Wi-Fi și calculul bugetului de energie în deep sleep.',
            'Master the IoT workhorse: critical boot strapping pins, ADC2 Wi-Fi hardware conflicts, and deep-sleep energy budgeting.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: SPECIFICAȚII HARDWARE */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. De ce domină ESP32 ecosistemul embedded?', '1. Why does the ESP32 dominate the embedded space?')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Spre deosebire de un Arduino Uno clasic (procesor pe 8 biți la 16 MHz cu 2 KB RAM), modulul ESP32 integrează un procesor pe 32 de biți ',
            'Unlike a traditional 8-bit Arduino Uno running at 16 MHz with 2 KB RAM, the ESP32 packs a dual-core 32-bit '
          )}
          <strong>{tr('Tensilica Xtensa LX6 la 240 MHz cu 520 KB SRAM', 'Tensilica Xtensa LX6 at 240 MHz with 520 KB SRAM')}</strong>
          {tr(
            ', radio Wi-Fi 802.11 b/g/n și Bluetooth 4.2 / BLE pe aceeași pastilă de siliciu. Poți aloca Nucleul 0 exclusiv stivei de rețea TCP/IP, lăsând Nucleul 1 100% liber pentru algoritmi de control în timp real fără întârzieri (zero latency jitter).',
            ', with 802.11 b/g/n Wi-Fi and Bluetooth 4.2 BLE on silicon. Core 0 handles network stacks while Core 1 executes real-time control routines without jitter.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-1">
              {tr('Arhitectură Dual-Core', 'Dual-Core Silicon')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">240 MHz • 600 DMIPS</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {tr('Suficientă putere pentru procesare audio, criptare TLS/HTTPS și servere web direct pe cip.', 'Sufficient headroom for TLS crypto, audio decoding, and web servers on-chip.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block mb-1 dark:text-amber-300 ">
              {tr('Coproducție Wireless', 'Dual Wireless Radios')}
            </span>
            <div className="text-base font-black text-amber-950 dark:text-amber-300">Wi-Fi 2.4GHz + BLE 4.2</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {tr('Provizionare rapidă prin telefon prin BLE și transfer de date la distanță prin Wi-Fi MQTT.', 'Instant provisioning via smartphone BLE and remote telemetry via MQTT.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-1">
              {tr('Coprocestor ULP (Ultra Low Power)', 'ULP Coprocessor')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">10-15 µA Deep Sleep</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              {tr('Poate monitoriza senzori analogici în timp ce nucleele principale sunt oprite complet.', 'Monitors analog thresholds while main cores stay powered off.')}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: INSPECTOR INTERACTIV PINOUT & STRAPPING PINS */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-zinc-950 dark:text-white" />
              <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
                {tr('Inspector Pini GPIO & Capcane de Boot (Strapping Pins)', 'GPIO Pinout Inspector & Boot Strapping Pins')}
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">3.3V Logic Level MAX</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              'Apasă pe un pin pentru a afla dacă este sigur de folosit sau dacă poate bloca bootarea plăcii.',
              'Click a pin to see if it is safe to use or if it threatens boot/Wi-Fi functionality.'
            )}
          </p>
        </div>

        {/* Butoane Pinout */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedPin('gpio0')}
            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedPin === 'gpio0' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
            }`}
          >
            GPIO 0 (Boot)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPin('gpio2')}
            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedPin === 'gpio2' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
            }`}
          >
            GPIO 2 (LED/Boot)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPin('gpio12')}
            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedPin === 'gpio12' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
            }`}
          >
            GPIO 12 (Flash VDD)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPin('gpio34')}
            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedPin === 'gpio34' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
            }`}
          >
            GPIO 34-39 (Input)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPin('gpio4')}
            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedPin === 'gpio4' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
            }`}
          >
            GPIO 4, 16-33 (Siguri)
          </button>
        </div>

        {/* Panou Detalii Pin */}
        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-zinc-900 dark:border-white/10">
          {selectedPin === 'gpio0' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-rose-700 font-black text-sm dark:text-rose-300 ">
                <ShieldAlert size={16} />
                <span>GPIO 0: Pin de Mod Bootloader (Critic)</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tr(
                  'Dacă acest pin este tras la masă (LOW) în momentul pornirii sau resetării, ESP32 intră în modul de descărcare firmware prin UART. Dacă ai conectat un senzor care trage linia la 0V, placa nu va mai rula codul tău!',
                  'If pulled LOW during power-up or reset, the ESP32 enters UART flashing bootloader mode. Do not connect low-impedance pulldowns here.'
                )}
              </p>
            </div>
          )}

          {selectedPin === 'gpio2' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-700 font-black text-sm dark:text-amber-300 ">
                <ShieldAlert size={16} />
                <span>GPIO 2: Strapping Pin & LED Încorporat</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tr(
                  'Trebuie să rămână lăsat liber (floating) sau tras la LOW la pornire pentru a permite bootarea din memoria Flash SPI. Pe majoritatea plăcilor de dezvoltare (NodeMCU-32S), acest pin este conectat la LED-ul albastru de pe placă.',
                  'Must be floating or LOW during boot to allow normal SPI flash startup. Often wired to the on-board blue status LED.'
                )}
              </p>
            </div>
          )}

          {selectedPin === 'gpio12' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-rose-700 font-black text-sm dark:text-rose-300 ">
                <ShieldAlert size={16} />
                <span>GPIO 12 (MTDI): Tensiune Memorie Flash (1.8V vs 3.3V)</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tr(
                  'PERICOL: Acest pin setează regulatorul intern de alimentare al memoriei Flash. Dacă este tras la HIGH la pornire, flash-ul primește 1.8V în loc de 3.3V, iar placa va intra în buclă continuă de reboot ("flash read err").',
                  'DANGER: Sets internal flash voltage. If pulled HIGH at boot, flash receives 1.8V instead of 3.3V, triggering an unrecoverable boot loop.'
                )}
              </p>
            </div>
          )}

          {selectedPin === 'gpio34' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-blue-700 font-black text-sm dark:text-blue-300 ">
                <CheckCircle2 size={16} />
                <span>GPI 34, 35, 36 (VP), 39 (VN): Pini Exclusiv de Intrare</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tr(
                  'Acești pini NU au etaj de ieșire și nu au rezistențe interne de pull-up sau pull-down! Nu pot fi folosiți pentru a aprinde un LED sau a comuta un releu. Sunt excelenți exclusiv pentru citiri analogice ADC sau senzori externi.',
                  'These pins lack output drivers and internal pull-ups/pull-downs. Strictly for ADC inputs, digital reads, and external sensors.'
                )}
              </p>
            </div>
          )}

          {selectedPin === 'gpio4' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-black text-sm dark:text-emerald-300 ">
                <CheckCircle2 size={16} />
                <span>GPIO 4, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33: Siguri 100%</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tr(
                  'Aceștia sunt pinii universali recomandați pentru orice proiect: suportă intrare/ieșire, PWM hardware pe orice pin, pull-up/pull-down intern și întreruperi externe fără efecte secundare la pornire.',
                  'Gold-standard general purpose I/O: full drive capability, internal pulls, hardware PWM on any pin, and zero bootloader side effects.'
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECȚIUNEA 3: CALCULATORUL PENTRU DEEP SLEEP & BATERIE */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Inginerec: Buget de Energie & Autonomie Baterie', 'Engineering Calculator: Deep-Sleep Battery Autonomy')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Emisia Wi-Fi consumă până la 240mA. Pentru a funcționa luni de zile pe o celulă Li-Ion 18650, ESP32 trebuie ținut în Deep Sleep 99% din timp.',
            'Wi-Fi transmission peaks at 240mA. To run for months on an 18650 Li-Ion cell, duty cycle must keep the MCU sleeping 99% of the time.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Capacitate Baterie Li-Ion:', 'Battery Capacity:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{batteryMah} mAh</span>
              </div>
              <input
                type="range"
                min="500"
                max="3500"
                step="100"
                value={batteryMah}
                onChange={(e) => setBatteryMah(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Interval de Trezire (Sleep):', 'Wake Interval:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{wakeIntervalMin} {tr('minute', 'minutes')}</span>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                step="1"
                value={wakeIntervalMin}
                onChange={(e) => setWakeIntervalMin(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Timp Activ per Măsurătoare:', 'Active TX Duration:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{activeTimeSec} {tr('secunde', 'seconds')}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={activeTimeSec}
                onChange={(e) => setActiveTimeSec(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1">
                {tr('Autonomie Teoretică Estimată', 'Estimated Battery Lifetime')}
              </span>
              <div className="text-3xl font-black text-amber-950 dark:text-amber-300 font-mono mb-1">
                ~{daysLifetime} {tr('Zile', 'Days')} <span className="text-base text-zinc-500 dark:text-zinc-400 font-normal">({monthsLifetime} {tr('Luni', 'Months')})</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {tr(
                  `Curent mediu ponderat: ${(averageCurrentMa).toFixed(3)} mA. În deep sleep, consumul scade la doar 15 µA.`,
                  `Average continuous current: ${(averageCurrentMa).toFixed(3)} mA with 15 µA deep-sleep baseline.`
                )}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block mb-1 dark:text-amber-300 ">
                {tr('Sfat Critic pentru Plăcile Dev', 'Critical Dev-Board Tip')}
              </span>
              <p className="text-xs text-amber-950 dark:text-amber-300 leading-relaxed font-medium">
                {tr(
                  'Plăcile de dezvoltare ieftine au un cip USB-Serial (CP2102) și un regulator liniar care consumă 10-15mA chiar și când ESP32 doarme! Pentru proiecte reale cu baterii, folosește module precum ESP32-WROOM conectate la un regulator de tensiune ultra-low Iq.',
                  'Standard dev boards have USB-UART chips and LDOs drawing 10-15mA in sleep! For ultra-low power, use bare ESP32 modules with a high-efficiency ultra-low quiescent regulator.'
                )}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECȚIUNEA 4: COD PRACTIC WI-FI & DEEP SLEEP */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Cod Model: Conectare Wi-Fi & Deep Sleep cu RTC Timer', '2. Production Code: Wi-Fi Connect & RTC Timer Deep Sleep')}
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-white shadow-xs dark:border-white/10">
          <div className="flex items-center justify-between bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2 font-mono text-zinc-300">
              <Code2 size={15} className="text-amber-400" />
              <span>esp32_deep_sleep_wifi.ino</span>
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
