import type { Metadata } from "next";
import { cookies } from "next/headers";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { slug } = await params;
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  const canonical = `https://www.reznex.ro/projects/${encodeURIComponent(slug)}`;
  const projectTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `${projectTitle} | ${isEnglish ? "Reznex Project" : "Proiect Reznex"}`,
    description: isEnglish ? `Explore ${projectTitle}, a hardware project shared by the Reznex community.` : `Descoperă ${projectTitle}, un proiect hardware publicat de comunitatea Reznex.`,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${projectTitle} | Reznex`,
      description: isEnglish ? `Explore the hardware project ${projectTitle} on Reznex.` : `Descoperă proiectul hardware ${projectTitle} pe Reznex.`,
      url: canonical,
      type: "article",
    }
  };
}

export default function DynamicProiectLayout({ children }: Props) {
  return <>{children}</>;
}
