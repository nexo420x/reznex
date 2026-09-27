import InstalledAppGate from "@/components/pwa/InstalledAppGate";
import Workshop from "@/components/pwa/Workshop";
import type { Metadata } from "next";
import { cookies } from "next/headers";
export async function generateMetadata(): Promise<Metadata> {
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  return { title: isEnglish ? "My Workshop" : "Atelierul meu", robots: { index: false, follow: false } };
}
export default function Page() { return <InstalledAppGate><Workshop/></InstalledAppGate>; }
