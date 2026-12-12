/* global self, caches, Request, URL, fetch, Response */
/* Fysen's installable web app uses the live Next.js application.
 * Cache only the neutral offline document. Never cache menus, results, prices,
 * authenticated pages, API data, requests, or Next.js flight responses here.
 */
const OFFLINE_CACHE = "fysen-offline-shell-v1";
const OFFLINE_PATH = "/fysen-offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(OFFLINE_CACHE);
    await cache.add(new Request(OFFLINE_PATH, { cache: "reload" }));
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) =>
      name.startsWith("fysen-offline-shell-") && name !== OFFLINE_CACHE
    ).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname === "/api" || url.pathname.startsWith("/api/")) return;
  event.respondWith((async () => {
    try {
      return await fetch(request);
    } catch {
      const cache = await caches.open(OFFLINE_CACHE);
      return await cache.match(OFFLINE_PATH) ?? new Response(
        "Fysen trenger nettforbindelse for å vise oppdaterte menyer.",
        { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } },
      );
    }
  })());
});
