// Lets the installed game open offline. Online, the newest version always wins.
const CACHE = 'wizarding-school-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('wizarding-school-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const save = async (req, res) => {
  if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
  return res;
};
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {          // fonts: saved copy first
    e.respondWith(caches.match(req).then(hit => hit || fetch(req.url, { mode: 'cors', credentials: 'omit' }).then(res => save(req, res))));
  } else if (url.origin === location.origin) {                            // the game: newest first, saved copy when offline
    e.respondWith(fetch(req).then(res => save(req, res))
      .catch(async () => (await caches.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' && await caches.match('./')) || Response.error()));
  }
});
