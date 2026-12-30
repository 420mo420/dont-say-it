// Legt das Spiel auf dem Handy ab, damit es auch ohne Internet startet.
const LAGER = 'dont-say-it-5';
const DATEIEN = ['./', 'karten.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png'];
const SCHRIFT = "https://fonts.googleapis.com/css2?family=Fredoka:wdth,wght@75..125,300..700&display=swap";
addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(LAGER);
  await c.addAll(DATEIEN.map(u => new Request(u, { cache: 'reload' })));
  try {
    const r = await fetch(SCHRIFT), css = await r.clone().text();
    await c.put(SCHRIFT, r);
    await Promise.all([...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]))].map(u => c.add(u)));
  } catch {}
  skipWaiting();
})()));
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('dont-say-it-') && k !== LAGER) await caches.delete(k);
  await clients.claim();
})()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const c = await caches.open(LAGER);
    const da = await c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' });
    const netz = fetch(e.request).then(r => { if (r.ok && da) c.put(e.request, r.clone()); return r; });
    if (da) { e.waitUntil(netz.catch(() => {})); return da; }
    return netz;
  })());
});
