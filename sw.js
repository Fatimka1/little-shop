const CACHE = 'kidshop-v16';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png','voice/apple.mp3','voice/apple_please.mp3','voice/banana.mp3','voice/banana_please.mp3','voice/bread.mp3','voice/bread_please.mp3','voice/buckwheat.mp3','voice/buckwheat_please.mp3','voice/c_apple.mp3','voice/c_apple_please.mp3','voice/c_banana.mp3','voice/c_banana_please.mp3','voice/c_bread.mp3','voice/c_bread_please.mp3','voice/c_carrot.mp3','voice/c_carrot_please.mp3','voice/c_cheese.mp3','voice/c_cheese_please.mp3','voice/c_gapple.mp3','voice/c_gapple_please.mp3','voice/c_grapes.mp3','voice/c_grapes_please.mp3','voice/c_milk.mp3','voice/c_milk_please.mp3','voice/car.mp3','voice/car_please.mp3','voice/carrot.mp3','voice/carrot_please.mp3','voice/cheese.mp3','voice/cheese_please.mp3','voice/choco.mp3','voice/choco_please.mp3','voice/cream.mp3','voice/cream_please.mp3','voice/dumplings.mp3','voice/dumplings_please.mp3','voice/egg.mp3','voice/egg_please.mp3','voice/grapes.mp3','voice/grapes_please.mp3','voice/juice.mp3','voice/juice_please.mp3','voice/khychin.mp3','voice/khychin_please.mp3','voice/lakum.mp3','voice/lakum_please.mp3','voice/milk.mp3','voice/milk_please.mp3','voice/orange.mp3','voice/orange_please.mp3','voice/pies.mp3','voice/pies_please.mp3','voice/salt.mp3','voice/salt_please.mp3','voice/tea.mp3','voice/tea_please.mp3'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isPage = req.mode === 'navigate' || /\/(index\.html)?(\?.*)?$/.test(new URL(req.url).pathname);
  if (isPage) {
    // Page: always try the fresh version first, fall back to the saved copy offline
    e.respondWith(fetch(req, { cache: 'no-store' }).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res; })
      .catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
});
