// service worker — pirate-battle-3d
// كل شيء محلي الآن: Three.js مضمّن (three.min.js) والسفن والبيئة تُبنى
// إجرائيًا في الكود — لا CDN ولا نماذج خارجية، فاللعبة تعمل أوفلاين من أول مرة.
const CACHE = 'pirate-battle-3d-v9';
const PREFIX = 'pirate-battle-3d-';
const CORE = ['./', './index.html', './three.min.js', './icon.svg', './manifest.json', './install.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
