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
  const tellnexId = `${FOUNDER_PAGE_URL}#tellnex`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: FOUNDER_PAGE_URL,
        name: english
          ? "Petru Hârjabă – Founder of Reznex and creator of Tellnex"
          : "Petru Hârjabă – Fondator Reznex și creator Tellnex",
        inLanguage: english ? "en" : "ro",
        mainEntity: { "@id": FOUNDER_ID },
        primaryImageOfPage: { "@id": imageId },
        about: { "@id": REZNEX_ORGANIZATION_ID },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: "Petru Hârjabă",
        alternateName: ["Petru Harjaba"],
        givenName: "Petru",
        familyName: "Hârjabă",
        url: FOUNDER_PAGE_URL,
        image: { "@id": imageId },
        mainEntityOfPage: { "@id": pageId },
        email: "mailto:petru@reznex.ro",
        jobTitle: english
          ? "Founder and developer of Reznex"
          : "Fondator și dezvoltator Reznex",
        description: english
          ? "Romanian software and embedded systems developer originally from Bârlad, founder of Reznex and creator of Tellnex, focused on programming, ESP32, IoT, electronics and artificial intelligence."
          : "Dezvoltator software și sisteme embedded originar din Bârlad, fondatorul platformei Reznex și creatorul Tellnex, pasionat de programare, ESP32, IoT, electronică și inteligență artificială.",
        nationality: {
          "@type": "Country",
          name: "Romania",
        },
        birthPlace: {
          "@type": "Place",
          name: "Bârlad, Romania",
        },
        worksFor: { "@id": REZNEX_ORGANIZATION_ID },
        founder: [
          { "@id": REZNEX_ORGANIZATION_ID },
          { "@id": tellnexId },
        ],
        knowsAbout: [
          "Software Development",
          "Next.js",
          "Embedded Systems",
          "ESP32",
          "Arduino",
          "Internet of Things (IoT)",
          "Electronics",
          "Amateur Radio",
          "Artificial Intelligence",
        ],
        sameAs: [
          "https://www.linkedin.com/in/petru-h/",
          "https://tellnex.site",
          "https://playtech.ro/2026/un-elev-de-16-ani-din-romania-a-creat-tellnex-propriul-asistent-ai-conversational-construit-de-la-zero/",
          "https://ziare.com/tehnologie/licean-roman-chatbot-ai-1997803",
          "https://www.bacau.net/un-elev-de-16-ani-din-bacau-a-lansat-propriul-asistent-ai-proiectul-tellnex-este-deja-online/",
          "https://spinos.ro/are-doar-16-ani-si-a-creat-doua-platforme-tech-povestea-lui-petru-harjaba-adolescentul-din-barlad-care-viseaza-la-cea-mai-mare-comunitate-de-tehnologie-din-romania/",
          "https://vremeanoua.ro/licean-din-barlad-creatorul-unei-platforme-dedicate-pasionatilor-de-electronica-programare-si-tehnologie/",
          "https://embeddednerd.com/reznex-review/",
          "https://webby.ro/reznex-platforma-romaneasca-pentru-electronica-esp-32-si-io-t/",
          "https://fii-informat.ro/reznex-platforma-creata-de-un-tanar-de-16-ani-care-te-ajuta-sa-inveti-electronica-prin-proiecte-practice/",
          "https://newsiasi.ro/reznex-platforma-romaneasca-pentru-o-casa-inteligenta-si-proiecte-de-electronica/",
        ],
      },
      {
        "@type": "Organization",
        "@id": REZNEX_ORGANIZATION_ID,
        name: "Reznex",
        url: "https://www.reznex.ro",
        founder: { "@id": FOUNDER_ID },
        email: "contact@reznex.ro",
      },
      {
        "@type": "ImageObject",
        "@id": imageId,
        url: FOUNDER_IMAGE_URL,
        contentUrl: FOUNDER_IMAGE_URL,
        ...FOUNDER_IMAGE_SIZE,
        caption: english
          ? "Petru Hârjabă – founder of Reznex and creator of Tellnex"
          : "Petru Hârjabă – fondatorul Reznex și creatorul Tellnex",
        about: { "@id": FOUNDER_ID },
      },
      {
        "@type": "SoftwareApplication",
        "@id": tellnexId,
        name: "Tellnex",
        url: "https://tellnex.site",
        applicationCategory: "Artificial Intelligence Assistant",
        creator: { "@id": FOUNDER_ID },
      },
    ],
  };
}