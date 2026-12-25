// Navigateur et petit serveur communs aux essais de la formation construite (modele-commun/site/)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'))); }
export const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = path.join(RACINE, 'site');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
export const serveur = createServer((q, r) => {
  const f = path.join(SITE, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!existsSync(f)) { r.writeHead(404); r.end(); return; }
  const type = TYPES[path.extname(f)] || 'application/octet-stream';
  if (/^text|json/.test(type) && /gzip/.test(q.headers['accept-encoding'] || '')) {   // comme un vrai hébergement
    const g = gzipSync(readFileSync(f));
    r.writeHead(200, { 'Content-Type': type, 'Content-Encoding': 'gzip', 'Content-Length': g.length });
    r.end(g);
    return;
  }
  const n = statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  const [a, b] = m ? [+m[1], m[2] ? +m[2] : n - 1] : [0, n - 1];
  r.writeHead(m ? 206 : 200, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, ...(m && { 'Content-Range': `bytes ${a}-${b}/${n}` }) });
  r.end(readFileSync(f).subarray(a, b + 1));
}).listen(0);
export const ADRESSE = `http://localhost:${serveur.address().port}/`;
export const ouvrirNavigateur = () => chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
export const FORMATS = [
  ['telephone-portrait', 390, 844, true], ['telephone-paysage', 844, 390, true], ['tablette-portrait', 820, 1180, true],
  ['tablette-paysage', 1180, 820, true], ['ordinateur', 1366, 768, false], ['televiseur', 1920, 1080, false],
];
// Une page neuve, avec une mémoire choisie (réglages, gestes) ; toute erreur JavaScript est notée au rapport
export async function ouvrirPage(nav, [, l, h, tactile], memoire = {}, r = null, { avant, adresse = '', mouvement = 'reduce' } = {}) {
  const c = await nav.newContext({ viewport: { width: l, height: h }, hasTouch: tactile, isMobile: tactile, reducedMotion: mouvement, serviceWorkers: 'block' });
  await c.addInitScript((m) => { for (const [k, v] of Object.entries(m)) if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, { 'sae.chariotelevateur': JSON.stringify(memoire) });
  if (avant) await c.addInitScript(avant);
  const p = await c.newPage();
  p.on('pageerror', (e) => r?.erreurs.add(`JavaScript : ${e.message}`));
  await p.goto(ADRESSE + adresse);
  await p.waitForFunction(() => window.Socle);
  await p.evaluate(() => document.fonts.ready);
  return p;
}
// Rapport commun : une ligne par vérification, puis le total ; le code de sortie dit si tout est réussi.
export function rapport() {
  const erreurs = new Set();
  return {
    erreurs,
    attendre(vrai, quoi) { console.log(`${vrai ? 'réussi' : 'ÉCHEC '}  ${quoi}`); if (!vrai) erreurs.add(quoi); return !!vrai; },
    async finir(nav) {
      console.log(erreurs.size ? `\n${[...erreurs].map((e) => `ERREUR  ${e}`).join('\n')}` : '\nAucune erreur.');
      await nav?.close();
      serveur.close();
      process.exit(erreurs.size ? 1 : 0);
    },
  };
}
