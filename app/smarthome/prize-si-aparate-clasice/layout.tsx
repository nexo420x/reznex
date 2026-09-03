import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prize Smart și Monitorizare Consum Energie | Reznex",
  description: "Transformă electrocasnicele clasice în aparate smart folosind prize inteligente și relee. Află cum poți monitoriza consumul de energie electrică.",
  keywords: ["priza inteligenta", "monitorizare consum energie", "releu smart electrocasnice", "priza wifi zigbee"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}