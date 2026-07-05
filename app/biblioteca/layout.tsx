import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biblioteca Tehnică | Reznex",
  description: "Baza de cunoștințe a comunității. Explorează documentație tehnică, datasheet-uri, cărți de electronică, manuale IoT și ghiduri esențiale pentru proiectele tale.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function BibliotecaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}