import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phishing: Arta de a Păcăli Oamenii",
  description: "Învață să identifici un link sau e-mail fals în câteva secunde. Află cum funcționează atacurile de tip Phishing și cum te protejezi pe Reznex.",
  keywords: ["ce este phishing", "cum identifici link fals", "inginerie sociala", "tepe e-mail banca", "securitate cibernetica reznex"],
  alternates: { canonical: "/cybersecurity/phishing" },
};

export default function PhishingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}