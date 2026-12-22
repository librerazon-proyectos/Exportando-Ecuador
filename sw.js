/* Exportando Ecuador · Service Worker
   Guarda la app en el teléfono para que funcione sin señal después de la primera visita.
   CADA VEZ QUE SE PUBLIQUE UNA VERSIÓN NUEVA, CAMBIAR CACHE_VERSION (p. ej. "exportando-v0.15.0"). */
const CACHE_VERSION = "exportando-v0.15.6";
const FUENTES = "exportando-fuentes";

/* Lo que se guarda al instalar: la app completa y sus datos (las versiones archivadas se guardan solo si se abren). */
const BASE = ["./", "index.html", "manifest.webmanifest", "bitacora.json", "css/base.css", "css/componentes.css", "css/fuentes.css", "css/responsive.css", "css/portada.css", "js/app.js", "js/config.js", "js/ecuador.js", "js/estado.js", "js/faq.js", "js/hojas.js", "js/instalar.js", "js/portada.js", "js/utilidades.js", "js/vistas-ecuador.js", "js/vistas-tratados.js", "fuentes/barlow-condensed-700.woff2", "fuentes/barlow-condensed-800.woff2", "fuentes/plus-jakarta-sans.woff2", "img/firma-blanco.png", "img/logo-blanco.png", "iconos/apple-touch-icon.png", "iconos/icono-192.png", "iconos/icono-512.png", "iconos/icono-maskable-512.png", "datos/brechas.json", "datos/tratados.json", "agente/banco-preguntas.json"];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(BASE.map(u => new Request(u, {cache: "reload"})))));
  /* No se activa sola: espera a que la persona toque "Actualizar" (mensaje SKIP_WAITING). */
});

self.addEventListener("activate", ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE_VERSION && k !== FUENTES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("message", ev => { if (ev.data && ev.data.type === "SKIP_WAITING") self.skipWaiting(); });

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* Tipografías de Google: se guardan la primera vez; sin señal se usan las del sistema. */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    ev.respondWith(caches.open(FUENTES).then(c => c.match(req).then(r => r || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== self.location.origin) return; /* enlaces a instituciones: necesitan señal */

  /* Abrir la app (también con ?equipo o #equipo): siempre la copia guardada de esta versión. */
  if (req.mode === "navigate" && !/\/versiones\//.test(url.pathname)) {
    ev.respondWith(caches.match("index.html").then(r => r || fetch(req)));
    return;
  }

  /* App y datos: primero lo guardado de esta versión (así nunca se mezclan datos de dos versiones).
     Versiones archivadas y demás: lo guardado si existe y se actualiza en segundo plano. */
  ev.respondWith(caches.open(CACHE_VERSION).then(c => c.match(req, {ignoreSearch: true}).then(guardado => {
    const red = fetch(req).then(res => { if (res.ok && !BASE.some(b => url.pathname.endsWith("/" + b))) c.put(req, res.clone()); return res; });
    if (guardado) { red.catch(() => {}); return guardado; }
    return red;
  })));
});
