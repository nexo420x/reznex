import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Comparație Plăci de Dezvoltare & Microcontrolere | ESP32 vs Arduino vs STM32",
  description: "Compară specificațiile tehnice, consumul de energie, performanța și prețul pentru cele mai populare plăci de dezvoltare: Arduino, ESP32, Raspberry Pi Pico, STM32 și altele.",
  keywords: [
    "comparatie placi de dezvoltare",
    "esp32 vs arduino",
    "esp32 vs raspberry pi pico",
    "comparatie microcontrolere",
    "procesoare embedded",
    "placi electronica comparatie",
    "specs esp32 arduino"
  ],
  openGraph: {
    title: "Comparație Plăci de Dezvoltare & Microcontrolere",
    description: "Analiză comparativă directă între specificațiile tehnice ale celor mai folosite plăci din lumea makerilor.",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comparație Plăci de Dezvoltare",
    description: "Alege placa potrivită pentru proiectul tău: comparație specs, pini, Wi-Fi, Bluetooth și preț.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/compare", romanianMetadata);
}


export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}