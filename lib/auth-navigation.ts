const AUTH_PATHS = /^\/(?:login|register|auth)(?:\/|$)/;

/** Accept only local app destinations, never an external or auth-loop URL. */
export function safeNextPath(value: string | null | undefined, fallback = "/account"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u001f]/.test(value)) return fallback;
  try {
    const url = new URL(value, "https://reznex.local");
    const decoded = decodeURIComponent(url.pathname);
    if (url.origin !== "https://reznex.local" || decoded.startsWith("//") || /[\\\u0000-\u001f]/.test(decoded) || AUTH_PATHS.test(decoded) || decoded.startsWith("/api/")) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch { return fallback; }
}

export function authHref(next: string, intent?: string) {
  const params = new URLSearchParams({ next: safeNextPath(next) });
  if (intent) params.set("intent", intent);
  return `/login?${params}`;
}

export function currentDestination() {
  return safeNextPath(window.location.pathname + window.location.search + window.location.hash);
}
