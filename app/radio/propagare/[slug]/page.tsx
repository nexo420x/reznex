import { notFound } from "next/navigation";
import RadioPropagationLessonView from "@/components/RadioPropagationLessonView";
import { getRadioPropagationLesson } from "@/data/radio-propagation";

export default async function RadioPropagationLessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getRadioPropagationLesson(slug);
  if (!lesson) notFound();
  return <RadioPropagationLessonView key={slug} lesson={lesson} />;
}
