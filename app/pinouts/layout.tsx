import type { Metadata } from "next";
import { cookies } from "next/headers";

const romanianMetadata: Metadata = {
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value;
  if (locale !== "en") return romanianMetadata;

  return {
    title: "Interactive Pinouts & Development Board Diagrams | Reznex",
    description: "Explore interactive pin diagrams for Arduino, ESP32, Raspberry Pi Pico, and other popular boards. Quickly identify ADC, PWM, I2C, and SPI pins.",
    keywords: ["pinouts", "Arduino pinout", "ESP32 pinout", "development board pins", "GPIO", "electronics"],
    openGraph: {
      title: "Interactive Pinouts & Development Board Diagrams",
      description: "Interactive diagrams and practical reference information for microcontroller pins.",
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: "Interactive Pinouts & Board Diagrams",
      description: "Quickly look up pin functions for ESP32, Arduino, Raspberry Pi Pico, and more.",
    },
  };
}

export default function PinoutsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
