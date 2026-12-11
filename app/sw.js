// Service worker: caches the kids' game so it works offline after the first visit.
// Bump VERSION whenever any file changes; tests check that every kids' file is listed.
// The grown-ups account page (account/) is never cached: it always goes to the network.
const VERSION = 'v5';
const CACHE = `cosmo-${VERSION}`;
const ACCOUNT_PATH = new URL('./account/', self.location.href).pathname;
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/main.js',
  './js/ui.js',
  './js/util.js',
  './js/speech.js',
  './js/sound.js',
  './js/store.js',
  './js/adaptive.js',
  './js/robot.js',
  './js/gate.js',
  './js/setup.js',
  './js/contact.js',
  './js/content/index.js',
  './js/content/bank.js',
  './js/content/math.js',
  './js/content/reading.js',
  './js/content/vocabulary.js',
  './js/content/spelling.js',
  './js/content/science.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('cosmo-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(ACCOUNT_PATH) || url.pathname === ACCOUNT_PATH.slice(0, -1)) {
    // Network only. Offline, show a short note instead of a browser error.
    event.respondWith(fetch(req).catch(() => new Response(
      'You are offline. The grown-ups account page needs the internet. Kid mode still works offline.',
      { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })));
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))),
  );
});
