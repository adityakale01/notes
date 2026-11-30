// Generated at build time. Keeps the app working offline.
const VERSION = '642b42791ff4'
const CACHE = 'notes-' + VERSION
const FILES = ["./","./apple-touch-icon.png","./assets/export-agBhODxL.js","./assets/index-4CKUX3S9.js","./assets/index-C6hubwef.js","./assets/index-C6xHUsg2.js","./assets/index-CHWSN6kv.js","./assets/index-DWnsgLXD.css","./assets/pdf-gh-BrLFn.js","./assets/pdf.worker.min-DgRcL-GR.js","./assets/pdf.worker.min-yatZIOMy.mjs","./assets/web-Dx0Uk_fQ.js","./assets/web-P6-PiTY7.js","./favicon-32.png","./icon-192.png","./icon-512.png","./licenses.txt","./manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('notes-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

// The page asks for this when the person taps "Update".
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    // Always open instantly from the saved copy; updates arrive through a new service worker.
    event.respondWith(caches.open(CACHE).then((c) => c.match('./', { ignoreVary: true })).then((hit) => hit || fetch(req)))
    return
  }
  // OCR engine files: kept in their own cache (not replaced on updates), fetched the first time.
  if (new URL(req.url).pathname.includes('/ocr/')) {
    event.respondWith(
      caches.open('ossera-ocr').then((c) =>
        c.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => (res.ok && c.put(req, res.clone()), res))),
      ),
    )
    return
  }
  // ignoreVary: some servers mark files as varying by headers the browser sends, which would hide the saved copy.
  event.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req)))
})
