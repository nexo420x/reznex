import "server-only";

import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export const SITEMAP_ORIGIN = "https://www.reznex.ro";

type PublicRecord = {
  id: string;
  slug: string | null;
  image_url?: string | null;
  images?: unknown;
};

function imageUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim() || value.length > 2048) return null;
  try {
    const url = new URL(value, SITEMAP_ORIGIN);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password) return null;
    if (/\/storage\/v1\/object\/(?:sign|authenticated)\//.test(url.pathname)) return null;
    if ([...url.searchParams.keys()].some((key) => /token|signature|credential/i.test(key))) return null;
    url.hash = "";
    return url.href.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  } catch {
    return null;
  }
}

export async function publicContentSitemap(): Promise<MetadataRoute.Sitemap> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.warn("Public sitemap skipped: missing Supabase public configuration");
    return [];
  }

  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const sources = [
    { table: "projects", path: "projects", columns: "id,slug,image_url", reserved: ["new", "wip"] },
    { table: "antennas", path: "antene", columns: "id,slug,images", reserved: [] },
  ];

  const groups = await Promise.all(sources.map(async (source) => {
    const entries: MetadataRoute.Sitemap = [];
    let cursor: string | undefined;

    try {
      while (true) {
        let query = client.from(source.table).select(source.columns)
          .not("slug", "is", null).neq("slug", "").order("id", { ascending: true }).limit(500);
        if (cursor) query = query.gt("id", cursor);
        const { data, error } = await query.abortSignal(AbortSignal.timeout(10000));
        if (error) {
          console.warn(`Public sitemap could not read ${source.table}: ${error.code || "unavailable"}`);
          break;
        }
        const records = data as unknown as PublicRecord[] | null;
        if (!records?.length) break;

        for (const record of records) {
          const slug = record.slug;
          if (!slug || !/^[\p{L}\p{N}][\p{L}\p{N}\p{M}_-]*$/u.test(slug) || source.reserved.includes(slug)) continue;
          const canonical = `${SITEMAP_ORIGIN}/${source.path}/${encodeURIComponent(slug)}`;
          if (canonical.length > 2048) continue;
          const candidates = source.table === "projects" ? [record.image_url] : Array.isArray(record.images) ? record.images : [];
          const images = [...new Set(candidates.map(imageUrl).filter((value): value is string => value !== null))].slice(0, 5);
          entries.push({
            url: canonical,
            ...(images.length ? { images } : {}),
          });
        }

        const nextCursor = records[records.length - 1].id;
        if (nextCursor === cursor) {
          console.warn(`Public sitemap pagination stalled for ${source.table}`);
          break;
        }
        cursor = nextCursor;
        if (entries.length > 49000) throw new Error("Public sitemap must be split before exceeding the URL limit");
      }
    } catch (err) {
      console.warn(`Public sitemap fallback for ${source.table}:`, err instanceof Error ? err.message : "unavailable");
    }

    return entries;
  }));

  return groups.flat();
}
