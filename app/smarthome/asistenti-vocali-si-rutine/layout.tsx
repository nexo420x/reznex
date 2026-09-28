import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Asistenți Vocali și Rutine Automatizate | Alexa, Google Assistant | Reznex",
  description: "Învață să configurezi comenzi vocale și automatizări avansate cu rutine pentru Siri, Alexa și Google Home.",
  keywords: ["comenzi vocale smart home", "rutine alexa romania", "google home rutine", "automatizare vocală"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/asistenti-vocali-si-rutine", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}