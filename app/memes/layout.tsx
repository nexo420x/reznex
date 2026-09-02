import type { Metadata } from "next";

export const metadata: Metadata = {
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

export default function MemesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50/50 text-zinc-900">
      {children}
    </div>
  );
}