import type { Locale } from "@/context/LocaleContext";

export const FOUNDER_PAGE_URL = "https://www.reznex.ro/despre";
export const FOUNDER_ID = `${FOUNDER_PAGE_URL}#petru-harjaba`;
export const REZNEX_ORGANIZATION_ID = "https://www.reznex.ro/#organization";
export const FOUNDER_IMAGE_PATH = "/petru2.png";
export const FOUNDER_IMAGE_URL = `https://www.reznex.ro${FOUNDER_IMAGE_PATH}`;
export const FOUNDER_IMAGE_SIZE = { width: 987, height: 829 } as const;

export function founderProfileSchema(locale: Locale) {
  const english = locale === "en";
  const pageId = `${FOUNDER_PAGE_URL}#profile`;
  const imageId = `${FOUNDER_PAGE_URL}#founder-photo`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: FOUNDER_PAGE_URL,
        name: english ? "Petru Hârjabă – Founder of Reznex and creator of Tellnex" : "Petru Hârjabă – Fondator Reznex și creator Tellnex",
        inLanguage: english ? "en" : "ro",
        mainEntity: { "@id": FOUNDER_ID },
        primaryImageOfPage: { "@id": imageId },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: "Petru Hârjabă",
        url: FOUNDER_PAGE_URL,
        image: FOUNDER_IMAGE_URL,
        mainEntityOfPage: { "@id": pageId },
        jobTitle: english ? "Founder and developer of Reznex" : "Fondator și dezvoltator Reznex",
        description: english
          ? "Romanian software developer and founder of Reznex, creator of Tellnex, interested in programming, electronics and artificial intelligence."
          : "Dezvoltator software român și fondatorul Reznex, creatorul Tellnex, pasionat de programare, electronică și inteligență artificială.",
      },
      {
        "@type": "ImageObject",
        "@id": imageId,
        url: FOUNDER_IMAGE_URL,
        contentUrl: FOUNDER_IMAGE_URL,
        ...FOUNDER_IMAGE_SIZE,
        caption: english ? "Petru Hârjabă – founder of Reznex and creator of Tellnex" : "Petru Hârjabă – fondatorul Reznex și creatorul Tellnex",
        about: { "@id": FOUNDER_ID },
      },
      {
        "@type": "CreativeWork",
        "@id": `${FOUNDER_PAGE_URL}#tellnex`,
        name: "Tellnex",
        creator: { "@id": FOUNDER_ID },
      },
    ],
  };
}
