import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { localizedMetadata } from "@/lib/localized-metadata";
import { FOUNDER_IMAGE_URL, FOUNDER_IMAGE_SIZE, FOUNDER_PAGE_URL, founderProfileSchema } from "@/lib/founder-identity";

export async function generateMetadata(): Promise<Metadata> {
  const english = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  const title = "Petru Hârjabă – Fondator Reznex și creator Tellnex";
  const description = "Descoperă cine este Petru Hârjabă, dezvoltator român, fondatorul platformei Reznex și creatorul Tellnex.";
  const image = {
    url: FOUNDER_IMAGE_URL,
    ...FOUNDER_IMAGE_SIZE,
    alt: english ? "Petru Hârjabă – founder of Reznex and creator of Tellnex" : "Petru Hârjabă – fondatorul Reznex și creatorul Tellnex",
  };
  const metadata = await localizedMetadata("/despre", {
    title,
    description,
    robots: { index: true, follow: true },
    openGraph: { title, description, url: FOUNDER_PAGE_URL, type: "profile", locale: "ro_RO", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  });
  // Keep this identity title exact instead of appending the root brand template.
  return { ...metadata, title: { absolute: metadata.title as string } };
}

export default async function DespreLayout({ children }: { children: React.ReactNode }) {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : "ro";
  const nonce = (await headers()).get("x-nonce") || undefined;
  return <>
    <script id="founder-identity" type="application/ld+json" nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(founderProfileSchema(locale)).replace(/</g, "\\u003c") }} />
    {children}
  </>;
}
