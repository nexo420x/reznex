"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Radio } from "lucide-react";
import BookmarkButton from "@/components/BookmarkButton";
import { useTranslations } from "@/context/LocaleContext";
import type { AntennaItem } from "@/data/antennas-data";

export function AntennaPhoto({ src, alt, className = "", eager = false }: {
  src?: string; alt: string; className?: string; eager?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  return src && src !== failedSrc ? (
    // User-uploaded images already use the existing verified Storage pipeline.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async"
      onError={() => setFailedSrc(src)} className={className} />
  ) : (
    <div className={`flex items-center justify-center bg-[#eeeef1] dark:bg-zinc-800 text-zinc-400 ${className}`} role="img" aria-label={alt}>
      <Radio className="h-10 w-10" strokeWidth={1.2} aria-hidden="true" />
    </div>
  );
}

export default function AntennaCard({ item }: { item: AntennaItem }) {
  const t = useTranslations();
  const href = `/antene/${item.slug}`;
  return (
    <article className="group relative flex h-full min-w-0 flex-row gap-3 rounded-[22px] bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/[0.08] p-2 transition-[transform,background-color] duration-300 ease-out active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none sm:flex-col sm:gap-0 sm:rounded-[28px] sm:p-2.5 [@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#18181b]">
      <div className="relative aspect-square w-[6.75rem] shrink-0 overflow-hidden rounded-2xl sm:aspect-[16/10] sm:w-full sm:rounded-[20px]">
        <AntennaPhoto src={item.images[0]} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.025] motion-reduce:!transform-none" />
        {item.band && <span className="absolute bottom-3 left-3 hidden max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white/95 dark:bg-black/85 px-3 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200 sm:block">{item.band}</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-1 pr-2 sm:px-3 sm:pb-3 sm:pt-5">
        <p className="mb-1 truncate pr-8 text-[11px] font-medium text-zinc-500 sm:mb-2 sm:text-xs dark:text-zinc-400">{item.antenna_type || t("antennas.rfSystem", "Sistem RF")}{item.frequency ? ` · ${item.frequency}` : ""}</p>
        <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-[-.02em] text-zinc-950 dark:text-white sm:text-[19px]">
          <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-[22px] focus-visible:after:ring-2 focus-visible:after:ring-zinc-900 focus-visible:after:ring-offset-4 sm:after:rounded-[28px]">{item.title}</Link>
        </h3>
        <p className="mt-2 hidden text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 sm:line-clamp-2">{item.description}</p>
        <div className="mt-auto flex min-w-0 items-center justify-between gap-2 pt-3 sm:mt-5 sm:border-t sm:border-zinc-200/70 dark:sm:border-white/[0.08]">
          <div className="min-w-0 space-y-1">
            {item.location && <p className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400"><MapPin className="h-3 w-3 shrink-0" aria-hidden="true" /><span className="truncate">{item.location}</span></p>}
            <Link href={`/profile/${encodeURIComponent(item.author_name || item.user_id || "")}`} className="relative z-10 block truncate text-xs font-medium text-zinc-700 dark:text-zinc-300 underline-offset-4 hover:underline focus-visible:underline">{item.author_name === "Membru Reznex" ? t("antennas.member", "Membru Reznex") : item.author_name}</Link>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
        </div>
      </div>
      <div className="absolute right-2 top-2 z-10 sm:right-5 sm:top-5">
        <BookmarkButton variant="icon" item={{ id: item.id, title: item.title, category: item.band || t("antennas.rfSystem", "Sistem RF"), url: href, icon: "antenna" }} />
      </div>
    </article>
  );
}
