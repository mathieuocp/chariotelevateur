// Rend les images et les films à partir de la scène 3D. Relancer après un changement de la scène.
//   node modele-commun/outils/rendre.mjs images [ids…]        images (toutes, ou celles nommées)
//   node modele-commun/outils/rendre.mjs film <id…>           films (« tous » : tous les films)
//   node modele-commun/outils/rendre.mjs essai <film>         une planche du film (une image par seconde), dans /tmp/essai-film ;
//                                                           entre les traits rouges : ce qui reste visible sur un ordinateur
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
const FORMATION = path.join(path.dirname(fileURLToPath(import.meta.url)), '../formations/chariot');
const [mode = 'images', ...ids] = process.argv.slice(2);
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
const ffmpeg = (args) => spawn('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['pipe', 'inherit', 'inherit'] });
const lire = (f, defaut) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : defaut);

if (mode === 'images') {
  const fichier = path.join(FORMATION, 'images/points.json');
  const points = lire(fichier, {});
  await page.evaluate(() => window.film.taille(1200, 900));
  const toutes = await page.evaluate(() => window.film.vues);
  for (const id of ids.length ? toutes.filter((v) => ids.some((i) => v.startsWith(i))) : toutes) {
    // rendu et lecture du canevas dans le même appel : le tampon WebGL n'est pas gardé
    const r = await page.evaluate((v) => {
      const p = window.film.vue(v);
      return { p, b: document.getElementById('c').toDataURL('image/jpeg', 0.95).split(',')[1] };
    }, id);
    points[id] = r.p;
    const f = ffmpeg(['-f', 'mjpeg', '-i', '-', '-frames:v', '1', '-quality', '74', path.join(FORMATION, `images/${id}.webp`)]);
    f.stdin.end(Buffer.from(r.b, 'base64'));
    await once(f, 'close');
  }
  for (const k of Object.keys(points)) if (!toutes.includes(k)) delete points[k];
  writeFileSync(fichier, `${JSON.stringify(points)}\n`);
} else {
  const films = await page.evaluate(() => window.film.films);
  if (mode === 'film') writeFileSync(path.join(FORMATION, 'images/films.json'), `${JSON.stringify(films)}\n`);
  const essai = mode === 'essai';
  await page.evaluate(([l, h]) => window.film.taille(l, h), essai ? [480, 360] : [960, 720]);
  for (const id of ids[0] === 'tous' ? Object.keys(films) : ids) {
    await page.evaluate((k) => window.film.choisir(k), id);
    const dossier = path.join(tmpdir(), 'essai-film');
    mkdirSync(dossier, { recursive: true });
    const sortie = essai ? path.join(dossier, `${id}.jpg`) : path.join(FORMATION, `images/${id}.mp4`);
    const N = Math.round(films[id].at(-1).a * (essai ? 1 : IPS));
    const f = ffmpeg(essai
      ? ['-f', 'mjpeg', '-framerate', '1', '-i', '-', '-frames:v', '1', '-vf', `drawbox=x=iw*0.13:y=-2:w=iw*0.74:h=ih+4:color=red@0.7:t=1,tile=6x${Math.ceil(N / 6)}`, sortie]
      : ['-f', 'mjpeg', '-framerate', String(IPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-g', String(IPS), '-movflags', '+faststart', sortie]);
    for (let i = 0; i < N; i++) {
      const b = await page.evaluate((t) => { window.film.image(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92).split(',')[1]; }, essai ? i + 0.5 : i / IPS);
      if (!f.stdin.write(Buffer.from(b, 'base64'))) await once(f.stdin, 'drain');
    }
    f.stdin.end();
    await once(f, 'close');
    // première image du film, montrée pendant son chargement
    if (!essai) await once(ffmpeg(['-i', sortie, '-frames:v', '1', '-quality', '70', path.join(FORMATION, `images/film-${id}.webp`)]), 'close');
    console.log(`${id} : ${N} images`);
  }
}
await nav.close();
