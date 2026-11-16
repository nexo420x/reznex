import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CybersecurityNewLesson from "@/components/CybersecurityNewLesson";
import { NEW_CYBERSECURITY_LESSONS } from "@/data/cybersecurity-new-lessons";
import { localizedMetadata } from "@/lib/localized-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return NEW_CYBERSECURITY_LESSONS.map(({ slug }) => ({ newLesson: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ newLesson: string }> }): Promise<Metadata> {
  const { newLesson: slug } = await params;
  const lesson = NEW_CYBERSECURITY_LESSONS.find((item) => item.slug === slug);
  if (!lesson) return {};
  const canonicalPath = `/cybersecurity/${slug}`;
  const title = `${lesson.title} | Reznex Cybersecurity`;
  return localizedMetadata(`/cybersecurity/${slug}`, {
    title,
    description: lesson.description,
    keywords: lesson.keywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      siteName: "Reznex",
      locale: "ro_RO",
      url: `https://www.reznex.ro${canonicalPath}`,
      title,
      description: lesson.description,
    },
    twitter: {
      card: "summary",
      title,
      description: lesson.description,
    },
  });
}

export default async function NewCybersecurityLessonPage({ params }: { params: Promise<{ newLesson: string }> }) {
  const { newLesson: slug } = await params;
  const lesson = NEW_CYBERSECURITY_LESSONS.find((item) => item.slug === slug);
  if (!lesson) notFound();

  const canonicalUrl = `https://www.reznex.ro/cybersecurity/${slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: lesson.title,
        alternateName: lesson.titleEn,
        description: lesson.description,
        url: canonicalUrl,
        inLanguage: ["ro-RO", "en-US"],
        isAccessibleForFree: true,
        learningResourceType: "Online lesson",
        educationalLevel: "Beginner to intermediate",
        timeRequired: `PT${lesson.durationMinutes}M`,
        keywords: lesson.keywords.join(", "),
        provider: { "@type": "Organization", name: "Reznex", url: "https://www.reznex.ro" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Cybersecurity", item: "https://www.reznex.ro/cybersecurity" },
          { "@type": "ListItem", position: 2, name: lesson.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <CybersecurityNewLesson key={slug} slug={slug} />
    </>
  );
}
