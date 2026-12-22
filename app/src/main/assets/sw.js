// Offline support.
// The page itself: fetch it from the network first, so a new version shows the moment the app is
// opened online; use the cached copy only when offline (or the network takes over 4 seconds).
// Icons and other files: serve from the cache at once and refresh it in the background.
// Bump CACHE to force everyone onto a new set of files.
const CACHE = 'spansk-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isPage = req => req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  if (isPage(req)) {
    e.respondWith(caches.open(CACHE).then(async cache => {
      const slow = new Promise(r => setTimeout(r, 4000));
      try {
        const res = await Promise.race([fetch(req, { cache: 'no-store' }), slow.then(() => { throw new Error('slow'); })]);
        if (res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch {
        return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./index.html'));
      }
    }));
    return;
  }

  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req)
      .then(res => { if (res.ok) cache.put(req, res.clone()); return res; })
      .catch(() => hit);
    return hit || fresh;
  }));
});
