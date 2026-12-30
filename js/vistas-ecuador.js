/* ---------- Mi ruta para exportar (capa de Ecuador: no depende de ningún mercado) ---------- */
const ctxRuta = () => contexto([["Producto", meta().corto], ["Cómo trabajas", perfilActivo() ? perfilActivo().c : "Todos los perfiles"]], 'data-ir="inicio"');
function pRuta(){
  const m = meta();
  const cab = `${barra("Mi ruta", "", "", "#/inicio", "")}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">`;
  if (!BRECHAS) return cab + `<div class="loading">Cargando tu ruta…</div></section>`;
  if (!st.perfil) return cab + contexto([["Producto", m.corto]], 'data-ir="inicio"') + `<h1 class="disp" style="font-size:34px;line-height:1.02">¿Cómo trabajas?</h1>
      <p class="muted" style="margin:0">Así te mostramos solo lo que te aplica. Puedes cambiarlo cuando quieras.</p>
      <div class="rejilla">${PERFILES.map(p => `<button class="opc" type="button" data-perfil="${p.id}"><span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>${esc(p.t)}</b><span class="muted">${esc(p.d)}</span></span>${ic(I.next, 22, 2.5)}</button>`).join("")}</div>
      <button class="btn" type="button" data-perfil="todos">Prefiero ver todo</button></section>`;
  const xs = temasDe(null), tot = xs.reduce((s, x) => s + avance(x).n, 0), ok = xs.reduce((s, x) => s + avance(x).c, 0);
  const num = new Map(xs.map((x, i) => [x.id, i + 1]));
  /* La prioridad 1 se ve abierta al entrar (decisión del 3 dic 2026); la 2 y la 3 empiezan cerradas. */
  const grupos = [1, 2, 3].map(p => { const g = xs.filter(x => x.prioridad === p); if (!g.length) return "";
    const k = "ruta:" + p, ab = st.abiertos[k] ?? (p === 1), n = g.reduce((s, x) => s + avance(x).n, 0), c = g.reduce((s, x) => s + avance(x).c, 0);
    const desde = num.get(g[0].id), hasta = num.get(g[g.length - 1].id);
    return `<div class="grp"><button type="button" class="grp-b" data-acc="${k}" data-def="${p === 1}" aria-expanded="${ab}">${pri(p)}<span class="grp-m">Pasos ${desde} al ${hasta}${c ? ` · ${c} de ${n} listos` : ""}</span><span class="grp-c">${ic(ab ? I.arriba : I.abajo, 24, 2.5)}</span></button>${ab ? `<ol class="grp-i pasos-l pasos-v2">${g.map(x => filaPaso(x, num.get(x.id))).join("")}</ol>` : ""}</div>`; }).join("");
  const sig = xs.find(x => { const a = avance(x); return a.n && a.c < a.n; });
  return cab + contexto([["Producto", m.corto]], 'data-ir="inicio"') + `<h1 class="disp" style="font-size:34px;line-height:1.02">Tu ruta, paso a paso</h1>
      ${chipsPerfil()}
      <div class="av-mini">
        <div class="av-fila"><span class="av-num">${ok} de ${tot} puntos</span><div class="bar-av" role="img" aria-label="${ok} de ${tot} puntos revisados"><i style="width:${tot ? Math.round(ok / tot * 100) : 0}%"></i></div><button type="button" class="av-link" data-ir="miavance">Mi avance</button></div>
        ${sig ? `<button type="button" class="av-sig" data-tema="${sig.id}"><span class="av-sig-k">Sigue con</span><span class="paso-n">${num.get(sig.id)}</span><span class="av-sig-t">${esc(sig.titulo)}</span>${ic(I.next, 20, 2.5)}</button>` : `<b>Revisaste todos los puntos de tu ruta.</b>`}
      </div>
      ${grupos}
      <p class="muted" style="font-size:13px">Tus casillas se guardan solo en este teléfono.</p></section>`;
}
/* Fila compacta de un paso: número + título; la marca de avance solo aparece cuando ya marcaste algo. */
function filaPaso(x, n){
  const a = avance(x), lleno = a.n && a.c === a.n;
  return `<li><button type="button" class="paso-f${lleno ? " hecho" : ""}" data-tema="${x.id}"><span class="paso-n">${lleno ? "✓" : n}</span><span class="paso-t">${esc(x.titulo)}</span>${a.c && !lleno ? `<span class="paso-av">${a.c}/${a.n}</span>` : ""}${lleno ? `<span class="paso-av">Listo</span>` : ""}<span class="paso-go">${ic(I.next, 20, 2.5)}</span></button></li>`;
}

/* ---------- Mi avance (R04): solo los temas que ya empezaste, para retomarlos en un toque ---------- */
function pMiAvance(){
  const m = meta();
  const cab = `${barra("Mi ruta", "", "", `#/ruta/${st.prod}`, migas("Mi avance"))}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">`;
  if (!BRECHAS) return cab + `<div class="loading">Cargando…</div></section>`;
  const xs = BRECHAS.temas.filter(x => aplicaProd(x) && avance(x).n);
  const empezados = xs.filter(x => avance(x).c > 0 && avance(x).c < avance(x).n), listos = xs.filter(x => avance(x).n && avance(x).c === avance(x).n);
  const fila = x => { const a = avance(x); return `<button type="button" class="tema" data-tema="${x.id}"><span class="tema-top">${pri(x.prioridad)}</span><b class="tema-t">${esc(x.titulo)}</b>
    <span class="tema-pie"><span class="tema-av">${a.c === a.n ? ic(I.ok, 16, 2.5) : ""}${a.c} de ${a.n} listos</span>${ALCANCE(x) === "global" ? `<span class="tag-l">Vale para todos tus productos</span>` : `<span class="tag-l">Solo para ${esc(m.corto.toLowerCase())}</span>`}${aplica(x) ? "" : `<span class="tag-l">No aplica a cómo trabajas</span>`}</span>
    <span class="tema-go">${ic(I.next, 22, 2.5)}</span></button>`; };
  return cab + contexto([["Producto", m.corto]], 'data-ir="inicio"') + `<h1 class="disp" style="font-size:34px;line-height:1.02">Lo que ya empezaste</h1>
      <p class="muted" style="margin:0">Las casillas que marcaste en Mi ruta. Los temas comunes (como el RUC) cuentan para todos tus productos; los demás, solo para ${esc(m.corto.toLowerCase())}.</p>
      ${empezados.length ? `<h2 class="sec-t">A medio camino · ${empezados.length}</h2><div class="rejilla">${empezados.map(fila).join("")}</div>` : ""}
      ${listos.length ? `<h2 class="sec-t">Listos · ${listos.length}</h2><div class="rejilla">${listos.map(fila).join("")}</div>` : ""}
      ${!empezados.length && !listos.length ? `<div class="gap"><b>${ic(I.duda, 18, 2.5)}Aún no marcas ninguna casilla</b><span>Entra a un tema de Mi ruta y marca lo que ya tienes.</span></div><button class="btn primary" type="button" data-ir="ruta">Ir a Mi ruta</button>` : ""}
      ${empezados.length || listos.length ? `<button class="btn" type="button" data-reiniciar="1">Reiniciar mi avance</button><span class="muted" style="font-size:13px">Borra todas las casillas guardadas en este teléfono. Te pedimos confirmación.</span>` : ""}
    </section>`;
}
function hojaReiniciar(){
  abrirHoja(`<p style="margin:0">Se borran <b>todas</b> las casillas que marcaste en este teléfono, de todos los productos. No se puede deshacer.</p>
    <button class="btn primary" type="button" data-reiniciar-si="1">Sí, borrar mi avance</button>
    <button class="btn" type="button" data-cerrar="1">No, mantenerlo</button>`, "¿Reiniciar tu avance?");
}

/* ---------- Ficha de tema: tres partes cortas (R09) ---------- */
const SUBS = [{id:"pasos", t:"Pasos y requisitos"}, {id:"apoyos", t:"Fuentes y ayudas"}]; /* v0.16 (prueba): requisitos y avance en la misma pantalla que los pasos */
function pTema(){
  const x = B.tema(st.temaB);
  if (!x) return pRuta();
  GLOS_VISTOS = new Set();
  const ab = !!st.abiertos["t:" + x.id], a = avance(x), certs = certsDe(x);
  const pasos = x.pasos.slice().sort((p, q) => p.orden - q.orden).map(p => {
    const inst = p.institucion_id && B.inst(p.institucion_id), np = (p.proveedores_ids || []).length;
    /* v0.16 (prueba): cada paso se abre al tocarlo, como el paso a paso del tratado */
    return `<li><details class="paso-d"><summary><span class="paso-n">${p.orden}</span><span class="paso-t">${esc(p.paso)}</span><span class="desp-c">${ic(I.abajo, 20, 2.5)}</span></summary><div class="paso-i paso">${p.detalle ? `<div class="muted lect" style="font-size:15px">${glosar(p.detalle)}</div>` : ""}
      ${p.costo || p.plazo ? `<div class="facts">${p.costo ? `<div class="fact"><small>Costo</small><b>${esc(p.costo)}</b></div>` : ""}${p.plazo ? `<div class="fact"><small>Plazo</small><b>${esc(p.plazo)}</b></div>` : ""}</div>` : ""}
      ${p.en_linea || inst || np ? `<div class="paso-acts">${p.en_linea ? `<span class="tag-l">${ic(I.web, 16, 2.2)}En línea</span>` : ""}${inst ? `<button type="button" class="chip-b" data-inst="${inst.id}">${ic(I.inst, 16, 2.2)}${esc(inst.siglas)}</button>` : ""}${np ? `<button type="button" class="chip-b" data-prov="${x.id}|${p.orden}">${ic(I.lista, 16, 2.2)}Ver las ${np} opciones</button>` : ""}</div>` : ""}
      ${(p.enlaces || []).length ? p.enlaces.map(e => `<a class="btn sm" href="${esc(urlSegura(e.url))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">${esc(e.texto)} · ${esc(host(e.url))}${ic(I.ext, 18, 2.5)}</span></a>`).join("") : p.enlace ? `<a class="btn sm" href="${esc(urlSegura(p.enlace))}" target="_blank" rel="noopener noreferrer"><span class="ext-t">${(() => { const pv = (p.proveedores_ids || []).map(B.prov).filter(Boolean), es = pv.find(q => q.fuente && q.fuente.url === p.enlace); return es ? `Consulta oficial: ${esc((SERVICIO[es.servicio] || "lista oficial").toLowerCase())}` : "Ir a la página oficial"; })()} · ${esc(host(p.enlace))}${ic(I.ext, 18, 2.5)}</span></a>` : ""}</div></details></li>`;
  }).join("");
  const ver = (x.verificacion || []).map((q, i) => `<label class="chk"><input type="checkbox" data-chk="${x.id}|${i}" ${marcas(x)[i] ? "checked" : ""}><span>${esc(q)}</span></label>`).join("");
  const rel = (x.relacion_tratados || []).filter(r => REL_TRATADO[r]);
  const relB = (x.relacion_tratados || []).filter(r => !REL_TRATADO[r] && TEMAS[r]), lcs = lineasDe(x);
  const INTERNA = f => ["documento_lira", "mesa_expertos", "entrevista"].includes(f.tipo), hayInt = (x.fuentes || []).some(INTERNA);
  const fs = (x.fuentes || []).filter(f => EQUIPO || !INTERNA(f)).map(f => `<div class="cita-item"><b>${esc(f.titulo)}</b>${f.referencia || f.fecha ? `<span class="muted" style="font-size:13px">${[f.referencia, fechaCorta(f.fecha)].filter(Boolean).map(esc).join(" · ")}</span>` : ""}${f.url ? `<a href="${esc(urlSegura(f.url))}" target="_blank" rel="noopener noreferrer" class="lnk">Abrir · ${esc(host(f.url))}</a>` : ""}</div>`).join("");

  const parte1 = `${x.estado === "en_verificacion" ? `<div class="note">${ic(I.alerta, 18, 2.5)}<span>Estamos confirmando parte de esta información con las instituciones. Antes de hacer el trámite, revisa la página oficial.</span></div>` : ""}
      ${pasos ? `<article class="card"><h2>Paso a paso</h2><p class="muted" style="margin:0;font-size:14px">Toca un paso para ver qué hacer, cuánto cuesta y dónde.</p><ol class="pasos-tr">${pasos}</ol></article>` : ""}`;
  const parte2 = `${x.requisitos && x.requisitos.length ? `<article class="card"><h2>Lo que necesitas</h2><ul class="req">${x.requisitos.map(r => `<li>${ic(I.ok, 18, 2.2)}<span>${glosar(r)}</span></li>`).join("")}</ul></article>` : ""}
      ${ver ? `<article class="card"><h2>Revisa tu avance</h2><div class="muted" style="font-size:14px" id="av-${x.id}" aria-live="polite">${a.c} de ${a.n} listos · se guarda solo en este teléfono</div>
        <div class="muted" style="font-size:13px">${ALCANCE(x) === "global" ? "Este tema es igual para todos los productos: lo que marques aquí vale para todos." : `Este avance es solo para ${esc(meta().corto.toLowerCase())}.`}</div>${ver}</article>` : ""}`;
  const queHay = [lcs.length && "créditos", (certs.length || (x.certificaciones_ids || []).length) && "certificaciones", (rel.length || relB.length) && "lo que dicen los tratados", (fs || hayInt) && "de dónde sale esta información"].filter(Boolean);
  const intro3 = queHay.length ? `<p class="muted" style="margin:0;font-size:15px">Aquí encuentras ${queHay.length > 1 ? queHay.slice(0, -1).join(", ") + " y " + queHay[queHay.length - 1] : queHay[0]}.</p>` : "";
  const parte3 = `${intro3}${!certs.length && (x.certificaciones_ids || []).length ? `<article class="card"><h2>Lo que piden los compradores</h2><div class="gap"><b>${ic(I.duda, 18, 2.5)}Aún no tenemos certificaciones verificadas para ${esc(meta().corto.toLowerCase())}</b><span>Pregunta a tu comprador cuáles pide.</span></div></article>` : ""}
      ${certs.length ? `<article class="card"><h2>Lo que piden los compradores</h2>
        <p class="lect" style="margin:0;font-size:15px">Certificaciones que usan los exportadores. <b>No son obligatorias por ley:</b> las piden algunos compradores.</p>
        <button class="btn" type="button" data-certs="${x.id}">${ic(I.sello, 20, 2.2)}Ver ${certs.length} ${certs.length === 1 ? "certificación" : "certificaciones"} para ${esc(meta().corto.toLowerCase())}</button></article>` : ""}
      ${lcs.length ? `<article class="card"><h2>Líneas de crédito</h2>
        <p class="lect" style="margin:0;font-size:15px">Créditos de la banca pública para producir y exportar. <b>No recomendamos a ninguna:</b> compara y confirma las condiciones en la entidad.</p>
        <button class="btn" type="button" data-lcs="${x.id}">${ic(I.lista, 20, 2.2)}Ver ${lcs.length} ${lcs.length === 1 ? "línea de crédito" : "líneas de crédito"}</button></article>` : ""}
      ${relB.length ? `<article class="card"><h2>Beneficios en los tratados</h2><p style="margin:0;font-size:15px">Mira qué dice cada tratado y compara los 5 mercados.</p>
        ${relB.map(r => `<button class="btn" type="button" data-relb="${r}">${ic(I.mapa, 20, 2.2)}${esc(TEMAS[r])}</button>`).join("")}</article>` : ""}
      ${rel.length ? `<article class="card"><h2>¿Qué dice el tratado?</h2><p style="margin:0;font-size:15px">Esto es igual para cualquier mercado. Si quieres ver lo que dice un tratado, elige el mercado:</p>
        <div class="chips" role="group" aria-label="Mercado">${MERCADOS.filter(m2 => PP(TT(m2.id), st.prod)).map(m2 => `<button type="button" data-elmk="${m2.id}" data-rels="${rel.join(",")}" class="chip-flag">${bandera(m2, false, true)}${esc(m2.nombre)}</button>`).join("")}</div></article>` : ""}
      ${fs || hayInt ? `<article class="card"><h2>De dónde sale</h2><div>${fs}${hayInt && !EQUIPO ? `<div class="cita-item"><b>Orientación del equipo de Exportando Ecuador</b><span class="muted" style="font-size:13px">Preparada con las mesas de trabajo y entrevistas del proyecto. No es una fuente oficial.</span></div>` : ""}</div></article>` : ""}`;
  const partes = {pasos:parte1 + parte2, apoyos:parte3}, llenas = SUBS.filter(s => partes[s.id].trim());
  const sub = llenas.some(s => s.id === st.sub) ? st.sub : (llenas[0] || SUBS[0]).id;
  /* Orden de la ruta para "anterior / siguiente": el mismo de Mi ruta (prioridad y perfil del productor). */
  const orden = temasDe(null), i = orden.findIndex(t => t.id === x.id), ant = orden[i - 1], sig = orden[i + 1];
  const enRuta = i >= 0 && !st.desdeFaq;
  return `${st.desdeFaq ? barra("Preguntas frecuentes", "", "", `#/dudas/preguntas/${st.desdeFaq}`, migas("Volver a la pregunta")) : barra("Mi ruta", "", "", `#/ruta/${st.prod}`, enRuta ? migas(`Paso ${i + 1} de ${orden.length}`) : "")}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      ${ctxRuta()}
      ${enRuta || st.desdeFaq ? "" : `<div class="note" role="note">${ic(I.alerta, 18, 2.5)}<span>Este tema no está en tu ruta para ${esc(meta().corto.toLowerCase())}${perfilActivo() ? " y tu forma de trabajar" : ""}. Lo ves porque lo abriste directamente.</span></div>`}
      <div class="eyebrow">${ic(I[BRECHA_CAPA[x.brecha]], 16, 2.2)} ${esc(x.titulo)}</div>
      <h1 class="disp" style="font-size:34px;line-height:1.02">${esc(x.pregunta_productor)}</h1>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${pri(x.prioridad)}${enVerif(x)}</div>
      ${conf(x)}
      <div class="resp"><span class="k">En corto</span><span class="t" style="font-size:24px">${glosar(x.respuesta_corta)}</span>
        ${x.explicacion ? `<div class="acts"><button type="button" data-acc="t:${x.id}" aria-expanded="${ab}">${ab ? "Ver menos" : "Ver más detalle"}</button></div>` : ""}
        ${ab && x.explicacion ? `<p class="resp-det lect">${glosar(x.explicacion)}</p>` : ""}</div>
      ${EQUIPO && x.nota_equipo ? `<aside class="equipo"><b>Nota del equipo · el productor no la ve</b><span>${esc(x.nota_equipo)}</span></aside>` : ""}
      <nav class="subtabs" aria-label="Partes del tema">${llenas.map(s => `<button type="button" data-sub="${s.id}" ${s.id === sub ? 'aria-current="page"' : ""}>${esc(s.t)}${s.id === "pasos" && a.n ? ` <small>${a.c}/${a.n}</small>` : ""}</button>`).join("")}</nav>
      <div class="stack">${partes[sub]}</div>
      ${enRuta ? `<nav class="sig-nav" aria-label="Pasos de tu ruta">${sig ? `<button type="button" class="btn-sig" data-tema-paso="${sig.id}"><span>Siguiente paso</span>${ic(I.next, 22, 2.5)}</button>
        <span class="sig-exp">Te lleva al paso ${i + 2} de ${orden.length}: ${esc(sig.titulo)}</span>` : `<button type="button" class="btn-sig" data-ir="miavance"><span>Ver mi avance</span>${ic(I.next, 22, 2.5)}</button>
        <span class="sig-exp">Llegaste al último paso de tu ruta.</span>`}
        ${ant ? `<button type="button" class="sig-ant" data-tema-paso="${ant.id}">${ic(I.back, 16, 2.5)}Volver al paso anterior (${i} de ${orden.length})</button>` : ""}</nav>` : ""}
    </section>`;
}
