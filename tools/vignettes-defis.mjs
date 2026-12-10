// Vignettes des cartes de défis (assets/cartes/ex-N.jpg, decouvrir.jpg), refaites à partir du simulateur actuel.
// À relancer après chaque changement graphique du chariot ou du décor :
//   npm run build && NODE_PATH=$(npm root -g) node tools/vignettes-defis.mjs [id…]
// Sans id : toutes les vignettes. Avec des id (ex. base-1 terrain decouvrir) : seulement celles-là.
// Chaque vignette : le défi est préparé (sans inspection), le chariot est placé devant sa première destination
// (ou à son départ), la caméra le cadre de trois quarts arrière, puis l'image est réduite à 640 × 360 (JPEG).
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets/cartes');
const W = 640, H = 360;

// Réglages par défi (facultatifs) :
//  near  : distance (m) entre le chariot et la destination visée (le chariot y fait face) ; 0 = position de départ
//  dest  : nom (label) de la destination visée (défaut : la première destination du défi)
//  side  : décalage latéral de la caméra (m, + = à gauche du cariste)
//  back, up : recul et hauteur de la caméra (m) ; look : point visé entre le chariot (0) et la destination (1)
//  nth   : rang de cette destination quand le nom revient (0 = la première)
//  dir   : direction d'arrivée [x, z] imposée (palettier : [0, 1])
//  carry, lift : palette portée (son id) et hauteur des fourches (m)
//  pose  : position du chariot { x, z, h } imposée ; at : point visé [x, z] dans le repère du chariot
//  cam, at : position de la caméra et point visé imposés (coordonnées du monde)
const SHOTS = {
  decouvrir: { ex: 'libre', pose: { x: -18, z: -12, h: 0.5 }, side: 2.8, back: -4.4, up: 2.1, at: [0.1, 0.2] },
  'prise-en-main': { near: 0, back: 6.5 },
  slalom: { near: 3, look: 0.7 },
  sol: { near: 3.2 },
  gerbage: { dest: 'A3', nth: 1, near: 3.4, dir: [0, 1], carry: 'P2', lift: 1.75, side: 5.5, back: 1.5, up: 2.6, look: 0.5 },
  camion: { dest: 'Camion', near: 6, carry: 'B4', lift: 0.3, side: 4, back: 5 },
  capacite: { dest: 'A2', near: 4, dir: [0, 1], carry: 'PA', lift: 0.3, side: -6, back: 2, up: 2.8, look: 0.15 },
  quai: { near: 6 },
  rampe: { dest: 'Plateforme', near: 8, side: 3, back: 6.5, up: 3.8, look: 0.45 },
  'allee-etroite': { dest: 'C3', nth: 1, near: 3, dir: [0, 1], carry: 'P6', lift: 0.3, side: 8, back: -0.2, up: 3, look: 0.3 },
  positionneur: { near: 3.2 },
  libre: { pose: { x: -18, z: -12, h: 0.5 }, cam: { x: -24, y: 3.6, z: -16.5 }, at: { x: -15, y: 1, z: -6 } },
  'base-1': { near: 3.2 },
  'base-2': { dest: 'Dépôt', near: 4, carry: 'P2', lift: 0.25 },
  'base-4': { pose: { x: 6.4, z: -12.5, h: 0.52 }, carry: 'P4', lift: 0.13, side: 5, back: 4.5, up: 3.4, at: [0.5, 2.5] },
  'base-3': { dest: 'Lisses', near: 3.2, carry: 'P3', lift: 1.35, side: 5.5, back: 4.5, look: 0.6 },
  'base-5': { dest: 'A3', nth: 1, near: 3.4, dir: [0, 1], carry: 'P5', lift: 0.25, side: -5.5, back: 1.5, up: 2.6, look: 0.5 },
  terrain: { near: 0, back: 7, up: 3.4 },
};

// serveur local (port 8888) : la page se charge comme en ligne
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
// port déjà pris : un serveur du site tourne déjà (npx http-server, python -m http.server…), on s'en sert
await new Promise((r) => { server.once('error', r); server.listen(8888, r); });

const b = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
p.on('pageerror', (e) => console.log('Erreur de la page :', e.message));
await p.addInitScript(() => { try { localStorage.setItem('chariot.tourSeen', 'true'); } catch { /* */ } });
await p.goto('http://localhost:8888/index.html', { timeout: 180000 });
await p.waitForFunction('window.app && window.app.fl && window.app.EXERCISES');
// seulement la 3D : rien de l'interface par-dessus
// qualité constante d'une vignette à l'autre : pas de réduction automatique (rendu logiciel, peu d'images/s)
await p.evaluate(() => { const a = window.app; a.watchFps = () => {}; a.renderer.domElement.setAttribute('data-vignette', ''); });
await p.addStyleTag({ content: 'body *{visibility:hidden!important;transition:none!important;animation:none!important} canvas[data-vignette]{visibility:visible!important}' });

const ids = await p.evaluate(() => window.app.EXERCISES.map((e) => e.id));
const want = process.argv.slice(2);
const jobs = [...ids.map((id, i) => ({ id, file: `ex-${i}` })), { id: 'decouvrir', file: 'decouvrir' }]
  .filter((j) => !want.length || want.includes(j.id) || want.includes(j.file));

for (const j of jobs) {
  const shot = { near: 3.5, side: 4, back: 5.5, up: 3.2, ...SHOTS[j.id] };
  const exId = shot.ex || j.id;
  await p.evaluate(({ exId, shot }) => {
    const a = window.app, THREE = a.camera.position.constructor;
    a.settings.inspection = false;
    a.ex = a.EXERCISES.find((e) => e.id === exId); a.insp = null; a.driveLevel = 'normal';
    a.startExercise();
    a.intro = null; document.body.classList.remove('intro');
    a.navWidth = () => 0; a.renderApproach = () => {};
    const fl = a.fl;
    // destination visée
    let d = null;
    let skip = shot.nth || 0;
    for (let k = 0; k < a.steps.length && !d; k++) {
      const q = a.steps[k].dest ? a.steps[k].dest(a.ctx()) : null;
      if (q && (!shot.dest || q.label === shot.dest) && skip-- <= 0) d = q;
    }
    if (shot.pose) fl.reset(shot.pose);
    else if (d && shot.near) {
      const p0 = a.ex.start || { x: fl.x, z: fl.z };
      let dx = d.x - p0.x, dz = d.z - p0.z; const L = Math.hypot(dx, dz) || 1;
      // palettier, lisses : on arrive face à la baie (ux, uz)
      if (shot.dir) [dx, dz] = shot.dir; else if (d.ux != null) { dx = d.ux; dz = d.uz; } else { dx /= L; dz /= L; }
      fl.reset({ x: d.x - dx * shot.near, z: d.z - dz * shot.near, h: Math.atan2(dx, dz) });
    }
    // palette sur les fourches, levée à la hauteur voulue
    const load = shot.carry && a.world.pallets.find((q) => q.id === shot.carry);
    if (load) { fl.attach(load, shot.lift ?? 0.15); fl.tilt = 3 * Math.PI / 180; }
    fl.engineOn = true; fl.parkBrake = false; fl.belt = true;
    fl.update = () => fl.syncMesh();     // chariot immobile
    fl.syncMesh();
    if (fl.driver) fl.driver.visible = true;
    // caméra : trois quarts arrière, ou position imposée
    const co = Math.cos(fl.h), s = Math.sin(fl.h);
    const l2w = (lx, lz) => ({ x: fl.x + lx * co + lz * s, z: fl.z - lx * s + lz * co });
    let pos, at;
    if (shot.cam && !Array.isArray(shot.at)) { pos = new THREE(shot.cam.x, shot.cam.y, shot.cam.z); at = new THREE(shot.at.x, shot.at.y, shot.at.z); } else {
      const c = l2w(shot.side ?? 2.5, -(shot.back ?? 6));
      pos = new THREE(c.x, shot.up ?? 3.2, c.z);
      const k = shot.look ?? 0.45;
      const t = Array.isArray(shot.at) ? l2w(shot.at[0], shot.at[1]) : d && shot.near ? { x: fl.x + (d.x - fl.x) * k, z: fl.z + (d.z - fl.z) * k } : l2w(0, 3);
      at = new THREE(t.x, 1.0, t.z);
    }
    a.updateCamera = function (dt) {
      this.director.fadeFrame(dt, false);
      this.camera.position.copy(pos); this.camera.lookAt(at);
      this.camera.fov = 50; this.camera.updateProjectionMatrix();
    };
  }, { exId, shot });
  await p.waitForTimeout(2500);
  const png = await p.screenshot({ type: 'png' });
  // réduction à 640 × 360 et JPEG, dans la page (aucune dépendance de plus)
  const b64 = await p.evaluate(async ({ src, W, H }) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, W, H);
    return c.toDataURL('image/jpeg', 0.8).split(',')[1];
  }, { src: 'data:image/png;base64,' + png.toString('base64'), W, H });
  fs.writeFileSync(path.join(OUT, j.file + '.jpg'), Buffer.from(b64, 'base64'));
  console.log(`${j.file}.jpg (${j.id}) : ${(Buffer.from(b64, 'base64').length / 1024).toFixed(0)} ko`);
}
await b.close();
if (server.listening) server.close();
