import type { Metadata } from "next";
import { cookies } from "next/headers";

const romanianMetadata: Metadata = {
  title: "Registru Public de Verificare & Autentificare Hash | Reznex Network",
  description:
    "Verifică autenticitatea și integritatea portofoliilor tehnice și documentelor oficiale emise de Reznex Network. Introdu codul de verificare sau ID-ul unic.",
  keywords: [
    "Reznex verify",
    "Verificare portofoliu",
    "Registru public Reznex",
    "Autentificare documente hardware",
    "Verificare hash PDF",
    "Reznex engineering network",
  ],
  authors: [{ name: "Reznex Network" }],
  creator: "Reznex Network",
  publisher: "Reznex Network",
  alternates: {
    canonical: "https://www.reznex.ro/verify",
  },
  openGraph: {
    title: "Registru Public de Verificare | Reznex Network",
    description:
      "Sistem public pentru validarea și verificarea documentelor și portofoliilor de inginerie Reznex.",
    url: "https://reznex.ro/verify",
    siteName: "Reznex Network",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Registru Public de Verificare | Reznex Network",
    description:
      "Sistem public de autentificare a portofoliilor și certificatelor emise de Reznex.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const englishMetadata: Metadata = {
  title: "Public Verification Registry & Hash Authentication | Reznex Network",
  description: "Verify the authenticity and integrity of technical portfolios and documents issued by Reznex Network. Enter a verification code or unique ID.",
  keywords: ["Reznex verification", "portfolio verification", "public Reznex registry", "hardware document authentication", "PDF hash verification", "Reznex engineering network"],
  authors: [{ name: "Reznex Network" }],
  creator: "Reznex Network",
  publisher: "Reznex Network",
  alternates: { canonical: "https://www.reznex.ro/verify" },
  openGraph: {
    title: "Public Verification Registry | Reznex Network",
    description: "A public service for validating and verifying Reznex engineering documents and portfolios.",
    url: "https://reznex.ro/verify",
    siteName: "Reznex Network",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Public Verification Registry | Reznex Network",
    description: "A public verification service for Reznex portfolios and certificates.",
  },
  robots: romanianMetadata.robots,
};

export async function generateMetadata(): Promise<Metadata> {
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  return isEnglish ? englishMetadata : romanianMetadata;
}

export default function VerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
