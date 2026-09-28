import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Phishing: Arta de a Păcăli Oamenii",
  description: "Învață să identifici un link sau e-mail fals în câteva secunde. Află cum funcționează atacurile de tip Phishing și cum te protejezi pe Reznex.",
  keywords: ["ce este phishing", "cum identifici link fals", "inginerie sociala", "tepe e-mail banca", "securitate cibernetica reznex"],
  alternates: { canonical: "/cybersecurity/phishing" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/phishing", romanianMetadata);
}


export default function PhishingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}