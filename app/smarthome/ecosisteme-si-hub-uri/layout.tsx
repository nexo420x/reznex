import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Ecosisteme și Hub-uri Smart Home | Home Assistant, HomeKit, Tuya | Reznex",
  description: "Comparație completă între cele mai populare hub-uri și ecosisteme smart home: Home Assistant, Apple HomeKit, Google Home, Alexa și Tuya.",
  keywords: ["hub smart home", "home assistant romania", "apple homekit", "google home vs alexa", "ecosistem casa inteligenta"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/ecosisteme-si-hub-uri", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}