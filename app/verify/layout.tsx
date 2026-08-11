import type { Metadata } from "next";

export const metadata: Metadata = {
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
    canonical: "https://reznex.ro/verify",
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

export default function VerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}