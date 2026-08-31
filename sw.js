const CACHE_NAME = "legal-contract-cache-v7";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./about.html",
  "./css/main.css",
  "./css/preview.css",
  "./css/responsive.css",
  "./js/bundle.js",
  "./js/app.js",
  "./js/i18n.js",
  "./js/templates.js",
  "./js/storage.js",
  "./js/signature.js",
  "./js/form.js",
  "./js/preview.js",
  "./js/pdf.js",
  "./templates/rental-ka.json",
  "./templates/rental-en.json",
  "./templates/rental-ru.json",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable.png",
  "./assets/icons/icon.svg",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png",
  "./assets/icons/favicon.ico"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
