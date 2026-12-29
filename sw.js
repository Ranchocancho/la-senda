/* La Senda · service worker: la app abre aunque no haya conexión.
   Sube el número de versión cada vez que publiques cambios. */
const VERSION = 'la-senda-v84';
const ARCHIVOS = [
  './', 'index.html', 'css/app.css', 'css/tema.css', 'js/iconos.js', 'fonts/cardo-400.woff', 'fonts/senda-runas.woff', 'fonts/cinzel-400.woff2', 'fonts/cinzel-700.woff2', 'fonts/pinyon-400.woff2', 'fonts/grenze-gotisch.woff2', 'fonts/ebgaramond.woff2', 'fonts/ebgaramond-i.woff2', 'fonts/cardo-700.woff', 'fonts/crimson-400.woff', 'fonts/crimson-400i.woff', 'fonts/crimson-600.woff', 'fonts/crimson-700.woff', 'firebase-config.js',
  'js/data.js', 'js/stickers.js', 'js/taller.js', 'js/arte.js', 'js/rutas.js', 'js/logros.js', 'js/lecturas.js', 'js/referencias.js', 'js/lecturas2.js', 'js/ejercicios.js', 'js/forja2.js', 'js/forja3.js', 'js/nutricion.js', 'js/frutas.js', 'js/retos.js', 'js/glosario.js', 'js/recetas.js', 'js/batch.js', 'js/batch-extra.js', 'js/cocina2.js', 'js/alimentos.js', 'js/nutri.js', 'js/nutri2.js', 'js/coccion.js', 'js/archivo.js', 'js/archivo2.js', 'js/archivo3.js', 'js/archivo4.js', 'js/archivo5.js', 'js/archivo6.js', 'js/ninas.js', 'js/escenas.js', 'js/cronica.js', 'js/cronica3.js', 'js/cronica4.js', 'js/cronica5.js', 'js/mapa-tm.js', 'js/atlas.js', 'js/voz.js', 'js/escenas2.js', 'js/imagenes.js', 'js/mundo.js', 'js/cromos.js', 'js/pergamino.js', 'js/store.js', 'js/tania.js', 'js/tania2.js', 'js/tania3.js', 'js/tania4.js', 'js/raices.js', 'js/trama.js', 'js/desvios.js', 'js/calendario.js', 'js/encuentros.js', 'js/runas.js', 'js/jefes.js', 'js/sellos.js', 'js/pegatinas3.js', 'js/laminas.js', 'js/buzon.js', 'js/app.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'la-senda-letras').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Archivos propios: primero la red (para coger cambios), si no hay red, la copia guardada. */
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // letras de Google Fonts: se guardan la primera vez para poder usarlas sin conexión
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open('la-senda-letras').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }).catch(() => r))));
    return;
  }
  if (url.origin !== location.origin) return;
  // v80 · solo se guarda lo que llega bien; si falla una imagen, se usa la copia guardada
  // (o se deja fallar, para que la app ponga su dibujo de repuesto), nunca la página de la app
  const esPagina = e.request.mode === 'navigate' || e.request.destination === 'document';
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return res; }
        return caches.match(e.request, { ignoreSearch: true }).then(r => r || res);
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (esPagina ? caches.match('index.html') : Response.error())))
  );
});
