// Service worker : permet d'ouvrir l'outil sans internet
const CACHE = 'cmet-controle-sante-v4';
const FICHIERS = ['./controle-sante.html', './controle-sante.webmanifest', './icone-controle-sante-192.png', './icone-controle-sante-512.png', './icone-controle-sante-maskable-512.png', './html2pdf.bundle.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('cmet-controle-sante-') && x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
// Réseau d'abord (pour recevoir les mises à jour), cache si pas de connexion
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !FICHIERS.some(f => u.pathname.endsWith(f.slice(1)))) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
