import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Portfolio Studio · Competențe și proiecte | Reznex",
  description:
    "Construiește un portofoliu cu proiecte selectate, competențe susținute de dovezi, contribuții și rezultate. Personalizează și exportă PDF-ul cu identitate Reznex și cod QR.",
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
    title: "Portfolio Studio · Competențe și proiecte | Reznex",
    description:
      "Alege proiectele, explică ce știi să faci și exportă un portofoliu PDF cu dovezi și identitate Reznex.",
    url: "https://reznex.ro/portofoliu",
    siteName: "Reznex Network",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portofoliu Tehnic & Generator PDF | Reznex Network",
    description:
      "Prezintă competențe, contribuții și proiecte într-un portofoliu PDF personalizat cu identitate Reznex.",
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
