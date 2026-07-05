import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { slug } = await params;
  
  // Transformă din "statie-meteo-cu-esp32" în "Statie Meteo Cu Esp32"
  const projectTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `${projectTitle} | Proiect Reznex`,
    description: `Vezi cum a fost construit proiectul "${projectTitle}". Include scheme, listă de componente, codul sursă și documentația realizată de comunitatea Reznex.`,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${projectTitle} | Proiect Reznex`,
      description: `Ghid complet și detalii tehnice pentru proiectul hardware: ${projectTitle}.`,
      type: "article",
    }
  };
}

export default function DynamicProiectLayout({ children }: Props) {
  return <>{children}</>;
}