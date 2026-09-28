import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "USB-ul Troian: Rubber Ducky & BadUSB",
  description: "De ce nu trebuie să introduci niciodată un stick USB necunoscut în calculator? Descoperă cum funcționează un atac BadUSB și emularea de tastatură pe Reznex.",
  keywords: ["ce este badusb", "rubber ducky usb", "usb troian", "hardware attack rubber ducky", "securitate hardware reznex"],
  alternates: { canonical: "/cybersecurity/badusb" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/badusb", romanianMetadata);
}


export default function BadusbLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}