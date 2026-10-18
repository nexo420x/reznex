import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/media", {
    title: "Media & Pres? | Reznex",
    description: "Descoper? partenerii media Reznex, Zenith Advertising ?i InstaPress, ?i apari?iile platformei ?n pres? ?i publica?ii de tehnologie.",
  });
}

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
