/* Reznex caches only a public workshop shell and immutable assets. No API/auth responses. */
/* Installed application shell with full brand logo and per-device preferences. */
const VERSION = "reznex-shell-security-v2";
const STATIC = "reznex-static-security-v2";
const CORE = ["/offline.html", "/icons/app-192.png", "/icons/app-512.png", "/icons/badge-96.png", "/logo.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(CORE.map(url => new Request(url, { cache: "reload" })))));
});
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});
async function cacheAsset(url) {
  const parsed = new URL(url, self.location.origin);
  if (parsed.origin !== self.location.origin || !parsed.pathname.startsWith("/_next/static/")) return;
  const cache = await caches.open(STATIC);
  if (await cache.match(parsed.href)) return;
  const response = await fetch(parsed.href, { credentials: "omit" });
  if (!response.ok) throw new Error("Nu am putut descărca fișierele aplicației.");
  await cache.put(parsed.href, response);
}
self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") { self.skipWaiting(); return; }
  if (event.data?.type !== "PREPARE") return;
  event.waitUntil((async () => {
    try {
      const response = await fetch("/atelier", { credentials: "omit", cache: "reload" });
      if (!response.ok || new URL(response.url).pathname !== "/atelier") throw new Error("Atelierul nu poate fi descărcat acum.");
      const text = await response.clone().text();
      const assets = Array.isArray(event.data.assets) ? event.data.assets.slice(0, 160) : [];
      for (const match of text.matchAll(/(?:src|href)="([^"<>]*\/_next\/static\/[^"<>]+)"/g)) assets.push(match[1].replaceAll("&amp;", "&"));
      await Promise.all([...new Set(assets)].map(cacheAsset));
      await (await caches.open(VERSION)).put("/atelier", response);
      event.ports[0]?.postMessage({ ok: true });
    } catch (error) { event.ports[0]?.postMessage({ ok: false, error: error.message }); }
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (CORE.includes(url.pathname)) { event.respondWith(caches.match(request).then(cached => cached || fetch(request))); return; }
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      // Only explicit offline preparation owns the cache. Ordinary browsing never
      // evicts a saved workshop's chunks or grows storage without a user action.
      return response;
    })());
    return;
  }
  if (request.mode !== "navigate") return;
  event.respondWith((async () => {
    try { return await fetch(request); }
    catch {
      if (url.pathname === "/atelier") return (await caches.match("/atelier")) || (await caches.match("/offline.html"));
      return Response.redirect(new URL("/atelier?offline=1", self.location.origin).href, 302);
    }
  })());
});
self.addEventListener("push", event => {
  let data = {};
  try { data = event.data?.json() || {}; } catch { /* Generic notification is still displayed. */ }
  const url = typeof data.url === "string" && /^\/(projects|atelier)(\/|\?|$)/.test(data.url) ? data.url : "/atelier?tab=profile";
  event.waitUntil(self.registration.showNotification(String(data.title || "Reznex").slice(0, 100), {
    body: String(data.body || "Ai o noutate în comunitate.").slice(0, 200),
    icon: "/icons/app-192.png", badge: "/icons/badge-96.png", tag: String(data.id || "reznex"), data: { url },
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/atelier", self.location.origin);
  if (target.origin !== self.location.origin) return;
  event.waitUntil(self.clients.openWindow(target.href));
});
