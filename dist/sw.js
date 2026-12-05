// Service worker: lets RelayLab open and run without internet once a device has visited it.
//
// - Pages (navigations): network first, so an update shows as soon as the device is online;
//   if the network fails or takes longer than NETWORK_TIMEOUT_MS, the saved copy is used.
// - Everything else from this site: saved copy first. JS/CSS URLs carry a content hash
//   (?v=...), so a changed file always has a new URL and is never served stale.
//
// The block between the GENERATED markers is written by `npm run stamp`; do not edit it by hand.

// BEGIN GENERATED
const VERSION = '5ee0bea9';
const PRECACHE = [
  'app.js?v=299f3ad6',
  'bright.css?v=b57dcf8e',
  'building-catalog.js?v=068d4eaa',
  'building-engine.js?v=5da8026d',
  'building-examples.js?v=ca1630ab',
  'building-symbols.js?v=2e918f64',
  'catalog-search.js?v=0c0fed6a',
  'catalog.js?v=c9c56505',
  'commercial-devices.js?v=e792efde',
  'dark.css?v=26b0b988',
  'device-guides.js?v=db7dcfb6',
  'editor-geometry.js?v=83540eff',
  'electrical-parts.js?v=b4c1868a',
  'engine.js?v=f96d2c78',
  'equipment-view.css?v=c63a1878',
  'example-guides.js?v=90438359',
  'example-layouts.js?v=4e59fdeb',
  'example-upgrades.js?v=8dac0c4b',
  'examples.js?v=51880eca',
  'fault-display.js?v=d76514ed',
  'favicon.svg',
  'fonts/ibm-plex-sans-thai-latin-2a1bc932.woff2',
  'fonts/ibm-plex-sans-thai-latin-50cf74f0.woff2',
  'fonts/ibm-plex-sans-thai-latin-82ddd365.woff2',
  'fonts/ibm-plex-sans-thai-latin-ed45a51e.woff2',
  'fonts/ibm-plex-sans-thai-latin-ext-1c5d96f1.woff2',
  'fonts/ibm-plex-sans-thai-latin-ext-20e71a86.woff2',
  'fonts/ibm-plex-sans-thai-latin-ext-4f4de58f.woff2',
  'fonts/ibm-plex-sans-thai-latin-ext-5dd17f81.woff2',
  'fonts/ibm-plex-sans-thai-thai-0862e44c.woff2',
  'fonts/ibm-plex-sans-thai-thai-2d66381c.woff2',
  'fonts/ibm-plex-sans-thai-thai-7e01c133.woff2',
  'fonts/ibm-plex-sans-thai-thai-ea935955.woff2',
  'fonts/inter-latin-3100e775.woff2',
  'fonts/inter-latin-ext-34b9c504.woff2',
  'group-selection.js?v=1fd10517',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'index.html',
  'load-pictures.js?v=8ed9260e',
  'manifest.webmanifest',
  'more-examples.js?v=c1f6949a',
  'motor-view.js?v=43191524',
  'plant-examples.js?v=4672c0e7',
  'plant-model.js?v=a4237a3a',
  'plant-parts.js?v=7b0ab3b4',
  'plant-symbols.js?v=289bc633',
  'pneumatic-app.js?v=34fd94cf',
  'pneumatic-model.js?v=e846c7e6',
  'pneumatic-symbols.js?v=5a9f74ad',
  'pneumatics.css?v=dad430ca',
  'pneumatics.html',
  'reference-renderer.js?v=11818837',
  'reference-symbols.js?v=6205b79a',
  'reference-symbols.json',
  'runtime-display.js?v=14f6ac0c',
  'sound.js?v=9d3b5030',
  'split-button.js?v=5da15523',
  'style.css?v=5d0a1827',
  'symbols.html',
  'symbols.js?v=176456e9',
  'terminal-numbers.js?v=c4ccdba3',
  'vendor/LICENSE',
  'vendor/OrbitControls.js',
  'vendor/Projector.js',
  'vendor/SVGRenderer.js',
  'vendor/three.module.min.js',
  'wire-colors.js?v=ba5e9a69',
  'wire-crossings.js?v=688768bc',
  'wire-routing.js?v=cc7fc65c',
  'wiring-bench-76.js?v=923a7571',
  'wiring-view-76.js?v=f4ed9d3e',
];
// END GENERATED

const CACHE = 'relaylab-' + VERSION;
const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('relaylab-') && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Cache key for a page: no query string, and a folder URL means its index.html.
function pageKey(request) {
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  if (url.pathname.endsWith('/')) url.pathname += 'index.html';
  return url.href;
}

async function page(request) {
  const cache = await caches.open(CACHE);
  const key = pageKey(request);
  const network = fetch(request).then((response) => {
    if (response.ok) cache.put(key, response.clone());
    return response;
  });
  network.catch(() => {}); // a failure after the saved copy was served is not an error
  const slow = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS))
    .then(() => cache.match(key))
    .then((saved) => saved || network);
  try {
    return await Promise.race([network, slow]);
  } catch {
    return (await cache.match(key)) || Response.error();
  }
}

async function asset(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === 'navigate' ? page(request) : asset(request));
});
