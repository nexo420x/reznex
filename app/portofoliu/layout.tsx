import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Generator & Portofoliu Tehnic Verificat | Reznex Network",
  description:
    "Creează, gestionează și descarcă portofoliul tău tehnic de proiecte hardware, inginerie și mecatronică. Generare PDF oficial cu atestare digitală și cod QR de verificare.",
  keywords: [
    "Portofoliu Reznex",
    "Generator PDF portofoliu",
    "Portofoliu inginerie",
    "Proiecte hardware Romania",
    "CV makeri",
    "Atestare proiecte mecatronica",
    "Reznex engineering network",
  ],
  authors: [{ name: "Reznex Network" }],
  creator: "Reznex Network",
  publisher: "Reznex Network",
  alternates: {
    canonical: "https://reznex.ro/portofoliu",
  },
  openGraph: {
    title: "Generator & Portofoliu Tehnic Verificat | Reznex Network",
    description:
      "Creează și descarcă portofoliul tău oficial de proiecte hardware. Generare PDF securizat cu cod QR și verificare online.",
    url: "https://reznex.ro/portofoliu",
    siteName: "Reznex Network",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portofoliu Tehnic & Generator PDF | Reznex Network",
    description:
      "Construiește-ți portofoliul oficial de proiecte cu verificare digitală prin Reznex.",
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

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/portofoliu", romanianMetadata);
}


export default function PortofoliuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}