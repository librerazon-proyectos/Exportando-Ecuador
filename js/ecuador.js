/* ---------- capa Ecuador: brechas (datos/brechas.json, contrato 1.2; se usa tal cual) ---------- */
let BRECHAS = null;
/* Modo revisión del equipo (mejora 10): solo con ?equipo o #equipo en la dirección. El productor nunca ve nota_equipo. */
const BRECHA_DE_CAPA = {comercial:"comercial", operatividad:"operatividad", formalidad:"formalizacion"};
const BRECHA_CAPA = {comercial:"comercial", operatividad:"operatividad", formalizacion:"formalidad"};
const BRECHA_NOMBRE = {comercial:"Cuánto paga", operatividad:"Qué cumplir", formalizacion:"Trámites"};
const PRIORIDAD = {1:"Sin esto no puedes exportar", 2:"Para crecer", 3:"Recomendable"};
const CONFIANZA = {empresarialidad:"Empresarialidad", asociatividad:"Asociatividad", trazabilidad:"Trazabilidad"};
const PERFILES = [
  {id:"individual", t:"Solo o con mi familia", c:"Solo o en familia", d:"Produces y vendes por tu cuenta"},
  {id:"asociacion", t:"Con mi asociación o cooperativa", c:"Asociación", d:"Producen y venden juntos"},
  {id:"tecnificado", t:"Con finca tecnificada o planta propia", c:"Finca tecnificada o planta", d:"Tienes tecnología en la finca o procesas tu producto"},
  {id:"proveedor_exportador", t:"Le vendo a una empresa que exporta", c:"Vendo a un exportador", d:"Produces y le vendes tu producto a una empresa que lo exporta"},
  {id:"empresa_exportadora", t:"Mi empresa exporta directamente", c:"Exporto directamente", d:"Tu empresa vende directo al exterior"}
];
/* Contrato 1.5: "Le vendo a una empresa que exporta" es el perfil proveedor_exportador. */
if (st.perfil === "vende_exportador") st.perfil = "proveedor_exportador";
const perfilDatos = () => { const p = perfilActivo(); return p ? p.id : null; };
const REL_TRATADO = {
  pasos_para_exportar:{capa:"formalidad", t:"Paso a paso para exportar"},
  certificacion_origen:{capa:"formalidad", t:"Prueba de origen"},
  reglas_origen:{capa:"operatividad", t:"Reglas de origen de tu producto"},
  medidas_sanitarias:{capa:"operatividad", t:"Medidas sanitarias"},
  normas_tecnicas:{capa:"operatividad", t:"Normas técnicas y etiquetado"}
};
Object.assign(I, {
  escudo:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  ruta:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
  inst:'<path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-6 10 6z"/>',
  lista:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  sello:'<circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>'
});

const B = {
  tema:id => BRECHAS && BRECHAS.temas.find(x => x.id === id),
  inst:id => BRECHAS && BRECHAS.instituciones.find(x => x.id === id),
  prov:id => BRECHAS && BRECHAS.proveedores.find(x => x.id === id),
  cert:id => BRECHAS && BRECHAS.certificaciones.find(x => x.id === id),
  lc:id => BRECHAS && (BRECHAS.lineas_credito || []).find(x => x.id === id)
};
/* Líneas de crédito de un tema (contrato 1.3), en orden alfabético por entidad y nombre: no recomendamos a ninguna. */
const lineasDe = x => (x.lineas_credito_ids || []).map(B.lc).filter(Boolean).sort((p, q) => (p.entidad + " " + p.nombre).localeCompare(q.entidad + " " + q.nombre, "es"));
const perfilActivo = () => PERFILES.find(p => p.id === st.perfil) || null;
/* Filtro: el producto elegido (o "todos") y, si el productor lo dijo, su perfil (o "todos"). */
function aplica(x){
  const a = x.aplica_a || {}, ps = a.productos || [], fs = a.perfiles || [];
  return (ps.includes("todos") || ps.includes(st.prod)) && (!perfilActivo() || fs.includes("todos") || fs.includes(perfilDatos()));
}
/* Temas de una brecha (principal o secundaria), ordenados por prioridad y luego por el orden del archivo. */
function temasDe(brecha){
  if (!BRECHAS) return [];
  return BRECHAS.temas.map((x, i) => ({x, i}))
    .filter(({x}) => (!brecha || x.brecha === brecha || (x.brechas_secundarias || []).includes(brecha)) && aplica(x))
    .sort((a, b) => a.x.prioridad - b.x.prioridad || a.i - b.i).map(o => o.x);
}
const certsDe = x => (x.certificaciones_ids || []).map(B.cert).filter(c => c && (c.productos || []).includes(st.prod));

/* Casillas "Revisa tu avance": se guardan solo en este teléfono. */
/* Casillas "Revisa tu avance" (R03): se guardan solo en este teléfono, separadas por alcance.
   - Tema que aplica a todos los productos (RUC, firma, ECUAPASS…): "global::<tema>", se marca una vez y vale para todos.
   - Tema de algunos productos: "<producto>::<tema>", cada producto lleva su propio avance.
   - Si los datos traen alcance_avance (global | producto | producto_mercado), se respeta; producto_mercado se guarda por producto
     mientras la app no pida el mercado en Mi ruta.
   Las casillas de la v0.14.1 (por tema) se pasan una sola vez al producto que estaba elegido. */
let CHECKS = {};
try { CHECKS = JSON.parse(localStorage.getItem("exportando-avance-v2") || "null") || null; } catch (e) { CHECKS = null; }
const ALCANCE = x => x.alcance_avance === "global" ? "global" : x.alcance_avance ? "producto" : ((x.aplica_a || {}).productos || []).includes("todos") ? "global" : "producto";
const claveAv = (x, prod) => ALCANCE(x) === "global" ? "global::" + x.id : (prod || st.prod || "-") + "::" + x.id;
const guardarChecks = () => { try { localStorage.setItem("exportando-avance-v2", JSON.stringify(CHECKS)); } catch (e) {} };
function migrarChecks(){
  if (CHECKS) return; CHECKS = {};
  let viejo = {}; try { viejo = JSON.parse(localStorage.getItem("exportando-checks") || "{}"); } catch (e) {}
  Object.entries(viejo).forEach(([id, v]) => { const x = B.tema(id); if (x && Array.isArray(v) && v.some(Boolean) && (ALCANCE(x) === "global" || st.prod)) CHECKS[claveAv(x)] = v; });
  guardarChecks();
}
const marcas = (x, prod) => (CHECKS || {})[claveAv(x, prod)] || [];
const avance = (x, prod) => { const n = (x.verificacion || []).length, v = marcas(x, prod); let c = 0; for (let i = 0; i < n; i++) if (v[i]) c++; return {n, c}; };
const hayAvance = () => !!BRECHAS && BRECHAS.temas.some(x => aplicaProd(x) && avance(x).c > 0);
const aplicaProd = x => { const ps = (x.aplica_a || {}).productos || []; return ps.includes("todos") || ps.includes(st.prod); };

/* Glosario (mejora 4): la primera vez que aparece un término en la ficha se puede tocar. Siglas: mayúsculas exactas. */
let GLOS_RE = null, GLOS_VISTOS = new Set();
function prepararGlosario(){
  const ts = BRECHAS.glosario.map(g => g.termino).sort((a, b) => b.length - a.length);
  GLOS_RE = new RegExp(`(?<![\\p{L}\\d])(${ts.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\d])`, "giu");
}
function glosar(txt){
  const s = String(txt ?? "");
  if (!GLOS_RE || !s) return esc(s);
  let out = "", last = 0;
  s.replace(GLOS_RE, (m, g, off) => {
    const t = BRECHAS.glosario.find(x => x.termino.toLowerCase() === m.toLowerCase());
    if (!t || (t.termino === t.termino.toUpperCase() && m !== t.termino) || GLOS_VISTOS.has(t.termino)) return m;
    GLOS_VISTOS.add(t.termino);
    out += esc(s.slice(last, off)) + `<button type="button" class="glos-w" data-glos="${esc(t.termino)}">${esc(m)}</button>`;
    last = off + m.length; return m;
  });
  return out + esc(s.slice(last));
}

const vendeAExportador = () => st.perfil === "proveedor_exportador";
const prioTxt = p => p === 1 && vendeAExportador() ? "Sin esto no puedes vender" : (PRIORIDAD[p] || "");
const pri = p => `<span class="pri pri${p}"><span class="pri-n">${p}</span>${prioTxt(p)}</span>`;
const conf = x => x.confianza && x.confianza.length ? `<span class="conf">${ic(I.escudo, 16, 2.2)}Confianza: ${x.confianza.map(c => CONFIANZA[c] || c).join(" · ")}</span>` : "";
const enVerif = x => x.estado === "en_verificacion" ? pill("prep", "Dato en verificación") : "";
const fechaCorta = f => !f ? "" : /^\d{4}-\d{2}-\d{2}$/.test(f) ? fechaTxt(f) : /^\d{4}-\d{2}$/.test(f) ? mesTxt(f) : String(f);
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };

function tarjetaTema(x, conBrecha){
  const a = avance(x);
  return `<button type="button" class="tema" data-tema="${x.id}">
    <span class="tema-top">${conBrecha ? "" : pri(x.prioridad)}${conBrecha ? `<span class="tema-br">${ic(I[BRECHA_CAPA[x.brecha]], 16, 2.2)}${BRECHA_NOMBRE[x.brecha]}</span>` : ""}</span>
    <b class="tema-t">${esc(x.titulo)}</b><span class="tema-q">${esc(x.pregunta_productor)}</span><span class="tema-r">${esc(x.respuesta_corta)}</span>
    <span class="tema-pie">${conf(x)}${enVerif(x)}${a.n ? `<span class="tema-av">${a.c ? ic(I.ok, 16, 2.5) : ""}${a.c} de ${a.n} listos</span>` : ""}</span>
    <span class="tema-go">${ic(I.next, 22, 2.5)}</span></button>`;
}
function chipsPerfil(enPestana){
  const act = perfilActivo();
  return `<div class="perfil-q"><span class="${act || !enPestana ? "muted" : ""}" style="font-size:14px">${act ? "Te mostramos lo que aplica si trabajas así:" : enPestana ? "<b>Estás viendo los temas de todos los tipos de productor.</b> Elige cómo trabajas para ver solo los tuyos:" : "¿Cómo trabajas? Elige para ver solo lo que te aplica:"}</span>
    <div class="chips" role="group" aria-label="Cómo trabajas">${PERFILES.map(p => `<button type="button" data-perfil="${p.id}" aria-pressed="${st.perfil === p.id}">${esc(p.c)}</button>`).join("")}<button type="button" data-perfil="todos" aria-pressed="${!act}">Todos</button></div></div>`;
}

