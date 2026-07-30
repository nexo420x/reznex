import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid Pinouts & Diagrame Plăci de Dezvoltare | Dicționar Maker",
  description: "Explorează diagrame interactive de pini (pinouts) pentru Arduino, ESP32, Raspberry Pi Pico și alte plăci populare. Identifică rapid pinii ADC, PWM, I2C și SPI.",
  keywords: ["pinouts", "arduino pinout", "esp32 pinout", "pini plăci de dezvoltare", "gpio", "electronică"],
  openGraph: {
    title: "Ghid Pinouts & Diagrame Plăci de Dezvoltare",
    description: "Diagrame interactive și documentație completă pentru pini plăci microcontroller.",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghid Pinouts & Diagrame Plăci",
    description: "Află rapid funcțiile pinilor pentru ESP32, Arduino și altele.",
  },
};

export default function PinoutsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}