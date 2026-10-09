import type { Metadata } from "next";
import { cookies } from "next/headers";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  const name = slug.split("-").filter(Boolean).join(" ");
  const canonical = `https://www.reznex.ro/antene/${encodeURIComponent(slug)}`;
  const title = `${name} | ${isEnglish ? "Reznex Antennas" : "Antene Reznex"}`;
  const description = isEnglish
    ? `Explore ${name}: photos and radio setup details shared by the Reznex community.`
    : `Descoperă ${name}: fotografii și detalii despre configurația radio, publicate de comunitatea Reznex.`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "article", siteName: "Reznex", locale: isEnglish ? "en_US" : "ro_RO" },
    twitter: { card: "summary", title, description },
  };
}

export default function AntennaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
