/* ---------- render y eventos (v0.15) ---------- */
const NAV = [
  {id:"inicio", t:"Inicio", i:"home"},
  {id:"mercados", t:"Mercados", i:"comercial"},
  {id:"ruta", t:"Mi ruta", i:"ruta"},
  {id:"dudas", t:"Dudas", i:"duda"},
  {id:"contacto", t:"Capacítate", i:"gorra"}
];
const PIDE_PRODUCTO = ["presentacion", "mercado", "capa", "comparativo", "ruta", "tema", "miavance"];
let AVISO_PRODUCTO = false, PRIMER_RENDER = true;

function render(){
  CITAS = [];
  const app = document.getElementById("app");
  let pant = st.pantalla;
  if (!st.prod && PIDE_PRODUCTO.includes(pant)) { pant = "inicio"; AVISO_PRODUCTO = true; }
  if (pant === "capa" && !(T() && P())) pant = "mercado";
  const f = {inicio:pInicio, presentacion:pPresentacion, mercado:pMercado, capa:pCapa, comparativo:pComparativo, avance:pAvance, comparar:pComparar, ruta:pRuta, tema:pTema, miavance:pMiAvance, problemas:pProblemas, faq:pFaq, contacto:pContacto}[pant] || pInicio;
  const sec = st.pantalla === "comparar" && !st.sit ? "mercados" : pant === "tema" && st.desdeFaq ? "dudas" : RUTA_SEC[pant] || "inicio"; /* v0.15.7 (H3.6) */
  document.getElementById("nav-global").innerHTML = `<img class="nav-logo" src="${LOGO}" alt="" width="150" height="43">` + NAV.map(n => `<button type="button" data-nav="${n.id}" ${n.id === sec ? 'aria-current="page"' : ""}><span>${ic(I[n.i], 22)}</span>${n.t}</button>`).join("");
  app.className = "app";
  app.innerHTML = `<div class="screen">${AVISO_PRODUCTO && pant === "inicio" ? `<div class="aviso-prod" role="status">${ic(I.alerta, 18, 2.5)}<span>Primero elige tu producto. Después te llevamos a esa sección.</span></div>` : ""}${f()}</div>` + (pant === "inicio" || pant === "avance" || !EQUIPO ? "" : `<div class="proto-note"><span><b>${VERSION_PRUEBA ? "Versión de prueba" : "Prototipo"} con datos de los 5 tratados.</b> La app lee el archivo de datos del script. Los textos sencillos y las líneas arancelarias están pendientes de validación.</span><span style="display:flex;gap:16px;flex-wrap:wrap"><button type="button" class="datos-btn" data-datos="1">Ver estado de los datos</button><button type="button" class="datos-btn" data-ir="avance">Versiones y bitácora · ${APP_VERSION}</button></span></div>`);
  AVISO_PRODUCTO = false;
  /* Título de la pestaña, anuncio para lectores de pantalla y foco en el título nuevo (no en la primera carga). */
  const h1 = app.querySelector("h1"), tit = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : "Exportando Ecuador";
  document.title = (pant === "inicio" ? "" : tit + " · ") + "Exportando Ecuador";
  if (h1) { h1.id = "contenido"; h1.tabIndex = -1; }
  if (NAV_FOCO && !PRIMER_RENDER && h1) { h1.focus({preventScroll:true}); document.getElementById("anuncio").textContent = tit; }
  NAV_FOCO = false; PRIMER_RENDER = false;
  contarPantalla(document.title); /* v0.15.8: analítica anónima */
  if (pant === "comparar") setTimeout(() => { const c = document.querySelector('.chips [aria-pressed="true"]'); if (c) c.scrollIntoView({inline:"center", block:"nearest"}); }, 0);
}
function resaltar(id){
  const el = document.getElementById(id); if (!el) return;
  if (el.tagName === "DETAILS") el.open = true;
  el.scrollIntoView({block:"start"}); { const tb = document.querySelector(".tabs"); window.scrollBy(0, -((tb ? tb.getBoundingClientRect().bottom : 72) + 8)); } el.classList.add("resalta"); setTimeout(() => el.classList.remove("resalta"), 1800);
}

document.addEventListener("click", ev => {
  const s = ev.target.closest("#saltar");
  if (s) { ev.preventDefault(); const h = document.getElementById("contenido"); if (h) h.focus(); return; }
  const t = ev.target.closest("[data-nav],[data-atras],[data-sub],[data-tema-paso],[data-reiniciar],[data-reiniciar-si],[data-prod],[data-pres6],[data-mk],[data-ir],[data-capa],[data-pres],[data-acc],[data-cita],[data-cerrar],[data-datos],[data-filtro],[data-cmp],[data-tema],[data-perfil],[data-inst],[data-prov],[data-certs],[data-glos],[data-relb],[data-lcs],[data-sit],[data-elmk],[data-faq],[data-faq-ir],[data-faq-mk],[data-faq-pres],[data-faq-q],[data-ancla],[data-sel-prod],[data-sel-mk],[data-sel-pres],[data-sel-abrir]");
  if (!t) return;
  if (t.dataset.cerrar !== undefined) { if (ev.target === t || t.tagName === "BUTTON") cerrarHoja(); return; }
  if (faqClick(t)) return;
  if (t.dataset.nav) {
    const n = t.dataset.nav;
    if (n === "inicio") return ir({pantalla:"inicio"});
    if (n === "dudas") return ir({pantalla:"problemas", sit:null});
    if (n === "contacto") return ir({pantalla:"contacto"});
    if (!st.prod) { AVISO_PRODUCTO = true; return ir({pantalla:"inicio"}); }
    if (n === "mercados") return ir({pantalla:st.pres6 ? "mercado" : "presentacion"});
    if (n === "ruta") return ir({pantalla:"ruta"});
  }
  if (t.dataset.atras) return volver(t.dataset.atras);
  if (t.dataset.sub) return ir({sub:t.dataset.sub}, true);
  if (t.dataset.temaPaso) return ir({pantalla:"tema", temaB:t.dataset.temaPaso, sub:"pasos"});
  if (t.dataset.reiniciar) return hojaReiniciar();
  if (t.dataset.reiniciarSi) { CHECKS = {}; guardarChecks(); cerrarHoja(); render(); document.getElementById("anuncio").textContent = "Tu avance se borró."; return; }
  if (t.dataset.cita !== undefined) return hojaCita(+t.dataset.cita);
  if (t.dataset.datos) return hojaDatos();
  if (t.dataset.inst) return hojaInst(t.dataset.inst);
  if (t.dataset.prov) return hojaProv(t.dataset.prov);
  if (t.dataset.certs) return hojaCerts(t.dataset.certs);
  if (t.dataset.lcs) return hojaLcs(t.dataset.lcs);
  if (t.dataset.relb) { cerrarHoja(false, true); return ir({pantalla:"comparar", tema:t.dataset.relb, sit:null}); }
  if (t.dataset.glos) return hojaGlos(t.dataset.glos);
  if (t.dataset.tema) { cerrarHoja(false, true); return ir({pantalla:"tema", temaB:t.dataset.tema, sub:"pasos"}); }
  if (t.dataset.perfil) { st.perfil = t.dataset.perfil; guardar(); return render(); }
  if (t.dataset.cmp) { cerrarHoja(false, true); return st.pantalla === "comparar" ? ir({tema:t.dataset.cmp}, true) : ir({pantalla:"comparar", tema:t.dataset.cmp, sit:null}); }
  if (t.dataset.sit) { const x = SITUACIONES.find(y => y.id === t.dataset.sit); return ir({pantalla:"comparar", sit:x.id, tema:x.temas[0]}); }
  /* Desde una ficha de Ecuador: el productor elige el mercado (no se arrastra el último que miró). */
  if (t.dataset.elmk) { const rels = (t.dataset.rels || "").split(",").filter(r => REL_TRATADO[r]); const r = rels[0];
    ir({pantalla:"capa", mk:t.dataset.elmk, capa:r ? REL_TRATADO[r].capa : "comercial", pres6:st.pres6 || "todas"}); if (r) resaltar("tr-" + r); return; }
  if (t.dataset.ancla) return resaltar(t.dataset.ancla);
  /* v0.15.6: cambiar producto, presentación o mercado sin salir del tratado; se queda en la misma pestaña */
  if (t.dataset.selAbrir) return hojaSel();
  if (t.dataset.selProd) { if (t.dataset.selProd === st.prod) return; cerrarHoja(false, true); st.selAbierto = true; const pr = t.dataset.selProd;
    return ir({prod:pr, pres6:"todas", pres:0, }, true); }
  if (t.dataset.selPres) { cerrarHoja(false, true); st.selAbierto = false; const cs = presentacionesProducto(st.prod); return ir({pres6:t.dataset.selPres, pres:Math.max(0, cs.indexOf(t.dataset.selPres))}, true); }
  if (t.dataset.selMk) { if (t.getAttribute("aria-disabled") === "true" || t.dataset.selMk === st.mk) return; cerrarHoja(false, true); st.selAbierto = false; return ir({mk:t.dataset.selMk}, true); }
  if (t.dataset.filtro) { st.filtro = t.dataset.filtro; return render(); }
  if (t.dataset.prod) { Object.assign(st, {prod:t.dataset.prod, pres:0, pres6:null}); guardar(); render(); const q = document.getElementById("que-ver"); if (q && window.innerWidth < 768) q.scrollIntoView({block:"start", behavior:"smooth"}); return; }
  if (t.dataset.pres6) { const cs = presentacionesProducto(st.prod); return ir({pres6:t.dataset.pres6, pantalla:"mercado", pres:Math.max(0, cs.indexOf(t.dataset.pres6))}); }
  if (t.dataset.mk) return ir({mk:t.dataset.mk, pantalla:"capa", capa:"comercial", pres6:st.pres6 || "todas"});
  if (t.dataset.capa) return ir({capa:t.dataset.capa}, st.pantalla === "capa");
  if (t.dataset.pres) { st.pres = +t.dataset.pres; return render(); }
  if (t.dataset.acc) { const k = t.dataset.acc; st.abiertos[k] = !(st.abiertos[k] ?? t.dataset.def === "true"); return render(); }
  if (t.disabled) return;
  if (t.dataset.ir) return ir({pantalla:t.dataset.ir});
});
document.addEventListener("change", ev => {
  const c = ev.target.closest("[data-chk]"); if (!c) return;
  const [id, i] = c.dataset.chk.split("|"), x = B.tema(id); if (!x) return;
  const k = claveAv(x); (CHECKS[k] = CHECKS[k] || [])[+i] = c.checked; guardarChecks();
  const a = avance(x), el = document.getElementById("av-" + id);
  if (el) el.textContent = `${a.c} de ${a.n} listos · se guarda solo en este teléfono`;
  const sb = document.querySelector('[data-sub="avance"] small'); if (sb) sb.textContent = `${a.c}/${a.n}`;
});
/* La barra para cambiar producto y mercado recuerda si la abriste */
document.addEventListener("toggle", ev => { if (ev.target.classList && ev.target.classList.contains("sel-d")) st.selAbierto = ev.target.open; }, true);
document.addEventListener("keydown", ev => { if (ev.key === "Escape" && document.getElementById("hoja").innerHTML) cerrarHoja(); });
window.addEventListener("online", render); window.addEventListener("offline", render);

/* Arranque: la dirección manda (enlaces directos); si no hay, Inicio. */
function arrancar(){
  if (/^#\//.test(location.hash)) Object.assign(st, deRuta(location.hash));
  const e = HIST.state(); HIST.poner({n:(e && e.n) || 0}, aRuta(st), true);
  render();
}
/* v0.15.7 (H3.11): los archivos se piden juntos y la pantalla se dibuja una sola vez. La bitácora solo se carga en modo equipo. */
const pedir = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
Promise.allSettled([pedir(FUENTE_DATOS), pedir(FUENTE_BRECHAS), EQUIPO ? pedir(FUENTE_BITACORA) : Promise.resolve(null), pedir(FUENTE_BANCO)]).then(([d, br, bi, ba]) => {
  if (br.status === "fulfilled" && br.value) { BRECHAS = br.value; prepararGlosario(); migrarChecks(); }
  if (bi.status === "fulfilled") BITACORA = bi.value;
  if (ba.status === "fulfilled" && ba.value) cargarBanco(ba.value);
  if (d.status !== "fulfilled") { document.getElementById("app").innerHTML = `<div class="loading"><b>No se pudieron cargar los datos de los tratados.</b><br>Revisa tu conexión y vuelve a abrir la página.</div>`; return; }
  DATOS = d.value;
  try { arrancar(); } catch (e) {
    /* Un error al mostrar la pantalla no es un problema de datos: se dice tal cual y se intenta abrir Inicio. */
    console.error(e); try { st.pantalla = "inicio"; render(); } catch (e2) { document.getElementById("app").innerHTML = `<div class="loading"><b>La app no pudo abrir esta pantalla.</b><br>${esc(e.message)}</div>`; } }
});
