const CACHE_NAME = "proveedores-v3"; // ⚠️ CAMBIAMOS A v3 PARA FORZAR EL BORRADO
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
  self.skipWaiting(); // Fuerza la activación inmediata
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => {
          console.log("🗑️ Borrando caché antigua:", k);
          return caches.delete(k);
        })
      );
    })
  );
  self.clients.claim(); // Toma el control de la página al instante
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;
  if (
    url.includes("firestore.googleapis.com") || 
    url.includes("firebaseio.com") || 
    url.includes("googleapis.com") && !url.includes("cdnjs")
  ) {
    return; 
  }
  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request);
    })
  );
});
