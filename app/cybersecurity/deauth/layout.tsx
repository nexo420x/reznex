import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "ESP32 & Atacul de Deautentificare Wi-Fi",
  description: "Înțelege vulnerabilitatea nativă a protocoalelor Wi-Fi și modul în care placa microcontroler ESP32 poate fi utilizată pentru teste de securitate pe Reznex.",
  keywords: ["esp32 deauther", "deautentificare wifi", "hardware hacking esp32", "vulnerabilitate protocol 802.11", "tutorial esp32 reznex"],
  alternates: { canonical: "/cybersecurity/deauth" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/deauth", romanianMetadata);
}


export default function DeauthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}