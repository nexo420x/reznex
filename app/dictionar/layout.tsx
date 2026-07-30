import type { Metadata } from "next";

export const metadata: Metadata = {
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

export default function DictionarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}