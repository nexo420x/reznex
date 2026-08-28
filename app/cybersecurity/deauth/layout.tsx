import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ESP32 & Atacul de Deautentificare Wi-Fi",
  description: "Înțelege vulnerabilitatea nativă a protocoalelor Wi-Fi și modul în care placa microcontroler ESP32 poate fi utilizată pentru teste de securitate pe Reznex.",
  keywords: ["esp32 deauther", "deautentificare wifi", "hardware hacking esp32", "vulnerabilitate protocol 802.11", "tutorial esp32 reznex"],
  alternates: { canonical: "/cybersecurity/deauth" },
};

export default function DeauthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}