// İnternet olmadan da açılabilmesi için uygulama dosyalarını önbelleğe alır.
const ONBELLEK = "arac-ajanda-v2";
const DOSYALAR = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== ONBELLEK).map(x => caches.delete(x)))));
  self.clients.claim();
});
// Önce internetten güncelini dene, olmazsa önbellekteki sürümü kullan
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const kopya = r.clone(); caches.open(ONBELLEK).then(c => c.put(e.request, kopya)); return r; })
      .catch(() => caches.match(e.request))
  );
});
