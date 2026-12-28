const LOGO = "img/logo-blanco.png";
const FIRMA = "img/firma-blanco.png";

/* La app solo lee datos ya procesados: un archivo con los 5 tratados (datos_app_5_tratados.json). */
const FUENTE_DATOS = "datos/tratados.json";
const FUENTE_BITACORA = "bitacora.json";
const FUENTE_BRECHAS = "datos/brechas.json"; /* capa Ecuador (contrato 1.5), se publica sin cambios */
const FUENTE_BANCO = "agente/banco-preguntas.json"; /* banco de preguntas del chat del agente (contrato agente 1.0), sin cambios */
const APP_VERSION = "v0.15.10";
const VERSION_PRUEBA = false; /* Cambiar a false cuando el equipo valide los datos. Las partidas son las de cada tratado (decisión de Paco, 23 nov 2026). */
const MERCADOS = [
  {id:"china", nombre:"China", cc:"CN"},
  {id:"canada", nombre:"Canadá", cc:"CA"},
  {id:"costa_rica", nombre:"Costa Rica", cc:"CR"},
  {id:"corea_del_sur", nombre:"Corea del Sur", cc:"KR"},
  {id:"emiratos_arabes_unidos", nombre:"Emiratos Árabes Unidos", cc:"AE"}
];
const PRODUCTOS = [
  {id:"quinua", corto:"Quinua", tu:"Tu quinua", bg:"#F6E3CF"},
  {id:"arandanos", corto:"Arándano", tu:"Tus arándanos", bg:"#E3E6F3"},
  {id:"pitahaya", corto:"Pitahaya", tu:"Tu pitahaya", bg:"#FBE0EA"},
  {id:"chocolate", corto:"Chocolate", tu:"Tu chocolate", bg:"#EDDCCD"},
  {id:"snacks_procesados", corto:"Snacks", tu:"Tus snacks", bg:"#FCEBC5"},
  {id:"cacao", corto:"Cacao", tu:"Tu cacao", bg:"#F8E0C8"}
];
/* Nombres sencillos por subpartida de 6 dígitos (tomados de las fichas del script). */
const NOMBRES = {
  arandanos:{"0810.40":"Arándano fresco","0811.90":"Arándano congelado","0813.40":"Arándano deshidratado","2008.99":"Conserva de arándano"},
  pitahaya:{"0810.90":"Pitahaya fresca","0811.90":"Pulpa de pitahaya congelada","0813.40":"Pitahaya deshidratada"},
  quinua:{"1008.50":"Quinua en grano","1102.90":"Harina de quinua","1104.19":"Hojuelas de quinua","1104.29":"Quinua perlada o trabajada","1904.10":"Pops de quinua"},
  cacao:{"1801.00":"Cacao en grano","1802.00":"Cáscara y residuos de cacao","1803.10":"Pasta de cacao sin desgrasar","1803.20":"Pasta de cacao desgrasada","1804.00":"Manteca de cacao","1805.00":"Cacao en polvo sin azúcar"},
  chocolate:{"1806.10":"Cacao en polvo con azúcar","1806.20":"Chocolate en bloques de más de 2 kg","1806.31":"Tabletas o barras rellenas","1806.32":"Tabletas o barras sin rellenar","1806.90":"Bombones y otros chocolates"},
  snacks_procesados:{"0813.40":"Fruta deshidratada","0813.50":"Mezclas de frutos secos","1904.10":"Extruidos e inflados de cereal","1904.20":"Granola y barras de cereal","1905.31":"Galletas dulces","1905.90":"Crackers y otros horneados","2005.20":"Chips de papa","2005.99":"Chips de yuca y otras hortalizas","2008.11":"Maní tostado y preparados de maní","2008.19":"Frutos secos y semillas preparados","2008.99":"Chips de plátano o fruta crocante"}
};

const SVG_PROD = {
  quinua:'<path d="M32 60 V26" stroke="#6E8B3D" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M32 48 C26 44 21 44 16 46" stroke="#6E8B3D" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="32" cy="10" r="5" fill="#C2492B"/><circle cx="25.5" cy="17" r="5" fill="#D9682F"/><circle cx="38.5" cy="17" r="5" fill="#C2492B"/><circle cx="32" cy="22" r="5" fill="#E09A32"/><circle cx="24" cy="26" r="5" fill="#E09A32"/><circle cx="40" cy="26" r="5" fill="#D9682F"/><circle cx="28" cy="33" r="4.5" fill="#C2492B"/><circle cx="36" cy="33" r="4.5" fill="#E09A32"/><circle cx="30" cy="9" r="1.2" fill="#fff" opacity=".5"/><circle cx="38" cy="25" r="1" fill="#fff" opacity=".5"/><circle cx="27" cy="32" r=".9" fill="#5A3420" opacity=".35"/>',
  arandanos:'<path d="M38 16 C44 6 54 7 57 9 C53 16 46 18 38 16z" fill="#5C9A3A"/><circle cx="33" cy="23" r="10" fill="#4A578F"/><circle cx="23" cy="40" r="13" fill="#3E4C8C"/><circle cx="43" cy="42" r="11" fill="#55639F"/><path d="M29 18 l4 3 4 -3" stroke="#26305E" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M18 35 l5 3 5 -3" stroke="#26305E" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M39 38 l4 3 4 -3" stroke="#26305E" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="17" cy="44" r="2.5" fill="#fff" opacity=".3"/><circle cx="28" cy="25" r="2" fill="#fff" opacity=".3"/><circle cx="47" cy="46" r="1.2" fill="#fff" opacity=".4"/>',
  pitahaya:'<path d="M32 18 L27 5 L37 5z" fill="#5C9A3A"/><ellipse cx="32" cy="38" rx="17" ry="21" fill="#D6336C"/><path d="M17 31 L8 24 L19 25z" fill="#5C9A3A"/><path d="M47 31 L56 24 L45 25z" fill="#5C9A3A"/><path d="M17 48 L8 49 L17 42z" fill="#5C9A3A"/><path d="M47 48 L56 49 L47 42z" fill="#5C9A3A"/><path d="M25 25 L20 16 L30 20z" fill="#7DB04F"/><path d="M39 25 L44 16 L34 20z" fill="#7DB04F"/><path d="M24 36 q8 -5 16 0" stroke="#A8204F" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M24 46 q8 -5 16 0" stroke="#A8204F" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="23" cy="30" r="1.3" fill="#fff" opacity=".45"/><circle cx="38" cy="52" r="1" fill="#fff" opacity=".45"/>',
  chocolate:'<rect x="14" y="8" width="36" height="48" rx="4" fill="#5A3420"/><rect x="18" y="12" width="13" height="10" rx="2" fill="#73452B"/><rect x="33" y="12" width="13" height="10" rx="2" fill="#73452B"/><rect x="18" y="25" width="13" height="10" rx="2" fill="#73452B"/><rect x="33" y="25" width="13" height="10" rx="2" fill="#73452B"/><circle cx="50" cy="9" r="7" fill="#EDDCCD"/><path d="M12 40 H52 V58 H12z" fill="#C97D2A"/><path d="M12 40 H52" stroke="#8F5B33" stroke-width="2"/><path d="M20 49 H44" stroke="#FFE2A8" stroke-width="2" stroke-linecap="round"/><circle cx="22" cy="16" r=".9" fill="#fff" opacity=".35"/>',
  snacks_procesados:'<ellipse cx="22" cy="28" rx="10" ry="7" fill="#F2B233" transform="rotate(-20 22 28)"/><ellipse cx="42" cy="27" rx="10" ry="7" fill="#E9A21F" transform="rotate(16 42 27)"/><ellipse cx="32" cy="21" rx="9" ry="6" fill="#F6C453"/><path d="M8 34 H56 C56 47 46 55 32 55 C18 55 8 47 8 34z" fill="#C2492B"/><path d="M13 42 H51" stroke="#F96C28" stroke-width="2.5"/><circle cx="20" cy="27" r="1" fill="#8F5B33" opacity=".6"/><circle cx="33" cy="20" r="1" fill="#8F5B33" opacity=".6"/><circle cx="44" cy="27" r="1" fill="#8F5B33" opacity=".6"/>',
  cacao:'<path d="M32 7 V2" stroke="#5C9A3A" stroke-width="3" stroke-linecap="round"/><path d="M32 6 C46 12 50 30 46 46 C43 56 37 60 32 60 C27 60 21 56 18 46 C14 30 18 12 32 6z" fill="#D9822B"/><path d="M32 8 V58" stroke="#B4621C" stroke-width="2" fill="none"/><path d="M25 11 C21 26 21 44 26 57" stroke="#B4621C" stroke-width="2" fill="none"/><path d="M39 11 C43 26 43 44 38 57" stroke="#B4621C" stroke-width="2" fill="none"/><circle cx="21" cy="30" r="1.2" fill="#fff" opacity=".4"/><circle cx="36" cy="22" r="1" fill="#fff" opacity=".4"/>'
};

const prodIco = (id, s) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true">${SVG_PROD[id] || ""}</svg>`;
const ic = (d, s = 22, w = 2.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  back:'<path d="M15 5l-7 7 7 7"/>', next:'<path d="M9 5l7 7-7 7"/>', close:'<path d="M6 6l12 12M18 6L6 18"/>',
  comercial:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  operatividad:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4"/><path d="M12 11v10"/>',
  formalidad:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><circle cx="12" cy="15" r="3"/>',
  mas:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>', warn:'<path d="M4 5v4h5v4h5v4h6"/>',
  bad:'<circle cx="12" cy="12" r="9"/><path d="M8 10h8M8 14h8"/>', pend:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alerta:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>', tri:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/>',
  duda:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.5"/>',
  libro:'<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4z"/>', mapa:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  abajo:'<path d="M6 9l6 6 6-6"/>', arriba:'<path d="M6 15l6-6 6 6"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  prep:'<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 4-3 5-4 6"/>',
  prueba:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>'
};
I.formalizacion = I.formalidad;
I.home = '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>';
const CAPAS = [
  {id:"comercial", nombre:"Cuánto paga", titulo:"Cuánto paga", sub:"Arancel que paga tu comprador en"},
  {id:"operatividad", nombre:"Qué cumplir", titulo:"Qué cumplir", sub:"Para que tu producto use el tratado"},
  {id:"formalidad", nombre:"Trámites", titulo:"Trámites", sub:"Documentos para usar el arancel del tratado"},
  {id:"mas", nombre:"Beneficios", titulo:"Más beneficios", sub:"Para profundizar · valen para todos los productos"}
];
const MODALIDAD_TU = {certificado_por_entidad:"un certificado de una entidad autorizada", autocertificacion:"tu propia declaración de origen", mixta:"un certificado de una entidad o tu propia declaración en la factura"};
const MODALIDAD = {certificado_por_entidad:"Certificado emitido por una entidad autorizada", autocertificacion:"Autocertificación: el exportador o el importador lo declara", mixta:"Mixta: certificado de una entidad o autocertificación"};


/* Banderas de los 5 mercados (flag-icons 7.2.3, licencia MIT, formato cuadrado que se recorta en círculo).
   Acompañan el nombre del país: nunca van solas, así que se ocultan a los lectores de pantalla. */
const BANDERAS = {"china": "<svg aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 512 512\"><defs><path id=\"cn-a\" fill=\"#ff0\" d=\"M1-.3-.7.8 0-1 .6.8-1-.3z\"/></defs><path fill=\"#ee1c25\" d=\"M0 0h512v512H0z\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"translate(128 128)scale(76.8)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(-121 142.6 -47)scale(25.5827)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(-98.1 198 -82)scale(25.6)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(-74 272.4 -114)scale(25.6137)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"matrix(16 -19.968 19.968 16 256 230.4)\"/></svg>", "canada": "<svg aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"#fff\" d=\"M81.1 0h362.3v512H81.1z\"/><path fill=\"#d52b1e\" d=\"M-100 0H81.1v512H-100zm543.4 0h181.1v512H443.4zM135.3 247.4l-14 4.8 65.4 57.5c5 14.8-1.7 19.1-6 26.9l71-9-1.8 71.5 14.8-.5-3.3-70.9 71.2 8.4c-4.4-9.3-8.3-14.2-4.3-29l65.4-54.5-11.4-4.1c-9.4-7.3 4-34.8 6-52.2 0 0-38.1 13.1-40.6 6.2l-9.9-18.5-34.6 38c-3.8 1-5.4-.6-6.3-3.8l16-79.7-25.4 14.3c-2.1.9-4.2 0-5.6-2.4l-24.5-49-25.2 50.9c-1.9 1.8-3.8 2-5.4.8l-24.2-13.6 14.5 79.2c-1.1 3-3.9 4-7.1 2.3l-33.3-37.8c-4.3 7-7.3 18.4-13 21-5.7 2.3-25-4.9-37.9-7.7 4.4 15.9 18.2 42.3 9.5 51z\"/></svg>", "costa_rica": "<svg aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><g fill-rule=\"evenodd\" stroke-width=\"1pt\"><path fill=\"#0000b4\" d=\"M0 0h512v512H0z\"/><path fill=\"#fff\" d=\"M0 80.5h512v343.7H0z\"/><path fill=\"#d90000\" d=\"M0 168.2h512v168.2H0z\"/></g></svg>", "corea_del_sur": "<svg aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 512 512\"><path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M0 0h512v512H0Z\"/><g fill-rule=\"evenodd\" transform=\"rotate(-56.3 367.2 -111.2)scale(9.375)\"><g id=\"kr-b\"><path id=\"kr-a\" fill=\"#000001\" d=\"M-6-26H6v2H-6Zm0 3H6v2H-6Zm0 3H6v2H-6Z\"/><use xlink:href=\"#kr-a\" width=\"100%\" height=\"100%\" y=\"44\"/></g><path stroke=\"#fff\" d=\"M0 17v10\"/><path fill=\"#cd2e3a\" d=\"M0-12a12 12 0 0 1 0 24Z\"/><path fill=\"#0047a0\" d=\"M0-12a12 12 0 0 0 0 24A6 6 0 0 0 0 0Z\"/><circle cy=\"-6\" r=\"6\" fill=\"#cd2e3a\"/></g><g fill-rule=\"evenodd\" transform=\"rotate(-123.7 196.5 59.5)scale(9.375)\"><use xlink:href=\"#kr-b\" width=\"100%\" height=\"100%\"/><path stroke=\"#fff\" d=\"M0-23.5v3M0 17v3.5m0 3v3\"/></g></svg>", "emiratos_arabes_unidos": "<svg aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"#00732f\" d=\"M0 0h512v170.7H0z\"/><path fill=\"#fff\" d=\"M0 170.7h512v170.6H0z\"/><path fill=\"#000001\" d=\"M0 341.3h512V512H0z\"/><path fill=\"red\" d=\"M0 0h180v512H0z\"/></svg>"};
let BANDERA_N = 0;
const bandera = (mk, apagada, chica) => { const n = ++BANDERA_N, svg = (BANDERAS[mk.id] || "").replace(/(cn-a|kr-a|kr-b)/g, m => m + "-" + n);
  return svg ? `<span class="flag${apagada ? " off" : ""}${chica ? " sm" : ""}">${svg}</span>` : `<span class="cc${apagada ? "" : " on"}">${mk.cc}</span>`; };
