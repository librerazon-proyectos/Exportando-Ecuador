/* ---------- Portada (variante A, animación 3 "Cinco rutas") ----------
   Decisiones de Paco, 21 dic 2026: sale solo la primera vez; Inicio queda igual; misma animación en celular y web.
   - Se marca como vista al tocar "Abrir herramienta". Un enlace directo (#/mercados/…) entra sin pasar por ella.
   - Para volver a verla en una revisión: abrir la app con ?portada al final del enlace.
   - Carga después de instalar.js (usa leerLS y ponerLS) y antes de app.js. No espera los datos: aparece enseguida.
   - Las rutas se dibujan según el tamaño real de la pantalla: salen del mapa del logo y se cortan en el borde. */
const PORTADA_VISTA = "exportando-portada-vista";
const portadaAbierta = () => !!document.getElementById("portada");
/* Altura en la que cada ruta sale por el borde (parte del espacio sobre el título), curvas de control, lugar del punto y radio. */
const RUTAS_PORTADA = [
  {arriba:.46, punto:.62, r:6},
  {y:.06, a:.35, b:.8, punto:.80, r:7},
  {y:.28, a:-.6, b:.3, punto:.68, r:6},
  {y:.55, a:.1, b:.55, punto:.82, r:7},
  {y:.85, a:.15, b:.7, punto:.70, r:6}
];

function dibujarRutas(animar){
  const p = document.getElementById("portada"), svg = p && p.querySelector(".pt-rutas"); if (!svg) return;
  const caja = p.querySelector(".pt-in").getBoundingClientRect(), logo = p.querySelector(".pt-logo").getBoundingClientRect(), tit = p.querySelector("h1").getBoundingClientRect();
  const W = caja.width, H = Math.max(60, tit.top - caja.top - 10), ox = logo.right - caja.left - 2, oy = logo.top - caja.top + logo.height * .58, an = W - ox;
  const curva = r => r.arriba ? [[ox, oy], [ox + an * .18, oy * .75], [ox + an * .34, oy * .35], [ox + an * r.arriba, -14]]
    : (y => [[ox, oy], [ox + an * .3, oy + (y - oy) * r.a], [ox + an * .62, oy + (y - oy) * r.b], [W + 8, y]])(H * r.y);
  const f = n => n.toFixed(1);
  svg.setAttribute("viewBox", `0 0 ${f(W)} ${f(H)}`); svg.setAttribute("width", f(W)); svg.setAttribute("height", f(H));
  svg.innerHTML = RUTAS_PORTADA.map((r, i) => { const c = curva(r), x1 = c[3][0], y1 = c[3][1];
    return `<defs><linearGradient id="pt-g${i}" gradientUnits="userSpaceOnUse" x1="${f(ox)}" y1="${f(oy)}" x2="${f(x1)}" y2="${f(y1)}"><stop offset="0" stop-color="#8698A6" stop-opacity=".35"/><stop offset=".55" stop-color="#8698A6"/><stop offset="1" stop-color="#FE8918"/></linearGradient></defs>
      <path d="M${c[0].map(f)} C${c.slice(1).map(q => q.map(f).join(" ")).join(" ")}" stroke="url(#pt-g${i})" stroke-width="2" fill="none"/>
      <g><circle r="${r.r + 5}" fill="#FE8918" opacity=".22"/><circle r="${r.r}" fill="#FE8918"/></g>`; }).join("");
  const lineas = svg.querySelectorAll("path"), puntos = svg.querySelectorAll("g");
  RUTAS_PORTADA.forEach((r, i) => {
    const l = lineas[i], g = puntos[i], L = l.getTotalLength(), en = s => { const q = l.getPointAtLength(L * r.punto * s); return `translate(${f(q.x)}px,${f(q.y)}px)`; };
    g.style.transform = en(1);
    if (!animar || !l.animate) return;
    l.animate([{strokeDasharray:`${L} ${L}`, strokeDashoffset:L}, {strokeDasharray:`${L} ${L}`, strokeDashoffset:0}], {duration:850, delay:200 + i * 110, easing:"ease-out", fill:"backwards"});
    g.animate(Array.from({length:21}, (_, k) => ({transform:en(1 - Math.pow(1 - k / 20, 2.4)), opacity:k ? 1 : 0})), {duration:1000, delay:320 + i * 110, fill:"backwards"});
  });
}

function abrirPortada(){
  if (portadaAbierta()) return;
  const d = document.createElement("div");
  d.id = "portada"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "portada-t");
  d.innerHTML = `<div class="pt-in"><svg class="pt-rutas" aria-hidden="true" focusable="false"></svg>
    <img class="pt-logo" src="${LOGO}" alt="Exportando Ecuador" width="440" height="126">
    <div class="pt-centro"><span class="pt-ver">${VERSION_PRUEBA ? "Versión de prueba · " : ""}${APP_VERSION}</span>
      <h1 id="portada-t">Exportando Ecuador <span>al Mundo</span></h1>
      <p>La hoja de ruta de todo productor</p>
      <button type="button" id="portada-abrir">Abrir herramienta${ic(I.next, 22, 2.6)}</button></div>
    <div class="pt-pie"><div class="pt-prods" role="img" aria-label="Productos: ${PRODUCTOS.map(x => x.corto.toLowerCase()).join(", ")}">${PRODUCTOS.map(x => `<span style="background:${x.bg}">${prodIco(x.id, 52)}</span>`).join("")}</div>
      <img class="pt-firma" src="${FIRMA}" alt="Libre Razón · CFLI/FCIL Fondo Canadá para Iniciativas Locales · Canadá" width="560" height="122"></div></div>`;
  const otros = [...document.body.children].filter(x => x.id !== "pwa-aviso" && !/^(SCRIPT|STYLE)$/.test(x.tagName));
  otros.forEach(x => { x.inert = true; });
  document.documentElement.classList.add("con-portada");
  document.body.appendChild(d);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, redibujar = () => dibujarRutas(false);
  /* Espera las tipografías (máximo 0,4 s) para medir bien dónde queda el título. */
  const fuentes = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 70px "Barlow Condensed"'), document.fonts.ready]) : Promise.resolve();
  Promise.race([fuentes.catch(() => {}), new Promise(r => setTimeout(r, 400))]).then(() => { dibujarRutas(!quieto); });
  window.addEventListener("resize", redibujar);
  document.getElementById("portada-abrir").addEventListener("click", () => {
    ponerLS(PORTADA_VISTA, "1");
    window.removeEventListener("resize", redibujar);
    otros.forEach(x => { x.inert = false; });
    document.documentElement.classList.remove("con-portada");
    const fin = () => { d.remove(); const h = document.getElementById("contenido"); if (h) h.focus({preventScroll:true}); };
    if (quieto || !d.animate) return fin();
    d.style.pointerEvents = "none";
    d.animate([{opacity:1}, {opacity:0}], {duration:220, easing:"ease-out", fill:"forwards"}); setTimeout(fin, 220);
  }, {once:true});
}

/* Primera vez, y solo si se entra por Inicio (o si se pide con ?portada). */
if (/[?&]portada\b/.test(location.search) || (leerLS(PORTADA_VISTA) !== "1" && !/^#\/(?!inicio)/.test(location.hash))) abrirPortada();
