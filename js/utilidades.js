/* ---------- utilidades ---------- */
const esc = s => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
/* v0.15.7 (H3.7): los enlaces externos solo pueden ser https:// o http://; cualquier otra cosa queda vacía. */
const urlSegura = u => { try { const x = new URL(String(u || "")); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch (e) { return ""; } };
const num = v => { const n = parseFloat(String(v ?? "").replace("%","").replace(",", ".")); return isNaN(n) ? null : n; };
const fmt = n => (Math.round(n * 10) / 10).toString().replace(".", ",") + "%";
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const pill = (k, txt) => `<span class="pill s-${k}">${ic(I[k], 16, 2.5)}${txt}</span>`;
const sub6 = c => { const s = String(c).replace(/\D/g, ""); return s.slice(0, 4) + "." + s.slice(4, 6); };
const notas = d => [...String(d).matchAll(/\[([^\]]+)\]/g)].map(m => m[1].trim()).filter(t => !/^Nota de la lista:\s*(SG\s*)+$/.test(t) && !/pista del equipo/i.test(t)); /* v0.16: las pistas internas del equipo no se muestran */
const limpiar = d => cap(String(d).replace(/\[[^\]]*\]/g, "").replace(/No figura en la lista del país socio\.?/i, "").replace(/^[-\s]+/, "").replace(/\s*-\s*-\s*/g, " ").replace(/\s{2,}/g, " ").trim().replace(/[.\s]+$/, ""));
const fuentes = f => String(f || "").split(/;\s*/).map(s => s.trim()).filter(Boolean);
const vigente = t => t.tratado.estado === "vigente";
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const fechaTxt = f => { const [y, m, d] = String(f).split("-"); return `${+d} de ${MESES[+m - 1]} de ${y}`; };
const mesTxt = f => { const [y, m] = String(f).split("-"); return `${MESES[+m - 1]} de ${y}`; };
function estadoTratado(t){
  const e = t.tratado.estado, f = t.tratado.fecha_entrada_vigor;
  if (e === "vigente") return {k:"ok", txt:f ? `Vigente desde ${mesTxt(f)}` : "Tratado vigente"};
  if (/pendiente_ratificacion/.test(e)) return {k:"pend", txt:"Pendiente de ratificación"};
  if (e === "ratificado") return {k:"pend", txt:"Ratificado · aún no vigente"}; /* ambos países lo aprobaron; falta la fecha de entrada en vigor */
  if (e === "firmado") return {k:"pend", txt:"Firmado · aún no vigente"};
  if (e === "aprobado") return {k:"pend", txt:"Aprobado · aún no vigente"};
  return {k:"pend", txt:cap(e.replace(/_/g, " "))};
}
/* Año del calendario de rebajas: el año de entrada en vigor es el año 1 (según el aviso de cada tratado). */
const anioInicio = t => t && vigente(t) && t.tratado.fecha_entrada_vigor ? +String(t.tratado.fecha_entrada_vigor).slice(0, 4) : null;
const anioHoy = t => { const a = anioInicio(t); return a ? Math.max(1, new Date().getFullYear() - a + 1) : null; };

/* Estado de cada línea: se lee de "anio_arancel_cero" (Inmediato / Año N / Excluido), no de la letra de categoría, que cambia entre tratados. */
function estado(l, t){
  const z = String(l.anio_arancel_cero || ""), a = anioInicio(t);
  if (/inmediato/i.test(z)) return {k:"ok", txt:"0% desde el inicio", corto:"0%"};
  if (/excluido/i.test(z)) return {k:"bad", txt:"Sin rebaja", corto:"Sin rebaja"};
  const n = +(/(\d+)/.exec(z) || [0, 0])[1];
  return n ? {k:"warn", txt:a ? `Rebaja gradual · 0% en ${a + n - 1} (año ${n})` : `Rebaja gradual · 0% en el año ${n}`, corto:a ? `${a + n - 1}` : `Año ${n}`, cero:n} : {k:"prep", txt:"Por revisar", corto:"Revisar"};
}
/* Tasas año por año: "tasas_por_anio" si viene; si no (China), se calcula con la categoría An = n cortes anuales iguales. */
function calendario(l){
  if (Array.isArray(l.tasas_por_anio) && l.tasas_por_anio.length) return l.tasas_por_anio.map(v => v === "E" ? num(l.arancel_base) : num(v));
  const b = num(l.arancel_base), m = /^A(\d+)$/.exec(l.categoria_desgravacion || "");
  return Array.from({length:20}, (_, i) => { if (!m) return null; const n = +m[1], k = i + 1; return n === 0 || k >= n ? 0 : Math.round(b * (n - k) / n * 10) / 10; });
}
/* Lo que se paga hoy en un tratado vigente; null si el tratado no rige. */
function tasaHoy(l, t){
  const h = anioHoy(t); if (!h) return null;
  const e = estado(l, t), b = num(l.arancel_base);
  if (e.k === "ok") return 0; if (e.k === "bad") return b;
  if (h >= e.cero) return 0;
  const v = calendario(l); return v[h - 1] ?? null;
}
/* Cifra de referencia: lo que se paga hoy si el tratado rige; si no, la del año 1. */
function tasaRef(l, t){
  const e = estado(l, t), b = num(l.arancel_base);
  if (e.k === "ok") return 0; if (e.k === "bad") return b;
  const h = tasaHoy(l, t); if (h !== null) return h;
  const a1 = num(l.arancel_al_entrar_en_vigor); return a1 !== null ? a1 : calendario(l)[0];
}
const nombre6 = (pid, c) => (NOMBRES[pid] || {})[c] || c;
function presentacionesProducto(pid){
  const cs = [];
  MERCADOS.forEach(mk => { const p = PP(TT(mk.id), pid); if (p) presentaciones(p).forEach(g => { if (!cs.includes(g.s6)) cs.push(g.s6); }); });
  return cs.sort();
}
/* Resumen de un mercado para una presentación: grupos, rango de cifras y orden de conveniencia. */
function resumenMercado(mk, pid, s6){
  const t = TT(mk.id), p = PP(t, pid);
  if (!t) return {mk, t, sin:true, orden:[9, 999, 99]};
  const gs = p ? presentaciones(p).filter(g => g.s6 === s6) : [];
  if (!gs.length) return {mk, t, sin:true, orden:[8, 999, 99]};
  const vals = gs.map(g => tasaRef(g.lineas[0], t)).filter(v => v !== null);
  const min = Math.min(...vals), max = Math.max(...vals);
  const ceros = gs.map(g => { const e = estado(g.lineas[0], t); return e.k === "ok" ? 0 : e.k === "warn" ? e.cero : 99; });
  return {mk, t, gs, min, max, vig:vigente(t), orden:[vigente(t) ? 0 : 1, min, Math.min(...ceros)]};
}
const ordenar = (a, b) => { for (let i = 0; i < 3; i++) if (a.orden[i] !== b.orden[i]) return a.orden[i] - b.orden[i]; return 0; };
const rango = (min, max) => min === max ? fmt(min) : `${fmt(min).replace("%", "")}–${fmt(max)}`;

/* Una tarjeta por presentación: mismas 6 cifras, misma base, mismo año de 0% y mismo estado de revisión. */
function presentaciones(p){
  const g = [];
  p.lineas_arancelarias.forEach(l => {
    const s6 = sub6(l.codigo), k = `${s6}|${l.arancel_base}|${l.anio_arancel_cero}|${l.estado}`;
    let x = g.find(y => y.k === k);
    if (!x) { x = {k, s6, nombre:(NOMBRES[p.id_producto] || {})[s6] || limpiar(l.descripcion_lista), lineas:[]}; g.push(x); }
    x.lineas.push(l);
  });
  g.forEach(x => {
    const hermanos = g.filter(y => y.s6 === x.s6).length;
    const ds = [...new Set(x.lineas.map(l => limpiar(l.descripcion_lista)).filter(Boolean))];
    x.detalle = hermanos > 1 || !(NOMBRES[p.id_producto] || {})[x.s6] ? ds.join(" · ") : "";
    if (x.detalle.length > 140) x.detalle = x.detalle.slice(0, 137) + "…";
    x.revisar = x.lineas.some(l => l.estado !== "encontrado");
    x.notas = [...new Set(x.lineas.flatMap(l => notas(l.descripcion_lista)))];
  });
  return g;
}
function conteo(p, t){ const r = {ok:0, warn:0, bad:0, prep:0, hoy0:0}; presentaciones(p).forEach(g => { r[estado(g.lineas[0], t).k]++; if (tasaHoy(g.lineas[0], t) === 0) r.hoy0++; }); return r; }

