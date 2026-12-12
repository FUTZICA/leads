/* Leads — service worker.
   Guarda os arquivos do próprio app para abrir rápido e funcionar como app instalado.
   Sempre tenta a versão mais nova primeiro (assim todo mundo recebe as atualizações);
   sem internet, usa a cópia guardada. Mapa e buscas vão direto para a internet. */
const CACHE = 'leads-v5';
const ASSETS = [
  './', './index.html', './app.js', './previa.js', './mp4-muxer.js', './manifest.webmanifest',
  './leaflet.js', './leaflet.css', './maplibre-gl.js', './maplibre-gl.css', './leaflet-maplibre-gl.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('leads-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }) // sempre confere se há versão nova (rápido quando nada mudou)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
