import { Metadata } from 'next';


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const titlu = slug.charAt(0).toUpperCase() + slug.slice(1);

  return {
    title: `${titlu} | Reznex - Învață Electronică`,
    description: `Ghid practic despre ${titlu}. Învață cum să îl folosești corect în proiectele tale de electronică pe Reznex.`,
    openGraph: {
      title: `${titlu} | Reznex`,
      description: `Ghid detaliat despre ${titlu} pentru pasionații de electronică.`,
      type: 'article',
    },
  };
}


export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}