"use client";

import { useEffect, useMemo, useState } from "react";

type Entity = "antennas" | "memes" | "projects" | "vault" | "pinouts";
type FieldTranslations = Record<string, string>;
type TranslationMap = Record<string, FieldTranslations>;

const generationInFlight = new Map<string, Promise<TranslationMap>>();

function generateMissingTranslations(entity: Entity, ids: string[]) {
  const key = `${entity}:${ids.join("|")}`;
  const existing = generationInFlight.get(key);
  if (existing) return existing;

  const request = fetch("/api/content-translation", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ entity, ids, mode: "generate" }),
    keepalive: true,
  }).then(async (response) => {
    if (!response.ok) return {};
    const payload = await response.json();
    return payload.translations && typeof payload.translations === "object"
      ? payload.translations as TranslationMap
      : {};
  }).catch(() => ({} as TranslationMap)).finally(() => {
    generationInFlight.delete(key);
  });

  generationInFlight.set(key, request);
  return request;
}

export async function prefetchContentTranslation(entity: Entity, id: string | number) {
  try {
    // New content is prefetched immediately after a successful publish.
    await generateMissingTranslations(entity, [String(id)]);
  } catch {
    // Leave the published source text in place if the one-time prefetch fails.
  }
}

/** Loads cached EN copy and fills only missing translation-cache entries. */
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
        const cached = payload.translations && typeof payload.translations === "object"
          ? payload.translations as Record<string, FieldTranslations>
          : {};
        if (!controller.signal.aborted) {
          setTranslations((current) => ({ ...current, ...cached }));
        }
        // Backfill only cache misses. The server rechecks the source hash before
        // calling the model, so translated records never incur another LLM call.
        // Vault resources have bundled EN copy and should not trigger a paid backfill.
        if (entity === "vault") return cached;
        const missing = batch.filter((id) => !cached[id]);
        if (!missing.length) return cached;
        const generated = await generateMissingTranslations(entity, missing);
        return { ...cached, ...generated };
      }));
      if (!controller.signal.aborted) setTranslations(Object.assign({}, ...results));
    })().catch(() => {
      // Keep the source text visible if the translation service is not configured or unavailable.
    });

    return () => controller.abort();
  }, [entity, idKey, locale, stableIds]);

  return translations;
}
