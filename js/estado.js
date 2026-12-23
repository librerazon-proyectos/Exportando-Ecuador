/* ---------- estado de la app y rutas (v0.15) ----------
   Cada pantalla tiene su dirección (#/mercados/cacao/1801.00/china/comercial, #/ruta/pitahaya, #/tema/ruc_exportador…).
   Así el botón "Atrás" de la app y el del teléfono hacen lo mismo, y el equipo puede compartir enlaces a una pantalla.
   En el teléfono solo se guardan el producto y el perfil; nada de la capa de tratados pasa a Mi ruta. */
let DATOS = null, BITACORA = null;
let st = {pantalla:"inicio", prod:null, mk:null, sit:null, tema:null, capa:"comercial", pres:0, pres6:null, perfil:null, temaB:null, sub:"pasos", faq:null, faqMk:null, faqPres:null, abiertos:{}};
try { const g = JSON.parse(localStorage.getItem("exportando-v5") || localStorage.getItem("exportando-v4") || "{}"); ["prod", "perfil"].forEach(k => { if (g[k]) st[k] = g[k]; }); } catch (e) {}
const guardar = () => { try { localStorage.setItem("exportando-v5", JSON.stringify({prod:st.prod, perfil:st.perfil})); } catch (e) {} };

/* Modo equipo: con ?equipo o #equipo al abrir; se mantiene mientras la pestaña esté abierta. */
const EQUIPO = (() => { let e = /(^|[?#&/])equipo\b/.test(location.search + location.hash);
  try { if (e) sessionStorage.setItem("exportando-equipo", "1"); else e = sessionStorage.getItem("exportando-equipo") === "1"; } catch (x) {}
  return e; })();

const RUTA_SEC = {contacto:"contacto", inicio:"inicio", presentacion:"mercados", mercado:"mercados", capa:"mercados", comparativo:"mercados", ruta:"ruta", tema:"ruta", miavance:"ruta", problemas:"dudas", comparar:"dudas", faq:"dudas", avance:"inicio"};
/* Estado → dirección */
function aRuta(s){
  const p = encodeURIComponent, pr = s.prod || "-";
  switch (s.pantalla) {
    case "presentacion": return `#/mercados/${pr}`;
    case "mercado": return `#/mercados/${pr}/${s.pres6 || "todas"}`;
    case "capa": return `#/mercados/${pr}/${s.pres6 || "todas"}/${s.mk}/${s.capa}`;
    case "comparativo": return `#/comparativo/${pr}`;
    case "comparar": return `#/comparar/${p(s.tema || "muestras_sin_valor")}${s.sit ? "/" + p(s.sit) : ""}`;
    case "ruta": return `#/ruta/${pr}`;
    case "miavance": return `#/ruta/${pr}/avance`;
    case "tema": return `#/tema/${p(s.temaB)}${s.sub && s.sub !== "pasos" ? "/" + s.sub : ""}`;
    case "problemas": return "#/dudas";
    case "faq": return s.faq ? `#/dudas/preguntas/${p(s.faq)}` : "#/dudas/preguntas";
    case "avance": return "#/bitacora";
    case "contacto": return "#/capacitate";
    default: return "#/inicio";
  }
}
/* Dirección → estado (solo lo que dice la dirección; producto y perfil vienen del teléfono si no están) */
function deRuta(h){
  const x = String(h || "").replace(/^#\/?/, "").split("/").map(v => { try { return decodeURIComponent(v); } catch (e) { return ""; } }), c = {}; /* v0.15.7 (H3.10): un enlace mal copiado no rompe la app */
  const prod = v => { if (v && v !== "-" && PRODUCTOS.some(p => p.id === v)) c.prod = v; };
  switch (x[0]) {
    case "mercados":
      prod(x[1]);
      if (x[4]) Object.assign(c, {pantalla:"capa", pres6:x[2], mk:x[3], capa:CAPAS.some(k => k.id === x[4]) ? x[4] : "comercial"});
      else if (x[2]) Object.assign(c, {pantalla:"mercado", pres6:x[2]});
      else c.pantalla = "presentacion";
      break;
    case "comparativo": prod(x[1]); c.pantalla = "comparativo"; break;
    case "comparar": Object.assign(c, {pantalla:"comparar", tema:x[1] || "muestras_sin_valor", sit:x[2] || null}); break;
    case "ruta": prod(x[1]); c.pantalla = x[2] === "avance" ? "miavance" : "ruta"; break;
    case "tema": Object.assign(c, {pantalla:"tema", temaB:x[1], sub:x[2] || "pasos"}); break;
    case "dudas": if (x[1] === "preguntas") Object.assign(c, {pantalla:"faq", faq:x[2] || null}); else c.pantalla = "problemas"; break;
    case "bitacora": c.pantalla = "avance"; break;
    case "capacitate": case "contacto": c.pantalla = "contacto"; break;
    default: c.pantalla = "inicio";
  }
  return c;
}
let NAV_FOCO = false; /* después de cambiar de pantalla, el foco va al título nuevo */
/* Historial: usa el del navegador. Si el navegador no lo permite (archivo abierto en una vista previa,
   algunos visores de archivos), la app guarda el historial en memoria y "Atrás" sigue funcionando dentro de la app. */
const HIST = {
  nav:true, mem:[],
  state(){ if (this.nav) { try { return history.state; } catch (e) { this.nav = false; } } return this.mem.length ? this.mem[this.mem.length - 1].s : null; },
  hash(){ return this.nav ? location.hash : (this.mem.length ? this.mem[this.mem.length - 1].h : ""); },
  poner(s, h, reemplazar){
    if (this.nav) { try { history[reemplazar ? "replaceState" : "pushState"](s, "", h); return; } catch (e) { this.nav = false; } }
    if (reemplazar && this.mem.length) this.mem[this.mem.length - 1] = {s, h}; else this.mem.push({s, h});
  },
  atras(){ if (this.nav) { history.back(); return; } this.mem.pop(); alVolver(); }
};
function ir(c, reemplazar){
  /* Si la ficha se abrió desde una pregunta frecuente, su cabecera vuelve a esa pregunta; al ir a otra pantalla se olvida. */
  if (!("desdeFaq" in c) && c.pantalla && c.pantalla !== "tema") st.desdeFaq = null;
  if (c.temaB && !("desdeFaq" in c)) st.desdeFaq = null;
  Object.assign(st, c); guardar();
  const h = aRuta(st), e = HIST.state();
  if (e && e.hoja) reemplazar = true; /* la hoja se cerró para navegar: su entrada se reemplaza */
  if (h !== HIST.hash() || reemplazar) HIST.poner({n:((e && e.n) || 0) + (reemplazar ? 0 : 1)}, h, reemplazar);
  NAV_FOCO = true; render(); window.scrollTo(0, 0);
}
/* "Atrás" de la app: si se llegó navegando dentro de la app, vuelve a la pantalla anterior real;
   si se entró directo por un enlace, va a la pantalla de arriba. */
function volver(padre){
  const e = HIST.state();
  if (e && e.n > 0) HIST.atras();
  else ir(deRuta(padre || "#/inicio"), true);
}
function alVolver(){
  if (SALTAR_POP) { SALTAR_POP = false; return; }
  if (document.getElementById("hoja").innerHTML) { cerrarHoja(true); if (HIST.hash() === aRuta(st)) return; } /* v0.15.7 (H3.5): si además cambió la dirección, se dibuja la pantalla nueva */
  Object.assign(st, {sit:null, faq:null}, deRuta(HIST.hash())); guardar(); NAV_FOCO = true; render(); window.scrollTo(0, 0);
}
window.addEventListener("popstate", alVolver);

const TT = id => DATOS && DATOS.tratados[id];
const T = () => TT(st.mk);
const PP = (t, id) => t && t.productos.find(x => x.id_producto === id);
const P = () => PP(T(), st.prod);
const meta = () => PRODUCTOS.find(x => x.id === st.prod);
const mercado = () => MERCADOS.find(x => x.id === st.mk);

let CITAS = [];
function fuente(obj, etiqueta){
  const i = CITAS.push(obj) - 1, fs = fuentes(obj.fuente);
  const txt = etiqueta || (fs[0] ? fs[0] + (fs.length > 1 ? ` y ${fs.length - 1} más` : "") : "Sin cita");
  return `<div class="cite"><span>${ic(I.libro, 16, 2)}${esc(txt)}</span><button type="button" data-cita="${i}">Ver fuente</button></div>`;
}
const FRESCA = s6 => /^0810/.test(String(s6 || "").replace(".", ""));
const avisoSanitario = () => `<div class="note" role="note" style="font-size:13px;line-height:1.35">${ic(I.alerta, 18, 2.5)}<span><b>El 0% es el arancel.</b> Antes de vender, confirma que tu fruta tiene permiso sanitario para entrar a ese país.</span></div>`;
const vacio = texto => `<div class="gap"><b>${ic(I.duda, 18, 2.5)}Lo que el tratado no dice</b><span>${esc(texto)}</span></div>`;
const revisar = o => o && o.estado === "requiere_revision" ? pill("prep", "Por revisar") : "";
function bloque(o, titulo, nivel, ancho){
  if (!o) return "";
  const h = nivel || "h3";
  if (o.estado === "no_encontrado") return `<article class="card">${titulo ? `<${h}>${titulo}</${h}>` : ""}${vacio(o.texto_sencillo)}</article>`;
  /* v0.15.6: el texto usa todo el ancho del recuadro, en una sola columna */
  return `<article class="card">${titulo ? `<${h}>${titulo}</${h}>` : ""}${revisar(o)}<p class="lect lect-full" style="margin:0">${esc(o.texto_sencillo)}</p>${fuente(o)}</article>`;
}
/* Desplegable cerrado por defecto (Qué cumplir): el título siempre visible y el texto al tocar. */
function desplegable(o, titulo, id){
  if (!o) return "";
  const nada = o.estado === "no_encontrado";
  return `<details class="desp"${id ? ` id="${id}"` : ""}><summary><span class="desp-t"><b>${titulo}</b><span class="muted">${nada ? "El tratado no lo dice" : o.estado === "requiere_revision" ? "Por revisar · toca para leer" : "Toca para leer"}</span></span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary>
    <div class="desp-i">${nada ? vacio(o.texto_sencillo) : `<p class="lect lect-full" style="margin:0">${esc(o.texto_sencillo)}</p>${fuente(o)}`}</div></details>`;
}
const offline = () => (navigator.onLine === false) ? `<div class="offline" role="status"><b>Sin internet.</b> Estás viendo los datos guardados. Los enlaces a otras páginas necesitan señal.</div>` : "";
const prueba = () => `<div class="prueba corta" role="note">${ic(I.prueba, 14, 2)}<span><b>Versión ${APP_VERSION}</b></span></div>`; /* v0.15.7: se quita "de prueba"; queda la versión */
/* Barra superior: Atrás, título de la pantalla y una línea de ubicación ("Mercados › China › Cuánto paga"). */
const barra = (titulo, sub, subK, padre, migas) => `<header class="top">
  <button class="icon-btn" type="button" data-atras="${esc(padre || "#/inicio")}" aria-label="Volver">${ic(I.back, 26, 2.5)}</button>
  <div class="t"><b>${titulo}</b>${migas ? `<span class="migas">${migas}</span>` : sub ? `<span style="color:var(--${subK === "ok" ? "ok" : "pend"})">${sub}</span>` : ""}</div></header>`;
const migas = (...xs) => xs.filter(Boolean).map(esc).join(` <span aria-hidden="true">›</span> `);
/* Franja de contexto: qué filtros están activos, con "Cambiar" siempre en el mismo lugar. */
const contexto = (items, cambiar, etiqueta) => `<div class="ctx" role="group" aria-label="Lo que estás viendo">${items.filter(Boolean).map(([k, v]) => `<span><small>${esc(k)}</small><b>${esc(v)}</b></span>`).join("")}${cambiar ? `<button type="button" class="link-btn" ${cambiar}>${esc(etiqueta || "Cambiar")}</button>` : ""}</div>`;
