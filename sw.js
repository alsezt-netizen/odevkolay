// Site bir kez açıldıktan sonra internetsiz de çalışsın diye dosyaları telefonda saklar
const DEPO = 'odevkolay-833b122f9e';
const DOSYALAR = ['./', 'manifest.webmanifest', 'simge-192.png', ...["parca/p-asm-js-e5a6389e87.bin","parca/p-js-a7f8eff7cb.bin","parca/p-wasm-f0e49f07d5.bin","parca/p-stdlib-b79d1e1229.bin","parca/p-banka-de7fe7197d.bin","parca/p-yazi-88435b2168.bin"]];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(DEPO).then((d) => d.addAll(DOSYALAR)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((adlar) => Promise.all(adlar.filter((a) => a !== DEPO).map((a) => caches.delete(a))))
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Sayfa: önce internet (güncel olsun), yoksa saklanan. Parçalar: önce saklanan.
  e.respondWith(
    e.request.mode === 'navigate'
      ? fetch(e.request).catch(() => caches.match('./'))
      : caches.match(e.request).then((r) => r ?? fetch(e.request))
  );
});
