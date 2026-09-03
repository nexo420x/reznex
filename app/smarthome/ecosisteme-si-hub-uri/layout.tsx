import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecosisteme și Hub-uri Smart Home | Home Assistant, HomeKit, Tuya | Reznex",
  description: "Comparație completă între cele mai populare hub-uri și ecosisteme smart home: Home Assistant, Apple HomeKit, Google Home, Alexa și Tuya.",
  keywords: ["hub smart home", "home assistant romania", "apple homekit", "google home vs alexa", "ecosistem casa inteligenta"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}