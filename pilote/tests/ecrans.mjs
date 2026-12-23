// Parcourt le module construit (pilote/site/) sur les formats de référence : rien ne dépasse, tout s'utilise.
//   node pilote/tests/ecrans.mjs [dossier des captures]
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'))); }
const SITE = path.join(path.dirname(fileURLToPath(import.meta.url)), '../site');
const SORTIE = process.argv[2] || path.join(SITE, '../tests/captures');
mkdirSync(SORTIE, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const serveur = createServer((q, r) => {
  const f = path.join(SITE, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!existsSync(f)) { r.writeHead(404); r.end(); return; }
  const n = statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  const [a, b] = m ? [+m[1], m[2] ? +m[2] : n - 1] : [0, n - 1];
  r.writeHead(m ? 206 : 200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, ...(m && { 'Content-Range': `bytes ${a}-${b}/${n}` }) });
  r.end(readFileSync(f).subarray(a, b + 1));
}).listen(0);
const URL0 = `http://localhost:${serveur.address().port}/`;

const FORMATS = [
  ['telephone-portrait', 390, 844, true], ['telephone-paysage', 844, 390, true], ['tablette-portrait', 820, 1180, true],
  ['tablette-paysage', 1180, 820, true], ['ordinateur', 1366, 768, false], ['televiseur', 1920, 1080, false],
];
const erreurs = [];
const nav = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });

async function ouvrir(l, h, tactile, reglages = {}) {
  const c = await nav.newContext({ viewport: { width: l, height: h }, hasTouch: tactile, isMobile: tactile });
  await c.addInitScript((r) => localStorage.setItem('sae.virage', JSON.stringify({ reglages: r })), { son: false, ...reglages });
  const p = await c.newPage();
  p.on('pageerror', (e) => erreurs.push(`JavaScript : ${e.message}`));
  await p.goto(URL0);
  await p.waitForFunction(() => window.Socle);
  await p.evaluate(() => document.fonts.ready);
  return p;
}

// rien ne dépasse, cibles de 48 px, texte d'au moins 16 px (28 px au téléviseur pour le texte principal)
const mesurer = (p) => p.evaluate(() => {
  const d = [], L = innerWidth;
  if (document.documentElement.scrollWidth > L + 1) d.push(`page plus large que l'écran (${document.documentElement.scrollWidth})`);
  const vu = (e) => { const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).visibility !== 'hidden' ? r : null; };
  for (const e of document.querySelectorAll('button, .volant, .pedale')) {
    const r = vu(e);
    if (r && (r.width < 47.5 || r.height < 47.5)) d.push(`cible trop petite : ${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  for (const e of document.querySelectorAll('h1, h2, p, li, button, .pedale, .touches span, kbd, .consigne')) {
    const r = vu(e);
    if (!r || !e.textContent.trim()) continue;
    const t = parseFloat(getComputedStyle(e).fontSize);
    if (t < 16) d.push(`texte de ${t} px : ${e.textContent.trim().slice(0, 30)}`);
    if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth) d.push(`texte coupé : ${e.textContent.trim().slice(0, 40)}`);
    if (!e.closest('.cache') && !e.classList.contains('cache') && (r.left < -1 || r.right > L + 1)) d.push(`hors de l'écran : ${e.textContent.trim().slice(0, 40)}`);
  }
  const z = [...document.querySelectorAll('.ecran > .consigne, .ecran > .rondbouton, .volant, .pedales, .touches')].filter((e) => vu(e)).map((e) => [e.className, e.getBoundingClientRect()]);
  z.forEach(([a, r], i) => z.slice(i + 1).forEach(([b, s]) => { if (r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom) d.push(`${a} et ${b} se chevauchent`); }));
  const t = document.querySelector('.texte'), defile = Math.max(document.documentElement.scrollHeight - innerHeight, t ? t.scrollHeight - t.clientHeight : 0);
  return { d, defile, corps: parseFloat(getComputedStyle(document.body).fontSize) };
});

await Promise.all(FORMATS.map(async ([nom, l, h, tactile]) => {
  for (const taille of [100, 200]) {
    const p = await ouvrir(l, h, tactile, { taille });
    const n = await p.evaluate(() => window.Socle.module.ecrans.length);
    for (let i = 0; i < n; i++) {
      if (await p.evaluate((k) => window.Socle.module.ecrans[k].gabarit, i) === 'bilan') await p.evaluate(() => { window.Socle.ctx.resultat = { gestes: ['ralentir', 'freiner', 'cones'] }; });
      await p.evaluate((k) => window.Socle.aller(k), i);
      const g = await p.evaluate(() => document.body.dataset.gabarit);
      if (g === 'question') await p.locator('.choix button').first().click();
      if (g === 'pratique') { await p.waitForFunction(() => window.Socle.ctx.machine && document.querySelector('.carte').hidden, null, { timeout: 90000 }); await p.evaluate(() => window.Socle.ctx.machine.pause()); }
      await p.waitForTimeout(350);
      const m = await mesurer(p);
      for (const x of m.d) erreurs.push(`${nom}, ${taille} %, écran ${i + 1} : ${x}`);
      if (nom === 'televiseur' && m.corps < 28) erreurs.push(`téléviseur : texte de ${m.corps} px`);
      if (taille === 100 && m.defile > 1) console.log(`${nom}, écran ${i + 1} : la page défile de ${Math.round(m.defile)} px`);
      await p.screenshot({ path: path.join(SORTIE, `${nom}-${taille}-${i + 1}.jpg`), type: 'jpeg', quality: 80 });
    }
    await p.context().close();
  }
}));
console.log(erreurs.length ? `\n${erreurs.length} erreur(s) :\n- ${[...new Set(erreurs)].join('\n- ')}` : '\nAucune erreur.');
await nav.close();
serveur.close();
process.exit(erreurs.length ? 1 : 0);
