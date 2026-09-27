import "server-only";
import { createHash } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";

export type CommunityContentType = "antennas" | "memes" | "projects" | "vault";
export type CommunityTranslationFields = Record<string, string>;

export function hashTranslationSource(fields: CommunityTranslationFields) {
  return createHash("sha256").update(JSON.stringify(fields)).digest("hex");
}

export async function getCachedContentTranslation(
  entity: CommunityContentType,
  entityId: string | number,
  fields: CommunityTranslationFields
): Promise<CommunityTranslationFields> {
  if (!Object.keys(fields).length) return {};
  const { data } = await supabaseAdmin
    .from("content_translations")
    .select("translated_content")
    .eq("entity_type", entity)
    .eq("entity_id", String(entityId))
    .eq("source_hash", hashTranslationSource(fields))
    .eq("target_locale", "en")
    .maybeSingle();
  return data?.translated_content && typeof data.translated_content === "object"
    ? data.translated_content as CommunityTranslationFields
    : {};
}
