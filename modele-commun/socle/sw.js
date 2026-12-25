// Hors ligne après la première ouverture. Une nouvelle version remplace l'ancienne au complet.
const VERSION = '{{version}}', BASE = {{base}}, FILMS = {{films}};
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'films') e.waitUntil(caches.open(VERSION).then(async (c) => { for (const f of FILMS) if (!await c.match(f)) await c.add(f).catch(() => {}); })); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const r = await caches.match(e.request, { ignoreSearch: true, ignoreVary: true });
    if (!r) return fetch(e.request);
    // lecture d'une vidéo ou d'un son par morceaux
    const m = /bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range') || '');
    if (!m) return r;
    const b = await r.blob(), a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || '', 'Content-Range': `bytes ${a}-${z}/${b.size}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' } });
  })());
});
