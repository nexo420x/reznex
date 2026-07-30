"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { Search, BookOpen, ArrowLeft, X, Tag } from "lucide-react";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

type Category = "Protocoale" | "Hardware" | "Programare" | "Semnale & Concepte";

type Term = {
  id: string;
  term: string;
  category: Category;
  shortDef: string;
  simpleExplanation: string;
  example: string;
  relatedTerms?: string[];
};

const DICTIONARY_TERMS: Term[] = [
  // --- Termenii existenți ---
  {
    id: "adc",
    term: "ADC (Analog to Digital Converter)",
    category: "Hardware",
    shortDef: "Convertor din semnal analogic în semnal digital.",
    simpleExplanation:
      "Lumea reală este analogică (tensiunea variază lin, ca un robinet de apă), iar microcontrolerele înțeleg doar cifre binare (0 și 1). ADC-ul măsoară o tensiune continuă și o transformă într-un număr pe care codul îl poate procesa.",
    example: "Transformă citirea de la un potențiometru (0V - 3.3V) într-o valoare numerică între 0 și 4095 pe ESP32.",
    relatedTerms: ["DAC", "PWM"],
  },
  {
    id: "dac",
    term: "DAC (Digital to Analog Converter)",
    category: "Hardware",
    shortDef: "Convertor din semnal digital în semnal analogic.",
    simpleExplanation:
      "Opusul lui ADC. Ia un număr din cod și generează o tensiune electrică reală, continuă pe un pin. Este folosit atunci când ai nevoie de o ieșire audio fină sau de un semnal sinusoidal pur.",
    example: "Generarea de sunet prin conectarea unui difuzor direct la pinul DAC al microcontrolerului.",
    relatedTerms: ["ADC", "PWM"],
  },
  {
    id: "pwm",
    term: "PWM (Pulse Width Modulation)",
    category: "Semnale & Concepte",
    shortDef: "Modulație în lățime de impulsuri – simularea unui semnal analogic prin comutare rapidă.",
    simpleExplanation:
      "Microcontrolerele pot scoate pe pini doar 0V sau 3.3V/5V (Pornit sau Oprit). Pentru a diminua luminozitatea unui LED sau viteza unui motor, pinii se opresc și se pornesc de mii de ori pe secundă. Ochiul sau motorul percepe această medie ca o tensiune mai mică.",
    example: "Reglarea luminozității unui LED sau controlul poziției unui servomotor.",
    relatedTerms: ["Duty Cycle", "DAC"],
  },
  {
    id: "duty-cycle",
    term: "Duty Cycle (Factor de umplere)",
    category: "Semnale & Concepte",
    shortDef: "Procentul de timp în care un semnal PWM este în starea HIGH (Pornit).",
    simpleExplanation:
      "La un semnal PWM, dacă pinul stă pornit jumătate din timp și oprit cealaltă jumătate, factorul de umplere este 50%. La 100% este permanent pornit, iar la 0% este permanent oprit.",
    example: "Un Duty Cycle de 25% la un LED îl va face să lumineze la un sfert din intensitatea maximă.",
    relatedTerms: ["PWM"],
  },
  {
    id: "i2c",
    term: "I2C (Inter-Integrated Circuit)",
    category: "Protocoale",
    shortDef: "Protocol de comunicație serială pe 2 fire între cipuri/senzori.",
    simpleExplanation:
      "O cale simplă prin care microcontrolerul vorbește cu zeci de senzori și ecrane folosind doar două fire: SDA (Date) și SCL (Ceas). Fiecare senzor are o adresă unică, precum un număr de casă.",
    example: "Conectarea unui display OLED și a unui senzor de temperatură BMP280 pe aceiași 2 pini ai plăcii.",
    relatedTerms: ["SPI", "UART"],
  },
  {
    id: "spi",
    term: "SPI (Serial Peripheral Interface)",
    category: "Protocoale",
    shortDef: "Protocol de comunicație sincronă de mare viteză pe 4 fire.",
    simpleExplanation:
      "Este mult mai rapid decât I2C, fiind ideal pentru transfer de date masive (imagini pe ecrane color sau citire de pe carduri microSD). Folosește un fir de ceas (SCK), două de date (MOSI, MISO) și un fir de selectare a cipului (CS).",
    example: "Trimiterea de imagini către un ecran TFT color sau citirea datelor de pe un Card MicroSD.",
    relatedTerms: ["I2C", "UART"],
  },
  {
    id: "uart",
    term: "UART (Universal Asynchronous Receiver-Transmitter)",
    category: "Protocoale",
    shortDef: "Comunicație serială directă punct-la-punct fără linie de ceas.",
    simpleExplanation:
      "Cel mai vechi și comun mod de comunicare. Folosește două fire: TX (Trimitere) și RX (Recepție). Deoarece nu există un fir de ceas, ambele plăci trebuie setate la aceeași viteză (Baud Rate).",
    example: "Afișarea mesajelor de Serial.print() în monitorul Serial din calculator.",
    relatedTerms: ["I2C", "SPI", "Baud Rate"],
  },
  {
    id: "pull-up-pull-down",
    term: "Pull-up / Pull-down (Rezistență de legare)",
    category: "Hardware",
    shortDef: "Rezistență electrică folosită pentru a fixa o stare logică stabilă (HIGH sau LOW).",
    simpleExplanation:
      "Când un pin de intrare nu este conectat la nimic, el recepționează zgomot electromagnetic și fluctuiază aleatoriu între 0 și 1. O rezistență Pull-up leagă pinul la VCC menținându-l stabil pe HIGH până când apeși un buton care îl trage la masă (GND).",
    example: "Citirea corectă a stării unui buton fără erori sau comutări false.",
    relatedTerms: ["GPIO", "Debounce"],
  },
  {
    id: "debounce",
    term: "Debouncing (Antirebond)",
    category: "Programare",
    shortDef: "Tehnică de eliminare a semnalelor parazite generate la apăsarea unui buton fizic.",
    simpleExplanation:
      "Când apeși pe un buton metalic, lamelele interioare „saltă” fizic de câteva ori în milisecunde. Fără debouncing, microcontrolerul ar crede că ai apăsat butonul de 10 ori rapid în loc de o singură dată.",
    example: "Adăugarea unei scurte întârzieri (ex: 20ms) în cod după detectarea apăsării.",
    relatedTerms: ["Pull-up / Pull-down", "Interrupts"],
  },
  {
    id: "interrupts",
    term: "Interrupts (Întreruperi Hardware)",
    category: "Programare",
    shortDef: "Mecanism prin care procesorul își oprește temporar codul pentru a reacționa instant la un eveniment extern.",
    simpleExplanation:
      "În loc ca procesorul să întrebe permanent în cod „s-a apăsat butonul?”, el își vede de treabă. Când pinul își schimbă starea, hardware-ul trimite o alarmă, procesorul execută o funcție rapidă (ISR) și revine exact unde pusese pauză.",
    example: "Oprirea de urgență a unui robot sau citirea impulsurilor de la un encoder.",
    relatedTerms: ["GPIO", "Debounce", "ISR"],
  },
  {
    id: "gpio",
    term: "GPIO (General Purpose Input/Output)",
    category: "Hardware",
    shortDef: "Pini generici programabili pentru intrare sau ieșire de semnal.",
    simpleExplanation:
      "Pinii de pe placă pe care îi poți controla prin cod. Setați ca Output, pot aprinde LED-uri sau porni relee. Setați ca Input, pot citi butoane sau senzori.",
    example: "Pinul D2 al unui Arduino setat ca OUTPUT pentru a controla un buzzer.",
    relatedTerms: ["Pull-up / Pull-down", "ADC"],
  },
  {
    id: "baud-rate",
    term: "Baud Rate",
    category: "Protocoale",
    shortDef: "Viteza de transmisie a datelor într-o comunicație serială (biți pe secundă).",
    simpleExplanation:
      "Reprezintă numărul de biți trimiși prin fir în fiecare secundă. Pentru ca două dispozitive să se înțeleagă prin UART, ele trebuie să fie setate exact la aceeași viteză.",
    example: "Setarea Serial.begin(115200); în Arduino IDE.",
    relatedTerms: ["UART"],
  },
  {
    id: "rtos",
    term: "RTOS (Real-Time Operating System)",
    category: "Programare",
    shortDef: "Sistem de operare în timp real pentru microcontrolere.",
    simpleExplanation:
      "Îți permite să împarți codul în mai multe task-uri paralele cu priorități diferite (ex: un task citește senzorul la milisecundă, altul actualizează ecranul).",
    example: "FreeRTOS care rulează nativ pe plăcile ESP32.",
    relatedTerms: ["Interrupts"],
  },

  // --- Termenii noi adăugați ---
  {
    id: "bms",
    term: "BMS (Battery Management System)",
    category: "Hardware",
    shortDef: "Circuit de protecție și echilibrare pentru acumulatori.",
    simpleExplanation:
      "Un modul electronic inteligent ce monitorizează starea bateriilor (Li-Ion / LiPo), prevenind supraîncărcarea, descărcarea excesivă, scurtcircuitele și supraincălzirea.",
    example: "Protejarea unei celule Li-Ion 18650 împotriva descărcării sub pragul de siguranță de 3.0V.",
    relatedTerms: ["LDO", "Buck / Boost Converter"],
  },
  {
    id: "mosfet",
    term: "Mosfet",
    category: "Hardware",
    shortDef: "Tranzistor de putere utilizat ca întrerupător electronic rapid.",
    simpleExplanation:
      "Un tip de tranzistor cu efect de câmp ce permite unui semnal mic de la microcontroler (ex: 3.3V) să controleze consumatori mari care necesită curent și tensiune ridicată.",
    example: "Controlul unei benzi LED de 12V sau al unui motor DC folosind un pin PWM al plăcii.",
    relatedTerms: ["PWM", "GPIO"],
  },
  {
    id: "optocoupler",
    term: "Optocuplor (Optocoupler / Optoisolator)",
    category: "Hardware",
    shortDef: "Componentă ce izolează galvanic două circuite prin transfer optic.",
    simpleExplanation:
      "Transmite semnale electrice folosind lumina (un LED intern emite, iar un fototranzistor recepționează). Separă fizic circuitele de mică tensiune de cele de mare putere.",
    example: "Izolarea microcontrolerului de 5V față de un circuit de 230V la comandarea unui releu.",
    relatedTerms: ["GPIO"],
  },
  {
    id: "schmitt-trigger",
    term: "Schmitt Trigger",
    category: "Hardware",
    shortDef: "Circuit comparator cu histereză pentru curățarea semnalelor.",
    simpleExplanation:
      "Elimină zgomotul dintr-un semnal analogic sau fluctuant și îl convertește într-un semnal digital curat cu tranziții ferme între LOW și HIGH.",
    example: "Transformarea unei undei sinusoidale perturbate într-o undă dreptunghiulară perfectă.",
    relatedTerms: ["ADC", "Debounce"],
  },
  {
    id: "crystal-oscillator",
    term: "Crystal Oscillator (Cuarț)",
    category: "Hardware",
    shortDef: "Rezonator electromecanic ce generează un semnal de ceas precis.",
    simpleExplanation:
      "O componentă ce folosește vibrațiile mecanice ale unui cristal de cuarț pentru a crea ritmul („inima”) pe baza căruia procesorul execută instrucțiunile.",
    example: "Oscilatorul de 16MHz ce oferă frecvența de tact principală pe un placa Arduino Uno.",
    relatedTerms: ["GPIO"],
  },
  {
    id: "ldo",
    term: "LDO (Low Dropout Regulator)",
    category: "Hardware",
    shortDef: "Stabilizator de tensiune liniar cu diferențial mic.",
    simpleExplanation:
      "O componentă ce reduce o tensiune mai mare la o tensiune fixă și curată (ex: de la 5V la 3.3V) chiar dacă diferența dintre ele este foarte mică.",
    example: "Alimentarea curată a cipului ESP32 de la o baterie sau de la linia USB.",
    relatedTerms: ["Buck / Boost Converter", "BMS"],
  },
  {
    id: "buck-boost-converter",
    term: "Buck / Boost Converter",
    category: "Hardware",
    shortDef: "Surse de alimentare în comutație de înaltă eficiență.",
    simpleExplanation:
      "Convertoare DC-DC ce modifică tensiunea: Buck coboară tensiunea, iar Boost o crește, ambele menținând o eficiență energetică ridicată fără a irosi energie sub formă de căldură.",
    example: "Creșterea tensiunii de la o baterie Li-Ion de 3.7V la 5V (Boost) pentru alimentarea senzorilor.",
    relatedTerms: ["LDO", "BMS"],
  },
  {
    id: "can-bus",
    term: "CAN Bus (Controller Area Network)",
    category: "Protocoale",
    shortDef: "Protocol de comunicare robust destinat aplicațiilor industriale și auto.",
    simpleExplanation:
      "Permite microcontrolerelor și dispozitivelor să comunice între ele pe un magistrală comună fără a fi nevoie de un computer gazdă central, fiind extrem de imun la zgomot electromagnetic.",
    example: "Transmiterea datelor de la senzorii de turație ai mașinii către tabloul de bord.",
    relatedTerms: ["UART", "I2C", "SPI"],
  },
  {
    id: "ble",
    term: "BLE (Bluetooth Low Energy)",
    category: "Protocoale",
    shortDef: "Tehnologie wireless optimizată pentru consum foarte redus de energie.",
    simpleExplanation:
      "Variantă a protocolului Bluetooth concepută special pentru dispozitive IoT ce funcționează perioade lungi pe baterii mici de tip pastilă.",
    example: "Trimiterea periodică a temperaturii de la un senzor inteligent către un telefon mobil.",
    relatedTerms: ["UART"],
  },
  {
    id: "wifi-promiscuous-mode",
    term: "Wi-Fi Promiscuous Mode",
    category: "Protocoale",
    shortDef: "Mod de operare al plăcii Wi-Fi pentru interceptarea pachetelor de date.",
    simpleExplanation:
      "Stare în care cipul Wi-Fi poate asculta toate pachetele din aer ce circulă în rază, fără a fi nevoie să se autentifice sau conecteze la o rețea specifică.",
    example: "Numărarea tuturor dispozitivelor Wi-Fi din apropiere pe o placă ESP32 pentru analiza traficului.",
    relatedTerms: ["BLE"],
  },
  {
    id: "one-wire",
    term: "One-Wire (1-Wire)",
    category: "Protocoale",
    shortDef: "Protocol de comunicație ce folosește un singur fir pentru date și alimentare.",
    simpleExplanation:
      "Sistem serial dezvoltat de Dallas Semiconductor ce permite conectarea mai multor senzori pe o singură linie de date plus masă.",
    example: "Conectarea mai multor senzori de temperatură DS18B20 în paralel pe un singur pin GPIO.",
    relatedTerms: ["I2C", "GPIO"],
  },
  {
    id: "pwm-frequency",
    term: "PWM Frequency",
    category: "Semnale & Concepte",
    shortDef: "Numărul de cicluri de comutare per secundă al unui semnal PWM.",
    simpleExplanation:
      "Viteza cu care un pin trece prin stările HIGH și LOW într-o secundă. O frecvență prea mică poate genera bâzâituri la motoare sau pâlpâire vizibilă la LED-uri.",
    example: "Setarea unei frecvențe PWM de 20kHz la un controller de motor pentru a elimina zgomotul audibil.",
    relatedTerms: ["PWM", "Duty Cycle"],
  },
  {
    id: "isr",
    term: "ISR (Interrupt Service Routine)",
    category: "Programare",
    shortDef: "Rutină de cod specială apelată automat la declanșarea unei întreruperi.",
    simpleExplanation:
      "O funcție scurtă și rapidă ce se execută imediat ce apare un eveniment hardware (ex: apăsarea unui buton), întrerupând temporar execuția codului principal.",
    example: "Incrementarea unui contor de viteza la fiecare trecere a unui magnet prin dreptul unui senzor Hall.",
    relatedTerms: ["Interrupts"],
  },
  {
    id: "watchdog-timer",
    term: "Watchdog Timer (WDT)",
    category: "Programare",
    shortDef: "Temporizator hardware de siguranță împotriva blocajelor de cod.",
    simpleExplanation:
      "Un numărător invers care, dacă nu este resetat periodic de codul tău executat corect, va reseta automat microcontrolerul pentru a-l scoate din bucle infinite.",
    example: "Repornirea automată a unei plăci montate la distanță dacă codul îngheață din cauza unei erori.",
    relatedTerms: ["RTOS", "Interrupts"],
  },
  {
    id: "eeprom",
    term: "EEPROM",
    category: "Hardware",
    shortDef: "Memorie non-volatilă rescriabilă pentru stocarea datelor mici.",
    simpleExplanation:
      "Memorie internă ce păstrează informațiile chiar și după ce placa este oprită sau scosă din priză, permițând scrierea și ștergerea de date octet cu octet.",
    example: "Salvarea parolei de Wi-Fi sau a configurațiilor de rețea în placa Arduino.",
    relatedTerms: ["Flash Memory", "SRAM"],
  },
  {
    id: "flash-memory",
    term: "Flash Memory",
    category: "Hardware",
    shortDef: "Memorie nevolatilă principală în care se stochează codul compilat.",
    simpleExplanation:
      "Spațiul permanent de stocare al microcontrolerului unde se încarcă fișierul `.bin` sau `.hex` rezultat în urma compilării programului tău.",
    example: "Memoria de 4MB a unui ESP32 care găzduiește codul aplicației și fișierele HTML aferente.",
    relatedTerms: ["EEPROM", "SRAM"],
  },
  {
    id: "sram",
    term: "SRAM (Static RAM)",
    category: "Hardware",
    shortDef: "Memorie volatilă rapidă utilizată de procesor în timpul rulării.",
    simpleExplanation:
      "Spațiul temporar de lucru folosit pentru stocarea variabilelor și a stivei în timp ce codul se execută. Conținutul ei se pierde complet la repornirea plăcii.",
    example: "Cei 2KB de RAM ai cipului ATmega328P folosiți pentru stocarea variabilelor în timpul rulării.",
    relatedTerms: ["Flash Memory", "EEPROM"],
  },
  {
    id: "bitmasking",
    term: "Bitmasking",
    category: "Programare",
    shortDef: "Tehnică de manipulare la nivel de biți utilizând operatori logici.",
    simpleExplanation:
      "Operare directă asupra biților dintr-un registru folosind `AND`, `OR`, `XOR` și `NOT` pentru a citi, seta sau comuta starea pinilor la o viteză maximă.",
    example: "Setarea instantanee a stării a 8 pini dintr-un singur port prin comanda `PORTD |= (1 << 2)`.",
    relatedTerms: ["GPIO"],
  },
  {
    id: "floating-pin",
    term: "Floating Pin",
    category: "Semnale & Concepte",
    shortDef: "Pin de intrare neconectat, aflat într-o stare logică nedefinită.",
    simpleExplanation:
      "Un pin configurat ca intrare dar lăsat nelegat la nicio tensiune stabilă; acesta captează zgomot electromagnetic și oscilează aleatoriu între 0 și 1.",
    example: "Afișarea de valori fluctuante nepredictibile când citești starea unui buton neprevăzut cu rezistență de pull-up.",
    relatedTerms: ["Pull-up / Pull-down", "GPIO"],
  },
  {
    id: "logic-levels",
    term: "Logic Levels (Niveluri Logice)",
    category: "Semnale & Concepte",
    shortDef: "Praguri de tensiune folosite pentru a reprezenta stările logice 0 și 1.",
    simpleExplanation:
      "Tensiunea la care circuitele interpretedează semnalul ca fiind LOW (0) sau HIGH (1). Standardele populare sunt de 5V (legacy) și 3.3V (modern).",
    example: "Atenție: Conectarea directă a unui semnal de 5V la un pin de 3.3V al ESP32 îl poate distruge permanent.",
    relatedTerms: ["GPIO", "ADC"],
  },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const CATEGORIES: ("Toate" | Category)[] = [
  "Toate",
  "Protocoale",
  "Hardware",
  "Programare",
  "Semnale & Concepte",
];

function GlassPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[20px] ${className}`}
      style={{
        background:
          "linear-gradient(160deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.4) 100%)",
        backdropFilter: "blur(16px) saturate(140%)",
        WebkitBackdropFilter: "blur(16px) saturate(140%)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.9), 0 20px 40px -25px rgba(21,22,26,0.15), 0 0 0 1px rgba(21,22,26,0.04)",
      }}
    >
      {children}
    </div>
  );
}

export default function DictionarPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"Toate" | Category>("Toate");
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    return DICTIONARY_TERMS.filter((term) => {
      const matchesSearch =
        term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.shortDef.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.simpleExplanation.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "Toate" || term.category === selectedCategory;

      const matchesLetter =
        !selectedLetter ||
        term.term.toUpperCase().startsWith(selectedLetter);

      return matchesSearch && matchesCategory && matchesLetter;
    });
  }, [searchQuery, selectedCategory, selectedLetter]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("Toate");
    setSelectedLetter(null);
  };

  return (
    <div
      className={`${display.variable} ${mono.variable} min-h-screen flex flex-col bg-[#F5F6F8] text-[#15161A]`}
      style={{
        backgroundImage:
          "linear-gradient(180deg, #F6F7F9 0%, #F1F2F5 100%), repeating-linear-gradient(112deg, rgba(21,22,26,0.012) 0px, rgba(21,22,26,0.012) 1px, transparent 1px, transparent 3px)",
      }}
    >
      <Navbar />

      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#676B73] mb-4">
            <Link
              href="/resurse"
              className="hover:text-[#15161A] inline-flex items-center gap-1 transition-colors"
            >
              <ArrowLeft size={13} />
              Resurse
            </Link>
            <span>/</span>
            <span className="text-[#15161A] font-semibold">Dicționar Tehnic</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEDF1] text-[11px] font-mono text-[#565A62] mb-3 border border-[#E0E2E6]">
              <BookOpen size={13} className="text-[#3E5C76]" />
              Glosar pe înțelesul tuturor
            </div>
            <h1
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#15161A]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dicționar de Electronică & Embedded
            </h1>
            <p className="text-sm text-[#676B73] mt-2 max-w-2xl leading-relaxed">
              Explicații simple, fără jargon inutil, pentru cele mai utilizate concepte,
              protocoale și componente din lumea makerilor.
            </p>
          </div>

          {/* Căutare și Filtrare */}
          <GlassPanel className="p-4 sm:p-5 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9BA0A8]"
                />
                <input
                  type="text"
                  placeholder="Caută termen (ex: PWM, I2C, MOSFET)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-[12px] bg-white/90 border border-[#E4E6EA] text-sm text-[#15161A] placeholder-[#9BA0A8] focus:outline-none focus:border-[#3E5C76] focus:ring-2 focus:ring-[#3E5C76]/10 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BA0A8] hover:text-[#15161A]"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-[10px] text-xs font-medium transition-all duration-150 ${
                      selectedCategory === cat
                        ? "bg-[#15161A] text-white shadow-sm"
                        : "bg-white/70 hover:bg-white text-[#565A62] border border-[#E4E6EA]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Index Alfabetic */}
            <div className="mt-4 pt-4 border-t border-[#E4E6EA]/60 flex flex-wrap items-center gap-1">
              <span className="text-[11px] font-mono text-[#9BA0A8] mr-2">
                Index:
              </span>
              <button
                onClick={() => setSelectedLetter(null)}
                className={`px-2 py-0.5 text-[11px] font-mono rounded transition-colors ${
                  selectedLetter === null
                    ? "bg-[#3E5C76] text-white font-bold"
                    : "text-[#565A62] hover:bg-white"
                }`}
              >
                TOATE
              </button>
              {ALPHABET.map((letter) => {
                const hasTerms = DICTIONARY_TERMS.some((t) =>
                  t.term.toUpperCase().startsWith(letter)
                );

                return (
                  <button
                    key={letter}
                    disabled={!hasTerms}
                    onClick={() => setSelectedLetter(letter)}
                    className={`px-2 py-0.5 text-[11px] font-mono rounded transition-colors ${
                      selectedLetter === letter
                        ? "bg-[#15161A] text-white font-bold"
                        : hasTerms
                        ? "text-[#3F4349] hover:bg-white font-medium"
                        : "text-[#D1D5DB] cursor-not-allowed"
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </GlassPanel>

          {/* Număr rezultate */}
          <div className="flex items-center justify-between mb-4 px-1">
            <p className="text-xs font-mono text-[#676B73]">
              Afișare: <span className="font-bold text-[#15161A]">{filteredTerms.length}</span> termeni
            </p>
            {(searchQuery || selectedCategory !== "Toate" || selectedLetter) && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#3E5C76] hover:underline flex items-center gap-1"
              >
                <X size={12} /> Resetează filtrele
              </button>
            )}
          </div>

          {/* Carduri Termeni */}
          {filteredTerms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredTerms.map((t) => (
                <GlassPanel
                  key={t.id}
                  className="p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h2
                        className="text-lg font-semibold text-[#15161A] leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {t.term}
                      </h2>
                      <span className="px-2.5 py-0.5 text-[10.5px] font-medium rounded-full bg-[#ECEDF1] text-[#565A62] whitespace-nowrap border border-[#E0E2E6]">
                        {t.category}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#3E5C76] mb-3 bg-[#3E5C76]/5 p-2 rounded-[8px] border border-[#3E5C76]/10">
                      {t.shortDef}
                    </p>

                    <p className="text-xs text-[#565A62] leading-relaxed mb-4">
                      {t.simpleExplanation}
                    </p>
                  </div>

                  <div>
                    <div className="p-3 rounded-[12px] bg-white/80 border border-[#E4E6EA] text-[11.5px]">
                      <span className="font-semibold text-[#15161A] block mb-0.5">
                        💡 Exemplu practic:
                      </span>
                      <span className="text-[#676B73]">{t.example}</span>
                    </div>

                    {t.relatedTerms && t.relatedTerms.length > 0 && (
                      <div className="mt-3 flex items-center gap-1.5 text-[10.5px] font-mono text-[#9BA0A8]">
                        <Tag size={11} />
                        <span>Vezi și:</span>
                        {t.relatedTerms.map((rt) => (
                          <button
                            key={rt}
                            onClick={() => setSearchQuery(rt)}
                            className="text-[#3E5C76] hover:underline mr-1"
                          >
                            {rt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </GlassPanel>
              ))}
            </div>
          ) : (
            <GlassPanel className="p-12 text-center">
              <BookOpen size={36} className="mx-auto text-[#9BA0A8] mb-3" />
              <h3 className="text-base font-semibold text-[#15161A]">
                Nu am găsit niciun termen
              </h3>
              <p className="text-xs text-[#676B73] mt-1 mb-4">
                Încearcă să cauți alt cuvânt sau resetează filtrele aplicate.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-[10px] bg-[#15161A] text-white text-xs font-medium"
              >
                Resetează căutarea
              </button>
            </GlassPanel>
          )}
        </div>
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}