// Service worker de l'application web : garde l'interface disponible hors
// ligne. Les données (API) ne passent pas par ici ; leur cache est dans IndexedDB.
const VERSION = "classique-v1";
const SHELL = ["./", "index.html", "shim.js", "styles.js", "background.js", "bg-works.js", "bg-labels.js", "works.js", "app.js",
  "manifest.webmanifest", "icons/192.png", "icons/512.png", "icons/maskable-512.png", "icons/favicon-32.png", "icons/favicon.svg", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Interface : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
// « no-cache » : le navigateur revérifie chaque fichier auprès du serveur au lieu
// de resservir sa copie HTTP (GitHub Pages la garde 10 minutes après une mise à jour).
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" })
    .then((res) => {
      // Page déplacée (ex. ancienne adresse github.io vers le nom de domaine) :
      // une ouverture de page ne peut pas recevoir une réponse déjà redirigée,
      // on renvoie donc le navigateur vers la nouvelle adresse.
      if (res.redirected) return e.request.mode === "navigate" ? Response.redirect(res.url, 302) : res;
      const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return res;
    })
    .catch(() => caches.match(e.request)));
});
