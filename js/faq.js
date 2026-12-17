/* ---------- Preguntas frecuentes sin señal (R14; contrato agente ↔ app 1.0, capa 2: banco de preguntas) ----------
   - El público ve solo las preguntas "aprobada" (las revisa Paco). En #equipo se ven todas, con su estado.
   - La respuesta nunca trae datos escritos por el agente: el texto puente es corto y los datos se leen de brechas.json
     y tratados.json en el momento (sección 1 del contrato).
   - Si una referencia no existe en los datos cargados, esa pregunta se apaga (sección 8). */
let BANCO = null, FAQ_DEST = [], FAQ_FILTRO = "";
const FAQ_SIT = {muestras_feria:"muestras", certificado:"certificado", aduana:"aduana", preguntar_antes:"antes", problema:"problema", menos_arancel:"arancel", apoyo:"apoyo"};
const FAQ_PEST = {cuanto_paga:"comercial", que_cumplir:"operatividad", tramites:"formalidad", beneficios:"mas"};
const FAQ_CAMPOS_TEMA = ["titulo", "pregunta_productor", "respuesta_corta", "explicacion", "pasos", "requisitos"];
const FAQ_DESTINOS = ["tema", "pestana", "beneficio", "comparar_beneficio", "comparar_mercados", "situacion", "lineas_credito", "proveedores", "certificaciones", "institucion", "glosario", "mi_ruta"];
const normal = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[¿?¡!.,;:()"]/g, " ").replace(/\s+/g, " ").trim();

function cargarBanco(j){ if (j && j.meta && j.meta.version_contrato_agente === "1.0" && Array.isArray(j.preguntas)) BANCO = j; }
/* Por qué se apaga una pregunta (vacío = se puede usar). */
function faqProblema(q){
  if (!BRECHAS || !DATOS) return "datos sin cargar";
  const r = q.respuesta || {};
  if (/\d|https?:/.test(r.texto_puente || "") && r.tipo !== "no_sabemos") return "texto puente con dígitos o enlace";
  if (String(r.texto_puente || "").split(/\s+/).length > 40) return "texto puente de más de 40 palabras";
  for (const c of r.campos || []) {
    if (c.campo === "nota_equipo") return "campo prohibido";
    if (c.fuente === "brechas") {
      if (c.coleccion === "temas" && !(B.tema(c.id) && FAQ_CAMPOS_TEMA.includes(c.campo))) return "campo de tema inexistente: " + c.id;
      if (c.coleccion === "instituciones" && !B.inst(c.id)) return "institución inexistente: " + c.id;
      if (c.coleccion === "glosario" && !BRECHAS.glosario.some(g => g.termino === c.id)) return "término inexistente: " + c.id;
    } else if (c.fuente === "tratados" && !["productos", "uso_del_tratado", "beneficios_practicos", "tratado"].includes(c.seccion)) return "sección de tratado desconocida";
  }
  for (const d of r.destinos || []) {
    if (!FAQ_DESTINOS.includes(d.tipo)) return "destino desconocido: " + d.tipo;
    if (d.tema_id && !B.tema(d.tema_id)) return "tema inexistente: " + d.tema_id;
    if (d.tipo === "situacion" && !FAQ_SIT[d.id]) return "situación inexistente: " + d.id;
  }
  return "";
}
function faqAplica(q){
  const a = q.aplica_a || {}, ps = a.productos || ["todos"], fs = a.perfiles || ["todos"];
  return (!st.prod || ps.includes("todos") || ps.includes(st.prod)) && (!perfilActivo() || fs.includes("todos") || fs.includes(perfilDatos()));
}
const faqVisibles = () => BANCO ? BANCO.preguntas.filter(q => q.estado !== "retirada" && (EQUIPO || q.estado === "aprobada") && !faqProblema(q) && faqAplica(q)) : [];

function faqEntrada(){
  const n = faqVisibles().length;
  if (n) return `<button class="opc" type="button" data-ir="faq" style="border-color:var(--ink)">${ic(I.libro, 28, 2.2)}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Preguntas frecuentes</b><span class="muted">${n} respuestas cortas · funcionan sin señal</span></span>${ic(I.next, 22, 2.5)}</button>`;
  return EQUIPO && BANCO ? `<div class="equipo"><b>Preguntas frecuentes · solo equipo</b><span>El banco no tiene preguntas aprobadas: el público no ve esta sección.</span></div>` : "";
}

function faqLista(qs){
  if (!qs.length) return `<div class="gap"><b>${ic(I.duda, 18, 2.5)}No encontramos esa pregunta</b><span>Prueba con otras palabras o revisa Mi ruta.</span></div>`;
  const g = (t, xs) => xs.length ? `<h2 class="sec-t">${t}</h2><div class="rejilla">${xs.map(q => `<button class="opc" type="button" data-faq="${esc(q.id)}"><span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>${esc(q.pregunta)}</b>${EQUIPO ? `<span class="muted" style="font-size:12px">${esc(q.id)} · ${q.estado === "aprobada" ? "aprobada" : "por revisar"}</span>` : ""}</span>${ic(I.next, 22, 2.5)}</button>`).join("")}</div>` : "";
  return g("Trámites en Ecuador", qs.filter(q => /^brechas/.test(q.origen_ref))) + g("Lo que dicen los tratados", qs.filter(q => !/^brechas/.test(q.origen_ref)));
}
function faqFiltrar(qs){
  const f = normal(FAQ_FILTRO).split(" ").filter(w => w.length > 2);
  return f.length ? qs.filter(q => { const txt = normal([q.pregunta, ...(q.variantes || [])].join(" ")); return f.every(w => txt.includes(w)); }) : qs;
}

function pFaq(){
  if (st.faq) return pFaqRespuesta();
  const qs = faqVisibles();
  const malas = EQUIPO && BANCO ? BANCO.preguntas.map(q => [q, faqProblema(q)]).filter(x => x[1]) : [];
  const ver = BANCO && BRECHAS && BANCO.meta.datos && BANCO.meta.datos.brechas && BANCO.meta.datos.brechas.version_datos !== BRECHAS.meta.version_datos ? `Agente v${BANCO.meta.version_agente} · revisar con datos ${BRECHAS.meta.version_datos}` : "";
  return `${barra("Dudas", "", "", "#/dudas", "")}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      <h1 class="disp" style="font-size:34px;line-height:1.02">Preguntas frecuentes</h1>
      <p class="muted" style="margin:0">Respuestas cortas con los datos de la app. Funcionan sin señal.</p>
      ${EQUIPO ? `<div class="equipo"><b>Modo equipo</b><span>Ves también las preguntas por revisar. El público solo ve las aprobadas.${ver ? " " + esc(ver) + "." : ""}${malas.length ? ` ${malas.length} apagadas: ${malas.slice(0, 6).map(x => esc(x[0].id + " (" + x[1] + ")")).join("; ")}${malas.length > 6 ? "…" : ""}` : ""}</span></div>` : ""}
      <label class="buscar"><span>Busca tu pregunta</span><input type="search" id="faq-buscar" value="${esc(FAQ_FILTRO)}" placeholder="Ej.: RUC, crédito, muestras" autocomplete="off"></label>
      <div id="faq-lista" aria-live="polite">${faqLista(faqFiltrar(qs))}</div>
    </section>`;
}
document.addEventListener("input", ev => {
  if (ev.target.id !== "faq-buscar") return;
  FAQ_FILTRO = ev.target.value; const l = document.getElementById("faq-lista"); if (l) l.innerHTML = faqLista(faqFiltrar(faqVisibles()));
});

/* Muestra el valor de un campo tal cual está en los datos. */
function faqCampo(c){
  if (c.fuente === "brechas") {
    if (c.coleccion === "temas") { const x = B.tema(c.id), v = x[c.campo];
      if (c.campo === "requisitos") return `<ul class="req">${v.map(r => `<li>${ic(I.ok, 18, 2.2)}<span>${esc(r)}</span></li>`).join("")}</ul>`;
      if (c.campo === "pasos") return `<ol class="steps">${v.slice().sort((a, b) => a.orden - b.orden).filter(p => !c.orden || p.orden === c.orden).map(p => `<li><span class="n">${p.orden}</span><div><b>${esc(p.paso)}</b></div></li>`).join("")}</ol>`;
      return `<p class="lect" style="margin:0">${esc(v)}</p>`; }
    if (c.coleccion === "instituciones") { const n = B.inst(c.id); return `<p class="lect" style="margin:0">${esc(n[c.campo] || "")}</p>`; }
    if (c.coleccion === "glosario") { const g = BRECHAS.glosario.find(x => x.termino === c.id); return g ? `<p class="lect" style="margin:0"><b>${esc(g.termino)}:</b> ${esc(g.definicion)}</p>` : ""; }
    return "";
  }
  const t = TT(st.faqMk); if (!t) return "";
  if (c.seccion === "tratado") return `<p class="lect" style="margin:0">${esc(t.tratado[c.campo] || "")}</p>`;
  if (c.seccion === "productos") { const p = PP(t, st.prod); if (!p) return vacio("Este tratado no trae datos para tu producto.");
    if (c.campo === "lineas_arancelarias") { const gs = presentaciones(p).filter(g => !st.faqPres || g.s6 === st.faqPres); return gs.length ? gs.map(g => tarjetaArancel(g, t)).join("") : vacio("Este tratado no trae una línea para esta presentación."); }
    if (c.campo === "regla_origen_especifica") return bloque(p.regla_origen_especifica);
    return ""; }
  if (c.seccion === "uso_del_tratado") { const u = t.uso_del_tratado, v = u[c.campo];
    if (c.campo === "certificacion_origen") return `<article class="card"><div class="fact"><small>Cómo se prueba el origen</small><b>${esc(MODALIDAD[v.modalidad] || v.modalidad)}</b></div></article>${bloque(v.explicacion)}${bloque(v.quien_emite, "Quién lo emite", "h2")}`;
    if (c.campo === "pasos_para_exportar") return `<article class="card"><ol class="steps">${v.slice().sort((a, b) => a.orden - b.orden).map(x => `<li><span class="n">${x.orden}</span><div><b>${esc(x.paso)}</b><div class="muted" style="font-size:15px">${esc(x.descripcion_sencilla)}</div></div></li>`).join("")}</ol></article>`;
    return bloque(v); }
  if (c.seccion === "beneficios_practicos") { const bs = t.beneficios_practicos.filter(b => b.tema === c.id); return bs.length ? bs.map(b => b.estado === "no_encontrado" ? vacio(b.texto_sencillo) : `<article class="card"><h2>${esc(b.titulo)}</h2><p class="lect" style="margin:0">${esc(b.texto_sencillo)}</p>${fuente({titulo:b.titulo, fuente:b.fuente})}</article>`).join("") : vacio("Este tratado no trae este beneficio en los datos."); }
  return "";
}
function faqBoton(d, i){
  const m = MERCADOS.find(x => x.id === st.faqMk), tema = d.tema_id && B.tema(d.tema_id);
  const txt = {tema:() => `Ver la ficha: ${tema.titulo}`, pestana:() => `Ver en el tratado con ${m ? m.nombre : "ese país"}`, beneficio:() => `Ver el beneficio en el tratado con ${m ? m.nombre : "ese país"}`,
    comparar_beneficio:() => "Comparar en los 5 mercados", comparar_mercados:() => "Comparar los 5 mercados", situacion:() => (SITUACIONES.find(s => s.id === FAQ_SIT[d.id]) || {}).t || "Ver el caso",
    lineas_credito:() => `Ver ${lineasDe(tema).length} líneas de crédito`, proveedores:() => { const p = tema.pasos.find(x => x.orden === d.paso_orden); return `Ver las ${p ? (p.proveedores_ids || []).length : ""} opciones`; },
    certificaciones:() => `Ver certificaciones para ${meta() ? meta().corto.toLowerCase() : "tu producto"}`, institucion:() => "Ver la institución", glosario:() => `Qué significa ${d.termino}`, mi_ruta:() => "Ir a Mi ruta"}[d.tipo];
  return `<button class="btn${i === 0 ? " primary" : ""}" type="button" data-faq-ir="${i}">${esc(txt ? txt() : "Ver")}${ic(I.next, 20, 2.5)}</button>`;
}
function pFaqRespuesta(){
  const q = BANCO && BANCO.preguntas.find(x => x.id === st.faq);
  const cab = `${barra("Dudas", "", "", "#/dudas/preguntas", migas("Preguntas frecuentes"))}${prueba()}${offline()}<section class="pad stack" style="margin-top:14px">`;
  if (!q || (!EQUIPO && q.estado !== "aprobada") || faqProblema(q)) return cab + `<h1 class="disp" style="font-size:30px">Esta pregunta no está disponible</h1><button class="btn" type="button" data-ir="faq">Ver las preguntas frecuentes</button></section>`;
  const r = q.respuesta, req = q.requiere || [];
  const head = `<h1 class="disp" style="font-size:30px;line-height:1.05">${esc(q.pregunta)}</h1>${EQUIPO ? `<div class="equipo"><b>Banco · ${esc(q.id)}</b><span>${q.estado === "aprobada" ? `Aprobada por ${esc(q.revisado_por || "")}` : "Por revisar: el público no la ve"} · origen ${esc(q.origen)}</span></div>` : ""}`;
  /* Falta un dato para responder: se pide con botones (pide_dato). */
  if (req.includes("producto") && !st.prod) return cab + head + `<p>Primero elige tu producto.</p><button class="btn primary" type="button" data-ir="inicio">Elegir producto</button></section>`;
  if (req.includes("mercado") && !st.faqMk) return cab + head + `<p class="lect" style="margin:0">¿Sobre qué mercado quieres saber?</p><div class="chips" role="group" aria-label="Mercado">${MERCADOS.filter(m => TT(m.id) && (!req.includes("producto") || PP(TT(m.id), st.prod))).map(m => `<button type="button" data-faq-mk="${m.id}" class="chip-flag">${bandera(m, false, true)}${esc(m.nombre)}</button>`).join("")}</div></section>`;
  if (req.includes("presentacion") && !st.faqPres) { const ps = presentacionesProducto(st.prod).filter(c => { const p = PP(TT(st.faqMk), st.prod); return p && presentaciones(p).some(g => g.s6 === c); });
    return cab + head + `<p class="lect" style="margin:0">¿Cómo vendes tu ${esc(meta().corto.toLowerCase())}?</p><div class="rejilla">${ps.map(c => `<button class="opc" type="button" data-faq-pres="${c}"><b>${esc(nombre6(st.prod, c))}</b>${ic(I.next, 22, 2.5)}</button>`).join("")}</div></section>`; }
  FAQ_DEST = (r.destinos || []).slice(0, 3);
  const m = MERCADOS.find(x => x.id === st.faqMk), t = st.faqMk && TT(st.faqMk);
  const temasCita = (r.citas || []).filter(c => c.fuente === "brechas" && c.coleccion === "temas").map(c => B.tema(c.id)).filter(Boolean);
  const verif = temasCita.some(x => x.estado === "en_verificacion");
  const av = r.avisos || [];
  return cab + head + `
      ${m ? contexto([["Mercado", m.nombre]].concat(req.includes("presentacion") && st.faqPres ? [["Presentación", nombre6(st.prod, st.faqPres)]] : []), 'data-faq-q="cambiar"') : ""}
      ${t && !vigente(t) ? `<div class="aun-no compacto" role="note" style="margin:0"><span class="t">Todavía no puedes usar este tratado</span><span>${esc(t.tratado.aviso_estado)}</span></div>` : ""}
      <div class="resp"><span class="k">En corto</span><span class="t" style="font-size:22px">${esc(r.texto_puente)}</span></div>
      ${r.tipo === "no_sabemos" ? `<div class="gap"><b>${ic(I.duda, 18, 2.5)}Eso aún no lo sabemos</b><span>No está en los datos de la app. Te dejamos lo más cercano.</span></div>` : ""}
      ${(r.campos || []).map(c => { const h = faqCampo(c); return c.fuente === "brechas" && !/^<(article|ol|ul)/.test(h) ? `<article class="card">${h}</article>` : h; }).join("")}
      ${verif ? `<div class="note">${ic(I.alerta, 18, 2.5)}<span>Dato en verificación.</span></div>` : ""}
      ${av.includes("no_recomendamos") ? `<div class="soft" role="note"><b>No recomendamos a ninguna entidad.</b> Compara y confirma en la fuente oficial.</div>` : ""}
      ${av.includes("no_obligatoria") ? `<div class="soft" role="note"><b>No son obligatorias:</b> las piden algunos compradores.</div>` : ""}
      ${FAQ_DEST.map(faqBoton).join("")}
      ${temasCita.length ? `<article class="card"><h2>De dónde sale</h2>${temasCita.map(x => `<div class="cita-item"><b>Ficha: ${esc(x.titulo)}</b><span class="muted" style="font-size:13px">Las fuentes están en la ficha, en la parte "Fuentes y ayudas".</span></div>`).join("")}</article>` : ""}
    </section>`;
}
/* Clics propios de las preguntas frecuentes. Devuelve true si lo atendió. */
function faqClick(t){
  if (t.dataset.faq) { ir({pantalla:"faq", faq:t.dataset.faq, faqMk:null, faqPres:null}); return true; }
  if (t.dataset.faqMk) { st.faqMk = t.dataset.faqMk; render(); return true; }
  if (t.dataset.faqPres) { st.faqPres = t.dataset.faqPres; render(); return true; }
  if (t.dataset.faqQ) { st.faqMk = null; st.faqPres = null; render(); return true; }
  if (t.dataset.faqIr === undefined) return false;
  const d = FAQ_DEST[+t.dataset.faqIr]; if (!d) return true;
  const mk = st.faqMk, pres = st.faqPres;
  ({tema:() => ir({pantalla:"tema", temaB:d.tema_id, sub:"pasos", desdeFaq:st.faq}),
    pestana:() => { ir({pantalla:"capa", mk, capa:FAQ_PEST[d.pestana] || "comercial", pres6:pres || "todas"}); if (d.ancla) resaltar("tr-" + d.ancla); },
    beneficio:() => ir({pantalla:"capa", mk, capa:"mas", pres6:pres || "todas"}),
    comparar_beneficio:() => ir({pantalla:"comparar", tema:d.tema, sit:null}),
    comparar_mercados:() => ir({pantalla:"comparativo"}),
    situacion:() => { const s = SITUACIONES.find(x => x.id === FAQ_SIT[d.id]); ir({pantalla:"comparar", sit:s.id, tema:s.temas[0]}); },
    lineas_credito:() => hojaLcs(d.tema_id), proveedores:() => hojaProv(`${d.tema_id}|${d.paso_orden}`), certificaciones:() => hojaCerts(d.tema_id),
    institucion:() => hojaInst(d.id), glosario:() => hojaGlos(d.termino), mi_ruta:() => ir({pantalla:"ruta"})}[d.tipo] || (() => {}))();
  return true;
}
