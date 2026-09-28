import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Reznex CLI în Terminal | npx reznex — Unealtă Oficială pentru Makeri",
  description:
    "Descoperă Reznex CLI oficial. Rulează `npx reznex` direct în terminalul tău pentru diagrame pinout hardware (ESP32, Arduino, Pico), calculatoare de antene radio și sincronizare cont.",
  keywords: [
    "reznex cli",
    "npx reznex",
    "pinout terminal esp32",
    "arduino terminal tool",
    "radioamatori ancom terminal",
    "calculator antena dipol cli",
    "maker cli tool romania",
    "hardware pinout terminal",
  ],
  alternates: {
    canonical: "https://www.reznex.ro/terminal",
  },
  openGraph: {
    title: "Reznex CLI | npx reznex — Terminalul Oficial al Makerilor",
    description:
      "Rulează `npx reznex` direct în CMD, PowerShell sau Bash. Diagrame pinout, calculatoare RF și sincronizare cont.",
    url: "https://www.reznex.ro/terminal",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
    images: [
      {
        url: "https://www.reznex.ro/og-image.png",
        width: 1200,
        height: 630,
        alt: "Reznex CLI Terminal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reznex CLI | npx reznex — Terminalul Oficial al Makerilor",
    description:
      "Diagrame pinouts hardware, calculatoare de antene și sincronizare cont direct din terminal.",
    images: ["https://www.reznex.ro/og-image.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/terminal", romanianMetadata);
}


export default function TerminalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

