/* ---------- Analítica anónima (v0.15.8) ----------
   GoatCounter (cuenta de Libre Razón): sin cookies y sin datos personales. Cuenta:
   - cada pantalla, con su dirección (#/mercados/quinua/…/china/comercial → /mercados/quinua/…/china/comercial);
   - eventos: la app instalada en Android ("evento/instalada") y cada vez que se abre la app instalada ("evento/abre-instalada").
   No cuenta en el modo equipo (?equipo), ni en el archivo HTML suelto, ni sin señal (esas visitas se pierden: las cifras son un piso).
   Si GoatCounter no carga (bloqueador, sin señal), la app funciona igual. */
const ANALITICA = !EQUIPO && /^https?:$/.test(location.protocol);
let GC_PEND = [], GC_ULTIMA = null;
function contar(path, title, evento){
  if (!ANALITICA) return;
  const gc = window.goatcounter;
  if (!gc || !gc.count) { GC_PEND.push([path, title, evento]); return; }
  try { gc.count({path, title, event:!!evento}); } catch (e) {}
}
/* Se llama en cada render: solo cuenta si la pantalla cambió. */
function contarPantalla(titulo){
  const p = aRuta(st).replace(/^#/, "") || "/inicio";
  if (p === GC_ULTIMA) return; GC_ULTIMA = p;
  contar(p, titulo || "Exportando Ecuador");
}
(function(){
  if (!ANALITICA) return;
  const vaciar = () => { const xs = GC_PEND; GC_PEND = []; xs.forEach(x => contar(...x)); };
  const s = document.getElementById("gc-script");
  if (s) s.addEventListener("load", vaciar);
  window.addEventListener("load", () => setTimeout(vaciar, 0));
  try { if (matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) {
    if (sessionStorage.getItem("exportando-abre") !== "1") { sessionStorage.setItem("exportando-abre", "1"); contar("evento/abre-instalada", "Abre la app instalada", true); } } } catch (e) {}
})();
