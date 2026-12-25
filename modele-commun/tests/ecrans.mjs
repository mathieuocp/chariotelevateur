// Parcourt la formation construite (modele-commun/site/) sur les formats de référence : rien ne dépasse, tout s'utilise.
//   node modele-commun/tests/ecrans.mjs [dossier des captures]
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { ADRESSE, SITE, ouvrirNavigateur, serveur } from './commun.mjs';

const SORTIE = process.argv[2] || path.join(SITE, '../tests/captures');
mkdirSync(SORTIE, { recursive: true });
const FORMATS = [
  ['telephone-portrait', 390, 844, true], ['telephone-paysage', 844, 390, true], ['tablette-portrait', 820, 1180, true],
  ['tablette-paysage', 1180, 820, true], ['ordinateur', 1366, 768, false], ['televiseur', 1920, 1080, false],
];
const erreurs = [];
const nav = await ouvrirNavigateur();

async function ouvrir(l, h, tactile, reglages = {}) {
  const c = await nav.newContext({ viewport: { width: l, height: h }, hasTouch: tactile, isMobile: tactile });
  await c.addInitScript((r) => localStorage.setItem('sae.virage', JSON.stringify({ reglages: r })), { son: false, ...reglages });
  const p = await c.newPage();
  p.on('pageerror', (e) => erreurs.push(`JavaScript : ${e.message}`));
  await p.goto(ADRESSE);
  await p.waitForFunction(() => window.Socle);
  await p.evaluate(() => document.fonts.ready);
  return p;
}

// rien ne dépasse, cibles de 48 px, texte d'au moins 16 px (28 px au téléviseur pour le texte principal)
const mesurer = (p) => p.evaluate(() => {
  const d = [], L = innerWidth;
  if (document.documentElement.scrollWidth > L + 1) d.push(`page plus large que l'écran (${document.documentElement.scrollWidth})`);
  const vu = (e) => { const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !(document.body.dataset.gabarit === 'pratique' && document.querySelector('.tourner')?.offsetParent && !e.closest('.tourner')) ? r : null; };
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
      if (g === 'pratique') { await p.waitForFunction(() => window.Socle.ctx.machine && document.querySelector('.carte').hidden, null, { timeout: 90000 }); await p.waitForTimeout(900); await p.evaluate(() => window.Socle.ctx.machine.pause()); }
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
