"use client";

import { useEffect, useMemo, useState } from "react";

type Entity = "antennas" | "memes" | "projects" | "vault" | "pinouts" | "wip_projects" | "wip_updates" | "wip_photos";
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

export async function prefetchContentTranslations(entity: Entity, ids: string[]) {
  const unique = [...new Set(ids)];
  for (let offset = 0; offset < unique.length; offset += 10) {
    await generateMissingTranslations(entity, unique.slice(offset, offset + 10));
  }
}

/** Loads cached EN copy and fills only missing translation-cache entries. */
export function useContentTranslations(entity: Entity, ids: Array<string | number>, locale: string, sourceVersion = "") {
  const inputKey = ids.join("|");
  const stableIds = useMemo(
    () => [...new Set(inputKey.split("|").filter(Boolean))].sort(),
    [inputKey]
  );
  const idKey = stableIds.join("|");
  const resultKey = `${entity}:${idKey}:${locale}:${sourceVersion}`;
  const [result, setResult] = useState<{ key: string; translations: TranslationMap }>({ key: "", translations: {} });

  useEffect(() => {
    if (locale !== "en" || !stableIds.length) {
      return;
    }
    const controller = new AbortController();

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
          setResult((current) => ({ key: resultKey, translations: { ...(current.key === resultKey ? current.translations : {}), ...cached } }));
        }
        // Backfill only cache misses. The server rechecks the source hash before
        // calling the model, so translated records never incur another LLM call.
        // Vault resources have bundled EN copy and should not trigger a paid backfill.
        if (entity === "vault" || entity.startsWith("wip_")) return cached;
        const missing = batch.filter((id) => !cached[id]);
        if (!missing.length) return cached;
        const generated = await generateMissingTranslations(entity, missing);
        return { ...cached, ...generated };
      }));
      if (!controller.signal.aborted) setResult({ key: resultKey, translations: Object.assign({}, ...results) });
    })().catch(() => {
      // Keep the source text visible if the translation service is not configured or unavailable.
    });

    return () => controller.abort();
  }, [entity, idKey, locale, stableIds, resultKey]);

  return result.key === resultKey ? result.translations : {};
}
