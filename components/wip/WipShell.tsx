"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inter } from "next/font/google";
import { ArrowRight, LockKeyhole } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useWipCopy } from "@/lib/wip-copy";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
export const WIP_BUTTON = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-zinc-950 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 transition-[transform,background-color] hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50 disabled:cursor-wait";
export const WIP_INPUT = "mt-2 block w-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-[#fbfbfd] dark:bg-[#18181b] px-4 py-3 text-base font-normal text-zinc-950 dark:text-white outline-none focus:border-zinc-500 dark:focus:border-white/20 focus:ring-2 focus:ring-zinc-200 dark:focus:ring-white/10 disabled:opacity-60";

export default function WipShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const path = usePathname();
  const c = useWipCopy();
  return <div className={`${inter.className} min-h-screen bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 antialiased selection:bg-[#facc15]`}>
    <Navbar />
    <main className="mx-auto min-h-[75vh] max-w-[1160px] px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
      <nav aria-label={c("projects")} className="mb-6 flex w-fit max-w-full gap-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] p-1 text-sm font-medium sm:mb-8">
        <Link href="/projects" className="rounded-full px-5 py-2.5 hover:bg-white dark:hover:bg-white/10">{c("projects")}</Link>
        <Link href="/projects/wip" aria-current="page" className="rounded-full bg-white dark:bg-[#18181b] dark:text-white px-5 py-2.5 shadow-sm">{c("nav")}</Link>
      </nav>
      {path === "/projects/wip" ? <div key={user?.id || "public"}>{children}</div> : loading ? <p role="status" className="py-20 text-center text-zinc-500 dark:text-zinc-400">{c("loading")}</p> : !user || user.is_anonymous ? <section className="mx-auto max-w-xl rounded-[32px] bg-white dark:bg-[#121215] dark:border dark:border-white/[0.08] p-8 text-center shadow-[0_12px_45px_rgba(0,0,0,0.04)] sm:p-12">
        <LockKeyhole size={30} className="mx-auto mb-5 text-amber-600 dark:text-amber-300 " aria-hidden="true" />
        <h1 className="text-3xl font-semibold tracking-tight">{c("loginTitle")}</h1>
        <p className="my-5 leading-relaxed text-zinc-500 dark:text-zinc-400">{c("loginHint")}</p>
        <Link className={WIP_BUTTON} href={`/login?next=${encodeURIComponent(path)}`}>{c("login")}<ArrowRight size={16} /></Link>
      </section> : <div key={user.id}>{children}</div>}
    </main>
    <Footer />
  </div>;
}
