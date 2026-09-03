import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Protocoale Smart Home: Wi-Fi, Zigbee, Z-Wave și Matter | Reznex",
  description: "Ghid despre protocoalele de rețea în smart home. Află diferențele dintre Zigbee, Wi-Fi, Z-Wave și Matter pentru o rețea stabilă.",
  keywords: ["zigbee vs wifi", "ce este matter smart home", "z-wave romania", "retea senzori smart home"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}