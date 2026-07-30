"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { 
  Plus, 
  X, 
  Check, 
  Minus, 
  Cpu, 
  Zap, 
  Wifi, 
  Radio, 
  Layers, 
  Gauge, 
  HelpCircle,
  ArrowLeft
} from "lucide-react";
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

// ─── Bază de date extinsă / scalabilă ──────────────────────────────────────

type Microcontroller = {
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
  bluetooth: string; // "v5.0", "v4.2", "Nu"
  interfaces: string[];
  usbNative: boolean;
  powerConsumption: string; // e.g. "~100mA (active), 5µA (deep sleep)"
  priceEstimate: string;
  recommendedFor: string;
};

const BOARDS_DATABASE: Microcontroller[] = [
  {
    id: "esp32-wroom",
    name: "ESP32 (WROOM-32)",
    family: "ESP32",
    architecture: "Xtensa Dual-Core 32-bit LX6",
    clockSpeed: "240 MHz",
    flash: "4 MB",
    ram: "520 KB",
    voltage: "3.3V",
    gpio: 25,
    adcResolution: "12-bit (18 canale)",
    dac: true,
    wifi: true,
    bluetooth: "Bluetooth 4.2 / BLE",
    interfaces: ["UART (3)", "SPI (3)", "I2C (2)", "I2S (2)", "CAN"],
    usbNative: false,
    powerConsumption: "80-240 mA (WiFi active) / 10 µA (Deep Sleep)",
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
    powerConsumption: "45 mA (fără sleep dedicat fără modiicări)",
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
    powerConsumption: "18-50 mA / 1.3 mA (Dormant)",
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
    recommendedFor: "Proiecte IoT cu MicroPython, automations, PIO flexibil.",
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

// ─── Glass container UI ───────────────────────────────────────────────────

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
          "inset 0 1px 0 rgba(255,255,255,0.9), 0 20px 40px -25px rgba(21,22,26,0.18), 0 0 0 1px rgba(21,22,26,0.04)",
      }}
    >
      {children}
    </div>
  );
}

export default function ComparePage() {
  // Selectate implicit primele 3 plăci pentru o experiență inițială bogată
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "esp32-wroom",
    "pico-w",
    "arduino-uno-r3",
  ]);

  const selectedBoards = selectedIds
    .map((id) => BOARDS_DATABASE.find((b) => b.id === id))
    .filter(Boolean) as Microcontroller[];

  const handleAddBoard = (id: string) => {
    if (selectedIds.length < 4 && !selectedIds.includes(id)) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleRemoveBoard = (id: string) => {
    if (selectedIds.length > 1) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    }
  };

  const availableToAdd = BOARDS_DATABASE.filter(
    (b) => !selectedIds.includes(b.id)
  );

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
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb & Subtitle */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#676B73] mb-4">
            <Link
              href="/resurse"
              className="hover:text-[#15161A] inline-flex items-center gap-1 transition-colors"
            >
              <ArrowLeft size={13} />
              Resurse
            </Link>
            <span>/</span>
            <span className="text-[#15161A] font-semibold">Comparație</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h1
                className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#15161A]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Comparație Microcontrolere
              </h1>
              <p className="text-sm text-[#676B73] mt-2 max-w-2xl">
                Selectează până la 4 plăci de dezvoltare și compară specificațiile
                tehnice: frecvență, memorie, periferice și arhitectură.
              </p>
            </div>

            {/* Indicator număr plăci selectate */}
            <div className="text-xs font-mono text-[#565A62] bg-[#EAECEF] px-3.5 py-2 rounded-full border border-[#DDE0E4] self-start md:self-auto">
              Selectate: <span className="font-bold text-[#15161A]">{selectedIds.length} / 4</span>
            </div>
          </div>

          {/* Selector rapid de adăugare dacă mai e loc */}
          {selectedIds.length < 4 && availableToAdd.length > 0 && (
            <div className="mb-8 p-4 rounded-[16px] bg-white/70 border border-[#E4E6EA] backdrop-blur-sm flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#565A62] mr-2 flex items-center gap-1.5">
                <Plus size={14} /> Adaugă placă:
              </span>
              {availableToAdd.map((board) => (
                <button
                  key={board.id}
                  onClick={() => handleAddBoard(board.id)}
                  className="px-3 py-1.5 rounded-[10px] bg-[#ECEDF1] hover:bg-[#15161A] hover:text-white text-xs font-medium text-[#3F4349] transition-all duration-150 shadow-sm"
                >
                  + {board.name}
                </button>
              ))}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────────
              Tabel & Carduri Responsive
              Pe Desktop: Tabel unificat
              Pe Mobile: Card-uri side-by-side / scroll orizontal curat
             ───────────────────────────────────────────────────────────────── */}

          {/* VIZUALIZARE DESKTOP (Tabel complet) */}
          <div className="hidden lg:block">
            <GlassPanel className="overflow-hidden p-2">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E4E6EA]">
                      <th className="p-4 w-52 bg-white/40 text-xs font-mono text-[#676B73] uppercase tracking-wider">
                        Specificație
                      </th>
                      {selectedBoards.map((board) => (
                        <th key={board.id} className="p-4 min-w-[220px] bg-white/60 relative">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ECEDF1] text-[#565A62]">
                                {board.family}
                              </span>
                              <h3 className="font-semibold text-[#15161A] text-base mt-1.5">
                                {board.name}
                              </h3>
                            </div>
                            {selectedIds.length > 1 && (
                              <button
                                onClick={() => handleRemoveBoard(board.id)}
                                className="p-1 rounded-full text-[#9BA0A8] hover:text-[#15161A] hover:bg-[#E2E4E8] transition-colors"
                                title="Elimină din comparație"
                              >
                                <X size={15} />
                              </button>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E4E6EA]/70 text-[13.5px]">
                    {/* Arhitectură & Frecvență */}
                    <TableRow label="Arhitectură / Core">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 font-mono text-xs text-[#2B2D31]">
                          {b.architecture}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="Frecvență Clock">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 font-semibold text-[#15161A]">
                          {b.clockSpeed}
                        </td>
                      ))}
                    </TableRow>

                    {/* Memorie */}
                    <TableRow label="Memorie Flash">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-[#3F4349]">
                          {b.flash}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="SRAM / RAM">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-[#3F4349]">
                          {b.ram}
                        </td>
                      ))}
                    </TableRow>

                    {/* Conectivitate */}
                    <TableRow label="Wi-Fi">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4">
                          {b.wifi ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-200">
                              <Check size={13} /> Da (2.4GHz)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs text-[#9BA0A8]">
                              <Minus size={13} /> Nu
                            </span>
                          )}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="Bluetooth">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-[#3F4349]">
                          {b.bluetooth !== "Nu" ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200">
                              <Check size={13} /> {b.bluetooth}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs text-[#9BA0A8]">
                              <Minus size={13} /> Nu
                            </span>
                          )}
                        </td>
                      ))}
                    </TableRow>

                    {/* I/O & Periferice */}
                    <TableRow label="Pini GPIO Utili">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 font-semibold text-[#15161A]">
                          {b.gpio} pini
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="ADC (Analog In)">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-[#3F4349]">
                          {b.adcResolution}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="DAC (Analog Out)">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-[#3F4349]">
                          {b.dac ? (
                            <span className="text-emerald-700 font-medium">Da (2 canale 8-bit)</span>
                          ) : (
                            <span className="text-[#9BA0A8]">Nu</span>
                          )}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="USB Nativ">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-[#3F4349]">
                          {b.usbNative ? (
                            <span className="text-emerald-700 font-medium">Da (CDC/HID/OTG)</span>
                          ) : (
                            <span className="text-[#9BA0A8]">Doar prin cip USB-UART</span>
                          )}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="Interfețe Comunicare">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {b.interfaces.map((i) => (
                              <span
                                key={i}
                                className="px-1.5 py-0.5 text-[11px] font-mono rounded bg-white border border-[#E0E2E6] text-[#565A62]"
                              >
                                {i}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </TableRow>

                    {/* Tensiune & Consum */}
                    <TableRow label="Tensiune Logică">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 font-mono font-medium text-[#15161A]">
                          {b.voltage}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="Consum Estimativ">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-xs text-[#565A62]">
                          {b.powerConsumption}
                        </td>
                      ))}
                    </TableRow>

                    <TableRow label="Preț Orientativ">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 font-semibold text-[#15161A]">
                          {b.priceEstimate}
                        </td>
                      ))}
                    </TableRow>

                    {/* Recomandat pentru */}
                    <TableRow label="Recomandat Pentru">
                      {selectedBoards.map((b) => (
                        <td key={b.id} className="p-4 text-xs text-[#565A62] leading-relaxed">
                          {b.recommendedFor}
                        </td>
                      ))}
                    </TableRow>
                  </tbody>
                </table>
              </div>
            </GlassPanel>
          </div>

          {/* VIZUALIZARE MOBILE & TABLETĂ (Card-uri Orizontale Scrollabile / Stack) */}
          <div className="block lg:hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedBoards.map((b) => (
                <GlassPanel key={b.id} className="p-5 flex flex-col justify-between">
                  <div>
                    {/* Header Card */}
                    <div className="flex items-start justify-between pb-3 mb-4 border-b border-[#E4E6EA]">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ECEDF1] text-[#565A62]">
                          {b.family}
                        </span>
                        <h3 className="font-semibold text-[#15161A] text-lg mt-1">
                          {b.name}
                        </h3>
                      </div>
                      {selectedIds.length > 1 && (
                        <button
                          onClick={() => handleRemoveBoard(b.id)}
                          className="p-1 rounded-full text-[#9BA0A8] hover:text-[#15161A]"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>

                    {/* Specificatii în card */}
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-[#676B73]">Frecvență Clock:</span>
                        <span className="font-semibold text-[#15161A]">{b.clockSpeed}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-[#676B73]">Arhitectură:</span>
                        <span className="font-mono text-[11px] text-right">{b.architecture}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-[#676B73]">Flash / RAM:</span>
                        <span className="font-medium">{b.flash} / {b.ram}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-[#676B73]">Tensiune Logică:</span>
                        <span className="font-mono font-bold">{b.voltage}</span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-[#676B73]">Wi-Fi / BT:</span>
                        <span>
                          {b.wifi ? "Wi-Fi" : "Fără Wi-Fi"} · {b.bluetooth}
                        </span>
                      </div>

                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-[#676B73]">Pini GPIO:</span>
                        <span className="font-semibold">{b.gpio} pini</span>
                      </div>

                      <div className="py-1">
                        <span className="text-[#676B73] block mb-1">Interfețe:</span>
                        <div className="flex flex-wrap gap-1">
                          {b.interfaces.map((i) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-white border border-[#E0E2E6] text-[#565A62]"
                            >
                              {i}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-black/5">
                        <span className="text-[#676B73] block mb-1">Recomandare:</span>
                        <p className="text-[11.5px] text-[#3F4349] leading-relaxed">
                          {b.recommendedFor}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E4E6EA] flex justify-between items-center text-xs">
                    <span className="text-[#676B73]">Preț estimat:</span>
                    <span className="font-bold text-[#15161A] text-sm">{b.priceEstimate}</span>
                  </div>
                </GlassPanel>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}

// ─── Helper Row pentru tabel ──────────────────────────────────────────────

function TableRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <tr className="hover:bg-white/30 transition-colors">
      <td className="p-4 font-medium text-xs text-[#565A62] bg-white/20">
        {label}
      </td>
      {children}
    </tr>
  );
}