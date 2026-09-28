import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Articole | Reznex",
  description: "Explorează zeci de articole tehnice, ghiduri pas cu pas pentru automatizări rezidențiale, Internet of Things (IoT), robotică și proiecte practice.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/articole", romanianMetadata);
}


export default function ArticoleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}