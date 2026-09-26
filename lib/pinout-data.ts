export type BoardType = "esp32" | "arduino-nano" | "pico";

export type PinCategory =
  | "power"
  | "gnd"
  | "adc"
  | "i2c"
  | "spi"
  | "uart"
  | "gpio"
  | "input-only"
  | "strapping"
  | "pwm";

export interface PinData {
  pinNumber: number;
  label: string;
  gpio?: string | number;
  types: PinCategory[];
  simpleTitle: string;
  description: string;
  warning?: string;
  codeSnippet?: string;
}

export interface BoardData {
  id: BoardType;
  name: string;
  subTitle: string;
  chip: string;
  voltage: string;
  pinCount: number;
  description: string;
  warningNotice: string;
  pins: {
    left: PinData[];
    right: PinData[];
  };
}

/* ----------------------------------------------------------------------- */
/*  Database Plăci                                                         */
/* ----------------------------------------------------------------------- */
export const BOARDS: Record<BoardType, BoardData> = {
  esp32: {
    id: "esp32",
    name: "ESP32 DevKit v1",
    subTitle: "Placă IoT cu Wi-Fi & Bluetooth (30 pini)",
    chip: "ESP-WROOM-32",
    voltage: "3.3V",
    pinCount: 30,
    description:
      "Placă excelentă pentru proiecte conectate la internet. Atenție: lucrează strict la 3.3V pe pinii de date.",
    warningNotice:
      "Aplicarea unei tensiuni de 5V direct pe pini poate distruge placa. Folosește un convertor de nivel logic (logic level shifter).",
    pins: {
      left: [
        {
          pinNumber: 1,
          label: "EN (RST)",
          types: ["power"],
          simpleTitle: "Pin de Resetare Hard",
          description:
            "Pornire/Repornire placă. Dacă îl legi scurt la masă (GND), plăcuța repornește codul de la capăt.",
        },
        {
          pinNumber: 2,
          label: "VP (GPIO 36)",
          gpio: 36,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Analogică / Doar Citire",
          description:
            "Pin dedicat pentru citirea senzorilor analogici (ex: senzor de lumină, potențiometru). Măsoară tensiuni între 0V și 3.3V.",
          warning: "Acest pin este strict INPUT ONLY! Nu îl poți folosi ca ieșire.",
        },
        {
          pinNumber: 3,
          label: "VN (GPIO 39)",
          gpio: 39,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Analogică / Doar Citire",
          description:
            "Ideal pentru citirea semnalelor de la senzori analogici. Face parte din blocul ADC1.",
          warning: "Strict INPUT ONLY (Doar intrare de date).",
        },
        {
          pinNumber: 4,
          label: "GPIO 34",
          gpio: 34,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Digitală sau Analogică",
          description: "Folosit pentru a citi starea unui buton sau semnalul unui senzor.",
          warning: "Strict INPUT ONLY!",
        },
        {
          pinNumber: 5,
          label: "GPIO 35",
          gpio: 35,
          types: ["input-only", "adc"],
          simpleTitle: "Intrare Digitală sau Analogică",
          description: "Pin folosit pentru citirea filtrelor sau senzorilor analogici.",
          warning: "Strict INPUT ONLY!",
        },
        {
          pinNumber: 6,
          label: "GPIO 32",
          gpio: 32,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital Complet (Intrare/Ieșire)",
          description:
            "Pin universal foarte flexibil. Poate aprinde LED-uri, comanda relee, citi senzori sau genera semnale PWM.",
          codeSnippet: "pinMode(32, OUTPUT);\ndigitalWrite(32, HIGH);",
        },
        {
          pinNumber: 7,
          label: "GPIO 33",
          gpio: 33,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital Complet",
          description:
            "Pin universal flexibil. Suportă ieșire digitală, intrare analogică și control PWM.",
          codeSnippet: "pinMode(33, OUTPUT);",
        },
        {
          pinNumber: 8,
          label: "GPIO 25",
          gpio: 25,
          types: ["gpio", "adc"],
          simpleTitle: "Ieșire Analogică Reală (DAC1)",
          description:
            "Convertor Digital-Analog (DAC). Poate genera o tensiune variabilă reală între 0V și 3.3V.",
          codeSnippet: "dacWrite(25, 128);",
        },
        {
          pinNumber: 9,
          label: "GPIO 26",
          gpio: 26,
          types: ["gpio", "adc"],
          simpleTitle: "Ieșire Analogică Reală (DAC2)",
          description: "Al doilea canal DAC de pe ESP32.",
        },
        {
          pinNumber: 10,
          label: "GPIO 27",
          gpio: 27,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital General",
          description: "Excelent pentru orice utilizare generală: comutare relee, comunicare sau senzori.",
        },
        {
          pinNumber: 11,
          label: "GPIO 14",
          gpio: 14,
          types: ["gpio", "spi", "strapping"],
          simpleTitle: "Interfață SPI (SCK) / Strapping",
          description: "Pin folosit ca ceas (CLK) în comunicarea cu ecrane sau carduri SD.",
        },
        {
          pinNumber: 12,
          label: "GPIO 12",
          gpio: 12,
          types: ["gpio", "spi", "strapping"],
          simpleTitle: "Interfață SPI (MISO) / Pin Boot",
          description: "Linie de date SPI pentru citire carduri SD.",
          warning: "Dacă este tras la 3.3V la pornire, ESP32 nu va bota!",
        },
        {
          pinNumber: 13,
          label: "GPIO 13",
          gpio: 13,
          types: ["gpio", "spi"],
          simpleTitle: "Interfață SPI (MOSI)",
          description: "Linie de trimitere date SPI către periferice.",
        },
        {
          pinNumber: 14,
          label: "GND",
          types: ["gnd"],
          simpleTitle: "Masa Circuitului (0V)",
          description: "Punctul de referință 0V.",
        },
        {
          pinNumber: 15,
          label: "VIN (5V)",
          types: ["power"],
          simpleTitle: "Intrare Alimentare Externă (5V)",
          description: "Pin pentru alimentarea plăcii de la o sursă de 5V externă.",
        },
      ],
      right: [
        {
          pinNumber: 16,
          label: "3V3",
          types: ["power"],
          simpleTitle: "Ieșire Tensiune Curată 3.3V",
          description: "Furnizează 3.3V stabilizat de la regulatorul intern pentru senzori.",
        },
        {
          pinNumber: 17,
          label: "GND",
          types: ["gnd"],
          simpleTitle: "Masa Circuitului (0V)",
          description: "Al doilea pin de masă.",
        },
        {
          pinNumber: 18,
          label: "GPIO 15",
          gpio: 15,
          types: ["gpio", "strapping"],
          simpleTitle: "Pin Strapping / Ieșire PWM",
          description: "Pin general folosit și ca linia Chip Select la SPI.",
        },
        {
          pinNumber: 19,
          label: "GPIO 2",
          gpio: 2,
          types: ["gpio", "strapping"],
          simpleTitle: "LED Integrat Albastru",
          description: "Legat la LED-ul albastru încorporat pe placă.",
        },
        {
          pinNumber: 20,
          label: "GPIO 4",
          gpio: 4,
          types: ["gpio", "adc", "pwm"],
          simpleTitle: "Pin Digital General",
          description: "Pin general foarte sigur de utilizat.",
        },
        {
          pinNumber: 21,
          label: "GPIO 16",
          gpio: 16,
          types: ["gpio", "uart"],
          simpleTitle: "Comunicație Serială UART2 (RX)",
          description: "Recepție date seriale de la module externe (GPS, Bluetooth).",
        },
        {
          pinNumber: 22,
          label: "GPIO 17",
          gpio: 17,
          types: ["gpio", "uart"],
          simpleTitle: "Comunicație Serială UART2 (TX)",
          description: "Transmisie date seriale.",
        },
        {
          pinNumber: 23,
          label: "GPIO 5",
          gpio: 5,
          types: ["gpio", "spi", "strapping"],
          simpleTitle: "SPI Chip Select (CS)",
          description: "Selectează perifericul activ SPI.",
        },
        {
          pinNumber: 24,
          label: "GPIO 18",
          gpio: 18,
          types: ["gpio", "spi"],
          simpleTitle: "SPI Clock (VSPI SCK)",
          description: "Semnalul de ceas pentru SPI.",
        },
        {
          pinNumber: 25,
          label: "GPIO 19",
          gpio: 19,
          types: ["gpio", "spi"],
          simpleTitle: "SPI MISO (VSPI)",
          description: "Primește date de la componente SPI.",
        },
        {
          pinNumber: 26,
          label: "GPIO 21",
          gpio: 21,
          types: ["gpio", "i2c"],
          simpleTitle: "Magistrală I2C - SDA (Date)",
          description: "Linie de date pentru senzori și afișaje I2C.",
          codeSnippet: "#include <Wire.h>\nWire.begin(21, 22);",
        },
        {
          pinNumber: 27,
          label: "GPIO 3 (RX0)",
          gpio: 3,
          types: ["uart"],
          simpleTitle: "Port USB Serial (Recepție)",
          description: "Pinul prin care calculatorul trimite date prin USB.",
        },
        {
          pinNumber: 28,
          label: "GPIO 1 (TX0)",
          gpio: 1,
          types: ["uart"],
          simpleTitle: "Port USB Serial (Transmisie)",
          description: "Pinul prin care plăcuța trimite mesaje la PC.",
        },
        {
          pinNumber: 29,
          label: "GPIO 22",
          gpio: 22,
          types: ["gpio", "i2c"],
          simpleTitle: "Magistrală I2C - SCL (Ceas)",
          description: "Semnalul de sincronizare pentru senzori I2C.",
          codeSnippet: "#include <Wire.h>\nWire.begin(21, 22);",
        },
        {
          pinNumber: 30,
          label: "GPIO 23",
          gpio: 23,
          types: ["gpio", "spi"],
          simpleTitle: "SPI MOSI (VSPI)",
          description: "Trimite date către ecran sau alte module SPI.",
        },
      ],
    },
  },

  "arduino-nano": {
    id: "arduino-nano",
    name: "Arduino Nano v3",
    subTitle: "Clasicul microcontroler pe 5V",
    chip: "ATmega328P",
    voltage: "5V Tensiune Logică",
    pinCount: 30,
    description: "Ușor de utilizat și robust. Lucrează la nivel logic de 5V.",
    warningNotice: "Tensiune Logică 5V! Senzorii de 3.3V necesită convertoare de nivel.",
    pins: {
      left: [
        { pinNumber: 1, label: "D13 (SCK)", gpio: 13, types: ["gpio", "spi", "pwm"], simpleTitle: "Pin Digital 13 & LED", description: "Legat la LED-ul integrat." },
        { pinNumber: 2, label: "3V3", types: ["power"], simpleTitle: "Ieșire Auxiliară 3.3V", description: "Furnizează un curent redus de 3.3V." },
        { pinNumber: 3, label: "AREF", types: ["power"], simpleTitle: "Referință Tensiune", description: "Referință pentru ADC." },
        { pinNumber: 4, label: "A0", gpio: "A0", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 0", description: "Măsoară 0-5V." },
        { pinNumber: 5, label: "A1", gpio: "A1", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 1", description: "Citire senzori." },
        { pinNumber: 6, label: "A2", gpio: "A2", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 2", description: "Intrare analogică/digitală." },
        { pinNumber: 7, label: "A3", gpio: "A3", types: ["gpio", "adc"], simpleTitle: "Intrare Analogică 3", description: "Intrare analogică/digitală." },
        { pinNumber: 8, label: "A4 (SDA)", gpio: "A4", types: ["gpio", "adc", "i2c"], simpleTitle: "I2C SDA / Analog 4", description: "Linie date I2C." },
        { pinNumber: 9, label: "A5 (SCL)", gpio: "A5", types: ["gpio", "adc", "i2c"], simpleTitle: "I2C SCL / Analog 5", description: "Linie ceas I2C." },
        { pinNumber: 10, label: "A6", gpio: "A6", types: ["input-only", "adc"], simpleTitle: "DOAR Intrare Analog 6", description: "Nu poate fi ieșire!" },
        { pinNumber: 11, label: "A7", gpio: "A7", types: ["input-only", "adc"], simpleTitle: "DOAR Intrare Analog 7", description: "Nu poate fi ieșire!" },
        { pinNumber: 12, label: "5V", types: ["power"], simpleTitle: "Alimentare 5V", description: "Linia principală de 5V." },
        { pinNumber: 13, label: "RST", types: ["power"], simpleTitle: "Pin Reset", description: "Resetează placa." },
        { pinNumber: 14, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 15, label: "VIN", types: ["power"], simpleTitle: "Intrare Baterie 7-12V", description: "Alimentare externă." },
      ],
      right: [
        { pinNumber: 16, label: "TX (D1)", gpio: 1, types: ["uart"], simpleTitle: "Serial TX", description: "Transmisie date." },
        { pinNumber: 17, label: "RX (D0)", gpio: 0, types: ["uart"], simpleTitle: "Serial RX", description: "Recepție date." },
        { pinNumber: 18, label: "RST", types: ["power"], simpleTitle: "Pin Reset", description: "Resetare." },
        { pinNumber: 19, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 20, label: "D2", gpio: 2, types: ["gpio"], simpleTitle: "Digital I/O (INT0)", description: "Întrerupere hardware." },
        { pinNumber: 21, label: "D3 (~PWM)", gpio: 3, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Control viteză/lumină." },
        { pinNumber: 22, label: "D4", gpio: 4, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 23, label: "D5 (~PWM)", gpio: 5, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Ieșire PWM." },
        { pinNumber: 24, label: "D6 (~PWM)", gpio: 6, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Ieșire PWM." },
        { pinNumber: 25, label: "D7", gpio: 7, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 26, label: "D8", gpio: 8, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 27, label: "D9 (~PWM)", gpio: 9, types: ["gpio", "pwm"], simpleTitle: "Digital + PWM", description: "Servomotoare." },
        { pinNumber: 28, label: "D10 (~PWM)", gpio: 10, types: ["gpio", "pwm", "spi"], simpleTitle: "Digital + SPI CS", description: "Chip Select SPI." },
        { pinNumber: 29, label: "D11 (~PWM)", gpio: 11, types: ["gpio", "pwm", "spi"], simpleTitle: "Digital + SPI MOSI", description: "Date SPI." },
        { pinNumber: 30, label: "D12", gpio: 12, types: ["gpio", "spi"], simpleTitle: "Digital + SPI MISO", description: "Recepție SPI." },
      ],
    },
  },

  pico: {
    id: "pico",
    name: "Raspberry Pi Pico",
    subTitle: "Cip RP2040 Dual-Core (40 pini)",
    chip: "RP2040",
    voltage: "3.3V Tensiune Logică",
    pinCount: 40,
    description: "Foarte rapid și flexibil.",
    warningNotice: "Tensiune 3.3V! Conectarea semnalelor de 5V va distruge cipul.",
    pins: {
      left: [
        { pinNumber: 1, label: "GP0", gpio: 0, types: ["gpio", "i2c", "uart", "pwm"], simpleTitle: "Pin Multifuncțional", description: "UART0 TX / I2C0 SDA." },
        { pinNumber: 2, label: "GP1", gpio: 1, types: ["gpio", "i2c", "uart", "pwm"], simpleTitle: "Pin Multifuncțional", description: "UART0 RX / I2C0 SCL." },
        { pinNumber: 3, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 4, label: "GP2", gpio: 2, types: ["gpio", "spi", "i2c", "pwm"], simpleTitle: "Digital / SPI0 SCK", description: "Ceas SPI." },
        { pinNumber: 5, label: "GP3", gpio: 3, types: ["gpio", "spi", "i2c", "pwm"], simpleTitle: "Digital / SPI0 TX", description: "Date SPI." },
        { pinNumber: 6, label: "GP4", gpio: 4, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C0 SDA", description: "Date I2C." },
        { pinNumber: 7, label: "GP5", gpio: 5, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C0 SCL", description: "Ceas I2C." },
        { pinNumber: 8, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 9, label: "GP6", gpio: 6, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C1 SDA", description: "I2C secundar." },
        { pinNumber: 10, label: "GP7", gpio: 7, types: ["gpio", "i2c", "pwm"], simpleTitle: "Digital / I2C1 SCL", description: "Ceas I2C secundar." },
        { pinNumber: 11, label: "GP8", gpio: 8, types: ["gpio", "uart"], simpleTitle: "UART1 TX", description: "Serial 1 TX." },
        { pinNumber: 12, label: "GP9", gpio: 9, types: ["gpio", "uart"], simpleTitle: "UART1 RX", description: "Serial 1 RX." },
        { pinNumber: 13, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 14, label: "GP10", gpio: 10, types: ["gpio", "spi"], simpleTitle: "SPI1 SCK", description: "Ceas SPI1." },
        { pinNumber: 15, label: "GP11", gpio: 11, types: ["gpio", "spi"], simpleTitle: "SPI1 TX", description: "Date SPI1." },
        { pinNumber: 16, label: "GP12", gpio: 12, types: ["gpio", "spi"], simpleTitle: "SPI1 RX", description: "Recepție SPI1." },
        { pinNumber: 17, label: "GP13", gpio: 13, types: ["gpio", "spi"], simpleTitle: "SPI1 CS", description: "CS SPI1." },
        { pinNumber: 18, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 19, label: "GP14", gpio: 14, types: ["gpio", "pwm"], simpleTitle: "Digital / PWM", description: "Ieșire PWM." },
        { pinNumber: 20, label: "GP15", gpio: 15, types: ["gpio", "pwm"], simpleTitle: "Digital / PWM", description: "Ieșire PWM." },
      ],
      right: [
        { pinNumber: 21, label: "GP16", gpio: 16, types: ["gpio", "spi"], simpleTitle: "SPI0 RX", description: "Recepție SPI0." },
        { pinNumber: 22, label: "GP17", gpio: 17, types: ["gpio", "spi"], simpleTitle: "SPI0 CS", description: "CS SPI0." },
        { pinNumber: 23, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 24, label: "GP18", gpio: 18, types: ["gpio", "spi"], simpleTitle: "SPI0 SCK", description: "Ceas SPI0." },
        { pinNumber: 25, label: "GP19", gpio: 19, types: ["gpio", "spi"], simpleTitle: "SPI0 TX", description: "Date SPI0." },
        { pinNumber: 26, label: "GP20", gpio: 20, types: ["gpio", "i2c"], simpleTitle: "I2C0 SDA", description: "Date I2C." },
        { pinNumber: 27, label: "GP21", gpio: 21, types: ["gpio", "i2c"], simpleTitle: "I2C0 SCL", description: "Ceas I2C." },
        { pinNumber: 28, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 29, label: "GP22", gpio: 22, types: ["gpio"], simpleTitle: "Digital I/O", description: "Pin general." },
        { pinNumber: 30, label: "RUN", gpio: "RUN", types: ["power"], simpleTitle: "Pin Reset", description: "Reset RP2040." },
        { pinNumber: 31, label: "GP26 (ADC0)", gpio: 26, types: ["gpio", "adc"], simpleTitle: "Intrare Analog ADC0", description: "Măsurare analogică." },
        { pinNumber: 32, label: "GP27 (ADC1)", gpio: 27, types: ["gpio", "adc"], simpleTitle: "Intrare Analog ADC1", description: "Măsurare analogică." },
        { pinNumber: 33, label: "AGND", types: ["gnd"], simpleTitle: "Masă Analogică", description: "Masă curată senzori." },
        { pinNumber: 34, label: "GP28 (ADC2)", gpio: 28, types: ["gpio", "adc"], simpleTitle: "Intrare Analog ADC2", description: "Măsurare analogică." },
        { pinNumber: 35, label: "ADC_VREF", types: ["power"], simpleTitle: "Referință ADC", description: "Referință tensiune." },
        { pinNumber: 36, label: "3V3_OUT", types: ["power"], simpleTitle: "Ieșire 3.3V", description: "Sursă 3.3V." },
        { pinNumber: 37, label: "3V3_EN", types: ["power"], simpleTitle: "Activare Regulator", description: "Control alimentare." },
        { pinNumber: 38, label: "GND", types: ["gnd"], simpleTitle: "Masa (0V)", description: "Masa." },
        { pinNumber: 39, label: "VSYS", types: ["power"], simpleTitle: "Alimentare 1.8-5.5V", description: "Intrare baterie." },
        { pinNumber: 40, label: "VBUS", types: ["power"], simpleTitle: "Tensiune USB (5V)", description: "Alimentare USB." },
      ],
    },
  },
};

/* Culori Luminoase pentru Categorii */
