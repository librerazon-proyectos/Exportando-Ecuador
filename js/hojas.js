/* ---------- hojas de la capa Ecuador ---------- */
function hojaInst(id){
  const n = B.inst(id); if (!n) return;
  const antes = n.nombres_anteriores || [];
  abrirHoja(`<b style="font-size:17px">${esc(n.nombre)}</b><p style="margin:0">${esc(n.que_hace)}</p>
    ${antes.length ? `<div class="soft" role="note"><b>Antes:</b> ${antes.length === 1 ? esc(antes[0]) : `<ul style="margin:4px 0 0;padding-left:18px">${antes.map(a => `<li>${esc(a)}</li>`).join("")}</ul>`}${n.decreto ? `<span class="muted" style="display:block;font-size:13px;margin-top:6px">Cambio: ${esc(n.decreto)}</span>` : ""}</div>` : n.decreto ? `<span class="muted" style="font-size:13px">${esc(n.decreto)}</span>` : ""}
    ${n.web ? `<a class="btn primary" href="${esc(urlSegura(n.web))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">Ir a su web oficial · ${esc(host(n.web))}${ic(I.ext, 18, 2.5)}</span></a>` : `<span class="muted">Sin web registrada.</span>`}
    ${n.fuente ? `<div class="cite"><span>${ic(I.libro, 16, 2)}${esc(n.fuente.titulo)}</span></div>` : ""}`, esc(n.siglas));
}
const SERVICIO = {firma_electronica:"Entidades de firma electrónica", certificado_origen:"Entidades que emiten certificados de origen", comercio_justo:"Sistemas de comercio justo", inspeccion_bpm:"Organismos de inspección de BPM", certificacion_organica:"Certificadoras orgánicas registradas"};
function hojaProv(clave){
  const [tid, ord] = clave.split("|"), x = B.tema(tid), p = x && x.pasos.find(q => String(q.orden) === ord); if (!p) return;
  const ps = p.proveedores_ids.map(B.prov).filter(Boolean).sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const titulo = SERVICIO[(ps[0] || {}).servicio] || "Opciones";
  const fu = [...new Set(ps.map(q => q.fuente && q.fuente.titulo).filter(Boolean))];
  abrirHoja(`<div class="soft" role="note"><b>No recomendamos a ninguna entidad.</b> Es la lista oficial, en orden alfabético.</div>
    <div>${ps.map(q => `<div class="cita-item"><b>${esc(q.nombre)}</b><span class="muted" style="font-size:13px">${q.tipo === "publico" ? "Pública" : "Privada"}</span>${q.registro || q.vigente_hasta ? `<span style="font-size:14px">${q.registro ? `Registro ${esc(q.registro)}` : ""}${q.registro && q.vigente_hasta ? " · " : ""}${q.vigente_hasta ? `vigente hasta ${esc(fechaTxt(q.vigente_hasta))}` : ""}</span>${q.vigente_hasta && q.vigente_hasta < new Date().toISOString().slice(0, 10) ? `<span>${pill("bad", "Registro vencido: confírmalo antes de contratar")}</span>` : ""}` : ""}
      ${q.web ? `<a href="${esc(urlSegura(q.web))}" target="_blank" rel="noopener noreferrer" class="lnk">${esc(host(q.web))}</a>` : `<span class="muted" style="font-size:14px">Sin web publicada</span>`}</div>`).join("")}</div>
    ${ps.every(q => !q.web) ? [...new Set(ps.map(q => q.fuente && q.fuente.url).filter(Boolean))].map(u => `<a class="btn primary" href="${esc(urlSegura(u))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">Ver la consulta oficial con sus datos · ${esc(host(u))}${ic(I.ext, 18, 2.5)}</span></a>`).join("") + `<span class="muted" style="font-size:13px">La fuente oficial no publica la web ni el contacto de cada uno.</span>` : ""}
    ${fu.map(f => `<div class="cite"><span>${ic(I.libro, 16, 2)}${esc(f)}</span></div>`).join("")}`, `${esc(titulo)} · ${ps.length}`);
}
function hojaCerts(tid){
  const x = B.tema(tid); if (!x) return;
  const cs = certsDe(x);
  abrirHoja(`<div class="soft" role="note"><b>No son obligatorias.</b> Son lo que piden algunos compradores. Antes de invertir, pregunta a tu comprador cuál exige.</div>
    <div>${cs.map(c => `<div class="cita-item"><b>${esc(c.nombre)}</b>
      <span style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0">${pill(c.alcance === "nacional" ? "ok" : "pend", c.alcance === "nacional" ? "Nacional" : "Internacional")}${c.estado !== "verificado" ? pill("prep", "Dato en verificación") : ""}</span>
      <span style="font-size:15px">${esc(c.que_garantiza)}</span>
      <a class="btn sm" href="${esc(urlSegura(c.web))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">Web oficial · ${esc(host(c.web))}${ic(I.ext, 18, 2.5)}</span></a>
      ${c.fuente_productos ? `<span class="muted" style="font-size:13px">Usada en ${esc(meta().corto.toLowerCase())} según: ${esc(c.fuente_productos.titulo)}${c.fuente_productos.referencia ? ", " + esc(c.fuente_productos.referencia) : ""}</span>` : ""}
      ${EQUIPO && c.nota_equipo ? `<span class="equipo" style="margin-top:4px"><b>Nota del equipo</b><span>${esc(c.nota_equipo)}</span></span>` : ""}</div>`).join("")}</div>`, `Certificaciones para ${esc(meta().corto.toLowerCase())}`);
}
/* Palabras del glosario que aparecen en un texto (también "quirografaria" por "Garantía quirografaria"). */
function palabrasEn(txt){
  if (!BRECHAS) return [];
  const esc2 = v => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return BRECHAS.glosario.filter(g => [g.termino, g.termino.replace(/^(Garantía|Tasa|Periodo de) /i, "")].some(v => {
    const sigla = /^[A-ZÁÉÍÓÚÑ0-9.\- ]+$/.test(v);
    return new RegExp(`(?<![\\p{L}\\d])${esc2(v)}(?![\\p{L}\\d])`, sigla ? "u" : "iu").test(txt);
  }));
}
function hojaLcs(tid){
  const x = B.tema(tid); if (!x) return;
  const ls = lineasDe(x), dato = (k, v) => `<div class="fact"><small>${k}</small><b>${esc(v)}</b></div>`;
  const tarjeta = l => `<details class="desp lc"><summary><span class="desp-t"><b>${esc(l.nombre)}</b><span class="muted">${esc(l.entidad)} · ${l.tipo === "publico" ? "Pública" : "Privada"}${l.estado !== "verificado" ? " · dato en verificación" : ""}</span></span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary><div class="desp-i">
      ${l.para_quien ? `<span style="font-size:15px"><b>Para quién:</b> ${esc(l.para_quien)}</span>` : ""}
      <div class="facts">${l.monto ? dato("Monto", l.monto) : ""}${l.plazo ? dato("Plazo", l.plazo) : ""}${l.garantia ? dato("Garantía", l.garantia) : ""}${dato("Tasa", l.tasa || "Pregúntala en la entidad")}</div>
      ${(l.requisitos || []).length ? `<div><b style="font-size:15px">Requisitos</b><ul class="req">${l.requisitos.map(r => `<li>${ic(I.ok, 18, 2.2)}<span>${esc(r)}</span></li>`).join("")}</ul></div>` : ""}
      <a class="btn sm" href="${esc(urlSegura(l.web))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">Ir a la página oficial · ${esc(host(l.web))}${ic(I.ext, 18, 2.5)}</span></a>
      ${(l.enlaces || []).map(e => `<a class="btn sm" href="${esc(urlSegura(e.url))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">${esc(e.texto)}${ic(I.ext, 18, 2.5)}</span></a><span class="muted" style="font-size:13px">${e.fecha ? `Publicado el ${esc(fechaTxt(e.fecha))}. ` : ""}Se abre fuera de la app.</span>`).join("")}
      <span class="muted" style="font-size:13px">Dato consultado el ${esc(fechaTxt(l.fecha_consulta))}. Las tasas cambian cada mes.</span>
      ${EQUIPO && l.nota_equipo ? `<span class="equipo" style="margin-top:4px"><b>Nota del equipo</b><span>${esc(l.nota_equipo)}</span></span>` : ""}</div></details>`;
  const grupo = (t, sub, xs) => xs.length ? `<h3 style="margin:14px 0 0;font-size:18px">${t} · ${xs.length}</h3><p class="muted" style="margin:2px 0 8px;font-size:14px">${sub} Toca una línea para ver sus condiciones.</p><div class="desp-l">${xs.map(tarjeta).join("")}</div>` : "";
  const ps = palabrasEn(ls.map(l => [l.para_quien, l.monto, l.plazo, l.tasa, l.garantia, ...(l.requisitos || [])].filter(Boolean).join(" · ")).join(" · "));
  abrirHoja(`<div class="soft" role="note"><b>No recomendamos a ninguna.</b> Son líneas de la banca pública, en orden alfabético. Las condiciones cambian: confírmalas en la entidad antes de pedir.</div>
    ${grupo("Te prestan directo", "Vas a la agencia de la entidad.", ls.filter(l => !l.segundo_piso))}
    ${grupo("Se piden en un banco o cooperativa", "La entidad da los fondos; el banco o la cooperativa te presta y pone sus condiciones.", ls.filter(l => l.segundo_piso))}
    ${ps.length ? `<details class="desp" style="margin-top:12px"><summary><span class="desp-t"><b>Palabras que aparecen aquí · ${ps.length}</b></span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary><div class="desp-i">${ps.map(g => `<p style="margin:0;font-size:15px"><b>${esc(g.termino)}:</b> ${esc(g.definicion)}</p>`).join("")}</div></details>` : ""}`, `Líneas de crédito · ${ls.length}`);
}
function hojaGlos(term){
  const g = BRECHAS && BRECHAS.glosario.find(x => x.termino === term); if (!g) return;
  abrirHoja(`<p style="margin:0;font-size:17px">${esc(g.definicion)}</p>`, esc(g.termino));
}

/* ---------- hojas ---------- */
/* Hoja (diálogo): bloquea el fondo (inert), su título es un h2, vuelve el foco al botón que la abrió al cerrarse,
   y el botón "Atrás" del teléfono la cierra en vez de salir de la pantalla. */
let HOJA_ORIGEN = null, SALTAR_POP = false;
function abrirHoja(html, titulo){
  const h = document.getElementById("hoja"), yaAbierta = !!h.innerHTML;
  if (!yaAbierta) { HOJA_ORIGEN = document.activeElement; { const e = HIST.state(); HIST.poner({n:((e && e.n) || 0) + 1, hoja:true}, HIST.hash() || location.hash, false); } }
  h.innerHTML = `<div class="scrim" data-cerrar="1"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="hoja-t">
    <div class="grab"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 id="hoja-t" class="disp" style="font-size:26px;line-height:1.05">${titulo}</h2><button class="icon-btn" type="button" data-cerrar="1" aria-label="Cerrar">${ic(I.close, 24, 2.5)}</button></div>
    ${html}</div></div>`;
  ["app", "nav-global", "saltar"].forEach(id => { const e = document.getElementById(id); if (e) e.inert = true; });
  h.querySelector(".sheet button").focus();
}
/* desdeAtras: ya se usó el botón Atrás. navegando: se cierra para ir a otra pantalla (ir() reemplaza la entrada de la hoja). */
function cerrarHoja(desdeAtras, navegando){
  const h = document.getElementById("hoja"); if (!h.innerHTML) return;
  h.innerHTML = "";
  ["app", "nav-global", "saltar"].forEach(id => { const e = document.getElementById(id); if (e) e.inert = false; });
  if (!desdeAtras && !navegando) { const e = HIST.state(); if (e && e.hoja) { if (HIST.nav) { SALTAR_POP = true; history.back(); } else HIST.mem.pop(); } }
  if (HOJA_ORIGEN && document.contains(HOJA_ORIGEN)) HOJA_ORIGEN.focus();
  HOJA_ORIGEN = null;
}
function hojaCita(i){
  const c = CITAS[i]; if (!c) return;
  const t = T(), doc = t ? `${t.tratado.nombre_corto} · ${(t.tratado.documentos_fuente || []).join(", ")}` : "";
  const lin = c.lineas ? c.lineas.map(l => `<div class="cita-item"><b>${esc(l.codigo)}${l.estado !== "encontrado" ? " · por revisar" : ""}</b><span style="font-size:15px">${esc(limpiar(l.descripcion_lista))}</span>
      <span class="muted" style="font-size:13px">Base ${esc(l.arancel_base ?? "—")} · categoría ${esc(l.categoria_desgravacion)} · llega a 0%: ${esc(l.anio_arancel_cero)}</span>
      ${notas(l.descripcion_lista).map(n => `<span style="font-size:13px;color:var(--warn)">${esc(n)}</span>`).join("")}
      <span class="muted" style="font-size:13px">${esc(l.fuente)}</span></div>`).join("") : "";
  const fs = c.lineas ? "" : fuentes(c.fuente).map(f => `<div class="cita-item"><b>${esc(f)}</b></div>`).join("");
  abrirHoja(`${c.titulo ? `<b style="font-size:17px">${esc(c.titulo)}</b>` : ""}<span class="muted" style="font-size:13px">${esc(doc)}</span>
    <div>${lin}${fs || (lin ? "" : '<span class="muted">Sin cita.</span>')}</div>
    ${VERSION_PRUEBA ? `<div class="soft">Versión de prueba: dato pendiente de revisión del equipo. Las líneas son las de la lista del tratado.</div>` : ""}`, "De dónde sale este dato");
}
function hojaDatos(){
  const filas = MERCADOS.map(mk => { const t = TT(mk.id); if (!t) return `<tr><td data-l="Mercado">${mk.nombre}</td><td colspan="3">Sin datos</td></tr>`;
    const ls = t.productos.flatMap(p => p.lineas_arancelarias), rev = ls.filter(l => l.estado !== "encontrado").length;
    return `<tr><td class="est-mk"><b>${mk.nombre}</b><br><span class="muted" style="font-size:13px">${estadoTratado(t).txt}</span></td><td class="n" data-l="Líneas">${ls.length}</td><td class="n" data-l="Por revisar">${rev}</td><td data-l="Fechas">${t.tratado.fecha_firma ? `Firma: ${fechaTxt(t.tratado.fecha_firma)}<br>` : ""}${t.tratado.fecha_entrada_vigor ? `Vigor: ${fechaTxt(t.tratado.fecha_entrada_vigor)}` : "Aún no vigente"}</td></tr>`; }).join("");
  abrirHoja(`${VERSION_PRUEBA ? `<div class="soft"><b>Versión de prueba.</b> Todos los datos están pendientes de revisión del equipo. Las líneas arancelarias son las de la lista de cada tratado.</div>` : ""}
    <p class="muted" style="margin:0;font-size:14px">${esc(DATOS.descripcion || "")}</p>
    <div class="est-wrap"><table class="est-table"><thead><tr><th>Mercado</th><th style="text-align:right">Líneas</th><th style="text-align:right">Por revisar</th><th>Fechas</th></tr></thead><tbody>${filas}</tbody></table></div>${BRECHAS ? `<b style="font-size:17px">Lo que necesitas en Ecuador</b><p class="muted" style="margin:0;font-size:14px">Datos ${esc(BRECHAS.meta.version_datos)} · contrato ${esc(BRECHAS.meta.version_contrato)} · ${esc(fechaTxt(BRECHAS.meta.fecha_proceso))}. ${BRECHAS.temas.length} temas: ${BRECHAS.temas.filter(x => x.estado === "en_verificacion").length} en verificación. ${(BRECHAS.lineas_credito || []).length} líneas de crédito y ${BRECHAS.proveedores.length} proveedores en lista. Pendiente de validación del equipo.</p>` : ""}`, "Estado de los datos");
}

