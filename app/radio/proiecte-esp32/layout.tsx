import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Proiecte ESP32 & Electronics | Reznex Community",
  description:
    "Proiecte DIY pe Reznex pentru radioamatori: controllere cu ESP32, TNC-uri, noduri APRS și proiecte hardware comunitare.",
  keywords: ["esp32 radioamatori", "aprs esp32", "proiecte diy radio", "reznex esp32"],
  alternates: {
    canonical: "/radio/proiecte-esp32",
  },
  openGraph: {
    title: "Proiecte Hardware & ESP32 | Reznex",
    description: "Ghiduri practice și proiecte DIY dezvoltate pe Reznex.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/radio/proiecte-esp32", romanianMetadata);
}


export default function ProiecteEsp32Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}