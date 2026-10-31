import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/radio/propagare", {
    title: "Curs de Propagare Radio, Antene și Repetoare | Reznex",
    description: "Învață propagarea HF, VHF și UHF, antene, dB, squelch, tonuri, repetoare și planificarea legăturilor prin 15 lecții practice cu surse tehnice.",
    keywords: ["propagare radio", "curs radioamator", "propagare VHF UHF", "propagare HF", "squelch CTCSS", "antene radio"],
  });
}

export default function RadioPropagationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
