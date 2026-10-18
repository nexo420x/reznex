"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import WipForm from "@/components/wip/WipForm";
import { useWipCopy } from "@/lib/wip-copy";
export default function NewWip() {
  const c = useWipCopy();
  return <div className="mx-auto max-w-3xl"><Link href="/projects/wip" className="mb-7 inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"><ArrowLeft size={15} />{c("back")}</Link><h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{c("createTitle")}</h1><p className="mb-8 mt-4 max-w-xl text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">{c("createHint")}</p><WipForm /></div>;
}
