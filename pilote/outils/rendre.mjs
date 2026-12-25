// Rend les images et le film du module à partir de la scène 3D. Relancer après un changement de la scène.
//   node pilote/outils/rendre.mjs            images et film
//   node pilote/outils/rendre.mjs images     images seulement
//   node pilote/outils/rendre.mjs essai      une image du film par quart de seconde, dans /tmp/essai-film
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch {
  ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')));
}
const ICI = path.dirname(fileURLToPath(import.meta.url));
const FORMATION = path.join(ICI, '../formations/chariot');
const mode = process.argv[2] || 'tout';
const IPS = 24;

const code = (await esbuild.build({
  entryPoints: [path.join(FORMATION, 'machine/film.js')], bundle: true, write: false, format: 'iife', target: 'es2020',
  loader: { '.webp': 'dataurl', '.png': 'dataurl' },
})).outputFiles[0].text;

const nav = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
const page = await nav.newPage();
page.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
await page.setContent('<canvas id="c"></canvas>');
await page.addScriptTag({ content: code });
await page.evaluate(() => { window.film = window.Film.ouvrir(document.getElementById('c')); });
const ffmpeg = (args) => {
  const p = spawn('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['pipe', 'inherit', 'inherit'] });
  return p;
};

if (mode !== 'essai') {
  const points = {};
  await page.evaluate(() => window.film.taille(1200, 900));
  for (const id of await page.evaluate(() => window.film.vues)) {
    // rendu et lecture du canevas dans le même appel : le tampon WebGL n'est pas gardé
    const r = await page.evaluate((v) => {
      const p = window.film.vue(v);
      return { p, b: document.getElementById('c').toDataURL('image/jpeg', 0.95).split(',')[1] };
    }, id);
    points[id] = r.p;
    const f = ffmpeg(['-f', 'mjpeg', '-i', '-', '-frames:v', '1', '-quality', '76', path.join(FORMATION, `images/${id}.webp`)]);
    f.stdin.end(Buffer.from(r.b, 'base64'));
    await once(f, 'close');
  }
  writeFileSync(path.join(FORMATION, 'images/points.json'), `${JSON.stringify(points, null, 1)}\n`);
}

if (mode !== 'images') {
  await page.evaluate(() => window.film.taille(960, 720));
  const duree = await page.evaluate(() => window.film.duree);
  const pas = mode === 'essai' ? 0.25 : 1 / IPS;
  const essai = path.join(tmpdir(), 'essai-film');
  mkdirSync(essai, { recursive: true });
  const sortie = path.join(FORMATION, 'images/virage.mp4');
  const f = mode === 'essai' ? null : ffmpeg(['-f', 'mjpeg', '-framerate', String(IPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow',
    '-crf', '27', '-pix_fmt', 'yuv420p', '-g', String(IPS), '-movflags', '+faststart', sortie]);
  const N = Math.round(duree / pas);
  for (let i = 0; i < N; i++) {
    const r = await page.evaluate((t) => {
      const e = window.film.image(t);
      return { e, b: document.getElementById('c').toDataURL('image/jpeg', 0.92).split(',')[1] };
    }, i * pas);
    // rythme réel : 10 km/h et 1,7 tour de volant par seconde au plus, sinon le film paraît accéléré
    if (r.e.v > 10 / 3.6 + 0.01 || r.e.volant > 1.7) { console.error(`Rythme irréaliste à ${r.e.t.toFixed(2)} s : ${(r.e.v * 3.6).toFixed(1)} km/h, ${r.e.volant.toFixed(2)} tour/s`); process.exit(1); }
    const b = Buffer.from(r.b, 'base64');
    if (f) { if (!f.stdin.write(b)) await once(f.stdin, 'drain'); } else {
      writeFileSync(path.join(essai, `${String(i).padStart(3, '0')}.jpg`), b);
      console.log(Object.entries(r.e).map(([k, v]) => `${k} ${(+v).toFixed(2)}`).join('  '));
    }
  }
  if (f) { f.stdin.end(); await once(f, 'close'); }
}
await nav.close();
