"use client";

import { useEffect, useMemo, useState } from "react";

type Entity = "antennas" | "memes" | "projects" | "vault" | "pinouts";
type FieldTranslations = Record<string, string>;

export async function prefetchContentTranslation(entity: Entity, id: string | number) {
  try {
    await fetch("/api/content-translation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Generation is requested only after a successful publish. The normal
      // English browsing path below is deliberately cache-read-only.
      body: JSON.stringify({ entity, ids: [String(id)], mode: "generate" }),
      keepalive: true,
    });
  } catch {
    // Leave the published source text in place if the one-time prefetch fails.
  }
}

/** Lazily loads cached English translations for the public community content on screen. */
export function useContentTranslations(entity: Entity, ids: Array<string | number>, locale: string) {
  const [translations, setTranslations] = useState<Record<string, FieldTranslations>>({});
  const stableIds = useMemo(
    () => [...new Set(ids.map(String).filter(Boolean))].sort(),
    // A joined value avoids a new effect run when callers create an array on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ids.join("|")]
  );
  const idKey = stableIds.join("|");

  useEffect(() => {
    if (locale !== "en" || !stableIds.length) {
      setTranslations({});
      return;
    }
    const controller = new AbortController();
    setTranslations({});

    void (async () => {
      const batches: string[][] = [];
      for (let offset = 0; offset < stableIds.length; offset += 10) {
        batches.push(stableIds.slice(offset, offset + 10));
      }
      const results = await Promise.all(batches.map(async (batch) => {
        const response = await fetch("/api/content-translation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entity, ids: batch, mode: "read" }),
          signal: controller.signal,
        });
        if (!response.ok) return {};
        const payload = await response.json();
        return payload.translations && typeof payload.translations === "object"
          ? payload.translations as Record<string, FieldTranslations>
          : {};
      }));
      if (!controller.signal.aborted) setTranslations(Object.assign({}, ...results));
    })().catch(() => {
      // Keep the source text visible if the translation service is not configured or unavailable.
    });

    return () => controller.abort();
  }, [entity, idKey, locale, stableIds]);

  return translations;
}
