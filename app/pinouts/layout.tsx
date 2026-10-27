import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Pinout ESP32 și Diagrame de Conectare Arduino | Reznex",
  description: "Consultă diagrame interactive de pinout pentru ESP32, Arduino și Raspberry Pi Pico. Identifică pinii GPIO, alimentarea, GND, ADC, PWM, I2C, SPI și UART și verifică avertismentele înainte de conectare.",
  keywords: ["ESP32 pinout", "pinout ESP32 diagramă", "schemă conectare ESP32", "pinout Arduino", "GPIO ESP32", "pini I2C SPI"],
  alternates: { canonical: "/pinouts" },
  openGraph: {
    title: "Pinout ESP32: GPIO, ADC, I2C și SPI | Reznex",
    description: "Diagramă interactivă pentru identificarea pinilor ESP32 și a funcțiilor lor înainte de conectarea componentelor.",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinout ESP32 și Diagrame de Conectare | Reznex",
    description: "Identifică GPIO, alimentare, GND, ADC, I2C și SPI pentru plăcile de dezvoltare populare.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pinouts", romanianMetadata);
}

export default function PinoutsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
