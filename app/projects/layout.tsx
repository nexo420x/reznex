import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proiecte Hardware și Electronice DIY | Reznex",
  description: "Proiectele comunității Reznex. Descoperă proiecte interactive, roboți, stații meteo, dispozitive IoT și automatizări create de makeri din România. Inspiră-te și încarcă-ți propriul proiect!",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProiecteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}