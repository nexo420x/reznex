import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Ghid RTL-SDR & Radio Definit prin Software | Reznex",
  description:
    "Învață pe Reznex cum să folosești un stick RTL-SDR: ghiduri de instalare, software recomandat (SDR#, GQRX) și recepția semnalelor radio.",
  keywords: ["rtl-sdr romania", "sdr radioamatori", "software defined radio", "reznex sdr", "antene sdr"],
  alternates: {
    canonical: "/radio/rtl-sdr",
  },
  openGraph: {
    title: "Ghid RTL-SDR și Recepție Radio | Reznex",
    description: "Desoperă lumea recepției radio cu receptoare SDR ieftine, tutoriale și aplicații pe Reznex.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/radio/rtl-sdr", romanianMetadata);
}


export default function RtlSdrLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}