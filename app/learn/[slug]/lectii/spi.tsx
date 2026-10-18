"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import {
  ArrowLeft,
  Zap,
  Activity,
  Sliders,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  ShieldAlert,
  HardDrive,
  Cpu,
} from 'lucide-react';

export default function SPILessonPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  const [copied, setCopied] = useState(false);
  const [cpol, setCpol] = useState<0 | 1>(0);
  const [cpha, setCpha] = useState<0 | 1>(0);

  // Mod SPI calculat
  const spiMode = cpol === 0 ? (cpha === 0 ? 0 : 1) : (cpha === 0 ? 2 : 3);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExample = `#include <SPI.h>

// Definim pinul dedicat Chip Select (CS / SS)
const int csPin = 5; // Pin GPIO configurat ca iesire CS

void setup() {
  Serial.begin(115200);
  
  pinMode(csPin, OUTPUT);
  digitalWrite(csPin, HIGH); // Inactiv in starea HIGH (linie deselectata)

  SPI.begin(); // Activeaza perifericul hardware SPI (SCK, MOSI, MISO)
  Serial.println("[SPI] Magistrala initializata la viteza maxima!");
}

void loop() {
  // Configuram tranzactia la 20 MHz, MSB first, Modul 0
  SPI.beginTransaction(SPISettings(20000000, MSBFIRST, SPI_MODE0));
  
  digitalWrite(csPin, LOW); // Selecteaza perifericul (Active LOW)

  // Transfer Full-Duplex: trimitem comanda 0x9F (Read JEDEC ID) si citim simultan raspunsul
  byte response1 = SPI.transfer(0x9F);
  byte manufacturerId = SPI.transfer(0x00);
  byte deviceId = SPI.transfer(0x00);

  digitalWrite(csPin, HIGH); // Deselecteaza perifericul
  SPI.endTransaction();

  Serial.print("JEDEC Manufacturer ID: 0x");
  Serial.println(manufacturerId, HEX);
  Serial.print("Device ID: 0x");
  Serial.println(deviceId, HEX);

  delay(2000);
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
          <Zap size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Protocoale de Comunicație Seriale', 'Serial Bus Protocols')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Protocolul SPI: Magistrala Sincronă Full-Duplex de Mare Viteză', 'The SPI Protocol: High-Speed Full-Duplex Synchronous Bus')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Transfer simultan bidirecțional la viteze de peste 50 MHz: arhitectura registrelor de deplasare, cele 4 moduri CPOL/CPHA și conectarea ecranelor TFT și a cardurilor SD.',
            'Simultaneous bidirectional transfers at 50+ MHz: circular shift registers, the 4 CPOL/CPHA clock modes, and interfacing TFT displays and SD storage.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: ARHITECTURA CELOR 4 FIRE & REGISTRUL DE DEPLASARE */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Cum funcționează SPI: Iluzia transferului simultan', '1. Inside SPI: The Magic of Ring Shift Registers')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Spre deosebire de I2C sau UART (care sunt semiduplex sau asincrone), SPI este un protocol sincron cu linii dedicate pentru fiecare direcție. La fiecare impuls generat pe linia de ceas (SCK), un bit iese din Master spre Slave pe linia ',
            'Unlike half-duplex I2C or asynchronous UART, SPI provides dedicated differential lines in each direction. On every single SCK clock edge, one bit shifts out from Master to Slave on '
          )}
          <strong>MOSI</strong>
          {tr(
            ', iar simultan un alt bit este împins dinspre Slave spre Master pe linia ',
            ', while another bit shifts from Slave into Master on '
          )}
          <strong>MISO</strong>
          {tr(
            '. Practic, cele două dispozitive formează un uriaș inel circular de 16 biți (ring buffer).',
            '. The two devices effectively form a shared 16-bit circular ring buffer.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block dark:text-amber-300 ">MOSI (SDO) & MISO (SDI)</span>
            <div className="text-sm font-black text-zinc-950 dark:text-white">Liniile de Date Push-Pull</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Linii active push-pull rapide, capabile să atingă zeci de megahertzi fără limitarea rezistențelor de pull-up.', 'Driven by active totem-pole transistors, enabling 50+ MHz bandwidth without pull-up RC delays.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">SCK & CS (Chip Select)</span>
            <div className="text-sm font-black text-zinc-950 dark:text-white">Ceasul și Selectarea Dispozitivelor</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Fiecare periferic conectat are propriul său pin CS dedicat tras la LOW (0V) pentru a activa comunicația.', 'Each peripheral requires an independent CS line pulled LOW to awaken its SPI receiver logic.')}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: EXPLORATOR INTERACTIV MODURI CPOL & CPHA */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-zinc-950 dark:text-white" />
              <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
                {tr('Explorator Interactiv: Cele 4 Moduri de Ceas (CPOL & CPHA)', 'Interactive Explorer: The 4 SPI Clock Modes (CPOL & CPHA)')}
              </h3>
            </div>
            <span className="text-xs font-mono font-black px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-950 dark:text-amber-300 border border-amber-400">
              SPI_MODE{spiMode}
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              'Polaritatea (CPOL) determină starea liniei de ceas în repaus, iar Faza (CPHA) specifică pe care front se eșantionează datele.',
              'Clock Polarity (CPOL) sets the idle clock level; Clock Phase (CPHA) dictates which edge latches data bits.'
            )}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-6 dark:bg-zinc-900 dark:border-white/10">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Buton CPOL */}
            <div>
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-2">
                {tr('Clock Polarity (CPOL) - Nivelul în Repaus:', 'Clock Polarity (CPOL) - Idle State:')}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCpol(0)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    cpol === 0 ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
                  }`}
                >
                  CPOL = 0 (Repaus LOW)
                </button>
                <button
                  type="button"
                  onClick={() => setCpol(1)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    cpol === 1 ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
                  }`}
                >
                  CPOL = 1 (Repaus HIGH)
                </button>
              </div>
            </div>

            {/* Buton CPHA */}
            <div>
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-2">
                {tr('Clock Phase (CPHA) - Frontul de Eșantionare:', 'Clock Phase (CPHA) - Sampling Edge:')}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCpha(0)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    cpha === 0 ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
                  }`}
                >
                  CPHA = 0 (Primul Front)
                </button>
                <button
                  type="button"
                  onClick={() => setCpha(1)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    cpha === 1 ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:border-white/10 '
                  }`}
                >
                  CPHA = 1 (Al Doilea Front)
                </button>
              </div>
            </div>

          </div>

          {/* Diagramă explicativă a modului activ */}
          <div className="p-4 rounded-xl bg-white border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 dark:bg-zinc-900 dark:border-white/10">
            <div>
              <div className="text-sm font-black text-zinc-950 dark:text-white mb-1">
                {spiMode === 0 && 'SPI Mode 0 (Cel mai răspândit - 90% din senzori și ecrane)'}
                {spiMode === 1 && 'SPI Mode 1 (Ceasul stă în 0V, eșantionare pe frontul căzător)'}
                {spiMode === 2 && 'SPI Mode 2 (Ceasul stă în 3.3V, eșantionare pe frontul căzător)'}
                {spiMode === 3 && 'SPI Mode 3 (Răspândit la memorii Flash SPI și carduri SD)'}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {tr(
                  `În cod Arduino IDE: SPI.beginTransaction(SPISettings(viteza, MSBFIRST, SPI_MODE${spiMode}));`,
                  `In Arduino IDE code: SPI.beginTransaction(SPISettings(speed, MSBFIRST, SPI_MODE${spiMode}));`
                )}
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 font-mono text-xs font-bold text-zinc-800 shrink-0 dark:bg-zinc-800 dark:border-white/10 dark:text-zinc-200">
              CPOL={cpol} • CPHA={cpha}
            </div>
          </div>

        </div>
      </section>

      {/* SECȚIUNEA 3: COMPARATOR I2C VS SPI */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Tabel Decizional: Când alegi SPI în loc de I2C?', '2. Decision Matrix: When to choose SPI over I2C')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider block dark:text-amber-300 ">
              {tr('Alege Magistrala SPI Când:', 'Choose SPI Bus When:')}
            </span>
            <ul className="text-xs text-zinc-700 dark:text-zinc-300 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><strong>{tr('Debit masiv de date:', 'Heavy data throughput:')}</strong> {tr('Ecrane grafice color TFT (ILI9341, ST7789) la 30-60 FPS.', 'Color TFT LCDs (ILI9341, ST7789) requiring 30-60 FPS video rates.')}</li>
              <li><strong>{tr('Stocare pe Card MicroSD:', 'MicroSD Card Storage:')}</strong> {tr('Scriere continuă de loguri la 20-40 MHz.', 'Sustained megabyte-per-second datalogging.')}</li>
              <li><strong>{tr('Module Radio RF rapide:', 'Fast RF Transceivers:')}</strong> {tr('Module NRF24L01+ și LoRa SX1276/SX1262.', 'NRF24L01+ and LoRa SX1262/SX1276 radios.')}</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Rămâi pe Magistrala I2C Când:', 'Stick with I2C When:')}
            </span>
            <ul className="text-xs text-zinc-700 dark:text-zinc-300 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><strong>{tr('Număr limitat de pini GPIO:', 'Scarce GPIO pin count:')}</strong> {tr('Vrei să legi 10 senzori folosind fix aceiași 2 pini.', 'Daisy-chaining 10+ sensors on identical 2 physical pins.')}</li>
              <li><strong>{tr('Senzori de mediu lenți:', 'Low-speed ambient sensors:')}</strong> {tr('Senzori de temperatură, presiune atmosferică, giroscoape.', 'Temperature, barometric pressure, RTC clocks, IMUs.')}</li>
              <li><strong>{tr('Distanțe mai lungi:', 'Longer routing runs:')}</strong> {tr('I2C suportă cabluri mai lungi datorită rezistențelor de pull-up și vitezei mai reduse.', 'Tolerates longer cabling capacitance at lower bitrates.')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: COD MODEL SPI */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('3. Cod Model: Citire Registru JEDEC ID prin SPI', '3. Production Code: Reading JEDEC ID over SPI')}
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-white shadow-xs dark:border-white/10">
          <div className="flex items-center justify-between bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2 font-mono text-zinc-300">
              <Code2 size={15} className="text-amber-400" />
              <span>spi_jedec_read.ino</span>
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
