import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articole | Reznex",
  description: "Explorează zeci de articole tehnice, ghiduri pas cu pas pentru automatizări rezidențiale, Internet of Things (IoT), robotică și proiecte practice.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ArticoleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}