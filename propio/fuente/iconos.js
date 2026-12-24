// Iconos propios de BookOS. Rejilla 24, mismas reglas que el panel superior y el sidebar de Ajustes:
//   · objetos en relleno, esquinas redondeadas (radio 1,2–3,5)
//   · marcas lineales a trazo 2,4 (2,6 en check y chevrons) con puntas y uniones redondas
//   · capa secundaria al 50 % (h), recortes con máscara (m + k*), nunca contornos finos
// Todo pinta con currentColor; la máscara usa negro y es interna.
let _n = 0;
const K = 'currentColor';
const W = 2.4, F = 1.8, H = 1.4;
const s = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f = d => `<path d="${d}" fill="${K}"/>`;
const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`;
const cs = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="${W}"/>`;
const r = (x, y, w, h, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${K}"/>`;
const rs = (x, y, w, h, rx, sw = 2.4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${K}" stroke-width="${sw}"/>`;
const fino = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
const sf = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${F}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fr = d => `<path d="${d}" fill="${K}" stroke="${K}" stroke-width="1.600" stroke-linejoin="round"/>`;
const h = (...a) => `<g class="sec" opacity=".5">${a.join('')}</g>`;
const dim = x => `<g opacity=".3">${x}</g>`;
const ks = (d, w = 2.4) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const kf = d => `<path d="${d}" fill="#000"/>`;
const kc = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`;
const kr = (x, y, w, h, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#000"/>`;
const m = (cut, body) => {
  const id = 'k' + (++_n);
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/>${[].concat(cut).join('')}</mask><g mask="url(#${id})">${body}</g>`;
};
// Tachado como el del panel: la raya corta el glifo con una holgura.
const slash = body => m(ks('M3 3l18 18', W + 2 * H), body) + s('M3 3l18 18');
// Insignia abajo a la derecha (folder.badge.plus): r 4,5 aislada H, glifo recortado a F.
const insignia = (cuerpo, glifo) => m(kc(17.5, 17.5, 4.5 + H), cuerpo) + m(ks(glifo, F), c(17.5, 17.5, 4.5));
const enCirculo = cortes => m(cortes, c(12, 12, 10));
const flechaArriba = s('M12 20V4.5M5.5 11L12 4.5 18.5 11');
const chevronDerecha = s('M9 4.5l7.5 7.5L9 19.5');
// Encoge alrededor del centro y sube el trazo en la misma proporción: el peso visible sigue siendo W.
const escala = (k, g) => `<g transform="translate(${(12 - 12 * k).toFixed(2)} ${(12 - 12 * k).toFixed(2)}) scale(${k})">${g.replace(/stroke-width="([\d.]+)"/g, (x, w) => `stroke-width="${(w / k).toFixed(2)}"`)}</g>`;
const rot = (a, x) => `<g transform="rotate(${a} 12 12)">${x}</g>`;
const flipX = x => `<g transform="translate(24 0) scale(-1 1)">${x}</g>`;

// ───────── piezas que se reutilizan
const lapiz = f('M15.2 4.3a2.2 2.2 0 0 1 3.1 0l1.4 1.4a2.2 2.2 0 0 1 0 3.1L9.5 19c-.3.3-.7.5-1.1.6l-3.7.9c-.6.1-1.1-.4-1-1l.9-3.7c.1-.4.3-.8.6-1.1z');
// Carpeta como folder.fill: pestaña a la izquierda y cuerpo 19×15,5; documento como doc.fill (16×19)
// con el pliegue marcado por un hueco, no por una capa encima.
const CARPETA = 'M2.500 6.700A2.200 2.200 0 0 1 4.700 4.500h4.100c.600 0 1.200.300 1.600.700l1.200 1.300c.300.300.700.500 1.100.500h6.600a2.200 2.200 0 0 1 2.200 2.200v8.600a2.200 2.200 0 0 1-2.200 2.200H4.700a2.200 2.200 0 0 1-2.200-2.200z';
const HOJA = 'M7 2.500h6.600c.500 0 1 .200 1.400.600l4.400 4.400c.400.400.600.900.600 1.400V19a2.500 2.500 0 0 1-2.500 2.500H7A2.500 2.500 0 0 1 4.500 19V5A2.500 2.500 0 0 1 7 2.500z';
const PLIEGUE = 'M14 2.800v3.700a2 2 0 0 0 2 2h3.700';
const FOTO = m(kr(4.500, 6.500, 15, 11, 1.600), r(2.500, 4.500, 19, 15, 3.500)) + c(8.700, 9.700, 1.500) + f('M4.500 17.500v-1.300l3.800-3.800a1.300 1.300 0 0 1 1.800 0l2.500 2.500 1.700-1.700a1.300 1.300 0 0 1 1.800 0l3.400 3.400V18H4.500z');
const carpetaFondo = 'M3 7.2A2.2 2.2 0 0 1 5.2 5h3.6c.5 0 1 .2 1.4.6l1 1.1c.2.2.5.3.8.3h6.8A2.2 2.2 0 0 1 21 9.2v8.6a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.8z';
const pagina = 'M7.5 3H13v3.5A2 2 0 0 0 15 8.5h4v10a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5v-13A2.5 2.5 0 0 1 7.5 3z';
const pliegue = h(f('M14.5 3.2l4.8 4.8h-3a1.8 1.8 0 0 1-1.8-1.8z'));
const lupa = (extra = '') => cs(10.500, 10.500, 7) + s('M15.800 15.800L20.500 20.500') + extra;
const bandeja = s('M4.5 15.5V17a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-1.5');
const marco = rs(3.5, 4.5, 17, 15, 3.5);
const nota = s('M10.3 17.5V5.8l9-2v11.7') + c(7.5, 17.5, 2.8) + c(16.5, 15.5, 2.8);
const tri = 'M8 5.8v12.4c0 .8.9 1.3 1.5.9l9.6-6.2c.6-.4.6-1.3 0-1.7L9.5 4.9C8.9 4.5 8 5 8 5.8z';
const escudo = 'M10.8 2.3a3.2 3.2 0 0 1 2.4 0l5.8 2.3a3 3 0 0 1 1.9 2.8V11c0 5-3.2 8.9-7.7 10.8a3 3 0 0 1-2.4 0C6.3 19.9 3.1 16 3.1 11V7.4a3 3 0 0 1 1.9-2.8z';
const corazon = 'M12 20.2c-.3 0-.6-.1-.8-.3C7 16.6 3.5 13.6 3.5 9.7c0-2.4 1.8-4.2 4.1-4.2 1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6 2.3 0 4.1 1.8 4.1 4.2 0 3.9-3.5 6.9-7.7 10.2-.2.2-.5.3-.8.3z';
const ojo = 'M2.5 12c1.8-3.8 5.3-6.5 9.5-6.5s7.700 2.700 9.500 6.500c-1.800 3.800-5.300 6.500-9.500 6.500S4.300 15.800 2.500 12z';
const micro = r(9, 3, 6, 11, 3) + s('M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3');
const campana = 'M12 2.5a6.300 6.300 0 0 0-6.300 6.300v4.400l-1.600 2.600c-.4.700.1 1.600.9 1.600h14c.8 0 1.300-.9.9-1.600l-1.600-2.600V8.800A6.300 6.300 0 0 0 12 2.500z';
const rayosSol = 'M12 3.400v2M12 18.600v2M3.400 12h2M18.600 12h2M5.900 5.900l1.400 1.400M16.700 16.700l1.400 1.400M5.900 18.100l1.400-1.400M16.700 7.300l1.400-1.400';
// Batería = la píldora del panel (bookos-shell/src/widgets/bateria.rs, pastilla_svg), llevada de
// su viewBox 33×20 a la rejilla 24 (×0,7): pista al 28 %, relleno recortado por el cuerpo y punta
// al 40 % salvo al 100 %. El número va encima en el panel, no dentro del SVG.
const pila = (pct, extra = '') => {
  const id = 'k' + (++_n);
  const w = (19.95 * pct / 100).toFixed(2);
  return `<clipPath id="${id}"><rect x="1" y="6.75" width="19.95" height="10.5" rx="3.15"/></clipPath>`
    + `<rect x="1" y="6.75" width="19.95" height="10.5" rx="3.15" fill="${K}" fill-opacity=".28"/>`
    + `<rect x="1" y="6.75" width="${w}" height="10.5" fill="${K}" clip-path="url(#${id})"/>`
    + `<rect x="21.8" y="10.25" width="1.3" height="3.5" rx=".65" fill="${K}" fill-opacity="${pct >= 100 ? 1 : .4}"/>` + extra;
};
const bateria = pct => pila(pct);
const engranaje = () => {
  let t = '';
  for (let i = 0; i < 8; i++) t += `<rect x="10.2" y="1.8" width="4" height="5" rx="1.6" transform="rotate(${i * 45} 12 12)" fill="${K}"/>`;
  return m(kc(12, 12, 3.1), t + c(12, 12, 7.6));
};
const cargando = () => {
  let t = '';
  for (let i = 0; i < 8; i++) t += `<path d="M12 3v4" transform="rotate(${i * 45} 12 12)" stroke="${K}" stroke-opacity="${(0.18 + i * 0.116).toFixed(2)}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  return t;
};
const etiqueta = m(kc(8, 8, 1.5), f('M3.5 5.5a2 2 0 0 1 2-2h6.200a2 2 0 0 1 1.400.600l7.500 7.500a2 2 0 0 1 0 2.800l-6.200 6.200a2 2 0 0 1-2.800 0L3.800 12.700a2 2 0 0 1-.6-1.400z'));
const wifi = n => c(12, 18.6, 2) + [['M7.9 14.6a5.8 5.8 0 0 1 8.2 0', 1], ['M4.6 11.3a10.5 10.5 0 0 1 14.8 0', 2], ['M1.4 8a15 15 0 0 1 21.2 0', 3]].map(([d, i]) => (i <= n ? s(d, 2.6) : dim(s(d, 2.6)))).join('');

// ───────── Los que ya existen en el panel, tal cual, para reutilizarlos con sus estados
// (el build inyecta PANEL desde bookos-shell/assets/iconos/panel; aquí solo se componen)
const P = (typeof PANEL !== 'undefined') ? PANEL : {};
const existentes = [
  ['wifi', 'Dispositivos y red', 'panel/wifi-arco-1..3 + wifi-punto', P['wifi-punto'] + P['wifi-arco-1'] + P['wifi-arco-2'] + P['wifi-arco-3'], [
    ['sin señal', P['wifi-punto'] + dim(P['wifi-arco-1'] + P['wifi-arco-2'] + P['wifi-arco-3'])],
    ['1 barra', P['wifi-punto'] + P['wifi-arco-1'] + dim(P['wifi-arco-2'] + P['wifi-arco-3'])],
    ['2 barras', P['wifi-punto'] + P['wifi-arco-1'] + P['wifi-arco-2'] + dim(P['wifi-arco-3'])],
    ['3 barras', P['wifi-punto'] + P['wifi-arco-1'] + P['wifi-arco-2'] + P['wifi-arco-3']],
    ['sin red', slash(P['wifi-punto'] + P['wifi-arco-1'] + P['wifi-arco-2'] + P['wifi-arco-3'])]]],
  ['volumen', 'Medios', 'panel/altavoz + onda-1..3 + silencio', P['altavoz'] + P['onda-1'] + P['onda-2'] + P['onda-3'], [
    ['silencio', P['altavoz'] + P['silencio']],
    ['bajo', P['altavoz'] + P['onda-1']],
    ['medio', P['altavoz'] + P['onda-1'] + P['onda-2']],
    ['alto', P['altavoz'] + P['onda-1'] + P['onda-2'] + P['onda-3']]]],
  ['rayo-carga', 'Sistema y estado', 'panel/rayo + rayo-1..4 (animación de carga)', P['rayo'], [
    ['nivel 1', dim(P['rayo']) + P['rayo-1']], ['nivel 2', dim(P['rayo']) + P['rayo-2']], ['nivel 3', dim(P['rayo']) + P['rayo-3']], ['nivel 4', dim(P['rayo']) + P['rayo-4']], ['lleno', P['rayo']]]],
  ['procesador', 'Sistema y estado', 'panel/chip + chip-1..4 + chip-patas', P['chip'], [
    ['carga 1', dim(P['chip']) + P['chip-1']], ['carga 2', dim(P['chip']) + P['chip-2']], ['carga 3', dim(P['chip']) + P['chip-3']], ['carga 4', dim(P['chip']) + P['chip-4']], ['con patas', P['chip-patas'] + P['chip']]]],
  ['brillo', 'Sistema y estado', 'panel/sol + sol-auto + rayos', P['sol'] + P['rayos'], [
    ['sol', P['sol']], ['sol + rayos', P['sol'] + P['rayos']], ['automático', P['sol-auto'] + P['rayos']]]],
  ['bluetooth', 'Dispositivos y red', 'panel/bluetooth + bluetooth-enlace', P['bluetooth'], [
    ['encendido', P['bluetooth']], ['conectado', P['bluetooth-enlace'] + P['bluetooth']], ['apagado', slash(P['bluetooth'])]]],
  ['cable', 'Dispositivos y red', 'panel/cable', P['cable'], [['conectado', P['cable']], ['sin cable', slash(P['cable'])]]],
  ['campana', 'Avisos y personas', 'panel/campana', P['campana'], [['avisos', P['campana']], ['silenciado', slash(P['campana'])]]],
  ['usuario', 'Avisos y personas', 'panel/usuario', P['usuario']],
  ['centro-de-control', 'Sistema y estado', 'panel/control', P['control']],
  ['flecha-subida', 'Dispositivos y red', 'panel/flecha-sube', P['flecha-sube']],
  ['flecha-bajada', 'Dispositivos y red', 'panel/flecha-baja', P['flecha-baja']],
];

// ───────── Nuevos. [nombre, categoría, sustituye a, svg, estados?]
// Los glifos que ya estaban dibujados en el lienzo de Ajustes mandan: son la referencia de la
// estética (más llenos, recortes de 1,9). Se copian sin redibujar; batería y panel no se tocan.
const CARPETA_L = "<path d=\"M1.8 7.3A4 4 0 0 1 5.8 3.3h3a3.5 3.5 0 0 1 2.7 1.3l.7.9h6A4 4 0 0 1 22.2 9.5v7A4.2 4.2 0 0 1 18 20.7H6a4.2 4.2 0 0 1-4.2-4.2z\" fill=\"currentColor\"></path>";
const FOTO_L = "<g opacity=\"0.5\"><path d=\"M2 10.3V8A5.5 5.5 0 0 1 7.5 2.5h9A5.5 5.5 0 0 1 22 8v7.2c-3.6-.4-5.3-2-8.6-3.3C9.8 10.4 6.5 11.3 2 10.3z\" fill=\"currentColor\"></path></g><path d=\"M2 12.3c4.3.9 7.2.2 10.7 1.6 3.3 1.3 5.2 3 9.2 3.3a5.5 5.5 0 0 1-5.4 4.3h-9A5.5 5.5 0 0 1 2 16z\" fill=\"currentColor\"></path>";
const nuevos = [
  // Acciones
  ['cerrar', 'Acciones', 'heroicons x-mark', s('M6 6l12 12M18 6L6 18')],
  ['mas', 'Acciones', 'heroicons plus', s('M12 4v16M4 12h16')],
  ['menos', 'Acciones', 'heroicons minus', s('M4 12h16')],
  ['comprobar', 'Acciones', 'heroicons check', s('M4.500 12.500l5 5L19.500 6.500')],
  ['comprobar-circulo', 'Acciones', 'heroicons check-circle', "<mask id=\"c-correcto-407\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M7.4 12.4l3.2 3.2 6-6.4\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-correcto-407)\"><circle cx=\"12\" cy=\"12\" r=\"10.2\" fill=\"currentColor\"></circle></g>"],
  ['cerrar-circulo', 'Acciones', 'heroicons x-circle', "<mask id=\"c-error-408\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M8.4 8.4l7.2 7.2M15.6 8.4l-7.2 7.2\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-error-408)\"><circle cx=\"12\" cy=\"12\" r=\"10.2\" fill=\"currentColor\"></circle></g>"],
  ['mas-circulo', 'Acciones', 'heroicons plus-circle', enCirculo(ks('M12 7.400v9.200M7.400 12h9.200', W))],
  ['buscar', 'Acciones', 'heroicons magnifying-glass', "<circle cx=\"10.2\" cy=\"10.2\" r=\"7.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\"></circle><path d=\"M16 16l4.8 4.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['acercar', 'Acciones', 'heroicons magnifying-glass-plus', lupa(s('M10.500 8.200v4.600M8.200 10.500h4.600'))],
  ['alejar', 'Acciones', 'heroicons magnifying-glass-minus', lupa(s('M8.200 10.500h4.600'))],
  ['papelera', 'Acciones', 'heroicons trash', "<path d=\"M3.2 6h17.6M9.4 2.6h5.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><mask id=\"c-papelera-417\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M10 12.8v5M14 12.8v5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-papelera-417)\"><path d=\"M4.8 9h14.4l-.8 9.6a4 4 0 0 1-4 3.6H9.6a4 4 0 0 1-4-3.6z\" fill=\"currentColor\"></path></g>"],
  ['editar', 'Acciones', 'heroicons pencil', m(ks('M13 6.500l4.500 4.500', 1.600), lapiz)],
  ['editar-cuadro', 'Acciones', 'heroicons pencil-square', s('M11 4.500H7a3 3 0 0 0-3 3v9.500a3 3 0 0 0 3 3h9.500a3 3 0 0 0 3-3V13') + `<g transform="translate(7.800 .050) scale(.680)">${lapiz}</g>`],
  ['copiar', 'Acciones', 'heroicons document-duplicate', m(kr(7.600, 7.600, 15.300, 15.300, 4.600), r(2.500, 2.500, 12.500, 12.500, 3.200)) + r(9, 9, 12.500, 12.500, 3.200)],
  ['pegar', 'Acciones', 'heroicons clipboard', "<mask id=\"c-portapapeles-416\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><rect x=\"6.6\" y=\"0\" width=\"10.8\" height=\"8\" rx=\"3\" fill=\"#000\"></rect><path d=\"M8 12.6h8M8 17.2h5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-portapapeles-416)\"><rect x=\"3.2\" y=\"3.6\" width=\"17.6\" height=\"19\" rx=\"4.8\" fill=\"currentColor\"></rect></g><rect x=\"8.4\" y=\"1.4\" width=\"7.2\" height=\"4.8\" rx=\"2\" fill=\"currentColor\"></rect>"],
  ['borrar-atras', 'Acciones', 'heroicons backspace', m(ks('M12 9.500l5 5M17 9.500l-5 5'), f('M9.200 5.500h8.800a2.500 2.500 0 0 1 2.500 2.500v8a2.500 2.500 0 0 1-2.500 2.500H9.200a2.500 2.500 0 0 1-1.900-.9L3.200 12.900a1.300 1.300 0 0 1 0-1.700l4.100-4.800a2.500 2.500 0 0 1 1.900-.9z'))],
  ['descargar', 'Acciones', 'heroicons arrow-down-tray', s('M12 3.500v11M7.500 10.500l4.500 4.500 4.500-4.500') + s('M4 15v2.500A2.500 2.500 0 0 0 6.500 20h11a2.500 2.500 0 0 0 2.500-2.500V15')],
  ['subir', 'Acciones', 'heroicons arrow-up-tray', s('M12 15V4M7.500 8.500L12 4l4.500 4.500') + s('M4 15v2.500A2.500 2.500 0 0 0 6.500 20h11a2.500 2.500 0 0 0 2.500-2.500V15')],
  ['descargar-circulo', 'Acciones', 'heroicons arrow-down-circle', enCirculo(ks('M12 7v9.400M8 12.600l4 4 4-4', W))],
  ['abrir-externo', 'Acciones', 'heroicons arrow-top-right-on-square', s('M13.500 4H20v6.500M20 4l-8.500 8.500') + s('M17.500 14v3.500A2.500 2.500 0 0 1 15 20H6.500A2.500 2.500 0 0 1 4 17.500V9a2.500 2.500 0 0 1 2.500-2.500H10')],
  ['compartir', 'Acciones', 'heroicons arrow-up-on-square', s('M12 14.500V4M8 8l4-4 4 4') + s('M7 11h-.500A2.500 2.500 0 0 0 4 13.500v4A2.500 2.500 0 0 0 6.500 20h11a2.500 2.500 0 0 0 2.500-2.500v-4a2.500 2.500 0 0 0-2.500-2.500H17')],
  ['compartir-nodos', 'Acciones', 'heroicons share', "<path d=\"M6 12l12-6.5M6 12l12 6.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><circle cx=\"18\" cy=\"5.2\" r=\"3.4\" fill=\"currentColor\"></circle><circle cx=\"5.6\" cy=\"12\" r=\"3.4\" fill=\"currentColor\"></circle><circle cx=\"18\" cy=\"18.8\" r=\"3.4\" fill=\"currentColor\"></circle>"],
  ['enlace', 'Acciones', 'heroicons link', "<path d=\"M10 7.5H7.2a4.5 4.5 0 0 0 0 9H10M14 7.5h2.8a4.5 4.5 0 0 1 0 9H14M9 12h6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['ajustes-horizontal', 'Acciones', 'heroicons adjustments-horizontal', s('M4 7h8M18 7h2M4 17h2M12 17h8') + c(15, 7, 3) + c(9, 17, 3)],
  ['ajustes-vertical', 'Acciones', 'heroicons adjustments-vertical', s('M7 20v-8M7 6V4M17 20v-2M17 12V4') + c(7, 9, 3) + c(17, 15, 3)],
  ['actualizar', 'Acciones', 'heroicons arrow-path', s('M19.500 12a7.500 7.500 0 0 1-13 5.100M4.500 12a7.500 7.500 0 0 1 13-5.100') + s('M17.600 3.500v3.600H14M6.400 20.500v-3.600H10')],
  ['deshacer', 'Acciones', 'heroicons arrow-uturn-left', s('M9 6L4.500 10.500 9 15') + s('M5 10.500h9a5 5 0 0 1 0 10h-3')],
  ['rehacer', 'Acciones', 'heroicons arrow-uturn-right', s('M15 6l4.500 4.500L15 15') + s('M19 10.500h-9a5 5 0 0 0 0 10h3')],
  ['archivar', 'Acciones', 'heroicons archive-box-arrow-down', f('M3.500 6.500a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.500a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z') + m(ks('M12 12v5M9.800 15l2.200 2.200 2.200-2.200'), f('M5 10.500h14v7a2.500 2.500 0 0 1-2.500 2.500h-9A2.500 2.500 0 0 1 5 17.500z'))],
  ['mas-opciones', 'Acciones', 'heroicons ellipsis-horizontal', c(5, 12, 2) + c(12, 12, 2) + c(19, 12, 2)],
  ['mas-opciones-vertical', 'Acciones', 'heroicons ellipsis-vertical', c(12, 5, 2) + c(12, 12, 2) + c(12, 19, 2)],
  ['menu', 'Acciones', 'heroicons bars-3', s('M4 6.500h16M4 12h16M4 17.500h16')],
  ['seleccionar', 'Acciones', 'heroicons viewfinder-circle', s('M4 8V6.500A2.500 2.500 0 0 1 6.500 4H8M16 4h1.500A2.500 2.500 0 0 1 20 6.500V8M20 16v1.500a2.500 2.500 0 0 1-2.500 2.500H16M8 20H6.500A2.500 2.500 0 0 1 4 17.500V16') + c(12, 12, 3.2)],
  ['cursor', 'Acciones', 'heroicons cursor-arrow-rays', f('M6 3.200v15.600c0 .700.800 1 1.300.500l3.400-3.600 2.300 5.200c.200.500.800.700 1.300.500l1.400-.6c.500-.2.700-.8.500-1.300l-2.300-5.100h5c.700 0 1-.8.500-1.300L7.300 2.700C6.800 2.200 6 2.500 6 3.200z')],
  ['girar', 'Acciones', 'lucide rotate-cw', s('M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 4v4.500H15')],
  ['cargando', 'Acciones', 'lucide loader', cargando()],
  ['recortar', 'Acciones', 'lucide crop', s('M7 3v12a2 2 0 0 0 2 2h12M3 7h12a2 2 0 0 1 2 2v12')],
  ['salir', 'Acciones', 'heroicons arrow-right-on-rectangle · lucide log-out', s('M9 4.500H6.500A2.500 2.500 0 0 0 4 7v10a2.500 2.500 0 0 0 2.500 2.500H9') + s('M14.500 8l4 4-4 4M18.500 12H9.500')],
  ['mano', 'Acciones', 'lucide hand', r(6, 6, 2.600, 9, 1.300) + r(9.600, 3.200, 2.600, 11.500, 1.300) + r(13.200, 3.800, 2.600, 11, 1.300) + r(16.800, 6.200, 2.600, 9, 1.300) + f('M6 11.500h13.400v3.200c0 4.100-2.900 7.300-6.900 7.300-2.300 0-4-1-5.300-2.700L3.700 15.400a1.500 1.500 0 0 1 2.300-1.900z')],
  // Navegación
  ['flecha-arriba', 'Navegación', 'heroicons arrow-up', flechaArriba],
  ['flecha-abajo', 'Navegación', 'heroicons arrow-down', rot(180, flechaArriba)],
  ['flecha-izquierda', 'Navegación', 'heroicons arrow-left', rot(-90, flechaArriba)],
  ['flecha-derecha', 'Navegación', 'heroicons arrow-right', rot(90, flechaArriba)],
  ['flecha-diagonal', 'Navegación', 'heroicons arrow-up-right', s('M5.500 18.500l12-12M8 6.500h9.500V16')],
  ['chevron-derecha', 'Navegación', 'heroicons chevron-right', chevronDerecha],
  ['chevron-izquierda', 'Navegación', 'heroicons chevron-left', rot(180, chevronDerecha)],
  ['chevron-abajo', 'Navegación', 'heroicons chevron-down', rot(90, chevronDerecha)],
  ['chevron-arriba', 'Navegación', 'heroicons chevron-up', rot(-90, chevronDerecha)],
  ['intercambiar', 'Navegación', 'heroicons arrows-right-left', s('M4.500 8h14M15 4.500L18.500 8 15 11.500') + s('M19.500 16h-14M9 12.500L5.500 16 9 19.500')],
  ['arriba-abajo', 'Navegación', 'heroicons arrows-up-down', s('M8 19V5M4.500 8.500L8 5l3.500 3.500') + s('M16 5v14M12.500 15.500L16 19l3.500-3.500')],
  ['expandir', 'Navegación', 'heroicons arrows-pointing-out · lucide scaling', s('M14 4.500h5.500V10M19.500 4.500l-6 6M10 19.500H4.500V14M4.500 19.500l6-6')],
  ['contraer', 'Navegación', 'heroicons arrows-pointing-in', s('M19.500 10H14V4.500M14 10l6-6M4.500 14H10v5.500M10 14l-6 6')],
  ['inicio', 'Navegación', 'heroicons home', f('M12.900 3.600a1.400 1.400 0 0 0-1.800 0L3.800 9.700a1.600 1.600 0 0 0-.6 1.200v8A2 2 0 0 0 5.200 21H9v-5.200c0-.6.4-1 1-1h4c.6 0 1 .4 1 1V21h3.800a2 2 0 0 0 2-2v-8.100c0-.5-.2-.9-.6-1.200z')],
  ['ventana-cerrar', 'Navegación', 'controles de ventana', s('M6 6l12 12M18 6L6 18')],
  ['ventana-minimizar', 'Navegación', 'controles de ventana', s('M5 12h14')],
  ['ventana-maximizar', 'Navegación', 'controles de ventana', rs(5, 5, 14, 14, 3.500)],
  ['ventana-restaurar', 'Navegación', 'controles de ventana', rs(4, 8, 12, 12, 3) + s('M8 4.500h8.500a3 3 0 0 1 3 3V16')],
  // Archivos y lugares
  ['carpeta', 'Archivos y lugares', 'heroicons folder', "<path d=\"M1.8 7.3A4 4 0 0 1 5.8 3.3h3a3.5 3.5 0 0 1 2.7 1.3l.7.9h6A4 4 0 0 1 22.2 9.5v7A4.2 4.2 0 0 1 18 20.7H6a4.2 4.2 0 0 1-4.2-4.2z\" fill=\"currentColor\"></path>"],
  ['carpeta-abierta', 'Archivos y lugares', 'heroicons folder-open', m(ks('M2.500 10.200h18.400a1.300 1.300 0 0 1 1.300 1.600l-1.600 6.300A2.200 2.200 0 0 1 18.500 19.800H4.700a2.200 2.200 0 0 1-2.200-2.200z', 3), f('M2.500 6.700A2.200 2.200 0 0 1 4.700 4.500h4.100c.600 0 1.200.300 1.600.700l1.200 1.300c.300.300.700.500 1.100.500h5.600a2.200 2.200 0 0 1 2.200 2.200V10H2.500z')) + f('M2.500 10.200h18.400a1.300 1.300 0 0 1 1.300 1.600l-1.600 6.300A2.200 2.200 0 0 1 18.500 19.800H4.700a2.200 2.200 0 0 1-2.200-2.200z')],
  ['carpeta-nueva', 'Archivos y lugares', 'heroicons folder-plus', insignia(CARPETA_L, 'M17.500 15.300v4.400M15.300 17.500h4.400')],
  ['carpeta-descargas', 'Archivos y lugares', 'explorador: descargas', insignia(CARPETA_L, 'M17.500 15.200v4.300M15.600 17.700l1.900 1.900 1.900-1.900')],
  ['documento', 'Archivos y lugares', 'heroicons document', f('M7.500 1.800H13.500L20.200 8.500V17.700A4.500 4.500 0 0 1 15.700 22.200H7.500A4.500 4.500 0 0 1 3.800 17.700V6.300A4.500 4.500 0 0 1 7.500 1.800z')],
  ['documento-texto', 'Archivos y lugares', 'heroicons document-text', "<mask id=\"c-file-text-374\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M8 12.4h8M8 16.8h5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-file-text-374)\"><path d=\"M7.5 1.8H13.5L20.2 8.5V17.7A4.5 4.5 0 0 1 15.7 22.2H7.5A4.5 4.5 0 0 1 3.8 17.7V6.3A4.5 4.5 0 0 1 7.5 1.8z\" fill=\"currentColor\"></path></g>"],
  ['foto', 'Archivos y lugares', 'heroicons photo · lucide image', "<g opacity=\"0.5\"><path d=\"M2 10.3V8A5.5 5.5 0 0 1 7.5 2.5h9A5.5 5.5 0 0 1 22 8v7.2c-3.6-.4-5.3-2-8.6-3.3C9.8 10.4 6.5 11.3 2 10.3z\" fill=\"currentColor\"></path></g><path d=\"M2 12.3c4.3.9 7.2.2 10.7 1.6 3.3 1.3 5.2 3 9.2 3.3a5.5 5.5 0 0 1-5.4 4.3h-9A5.5 5.5 0 0 1 2 16z\" fill=\"currentColor\"></path>"],
  ['foto-mas', 'Archivos y lugares', 'lucide image-plus', insignia(FOTO_L, 'M17.500 15.300v4.400M15.300 17.500h4.400')],
  ['foto-menos', 'Archivos y lugares', 'lucide image-minus', insignia(FOTO_L, 'M15.300 17.500h4.400')],
  ['pelicula', 'Archivos y lugares', 'heroicons film', m([kr(5, 6.800, 2, 2.200, .8), kr(5, 10.900, 2, 2.200, .8), kr(5, 15, 2, 2.200, .8), kr(17, 6.800, 2, 2.200, .8), kr(17, 10.900, 2, 2.200, .8), kr(17, 15, 2, 2.200, .8), ks('M9.500 4.500v15M14.500 4.500v15', 1.400)], r(3, 4.500, 18, 15, 3.200))],
  ['video', 'Archivos y lugares', 'heroicons video-camera', "<mask id=\"c-film-372\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M9.8 8.6v6.8c0 .7.7 1.1 1.3.7l5.2-3.4c.5-.3.5-1.1 0-1.4l-5.2-3.4c-.6-.4-1.3 0-1.3.7z\" fill=\"#000\"></path></mask><g mask=\"url(#c-film-372)\"><rect x=\"1.5\" y=\"3.8\" width=\"21\" height=\"16.4\" rx=\"5\" fill=\"currentColor\"></rect></g>"],
  ['musica', 'Archivos y lugares', 'heroicons musical-note', "<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z\" clip-rule=\"evenodd\"></path></g>"],
  ['discos', 'Archivos y lugares', 'heroicons circle-stack', m([ks('M4 9.500c2 1.400 4.700 2.100 8 2.100s6-.7 8-2.100', 1.700), ks('M4 15c2 1.400 4.700 2.100 8 2.100s6-.7 8-2.100', 1.700)], f('M4 6c0-1.900 3.600-3.500 8-3.500s8 1.600 8 3.500v12c0 1.900-3.600 3.500-8 3.500S4 19.900 4 18z'))],
  ['escritorio', 'Archivos y lugares', 'heroicons computer-desktop', "<rect x=\"2.3\" y=\"3.3\" width=\"19.4\" height=\"13.4\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\"></rect><path d=\"M12 17v3.7M8.2 20.7h7.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['ventana', 'Archivos y lugares', 'heroicons window', m([ks('M2.500 9h19', 1.600), kc(6, 6.600, .950), kc(8.800, 6.600, .950), kc(11.600, 6.600, .950)], r(2.500, 4, 19, 16, 3.500))],
  ['tabla', 'Archivos y lugares', 'heroicons table-cells', m([ks('M3 10h18', 1.600), ks('M3 15h18', 1.600), ks('M9.500 10v9.500', 1.600), ks('M15 10v9.500', 1.600)], r(3, 4.500, 18, 15, 3.500))],
  ['columnas', 'Archivos y lugares', 'heroicons view-columns', m([ks('M9 4.500v15', 1.800), ks('M15 4.500v15', 1.800)], r(3, 4.500, 18, 15, 3.500))],
  ['lista', 'Archivos y lugares', 'heroicons list-bullet', c(5, 7, 1.500) + c(5, 12, 1.500) + c(5, 17, 1.500) + s('M9.500 7h10M9.500 12h10M9.500 17h10')],
  ['lista-numerada', 'Archivos y lugares', 'heroicons numbered-list', s('M10.500 6h10M10.500 12h10M10.500 18h10') + `<path d="M3.700 4.900l1.100-.7v3.900 M3.300 10.700a1.150 1.150 0 1 1 2 .8L3.300 13.600h2.400 M3.300 16.100h2.300L4.400 17.400a1.150 1.150 0 1 1-1.100 1.800" fill="none" stroke="${K}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['lista-cola', 'Archivos y lugares', 'heroicons queue-list', s('M4.500 6.500h15M4.500 11.500h15M4.500 16.500h7') + fr('M15.800 14.800v5.400l4.200-2.700z')],
  ['lista-tareas', 'Archivos y lugares', 'lucide list-checks · list-todo', s('M10.500 6.500h9M10.500 12h9M10.500 17.500h9') + s('M3.800 6.300l1.400 1.400 2.400-2.800M3.800 11.800l1.400 1.400 2.400-2.800', 2)],
  ['apilar', 'Archivos y lugares', 'heroicons rectangle-stack', h(r(6, 3.500, 12, 3.500, 1.700)) + h(r(4, 8.500, 16, 4, 1.900)) + r(3, 14, 18, 6, 2.500)],
  ['cuadricula', 'Archivos y lugares', 'heroicons squares-2x2', r(3.500, 3.500, 7.500, 7.500, 2.400) + r(13, 3.500, 7.500, 7.500, 2.400) + r(3.500, 13, 7.500, 7.500, 2.400) + r(13, 13, 7.500, 7.500, 2.400)],
  ['servidor', 'Archivos y lugares', 'heroicons server', m([kc(7.500, 7, 1), kc(7.500, 17, 1)], r(3.500, 3.500, 17, 7, 2.500) + r(3.500, 13.500, 17, 7, 2.500))],
  ['paleta', 'Archivos y lugares', 'heroicons swatch · paint-brush', m([kc(8, 11, 1.400), kc(11.500, 7.500, 1.400), kc(16, 9, 1.400), kc(8.500, 15.500, 1.400)], f('M12 3a9 9 0 1 0 0 18c1.300 0 2.200-1 1.800-2.200-.4-1.100.4-2.300 1.600-2.300H17a4 4 0 0 0 4-4C21 6.700 17 3 12 3z'))],
  ['codigo', 'Archivos y lugares', 'heroicons code-bracket', s('M8.500 7L3.500 12l5 5M15.500 7l5 5-5 5')],
  ['pieza', 'Archivos y lugares', 'heroicons puzzle-piece', f('M10 4.500a2 2 0 1 1 4 0V6h3.500A1.500 1.500 0 0 1 19 7.500V11h-1.500a2 2 0 1 0 0 4H19v3.500a1.500 1.500 0 0 1-1.500 1.500H14v-1.500a2 2 0 1 0-4 0V20H6.500A1.500 1.500 0 0 1 5 18.500V15h1.500a2 2 0 1 0 0-4H5V7.500A1.500 1.500 0 0 1 6.500 6H10z')],
  ['bolsa', 'Archivos y lugares', 'heroicons shopping-bag', m(ks('M8.500 10.500a3.500 3.500 0 0 0 7 0', 1.800), f('M6.200 7h11.600a1.600 1.600 0 0 1 1.600 1.500l.8 10.300a2.500 2.500 0 0 1-2.500 2.700H6.300a2.500 2.500 0 0 1-2.500-2.700l.8-10.300A1.600 1.600 0 0 1 6.200 7z')) + s('M8.500 7V6.500a3.500 3.500 0 0 1 7 0V7')],
  ['marcador', 'Archivos y lugares', 'heroicons bookmark', f('M7.500 3.500h9A1.500 1.500 0 0 1 18 5v14.800a.8.8 0 0 1-1.300.6L12 16.600l-4.700 3.800a.8.8 0 0 1-1.300-.6V5a1.500 1.500 0 0 1 1.500-1.500z')],
  ['ubicacion', 'Archivos y lugares', 'heroicons map-pin', "<mask id=\"c-ubicacion-420\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><circle cx=\"12\" cy=\"10.2\" r=\"3.1\" fill=\"#000\"></circle></mask><g mask=\"url(#c-ubicacion-420)\"><path d=\"M12 1.6a8.6 8.6 0 0 0-8.6 8.6c0 5 4.2 8.7 7 11.4a2.3 2.3 0 0 0 3.2 0c2.8-2.7 7-6.4 7-11.4A8.6 8.6 0 0 0 12 1.6z\" fill=\"currentColor\"></path></g>"],
  ['calendario', 'Archivos y lugares', 'heroicons calendar', "<mask id=\"c-calendar-377\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M0 9.6h24\" stroke=\"#000\" stroke-width=\"1.8\"></path></mask><g mask=\"url(#c-calendar-377)\"><rect x=\"2\" y=\"3\" width=\"20\" height=\"19\" rx=\"5\" fill=\"currentColor\"></rect></g>"],
  ['maletin', 'Archivos y lugares', 'heroicons briefcase', m(ks('M3 12.500h18', 1.600), r(2.500, 7, 19, 13.500, 3.200)) + s('M9 7V5.800A1.800 1.800 0 0 1 10.800 4h2.400A1.800 1.800 0 0 1 15 5.800V7')],
  ['etiqueta', 'Archivos y lugares', 'BookOS-New: nombre', etiqueta],
  ['biblioteca', 'Archivos y lugares', 'BookOS-Player', r(3, 3.500, 4.500, 17, 1.600) + r(9, 3.500, 4.500, 17, 1.600) + `<rect transform="rotate(-14 17.500 12)" x="15.250" y="3.800" width="4.500" height="16.500" rx="1.600" fill="${K}"/>`],
  // Medios
  ['reproducir', 'Medios', 'heroicons play', f('M7.500 5v14c0 .900 1 1.500 1.800 1l10.600-7c.700-.500.700-1.500 0-2L9.300 4C8.500 3.500 7.500 4.100 7.500 5z')],
  ['pausa', 'Medios', 'heroicons pause', r(6, 4, 4.400, 16, 1.600) + r(13.600, 4, 4.400, 16, 1.600)],
  ['parar', 'Medios', 'heroicons stop', r(5, 5, 14, 14, 3.200)],
  ['siguiente', 'Medios', 'heroicons forward', f('M4 6v12c0 .800.900 1.300 1.600.900l9-6c.600-.400.600-1.400 0-1.800l-9-6C4.900 4.700 4 5.200 4 6z') + r(17.200, 5, 2.600, 14, 1.300)],
  ['anterior', 'Medios', 'heroicons backward', flipX(f('M4 6v12c0 .800.900 1.300 1.600.900l9-6c.600-.400.600-1.400 0-1.800l-9-6C4.900 4.700 4 5.200 4 6z') + r(17.200, 5, 2.600, 14, 1.300))],
  ['avance-rapido', 'Medios', 'heroicons forward', f('M3.500 7.500v9c0 .7.8 1.100 1.400.7l6.400-4.500c.5-.4.5-1 0-1.400L4.900 6.800c-.6-.4-1.400 0-1.400.7z') + f('M12.500 7.500v9c0 .7.8 1.100 1.400.7l6.400-4.500c.5-.4.5-1 0-1.400l-6.400-4.500c-.6-.4-1.400 0-1.400.7z')],
  ['retroceso-rapido', 'Medios', 'heroicons backward', flipX(f('M3.500 7.500v9c0 .7.8 1.100 1.400.7l6.400-4.500c.5-.4.5-1 0-1.400L4.900 6.800c-.6-.4-1.400 0-1.400.7z') + f('M12.500 7.500v9c0 .7.8 1.100 1.400.7l6.400-4.500c.5-.4.5-1 0-1.400l-6.400-4.500c-.6-.4-1.400 0-1.400.7z'))],
  ['microfono', 'Medios', 'heroicons microphone · lucide mic', "<rect x=\"8\" y=\"1.8\" width=\"8\" height=\"13\" rx=\"4\" fill=\"currentColor\"></rect><path d=\"M4.5 11.5a7.5 7.5 0 0 0 15 0M12 19.2v2.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['microfono-silenciado', 'Medios', 'shell: micro-silencio', "<mask id=\"c-mic-off-393\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M2 2l20 20\" stroke=\"#000\" stroke-width=\"6.4\"></path></mask><g mask=\"url(#c-mic-off-393)\"><rect x=\"8\" y=\"1.8\" width=\"8\" height=\"13\" rx=\"4\" fill=\"currentColor\"></rect><path d=\"M4.5 11.5a7.5 7.5 0 0 0 15 0M12 19.2v2.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></g><path d=\"M3.2 3.2l17.6 17.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['corazon', 'Medios', 'heroicons heart', f(corazon)],
  ['corazon-contorno', 'Medios', 'BookOS: corazón sin favorita', s(corazon)],
  ['estrella', 'Medios', 'heroicons star', `<path d="M12 3.800l2.500 5.200 5.700.8-4.100 4 1 5.700L12 16.800l-5.100 2.700 1-5.700-4.100-4 5.700-.8z" fill="${K}" stroke="${K}" stroke-width="1.600" stroke-linejoin="round"/>`],
  ['aleatorio', 'Medios', 'heroicons arrows-right-left (reproductor)', s('M3.500 7.500h3.200c1.900 0 3.100.9 4.200 2.500l2.200 4c1.100 1.600 2.300 2.500 4.200 2.500h3.200M3.500 16.500h3.200c1.900 0 3.100-.9 4.200-2.500M13.100 10c1.100-1.600 2.300-2.500 4.200-2.500h3.200') + s('M17.500 4.500l3 3-3 3M17.500 13.500l3 3-3 3', 2.200)],
  ['repetir', 'Medios', 'heroicons arrow-path (reproductor)', s('M17.500 3.500l3 3-3 3M3.500 11v-1a3.500 3.500 0 0 1 3.500-3.500h13.500M6.500 20.500l-3-3 3-3M20.500 13v1a3.500 3.500 0 0 1-3.500 3.500H3.500')],
  ['ecualizador', 'Medios', 'heroicons adjustments / chart-bar', "<path opacity=\".5\" d=\"M5 4.5v15M12 4.5v15M19 4.5v15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><circle cx=\"5\" cy=\"9\" r=\"3.1\" fill=\"currentColor\"></circle><circle cx=\"12\" cy=\"15.5\" r=\"3.1\" fill=\"currentColor\"></circle><circle cx=\"19\" cy=\"8\" r=\"3.1\" fill=\"currentColor\"></circle>"],
  ['auriculares', 'Medios', 'shell: solido/auriculares', "<g fill=\"currentColor\"><path d=\"M4 14.5V12a8 8 0 0 1 16 0v2.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"></path>  <rect x=\"2.5\" y=\"13\" width=\"6\" height=\"8.5\" rx=\"2.6\"></rect>  <rect x=\"15.5\" y=\"13\" width=\"6\" height=\"8.5\" rx=\"2.6\"></rect></g>"],
  ['grafico-barras', 'Medios', 'heroicons chart-bar', r(4, 12, 3.500, 8, 1.600) + r(10.250, 4, 3.500, 16, 1.600) + r(16.500, 8.500, 3.500, 11.500, 1.600)],
  // Sistema y estado
  ['bateria', 'Sistema y estado', 'panel: píldora de batería (widgets/bateria.rs)', pila(70), [['vacía', pila(0)], ['20 %', pila(20)], ['50 %', pila(50)], ['70 %', pila(70)], ['100 %', pila(100)], ['cargando', m(kf('M12.400 7.600l-4 5.200h2.900l-1.100 3.600 4.100-5.200h-2.900z'), pila(70))]]],
  ['rayo', 'Sistema y estado', 'heroicons bolt', "<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z\" clip-rule=\"evenodd\"></path></g>"],
  ['rayo-tachado', 'Sistema y estado', 'heroicons bolt-slash · perfil-ahorro', slash(f('M13.200 2.600c.7-.6 1.800 0 1.600.9L14 9h5.200c.8 0 1.300.9.800 1.600L10.800 21.400c-.7.8-2 .1-1.700-.9L10 15H4.800c-.8 0-1.300-.9-.8-1.600z'))],
  ['campana-alerta', 'Sistema y estado', 'heroicons bell-alert', m(kc(18.300, 5.200, 3.300 + H), f(campana) + f('M9.400 19.200a2.700 2.700 0 0 0 5.200 0z')) + c(18.300, 5.200, 3.300)],
  ['procesador-patas', 'Sistema y estado', 'heroicons cpu-chip', "<mask id=\"c-cpu-382\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1.8\" fill=\"#000\"></rect></mask><g mask=\"url(#c-cpu-382)\"><rect x=\"4.6\" y=\"4.6\" width=\"14.8\" height=\"14.8\" rx=\"4\" fill=\"currentColor\"></rect></g><path d=\"M9 1.4v1M15 1.4v1M9 21.6v1M15 21.6v1M1.4 9h1M1.4 15h1M21.6 9h1M21.6 15h1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['nube', 'Sistema y estado', 'heroicons cloud', f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z')],
  ['senal', 'Sistema y estado', 'heroicons signal', r(3.500, 15, 3, 5, 1.500) + r(8.500, 11, 3, 9, 1.500) + r(13.500, 7, 3, 13, 1.500) + r(18.500, 3, 3, 17, 1.500)],
  ['candado', 'Sistema y estado', 'heroicons lock-closed', "<path d=\"M7.8 11V7.2a4.2 4.2 0 0 1 8.4 0V11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><rect x=\"3.8\" y=\"9.8\" width=\"16.4\" height=\"12\" rx=\"4.2\" fill=\"currentColor\"></rect>"],
  ['candado-abierto', 'Sistema y estado', 'heroicons lock-open', `<path d="M7.800 11V7.200a4.200 4.200 0 0 1 8.200-1.300" fill="none" stroke="${K}" stroke-width="2.600" stroke-linecap="round"/>` + r(3.800, 9.800, 16.400, 12, 4.200)],
  ['huella', 'Sistema y estado', 'heroicons finger-print', "<path d=\"M3.3 15.5V11a8.7 8.7 0 0 1 17.4 0v4.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M7.7 19.5V11a4.3 4.3 0 0 1 8.6 0v8.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M12 11.3v10.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['encendido', 'Sistema y estado', 'heroicons power', s('M12 3.500v8') + s('M7 6.500a7.500 7.500 0 1 0 10 0')],
  ['escudo', 'Sistema y estado', 'heroicons shield-check', "<mask id=\"c-security-412\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M8.2 11.9l2.7 2.7 5-5.2\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-security-412)\"><path d=\"M10.8 2.3a3.2 3.2 0 0 1 2.4 0l5.8 2.3a3 3 0 0 1 1.9 2.8V11c0 5-3.2 8.9-7.7 10.8a3 3 0 0 1-2.4 0C6.3 19.9 3.1 16 3.1 11V7.4a3 3 0 0 1 1.9-2.8z\" fill=\"currentColor\"></path></g>"],
  ['ojo', 'Sistema y estado', 'heroicons eye', "<g fill=\"currentColor\"><path d=\"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z\"></path>  <path fill-rule=\"evenodd\" d=\"M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z\" clip-rule=\"evenodd\"></path></g>"],
  ['ojo-tachado', 'Sistema y estado', 'heroicons eye-slash', slash("<g fill=\"currentColor\"><path d=\"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z\"></path>  <path fill-rule=\"evenodd\" d=\"M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z\" clip-rule=\"evenodd\"></path></g>")],
  ['luna', 'Sistema y estado', 'heroicons moon', "<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z\" clip-rule=\"evenodd\"></path></g>"],
  ['sol-rayos', 'Sistema y estado', 'heroicons sun', "<circle cx=\"12\" cy=\"12\" r=\"6.6\" fill=\"currentColor\"></circle><g opacity=\"0.85\"><path d=\"M12 1.8v1.4M12 20.8v1.4M1.8 12h1.4M20.8 12h1.4M4.8 4.8l1 1M18.2 18.2l1 1M4.8 19.2l1-1M18.2 5.8l1-1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></g>"],
  ['brillo-bajo', 'Sistema y estado', 'shell: brillo-bajo', c(12, 12, 4.200) + h(s(rayosSol))],
  ['destellos', 'Sistema y estado', 'heroicons sparkles', "<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z\" clip-rule=\"evenodd\"></path></g>"],
  ['cohete', 'Sistema y estado', 'heroicons rocket-launch · perfil-rendimiento', m(kc(12, 9.5, 1.9), f('M12 2.500c2.800 1.800 4.500 5 4.500 8.800v4.200h-9v-4.200c0-3.800 1.700-7 4.500-8.800z')) + f('M7.500 12.200l-2.700 2.300a1 1 0 0 0-.4.800v3.400l3.100-1.600zM16.500 12.200l2.700 2.300a1 1 0 0 1 .4.800v3.400l-3.100-1.600z') + f('M10 17h4l-.7 2.800a1.300 1.300 0 0 1-2.600 0z')],
  ['balanza', 'Sistema y estado', 'heroicons scale · perfil-equilibrado', c(12, 4.300, 1.800) + r(11, 5, 2, 14, 1) + r(6.500, 18.500, 11, 2.500, 1.250) + r(3, 7, 18, 2.200, 1.100) + fino('M5.500 8.500L3.300 13.500M5.500 8.500L7.700 13.500M18.500 8.500l-2.200 5M18.500 8.500l2.200 5') + f('M2.300 13.500h6.400a3.200 3.200 0 0 1-6.400 0zM15.300 13.500h6.400a3.200 3.200 0 0 1-6.400 0z')],
  ['engranaje', 'Sistema y estado', 'heroicons cog-6-tooth · cog-8-tooth', "<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z\" clip-rule=\"evenodd\"></path></g>"],
  ['disco-duro', 'Sistema y estado', 'lucide hard-drive', "<g opacity=\"0.5\"><path d=\"M6.7 4h10.6a3.8 3.8 0 0 1 3.5 2.3l1.6 4.7H1.6l1.6-4.7A3.8 3.8 0 0 1 6.7 4z\" fill=\"currentColor\"></path></g><mask id=\"c-hard-drive-384\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><circle cx=\"17.8\" cy=\"16.4\" r=\"1.5\" fill=\"#000\"></circle></mask><g mask=\"url(#c-hard-drive-384)\"><path d=\"M1.4 12.6h21.2v3.6a4 4 0 0 1-4 4H5.4a4 4 0 0 1-4-4z\" fill=\"currentColor\"></path></g>"],
  ['red', 'Sistema y estado', 'lucide network', c(12, 5, 2.600) + c(5.500, 18.500, 2.600) + c(18.500, 18.500, 2.600) + s('M12 7.600v4M12 11.600H5.500v4.300M12 11.600h6.500v4.300', 2.200)],
  ['termometro', 'Sistema y estado', 'lucide thermometer', escala(.860, s('M9.200 14V5.800a2.800 2.800 0 0 1 5.600 0V14a4.600 4.600 0 1 1-5.600 0z') + c(12, 17.600, 2) + r(11.100, 9, 1.800, 8, .900))],
  ['gpu', 'Sistema y estado', 'lucide gpu', r(2, 4.500, 2.200, 15, 1.100) + m(kc(13.400, 11.300, 3.800), r(5.200, 6, 16.300, 10.600, 2.600)) + c(13.400, 11.300, 1.500) + r(8, 18.200, 8.500, 2.300, .8)],
  ['memoria', 'Sistema y estado', 'monitor: ram', "<mask id=\"c-memory-stick-383\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M7 9v3M12 9v3M17 9v3\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-memory-stick-383)\"><path d=\"M5 5h14a3.6 3.6 0 0 1 3.6 3.6v7.2H1.4V8.6A3.6 3.6 0 0 1 5 5z\" fill=\"currentColor\"></path></g><path d=\"M4 18.8v.6M9.3 18.8v.6M14.7 18.8v.6M20 18.8v.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['contraste', 'Sistema y estado', 'lucide contrast', cs(12, 12, 8.800) + f('M12 3.200a8.800 8.800 0 0 1 0 17.600z')],
  // Dispositivos y red
  ['wifi-apagado', 'Dispositivos y red', 'lucide wifi-off', slash(P['wifi-punto'] + P['wifi-arco-1'] + P['wifi-arco-2'] + P['wifi-arco-3'])],
  ['avion', 'Dispositivos y red', 'lucide plane', f('M21 15.500v-1.700l-7.500-4.700V4a1.500 1.500 0 0 0-3 0v5.100L3 13.800v1.700l7.500-2.200V18l-2 1.500V21l3.500-1 3.500 1v-1.500L13.500 18v-4.700z')],
  ['movil', 'Dispositivos y red', 'heroicons device-phone-mobile', "<mask id=\"c-smartphone-387\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M10.8 18.8h2.4\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-smartphone-387)\"><rect x=\"5.4\" y=\"1.4\" width=\"13.2\" height=\"21.2\" rx=\"4\" fill=\"currentColor\"></rect></g>"],
  ['tableta', 'Dispositivos y red', 'heroicons device-tablet', "<mask id=\"c-tablet-388\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M10.6 18.6h2.8\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-tablet-388)\"><rect x=\"3.2\" y=\"1.8\" width=\"17.6\" height=\"20.4\" rx=\"4\" fill=\"currentColor\"></rect></g>"],
  ['camara', 'Dispositivos y red', 'heroicons camera', "<g fill=\"currentColor\"><path d=\"M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z\"></path>  <path fill-rule=\"evenodd\" d=\"M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 0 0 1.11-.71l.822-1.315a2.942 2.942 0 0 1 2.332-1.39ZM6.75 12.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Zm12-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z\" clip-rule=\"evenodd\"></path></g>"],
  ['raton', 'Dispositivos y red', 'shell: solido/raton', m(ks('M12 4v5', 2), r(5.500, 2.500, 13, 19, 6.500))],
  ['touchpad', 'Dispositivos y red', 'shell: touchpad', m([ks('M3 15.500h18', 1.600), ks('M12 15.500v4', 1.600)], r(3, 4.500, 18, 15, 3.500))],
  ['teclado', 'Dispositivos y red', 'shell: teclado', m([ks('M6.500 10h.01M10 10h.01M14 10h.01M17.500 10h.01M6.500 14h.01M17.500 14h.01', 2.400), ks('M9.500 14h5', 2.400)], r(2, 5.500, 20, 13, 3.200))],
  ['terminal', 'Dispositivos y red', 'shell: terminal', m(ks('M7.500 9.500l3 2.500-3 2.500M12.500 15h4.500', 2.200), r(3, 4.500, 18, 15, 3.500))],
  ['pantalla-externa', 'Dispositivos y red', 'BookOS-New: pantallas', m(kr(2.500 - H, 7.500 - H, 13.500 + 2 * H, 10 + 2 * H, 2.600 + H), h(r(8.500, 3, 13, 9.500, 2.600))) + r(2.500, 7.500, 13.500, 10, 2.600) + s('M9.200 17.500v2.300M6.500 20.500h5.400')],
  // Avisos y personas
  ['informacion', 'Avisos y personas', 'heroicons information-circle', "<mask id=\"c-info-402\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><circle cx=\"12\" cy=\"7.2\" r=\"1.6\" fill=\"#000\"></circle><path d=\"M12 11.8v5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-info-402)\"><circle cx=\"12\" cy=\"12\" r=\"10.2\" fill=\"currentColor\"></circle></g>"],
  ['exclamacion', 'Avisos y personas', 'heroicons exclamation-circle', enCirculo([ks('M12 7v5.600', W), kc(12, 16.400, 1.500)])],
  ['aviso', 'Avisos y personas', 'heroicons exclamation-triangle · lucide alert-triangle', "<mask id=\"c-triangle-alert-403\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M12 9.2v4.4\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><circle cx=\"12\" cy=\"17.6\" r=\"1.5\" fill=\"#000\"></circle></mask><g mask=\"url(#c-triangle-alert-403)\"><path d=\"M12 4.2l8.6 15H3.4z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3.6\" stroke-linejoin=\"round\"></path></g>"],
  ['prohibido', 'Avisos y personas', 'heroicons no-symbol', cs(12, 12, 8.800) + s('M5.800 5.800l12.400 12.400')],
  ['usuario-simple', 'Avisos y personas', 'heroicons user', c(12, 8, 4) + f('M4.500 20.500c0-3.800 3.400-6.500 7.500-6.500s7.500 2.700 7.500 6.500c0 .6-.4 1-1 1h-13c-.6 0-1-.4-1-1z')],
  ['usuarios', 'Avisos y personas', 'shell: usuarios', m([kc(9, 8.500, 3.500 + H), kf('M2.500 20c0-3.400 2.900-5.800 6.500-5.800s6.500 2.400 6.500 5.800c0 .5-.4 1-1 1h-11c-.6 0-1-.5-1-1z'), ks('M2.500 20c0-3.400 2.900-5.800 6.500-5.800s6.500 2.400 6.500 5.800c0 .5-.4 1-1 1h-11c-.6 0-1-.5-1-1z', 2 * H)], h(c(16.100, 8, 3) + f('M10.500 18.600c0-3 2.500-5.100 5.600-5.100s5.600 2.100 5.600 5.100c0 .5-.4.900-.9.900h-9.400c-.5 0-.9-.4-.9-.9z'))) + c(9, 8.500, 3.500) + f('M2.500 20c0-3.400 2.900-5.800 6.500-5.800s6.500 2.400 6.500 5.800c0 .5-.4 1-1 1h-11c-.6 0-1-.5-1-1z')],
  ['reloj', 'Avisos y personas', 'heroicons clock', "<mask id=\"c-reloj-409\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M12 6.6v5.8l3.7 2.2\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-reloj-409)\"><circle cx=\"12\" cy=\"12\" r=\"10.2\" fill=\"currentColor\"></circle></g>"],
  ['idioma', 'Avisos y personas', 'heroicons language', m([kf('M4.500 3.500h11a2.500 2.500 0 0 1 2.500 2.500v6.500a2.500 2.500 0 0 1-2.500 2.500H9.300l-3.800 3.200v-3.200h-1A2.500 2.500 0 0 1 2 12.500V6a2.500 2.500 0 0 1 2.500-2.500z'), ks('M4.500 3.500h11a2.500 2.500 0 0 1 2.500 2.500v6.500a2.500 2.500 0 0 1-2.500 2.500H9.300l-3.800 3.200v-3.200h-1A2.500 2.500 0 0 1 2 12.500V6a2.500 2.500 0 0 1 2.500-2.500z', 2 * H)], h(f('M13 8.500h6.500A2.500 2.500 0 0 1 22 11v5.500a2.500 2.500 0 0 1-2.500 2.500h-.5v2.800L15.700 19H13a2.500 2.500 0 0 1-2.500-2.500V11A2.500 2.500 0 0 1 13 8.500z'))) + m(ks('M7.500 12.600l2.500-6.200 2.500 6.200M8.400 10.600h3.200', 1.800), f('M4.500 3.500h11a2.500 2.500 0 0 1 2.500 2.500v6.500a2.500 2.500 0 0 1-2.500 2.500H9.300l-3.800 3.200v-3.200h-1A2.500 2.500 0 0 1 2 12.500V6a2.500 2.500 0 0 1 2.500-2.500z'))],
  ['globo', 'Avisos y personas', 'heroicons globe-alt', "<mask id=\"c-globe-368\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M1 12h22\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><ellipse cx=\"12\" cy=\"12\" rx=\"4.6\" ry=\"11.2\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.9\"></ellipse></mask><g mask=\"url(#c-globe-368)\"><circle cx=\"12\" cy=\"12\" r=\"10.2\" fill=\"currentColor\"></circle></g>"],
  ['birrete', 'Avisos y personas', 'heroicons academic-cap', f('M12 3.500l10 5-10 5-10-5z') + f('M6 12.800l6 3 6-3V16c0 1.700-2.700 3.500-6 3.500S6 17.700 6 16z') + s('M20.500 9.300v5.200')],
  ['matraz', 'Avisos y personas', 'heroicons beaker', m(ks('M7.200 14.500h9.600', 1.700), f('M8.500 2.500h7a1 1 0 0 1 0 2H14.700v4.300l5.100 9A2.200 2.200 0 0 1 17.900 21H6.100a2.200 2.200 0 0 1-1.900-3.200l5.100-9V4.500H8.500a1 1 0 0 1 0-2z'))],
  ['herramientas', 'Avisos y personas', 'heroicons wrench-screwdriver', rot(45, m(kr(10.400, 1, 3.200, 5.500, 1.200), c(12, 6.500, 4.700)) + r(10.300, 9.500, 3.400, 12, 1.700))],
  ['pincel', 'Avisos y personas', 'heroicons paint-brush', f('M20.200 3.800a1.600 1.600 0 0 0-2.200 0L10.500 11l2.500 2.500 7.200-7.500a1.600 1.600 0 0 0 0-2.200z') + f('M9.200 12.600c-2 0-3.700 1.600-3.700 3.600 0 1.100-.5 1.800-1.500 2.400 2.800 1.400 7.700.9 8-3.100z')],
  // Texto y entrada
  ['alinear-izquierda', 'Texto y entrada', 'notas: left', s('M4 6.500h16M4 11h10M4 15.500h16M4 20h10', 2.200)],
  ['alinear-centro', 'Texto y entrada', 'notas: center', s('M4 6.500h16M7 11h10M4 15.500h16M7 20h10', 2.200)],
  ['alinear-derecha', 'Texto y entrada', 'notas: right', s('M4 6.500h16M10 11h10M4 15.500h16M10 20h10', 2.200)],
  ['tachado', 'Texto y entrada', 'shell: tachado', s('M4.500 12h15') + s('M16.500 7.500c-.6-1.600-2.300-2.500-4.500-2.500-2.700 0-4.500 1.300-4.500 3.200 0 1.300.8 2.200 2.300 2.800M12.500 12c2.600.7 4.200 1.700 4.200 3.800 0 2-2 3.200-4.700 3.200-2.300 0-4.200-.9-4.800-2.700', 2.200)],
  ['tecla-cmd', 'Texto y entrada', 'shell: tecla-cmd', s('M9 9V6.500A2.500 2.500 0 1 0 6.500 9H9m0 0h6m0 0V6.500A2.500 2.500 0 1 1 17.500 9H15m0 0v6m0 0v2.500a2.500 2.500 0 1 0 2.500-2.500H15m0 0H9m0 0v2.500a2.500 2.500 0 1 1-2.500-2.500H9m0 0V9', 2.200)],
  ['tecla-ctrl', 'Texto y entrada', 'shell: tecla-ctrl', s('M5 15.500l7-7 7 7')],
  ['tecla-alt', 'Texto y entrada', 'shell: tecla-alt', s('M3.500 7H8l6 10h6.500M14 7h6.500')],
  ['tecla-supr', 'Texto y entrada', 'shell: tecla-supr', flipX(m(ks('M12 9.500l5 5M17 9.500l-5 5'), f('M9.200 5.500h8.800a2.500 2.500 0 0 1 2.500 2.500v8a2.500 2.500 0 0 1-2.500 2.500H9.200a2.500 2.500 0 0 1-1.900-.9L3.200 12.900a1.300 1.300 0 0 1 0-1.700l4.100-4.800a2.500 2.500 0 0 1 1.900-.9z')))],
  ['mayusculas', 'Texto y entrada', 'shell: mayus', fr('M12 3.500l8.500 8.500h-4.500v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-7H3.500z')],
  ['bloq-mayusculas', 'Texto y entrada', 'shell: mayus-fija', `<g transform="translate(1.200 -0.900) scale(0.900)">${fr('M12 3.500l8.500 8.500h-4.500v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-7H3.500z')}</g>` + s('M7.800 21.300h8.400')],
  ['intro', 'Texto y entrada', 'shell: intro', s('M19.500 5.500v6a3 3 0 0 1-3 3H5M9 10.500l-4 4 4 4')],
  ['resaltador', 'Texto y entrada', 'lucide highlighter', f('M15.300 3.300a1.600 1.600 0 0 1 2.300 0l3.100 3.100a1.600 1.600 0 0 1 0 2.300L13 16.300 7.700 11z') + f('M6.800 12l5.200 5.200-1.600 1.600H7l-1.300-1.300 1.100-1.300z') + s('M3.500 20.500h6')],
  // Tiempo
  ['alarma', 'Tiempo', 'reloj: alarm', "<mask id=\"c-alarm-clock-378\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M12 8.6v4.8l2.8 1.9\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-alarm-clock-378)\"><circle cx=\"12\" cy=\"13\" r=\"8.8\" fill=\"currentColor\"></circle></g><path d=\"M2.3 6l3.2-3M21.7 6l-3.2-3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['cronometro', 'Tiempo', 'reloj: stopwatch', cs(12, 13.500, 7.500) + s('M12 13.500l2.500-3') + s('M9.500 3h5M12 3v3')],
  ['temporizador', 'Tiempo', 'reloj: timer', "<path d=\"M5.5 2.6h13M5.5 21.4h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M7 5.2h10c0 3.2-1.6 5-3.6 6.8 2 1.8 3.6 3.6 3.6 6.8H7c0-3.2 1.6-5 3.6-6.8C8.6 10.2 7 8.4 7 5.2z\" fill=\"currentColor\"></path>"],
  ['historial', 'Tiempo', 'calculadora: historial', s('M3.500 12a8.500 8.500 0 1 1 2.500 6M3.500 6v6h6') + s('M12 7.500V12l3 2')],
  // Extras
  ['calculadora', 'Extras', 'calculadora', m([kr(8, 6, 8, 4, 1.200), kc(9, 13.500, 1), kc(12, 13.500, 1), kc(15, 13.500, 1), kc(9, 17, 1), kc(12, 17, 1), kc(15, 17, 1)], r(5, 3, 14, 18, 3.500))],
  ['expulsar', 'Extras', 'explorador: eject', f('M12 4.500l8 9.500H4z') + r(4.500, 16.500, 15, 3, 1.500)],
  ['cafe', 'Extras', 'shell: emoji-coffee', f('M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z') + s('M17 10.500h1.500a2.500 2.500 0 0 1 0 5H17', 2.200) + s('M8 3.500v2.500M12 3.500v2.500', 2)],
  ['hoja', 'Extras', 'shell: emoji-leaf', m(ks('M8 17c2.500-3 5-5.500 8.500-8.500', 1.700), f('M20.500 3.500C12 3.500 5 7 5 14c0 1.600.4 3 1.100 4.100L3.500 20.600l1.100 1.100 2.600-2.500c1.100.700 2.500 1 4 1 6.800 0 9.300-7.300 9.300-16.700z'))],
  ['bombilla', 'Extras', 'shell: emoji-lightbulb', f('M12 2.500a6.500 6.500 0 0 0-3.800 11.800c.5.400.8 1 .8 1.700v.5h6V16c0-.7.3-1.300.8-1.700A6.500 6.500 0 0 0 12 2.500z') + r(9.500, 18, 5, 2.500, 1.250)],
  ['bandera', 'Extras', 'shell: emoji-flag', s('M5.500 3.500v17') + f('M5.500 4.500h12.700a.8.8 0 0 1 .6 1.300L16 9l2.800 3.200a.8.8 0 0 1-.6 1.300H5.500z')],
  ['trofeo', 'Extras', 'shell: emoji-trophy', f('M6.500 3h11v6.500a5.500 5.500 0 0 1-11 0z') + s('M6.500 5.200H5a2.200 2.200 0 0 0 0 4.400h1.600M17.500 5.200H19a2.200 2.200 0 0 1 0 4.400h-1.600') + r(10.800, 14, 2.400, 4.500, .6) + r(7.500, 18, 9, 3, 1.400)],
  ['sonrisa', 'Extras', 'shell: emoji-smile', enCirculo([kc(8.800, 9.800, 1.400), kc(15.200, 9.800, 1.400), ks('M8 14.200c.9 1.600 2.300 2.500 4 2.500s3.100-.9 4-2.500', W)])],
  ['latido', 'Extras', 'shell: emoji-heart', m(ks('M5 12h3.500l1.500-3 3 6 1.500-3H19', 1.800), f(corazon))],
  ['girar-izquierda', 'Extras', 'visor: rotar-izquierda', flipX(s('M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 4v4.500H15'))],
  ['voltear', 'Extras', 'visor: horizontal', s('M12 3.500v17') + f('M9 7L3.500 17H9z') + h(f('M15 7l5.500 10H15z'))],
  // GPU rehecha: tarjeta con ventilador y rejilla en el mismo cuerpo; la chapa suelta se leía como otra pieza
  // Comunicación
  // Macizos del lienzo «Iconos del panel de Ajustes» (Interior, «Identifican algo»), traídos tal cual.
  ['notas', 'Archivos y lugares', 'lienzo Ajustes: Notas', "<mask id=\"c-notepad-text-375\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M8 2v3.2M16 2v3.2\" fill=\"none\" stroke=\"#000\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M7.6 12h8.8M7.6 16.6h5.4\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-notepad-text-375)\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"19.2\" rx=\"4.8\" fill=\"currentColor\"></rect></g><path d=\"M8 1.9v2.7M16 1.9v2.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['comprimido', 'Archivos y lugares', 'lienzo Ajustes: Comprimido', "<rect x=\"1.8\" y=\"2.8\" width=\"20.4\" height=\"5.6\" rx=\"2.4\" fill=\"currentColor\"></rect><mask id=\"c-archive-376\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M9.8 13.8h4.4\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-archive-376)\"><path d=\"M3.2 10.2h17.6v6.6a4.5 4.5 0 0 1-4.5 4.5H7.7a4.5 4.5 0 0 1-4.5-4.5z\" fill=\"currentColor\"></path></g>"],
  ['diagnostico', 'Sistema y estado', 'lienzo Ajustes: Diagnóstico', "<mask id=\"c-maintanance-400\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M0 12.5h6.5l3-5.5 4.5 10 2.5-4.5H24\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-maintanance-400)\"><rect x=\"1.5\" y=\"2\" width=\"21\" height=\"20\" rx=\"5.5\" fill=\"currentColor\"></rect></g>"],
  ['limpieza', 'Sistema y estado', 'lienzo Ajustes: Limpieza', "<path d=\"M12 2.8v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><rect x=\"5\" y=\"8.6\" width=\"14\" height=\"4.8\" rx=\"2.2\" fill=\"currentColor\"></rect><mask id=\"c-limpiar-418\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M9.8 18.8v5M14.2 18.8v5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-limpiar-418)\"><path d=\"M5.4 15h13.2l1.7 5.3a1.5 1.5 0 0 1-1.4 1.9H5.1a1.5 1.5 0 0 1-1.4-1.9z\" fill=\"currentColor\"></path></g>"],
  ['accesibilidad', 'Avisos y personas', 'lienzo Ajustes: Accesibilidad', "<mask id=\"c-accesibility-401\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><circle cx=\"12\" cy=\"6.5\" r=\"2\" fill=\"#000\"></circle><path d=\"M6.8 10.6h10.4\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M12 11v3M12 13.6l-2.2 4.2M12 13.6l2.2 4.2\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-accesibility-401)\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"currentColor\"></circle></g>"],
  ['control-tactil', 'Dispositivos y red', 'lienzo Ajustes: Control táctil', "<rect x=\"8.3\" y=\"8.8\" width=\"7.4\" height=\"13.8\" rx=\"3.7\" fill=\"currentColor\"></rect><g opacity=\"0.5\"><path d=\"M4.6 12.6a8 8 0 1 1 14.8 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></g>"],
  ['sin-sonido', 'Medios', 'lienzo Ajustes: Sin sonido', "<path d=\"M3 9.2c0-.7.5-1.2 1.2-1.2H7l4.4-3.9c.6-.5 1.6-.1 1.6.7v14.4c0 .8-1 1.2-1.6.7L7 16H4.2c-.7 0-1.2-.5-1.2-1.2z\" fill=\"currentColor\"></path><path d=\"M16.4 9.4l5.2 5.2M21.6 9.4l-5.2 5.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  // Huecos que pide el inventario de apps (Icons/INVENTARIO-ICONOS.md, partes 4 y 5).
  ['captura', 'Acciones', 'shell: captura · applets-screenshooter', s('M3.500 8V6.500a3 3 0 0 1 3-3H8M16 3.500h1.500a3 3 0 0 1 3 3V8M20.500 16v1.500a3 3 0 0 1-3 3H16M8 20.500H6.500a3 3 0 0 1-3-3V16') + r(8, 8, 8, 8, 2)],
  ['fijar', 'Acciones', 'shell: fijar / anclado', fr('M9 3h6a.8.8 0 0 1 .6 1.300L14.500 6.500v4l3 3v1.500h-11v-1.500l3-3v-4L8.400 4.300A.8.8 0 0 1 9 3z') + s('M12 15.500v5')],
  ['guardar', 'Archivos y lugares', 'shell: guardar · save-btn', m([kr(7.500, 3.500, 9, 5, 1.200), kc(12, 15, 2.600)], r(3.500, 3, 17, 18, 3.500))],
  ['ordenar', 'Acciones', 'shell: ordenar', s('M7 4v16M3.500 16.500L7 20l3.500-3.500M17 20V4M13.500 7.500L17 4l3.500 3.500')],
  ['filtro', 'Acciones', 'monitor: filtros', fr('M4.300 4.500h15.400a.8.8 0 0 1 .6 1.300L14.300 13.500v5.300l-4.600 2.200v-7.500L3.700 5.800a.8.8 0 0 1 .6-1.300z')],
  ['velocimetro', 'Sistema y estado', 'perfil-rendimiento · speedometer', s('M3.800 17.500a8.200 8.200 0 1 1 16.400 0') + s('M12 15.500l3.800-5') + c(12, 15.500, 2)],
  ['dividir', 'Navegación', 'explorador: split', m(ks('M12 2v20', 1.900), r(2.500, 4, 19, 16, 3))],
  ['escritorios', 'Navegación', 'BookOS-New: escritorios · vista-anadir', m([kr(2.500 - H, 9 - H, 13 + 2 * H, 10.500 + 2 * H, 2.200 + H)], h(r(8.500, 4.500, 13, 10.500, 2.200))) + r(2.500, 9, 13, 10.500, 2.200)],
  ['ayuda', 'Avisos y personas', 'propio: interrogación', enCirculo([ks('M9.400 9.400a2.700 2.700 0 1 1 3.800 2.500c-.8.400-1.200 1-1.200 1.800v.5', 2.300), kc(12, 17.300, 1.400)])],
  ['emergencia', 'Salud', 'ajustes: emergency', s('M12 4v16M5.100 8l13.800 8M5.100 16l13.800-8')],
  ['nube-subir', 'Dispositivos y red', 'propio', m(ks('M12 17v-5.500M9.600 13.800L12 11.400l2.400 2.400', 1.900), f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z'))],
  ['nube-bajar', 'Dispositivos y red', 'propio', m(ks('M12 11v5.500M9.600 14.100L12 16.500l2.400-2.400', 1.900), f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z'))],
  ['saltar-adelante', 'Medios', 'explorador: salto-adelante-5', s('M12 4.500a7.500 7.500 0 1 0 7.500 7.500M9.800 2.300L12 4.500 9.800 6.700') + sf('M13.700 8.800h-3.100l-.4 3c.4-.3.9-.4 1.500-.4a1.900 1.900 0 0 1 0 3.800c-.7 0-1.300-.3-1.700-.8')],
  ['saltar-atras', 'Medios', 'explorador: salto-atras-5', flipX(s('M12 4.500a7.500 7.500 0 1 0 7.500 7.500M9.800 2.300L12 4.500 9.800 6.700')) + sf('M13.700 8.800h-3.100l-.4 3c.4-.3.9-.4 1.500-.4a1.900 1.900 0 0 1 0 3.800c-.7 0-1.300-.3-1.700-.8')],
  ['comodidad-visual', 'Sistema y estado', 'controlstation: eye-comfort', m(kc(18.200, 6, 4.800), m(kc(10.800, 12, 2.700), f(ojo))) + m(kc(20.300, 4.500, 2.500), c(18.200, 6, 3.300))],
  ['mantener-pantalla', 'Sistema y estado', 'controlstation: keep-screen-on', m([ks('M6.800 10c1.400-2 3.200-3 5.200-3s3.800 1 5.200 3c-1.400 2-3.200 3-5.200 3s-3.800-1-5.200-3z', 1.600), kc(12, 10, 1.300)], r(2.500, 3.500, 19, 13, 3)) + s('M12 17v2.800M8.500 20.500h7')],
  ['compartir-cerca', 'Dispositivos y red', 'controlstation: nearby-share', m(kr(5.800, 16, 4.400, 1.600, .8), r(3.500, 3, 9, 18, 2.600)) + s('M15.500 9a4.200 4.200 0 0 1 0 6M18.500 6.300a8 8 0 0 1 0 11.400')],
  ['punto-acceso', 'Dispositivos y red', 'network-wireless-hotspot', c(12, 13, 2.200) + s('M12 15.500v5.500M8.300 9.300a5.200 5.200 0 0 1 7.400 0M5.500 6.500a9.200 9.200 0 0 1 13 0')],
  ['casco', 'Medios', 'shell sólido: casco · audio-headset', s('M4.700 14v-2a7.300 7.300 0 0 1 14.600 0v2') + r(3.500, 12.500, 4.600, 7, 2.200) + r(15.900, 12.500, 4.600, 7, 2.200) + sf('M18.200 19.500c0 1.300-1.200 2-2.700 2H13.500') + c(12.700, 21.500, 1.100)],
  ['brillo-teclado', 'Dispositivos y red', 'input-keyboard-brightness', m([kc(6.500, 14.200, .9), kc(9.500, 14.200, .9), kc(12.500, 14.200, .9), kc(15.500, 14.200, .9), kc(17.500, 17.200, .9), kc(6.500, 17.200, .9), ks('M9.500 17.200h5', 1.800)], r(2.500, 11, 19, 10, 2.800)) + c(12, 6.200, 2.200) + s('M12 2.400h.01M7.800 3.600h.01M16.200 3.600h.01M6.300 7.400h.01M17.700 7.400h.01')],
  ['dormir', 'Sistema y estado', 'shell: dormir / hibernar', m(kc(17, 8, 6.200), c(11, 13.500, 8)) + sf('M15.500 3h3.500l-3.500 4.200h3.500')],
  ['caracteres', 'Texto y entrada', 'bloc de notas: caracteres', m(ks('M8.200 16.500L12 7l3.800 9.500M9.400 13.500h5.200', 2), r(2.500, 2.500, 19, 19, 4.500))],
  ['salud', 'Salud', 'ajustes: health', m(ks('M12 9.200v6M9 12.200h6', 2.200), f(corazon))],
  ['consejos', 'Extras', 'ajustes: tips', f('M12 6a5.200 5.200 0 0 0-3.100 9.400c.4.300.7.800.7 1.400v.4h4.800v-.4c0-.6.3-1.100.7-1.400A5.200 5.200 0 0 0 12 6z') + r(9.900, 18.800, 4.200, 2.200, 1.100) + s('M12 2.200v.9M6.200 4.400l.6.6M17.800 4.400l-.6.6M4 10.200h.9M19.100 10.200h.9')],
  ['optimizado', 'Sistema y estado', 'ajustes: optimized', s('M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.800 3.400v3.700h-3.700') + fr('M12.900 7.500l-3.500 5h2.400l-.8 3.700 3.600-5.100h-2.400z')],
  ['dispositivos-conectados', 'Dispositivos y red', 'lienzo Ajustes: Dispositivos conectados', "<mask id=\"c-connected-78\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><rect x=\"11.8\" y=\"6.8\" width=\"14\" height=\"18\" rx=\"5\" fill=\"#000\"></rect></mask><g mask=\"url(#c-connected-78)\"><rect x=\"1\" y=\"3\" width=\"18.5\" height=\"14.5\" rx=\"4.5\" fill=\"currentColor\"></rect></g><rect x=\"14\" y=\"9\" width=\"9\" height=\"13\" rx=\"3.2\" fill=\"currentColor\"></rect>"],
  ['mensaje', 'Comunicación', 'propio', f('M12 3.500c-5 0-9 3.300-9 7.500 0 2.300 1.200 4.400 3.200 5.800l-.7 3.100c-.1.600.5 1 1 .7l3.600-2.100c.6.100 1.200.200 1.900.200 5 0 9-3.400 9-7.700S17 3.500 12 3.500z')],
  ['mensaje-texto', 'Comunicación', 'propio', m([ks('M8 9.500h8', 1.600), ks('M8 13h5', 1.600)], f('M12 3.500c-5 0-9 3.300-9 7.500 0 2.300 1.200 4.400 3.200 5.800l-.7 3.100c-.1.600.5 1 1 .7l3.600-2.100c.6.100 1.200.200 1.900.200 5 0 9-3.400 9-7.700S17 3.500 12 3.500z'))],
  ['correo', 'Comunicación', 'propio', "<mask id=\"c-mail-369\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><path d=\"M5.6 8.8l5 3.9a2.3 2.3 0 0 0 2.8 0l5-3.9\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></mask><g mask=\"url(#c-mail-369)\"><rect x=\"1.5\" y=\"3.8\" width=\"21\" height=\"16.4\" rx=\"5\" fill=\"currentColor\"></rect></g>"],
  ['telefono', 'Comunicación', 'propio', f('M7.200 3.300c.6-.2 1.200.1 1.500.6l1.700 3.200c.3.6.2 1.200-.3 1.600L8.700 9.900c.9 2 2.500 3.600 4.500 4.500l1.200-1.400c.4-.5 1-.6 1.600-.3l3.200 1.700c.5.3.8.9.6 1.500l-.6 2.200c-.3.900-1.100 1.500-2 1.400C9.900 19.100 4.900 14.100 4.500 7.100c0-.9.5-1.700 1.400-2z')],
  ['enviar', 'Comunicación', 'propio', m(ks('M10.700 13.300l5-5', 1.600), f('M20.600 3.400c.4.3.5.9.3 1.400l-6.300 15.300c-.3.8-1.400.8-1.800 0l-2.400-5.200-5.200-2.400c-.8-.4-.7-1.500 0-1.800L19.300 3.100c.5-.2 1-.1 1.300.3z'))],
  ['adjunto', 'Comunicación', 'propio', escala(.880, s('M15.500 7.500l-6.700 6.700a2 2 0 0 0 2.800 2.800l7-7a4 4 0 0 0-5.700-5.700l-7 7a6 6 0 0 0 8.500 8.500l5.300-5.300'))],
  ['arroba', 'Comunicación', 'propio', s('M15.500 12a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0zM15.500 12v1.500a2.500 2.500 0 0 0 5 0V12a8.500 8.500 0 1 0-3.400 6.800')],
  ['antena', 'Comunicación', 'propio', c(12, 12, 2.200) + s('M8.800 8.800A4.500 4.500 0 0 0 8.800 15.200M15.200 8.800A4.500 4.500 0 0 1 15.200 15.200M6 6A8.500 8.500 0 0 0 6 18M18 6A8.500 8.500 0 0 1 18 18')],
  // Tiempo atmosférico
  ['sol-nube', 'Tiempo atmosférico', 'propio', m(`<g transform="translate(3.500 3.400) scale(.820)">${ks('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z', 3.400)}</g>`, c(9, 9, 3.200) + s('M9 4.400v-1.200M4.400 9H3.200M5.700 5.700l-.8-.8M12.300 5.700l.8-.8')) + `<g transform="translate(3.500 3.400) scale(.820)">${f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z')}</g>`],
  ['nube-lluvia', 'Tiempo atmosférico', 'propio', `<g transform="translate(1.800 -.900) scale(.850)">${f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z')}</g>` + s('M8 18.500l-1 2M12 18.500l-1 2M16 18.500l-1 2')],
  ['nube-nieve', 'Tiempo atmosférico', 'propio', `<g transform="translate(1.800 -.900) scale(.850)">${f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z')}</g>` + c(8, 19.500, 1.300) + c(12, 19.500, 1.300) + c(16, 19.500, 1.300)],
  ['nube-tormenta', 'Tiempo atmosférico', 'propio', m(ks('M13.200 13l-3.600 4.800h2.600l-1 2.800 3.900-4.900h-2.600l1.200-2.700z', 3.200), `<g transform="translate(1.800 -.900) scale(.850)">${f('M7 19a4.500 4.500 0 0 1-.5-9 5.500 5.500 0 0 1 10.700-1A4.600 4.600 0 0 1 17.500 19z')}</g>`) + fr('M13.200 13l-3.600 4.800h2.600l-1 2.800 3.900-4.900h-2.600l1.200-2.700z')],
  ['copo', 'Tiempo atmosférico', 'propio', s('M12 3.200v17.600M4.400 7.600l15.200 8.800M4.400 16.400l15.200-8.800') + sf('M14.00 5.40L12.00 7.40L10.00 5.40M7.28 6.97L8.02 9.70L5.28 10.43M5.28 13.57L8.02 14.30L7.28 17.03M10.00 18.60L12.00 16.60L14.00 18.60M16.72 17.03L15.98 14.30L18.72 13.57M18.72 10.43L15.98 9.70L16.72 6.97')],
  ['viento', 'Tiempo atmosférico', 'propio', s('M3 9h11a3 3 0 1 0-3-3M3 15h14.500a3 3 0 1 1-3 3M3 12h7')],
  ['gota', 'Tiempo atmosférico', 'propio', f('M12 3.200c.3 0 .6.1.8.4 2.800 3.500 5.700 7.100 5.700 10.400a6.500 6.500 0 0 1-13 0c0-3.300 2.900-6.900 5.700-10.400.2-.3.5-.4.8-.4z')],
  ['llama', 'Tiempo atmosférico', 'propio', m(kf('M12 12.300c1.100 1.700 2.700 2.700 2.700 4.500a2.700 2.700 0 0 1-5.400 0c0-1.800 1.600-2.800 2.700-4.500z'), f('M12 2.800c1.100 3.300 6.300 5.800 6.300 11.500a6.300 6.300 0 0 1-12.600 0c0-3.600 2.400-5.700 3.700-7.500.3 1.700 1 2.800 1.900 3.100.2-2.400-.1-4.800.7-7.100z'))],
  ['arbol', 'Tiempo atmosférico', 'propio', fr('M12 3l5.500 7h-2.300l3.800 5.300H13.300V20.500h-2.600V15.300H5l3.800-5.300H6.500z')],
  // Transporte y lugares
  ['coche', 'Transporte y lugares', 'propio', m([kf('M7.400 10h9.200l-1.100-3.300a1 1 0 0 0-.9-.7H9.400a1 1 0 0 0-.9.7z'), kc(7, 13.800, 1.400), kc(17, 13.800, 1.400)], f('M6.400 6.200A2.500 2.500 0 0 1 8.700 4.500h6.600a2.500 2.500 0 0 1 2.300 1.700L19 10.300c1.200.4 2 1.500 2 2.800V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3.900c0-1.300.8-2.400 2-2.800z')) + r(4.500, 17, 3.200, 3.200, 1.200) + r(16.300, 17, 3.200, 3.200, 1.200)],
  ['autobus', 'Transporte y lugares', 'propio', m([kr(6.500, 5.500, 11, 6, 1.200), kc(8, 15, 1.300), kc(16, 15, 1.300)], r(4, 2.500, 16, 16.500, 3.500)) + r(6, 18.500, 3, 3, 1) + r(15, 18.500, 3, 3, 1)],
  // Bicicleta entera en F: a 2,4 los tubos cruzaban el hueco de las ruedas y se leía como una mancha (probado r 3,3 y 3,6).
  ['bicicleta', 'Transporte y lugares', 'propio', `<circle cx="6.800" cy="15.300" r="3.900" fill="none" stroke="${K}" stroke-width="${F}"/><circle cx="17.200" cy="15.300" r="3.900" fill="none" stroke="${K}" stroke-width="${F}"/>` + sf('M6.800 15.300L9.800 8.800h5.400M6.800 15.300h5L15.200 8.800l2 6.500M11.800 15.300L9.800 8.800M8.300 7h3M15.200 8.800l-.5-2h1.800') + c(11.800, 15.300, 1.300)],
  ['mapa', 'Transporte y lugares', 'propio', m(ks('M9 1v22M15 1v22', 1.600), f('M3 6.200c0-.4.2-.7.6-.9l4.800-2.100c.4-.2.8-.2 1.200 0l4.800 2.100 4.300-1.900c.7-.3 1.300.2 1.300.9v11.400c0 .4-.2.7-.6.9l-4.800 2.100c-.4.2-.8.2-1.200 0l-4.800-2.100-4.300 1.900c-.7.3-1.300-.2-1.300-.9z'))],
  ['brujula', 'Transporte y lugares', 'propio', enCirculo(kf('M12 5.500l2.800 6.500L12 18.500 9.200 12z')) ],
  ['edificio', 'Transporte y lugares', 'propio', m([kr(6.500, 6, 1.800, 1.800, .5), kr(9.700, 6, 1.800, 1.800, .5), kr(6.500, 10, 1.800, 1.800, .5), kr(9.700, 10, 1.800, 1.800, .5), kr(6.500, 14, 1.800, 1.800, .5), kr(9.700, 14, 1.800, 1.800, .5)], r(4, 3, 10.500, 18, 2.200)) + m([kr(17.200, 12, 1.800, 1.800, .5), kr(17.200, 15.600, 1.800, 1.800, .5)], r(15.900, 9, 4.600, 12, 1.600))],
  // Comercio
  ['carrito', 'Comercio', 'propio', s('M3.400 4h1c.7 0 1.300.5 1.500 1.200l2.300 9.800') + f('M6.400 7h13.800a.8.8 0 0 1 .8 1l-1.600 6c-.2.7-.8 1.100-1.500 1.100H8.200z') + c(9.500, 19, 1.800) + c(17, 19, 1.800)],
  ['tarjeta', 'Comercio', 'propio', m([kr(2, 8.300, 20, 2.400, 0), ks('M6 15h4', 1.600)], r(2.500, 5, 19, 14, 3))],
  ['regalo', 'Comercio', 'propio', m(ks('M12 6v15', 1.600), r(3.500, 11, 17, 9.500, 2.500) + r(2.500, 7.500, 19, 3.800, 1.600)) + f('M11.400 7C9.800 3.800 6.600 3 6.200 4.800c-.3 1.400 1.600 2.200 5.200 2.200zM12.600 7c1.600-3.200 4.800-4 5.200-2.200.3 1.400-1.600 2.200-5.200 2.200z')],
  ['euro', 'Comercio', 'propio', s('M17.800 7.200A6.600 6.600 0 1 0 17.800 16.800M5.300 9.900h6.200M5.300 14.100h6.200')],
  // Salud
  ['cruz-medica', 'Salud', 'propio', f('M10.200 3h3.600A1.200 1.200 0 0 1 15 4.200V9h4.800A1.200 1.200 0 0 1 21 10.200v3.600a1.200 1.200 0 0 1-1.200 1.200H15v4.800a1.200 1.200 0 0 1-1.200 1.200h-3.600A1.200 1.200 0 0 1 9 19.800V15H4.200A1.200 1.200 0 0 1 3 13.800v-3.600A1.200 1.200 0 0 1 4.200 9H9V4.200A1.200 1.200 0 0 1 10.200 3z')],
  ['pastilla', 'Salud', 'propio', rot(45, m(ks('M7.500 12h9', 1.600), r(7.500, 3, 9, 18, 4.500)))],
  // Objetos y dispositivos
  ['libro', 'Objetos', 'propio', m(ks('M12 6.300v13.400', 1.600), f('M3 5.200C3 4.500 3.500 4 4.200 4c3 0 5.600.7 7.800 2.200C14.200 4.700 16.800 4 19.800 4c.7 0 1.200.5 1.200 1.200v12.600c0 .7-.5 1.200-1.200 1.200-2.700 0-5 .6-7 1.900-.5.3-1.100.3-1.600 0-2-1.300-4.300-1.900-7-1.900-.7 0-1.200-.5-1.200-1.200z'))],
  ['tijeras', 'Objetos', 'propio', cs(6.500, 17, 2.800) + cs(17.500, 17, 2.800) + s('M8.600 15L18 4.500M15.400 15L6 4.500')],
  ['llave', 'Objetos', 'propio', "<mask id=\"c-llave-413\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><circle cx=\"7\" cy=\"12\" r=\"2\" fill=\"#000\"></circle></mask><g mask=\"url(#c-llave-413)\"><circle cx=\"7.8\" cy=\"12\" r=\"6.2\" fill=\"currentColor\"></circle><path d=\"M13 12h8M20.4 12v3.6M16.4 12v2.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></g>"],
  ['impresora', 'Objetos', 'propio', "<rect x=\"6.6\" y=\"1.8\" width=\"10.8\" height=\"5\" rx=\"1.8\" fill=\"currentColor\"></rect><mask id=\"c-impresora-421\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><rect x=\"-2\" y=\"-2\" width=\"28\" height=\"28\" fill=\"#fff\"></rect><rect x=\"5\" y=\"12.6\" width=\"14\" height=\"12\" rx=\"2.8\" fill=\"#000\"></rect><circle cx=\"18\" cy=\"10.8\" r=\"1.1\" fill=\"#000\"></circle></mask><g mask=\"url(#c-impresora-421)\"><rect x=\"1.6\" y=\"8\" width=\"20.8\" height=\"10.4\" rx=\"3.8\" fill=\"currentColor\"></rect></g><rect x=\"6.8\" y=\"14.4\" width=\"10.4\" height=\"7.8\" rx=\"2\" fill=\"currentColor\"></rect>"],
  ['portatil', 'Objetos', 'BookOS: Galaxy Book', "<rect x=\"3.4\" y=\"3.6\" width=\"17.2\" height=\"12.6\" rx=\"3.4\" fill=\"currentColor\"></rect><path d=\"M2 19.8h20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>"],
  ['televisor', 'Objetos', 'propio', r(2.500, 4, 19, 13, 3) + s('M8 20.500h8')],
  ['reloj-pulsera', 'Objetos', 'propio', m(ks('M12 9.500V12l1.800 1.200', 1.600), r(6.500, 6, 11, 12, 3.200)) + r(8.500, 2.500, 7, 3, 1) + r(8.500, 18.500, 7, 3, 1)],
  ['altavoz-equipo', 'Objetos', 'propio', m([kc(12, 15, 3.200), kc(12, 7.500, 1.400)], r(6, 2.500, 12, 19, 3.200)) + c(12, 15, 1.500)],
  ['buds', 'Objetos', 'BookOS: Buds', m(kc(7.500, 6.800, 1.100), c(6.800, 7.600, 3.800)) + f('M7.500 9.500h3v10.300a1.500 1.500 0 0 1-3 0z') + flipX(m(kc(7.500, 6.800, 1.100), c(6.800, 7.600, 3.800)) + f('M7.500 9.500h3v10.300a1.500 1.500 0 0 1-3 0z'))],
  ['mando', 'Objetos', 'propio', escala(.880, m([ks('M7.500 10.500v4M5.500 12.500h4', 1.600), kc(15.500, 11.500, 1.100), kc(17.800, 13.600, 1.100)], f('M7 7h10c2.800 0 4.500 2.300 5 5.500l.5 3.500c.3 2-1.700 3.300-3.200 2.200L16.500 16h-9l-2.800 2.200c-1.500 1.100-3.500-.2-3.200-2.200l.5-3.500C2.500 9.300 4.200 7 7 7z')))],
  ['proyectar', 'Objetos', 'propio', m(kf('M12 11.300l6.400 8.700H5.600z'), s('M7 16H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-1')) + fr('M12 14l3.300 4.600H8.700z')],
  ['codigo-qr', 'Objetos', 'propio', m(kr(5.300, 5.300, 2.400, 2.400, .6), r(3, 3, 7, 7, 2)) + m(kr(16.300, 5.300, 2.400, 2.400, .6), r(14, 3, 7, 7, 2)) + m(kr(5.300, 16.300, 2.400, 2.400, .6), r(3, 14, 7, 7, 2)) + r(14, 14, 3, 3, .8) + r(18, 18, 3, 3, .8) + r(18, 14, 3, 3, .8) + r(14, 18, 3, 3, .8)],
  // Formas
  ['circulo', 'Formas', 'propio', c(12, 12, 10)],
  ['cuadrado', 'Formas', 'propio', r(3, 3, 18, 18, 4)],
  ['triangulo', 'Formas', 'propio', fr('M12 3.800l8.800 15.600H3.200z')],
  ['rombo', 'Formas', 'propio', fr('M12 2.800l9.200 9.200L12 21.200 2.800 12z')],
  ['hexagono', 'Formas', 'propio', fr('M12 2.800l8 4.600v9.200L12 21.200l-8-4.600V7.400z')],
  ['capsula', 'Formas', 'propio', r(2.500, 7, 19, 10, 5)],
  // Formato de texto
  ['negrita', 'Texto y entrada', 'propio', s('M7 4.500h6a3.700 3.700 0 0 1 0 7.400H7zM7 11.900h7a3.800 3.800 0 0 1 0 7.600H7z')],
  ['cursiva', 'Texto y entrada', 'propio', s('M10 4.500h8M6 19.500h8M14.500 4.500l-5 15')],
  ['subrayado', 'Texto y entrada', 'propio', s('M7 4v6.500a5 5 0 0 0 10 0V4M5.500 20.500h13')],
  ['tamano-texto', 'Texto y entrada', 'propio', s('M3 7.500V5.500h10v2M8 5.500v13M6 18.500h4') + s('M14 12v-1.500h7V12M17.500 10.500v8M16 18.500h3')],
  ['tecla-tab', 'Texto y entrada', 'propio', s('M4 12h13M13 7.500l4.500 4.500-4.500 4.500M20.500 6v12')],
  ['tecla-esc', 'Texto y entrada', 'propio', s('M4 4h6M4 4v6M4 4l7 7') + s('M13 4.300a8 8 0 1 1-8.700 8.700')],
];

// Agrandado al tamaño de los macizos del lienzo de Ajustes. Medido a 96 px: lado mayor mediano
// 18,5 los nuestros frente a 21 los del lienzo, cobertura 25,9 % frente a 37,5 %. Se escala desde el
// centro sin compensar el trazo (2,4 pasa a 2,7, el peso del lienzo); el factor de cada uno es
// 1,135 o el que lo deja dentro de 1,2–22,8, calculado con medir.py sobre la versión sin agrandar.
const AGRANDAR = {"cerrar": 1.135, "mas": 1.135, "menos": 1.135, "comprobar": 1.135, "mas-circulo": 1.08, "acercar": 1.102, "alejar": 1.102, "editar": 1.135, "editar-cuadro": 1.102, "copiar": 1.135, "borrar-atras": 1.135, "descargar": 1.102, "subir": 1.135, "descargar-circulo": 1.08, "abrir-externo": 1.135, "compartir": 1.135, "ajustes-horizontal": 1.135, "ajustes-vertical": 1.135, "actualizar": 1.102, "deshacer": 1.102, "rehacer": 1.102, "archivar": 1.135, "mas-opciones": 1.135, "mas-opciones-vertical": 1.135, "menu": 1.135, "seleccionar": 1.135, "cursor": 1.102, "girar": 1.135, "cargando": 1.059, "recortar": 1.059, "salir": 1.135, "mano": 1.08, "flecha-arriba": 1.135, "flecha-abajo": 1.135, "flecha-izquierda": 1.135, "flecha-derecha": 1.135, "flecha-diagonal": 1.135, "chevron-derecha": 1.135, "chevron-izquierda": 1.135, "chevron-abajo": 1.135, "chevron-arriba": 1.135, "intercambiar": 1.135, "arriba-abajo": 1.135, "expandir": 1.135, "contraer": 1.135, "inicio": 1.135, "ventana-cerrar": 1.135, "ventana-minimizar": 1.135, "ventana-maximizar": 1.135, "ventana-restaurar": 1.135, "carpeta-abierta": 1.059, "pelicula": 1.135, "discos": 1.135, "ventana": 1.135, "tabla": 1.135, "columnas": 1.135, "lista": 1.135, "lista-numerada": 1.102, "lista-cola": 1.135, "lista-tareas": 1.135, "apilar": 1.135, "cuadricula": 1.135, "servidor": 1.135, "paleta": 1.135, "codigo": 1.102, "pieza": 1.135, "bolsa": 1.059, "marcador": 1.135, "maletin": 1.135, "etiqueta": 1.135, "biblioteca": 1.135, "reproducir": 1.135, "pausa": 1.135, "parar": 1.135, "siguiente": 1.135, "anterior": 1.135, "avance-rapido": 1.135, "retroceso-rapido": 1.135, "corazon": 1.135, "corazon-contorno": 1.08, "estrella": 1.135, "aleatorio": 1.102, "repetir": 1.102, "grafico-barras": 1.135, "rayo-tachado": 1.059, "campana-alerta": 1.059, "nube": 1.029, "senal": 1.135, "encendido": 1.102, "brillo-bajo": 1.08, "cohete": 1.135, "balanza": 1.102, "red": 1.102, "termometro": 1.059, "contraste": 1.08, "avion": 1.135, "raton": 1.135, "touchpad": 1.135, "teclado": 1.08, "terminal": 1.135, "exclamacion": 1.08, "prohibido": 1.08, "usuario-simple": 1.135, "birrete": 1.08, "matraz": 1.135, "herramientas": 1.135, "pincel": 1.135, "alinear-izquierda": 1.135, "alinear-centro": 1.135, "alinear-derecha": 1.135, "tachado": 1.135, "tecla-cmd": 1.135, "tecla-ctrl": 1.135, "tecla-alt": 1.102, "tecla-supr": 1.135, "mayusculas": 1.135, "intro": 1.135, "resaltador": 1.102, "cronometro": 1.059, "historial": 1.102, "calculadora": 1.135, "expulsar": 1.135, "cafe": 1.059, "hoja": 1.102, "bombilla": 1.135, "bandera": 1.102, "sonrisa": 1.08, "latido": 1.135, "girar-izquierda": 1.135, "voltear": 1.102, "mensaje": 1.135, "mensaje-texto": 1.135, "telefono": 1.135, "enviar": 1.135, "adjunto": 1.102, "arroba": 1.102, "antena": 1.102, "sol-nube": 1.08, "nube-lluvia": 1.102, "nube-nieve": 1.135, "nube-tormenta": 1.135, "copo": 1.08, "viento": 1.059, "gota": 1.135, "llama": 1.135, "arbol": 1.08, "coche": 1.135, "autobus": 1.135, "bicicleta": 1.08, "mapa": 1.135, "brujula": 1.08, "edificio": 1.135, "carrito": 1.08, "tarjeta": 1.135, "regalo": 1.135, "cruz-medica": 1.135, "pastilla": 1.135, "libro": 1.135, "tijeras": 1.135, "televisor": 1.102, "reloj-pulsera": 1.135, "altavoz-equipo": 1.135, "mando": 1.135, "proyectar": 1.059, "codigo-qr": 1.135, "circulo": 1.08, "cuadrado": 1.135, "triangulo": 1.102, "rombo": 1.08, "hexagono": 1.08, "capsula": 1.135, "negrita": 1.135, "cursiva": 1.135, "subrayado": 1.102, "tamano-texto": 1.059, "tecla-tab": 1.102, "tecla-esc": 1.135, "euro": 1.135, "buds": 1.135, "usuarios": 1.102, "trofeo": 1.029, "captura": 1.102, "fijar": 1.08, "guardar": 1.135, "ordenar": 1.102, "filtro": 1.08, "velocimetro": 1.135, "dividir": 1.135, "escritorios": 1.135, "ayuda": 1.08, "emergencia": 1.135, "nube-subir": 1.029, "nube-bajar": 1.029, "idioma": 1.08, "mantener-pantalla": 1.102, "compartir-cerca": 1.059, "punto-acceso": 1.059, "dormir": 1.08, "salud": 1.135, "optimizado": 1.08, "caracteres": 1.135, "comodidad-visual": 1.135, "gpu": 1.08, "pantalla-externa": 1.102};
for (const e of nuevos) { const k = AGRANDAR[e[0]]; if (k) e[3] = `<g transform="translate(${(12 - 12 * k).toFixed(3)} ${(12 - 12 * k).toFixed(3)}) scale(${k})">${e[3]}</g>`; }

// ───────── Variantes (el sistema que da cantidad sin perder coherencia: cada una sale de su base)
// Dentro del círculo el glifo va a 0,55 y se recorta. Su trazo se sube a 3,3 para que, encogido,
// quede en F = 1,8: a 2,4 sin compensar salía a 1,3 y se veía más débil que el resto.
const negro = g => g.replace(/currentColor/g, '#000').replace(/stroke-width="2.4"/g, 'stroke-width="3.3"').replace(/stroke-width="1.8"/g, 'stroke-width="2.6"');
const VAR = {
  circulo: g => m(`<g transform="translate(5.400 5.400) scale(.550)">${negro(g)}</g>`, c(12, 12, 10)),
  tachado: g => slash(g),
  mas: g => insignia(g, 'M17.500 15.300v4.400M15.300 17.500h4.400'),
  comprobado: g => insignia(g, 'M15.400 17.600l1.400 1.400 2.700-2.900'),
};
const CON_VARIANTES = {
  circulo: ['estrella', 'corazon', 'rayo', 'engranaje', 'enlace', 'nube', 'ubicacion', 'candado', 'microfono', 'camara', 'video', 'musica', 'telefono', 'mensaje', 'correo', 'usuario-simple', 'reproducir', 'pausa', 'parar', 'siguiente', 'anterior', 'flecha-arriba', 'flecha-abajo', 'flecha-izquierda', 'flecha-derecha', 'chevron-derecha', 'chevron-izquierda', 'chevron-arriba', 'chevron-abajo', 'menos', 'marcador', 'etiqueta', 'gota', 'llama', 'cruz-medica', 'euro', 'luna', 'inicio', 'buscar', 'papelera', 'carpeta', 'documento', 'calendario', 'bolsa', 'carrito', 'coche', 'avion', 'hoja', 'bombilla', 'aviso'],
  // Fuera del tachado: teléfono y luna quedan sobre la diagonal y el corte se los come;
  // reloj tachado se confunde con «prohibido»; escudo y altavoz llevan
  // un recorte interior que la barra parte en trozos. Revisado en Chrome.
  tachado: ['video', 'camara', 'ubicacion', 'nube', 'enlace', 'corazon', 'estrella', 'marcador', 'candado', 'mensaje', 'correo', 'proyectar', 'pantalla-externa', 'teclado', 'tarjeta', 'documento', 'carpeta', 'calendario', ],
  // Sin carrito ni portátil: la insignia se come una rueda o deja una astilla de la base (visto a 240 px).
  mas: ['documento', 'usuario-simple', 'calendario', 'marcador', 'mensaje', 'correo', 'ubicacion', 'musica', 'lista', 'etiqueta', 'tarjeta', 'video', 'telefono', 'escritorio'],
  comprobado: ['documento', 'usuario-simple', 'calendario', 'carpeta', 'mensaje', 'correo', 'tarjeta', 'escritorio'],
};
const variantes = [];
for (const [tipo, bases] of Object.entries(CON_VARIANTES)) for (const b of bases) {
  const base = nuevos.find(x => x[0] === b);
  if (!base) throw new Error(`variante ${tipo} de un glifo que no existe: ${b}`);
  variantes.push([`${b}-${tipo}`, base[1], `variante «${tipo}» de ${b}`, VAR[tipo](base[3]), null, b]);
}

const ICONOS = [
  ...existentes.map(([n, cat, sub, g, st]) => ({ n, cat, sub, g, st, ex: true })),
  ...nuevos.map(([n, cat, sub, g, st]) => ({ n, cat, sub, g, st, ex: false })),
  ...variantes.map(([n, cat, sub, g, st, va]) => ({ n, cat, sub, g, ex: false, va })),
];
for (const i of ICONOS) { const v = ICONOS.filter(x => x.va === i.n).map(x => x.n); if (v.length) i.vars = v; }
if (typeof module !== 'undefined') module.exports = { ICONOS };
