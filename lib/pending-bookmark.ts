import type { FavoriteItem } from "@/context/FavoritesContext";

const KEY = "reznex:pending-bookmark";
export function rememberBookmark(item: FavoriteItem) {
  sessionStorage.setItem(KEY, JSON.stringify({ item, createdAt: Date.now() }));
}
export function pendingBookmark(): FavoriteItem | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (!value || Date.now() - value.createdAt > 30 * 60 * 1000) return null;
    const item = value.item;
    if (typeof item?.id !== "string" || typeof item.title !== "string" || typeof item.category !== "string" || typeof item.url !== "string" || !item.url.startsWith("/") || item.url.startsWith("//")) return null;
    return item;
  } catch { return null; }
}
export function clearPendingBookmark() {
  try { sessionStorage.removeItem(KEY); } catch { /* Storage may be disabled. */ }
}
