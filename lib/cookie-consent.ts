export const CONSENT_TTL_MS = 365 * 24 * 60 * 60 * 1000;

export function readConsent(): "acceptat" | "refuzat" | null {
  try {
    const value = localStorage.getItem("reznex_cookie_consent");
    const at = localStorage.getItem("reznex_cookie_consent_at");
    const age = at ? Date.now() - Date.parse(at) : NaN;
    if (!Number.isFinite(age) || age < 0 || age >= CONSENT_TTL_MS) return null;
    return value === "acceptat" || value === "refuzat" ? value : null;
  } catch {
    return null;
  }
}

export function clearAnalyticsStorage() {
  try { localStorage.removeItem("reznex_analytics_visitor"); } catch { /* Storage blocked. */ }
  // First-party analytics cookies can exist at host and parent-domain scope.
  const host = location.hostname.split(".");
  const domains = ["", ...host.map((_, i) => host.slice(i).join("."))];
  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=")[0];
    if (!/^(_ga(?:_|$)|_gid$|_gat(?:_|$))/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${domain};` : ""}`;
    }
  }
}
