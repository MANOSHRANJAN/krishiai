// sw.js — Krishi AI service worker.
// Cache-first for static app shell, network-first for HTML, runtime cache for everything else.

const CACHE = "krishi-ai-v4";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css",
  "./js/app.js",
  "./js/router.js",
  "./js/storage.js",
  "./js/ui.js",
  "./js/i18n.js",
  "./js/icons.js",
  "./js/voice.js",
  "./js/chrome.js",
  "./js/modules/onboarding.js",
  "./js/modules/home.js",
  "./js/modules/doctor.js",
  "./js/modules/assistant.js",
  "./js/modules/fertilizer.js",
  "./js/modules/weather.js",
  "./js/modules/mandi.js",
  "./js/modules/recommend.js",
  "./js/modules/market.js",
  "./js/modules/schemes.js",
  "./js/data/crops.js",
  "./js/data/diseases.js",
  "./js/data/fertilizers.js",
  "./js/data/locations.js",
  "./js/data/weather.js",
  "./js/data/mandi.js",
  "./js/data/qa.js",
  "./js/data/schemes.js",
  "./js/data/marketplace.js",
  "./js/data/recommendations.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // don't intercept cross-origin

  const isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");

  if (isHTML) {
    // Network-first for navigations so updates roll out fast; fall back to cached index.html
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first for everything else
  e.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(r => {
        if (r.ok && r.type === "basic") {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return r;
      }).catch(() => cached);
    })
  );
});
