// Saves the game on the device so it opens with no internet.
// Online: the newest files are fetched every time, so edits show up on their own.
// Offline (or slow wifi): the saved copy is used.
const VERSION = "lily-dress-v24";
const FILES = ["./", "index.html", "manifest.webmanifest", "lily.png", "lily-cheer.png", "lily-twirl.png", "lily-think.png", "harper.svg", "backdrops/beach-day.jpg", "backdrops/birthday-bash.jpg", "backdrops/christmas.jpg", "backdrops/fairy-garden.jpg", "backdrops/pajama-party.jpg", "backdrops/pizza-party.jpg", "backdrops/rainbow-pop.jpg", "backdrops/royal-ball.jpg", "backdrops/space-explorer.jpg", "backdrops/spooky-night.jpg", "backdrops/winter-wonderland.jpg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fonts/baloo-2-latin-600-normal.woff2", "fonts/baloo-2-latin-800-normal.woff2", "fonts/nunito-latin-600-normal.woff2", "fonts/nunito-latin-800-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      // Try the network first, but give up after 3 seconds and use the saved copy.
      const res = await Promise.race([
        fetch(req, { cache: "no-cache" }),
        new Promise((_, no) => setTimeout(() => no(new Error("slow")), 3000)),
      ]);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
