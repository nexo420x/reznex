import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";
import { getRadioPropagationLesson } from "@/data/radio-propagation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getRadioPropagationLesson(slug);
  if (!lesson) {
    return localizedMetadata(`/radio/propagare/${slug}`, {
      title: "Lecție de propagare radio | Reznex",
      description: "Lecții practice despre propagare radio, antene și operare.",
    });
  }
  return localizedMetadata(`/radio/propagare/${slug}`, {
    title: `${lesson.title} | Curs de Propagare Radio | Reznex`,
    description: lesson.subtitle,
    keywords: ["propagare radio", lesson.title, "radioamator", "Reznex"],
  });
}

export default function RadioPropagationLessonLayout({ children }: { children: React.ReactNode }) {
  return children;
}
