const CACHE_NAME = "dhairya-portfolio-v4";

const CORE_ASSETS = [
  "/",
  "/about",
  "/education",
  "/projects",
  "/certificates",
  "/contact",
  "/404.html",
  "/styles.css",
  "/app.js",
  "/site.webmanifest",
  "/icon-512.png",
  "/icon-192.png",
  "/favicon.png",
  "/dhairya.png",
  "/1789836994385.jpg",
  "/og-image-300kb.webp"
];

async function cacheSameOriginResponse(request, response) {
  if (
    response &&
    response.ok &&
    response.type === "basic" &&
    new URL(request.url).origin === self.location.origin
  ) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((asset) => cache.add(asset)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          cacheSameOriginResponse(event.request, response).catch(() => {});
          return response;
        })
        .catch(async () => {
          return (
            (await caches.match(event.request)) ||
            (await caches.match("/")) ||
            Response.error()
          );
        })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        cacheSameOriginResponse(event.request, response).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
