import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Biblioteca Tehnică | Reznex",
  description: "Baza de cunoștințe a comunității. Explorează documentație tehnică, datasheet-uri, cărți de electronică, manuale IoT și ghiduri esențiale pentru proiectele tale.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/biblioteca", romanianMetadata);
}


export default function BibliotecaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}