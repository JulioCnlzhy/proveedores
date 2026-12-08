const CACHE_NAME = "proveedores-v5-iphone"; // Versión nueva
const ARCHIVOS_LOCALES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARCHIVOS_LOCALES);
    })
  );
  self.skipWaiting(); // Fuerza la activación
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) {
            console.log("🗑️ Borrando caché antigua:", k);
            return caches.delete(k);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;

  // 🚨 Ignorar Firebase
  if (
    url.includes("firestore.googleapis.com") || 
    url.includes("firebaseio.com") || 
    url.includes("googleapis.com") && !url.includes("cdnjs")
  ) {
    return; 
  }

  // Network First para el HTML (para que siempre busque la última versión)
  if (e.request.mode === 'navigate' || url.endsWith('index.html') || url.endsWith('/')) {
    e.respondWith(
      fetch(e.request).catch(() => caches.match(e.request))
    );
    return;
  }

  // Cache First para lo demás
  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request);
    })
  );
});
