import type { Metadata } from "next";
import WipFeed from "@/components/wip/WipFeed";
import { localizedMetadata } from "@/lib/localized-metadata";

const title = "Proiecte în lucru: prototipuri și jurnal de progres | Reznex";
const description = "Documentează proiecte hardware, ESP32, Arduino și IoT aflate în lucru. Adaugă fotografii, componente și actualizări și cere ajutor membrilor Reznex.";
const url = "https://www.reznex.ro/projects/wip";

// Only the public introduction is indexable. Member-only sibling routes keep
// the noindex metadata inherited from the WIP layout.
export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/projects/wip", {
    title,
    description,
    keywords: ["proiecte în lucru", "prototipuri hardware", "proiecte ESP32", "proiecte Arduino", "jurnal de progres", "comunitate makeri"],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website", siteName: "Reznex", title, description, url, locale: "ro_RO",
      images: [{ url: "/logo.png", alt: "Reznex" }],
    },
    twitter: { card: "summary", title, description, images: ["/logo.png"] },
  });
}

export default function Page() { return <WipFeed />; }
