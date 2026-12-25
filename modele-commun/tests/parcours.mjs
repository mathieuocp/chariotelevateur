// Comportement de la formation construite : narration jamais coupée, clavier, commandes tactiles, bilan, secours sans 3D.
//   node modele-commun/tests/parcours.mjs
import { ADRESSE, ouvrirNavigateur, serveur } from './commun.mjs';

const erreurs = [];
const attendre = (vrai, quoi) => { console.log(`${vrai ? 'réussi' : 'ÉCHEC '}  ${quoi}`); if (!vrai) erreurs.push(quoi); };
const nav = await ouvrirNavigateur();

async function ouvrir({ l = 1366, h = 768, tactile = false, son = false, avant } = {}) {
  const c = await nav.newContext({ viewport: { width: l, height: h }, hasTouch: tactile, isMobile: tactile });
  await c.addInitScript((s) => { if (!localStorage.getItem('sae.virage')) localStorage.setItem('sae.virage', JSON.stringify({ reglages: { son: s } })); }, son);
  if (avant) await c.addInitScript(avant);
  const p = await c.newPage();
  p.on('pageerror', (e) => erreurs.push(`JavaScript : ${e.message}`));
  await p.goto(ADRESSE);
  await p.waitForFunction(() => window.Socle);
  return p;
}
const pret = (p) => p.waitForFunction(() => window.Socle.ctx.machine && document.querySelector('.carte')?.hidden, null, { timeout: 60000 });

// Pilote d'essai : suit le trajet à la vitesse v1 en ligne droite, puis v2 à partir de la zone de freinage
const conduire = (p, v1, v2) => p.evaluate(([a, b]) => {
  const m = window.Socle.ctx.machine, R = 2.5, trajet = [];
  for (let i = 0; i <= 12; i++) { const t = Math.PI / 2 * i / 12; trajet.push([-12.7 + R * Math.sin(t), 1.5 - R * Math.cos(t)]); }
  trajet.push([-10.2, 3], [-10.2, 6], [-10.2, 12]);
  m.pause();
  for (let n = 0; n < 9000; n++) {
    const s = m.etat();
    if (!s.essai || s.essai.fini) break;
    let but = [s.x + 1.8, -1];
    if (s.x >= -14.6) but = trajet.find(([x, z]) => Math.hypot(x - s.x, z - s.z) > 1.5 && (x - s.x) * Math.sin(s.h) + (z - s.z) * Math.cos(s.h) > 0) || [-10.2, 14];
    const e = Math.atan2(but[0] - s.x, but[1] - s.z) - s.h, d = Math.hypot(but[0] - s.x, but[1] - s.z);
    const v = s.x < -17 ? a : b;
    m.essaiPas(1, { throttle: s.v < v ? 1 : 0, brake: s.v > v + 0.3 ? 0.6 : 0, lift: 0, tilt: 0, rateSteer: false, analogSteer: true,
      steer: Math.max(-1, Math.min(1, Math.atan(3.2 * Math.sin(Math.atan2(Math.sin(e), Math.cos(e))) / d) / 1.25)) });
  }
}, [v1, v2]);

async function essaiVoix() {
  const p = await ouvrir({ son: true, avant: () => {
    window.journal = [];
    const A = window.Audio;
    window.Audio = function () { const a = new A(); window.lecteur = a; a.addEventListener('ended', () => window.journal.push(['fin', performance.now()])); a.addEventListener('playing', () => window.journal.push(['voix', performance.now()])); return a; };
  } });
  await p.click('[data-son]');
  await p.waitForFunction(() => window.journal.some((j) => j[0] === 'fin'), null, { timeout: 20000 });
  attendre(true, 'la narration de la fiche joue jusqu\'à la fin');
  await p.evaluate(() => {
    window.journal = [];
    new MutationObserver(() => { const l = document.querySelector('.legende'); if (l && l.textContent !== window.der) { window.der = l.textContent; window.journal.push([`légende ${l.textContent}`, performance.now()]); } }).observe(document.querySelector('#ecran'), { childList: true, subtree: true, characterData: true });
  });
  await p.click('[data-suite]');
  await p.waitForFunction(() => document.querySelector('[data-revoir]') && !document.querySelector('[data-revoir]').hidden, null, { timeout: 55000 });
  const j = await p.evaluate(() => window.journal);
  const legendes = j.filter((x) => x[0].startsWith('légende'));
  const ordre = j.map((x) => x[0].split(' ')[0]).join(' ');
  attendre(legendes.length === 6, `le film montre ses 6 légendes (${legendes.length})`);
  attendre(j.filter((x) => x[0] === 'fin').length === 6 && !/légende( voix)? légende/.test(ordre), 'chaque phrase du film est dite en entier avant la suivante');
  console.log(`        durée du film avec la voix : ${((j.at(-1)[1] - j[0][1]) / 1000).toFixed(1)} s`);
  // le geste du participant coupe la voix
  await p.click('[data-revoir]');
  await p.waitForTimeout(700);
  await p.click('[data-suite]');
  attendre(await p.evaluate(() => document.querySelector('.choix') !== null), '« Continuer » passe à la question pendant une phrase');
}

async function essaiClavier() {
  const p = await ouvrir();
  const presser = async (sel) => { await p.focus(sel); await p.keyboard.press('Enter'); };
  await presser('[data-suite]');
  await presser('[data-suite]');
  await presser('.choix button:nth-child(1)');
  attendre(await p.isVisible('.retour.autre'), 'une réponse à revoir montre son explication');
  await presser('.choix button:nth-child(2)');
  await presser('[data-suite]');
  await presser('.choix button:nth-child(1)');
  await presser('[data-suite]');
  await pret(p);
  await p.keyboard.down('ArrowUp');
  await p.waitForFunction(() => window.Socle.ctx.machine.etat().v > 0.5, null, { timeout: 30000 });
  await p.keyboard.down('ArrowRight');
  await p.waitForFunction(() => window.Socle.ctx.machine.etat().volant < -0.1, null, { timeout: 15000 });
  await p.keyboard.up('ArrowRight'); await p.keyboard.up('ArrowUp');
  await p.keyboard.down('Space');
  await p.waitForFunction(() => window.Socle.ctx.machine.etat().v < 0.1, null, { timeout: 15000 });
  await p.keyboard.up('Space');
  attendre(true, 'clavier : avancer, tourner à droite, freiner');
  await p.keyboard.press('Escape');
  attendre(await p.isVisible('.carte [data-r]'), 'Échap ouvre la pause');
  await presser('.carte [data-r]');
  await conduire(p, 2.5, 1.1);
  await p.waitForSelector('.carte [data-c]');
  await presser('.carte [data-c]');
  attendre(await p.isHidden('.consigne'), 'sans aide : la consigne disparaît');
  await conduire(p, 2.5, 1.1);
  await p.waitForSelector('[data-refaire]');
  attendre((await p.textContent('h1')) === 'Le chariot reste stable', 'trajet réussi : aucun geste à améliorer');
}

async function essaiVite() {
  const p = await ouvrir();
  await p.evaluate(() => window.Socle.aller(4));
  await pret(p);
  await conduire(p, 2.5, 1.1);
  await p.click('.carte [data-c]');
  await conduire(p, 2.7, 2.7);
  await p.waitForSelector('[data-refaire]');
  attendre((await p.textContent('.gestes')).includes('Ralentissez avant le virage.'), 'virage pris vite : le bilan nomme le geste à améliorer');
}

async function essaiTactile() {
  const p = await ouvrir({ l: 844, h: 390, tactile: true });
  await p.evaluate(() => window.Socle.aller(4));
  await pret(p);
  const v = await p.locator('.volant').boundingBox(), a = await p.locator('[data-p=avancer]').boundingBox();
  await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down();
  await p.waitForFunction(() => window.Socle.ctx.machine.etat().v > 0.4, null, { timeout: 30000 });
  await p.mouse.up();
  const cx = v.x + v.width / 2, cy = v.y + v.height / 2, r = v.width * 0.4;
  await p.mouse.move(cx, cy - r); await p.mouse.down();
  for (let i = 1; i <= 8; i++) await p.mouse.move(cx + r * Math.sin(i * 0.2), cy - r * Math.cos(i * 0.2));
  await p.waitForFunction(() => window.Socle.ctx.machine.etat().volant < -0.2, null, { timeout: 15000 });
  await p.mouse.up();
  attendre(true, 'écran tactile : pédale et volant vers la droite');
}

async function essaiSecours() {
  const p = await ouvrir({ avant: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...r) { return /webgl/.test(k) ? null : g.call(this, k, ...r); }; } });
  await p.evaluate(() => window.Socle.aller(4));
  await p.waitForSelector('.film video', { timeout: 20000 });
  attendre(true, 'sans 3D : la vidéo du geste remplace la pratique');
}

const resultats = await Promise.allSettled([essaiVoix(), essaiClavier(), essaiVite(), essaiTactile(), essaiSecours()]);
for (const r of resultats) if (r.status === 'rejected') attendre(false, r.reason.message.split('\n')[0]);
console.log(erreurs.length ? `\n${erreurs.length} erreur(s) :\n- ${erreurs.join('\n- ')}` : '\nAucune erreur.');
await nav.close();
serveur.close();
process.exit(erreurs.length ? 1 : 0);
