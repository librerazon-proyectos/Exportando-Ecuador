/* ---------- Contacto y Capacítate (v0.15.9) ----------
   Datos de Libre Razón confirmados por Paco (23 dic 2026). Nada se guarda ni se envía desde la app:
   los botones abren WhatsApp, el correo o el teléfono del celular con el mensaje ya escrito. */
const LIRA = {correo:"librerazon@librerazon.org", cel:"0998352936", wa:"593998352936"};
I.chat = '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>';
I.gorra = '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>';
I.correo = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>';
I.tel = '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>';
const waUrl = t => `https://wa.me/${LIRA.wa}?text=${encodeURIComponent(t)}`;
const mailUrl = (asunto, t) => `mailto:${LIRA.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(t)}`;
function msgTaller(){
  const v = id => (document.getElementById(id) || {}).value || "";
  return `Hola, Libre Razón. Quiero solicitar el taller de Exportando Ecuador.\nOrganización: ${v("ct-org")}\nProvincia: ${v("ct-prov")}\nNúmero aproximado de participantes: ${v("ct-num")}\nProducto: ${meta() ? meta().corto : ""}`;
}
function pContacto(){
  const ext = (href, cls, icon, txt, k) => `<a class="btn${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" data-ct="${k}">${ic(icon, 20, 2.2)}<span>${txt}</span></a>`;
  return `${barra("Capacítate", "", "", "#/inicio", "")}${prueba()}${offline()}
    <section class="pad stack" style="margin-top:14px">
      <h1 class="disp" style="font-size:34px;line-height:1.02">Capacítate con Libre Razón</h1>
      <div class="ct-grid">
      <article class="card ct" id="capacitate"><div class="ct-cab"><span class="ct-ico">${ic(I.gorra, 26, 2.2)}</span><div><h2>Pide el taller</h2><p class="muted" style="margin:0">Taller de Exportando Ecuador para tu organización</p></div></div>
        <p class="lect lect-full" style="margin:0">Pide que Libre Razón lleve el taller a tu organización. Déjanos estos datos y te contactamos.</p>
        <div class="ct-form"><label>Tu organización o asociación<input id="ct-org" type="text" autocomplete="organization" placeholder="Ej.: Asociación de productores"></label>
          <div class="ct-2"><label>Provincia<input id="ct-prov" type="text" placeholder="Ej.: Imbabura"></label><label>Participantes<input id="ct-num" type="number" min="1" inputmode="numeric" placeholder="Ej.: 30"></label></div></div>
        <button type="button" class="btn-sig" data-taller="wa">${ic(I.chat, 22, 2.4)}<span>Pedir el taller por WhatsApp</span></button>
        <button type="button" class="btn" data-taller="correo">${ic(I.correo, 20, 2.2)}<span>Pedirlo por correo</span></button>
        <span class="muted" style="font-size:13px">Se abre WhatsApp o tu correo con el mensaje listo. La app no guarda tus datos.</span></article>
      <article class="card ct"><div class="ct-cab"><span class="ct-ico">${ic(I.chat, 26, 2.2)}</span><div><h2>Escríbenos</h2><p class="muted" style="margin:0">¿Tienes una duda sobre la herramienta o sobre exportar?</p></div></div>
        ${ext(waUrl("Hola, Libre Razón. Tengo una consulta sobre Exportando Ecuador: "), " primary", I.chat, `WhatsApp · ${LIRA.cel}`, "whatsapp")}
        ${ext(mailUrl("Consulta · Exportando Ecuador", "Hola, Libre Razón. Tengo una consulta: "), "", I.correo, LIRA.correo, "correo")}
        <a class="btn" href="tel:+${LIRA.wa}" data-ct="llamar">${ic(I.tel, 20, 2.2)}<span>Llamar · ${LIRA.cel}</span></a>
        <span class="muted" style="font-size:13px">Fundación Libre Razón · Quito, Ecuador</span></article>
      </div>
    </section>`;
}
/* Tarjeta corta en Inicio que lleva a Capacítate */
const tarjetaCapacitate = () => `<section class="pad" style="margin-top:20px"><button class="opc" type="button" data-ir="contacto">${ic(I.gorra, 28, 2.2)}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><b>Capacítate con Libre Razón</b><span class="muted">Pide el taller para tu organización o escríbenos</span></span>${ic(I.next, 22, 2.5)}</button></section>`;
document.addEventListener("click", ev => {
  const a = ev.target.closest(".ct a[data-ct]"); if (a) contar("evento/contacto-" + a.dataset.ct, "Contacto", true);
  const b = ev.target.closest("[data-taller]"); if (!b) return;
  const t = msgTaller();
  contar("evento/pide-taller-" + b.dataset.taller, "Pide el taller", true); /* solo el conteo: sin datos de la persona */
  window.open(b.dataset.taller === "wa" ? waUrl(t) : mailUrl("Solicitud de taller · Exportando Ecuador", t), "_blank", "noopener");
});
