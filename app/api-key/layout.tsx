import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "API Key & Sincronizare Activitate Portofoliu | Reznex",
  description:
    "Generează un API Key personal securizat și conectează automat proiectele de electronică, antenele RF și profilul Reznex cu portofoliul sau site-ul tău personal.",
  keywords: [
    "reznex api",
    "api key portofoliu",
    "sincronizare proiecte electronica",
    "reznex developer api",
    "maker portfolio sync",
    "api proiecte arduino esp32",
    "antene rf api",
    "reznex rest api",
    "portofoliu inginer electronist",
    "api date maker romania",
  ],
  alternates: {
    canonical: "https://www.reznex.ro/api-key",
  },
  openGraph: {
    title: "API Key & Sincronizare Activitate | Reznex Maker Platform",
    description:
      "Conectează-ți proiectele și activitatea de pe Reznex cu site-ul tău personal printr-un API securizat.",
    url: "https://www.reznex.ro/api-key",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
    images: [
      {
        url: "https://www.reznex.ro/og-image.png",
        width: 1200,
        height: 630,
        alt: "Reznex API Key & Developer Sync",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "API Key & Sincronizare Activitate | Reznex",
    description:
      "Sincronizează-ți proiectele de electronică și antenele RF direct pe site-ul tău personal prin Reznex API.",
    images: ["https://www.reznex.ro/og-image.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/api-key", romanianMetadata);
}


export default function ApiKeyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

