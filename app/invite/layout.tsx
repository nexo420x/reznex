import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Adu un prieten | Reznex Invite",
  description:
    "Trimite o invitație și adu alți makeri, pasionați de electronică sau radioamatori în comunitatea Reznex. Construiește-ți rețeaua tehnică!",
  keywords: [
    "invita un prieten Reznex",
    "trimite invitatie Reznex",
    "comunitate electronica",
    "makeri Romania",
    "radioamatori ANCOM",
  ],
  openGraph: {
    title: "Trimite o invitație pe Reznex",
    description:
      "Cunoști pe cineva pasionat de hardware, microcontrollere sau radio? Trimite-i o invitație și alăturați-vă echipei Reznex.",
    url: "https://reznex.ro/invite",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
    images: [
      {
        url: "/og-invite.png",
        width: 1200,
        height: 630,
        alt: "Trimite o invitație pe Reznex",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invită un prieten pe Reznex",
    description:
      "Adu-ți colegii de proiecte în comunitatea makerilor și inginerilor din România.",
    images: ["/og-invite.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/invite", romanianMetadata);
}


export default function InviteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}