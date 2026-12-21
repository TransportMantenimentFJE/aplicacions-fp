/* Web FP · funcionament sense connexió.
   Guarda al navegador una còpia dels fitxers de l'aplicació (mai dades d'alumnat ni de professorat).
   Cada vegada que s'obre una pàgina amb connexió, es baixa la versió nova per a la vegada següent.
   Quan s'afegeixi o es tregui un fitxer de la web, cal actualitzar la llista i pujar el número de VERSIO. */
const VERSIO = 'fp-v10';
const FITXERS = [
  "index.html",
  "manifest.webmanifest",
  "cobertures/index.html",
  "aules/index.html",
  "programacions/index.html",
  "passa-no-passa/index.html",
  "compartit/estil.css",
  "compartit/barra.js",
  "compartit/departaments.js",
  "compartit/logo/logo-barra.png",
  "compartit/icones/icona-32.png",
  "compartit/icones/icona-180.png",
  "compartit/icones/icona-192.png",
  "compartit/icones/icona-512.png",
  "compartit/icones/icona-maskable-512.png",
  "compartit/lib/pdf.min.js",
  "compartit/lib/pdf.worker.min.js",
  "compartit/lib/jszip.min.js",
  "compartit/lib/xlsx.full.min.js",
  "compartit/tipografies/tipografies.css",
  "compartit/tipografies/barlow-condensed-500-latin-ext.woff2",
  "compartit/tipografies/barlow-condensed-500-latin.woff2",
  "compartit/tipografies/barlow-condensed-600-latin-ext.woff2",
  "compartit/tipografies/barlow-condensed-600-latin.woff2",
  "compartit/tipografies/barlow-condensed-700-latin-ext.woff2",
  "compartit/tipografies/barlow-condensed-700-latin.woff2",
  "compartit/tipografies/jetbrains-mono-400-latin-ext.woff2",
  "compartit/tipografies/jetbrains-mono-400-latin.woff2",
  "compartit/tipografies/public-sans-400-latin-ext.woff2",
  "compartit/tipografies/public-sans-400-latin.woff2"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIO).then(c => c.addAll(FITXERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSIO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Només es responen peticions d'aquesta mateixa web; qualsevol altra (per exemple, Microsoft 365) passa directament. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSIO);
    let url = req.url.split('#')[0];
    if (url.endsWith('/')) url += 'index.html';
    const desat = await cache.match(url, {ignoreSearch: true});
    const nou = fetch(req).then(r => {
      if (r.ok && r.type === 'basic') cache.put(url, r.clone());
      return r;
    }).catch(() => null);
    if (desat) { try { e.waitUntil(nou); } catch (_) {} return desat; }
    return (await nou) || new Response('Sense connexió i sense còpia desada d\'aquesta pàgina.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  })());
});
