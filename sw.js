const CACHE_NAME = "proveedores-v2"; // Cambiado a v2 para forzar actualización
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
      console.log("📦 Guardando en caché archivos locales...");
      return cache.addAll(ARCHIVOS_LOCALES);
    })
  );
  self.skipWaiting();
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
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;

  // 🚨 REGLA DE ORO: Ignorar Firebase para que vaya directo a la red
  if (
    url.includes("firestore.googleapis.com") || 
    url.includes("firebaseio.com") || 
    url.includes("googleapis.com") && !url.includes("cdnjs")
  ) {
    return; 
  }

  e.respondWith(
    caches.match(e.request).then((res) => {
      if (res) {
        return res; 
      }
      return fetch(e.request);
    })
  );
});