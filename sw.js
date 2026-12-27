// ── Inventur Scanner – Service Worker ────────────────────────────────────────
// WICHTIG: CACHE_NAME hochzählen (v2, v3, …) bei jedem Deployment.
// Das löst die Update-Erkennung im Browser aus.
const CACHE_NAME = 'inventur-v74';
const SHARE_CACHE = 'inventur-share'; // geteilte XLSX, muss ein Update überleben

// App-Shell (müssen alle erfolgreich geladen werden)
const CORE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './data/masterlist.json',
];

// CDN-Bibliotheken (best-effort; kein Abbruch wenn offline)
// zxing-wasm (Reader + WASM binary) wird nur auf iOS geladen; transitive Abhängigkeiten
// (share.js, zxing_reader.wasm) werden vom fetch-Handler beim ersten Scan gecacht.
const CDN_URLS = [
  'https://cdn.jsdelivr.net/npm/zxing-wasm@2.1.2/dist/es/reader/index.js',
  'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
];

// ── MESSAGE: manuelles SKIP_WAITING (Update-Button im Expert-Mode) ───────────
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

// ── INSTALL: Cache befüllen + sofort aktivieren ──────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // cache: 'reload' umgeht den HTTP-Cache (GitHub Pages: 10 Min) → nie alte index.html im neuen Cache
    await cache.addAll(CORE_URLS.map(u => new Request(u, { cache: 'reload' })));
    await Promise.allSettled(CDN_URLS.map(u => cache.add(u)));
    await self.skipWaiting(); // nicht auf Tab-Schliessung warten
  })());
});

// ── ACTIVATE: Alte Caches löschen ───────────────────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME && k !== SHARE_CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// ── SHARE TARGET: Eingehende Datei cachen + weiterleiten ─────────────────────
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  if (event.request.method === 'POST' && url.searchParams.has('share-target')) {
    event.respondWith((async () => {
      const formData = await event.request.formData();
      const file = formData.get('file');
      if (file && file.size > 0) {
        const cache = await caches.open(SHARE_CACHE);
        await cache.put('incoming-file', new Response(await file.arrayBuffer(), {
          headers: {
            'Content-Type': file.type || 'application/octet-stream',
            'X-Filename': file.name || 'shared.xlsx',
          }
        }));
      }
      const appUrl = new URL('./', self.location.href);
      appUrl.searchParams.set('share-incoming', '1');
      return Response.redirect(appUrl.toString(), 303);
    })());
    return;
  }
});

// Sofort klonen (bevor die Seite den Body liest) und den SW bis zum Schreiben am Leben halten
function putInCache(event, res) {
  if (!res.ok) return;
  const copy = res.clone();
  event.waitUntil(
    caches.open(CACHE_NAME).then(c => c.put(event.request, copy)).catch(() => {})
  );
}

// ── FETCH: Cache-Strategie ───────────────────────────────────────────────────
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET') return; // Share-Target-POST: siehe oben

  // Analytics: nativ durchlassen, nicht cachen
  if (url.hostname === 'script.google.com' || url.hostname === 'script.googleusercontent.com') return;

  // masterlist.json: Network-first → immer aktuellste Daten
  if (url.pathname.endsWith('masterlist.json')) {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          putInCache(event, res);
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Alles andere: Cache-first, Netzwerk als Fallback
  // Seitenaufrufe ohne Query vergleichen, damit ?share-incoming=1 / ?u=… auch offline laden
  const matchOpts = { ignoreSearch: event.request.mode === 'navigate' };
  event.respondWith(
    caches.match(event.request, matchOpts).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(res => {
        putInCache(event, res);
        return res;
      });
    })
  );
});

