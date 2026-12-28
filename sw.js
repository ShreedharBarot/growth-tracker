const CACHE_NAME = 'sridhar-growth-v27';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './icon-192.png',
        './icon-512.png',
        './images/swamiji/darshan-1.webp',
        './images/swamiji/darshan-2.webp',
        './images/swamiji/darshan-3.webp',
        './scriptures/vach-gi.json',
        './scriptures/vach-sarangpur.json',
        './scriptures/vach-kariyani.json',
        './scriptures/vach-loya.json',
        './scriptures/vach-panchala.json',
        './scriptures/vach-gii.json',
        './scriptures/vach-vartal.json',
        './scriptures/vach-amdavad.json',
        './scriptures/vach-giii.json',
        './scriptures/vach-additional.json',
        './scriptures/vachanamrut_summaries.json',
        './scriptures/vato-p1.json',
        './scriptures/vato-p2.json',
        './scriptures/vato-p3.json',
        './scriptures/vato-p4.json',
        './scriptures/vato-p5.json',
        './scriptures/vato-p6.json',
        './scriptures/vato-p7.json',
      ]).catch(() => {})
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
