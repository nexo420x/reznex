import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Meme-uri din Electronică și IT — Comunitatea Reznex",
  description: "Explorează umorul din lumea electronicii, microcontrolerelor, programării și radioamatorismului. Conținut creat de comunitate cu toleranță zero pentru materialele NSFW.",
  keywords: [
    "reznex memes",
    "hardware memes",
    "electronica umor",
    "programare memes",
    "radioamatorism memes",
    "romania tech community"
  ],
  openGraph: {
    title: "Meme-uri din Electronică și IT — Comunitatea Reznex",
    description: "Umor și distracție pentru comunitatea tehnică și de hardware din România.",
    url: "https://reznex.ro/memes",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meme-uri din Electronică și IT — Comunitatea Reznex",
    description: "Umor și distracție pentru comunitatea tehnică și de hardware din România.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/memes", romanianMetadata);
}


export default function MemesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50/50 text-zinc-900 dark:bg-zinc-900/50 dark:text-zinc-100">
      {children}
    </div>
  );
}