import InstalledAppGate from "@/components/pwa/InstalledAppGate";
import Workshop from "@/components/pwa/Workshop";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Atelierul meu", robots: { index: false, follow: false } };
export default function Page() { return <InstalledAppGate><Workshop/></InstalledAppGate>; }
