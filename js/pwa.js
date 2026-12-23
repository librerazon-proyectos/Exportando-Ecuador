/* ---------- Aviso de actualización y Service Worker ----------
   v0.15.7 (H3.8): sale de index.html para poder activar la política de seguridad (CSP) sin scripts incrustados. */
/* Instala la app en el teléfono para usarla sin señal (no corre al abrir el archivo HTML suelto). */
(function () {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  var recargando = false, aviso = document.getElementById("pwa-aviso");
  function mostrar(reg) {
    aviso.hidden = false;
    document.getElementById("pwa-actualizar").onclick = function () {
      aviso.hidden = true;
      if (reg.waiting) reg.waiting.postMessage({type: "SKIP_WAITING"});
      /* Si el navegador no cambia de versión enseguida, se recarga igual: el aviso nunca se queda pegado. */
      setTimeout(function () { if (!recargando) { recargando = true; location.reload(); } }, 2500);
    };
    document.getElementById("pwa-cerrar").onclick = function () { aviso.hidden = true; };
  }
  navigator.serviceWorker.addEventListener("controllerchange", function () { if (recargando) return; recargando = true; location.reload(); });
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      if (reg.waiting && navigator.serviceWorker.controller) mostrar(reg);
      reg.addEventListener("updatefound", function () {
        var nuevo = reg.installing; if (!nuevo) return;
        nuevo.addEventListener("statechange", function () { if (nuevo.state === "installed" && navigator.serviceWorker.controller) mostrar(reg); });
      });
      /* Revisa si hay versión nueva cada vez que la persona vuelve a la app con señal. */
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && navigator.onLine) reg.update().catch(function () {}); });
    }).catch(function () {});
  });
})();
