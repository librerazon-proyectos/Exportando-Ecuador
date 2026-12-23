/* ---------- pantallas ---------- */
function pInicio(){
  const prods = PRODUCTOS.map(p => `<button class="prod" type="button" data-prod="${p.id}" aria-pressed="${st.prod === p.id}">
      ${st.prod === p.id ? `<span class="check">${ic('<path d="M5 12.5l4.5 4.5L19 7"/>', 14, 3)}</span>` : ""}
      <span class="ico" style="background:${p.bg}">${prodIco(p.id, 50)}</span>${p.corto}</button>`).join("");
  const mks = MERCADOS.map(m => { const t = TT(m.id), e = t ? estadoTratado(t) : {k:"prep", txt:"En preparación"};
    return `<div class="list-row"><span style="display:flex;align-items:center;gap:10px">${bandera(m, false, true)}<b>${m.nombre}</b></span><span style="display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:700;color:var(--${e.k === "ok" ? "ok" : e.k === "pend" ? "pend" : "muted"});text-align:right">${ic(I[e.k] || I.pend, 16, 2.5)}${e.txt}</span></div>`; }).join("");
  return `<section class="hero">
      <div class="hero-top"><img src="${LOGO}" alt="Exportando Ecuador" width="190" height="54"></div>
      <h1>Exportando Ecuador <em>al Mundo</em></h1>
      <p>La hoja de ruta de todo productor</p>
    </section>${prueba()}${offline()}
    <section class="pad stack" style="margin-top:18px"><div class="eyebrow">Paso 1 · Elige tu producto</div><div class="prods">${prods}</div></section>
    <section class="pad stack${st.prod ? "" : " apagado"}" id="que-ver" style="margin-top:20px;scroll-margin-top:12px"><div class="eyebrow">${st.prod ? `Paso 2 · ¿Qué quieres ver para ${esc(meta().corto.toLowerCase())}?` : "Paso 2 · Primero elige tu producto"}</div>
      <div class="opciones3"><button class="opc" type="button" data-ir="presentacion" style="border-color:var(--ink)"${st.prod ? "" : " disabled"}>${ic(I.comercial, 28, 2.2)}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Dónde vender y cuánto paga</b><span class="muted">Aranceles, requisitos y beneficios de los 5 tratados</span></span>${ic(I.next, 22, 2.5)}</button>
      <button class="opc" type="button" data-ir="ruta" style="border-color:var(--ink)"${st.prod ? "" : " disabled"}>${ic(I.ruta, 28, 2.2)}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Mi ruta para exportar</b><span class="muted">Trámites, requisitos y certificaciones en Ecuador</span></span>${ic(I.next, 22, 2.5)}</button>
      <button class="opc" type="button" data-ir="problemas" style="border-color:var(--ink)"${st.prod ? "" : " disabled"}>${ic(I.duda, 28, 2.2)}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Tengo un problema o una duda</b><span class="muted">Muestras, certificado tarde, carga retenida y más</span></span>${ic(I.next, 22, 2.5)}</button></div></section>
    ${st.prod && hayAvance() ? `<section class="pad" style="margin-top:16px"><button class="opc" type="button" data-ir="miavance">${ic(I.ok, 28, 2.2)}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Retomar mi avance</b><span class="muted">Los temas que ya empezaste en Mi ruta</span></span>${ic(I.next, 22, 2.5)}</button></section>` : ""}
    ${tarjetaCapacitate()}
    <section class="pad stack" style="margin-top:20px"><div class="eyebrow">Mercados con tratado</div><div class="list paises">${mks}</div></section>
    <footer class="foot"><img src="${FIRMA}" alt="Libre Razón · CFLI/FCIL Fondo Canadá para Iniciativas Locales · Canadá" width="300" height="65">
      <span>Contamos las visitas de forma anónima, sin cookies ni datos personales.</span>
      <span>Fuente: textos oficiales de los 5 tratados.${VERSION_PRUEBA ? " Versión de prueba, sin validación final." : ""}</span>
      <span>¿Tu señal es débil? Abre la app una vez con señal y agrégala a tu pantalla de inicio: después funciona sin internet. Los enlaces a otras páginas sí necesitan señal.</span>
      ${botonInstalarPie()}
      ${EQUIPO ? `<button type="button" class="datos-btn" style="color:inherit" data-datos="1">Ver estado de los datos</button>
      <button type="button" class="datos-btn" style="color:inherit" data-ir="avance">Versiones y bitácora · ${APP_VERSION}</button>` : `<span style="opacity:.8">${APP_VERSION}</span>`}</footer>`;
}

function pPresentacion(){
  const m = meta(), cs = presentacionesProducto(st.prod);
  const opc = cs.map(c => { const n = MERCADOS.filter(mk => { const p = PP(TT(mk.id), st.prod); return p && presentaciones(p).some(g => g.s6 === c); }).length;
    return `<button class="opc" type="button" data-pres6="${c}"><b>${esc(nombre6(st.prod, c))}</b><span class="muted">${n} de 5 mercados</span>${ic(I.next, 22, 2.5)}</button>`; }).join("");
  return `${barra("Mercados", "", "", "#/inicio", migas("Paso 1 de 2: tu presentación"))}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      ${contexto([["Producto", m.corto]], 'data-ir="inicio"')}
      <h1 class="disp" style="font-size:34px;line-height:1.02">¿Cómo vendes ${m.tu.charAt(0).toLowerCase() + m.tu.slice(1)}?</h1>
      <p class="muted" style="margin:0">Elige la forma en que lo vendes. Así te mostramos solo lo que te aplica.</p>
      <div class="rejilla">${opc}</div>
      <button class="btn" type="button" data-pres6="todas">Ver todas las presentaciones</button>
    </section>`;
}

function pMercadoRank(){
  const m = meta(), s6 = st.pres6, nom = nombre6(st.prod, s6);
  const rs = MERCADOS.map(mk => resumenMercado(mk, st.prod, s6)).sort(ordenar);
  const conDatos = rs.filter(r => !r.sin), vig = conDatos.filter(r => r.vig), nov = conDatos.filter(r => !r.vig), sin = rs.filter(r => r.sin);
  const cero = vig.filter(r => r.min === 0).map(r => r.mk.nombre);
  const titular = cero.length ? `Hoy entra con 0% en ${cero.join(" y ")}` : vig.length ? `Hoy el arancel más bajo está en ${vig[0].mk.nombre}: ${rango(vig[0].min, vig[0].max)}` : "Por ahora ningún tratado vigente cubre esta presentación";
  const fila = (r, top) => { const g1 = r.gs[0].lineas[0], e = estado(g1, r.t), varia = r.gs.length > 1 && (r.min !== r.max || new Set(r.gs.map(g => estado(g.lineas[0], r.t).txt)).size > 1);
    const sub = r.vig ? (varia ? "Depende de la línea" : e.k === "warn" ? `Hoy, año ${anioHoy(r.t)} · ${e.txt.replace("Rebaja gradual · ", "")}` : e.txt) : (varia ? "Depende de la línea" : e.txt);
    return `<button type="button" class="rank${top ? " top" : ""}" data-mk="${r.mk.id}"><span class="info"><b class="nom-flag" style="font-size:18px">${bandera(r.mk, false, true)}${r.mk.nombre}</b>${pill(varia ? "warn" : e.k, sub)}${r.gs.some(g => g.revisar) ? `<span class="muted" style="font-size:13px">Dato en verificación</span>` : ""}</span><span class="val">${rango(r.min, r.max)}<small>${r.vig ? "hoy" : "año 1"}</small></span></button>`; };
  return `${barra("Mercados", "", "", `#/mercados/${st.prod}`, migas("Paso 2 de 2: el mercado"))}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      ${contexto([["Producto", m.corto], ["Presentación", nom]], 'data-ir="presentacion"')}
      <h1 class="disp" style="font-size:34px;line-height:1.02">¿Dónde te conviene vender?</h1>
      <div class="resp"><span class="k">En corto</span><span class="t">${esc(titular)}.</span><p>Ordenamos los mercados de menor a mayor arancel. Primero los tratados que ya puedes usar.</p></div>
      ${FRESCA(s6) ? avisoSanitario() : ""}
      ${vig.length ? `<h2 class="sec-t">Ya puedes usarlos</h2><div class="rejilla mk3">${vig.map((r, i) => fila(r, i === 0)).join("")}</div>` : ""}
      ${nov.length ? `<h2 class="sec-t">Todavía no rigen</h2><p class="muted" style="margin:0;font-size:14px">Cifra del año 1, cuando entren en vigor.</p><div class="rejilla mk3">${nov.map(r => fila(r, false)).join("")}</div>` : ""}
      ${sin.length ? `<h2 class="sec-t">Sin datos para esta presentación</h2>${sin.map(r => `<div class="rank off"><span class="info"><b class="nom-flag">${bandera(r.mk, true, true)}${r.mk.nombre}</b><span class="muted" style="font-size:14px">El tratado no trae una línea para esta presentación en los datos.</span></span></div>`).join("")}` : ""}
      <button class="btn" type="button" data-ir="comparativo">${ic(I.mapa, 20, 2.5)}Ver la tabla de todas las presentaciones</button>
    </section>`;
}

function pMercado(){
  if (st.pres6 && st.pres6 !== "todas" && presentacionesProducto(st.prod).includes(st.pres6)) return pMercadoRank();
  const m = meta();
  const tarjetas = MERCADOS.map(mk => {
    const t = TT(mk.id), pr = PP(t, st.prod);
    if (!t || !pr) return `<div class="mk-off"><div class="mk-h"><span class="mk-n nom-flag" style="font-size:22px">${bandera(mk, true, true)}${mk.nombre}</span></div><div class="muted" style="font-size:15px">Datos en preparación</div></div>`;
    const e = estadoTratado(t), r = conteo(pr, t), n = presentaciones(pr).length;
    return `<button class="mk" type="button" data-mk="${mk.id}" style="${e.k === "ok" ? "" : "border:2px solid var(--line);padding:15px"}">
      <div class="mk-h"><span class="mk-n nom-flag">${bandera(mk, false, true)}${mk.nombre}</span>${ic(I.next, 24, 2.5)}</div>
      ${pill(e.k, e.txt)}
      <div>${anioHoy(t) ? `Hoy ${r.hoy0} de ${n} presentaciones pagan 0%.` : `${r.ok} de ${n} presentaciones tendrán 0% desde el inicio, cuando entre en vigor.`}</div></button>`;
  }).join("");
  return `${barra("Mercados", "", "", `#/mercados/${st.prod}`, migas("Paso 2 de 2: el mercado"))}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      ${contexto([["Producto", m.corto]], 'data-ir="inicio"')}
      <h1 class="disp" style="font-size:34px;line-height:1.02">¿A dónde quieres vender?</h1>
      <div class="rejilla mk3">${tarjetas}</div>
      <button class="btn" type="button" data-ir="comparativo">${ic(I.mapa, 20, 2.5)}Comparar ${m.tu.toLowerCase()} en los 5 mercados</button>
    </section>`;
}

function grafico(l, t){
  const e = estado(l, t), b = num(l.arancel_base), v = calendario(l), h = anioHoy(t), a = anioInicio(t);
  if (e.k === "ok") return `<div class="chart"><div class="flat" role="img" aria-label="0% todos los años"></div><div class="axis"><span>Año 1</span><span>Todos los años</span></div></div>`;
  if (e.k === "bad") return `<div class="chart"><div class="hatch" role="img" aria-label="Sin rebaja"></div><div class="axis"><span>Todos los años</span><span>${b !== null ? `Sigue en ${fmt(b)}` : "Sin rebaja"}</span></div></div>`;
  if (e.k !== "warn" || b === null || !v.some(x => x !== null)) return "";
  const max = Math.max(b, ...v.filter(x => x !== null));
  const bars = v.map((n, i) => n === 0 ? `<i class="z" title="Año ${i+1}: 0%"></i>` : n === null ? `<i style="height:0"></i>` : `<i class="${h === i + 1 ? "hoy" : ""}" style="height:${Math.max(4, Math.round(n / max * 80))}px" title="Año ${i+1}${a ? ` (${a + i})` : ""}: ${fmt(n)}"></i>`).join("");
  return `<div class="chart"><div class="bars" role="img" aria-label="Arancel por año: ${fmt(v[0])} el año 1, 0% desde el año ${e.cero}">${bars}</div>
    <div class="axis"><span>${a ? a : "Año 1"} · ${fmt(v[0])}</span>${h && h < e.cero && v[h - 1] !== null ? `<span><b>Hoy · ${fmt(v[h - 1])}</b></span>` : e.cero > 10 && v[9] !== null ? `<span>Año 10 · ${fmt(v[9])}</span>` : ""}<span class="end">${a ? a + e.cero - 1 : `Año ${e.cero}`} · 0%</span></div></div>`;
}
/* Quita de un texto los paréntesis que solo traen códigos arancelarios o categorías: "(0810.4000)", "(categoría A0)", "(1801.00, base 8%)" → "(base 8%)". */
function sinCodigos(txt){
  const tec = x => /^\s*(?:(?:línea|líneas|subpartida|partida|partidas)\s+)?\d{2,4}(?:[.\d-]*)\s*$/i.test(x) || /^\s*(?:línea\s+)?["'“‘][^"'”’]+["'”’]\s*$/i.test(x) || /^\s*categor[ií]a\s+[A-Z][\w]*(?:\(\d+\))?\s*$/i.test(x) || /^\s*(?:otros|otras|los demás|las demás)\s*$/i.test(x);
  return String(txt).replace(/\s*\(((?:[^()]|\([^()]*\))*)\)/g, (m, dentro) => { const ps = dentro.split(/,\s*/), quedan = ps.filter(x => !tec(x)); return quedan.length === ps.length ? m : quedan.length ? ` (${quedan.join(", ")})` : ""; }).replace(/\s+([.,;:])/g, "$1");
}
function alertas(p, brecha, plegado){
  const xs = (p.alertas || []).filter(a => (a.brechas || []).includes(brecha));
  if (!xs.length) return "";
  const cambia = xs.some(a => sinCodigos(a.texto) !== a.texto);
  if (plegado) return `<details class="desp ojo-d"><summary><span class="desp-t"><b>${ic(I.tri, 18, 2.5)} Ojo con…</b><span class="muted">${xs.length} ${xs.length === 1 ? "aviso" : "avisos"} para tu producto en este tratado · toca para leer</span></span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary>
    <div class="desp-i"><ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px">${xs.map(a => `<li>${esc(sinCodigos(a.texto))}</li>`).join("")}</ul>
    ${cambia ? `<details class="tec"><summary>Ver detalle técnico</summary><ul>${xs.map(a => `<li>${esc(a.texto)}</li>`).join("")}</ul></details>` : ""}</div></details>`;
  return `<div class="ojo" role="note"><b style="display:flex;align-items:center;gap:8px;font-size:18px;color:var(--warn)">${ic(I.tri, 22, 2.5)}Ojo con…</b><ul>${xs.map(a => `<li>${esc(sinCodigos(a.texto))}</li>`).join("")}</ul>
    ${cambia ? `<details class="tec"><summary>Ver detalle técnico</summary><ul>${xs.map(a => `<li>${esc(a.texto)}</li>`).join("")}</ul></details>` : ""}</div>`;
}

function tarjetaArancel(g, t, unica){
  const l = g.lineas[0], e = estado(l, t), b = num(l.arancel_base), v = calendario(l), a1 = num(l.arancel_al_entrar_en_vigor);
  const h = anioHoy(t), hoy = tasaHoy(l, t), yr = new Date().getFullYear();
  const cifra = e.k === "bad" ? (b !== null ? fmt(b) : "—") : e.k === "ok" ? "0%" : hoy !== null ? fmt(hoy) : fmt(a1 !== null ? a1 : v[0]);
  const ctx = e.k === "bad" ? (b !== null ? "igual que antes del acuerdo" : "excluido de la rebaja")
    : e.k === "ok" ? (b === null ? "libre desde el inicio" : b === 0 ? "la base ya era 0%" : `antes pagaba <s>${fmt(b)}</s>`)
    : hoy !== null ? `en ${yr} (año ${h}) · antes <s>${fmt(b)}</s>` : `el año 1 · antes <s>${fmt(b)}</s>`;
  const otro = g.lineas.some(x => /^(-|\s)*(otro|otros|los demás|las demás|demás)\b/i.test(limpiar(x.descripcion_lista)) || /^(-|\s)*(otro|otros|los demás|las demás)\s*$/i.test(x.descripcion_lista));
  return `<article class="card tar" id="tar-${g.s6.replace(".", "")}"><div class="tar-a"><h2>${unica ? "Detalle del arancel" : esc(g.nombre)}</h2>${g.detalle ? `<div class="sublabel">${esc(g.detalle)}</div>` : ""}
    <div style="display:flex;flex-wrap:wrap;gap:6px">${pill(e.k, e.txt)}${g.revisar ? pill("prep", "Dato en verificación") : ""}</div>
    <div class="nums"><span class="big">${cifra}</span><span class="muted">${ctx}</span></div></div>
    <div class="tar-b">${grafico(l, t)}
    ${e.k === "warn" ? (h ? `<div class="soft">En ${yr} corre el <b>año ${h}</b>. Cada rebaja empieza el 1 de enero.</div>` : vigente(t) ? `<div class="soft">Año en curso: <b>por confirmar</b> (falta la fecha de entrada en vigor).</div>` : `<div class="soft">El calendario empieza cuando el tratado entre en vigor: ese año será el año 1.</div>`) : ""}
    ${g.notas.length ? `<div class="note">${ic(I.alerta, 18, 2.5)}<span>${g.notas.some(n => /por confirmar/i.test(n)) ? "Hay líneas por confirmar" : "Hay notas de la lista"}: ${g.notas.length === 1 ? "1 nota" : g.notas.length + " notas"}. Toca “Ver fuente” para leerlas.</span></div>` : ""}
    ${otro ? `<div class="note">${ic(I.alerta, 18, 2.5)}<span>Usa una línea “Otros / Los demás”. Confirma con tu comprador que tu producto va en esa línea.</span></div>` : ""}</div>
    <div class="tar-pie"><details class="tec"><summary>Ver detalle técnico</summary><div class="lines">Línea${g.lineas.length > 1 ? "s" : ""} del tratado: ${g.lineas.map(x => x.codigo).join(" · ")} · categoría ${esc(l.categoria_desgravacion)}</div>
      <p style="margin:6px 0 0">Son los códigos de la lista del tratado, los que usa la aduana del país comprador. En tu declaración de exportación usas la subpartida de Ecuador${st.prod === "pitahaya" ? ". <b>Para la pitahaya, el código de Ecuador es distinto al del tratado.</b>" : ", que comparte los primeros 6 dígitos."}</p></details>
    ${fuente({titulo:g.nombre, fuente:g.lineas.map(x => x.fuente).join("; "), lineas:g.lineas}, g.lineas.length > 1 ? `${g.lineas.length} líneas de la lista arancelaria` : null)}</div></article>`;
}

/* Resumen arriba de Cuánto paga cuando se ven todas las presentaciones: una fila por presentación, con lo que paga hoy. */
function cifraArancel(g, t){
  const l = g.lineas[0], e = estado(l, t), b = num(l.arancel_base), v = calendario(l), a1 = num(l.arancel_al_entrar_en_vigor), hoy = tasaHoy(l, t);
  return e.k === "bad" ? (b !== null ? fmt(b) : "—") : e.k === "ok" ? "0%" : hoy !== null ? fmt(hoy) : fmt(a1 !== null ? a1 : v[0]);
}
function resumenPres(gs, t){
  const v = vigente(t);
  return `<article class="card res-p"><h2>${v ? "Lo que paga hoy tu comprador" : "Lo que pagará tu comprador el año 1"}</h2>
    <div class="res-l">${gs.map(g => { const l = g.lineas[0], e = estado(l, t), b = num(l.arancel_base);
      return `<button type="button" class="res-f" data-ancla="tar-${g.s6.replace(".", "")}"><span class="res-n"><b>${esc(g.nombre)}</b>${pill(e.k, e.txt)}</span><span class="res-v">${cifraArancel(g, t)}<small>${b !== null && e.k !== "bad" ? `antes ${fmt(b)}` : e.k === "bad" ? "sin rebaja" : "libre"}</small></span></button>`; }).join("")}</div></article>`;
}
function respuesta(t, p){
  const s6 = st.pres6, m = mercado(), co = t.uso_del_tratado.certificacion_origen;
  if (!s6 || s6 === "todas") return "";
  const gs = presentaciones(p).filter(g => g.s6 === s6), nom = nombre6(st.prod, s6), v = vigente(t), a = anioInicio(t);
  let tx;
  if (!gs.length) tx = `Este tratado no trae una línea para ${nom.toLowerCase()} en los datos.`;
  else if (gs.length > 1 && (new Set(gs.map(g => tasaRef(g.lineas[0], t))).size > 1 || new Set(gs.map(g => estado(g.lineas[0], t).txt)).size > 1)) { const vs = gs.map(g => tasaRef(g.lineas[0], t)).filter(x => x !== null); tx = `${v ? "Hoy tu comprador paga" : "El año 1 tu comprador pagaría"} entre ${rango(Math.min(...vs), Math.max(...vs))}: depende de la línea.`; }
  else { const l = gs[0].lineas[0], e = estado(l, t), r = tasaRef(l, t), b = num(l.arancel_base);
    tx = e.k === "ok" ? (v ? "Entra con 0% de arancel desde hoy." : "Entrará con 0% de arancel desde el primer día.")
      : e.k === "bad" ? `No tiene rebaja: ${v ? "paga" : "pagará"} ${b !== null ? fmt(b) : "el arancel normal"}.`
      : v ? `Hoy paga ${fmt(r)}. Llega a 0% en ${a + e.cero - 1}.` : `Pagará ${fmt(r)} el año 1 y llegará a 0% en el año ${e.cero}.`; }
  const modo = MODALIDAD_TU[co.modalidad] || "una prueba de origen";
  return `<div class="resp"><span class="k">En corto</span><span class="t">${esc(tx)}</span>
    <p>Para usar el tratado, tu producto debe cumplir la regla de origen y necesitas ${esc(modo)}.</p></div>`;
}

function capaComercial(t, p){
  const r = conteo(p, t), gsT = presentaciones(p), foco = st.pres6 && st.pres6 !== "todas";
  const mias = foco ? gsT.filter(g => g.s6 === st.pres6) : gsT, otras = foco ? gsT.filter(g => g.s6 !== st.pres6) : [];
  let h = vigente(t) ? "" : `<div class="eyebrow">Lo que tendrás cuando entre en vigor</div>`;
  h += respuesta(t, p);
  const sani = (foco ? FRESCA(st.pres6) : gsT.some(g => FRESCA(g.s6))) ? avisoSanitario() : "";
  h += foco ? mias.map(g => tarjetaArancel(g, t, mias.length === 1)).join("") + sani : resumenPres(gsT, t) + `<div class="tar-l">${gsT.map(g => tarjetaArancel(g, t)).join("")}</div>` + sani;
  if (otras.length) h += acordeon("otras", "Otras presentaciones", I.mapa, otras.length, () => `<div style="display:flex;flex-direction:column;gap:12px;padding:12px 0">${otras.map(g => tarjetaArancel(g, t)).join("")}</div>`);
  h += `<div class="desp-l">${alertas(p, "comercial", true)}`;
  const cup = p.contingentes_cupos, sal = p.salvaguardias_producto, sg = t.normativa_general.salvaguardias_generales;
  const nada = (!cup || cup.estado === "no_encontrado") && (!sal || sal.estado === "no_encontrado");
  const propios = [cup, sal].filter(x => x && x.estado !== "no_encontrado");
  h += `<details class="desp"><summary><span class="desp-t"><b>¿Hay cupos o límites?</b><span class="muted">${nada ? "El tratado no pone cupos propios para este producto" : "Hay cupos o salvaguardias para este producto"} · toca para leer</span></span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary>
    <div class="desp-i">${nada ? `<p class="lect" style="margin:0"><b>Cupos o salvaguardias propias:</b> el tratado no los menciona para este producto.</p>` : propios.map(x => `${revisar(x)}<p style="margin:0">${esc(x.texto_sencillo)}</p>${fuente(x)}`).join("")}
    ${sg && sg.estado !== "no_encontrado" ? `<p style="margin:0"><b>Para todos los productos:</b> ${esc(sg.texto_sencillo)}</p>${fuente(sg)}` : ""}</div></details></div>`;
  return h + puenteRuta();
}
function capaOperatividad(t, p){
  const rg = t.uso_del_tratado.reglas_generales_origen;
  /* v0.15.6: dos caminos. Al que cultiva le sirve primero "100% ecuatoriano"; en productos procesados va primero la regla propia. */
  /* v0.15.6: cada camino es un desplegable cerrado; la etiqueta dice de qué trata sin abrirlo */
  const camino = (o, titulo, etiqueta) => !o ? "" : `<details class="desp camino"><summary><span class="desp-t"><b>${titulo}</b><span class="muted"><span class="camino-s">${etiqueta}</span> ${o.estado === "no_encontrado" ? "El tratado no lo dice" : o.estado === "requiere_revision" ? "Por revisar · toca para leer" : "Toca para leer"}</span></span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary>
    <div class="desp-i">${o.estado === "no_encontrado" ? vacio(o.texto_sencillo) : `<p class="lect lect-full" style="margin:0">${esc(o.texto_sencillo)}</p>${fuente(o)}`}</div></details>`;
  const cultivo = camino(rg.totalmente_obtenido, "Si lo cultivas y cosechas en Ecuador", "100% ecuatoriano");
  const insumos = camino(p.regla_origen_especifica, "Si usas insumos importados", "La regla de tu producto");
  const procesado = st.prod === "chocolate" || st.prod === "snacks_procesados";
  const R = [["acumulacion","Acumulación"],["transporte_directo","Transporte directo"],["de_minimis","Margen de tolerancia"]];
  return `<h2 class="sec-t" id="tr-reglas_origen">¿Qué tiene que ser ecuatoriano?</h2>
    <p class="muted" style="margin:-4px 0 0">Hay dos caminos. Mira el que se parece a tu caso.</p>
    <div class="desp-l desp-2">${procesado ? insumos + cultivo : cultivo + insumos}</div>${alertas(p, "operatividad", true)}
    <h2 class="sec-t">Otras reglas de origen</h2><div class="desp-l desp-2">${R.map(([k, ti]) => desplegable(rg[k], ti)).join("")}</div>
    <h2 class="sec-t">Sanidad y normas técnicas</h2>
    <div class="desp-l desp-2">${desplegable(t.uso_del_tratado.medidas_sanitarias_fitosanitarias, "Medidas sanitarias", "tr-medidas_sanitarias")}
    ${desplegable(t.uso_del_tratado.normas_tecnicas_etiquetado, "Normas técnicas y etiquetado", "tr-normas_tecnicas")}</div>
    ${puenteRuta()}`;
}
/* Fichas de Ecuador que apuntan a un bloque del tratado (relacion_tratados), filtradas por producto y perfil. */
const temasRel = rels => BRECHAS ? BRECHAS.temas.filter(x => aplica(x) && (x.relacion_tratados || []).some(r => rels.includes(r))) : [];
const botonesEcuador = (rels, pre, suf) => temasRel(rels).map(x => `<button class="btn" type="button" data-tema="${x.id}"><span class="cc on" style="width:30px;height:30px;font-size:12px">EC</span><span style="flex:1;text-align:left">${esc(pre ? pre + ": " : "")}${esc(x.titulo)}${esc(suf || "")}</span>${ic(I.next, 20, 2.5)}</button>`).join("");
function puenteEcuador(rels, titulo, intro){
  const bs = botonesEcuador(rels, "");
  return bs ? `<article class="card puente"><h2>${esc(titulo)}</h2>${intro ? `<p style="margin:0;font-size:15px">${esc(intro)}</p>` : ""}${bs}</article>` : "";
}
function capaFormalidad(t, p){
  const co = t.uso_del_tratado.certificacion_origen;
  const pasos = t.uso_del_tratado.pasos_para_exportar.slice().sort((a, b) => a.orden - b.orden);
  /* v0.15.6: la prueba de origen en 4 desplegables; el paso a paso en filas que se abren */
  return `<article class="card" id="tr-certificacion_origen"><h2>Prueba de origen</h2><div class="fact"><small>Cómo se prueba el origen</small><b>${esc(MODALIDAD[co.modalidad] || cap(String(co.modalidad).replace(/_/g, " ")))}</b></div>
    <div class="desp-l desp-2 desp-in">${desplegable(co.explicacion, "Qué es")}${desplegable(co.quien_emite, "Quién lo emite")}${desplegable(co.validez, "Cuándo y cuánto vale")}${desplegable(co.documentos, "Qué debe llevar")}</div>
    ${botonesEcuador(["certificacion_origen"], "", " en Ecuador")}</article>
    <article class="card" id="tr-pasos_para_exportar"><h2>Paso a paso</h2><p class="muted" style="margin:0;font-size:14px">Toca un paso para ver qué hacer y dónde.</p><ol class="pasos-tr">${pasos.map(x => { const i = CITAS.push({titulo:x.paso, fuente:x.fuente}) - 1;
      return `<li><details class="paso-d"><summary><span class="paso-n">${x.orden}</span><span class="paso-t">${esc(x.paso)}</span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary>
        <div class="paso-i"><p style="margin:0">${esc(x.descripcion_sencilla)}</p>
        ${x.institucion ? `<p style="margin:0;font-size:14px"><b>Dónde:</b> ${esc(x.institucion)}</p>` : ""}
        <button type="button" data-cita="${i}" class="paso-fte">${esc(fuentes(x.fuente)[0] || "Ver fuente")}</button></div></details></li>`; }).join("")}</ol></article>
    ${bloque(t.uso_del_tratado.procedimientos_aduaneros, "En la aduana")}
    ${alertas(p, "formalizacion", true)}
    ${puenteRuta()}`;
}
function acordeon(id, titulo, icono, n, cuerpo){
  const ab = !!st.abiertos[id];
  return `<div class="acc"><button type="button" data-acc="${id}" aria-expanded="${ab}">${ic(icono, 22)}<b>${titulo}</b>${n !== null ? `<span class="muted" style="font-size:14px">${n}</span>` : ""}${ic(ab ? I.arriba : I.abajo, 20, 2.5)}</button>${ab ? `<div class="items">${cuerpo()}</div>` : ""}</div>`;
}
/* Beneficios por situación: tabla de diseño que agrupa los 19 temas comunes de los tratados. */
const TEMAS = {arancel_general_mas_bajo:"Arancel más bajo", aceleracion_desgravacion:"Rebajas más rápidas", muestras_sin_valor:"Muestras sin arancel", admision_temporal:"Ferias sin arancel", cargos_consulares:"Sin cargos consulares", reembolso_sin_certificado:"Devolución si falta el certificado", certificado_retroactivo_o_copia:"Certificado tardío o copia", resoluciones_anticipadas:"Consulta previa a la aduana", revision_apelacion:"Reclamar decisiones de aduana", operador_economico_autorizado:"Exportador confiable", comercio_sin_papeles:"Documentos digitales", derechos_privados:"Quién puede reclamar", despacho_perecederos:"Despacho de perecederos", empaque_y_origen:"Empaque y origen", retencion_por_norma_tecnica:"Si retienen tu carga", plazo_nuevas_normas:"Tiempo ante normas nuevas", consultas_tecnicas_sanitarias:"Problemas sanitarios", cooperacion_agricola:"Cooperación agrícola", apoyo_pymes:"Apoyo a pymes"};
/* Puentes de cada situación hacia las fichas de Ecuador (ids de brechas.json). */
const SIT_ECU = {aduana:{sub:"En la aduana del país que compra", t:"¿Tu carga está en la aduana de Ecuador?", temas:["declaracion_exportacion", "agente_aduana", "registro_ecuapass"]},
  certificado:{t:"¿Aún no sacas tu certificado en Ecuador?", temas:["certificado_origen_ecuador"]},
  problema:{t:"¿El problema es sanitario?", temas:["certificado_fitosanitario", "notificacion_sanitaria"]},
  muestras:{t:"¿Buscas a quién venderle?", temas:["canales_venta"]}};
const SITUACIONES = [
  {id:"muestras", t:"Quiero enviar muestras o ir a una feria", temas:["muestras_sin_valor","admision_temporal"]},
  {id:"certificado", t:"Me falta el certificado o llegó tarde", temas:["certificado_retroactivo_o_copia","reembolso_sin_certificado"]},
  {id:"aduana", t:"Mi carga está en la aduana", temas:["despacho_perecederos","cargos_consulares","comercio_sin_papeles","operador_economico_autorizado"]},
  {id:"antes", t:"Quiero preguntar antes de exportar", temas:["resoluciones_anticipadas","plazo_nuevas_normas","empaque_y_origen"]},
  {id:"problema", t:"Me retuvieron el producto o tengo un problema", temas:["retencion_por_norma_tecnica","consultas_tecnicas_sanitarias","revision_apelacion","derechos_privados"]},
  {id:"arancel", t:"Quiero pagar menos arancel", temas:["arancel_general_mas_bajo","aceleracion_desgravacion"]},
  {id:"apoyo", t:"Busco apoyo o capacitación", temas:["apoyo_pymes","cooperacion_agricola"]}
];
function temasParaProducto(){
  const fresco = st.pres6 && /^08(10)/.test(st.pres6.replace(".", ""));
  if (st.prod === "arandanos" || st.prod === "pitahaya") return fresco || !st.pres6 || st.pres6 === "todas" ? ["despacho_perecederos","consultas_tecnicas_sanitarias","muestras_sin_valor"] : ["empaque_y_origen","muestras_sin_valor","consultas_tecnicas_sanitarias"];
  if (st.prod === "chocolate" || st.prod === "snacks_procesados") return ["empaque_y_origen","plazo_nuevas_normas","admision_temporal"];
  return ["resoluciones_anticipadas","cooperacion_agricola","muestras_sin_valor"];
}
const primeraFrase = x => { const m = /^(.+?[.!?])(\s|$)/.exec(String(x || "")); return m ? m[1] : String(x || ""); };
function beneficio(t, b, clave){
  clave = st.mk + "-" + clave;
  const ab = !!st.abiertos["b:" + clave], fr = primeraFrase(b.texto_sencillo), resto = String(b.texto_sencillo || "").slice(fr.length).trim();
  if (b.estado === "no_encontrado") return `<div class="ben"><b>${esc(b.titulo || TEMAS[b.tema] || "")}</b>${vacio(b.texto_sencillo)}</div>`;
  const i = CITAS.push({titulo:b.titulo, fuente:b.fuente}) - 1;
  return `<div class="ben"><b>${esc(b.titulo)}</b>${b.estado !== "encontrado" ? pill("prep", "Dato en verificación") : ""}<p>${esc(fr)}</p>
    ${ab ? `${resto ? `<p>${esc(resto)}</p>` : ""}<div style="display:flex;gap:14px;flex-wrap:wrap"><button type="button" data-cita="${i}">${esc(fuentes(b.fuente)[0] || "Ver fuente")}</button>${TEMAS[b.tema] ? `<button type="button" data-cmp="${esc(b.tema)}" style="color:var(--ink);font-weight:700">Comparar en los 5 mercados</button>` : ""}</div>`
      : `<button type="button" data-acc="b:${esc(clave)}" style="color:var(--ink);font-weight:700">Ver más</button>`}</div>`;
}
function capaMas(t){
  const bs = t.beneficios_practicos, porTema = tm => bs.filter(b => b.tema === tm);
  const top = temasParaProducto().flatMap(porTema);
  let h = `<p class="muted" style="margin:0">Beneficios del tratado con ${esc(t.tratado.pais_socio)}. Valen para todos los productos.</p>`;
  if (top.length) h += `<article class="card" style="gap:0"><h2>Para ${esc(meta().tu.charAt(0).toLowerCase() + meta().tu.slice(1))}</h2>${top.map((b, k) => beneficio(t, b, "top" + k)).join("")}</article>`;
  h += `<h2 class="sec-t">¿Qué te está pasando?</h2>`;
  h += SITUACIONES.map(sit => { const xs = sit.temas.flatMap(porTema); if (!xs.length) return "";
    return acordeon("sit:" + sit.id, sit.t, I.duda, xs.length, () => xs.map((b, k) => beneficio(t, b, sit.id + k)).join("")); }).join("");
  const otros = bs.filter(b => !TEMAS[b.tema]);
  if (otros.length) h += acordeon("sit:otros", "Otros beneficios de este tratado", I.mas, otros.length, () => otros.map((b, k) => beneficio(t, b, "o" + k)).join(""));
  h += `<button class="btn" type="button" data-cmp="muestras_sin_valor">${ic(I.mapa, 20, 2.5)}Comparar beneficios entre los 5 mercados</button>`;
  const ng = t.normativa_general;
  return h + acordeon("acuerdo", "Sobre este acuerdo", I.info, null, () => `<div class="ben"><b>Qué es</b><p>${esc(ng.que_es.texto_sencillo)}</p></div>`
        + ng.que_gana_el_productor.map(x => { const i = CITAS.push({titulo:"Qué ganas tú", fuente:x.fuente}) - 1; return `<div class="ben"><p>${esc(x.texto_sencillo)}</p><button type="button" data-cita="${i}">Ver fuente</button></div>`; }).join("")
        + `<div class="ben"><b>Cómo leer las categorías de rebaja</b>${ng.categorias_desgravacion.map(c => `<p><b>${esc(c.codigo)}:</b> ${esc(c.significado_sencillo)}</p>`).join("")}</div>`)
    + acordeon("glosario", "Palabras clave", I.libro, t.glosario.length, () => `<dl class="glos">${t.glosario.map(x => `<dt>${esc(x.termino)}</dt><dd>${esc(x.definicion_sencilla)}</dd>`).join("")}</dl>`);
}

/* Comparar un beneficio entre los 5 mercados: tarjetas que se deslizan de lado. */
function pProblemas(){
  return `${barra("Dudas", "", "", "#/inicio", "")}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      <h1 class="disp" style="font-size:34px;line-height:1.02">¿Qué te está pasando?</h1>
      <p class="muted" style="margin:0">Elige tu caso. Te mostramos lo que dice cada uno de los 5 tratados. Vale para todos los productos.</p>
      <div class="rejilla">${SITUACIONES.map(x => `<button class="opc" type="button" data-sit="${x.id}"><b>${esc(x.t)}</b>${ic(I.next, 22, 2.5)}</button>`).join("")}</div>
      ${faqEntrada()}
      ${BRECHAS && B.tema("financiamiento") ? `<button class="opc" type="button" data-tema="financiamiento"><span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Necesito financiamiento para producir o exportar</b><span class="muted">Créditos de la banca pública en Ecuador</span></span>${ic(I.next, 22, 2.5)}</button>` : ""}
    </section>`;
}
function pComparar(){
  const sit = SITUACIONES.find(x => x.id === st.sit && x.temas.includes(st.tema)) || null;
  const tema = TEMAS[st.tema] ? st.tema : "muestras_sin_valor";
  const orden = MERCADOS.map(mk => ({mk, t:TT(mk.id)})).filter(x => x.t).sort((a, b) => (vigente(b.t) ? 1 : 0) - (vigente(a.t) ? 1 : 0));
  const chips = (sit ? sit.temas.map(k => [k, TEMAS[k]]) : Object.entries(TEMAS)).map(([k, v]) => `<button type="button" data-cmp="${k}" aria-pressed="${k === tema}">${esc(v)}</button>`).join("");
  const cards = orden.map(({mk, t}) => { const e = estadoTratado(t), xs = t.beneficios_practicos.filter(b => b.tema === tema);
    const cuerpo = !xs.length ? vacio("Este tratado no trae este beneficio en los datos.") : xs.map(b => { if (b.estado === "no_encontrado") return vacio(b.texto_sencillo);
      const i = CITAS.push({titulo:`${b.titulo} · ${mk.nombre}`, fuente:b.fuente}) - 1;
      return `${b.estado !== "encontrado" ? pill("prep", "Dato en verificación") : ""}<b style="font-size:17px">${esc(b.titulo)}</b><p style="margin:0;font-size:15px">${esc(b.texto_sencillo)}</p><div class="cite"><span>${ic(I.libro, 16, 2)}${esc(fuentes(b.fuente)[0] || "")}</span><button type="button" data-cita="${i}">Ver fuente</button></div>`; }).join("");
    return `<div class="card cmp-card" role="listitem"><div style="display:flex;align-items:center;gap:10px"><b class="nom-flag" style="font-size:19px;flex:1">${bandera(mk, false, true)}${mk.nombre}</b></div>${pill(e.k, e.txt)}${cuerpo}</div>`; }).join("");
  return `${barra(sit ? "Dudas" : "Comparar beneficios", "", "", sit ? "#/dudas" : (st.prod ? `#/mercados/${st.prod}` : "#/inicio"), sit ? migas(sit.t) : "")}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      <h1 class="disp" style="font-size:34px;line-height:1.02">${esc(TEMAS[tema])}</h1>${sit && SIT_ECU[sit.id] && SIT_ECU[sit.id].sub ? `<b style="font-size:16px">${esc(SIT_ECU[sit.id].sub)}</b>` : ""}
      <p class="muted" style="margin:0;font-size:14px">Cómo lo trata cada tratado. Desliza de lado para ver los 5 mercados; primero los que ya rigen.</p>
      <div class="chips" role="group" aria-label="Beneficio">${chips}</div>
    </section>
    <div class="cmp-row" role="list">${cards}</div>
    ${(() => { const pu = sit && SIT_ECU[sit.id], xs = pu && BRECHAS ? pu.temas.map(B.tema).filter(x => x && aplica(x)) : [];
      return xs.length ? `<section class="pad stack" style="margin-top:6px"><article class="card puente"><h2>${esc(pu.t)}</h2><p style="margin:0;font-size:15px">Esto lo resuelves en Ecuador:</p>${xs.map(x => `<button class="btn" type="button" data-tema="${x.id}"><span class="cc on" style="width:30px;height:30px;font-size:12px">EC</span><span style="flex:1;text-align:left">${esc(x.titulo)}</span>${ic(I.next, 20, 2.5)}</button>`).join("")}</article></section>` : ""; })()}
    <div class="pad"><p class="muted" style="font-size:13px">Los beneficios valen para todos los productos. En los tratados que aún no rigen, aplicarán cuando entren en vigor.</p></div>`;
}

/* v0.15.6 · Cambiar producto, presentación o mercado sin salir del tratado.
   Computadora: barra completa. Celular: barra compacta que abre una ventana con las tres opciones. */
const hayDatos = (mkId, pr, s6) => { const p = PP(TT(mkId), pr); if (!p) return false; return !s6 || s6 === "todas" || presentaciones(p).some(g => g.s6 === s6); };
const selProd = () => PRODUCTOS.map(x => `<button type="button" class="sel-b" data-sel-prod="${x.id}" aria-pressed="${x.id === st.prod}"><span class="sel-i" style="background:${x.bg}">${prodIco(x.id, 26)}</span><span>${esc(x.corto)}</span></button>`).join("");
const selMk = () => MERCADOS.map(x => { const ok = hayDatos(x.id, st.prod, st.pres6);
  return `<button type="button" class="sel-b" data-sel-mk="${x.id}" aria-pressed="${x.id === st.mk}"${ok ? "" : ' aria-disabled="true"'}>${bandera(x, !ok, true)}<span>${esc(x.nombre)}${ok ? "" : `<small>sin datos</small>`}</span></button>`; }).join("");
const selPres = () => [["todas", "Todas"], ...presentacionesProducto(st.prod).map(c => [c, nombre6(st.prod, c)])].map(([c, n]) => `<button type="button" data-sel-pres="${c}" aria-pressed="${(st.pres6 || "todas") === c}">${esc(n)}</button>`).join("");
const selBarra = () => `<div class="sel-bar" role="group" aria-label="Cambiar lo que estás viendo">
  <div class="sel-f"><span class="sel-k">Producto</span><div class="sel-op">${selProd()}</div></div>
  <div class="sel-f"><span class="sel-k">Presentación</span><div class="chips sel-ch">${selPres()}</div></div>
  <div class="sel-f"><span class="sel-k">Mercado</span><div class="sel-op">${selMk()}</div></div></div>`;
/* Computadora: la barra va cerrada; arriba solo se ve lo elegido. */
const selResumen = (nomP, m) => `<span class="sel-i" style="background:${meta().bg}">${prodIco(st.prod, 26)}</span><span class="sel-ct"><small>Producto y mercado</small><b>${esc(nomP)} · ${esc(m.nombre)}</b></span>${bandera(m, false, true)}<span class="sel-cb">Cambiar</span>`;
const selCompacto = (nomP, m) => `<button type="button" class="sel-c" data-sel-abrir="1"><span class="sel-i" style="background:${meta().bg}">${prodIco(st.prod, 26)}</span>
  <span class="sel-ct"><small>Producto y mercado</small><b>${esc(nomP)} · ${esc(m.nombre)}</b></span>${bandera(m, false, true)}<span class="sel-cb">Cambiar</span></button>`;
function hojaSel(){
  abrirHoja(`<div class="sel-f"><span class="sel-k">Producto</span><div class="sel-op sel-g3">${selProd()}</div></div>
    <div class="sel-f"><span class="sel-k">Presentación</span><div class="chips sel-ch">${selPres()}</div></div>
    <div class="sel-f"><span class="sel-k">Mercado</span><div class="sel-op sel-g1">${selMk()}</div></div>
    <p class="muted" style="margin:0;font-size:13px">Te quedas en la misma pestaña del tratado.</p>`, "Cambiar lo que ves");
}
function pCapa(){
  const t = T(), p = P(), m = mercado(), c = CAPAS.find(x => x.id === st.capa) || CAPAS[0], e = estadoTratado(t);
  const cuerpo = {comercial:capaComercial, operatividad:capaOperatividad, formalidad:capaFormalidad, mas:capaMas}[c.id](t, p);
  const tabs = CAPAS.map(x => `<button type="button" data-capa="${x.id}" ${x.id === c.id ? 'aria-current="page"' : ""}>${ic(I[x.id], 20)}<span>${x.nombre}</span></button>`).join("");
  const nomP = st.pres6 && st.pres6 !== "todas" ? nombre6(st.prod, st.pres6) : meta().corto;
  return `${barra(`<span style="display:inline-flex;align-items:center;gap:8px">${bandera(m, false, true)}Tratado con ${esc(m.nombre)}</span>`, vigente(t) ? e.txt : "", e.k, `#/mercados/${st.prod}/${st.pres6 || "todas"}`, "")}
    <div class="pad ctx-movil" style="margin:12px 0">${selCompacto(nomP, m)}</div>
    <nav class="tabs" aria-label="Partes del tratado">${tabs}</nav>${prueba()}${offline()}
    <div class="pad ctx-pc" style="margin-top:12px"><details class="sel-d"${st.selAbierto ? " open" : ""}><summary class="sel-c">${selResumen(nomP, m)}<span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary>${selBarra()}</details></div>
    ${vigente(t) ? ""  : `<div class="aun-no compacto" role="note"><span class="t">Todavía no puedes usar este tratado</span><span>${esc(String(t.tratado.aviso_estado || "").replace(/^Este acuerdo todavía no está vigente\.\s*/, ""))}</span></div>`}
    <h1 class="sr-only">${c.titulo} · ${esc(m.nombre)}</h1><p class="pad muted" style="margin:12px 0 0;font-size:14px">${c.sub}${c.id === "comercial" ? " " + m.nombre : ""}.</p>
    <section class="pad stack" style="margin-top:8px">${cuerpo}
      ${pasoCapa(c.id)}</section>`;
}

function pComparativo(){
  const m = meta();
  const porMk = MERCADOS.map(mk => { const t = TT(mk.id), p = PP(t, st.prod); return {mk, t, gs:p ? presentaciones(p) : []}; });
  const codigos = [];
  porMk.forEach(x => x.gs.forEach(g => { if (!codigos.includes(g.s6)) codigos.push(g.s6); }));
  codigos.sort();
  if (st.pres >= codigos.length) st.pres = 0;
  const s6 = codigos[st.pres];
  const nombre6 = c => (NOMBRES[st.prod] || {})[c] || c;
  const chips = codigos.map((c, i) => `<button type="button" data-pres="${i}" aria-pressed="${i === st.pres}">${esc(nombre6(c))}</button>`).join("");
  const filas = porMk.map(({mk, t, gs}) => {
    const sel = gs.filter(g => g.s6 === s6);
    if (!t) return `<div class="row-mk off"><span class="info"><b class="nom-flag" style="font-size:18px">${bandera(mk, true, true)}${mk.nombre}</b><span class="muted" style="font-size:14px">Datos en preparación</span></span></div>`;
    const et = estadoTratado(t);
    if (!sel.length) return `<div class="row-mk off"><span class="info"><b class="nom-flag" style="font-size:18px">${bandera(mk, false, true)}${mk.nombre}</b><span class="muted" style="font-size:14px">Sin línea para esta presentación en los datos</span></span></div>`;
    if (sel.length === 1) { const l = sel[0].lineas[0], e = estado(l, t), a1 = num(l.arancel_al_entrar_en_vigor), b = num(l.arancel_base), hoy = tasaHoy(l, t);
      const val = e.k === "ok" ? "0%" : e.k === "bad" ? (b !== null ? fmt(b) : "—") : hoy !== null ? fmt(hoy) : fmt(a1 !== null ? a1 : calendario(l)[0]);
      return `<button type="button" class="row-mk" data-mk="${mk.id}" style="text-align:left;width:100%"><span class="info"><b class="nom-flag" style="font-size:18px">${bandera(mk, false, true)}${mk.nombre}</b>${pill(e.k, e.txt)}<span class="muted" style="font-size:13px">${b !== null ? `Antes ${fmt(b)}` : "Libre desde el inicio"} · ${et.k === "ok" ? (e.k === "warn" && hoy !== null ? `hoy, año ${anioHoy(t)}` : "vigente") : "aún no vigente · cifra del año 1"}${sel[0].revisar ? " · dato en verificación" : ""}</span></span><span class="val">${val}</span></button>`; }
    return `<button type="button" class="row-mk" data-mk="${mk.id}" style="text-align:left;width:100%"><span class="info"><b class="nom-flag" style="font-size:18px">${bandera(mk, false, true)}${mk.nombre}</b><span class="muted" style="font-size:13px">Varía según la línea · ${et.k === "ok" ? "vigente" : "aún no vigente"}</span>
      <span class="mini">${sel.map(g => { const e = estado(g.lineas[0], t); return `<div><span>${esc(g.detalle || g.nombre)}</span><span class="pill s-${e.k}" style="padding:2px 8px;font-size:12px">${e.corto}</span></div>`; }).join("")}</span></span></button>`;
  }).join("");
  const celda = (gs, c, t) => { const sel = gs.filter(g => g.s6 === c); if (!sel.length) return `<td class="prep">—</td>`;
    const es = [...new Set(sel.map(g => estado(g.lineas[0], t).corto))];
    if (es.length > 1) return `<td class="s-warn">Varía</td>`;
    return `<td class="s-${estado(sel[0].lineas[0], t).k}">${es[0]}${/^Año /.test(es[0]) ? `<small style="display:block;font-weight:400;font-size:11px">al regir</small>` : ""}</td>`; };
  const filasM = codigos.map(c => `<tr><th scope="row">${esc(nombre6(c))}</th>${porMk.map(x => celda(x.gs, c, x.t)).join("")}</tr>`).join("");
  return `${barra("Mercados", "", "", `#/mercados/${st.prod}`, migas("Comparar los 5 mercados"))}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      <h1 class="disp" style="font-size:34px;line-height:1.02">${m.tu} en 5 mercados</h1>
      <div class="chips" role="group" aria-label="Presentación">${chips}</div>
      <div class="mk-filas">${filas}</div>
      <h2 class="sec-t">Todo de un vistazo</h2>
      <div class="card" style="padding:10px"><div class="matrix-wrap" tabindex="0" role="region" aria-label="Tabla de presentaciones y mercados"><table class="matrix"><thead><tr><th><span class="sr-only">Presentación</span></th>${MERCADOS.map(x => `<th scope="col"><span class="th-flag">${bandera(x, false, true)}<abbr title="${esc(x.nombre)}">${x.cc}</abbr></span></th>`).join("")}</tr></thead><tbody>${filasM}</tbody></table></div>
      <div class="muted" style="font-size:13px;border-top:1px solid var(--line-2);padding-top:8px">“0%” = desde el inicio · un año (2040) = llega a 0% ese año, en tratados vigentes · “Año N” = llega a 0% en ese año del calendario, cuando el tratado entre en vigor · “Varía” = depende de la línea · “—” = sin línea en los datos. Vigentes: ${MERCADOS.filter(x => TT(x.id) && vigente(TT(x.id))).map(x => x.nombre).join(" y ") || "ninguno"}.</div></div>
    </section>`;
}

function pAvance(){
  const b = BITACORA;
  if (!b) return `${barra("Versiones y bitácora", "", "", "#/inicio", "")}<section class="pad stack" style="margin-top:14px"><p class="muted">No se pudo cargar la bitácora.</p></section>`;
  const f = d => fechaTxt(d);
  const vers = b.versiones.slice().reverse().map(v => `<article class="card ver">
      <div class="ver-top"><span class="ver-id">${esc(v.id)}</span><span class="muted" style="font-size:13px">${f(v.fecha)}</span></div>
      <b style="font-size:17px">${esc(v.titulo)}</b><p style="margin:0;font-size:15px">${esc(v.resumen)}</p>
      ${v.id === b.version_actual ? pill("ok", "Versión actual") : v.archivo ? `<a class="btn" href="${esc(v.archivo)}">Abrir ${esc(v.id)}</a>` : ""}</article>`).join("");
  const tipos = ["Todo", ...new Set(b.entradas.map(e => e.tipo))];
  const fil = st.filtro && tipos.includes(st.filtro) ? st.filtro : "Todo";
  const es = b.entradas.filter(e => fil === "Todo" || e.tipo === fil).slice().reverse();
  const dias = [...new Set(es.map(e => e.fecha))];
  const tl = dias.map(d => `<div class="tl-dia">${f(d)}</div>` + es.filter(e => e.fecha === d).map(e => `<div class="tl-item"><span class="tl-tipo">${esc(e.tipo)}</span><div><b>${esc(e.titulo)}</b>${e.version ? ` <span class="muted" style="font-size:13px">· ${esc(e.version)}</span>` : ""}<div style="font-size:15px">${esc(e.detalle)}</div></div></div>`).join("")).join("");
  return `${barra("Versiones y bitácora", "", "", "#/inicio", "")}
    <section class="pad stack" style="margin-top:14px">
      <h1 class="disp" style="font-size:34px;line-height:1.02">Avance de la app</h1>
      <p class="muted" style="margin:0">${esc(b.proyecto)}</p>
      <div class="facts"><div class="fact"><small>Versión actual</small><b>${esc(b.version_actual)}</b></div><div class="fact"><small>Registros</small><b>${b.entradas.length} en ${new Set(b.entradas.map(e => e.fecha)).size} días</b></div></div>
      <h2 class="sec-t">Versiones</h2>
      <p class="muted" style="margin:0;font-size:14px">Cada versión queda guardada tal como estaba. Ábrela para revisarla; para volver a ella, pide restaurarla por su número.</p>
      ${vers}
      <h2 class="sec-t">Bitácora de trabajo</h2>
      <div class="chips" role="group" aria-label="Tipo de registro">${tipos.map(t => `<button type="button" data-filtro="${esc(t)}" aria-pressed="${t === fil}">${esc(t)}</button>`).join("")}</div>
      <div class="card" style="padding:4px 16px 8px"><div class="tl">${tl}</div></div>
    </section>`;
}


/* Puente único hacia Mi ruta (R01): la capa de Ecuador ya no va dentro de las pestañas del tratado. */
const puenteRuta = () => `<button type="button" class="puente-l" data-ir="ruta"><span class="cc on">EC</span><span class="puente-t"><b>Trámites en Ecuador</b><span class="muted">Son los mismos para cualquier mercado y están en Mi ruta</span></span>${ic(I.next, 20, 2.5)}</button>`;
/* Anterior / siguiente entre las pestañas del tratado (R04). */
function pasoCapa(id){
  const i = CAPAS.findIndex(x => x.id === id), a = CAPAS[i - 1], b = CAPAS[i + 1];
  const m = mercado();
  return `<nav class="sig-nav" aria-label="Pestañas del tratado">${b ? `<button type="button" class="btn-sig" data-capa="${b.id}"><span>Siguiente: ${esc(b.nombre)}</span>${ic(I.next, 22, 2.5)}</button>
    <span class="sig-exp">Te lleva a la pestaña ${esc(b.nombre)} del tratado con ${esc(m ? m.nombre : "este país")}</span>` : `<button type="button" class="btn-sig" data-ir="mercado"><span>Ver otro mercado</span>${ic(I.next, 22, 2.5)}</button>
    <span class="sig-exp">Vuelve a la lista de mercados para tu producto</span>`}
    ${a ? `<button type="button" class="sig-ant" data-capa="${a.id}">${ic(I.back, 16, 2.5)}Volver a ${esc(a.nombre)}</button>` : ""}</nav>`;
}
