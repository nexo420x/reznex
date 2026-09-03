import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Asistenți Vocali și Rutine Automatizate | Alexa, Google Assistant | Reznex",
  description: "Învață să configurezi comenzi vocale și automatizări avansate cu rutine pentru Siri, Alexa și Google Home.",
  keywords: ["comenzi vocale smart home", "rutine alexa romania", "google home rutine", "automatizare vocală"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}