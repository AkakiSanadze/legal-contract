const CACHE_NAME = "legal-contract-cache-v39";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./about.html",
  "./llms.txt",
  "./schema.json",
  "./robots.txt",
  "./sitemap.xml",
  "./css/main.css",
  "./css/utilities.css",
  "./css/preview.css",
  "./css/responsive.css",
  "./js/app.js",
  "./js/agent-api.js",
  "./js/about.js",
  "./js/form.js",
  "./js/i18n.js",
  "./js/pdf.js",
  "./js/preview.js",
  "./js/signature.js",
  "./js/security.js",
  "./js/storage.js",
  "./js/templates.js",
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
          .filter((name) => name.startsWith('legal-contract-cache-'))
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') return;

  let url;
  try {
    url = new URL(event.request.url);
  } catch {
    return;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isSameOrigin = url.origin === self.location.origin;
  const isAllowedCacheOrigin =
    isSameOrigin ||
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  const isCacheableResponse = (response) =>
    Boolean(
      response &&
      response.status === 200 &&
      isAllowedCacheOrigin &&
      !response.headers.get('Cache-Control')?.toLowerCase().includes('no-store')
    );
  const isMetadataDoc = isSameOrigin && /\/(?:schema\.json|llms\.txt|manifest\.json|sitemap\.xml|robots\.txt)$/.test(url.pathname);
  const isNetworkFirst =
    event.request.mode === 'navigate' ||
    event.request.destination === 'script' ||
    event.request.destination === 'style' ||
    event.request.destination === 'document' ||
    isMetadataDoc;

  if (isNetworkFirst) {
    event.respondWith(
      fetch(event.request)
        .then(async (response) => {
          if (!url.search && isCacheableResponse(response)) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(async () => {
          const match = isSameOrigin
            ? await caches.match(event.request, { ignoreSearch: true })
            : await caches.match(event.request);
          if (match) return match;
          if (event.request.mode === 'navigate') {
            return (await caches.match('./index.html')) || Response.error();
          }
          return Response.error();
        })
    );
    return;
  }

  // Cache first for static assets (images, fonts); preserve query params for external fonts
  event.respondWith(
    (isSameOrigin ? caches.match(event.request, { ignoreSearch: true }) : caches.match(event.request))
      .then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        return fetch(event.request).then(async (response) => {
          if (isCacheableResponse(response)) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          }
          return response;
        });
      })
      .catch(() => Response.error())
  );
});
