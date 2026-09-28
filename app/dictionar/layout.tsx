import type { Metadata } from "next";
import { cookies } from "next/headers";

const romanianMetadata: Metadata = {
  title: "Dicționar de Electronică & Embedded | Concepte & Termeni Tehnici",
  description: "Glosar complet și pe înțelesul tuturor pentru concepte de electronică și programare embedded: PWM, I2C, SPI, ADC, MOSFET, BMS, RTOS și multe altele.",
  keywords: [
    "dictionar electronica",
    "termeni embedded",
    "glosar electronica",
    "ce este pwm",
    "protocol i2c",
    "spi vs i2c",
    "concepte hardware",
    "microcontrolere"
  ],
  openGraph: {
    title: "Dicționar de Electronică & Embedded",
    description: "Explicații simple, fără jargon inutil, pentru cele mai utilizate concepte, protocoale și componente.",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dicționar de Electronică & Embedded",
    description: "Află rapid ce înseamnă cei mai folosiți termeni din lumea makerilor și microcontrolerelor.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value;
  if (locale !== "en") return romanianMetadata;

  return {
    title: "Electronics & Embedded Systems Glossary | Reznex",
    description: "A clear, practical glossary of electronics, embedded programming, and cybersecurity terms, including PWM, I2C, SPI, ADC, MOSFET, BMS, and RTOS.",
    keywords: ["electronics glossary", "embedded systems terms", "electronics dictionary", "PWM", "I2C protocol", "SPI vs I2C", "hardware concepts", "microcontrollers"],
    openGraph: {
      title: "Electronics & Embedded Systems Glossary",
      description: "Plain-English explanations of widely used electronics concepts, protocols, and components.",
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: "Electronics & Embedded Systems Glossary",
      description: "Quick explanations of key terms used by makers and microcontroller developers.",
    },
  };
}

export default function DictionarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
