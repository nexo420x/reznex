import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Protocoale Smart Home: Wi-Fi, Zigbee, Z-Wave și Matter | Reznex",
  description: "Ghid despre protocoalele de rețea în smart home. Află diferențele dintre Zigbee, Wi-Fi, Z-Wave și Matter pentru o rețea stabilă.",
  keywords: ["zigbee vs wifi", "ce este matter smart home", "z-wave romania", "retea senzori smart home"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/wifi-zigbee", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}