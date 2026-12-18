// Lee los SVG reales del panel, evalúa iconos.js y vuelca icons.json (+ SVG sueltos).
const fs = require('fs'), path = require('path');
const PANEL_DIR = '/home/eve/Descargas/BookOS/bookos-desktop/crates/bookos-shell/assets/iconos/panel';
const PANEL = {};
for (const f of fs.readdirSync(PANEL_DIR).filter(f => f.endsWith('.svg'))) {
  const n = f.slice(0, -4);
  let inner = fs.readFileSync(path.join(PANEL_DIR, f), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  inner = inner.replace(/#ffffff/g, 'currentColor').replace(/<mask[\s\S]*?<\/mask>/g, mk => mk.replace(/currentColor/g, '#ffffff')).replace(/id="(\w+)"/g, `id="p-${n}-$1"`).replace(/url\(#(\w+)\)/g, `url(#p-${n}-$1)`);
  PANEL[n] = inner;
}
const code = fs.readFileSync(path.join(__dirname, 'iconos.js'), 'utf8');
const ICONOS = new Function('PANEL', code + '; return ICONOS;')(PANEL);
fs.writeFileSync(path.join(__dirname, 'icons.json'), JSON.stringify(ICONOS));
const out = path.join(__dirname, '..', 'svg'); fs.mkdirSync(out, { recursive: true });
const wrap = g => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${g.replace(/currentColor/g, '#ffffff')}</svg>\n`;
let n = 0;
for (const i of ICONOS) {
  fs.writeFileSync(path.join(out, i.n + '.svg'), wrap(i.g)); n++;
  (i.st || []).forEach(([e, g]) => fs.writeFileSync(path.join(out, `${i.n}--${e.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '').toLowerCase()}.svg`), wrap(g)));
}
console.log(ICONOS.length, 'iconos,', ICONOS.filter(i => i.st).length, 'con estados');
