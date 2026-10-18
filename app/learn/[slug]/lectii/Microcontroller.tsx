"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import {
  ArrowLeft,
  Cpu,
  Layers,
  Activity,
  Sliders,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  ShieldAlert,
  Zap,
} from 'lucide-react';

export default function MicrocontrollersLessonPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  const [copied, setCopied] = useState(false);

  // Simulator PWM (Pulse Width Modulation)
  const [dutyCycle, setDutyCycle] = useState<number>(50); // 50%
  const [vcc, setVcc] = useState<number>(5.0); // 5V
  const effectiveVoltage = ((vcc * dutyCycle) / 100).toFixed(2);

  // Selector Arhitectură
  const [selectedArch, setSelectedArch] = useState<'avr' | 'arm' | 'esp' | 'pi'>('avr');

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExample = `// Control PWM Hardware cu timer intern (Fara functii blocante delay())
const int pwmPin = 9; // Pin cu capabilitate Timer PWM

void setup() {
  pinMode(pwmPin, OUTPUT);
}

void loop() {
  // Generare semnal analogic simulat (0 - 255 pentru 8-bit PWM)
  for (int duty = 0; duty <= 255; duty += 5) {
    analogWrite(pwmPin, duty); // Modifica factorul de umplere (Duty Cycle)
    delay(20);
  }
  for (int duty = 255; duty >= 0; duty -= 5) {
    analogWrite(pwmPin, duty);
    delay(20);
  }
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
          <span>{tr('Arhitecturi Embedded & Sisteme de Calcul', 'Embedded Architectures & Computing')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Microcontrolere: Arhitectură, Memorie & Periferice', 'Microcontrollers: Architecture, Memory & Peripherals')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum funcționează un calculator complet pe un singur cip de siliciu: diferența dintre MCU și MPU, harta memoriei (Flash/SRAM/EEPROM) și modularea în durată a impulsurilor (PWM).',
            'Inside a self-contained computer on a single chip: MCU vs MPU fundamentals, memory architectures (Flash/SRAM/EEPROM), and pulse-width modulation (PWM).'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: MCU VS CPU (SOC) */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Microcontroler (MCU) vs. Microprocesor (MPU)', '1. Microcontroller (MCU) vs. Microprocessor (MPU)')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Un microprocesor clasic (cum este cel din laptop sau Raspberry Pi) este doar o unitate de calcul brută: nu funcționează fără cipuri externe de memorie RAM DDR, stocare SSD și controllere de alimentare, rulând un sistem de operare complex precum Linux. În schimb, un ',
            'A microprocessor (like your PC or Raspberry Pi CPU) is pure compute logic: it requires external DDR RAM, NAND storage, and PMICs, running full multi-tasking operating systems. In contrast, a '
          )}
          <strong>{tr('microcontroler (MCU)', 'microcontroller (MCU)')}</strong>
          {tr(
            ' integrează pe o singură pastilă de siliciu tot ce are nevoie: procesor, memorie Flash, SRAM, convertoare analog-digitale (ADC) și timere hardware, pornind codul instantaneu în microsecunde (Bare-Metal).',
            ' integrates CPU, Flash, SRAM, ADCs, and hardware timers onto one monolithic die, executing bare-metal code within microseconds of power-on.'
          )}
        </p>

        {/* Butoane selector arhitectură */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
          <button
            type="button"
            onClick={() => setSelectedArch('avr')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedArch === 'avr' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-900 '
            }`}
          >
            ATmega328P (8-bit)
          </button>
          <button
            type="button"
            onClick={() => setSelectedArch('arm')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedArch === 'arm' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-900 '
            }`}
          >
            STM32 (Cortex-M4)
          </button>
          <button
            type="button"
            onClick={() => setSelectedArch('esp')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedArch === 'esp' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-900 '
            }`}
          >
            ESP32 (Dual-Core)
          </button>
          <button
            type="button"
            onClick={() => setSelectedArch('pi')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedArch === 'pi' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-900 '
            }`}
          >
            Raspberry Pi (MPU Linux)
          </button>
        </div>

        {/* Card profil arhitectură */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
          {selectedArch === 'avr' && (
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">AVR RISC • 16 MHz • 5V Logic</span>
              <div className="text-base font-black text-zinc-950 dark:text-white">Microchip ATmega328P (Arduino Uno)</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                {tr(
                  'Memorie: 32 KB Flash, 2 KB SRAM, 1 KB EEPROM. Arhitectură Harvard clasică pe 8 biți. Extrem de tolerant la erori electrice (suportă 5V curat și 20mA per pin), ideal pentru începători.',
                  'Memory: 32 KB Flash, 2 KB SRAM, 1 KB EEPROM. Classic 8-bit Harvard architecture. Resilient to electrical mistakes with 5V tolerance and 20mA per pin.'
                )}
              </p>
            </div>
          )}

          {selectedArch === 'arm' && (
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">ARM Cortex-M4 • 168 MHz • 3.3V Logic</span>
              <div className="text-base font-black text-zinc-950 dark:text-white">STMicroelectronics STM32F401 / F411 ("Black Pill")</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                {tr(
                  'Memorie: 512 KB Flash, 128 KB SRAM. Include FPU hardware (procesor matematic în virgulă mobilă) și controllere DMA (Direct Memory Access) capabile să transfere date fără a încărca procesorul.',
                  'Memory: 512 KB Flash, 128 KB SRAM. Features hardware FPU and autonomous DMA engines for zero-CPU background data transfers.'
                )}
              </p>
            </div>
          )}

          {selectedArch === 'esp' && (
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block dark:text-amber-300 ">Xtensa LX6 • 240 MHz • 3.3V Logic</span>
              <div className="text-base font-black text-zinc-950 dark:text-white">Espressif ESP32-WROOM-32D</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                {tr(
                  'Memorie: 4 MB Flash extern, 520 KB SRAM intern. Radio Wi-Fi + Bluetooth BLE integrat. Rulează FreeRTOS cu multitasking preemptiv.',
                  'Memory: 4 MB external SPI Flash, 520 KB internal SRAM. Dual wireless radios running preemptive FreeRTOS multitasking.'
                )}
              </p>
            </div>
          )}

          {selectedArch === 'pi' && (
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">ARM Cortex-A76 • 2.4 GHz • Multi-Core MPU</span>
              <div className="text-base font-black text-zinc-950 dark:text-white">Raspberry Pi 5 (Single Board Computer)</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                {tr(
                  'Memorie: 4GB - 8GB LPDDR4x RAM, slot MicroSD / NVMe PCIe. Rulează Linux complet. NU este potrivit pentru control în timp real la nivel de microsecunde (non-real-time kernel jitter).',
                  'Memory: 4GB - 8GB LPDDR4x RAM with NVMe storage. Runs desktop Linux; unsuitable for hard real-time sub-microsecond determinism.'
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATORUL INTERACTIV PWM */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-zinc-950 dark:text-white" />
              <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
                {tr('Simulator Interactiv: Modulația PWM (Pulse Width Modulation)', 'Interactive Simulator: Pulse Width Modulation (PWM)')}
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Timer Hardware 490 Hz</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              'Microcontrolerele digitale nu pot emite tensiuni analogice intermediare (cum ar fi 2.5V). În schimb, comută ultrarapid între 0V și 5V; modificând procentul de timp activ (Duty Cycle), sarcina resimte o tensiune medie proporțională.',
              'Digital MCUs cannot natively output analog voltages. They switch rapidly between 0V and Vcc; adjusting the Duty Cycle varies effective RMS voltage.'
            )}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-6 dark:bg-zinc-900 dark:border-white/10">
          
          {/* Slider Duty Cycle */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <span className="text-zinc-700 dark:text-zinc-300">{tr('Factor de Umplere (Duty Cycle):', 'Duty Cycle Percentage:')}</span>
              <span className="font-mono text-zinc-950 dark:text-white">{dutyCycle}% ({Math.round((dutyCycle / 100) * 255)} / 255)</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={dutyCycle}
              onChange={(e) => setDutyCycle(Number(e.target.value))}
              className="w-full accent-zinc-950 cursor-pointer"
            />
          </div>

          {/* Formă de undă PWM generată */}
          <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-2">
              <span>{tr('Osciloscop Digital Semnal GPIO (Timer PWM)', 'Digital Scope: GPIO Pin Waveform')}</span>
              <span>T = 2.04 ms (f = 490 Hz)</span>
            </div>
            
            {/* Vizualizare impulsuri */}
            <div className="h-20 w-full flex items-end gap-1 overflow-hidden pt-2">
              {[1, 2, 3, 4, 5].map((period) => (
                <div key={period} className="flex-1 flex h-full items-end border-b border-zinc-700">
                  {/* High state */}
                  <div
                    style={{ width: `${dutyCycle}%` }}
                    className="h-full bg-[#facc15] border-t-2 border-r-2 border-[#facc15] transition-all"
                  />
                  {/* Low state */}
                  <div
                    style={{ width: `${100 - dutyCycle}%` }}
                    className="h-0.5 bg-zinc-700 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Rezultat Tensiune Eficace */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-white border border-zinc-200 dark:bg-zinc-900 dark:border-white/10">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-0.5">
                {tr('Tensiune Medie Rezultată (V_eff)', 'Effective Equivalent Voltage')}
              </span>
              <div className="text-2xl font-black text-zinc-950 dark:text-white font-mono">
                {effectiveVoltage} V
              </div>
            </div>

            {/* Simulare luminozitate LED */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400">{tr('Efect pe LED / Motor:', 'LED Brightness Preview:')}</span>
              <div
                style={{
                  opacity: Math.max(0.05, dutyCycle / 100),
                  boxShadow: `0 0 ${dutyCycle / 4}px rgba(250, 204, 21, ${dutyCycle / 100})`,
                }}
                className="w-8 h-8 rounded-full bg-[#facc15] border border-amber-500 transition-all"
              />
            </div>
          </div>

        </div>
      </section>

      {/* SECȚIUNEA 3: HARTA MEMORIEI EMBEDDED */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Triada Memoriei: Flash vs. SRAM vs. EEPROM', '2. Memory Architecture: Flash vs. SRAM vs. EEPROM')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Memoria Flash (ROM Non-Volatil)', 'Flash ROM (Non-Volatile)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Stocare Cod & Constante', 'Binary Code & Strings')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Aici se compilează instrucțiunile mașină (.hex / .bin). Datele rămân intacte după deconectarea alimentării. Cicluri de scriere: ~10.000 cicluri.',
                'Stores compiled instructions and read-only assets. Retains contents without power. Endurance: ~10,000 flash cycles.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider block dark:text-amber-300 ">
              {tr('Memoria SRAM (RAM Volatil)', 'Static RAM (Volatile)')}
            </span>
            <div className="text-base font-black text-amber-950 dark:text-amber-300">{tr('Variabile, Heap & Stack', 'Live State, Stack & Heap')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Memorie ultrarapidă în care rulează variabilele tale. La oprirea alimentării, conținutul dispare instantaneu. Dacă depășești cei 2 KB pe Arduino, apare fenomenul de Stack Overflow.',
                'Blazing-fast read/write memory. Power-down wipes contents instantly. Exceeding RAM bounds causes catastrophic stack collision.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Memoria EEPROM (NVRAM)', 'EEPROM (Byte-Addressable)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Setări & Calibrări Senzori', 'Settings & Calibration')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Poate fi ștearsă și scrisă octet cu octet. Ideală pentru stocarea parolelor Wi-Fi, pragurilor de temperatură sau contorilor de ore de funcționare (100.000 cicluri).',
                'Byte-level non-volatile memory for Wi-Fi credentials, sensor offsets, and operating hour meters (100,000 cycles).'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: COD EXEMPLU TIMER PWM FĂRĂ DELAY */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('3. Cod Model: Control PWM Hardware', '3. Model Implementation: Hardware Timer PWM')}
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-white shadow-xs dark:border-white/10">
          <div className="flex items-center justify-between bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2 font-mono text-zinc-300">
              <Code2 size={15} className="text-amber-400" />
              <span>hardware_pwm_timer.ino</span>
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
