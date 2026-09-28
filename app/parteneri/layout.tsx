import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Parteneri Oficiali | Reznex",
  description:
    "Descoperă partenerii oficiali și colaboratorii de încredere Reznex. Lucrăm îndeaproape cu experți și afaceri locale pentru a oferi soluții rapide, sigure și calitative.",
  keywords: [
    "parteneri reznex",
    "colaboratori reznex",
    "alinutz service",
    "service gsm autorizat",
    "parteneriate romania",
    "servicii de incredere",
    "reznex parteneri",
  ],
  alternates: {
    canonical: "https://www.reznex.ro/parteneri",
  },
  openGraph: {
    title: "Parteneri Oficiali | Reznex",
    description:
      "Lucrăm cu experți de top pentru a aduce cele mai bune soluții comunității noastre. Vezi lista completă de parteneri oficiali Reznex.",
    url: "https://www.reznex.ro/parteneri",
    siteName: "Reznex",
    images: [
      {
        url: "https://www.reznex.ro/og-parteneri.png", // Poți pune o imagine dedicată în folderul public
        width: 1200,
        height: 630,
        alt: "Parteneri Oficiali Reznex",
      },
    ],
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parteneri Oficiali | Reznex",
    description:
      "Descoperă colaboratorii de încredere Reznex și soluțiile oferite comunității noastre.",
    images: ["https://www.reznex.ro/og-parteneri.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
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
  return localizedMetadata("/parteneri", romanianMetadata);
}


export default function PartnersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}