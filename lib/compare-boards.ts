export type Microcontroller = {
  id: string;
  name: string;
  family: string;
  architecture: string;
  clockSpeed: string;
  flash: string;
  ram: string;
  voltage: string;
  gpio: number;
  adcResolution: string;
  dac: boolean;
  wifi: boolean;
  bluetooth: string;
  interfaces: string[];
  usbNative: boolean;
  powerConsumption: string;
  priceEstimate: string;
  recommendedFor: string;
};

export const BOARDS_DATABASE: Microcontroller[] = [
  {
    id: "esp32-wroom",
    name: "ESP32 DevKitC V4 (ESP-WROOM-32)",
    family: "ESP32",
    architecture: "Xtensa Dual-Core 32-bit LX6",
    clockSpeed: "240 MHz",
    flash: "4 MB",
    ram: "520 KB",
    voltage: "3.3V",
    gpio: 26,
    adcResolution: "12-bit (18 canale; ADC2 indisponibil cu Wi-Fi activ)",
    dac: true,
    wifi: true,
    bluetooth: "Bluetooth 4.2 / BLE",
    interfaces: ["UART (3)", "SPI (2 utilizabile)", "I2C (2)", "I2S (2)", "TWAI (necesită transceiver CAN extern)"],
    usbNative: false,
    powerConsumption: "Variază cu Wi-Fi, sarcina și alimentarea; nu există o valoare fixă.",
    priceEstimate: "~25 - 45 lei",
    recommendedFor: "Proiecte IoT, conectivitate Wi-Fi/BT, servere web locale.",
  },
  {
    id: "esp32-s3",
    name: "ESP32-S3",
    family: "ESP32",
    architecture: "Xtensa Dual-Core 32-bit LX7 (cu instrucțiuni AI)",
    clockSpeed: "240 MHz",
    flash: "8 MB / 16 MB",
    ram: "512 KB SRAM + PSRAM",
    voltage: "3.3V",
    gpio: 45,
    adcResolution: "12-bit (20 canale)",
    dac: false,
    wifi: true,
    bluetooth: "Bluetooth 5.0 / BLE",
    interfaces: ["UART (3)", "SPI (4)", "I2C (2)", "I2S (2)", "USB OTG"],
    usbNative: true,
    powerConsumption: "90-240 mA / 7 µA (Deep Sleep)",
    priceEstimate: "~35 - 50 lei",
    recommendedFor: "Proiecte AI/Camera, interfețe grafice, USB nativ, IoT avansat.",
  },
  {
    id: "arduino-uno-r3",
    name: "Arduino Uno R3",
    family: "AVR",
    architecture: "ATmega328P 8-bit",
    clockSpeed: "16 MHz",
    flash: "32 KB",
    ram: "2 KB",
    voltage: "5V",
    gpio: 14,
    adcResolution: "10-bit (6 canale)",
    dac: false,
    wifi: false,
    bluetooth: "Nu",
    interfaces: ["UART (1)", "SPI (1)", "I2C (1)"],
    usbNative: false,
    powerConsumption: "Variază după revizia plăcii și periferice; nu există o valoare fixă.",
    priceEstimate: "~30 - 60 lei",
    recommendedFor: "Începători, învățat electronică de bază, prototipare rapidă 5V.",
  },
  {
    id: "pico-rp2040",
    name: "Raspberry Pi Pico",
    family: "RP2040",
    architecture: "Dual-core ARM Cortex-M0+",
    clockSpeed: "133 MHz",
    flash: "2 MB",
    ram: "264 KB",
    voltage: "3.3V",
    gpio: 26,
    adcResolution: "12-bit (3 canale)",
    dac: false,
    wifi: false,
    bluetooth: "Nu",
    interfaces: ["UART (2)", "SPI (2)", "I2C (2)", "PIO (8 stări)"],
    usbNative: true,
    powerConsumption: "Variază cu sarcina și alimentarea; nu există o valoare fixă.",
    priceEstimate: "~20 - 30 lei",
    recommendedFor: "Proiecte cu emulare de protocoale (PIO), MicroPython/C++, calcule rapide.",
  },
  {
    id: "pico-w",
    name: "Raspberry Pi Pico W",
    family: "RP2040",
    architecture: "Dual-core ARM Cortex-M0+",
    clockSpeed: "133 MHz",
    flash: "2 MB",
    ram: "264 KB",
    voltage: "3.3V",
    gpio: 26,
    adcResolution: "12-bit (3 canale)",
    dac: false,
    wifi: true,
    bluetooth: "Bluetooth 5.2 / BLE",
    interfaces: ["UART (2)", "SPI (2)", "I2C (2)", "PIO (8 stări)"],
    usbNative: true,
    powerConsumption: "30-90 mA (Wi-Fi active)",
    priceEstimate: "~35 - 45 lei",
    recommendedFor: "Proiecte IoT cu MicroPython, automatizări, PIO flexibil.",
  },
  {
    id: "stm32-bluepill",
    name: "STM32F103C8T6 (Blue Pill)",
    family: "STM32",
    architecture: "ARM Cortex-M3 32-bit",
    clockSpeed: "72 MHz",
    flash: "64 KB",
    ram: "20 KB",
    voltage: "3.3V",
    gpio: 37,
    adcResolution: "12-bit (10 canale)",
    dac: false,
    wifi: false,
    bluetooth: "Nu",
    interfaces: ["UART (3)", "SPI (2)", "I2C (2)", "CAN (1)", "USB 2.0"],
    usbNative: true,
    powerConsumption: "30-50 mA / 20 µA (Stop Mode)",
    priceEstimate: "~18 - 25 lei",
    recommendedFor: "Proiecte industriale, învățat RTOS, performanță procesor la preț mic.",
  },
];

