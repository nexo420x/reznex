/** Parse a cached JSON translation while keeping the original value on bad data. */
export function translatedJsonValue<T>(source: T, translation: unknown): T {
  if (typeof translation !== "string" || !translation.trim()) return source;
  try {
    const parsed: unknown = JSON.parse(translation);
    if (Array.isArray(source)) return (Array.isArray(parsed) ? parsed : source) as T;
    if (source && typeof source === "object") {
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed as T : source;
    }
    return source;
  } catch {
    return source;
  }
}

export function translatedStringArray(source: unknown, translation: unknown): string[] {
  const original = Array.isArray(source)
    ? source.filter((value): value is string => typeof value === "string")
    : [];
  return translatedJsonValue(original, translation).filter((value): value is string => typeof value === "string");
}
