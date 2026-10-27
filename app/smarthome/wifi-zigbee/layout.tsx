import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Cum Configurezi Zigbee în Home Assistant: Ghid ZHA | Reznex",
  description: "Configurează o rețea Zigbee locală în Home Assistant cu integrarea ZHA: coordinator compatibil, detectarea adaptorului și asocierea senzorilor. Compară Zigbee cu Wi-Fi și Matter.",
  keywords: ["cum configurezi Zigbee în Home Assistant", "Home Assistant ZHA", "configurare coordinator Zigbee", "Zigbee vs Wi-Fi", "Matter smart home"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/wifi-zigbee", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
