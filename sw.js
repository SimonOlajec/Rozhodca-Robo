const VERSION = 'rozhodca-robo-v1';
const SHELL = ['./', './index.html', './favicon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
const BASE = {"id": "./", "name": "Rozhodca Robo", "short_name": "Rozhodca Robo", "description": "Časovač striedania a počítadlo skóre.", "lang": "sk", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "any", "background_color": "#EDF1F6", "theme_color": "#EDF1F6", "categories": ["sports", "utilities"], "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"}, {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"}, {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]};
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'rr-meta' && k !== 'rr-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// aplikácia pošle zvolenú tému; manifest podľa nej dostane farby úvodnej obrazovky
self.addEventListener('message', e => { if (e.data && e.data.type === 'theme') e.waitUntil(caches.open('rr-meta').then(c => c.put('theme', new Response(e.data.dark ? 'dark' : 'light')))); });
async function manifest() {
  const r = await (await caches.open('rr-meta')).match('theme');
  const dark = r && (await r.text()) === 'dark';
  const c = dark ? '#0D0A12' : '#EDF1F6';
  return new Response(JSON.stringify({ ...BASE, background_color: c, theme_color: c }), { headers: { 'Content-Type': 'application/manifest+json' } });
}
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || !/^https?:$/.test(url.protocol)) return;
  if (url.origin === location.origin && url.pathname.endsWith('/manifest.webmanifest')) { e.respondWith(manifest()); return; }
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !fonts) return;
  const store = fonts ? 'rr-fonts' : VERSION;
  e.respondWith(caches.open(store).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: false });
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
  }));
});
