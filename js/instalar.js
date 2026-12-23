/* ---------- Instalar la app (v0.15.3, prueba) ----------
   Un solo mensaje con el botón azul "Instalar la app", sin instrucciones (decisión de Paco, 10 dic 2026).
   - Sale la primera vez que se abre la app en un celular cuyo navegador permite instalar con un toque (Chrome, Edge).
   - Se muestra una sola vez por teléfono; se cierra con la ×. Al instalar, no vuelve nunca.
   - En el pie de Inicio queda "Instalar la app" mientras se pueda instalar con un toque.
   - En iPhone y en Firefox no aparece nada: ahí el navegador no deja instalar con un botón. */
let EVENTO_INSTALAR = null, INSTALAR_PLATAFORMA = null;
const leerLS = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const ponerLS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
window.addEventListener("beforeinstallprompt", ev => { ev.preventDefault(); EVENTO_INSTALAR = ev; avisoUnaVez(); if (st.pantalla === "inicio" && DATOS) render(); });
window.addEventListener("appinstalled", () => { ponerLS("exportando-instalada", "1"); contar("evento/instalada", "App instalada", true); EVENTO_INSTALAR = null; if (document.querySelector("#hoja [data-instalar]")) cerrarHoja(); /* v0.15.7 (H3.12) */ if (DATOS) render(); });
const instalada = () => { try { return leerLS("exportando-instalada") === "1" || matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } };
const sePuedeInstalar = () => !instalada() && (location.protocol !== "file:" || !!window.MOSTRAR_INSTALAR);
function plataforma(){
  if (INSTALAR_PLATAFORMA) return INSTALAR_PLATAFORMA; /* solo para pruebas */
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Firefox\//.test(ua)) return "firefox";
  return "computadora";
}
const esCelular = () => ["ios", "android"].includes(plataforma());
const ICO_INST = {
  compartir:'<path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>',
  agregar:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  tocar:'<path d="M9 11V5a2 2 0 0 1 4 0v6"/><path d="M13 10a2 2 0 0 1 4 0v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-1.5-2.5a1.6 1.6 0 0 1 2.6-1.8L9 14"/>',
  menu:'<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
  icono:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><rect x="9" y="7" width="6" height="6" rx="1.5"/><path d="M11 18h2"/>',
  pantalla:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  marcador:'<path d="M6 3h12v18l-6-4-6 4z"/>'
};
/* Mensaje corto: solo el botón azul. Aparece únicamente donde el navegador permite instalar con un toque
   (Chrome y Edge en Android y computadora). En iPhone y Firefox no sale, porque ahí el botón no puede instalarla. */
function abrirInstalar(){
  const cel = esCelular();
  abrirHoja(`<div class="inst-cab"><span class="inst-ico">${ic(ICO_INST[cel ? "icono" : "pantalla"], 26, 2)}</span><p style="margin:0">Ábrela desde un ícono, como cualquier app, y úsala <b>sin internet</b>.</p></div>
    <button type="button" class="btn primary" data-instalar="1">${ic(ICO_INST.agregar, 20, 2.2)}Instalar la app</button>`, cel ? "Instala la app en tu celular" : "Instala la app en tu computadora");
}
const sePuedeConUnToque = () => sePuedeInstalar() && !!EVENTO_INSTALAR;
/* Enlace del pie de Inicio, para instalarla después si cerró el mensaje. */
const botonInstalarPie = () => sePuedeConUnToque() ? `<button type="button" class="datos-btn" style="color:inherit" data-instalar-ver="1">${ic(ICO_INST[esCelular() ? "icono" : "pantalla"], 16, 2.2)} Instalar la app</button>` : "";
/* El mensaje automático: una sola vez, solo en celular, cuando la app ya cargó y el navegador avisó que se puede instalar. */
function avisoUnaVez(){
  if (!esCelular() || !sePuedeConUnToque() || leerLS("exportando-instalar-visto") === "1") return;
  const intentar = (n) => {
    if (portadaAbierta()) { setTimeout(() => intentar(n), 1000); return; }
    if (!DATOS || document.getElementById("hoja").innerHTML) { if (n < 20) setTimeout(() => intentar(n + 1), 1000); return; }
    if (!sePuedeConUnToque()) return;
    ponerLS("exportando-instalar-visto", "1"); abrirInstalar();
  };
  setTimeout(() => intentar(0), 1500);
}
document.addEventListener("click", async ev => {
  const t = ev.target.closest("[data-instalar],[data-instalar-ver]"); if (!t) return;
  if (t.dataset.instalarVer) return abrirInstalar();
  if (!EVENTO_INSTALAR) return;
  EVENTO_INSTALAR.prompt();
  try { const r = await EVENTO_INSTALAR.userChoice; if (r && r.outcome === "accepted") ponerLS("exportando-instalada", "1"); } catch (e) {}
  EVENTO_INSTALAR = null; cerrarHoja(); render();
});
