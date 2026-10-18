"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import {
  ArrowLeft,
  Thermometer,
  Droplets,
  Activity,
  Sliders,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

export default function SenzorDHTPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  const [copied, setCopied] = useState(false);
  const [temperatura, setTemperatura] = useState<number>(24);
  const [umiditate, setUmiditate] = useState<number>(55);

  // Calcul Punct de Roua (Magnus-Tetens Formula)
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * temperatura) / (b + temperatura) + Math.log(umiditate / 100);
  const dewPoint = ((b * alpha) / (a - alpha)).toFixed(1);

  // Stare Confort
  const isCondensationRisk = Number(dewPoint) >= temperatura - 2;

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExample = `#include <DHT.h>

#define DHTPIN 4     // Pinul GPIO la care este legat pinul DATA
#define DHTTYPE DHT22 // Modelul: DHT22 (AM2302) sau DHT11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  Serial.println("[DHT] Initializare senzor de mediu...");
  dht.begin();
}

void loop() {
  // Senzorul necesita minim 2 secunde intre citiri consecutive
  delay(2000);

  float umiditate = dht.readHumidity();
  float temperatura = dht.readTemperature(); // Grade Celsius

  // Verificam daca citirea a esuat (timeout pe magistrala single-wire)
  if (isnan(umiditate) || isnan(temperatura)) {
    Serial.println("⚠️ Eroare citire DHT: Verifica rezistenta de 10k pull-up!");
    return;
  }

  // Calcul index de caldura perceput (Heat Index)
  float heatIndex = dht.computeHeatIndex(temperatura, umiditate, false);

  Serial.print("Umiditate: ");
  Serial.print(umiditate, 1);
  Serial.print("% | Temperatura: ");
  Serial.print(temperatura, 1);
  Serial.print("°C | Indice resimtit: ");
  Serial.print(heatIndex, 1);
  Serial.println("°C");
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
          <Thermometer size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Senzori & Telemetrie de Mediu', 'Sensors & Environmental Telemetry')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Senzorii DHT11 & DHT22: Măsurare Mediu & Protocol Single-Wire', 'DHT11 & DHT22 Sensors: Ambient Telemetry & Single-Wire')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum măsoară un polimer dielectric umiditatea relativă, calculul punctului de rouă (Dew Point), sincronizarea temporală a pachetului de 40 de biți și diferența crucială dintre DHT11 și DHT22.',
            'Dielectric capacitive hygrometry, calculating real-time dew point, the 40-bit single-wire timing protocol, and DHT11 vs DHT22 precision tolerances.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: PRINCIPIUL FIZIC */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Cum funcționează traductorul intern?', '1. Inside the Physical Transducer')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'În interiorul carcasei perforate se află două elemente distincte: un ',
            'Inside the vented casing lie two independent sensing elements: a '
          )}
          <strong>{tr('substrat capacitiv sensibil la umiditate', 'capacitive relative humidity sensor')}</strong>
          {tr(
            ' (două armături metalice separate de un polimer higroscopic a cărui constantă dielectrică se modifică odată cu absorbția vaporilor de apă) și un ',
            ' (metallic electrodes sandwiching a hygroscopic polymer film whose dielectric permittivity varies with water vapor) and an '
          )}
          <strong>{tr('termistor NTC', 'NTC thermistor')}</strong>
          {tr(
            ' (rezistență a cărei valoare scade exponențial cu temperatura). Un mic microcontroler pe 8 biți intern convertește aceste semnale analogice și le transmite serial pe un singur fir de date.',
            ' (semiconductor resistor with negative temperature coefficient). An on-board 8-bit MCU samples both and serializes a calibrated 40-bit frame.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-blue-600 tracking-wider block dark:text-blue-300 ">
              DHT11 (Carcasă Albastră)
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Versiunea Economică / Educațională', 'Entry-Level / Educational')}</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>{tr('Temperatură: 0°C până la 50°C (marjă eroare: ±2°C)', 'Temperature: 0°C to 50°C (accuracy: ±2°C)')}</li>
              <li>{tr('Umiditate: 20% până la 80% RH (marjă eroare: ±5%)', 'Humidity: 20% to 80% RH (accuracy: ±5%)')}</li>
              <li>{tr('Rată de eșantionare: Maxim 1 citire pe secundă (1 Hz)', 'Sampling rate: 1 Hz max')}</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block dark:text-amber-300 ">
              DHT22 / AM2302 (Carcasă Albă)
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Versiunea de Precizie Înaltă', 'High Precision Standard')}</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>{tr('Temperatură: -40°C până la +80°C (marjă: ±0.5°C)', 'Temperature: -40°C to +80°C (accuracy: ±0.5°C)')}</li>
              <li>{tr('Umiditate: 0% până la 100% RH (marjă: ±2%)', 'Humidity: 0% to 100% RH (accuracy: ±2%)')}</li>
              <li>{tr('Rezoluție: 16 biți (valori cu virgulă mobilă zecimală)', '16-bit resolution with fractional decimal points')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: CALCULATOR INTERACTIV PUNCT DE ROUĂ (DEW POINT) */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Inginerec: Punctul de Rouă (Ecuația Magnus-Tetens)', 'Engineering Calculator: Dew Point (Magnus-Tetens Formula)')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Punctul de rouă indică temperatura exactă la care vaporii de apă din aer se condensează în picături lichide pe carcase și componente electronice, provocând scurtcircuite.',
            'Dew point indicates the threshold where moisture condenses into liquid drops onto PCB components, risking catastrophic corrosion or shorts.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Temperatură Măsurată (T):', 'Ambient Temperature (T):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{temperatura} °C</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={temperatura}
                onChange={(e) => setTemperatura(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Umiditate Relativă (RH):', 'Relative Humidity (RH):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{umiditate} %</span>
              </div>
              <input
                type="range"
                min="10"
                max="95"
                step="1"
                value={umiditate}
                onChange={(e) => setUmiditate(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1">
                {tr('Punct de Rouă Calculat', 'Calculated Dew Point')}
              </span>
              <div className="text-3xl font-black text-zinc-950 dark:text-white font-mono mb-1">
                {dewPoint} °C
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {tr(
                  `La orice suprafață cu temperatura sub ${dewPoint}°C va apărea condens lichid.`,
                  `Any surface dropping below ${dewPoint}°C will collect liquid condensation.`
                )}
              </p>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
              isCondensationRisk ? 'bg-rose-500/10 border-rose-300 text-rose-950 font-medium dark:border-rose-400/25 dark:text-rose-300 ' : 'bg-emerald-500/10 border-emerald-300 text-emerald-950 font-medium dark:border-emerald-400/25 dark:text-emerald-300 '
            }`}>
              {isCondensationRisk ? (
                <div>
                  <strong>⚠️ {tr('RISC IMINENT DE CONDENS:', 'CONDENSATION RISK:')}</strong>{' '}
                  {tr(
                    'Umiditatea este foarte ridicată; la o scădere minoră de temperatură, pe placă se vor forma picături conductive de apă. Instalează un element de încălzire sau uscător cu silicagel!',
                    'High humidity saturation. Any mild cooling will condense water across the board. Add heating or enclosure desiccant.'
                  )}
                </div>
              ) : (
                <div>
                  <strong>✅ {tr('CLIMAT OPTIM:', 'OPTIMAL AMBIENT:')}</strong>{' '}
                  {tr(
                    'Aerul este departe de saturație. Riscul de condens pe plăcile de dezvoltare este minim.',
                    'Safe operating margin with minimal risk of surface moisture formation.'
                  )}
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* SECȚIUNEA 3: PROTOCOLUL SINGLE-WIRE & TIMING-UL BITILOR */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Protocolul Single-Wire: Cum se transmit cei 40 de biți', '2. The Single-Wire Protocol: 40-Bit Frame Structure')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Senzorii DHT nu folosesc protocolul I2C sau UART. În schimb, folosesc un protocol asimetric pe un singur fir, unde durata impulsului HIGH determină valoarea bitului:',
            'DHT sensors implement an unclocked single-wire timing protocol where the duration of the HIGH state encodes binary bits:'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-sans font-black uppercase text-zinc-400 block mb-1">
              {tr('Puls de START', 'Start Signal')}
            </span>
            <div className="font-bold text-zinc-900 dark:text-zinc-100">MCU trage linia LOW</div>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1 font-sans text-xs">
              {tr('Minim 18ms pentru DHT11 sau 1ms pentru DHT22 pentru a trezi senzorul din somn.', '18ms LOW pulse awakens the internal controller from standby.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-sans font-black uppercase text-zinc-400 block mb-1">
              Bit '0' Logic
            </span>
            <div className="font-bold text-zinc-900 dark:text-zinc-100">50 µs LOW + 26-28 µs HIGH</div>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1 font-sans text-xs">
              {tr('Impulsul HIGH este scurt (sub 30µs) pentru valoarea logică 0.', 'A short HIGH pulse under 30µs denotes binary 0.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-xs">
            <span className="text-[10px] font-sans font-black uppercase text-amber-800 block mb-1 dark:text-amber-300 ">
              Bit '1' Logic
            </span>
            <div className="font-bold text-amber-950 dark:text-amber-300">50 µs LOW + 70 µs HIGH</div>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1 font-sans text-xs">
              {tr('Impulsul HIGH este lung (~70µs) pentru valoarea logică 1.', 'An elongated HIGH pulse of ~70µs denotes binary 1.')}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] text-xs text-zinc-600 dark:text-zinc-400">
          <strong>{tr('Cei 40 de biți transmiși:', 'The 40 transmitted bits:')}</strong> [16 biți Umiditate] + [16 biți Temperatură] + [8 biți Sumă de Control Checksum].
        </div>
      </section>

      {/* SECȚIUNEA 4: COD EXEMPLU COPIABIL */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('3. Cod Model: Citire DHT22 cu Verificare Checksum', '3. Production Code: Reading DHT22 with Checksum Validation')}
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-white shadow-xs dark:border-white/10">
          <div className="flex items-center justify-between bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2 font-mono text-zinc-300">
              <Code2 size={15} className="text-amber-400" />
              <span>dht22_telemetry.ino</span>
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
