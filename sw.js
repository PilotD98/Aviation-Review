/* Recurrent service worker: makes the app work offline.

   Strategy: stale-while-revalidate for everything on this origin. A page load is
   answered from the cache at once (so it works with no signal), and each file is
   re-fetched in the background; the next launch uses the fresh copies. When the
   re-fetched index.html differs from the cached one, the open page is told so it
   can offer a reload. Nothing here needs a version bump when content changes:
   only edit FILES when a file is added, renamed or removed
   (scripts/validate.mjs fails if this list and index.html disagree). */
'use strict';

var CACHE = 'recurrent-v1';
var FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'data-regs.js',
  'data-ifr.js',
  'data-ops.js',
  'data-weather.js',
  'data-aero.js',
  'data-systems.js',
  'data-airspace.js',
  'data-aeromed.js',
  'data-foi.js',
  'data-more.js',
  'data-lessons-a.js',
  'data-lessons-b.js',
  'data-examiner.js',
  'assets/fonts/bricolage-grotesque-latin.woff2',
  'assets/fonts/ibm-plex-sans-latin-400-normal.woff2',
  'assets/fonts/ibm-plex-sans-latin-400-italic.woff2',
  'assets/fonts/ibm-plex-sans-latin-500-normal.woff2',
  'assets/fonts/ibm-plex-sans-latin-600-normal.woff2',
  'assets/icons/icon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* cache: 'reload' skips the HTTP cache so a first install never stores a stale copy. */
      return Promise.all(FILES.map(function (f) {
        return fetch(new Request(f, { cache: 'reload' })).then(function (res) {
          if (!res.ok) throw new Error(f + ' ' + res.status);
          return cache.put(f, res);
        });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('recurrent-') === 0 && k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isPage(req, url) {
  return req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
}

function refresh(cache, key, req, page) {
  return fetch(new Request(req.url, { cache: 'no-cache' })).then(function (res) {
    if (!res || !res.ok || res.type !== 'basic') return res;
    if (!page) return cache.put(key, res.clone()).then(function () { return res; });
    /* For the page itself, compare with what is cached and tell open tabs when it changed. */
    return Promise.all([cache.match(key), res.clone().text()]).then(function (r) {
      var oldRes = r[0], fresh = r[1];
      return (oldRes ? oldRes.text() : Promise.resolve(null)).then(function (old) {
        return cache.put(key, res.clone()).then(function () {
          if (old !== null && old !== fresh) {
            return self.clients.matchAll({ type: 'window' }).then(function (cs) {
              cs.forEach(function (c) { c.postMessage({ type: 'recurrent-update' }); });
            });
          }
        });
      });
    }).then(function () { return res; });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var page = isPage(req, url);
  var key = page ? 'index.html' : req;
  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(key, { ignoreSearch: true }).then(function (hit) {
        var net = refresh(cache, key, req, page);
        if (hit) { event.waitUntil(net.catch(function () { /* offline: keep the cached copy */ })); return hit; }
        return net.catch(function () {
          return new Response('Offline, and this file has not been saved yet.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
        });
      });
    })
  );
});
