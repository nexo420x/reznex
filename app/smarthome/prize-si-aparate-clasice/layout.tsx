import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Prize Smart și Monitorizare Consum Energie | Reznex",
  description: "Transformă electrocasnicele clasice în aparate smart folosind prize inteligente și relee. Află cum poți monitoriza consumul de energie electrică.",
  keywords: ["priza inteligenta", "monitorizare consum energie", "releu smart electrocasnice", "priza wifi zigbee"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/prize-si-aparate-clasice", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}