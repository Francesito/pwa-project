/* A small app-shell worker; Firebase and other API traffic stays network-only. */
const CACHE_NAME = 'luma-shell-v2';
const APP_SHELL = [
  '/',
  '/manifest.webmanifest',
  '/luma.svg',
  '/luma-192.png',
  '/luma-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    fetch('/', { cache: 'reload' }).then(response => {
      if (!response.ok) { throw new Error('Could not load the app shell.'); }
      return response.text().then(html => ({ response: response, html: html }));
    }).then(shell => caches.open(CACHE_NAME).then(cache => {
      const resources = APP_SHELL.slice(1);
      const assetPattern = /<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+\.(?:js|css)(?:\?[^"']*)?)["'][^>]*>/gi;
      let match;
      while ((match = assetPattern.exec(shell.html)) !== null) {
        resources.push(new URL(match[1], self.location.origin).pathname);
      }
      return cache.put('/', shell.response.clone()).then(() => Promise.all(resources.map(path =>
        fetch(path).then(asset => {
          if (!asset.ok) { throw new Error('Could not cache app resource: ' + path); }
          return cache.put(path, asset);
        })
      )));
    }))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Serve navigations from the network first, falling back to the cached app shell.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/')));
    return;
  }

  // Cache only versioned/static file types. Do not cache Firestore or auth calls.
  if (/\.(?:css|js|svg|png|jpe?g|gif|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }))
    );
  }
});
