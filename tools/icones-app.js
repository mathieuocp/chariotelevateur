#!/usr/bin/env node
// Icônes de l'application web (demande 284, les quatre formations) : assets/app/icone-192.png, icone-512.png,
// apple-touch-icon.png (180 px). Image = la machine de la formation, prise dans la vue 3D de l'accueil (#home-3d),
// détourée puis centrée sur le fond Nuit, dans la zone sûre d'une icône « maskable » (cercle de 80 %).
// Même script dans les quatre formations : il ne dépend que de l'accueil commun (.home-fig.live #home-3d) et de
// la balise <meta name="theme-color"> (couleur du fond).
// Usage : node tools/icones-app.js [--attente 6] [--largeur 1] [--centre 0.5]   (Playwright : NODE_PATH=$(npm root -g) si besoin)
// --largeur f : machine longue et mince (pont roulant) : seule la fraction f de sa largeur, autour de --centre (0 = gauche,
// 1 = droite), est mise à l'échelle de la zone sûre ; le reste (bouts de la poutre) déborde et sort du carré.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'app');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const WAIT = +arg('--attente', 6) * 1000;
const LARG = Math.min(1, Math.max(0.1, +arg('--largeur', 1)));
const CENTRE = Math.min(1, Math.max(0, +arg('--centre', 0.5)));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForSelector('.home-fig.live #home-3d', { timeout: 90000 });
  await p.waitForTimeout(WAIT);
  const res = await p.evaluate(async ({ LARG, CENTRE }) => {
    const src = document.querySelector('#home-3d');
    const meta = document.querySelector('meta[name="theme-color"]');
    const bg = (meta && meta.content) || '#12161c';
    // copie de l'image affichée, puis détourage : pixels différents du coin (fond) ou non transparents
    const w = src.width, h = src.height;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    const d = g.getImageData(0, 0, w, h).data;
    const k = [d[0], d[1], d[2], d[3]];
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const diff = Math.abs(d[i] - k[0]) + Math.abs(d[i + 1] - k[1]) + Math.abs(d[i + 2] - k[2]) + Math.abs(d[i + 3] - k[3]);
      if (diff > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 < 0) return { err: 'image vide' };
    // fond de l'image rendu transparent (couleur du coin), pour poser la machine sur le fond Nuit
    const cut = g.getImageData(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    for (let i = 0; i < cut.data.length; i += 4) {
      const diff = Math.abs(cut.data[i] - k[0]) + Math.abs(cut.data[i + 1] - k[1]) + Math.abs(cut.data[i + 2] - k[2]);
      if (k[3] > 200 && diff < 18) cut.data[i + 3] = 0;
    }
    const part = document.createElement('canvas'); part.width = cut.width; part.height = cut.height;
    part.getContext('2d').putImageData(cut, 0, 0);
    const out = {};
    for (const [name, size, fill] of [['icone-512', 512, 0.72], ['icone-192', 192, 0.72], ['apple-touch-icon', 180, 0.8]]) {
      const o = document.createElement('canvas'); o.width = o.height = size;
      const og = o.getContext('2d');
      og.fillStyle = bg; og.fillRect(0, 0, size, size);
      // halo discret derrière la machine (contraste sur le fond foncé)
      const r = og.createRadialGradient(size / 2, size * 0.55, 0, size / 2, size * 0.55, size * 0.5);
      r.addColorStop(0, 'rgba(120,185,217,.28)'); r.addColorStop(1, 'rgba(120,185,217,0)');
      og.fillStyle = r; og.fillRect(0, 0, size, size);
      const s = Math.min(size * fill / (part.width * LARG), size * fill / part.height);
      const dw = part.width * s, dh = part.height * s;
      og.imageSmoothingQuality = 'high';
      og.drawImage(part, size / 2 - dw * CENTRE, (size - dh) / 2, dw, dh);
      out[name] = o.toDataURL('image/png').split(',')[1];
    }
    return { out, box: [x0, y0, x1, y1], bg };
  }, { LARG, CENTRE });
  if (res.err) { console.error(res.err); process.exit(1); }
  for (const [n, b64] of Object.entries(res.out)) fs.writeFileSync(path.join(OUT, n + '.png'), Buffer.from(b64, 'base64'));
  console.log('Icônes écrites dans assets/app/ (fond ' + res.bg + ', machine ' + res.box.join(',') + ').');
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
