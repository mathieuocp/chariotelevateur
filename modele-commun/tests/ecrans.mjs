// Tous les écrans, sur les six formats de référence, à 100 % et à 200 % : rien ne dépasse, tout se lit, tout se touche.
//   node modele-commun/tests/ecrans.mjs [format…] [--captures <dossier>]
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { ADRESSE, FORMATS, RACINE, ouvrirNavigateur, ouvrirPage, rapport } from './commun.mjs';

const args = process.argv.slice(2), k = args.indexOf('--captures');
const SORTIE = k >= 0 ? args.splice(k, 2)[1] : path.join(RACINE, 'tests/captures');
mkdirSync(SORTIE, { recursive: true });
const r = rapport(), nav = await ouvrirNavigateur();

// La scène 3D montre quelque chose : au moins quelques couleurs différentes dans l'image
const sceneVide = (p) => p.evaluate(async () => {
  const m = await window.Socle.ctx.machine(), c = document.createElement('canvas');
  c.width = 40; c.height = 24;
  const x = c.getContext('2d');
  m.rendre();
  x.drawImage(document.querySelector('canvas'), 0, 0, 40, 24);
  const d = x.getImageData(0, 0, 40, 24).data, t = new Set();
  for (let i = 0; i < d.length; i += 4) t.add(`${d[i] >> 4},${d[i + 1] >> 4},${d[i + 2] >> 4}`);
  return t.size < 12;
});

// Mesures dans la page : débordements, chevauchements, tailles, contrastes
const mesurer = (p) => p.evaluate(() => {
  // innerWidth grandit avec une page trop large, sur téléphone
  const d = [], L = document.documentElement.clientWidth, g = document.body.dataset.gabarit;
  if (document.documentElement.scrollWidth > L + 1) d.push(`page plus large que l'écran (${document.documentElement.scrollWidth})`);
  const debout = g === 'pratique' && getComputedStyle(document.querySelector('.tourner')).display !== 'none';
  const vu = (e) => { const b = e.getBoundingClientRect(); return b.width > 2 && b.height > 2 && getComputedStyle(e).visibility !== 'hidden' && !(debout && !e.closest('.tourner')) && !e.closest('.cache') ? b : null; };
  const nom = (e) => (e.textContent.trim() || e.getAttribute('aria-label') || e.className).slice(0, 40);
  for (const e of document.querySelectorAll('button, a[href], .volant, .pedale')) {
    const b = vu(e);
    if (b && !e.closest('p') && (b.width < 47.5 || b.height < 47.5)) d.push(`cible trop petite : ${nom(e)} ${Math.round(b.width)}×${Math.round(b.height)}`);
  }
  // contraste : couleur du texte sur le premier fond plein derrière lui
  const rgb = (c) => { const m = c.match(/[\d.]+/g).map(Number); return /^color\(srgb/.test(c) ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : [m[0], m[1], m[2], m[3] ?? 1]; };
  const lum = (c) => c.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
  const fond = (e) => { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c[3] > 0.85) return c; } return [255, 255, 255, 1]; };
  for (const e of document.querySelectorAll('h1, h2, h3, p, li, a, button, .pedale, .touches span, kbd, .consigne, .rond')) {
    const b = vu(e);
    if (!b || !e.textContent.trim()) continue;
    const s = getComputedStyle(e), t = parseFloat(s.fontSize), direct = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (direct && t < 16) d.push(`texte de ${t} px : ${nom(e)}`);
    if (direct && t < 18 && !e.closest('.lien, kbd, .credit')) d.push(`texte principal de ${t} px : ${nom(e)}`);
    if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && s.display !== 'inline') d.push(`texte coupé : ${nom(e)}`);
    if (direct) {   // le texte lui-même, pas seulement sa boîte
      const plage = document.createRange(), cadre = e.closest('.ecran > .texte, .carte, dialog, .consigne, .menu')?.getBoundingClientRect();
      plage.selectNodeContents(e);
      if (cadre && plage.getBoundingClientRect().right > cadre.right + 1) d.push(`texte qui dépasse : ${nom(e)}`);
    }
    if (b.left < -1 || b.right > L + 1) d.push(`hors de l'écran : ${nom(e)}`);
    if (direct) {
      const a = lum(rgb(s.color)), f = lum(fond(e)), c = (Math.max(a, f) + 0.05) / (Math.min(a, f) + 0.05);
      if (c < (t >= 24 || (t >= 18.6 && +s.fontWeight >= 600) ? 3 : 4.5) - 0.01) d.push(`contraste ${c.toFixed(1)} : ${nom(e)}`);
    }
  }
  const z = [...document.querySelectorAll('.tete, .menu, .ecran > .consigne, .ecran > .rondbouton, .volant, .droite, .touches, .reponses, .tourneurs')].filter(vu).map((e) => [e.className, e.getBoundingClientRect()]);
  z.filter(([a]) => !/tete|menu|tourneurs/.test(a)).forEach(([a, x]) => { if (x.top < -1 || x.bottom > innerHeight + 1) d.push(`${a} hors de l'écran`); });
  z.forEach(([a, x], i) => z.slice(i + 1).forEach(([b, y]) => { if (x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom) d.push(`${a} et ${b} se chevauchent`); }));
  const tt = document.querySelector('.tete'), bt = tt?.querySelector('.pied');
  if (bt && bt.getBoundingClientRect().bottom > tt.getBoundingClientRect().bottom + 1) d.push('le bouton de l\'accueil et les modules se chevauchent');
  const im = document.querySelector('.ecran > .image')?.getBoundingClientRect();
  if (im && innerHeight > innerWidth && L <= 700 && im.height > innerHeight * 0.405) d.push(`image de ${Math.round(im.height / innerHeight * 100)} % de l'écran`);
  const t = document.querySelector('.ecran > .texte'), defile = Math.max(document.documentElement.scrollHeight - innerHeight, t ? t.scrollHeight - t.clientHeight : 0);
  return { d, defile, corps: parseFloat(getComputedStyle(document.body).fontSize) };
});

for (const format of FORMATS.filter(([n]) => !args.length || args.includes(n))) {
  const [nom] = format;
  const cas = [[100, 'nuit'], [200, 'nuit'], ...(nom === 'telephone-portrait' || nom === 'ordinateur' ? [[100, 'claire'], [100, 'classique']] : [])];
  for (const [taille, look] of cas) {
    const gestes = Object.fromEntries([['inspection', ['fourches', 'sol']], ['charge', ['basse']], ['pietons', ['klaxonner']]]);
    const p = await ouvrirPage(nav, format, { reglages: { son: false, taille, look }, gestes }, r);
    const ecrans = await p.evaluate(() => [['accueil', 0], ...window.Socle.ctx.modules.flatMap((m) => m.ecrans.map((e, i) => [m.id, i])), ['bilan', 0], ['libre', 0]]);
    let n = 0;
    for (const [id, i] of ecrans) {
      if (look !== 'nuit' && !['accueil', 'equilibre', 'virage', 'quai', 'bilan'].includes(id)) continue;
      await p.evaluate(([a, b]) => window.Socle.aller(a, b), [id, i]);
      const g = await p.evaluate(() => document.body.dataset.gabarit);
      if (g === 'question') { await p.locator('.choix button').first().click(); }
      if (g === 'pratique') { await p.waitForFunction(() => document.querySelector('.commandes')?.children.length, null, { timeout: 60000 }); await p.waitForTimeout(400); if (await sceneVide(p)) r.erreurs.add(`${nom}, ${taille} %, ${look}, ${id} ${i + 1} : scène 3D vide`); await p.evaluate(async () => (await window.Socle.ctx.machine()).pause()); }
      if (g === 'equilibre') { await p.waitForSelector('.image canvas', { timeout: 60000 }); await p.locator('.situations button').nth(3).click(); await p.waitForTimeout(200); }
      if (g === 'pieces') { await p.waitForSelector('.tourneurs', { timeout: 60000 }); await p.locator('.situations button').nth(1).click(); await p.waitForTimeout(150); }
      await p.evaluate(() => { for (const i of document.images) i.loading = 'eager'; return Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
      await p.waitForTimeout(40);
      const m = await mesurer(p), ou = `${nom}, ${taille} %, ${look}, ${id} ${i + 1}`;
      n++;
      for (const x of m.d) r.erreurs.add(`${ou} : ${x}`);
      if (nom === 'televiseur' && m.corps < 28) r.erreurs.add(`téléviseur : texte de ${m.corps} px`);
      if (taille === 100 && look === 'nuit' && m.defile > 1 && g !== 'accueil') console.log(`info    ${ou} : la page défile de ${Math.round(m.defile)} px`);
      if (taille === 100 && look === 'nuit' || id === 'virage' || id === 'accueil') await p.screenshot({ path: path.join(SORTIE, `${nom}-${taille}-${look}-${id}-${i + 1}.jpg`), type: 'jpeg', quality: 78 });
    }
    r.attendre(![...r.erreurs].some((e) => e.startsWith(`${nom}, ${taille} %, ${look},`)), `${nom}, ${taille} %, ${look} : ${n} écrans`);
    await p.context().close();
  }
}
await r.finir(nav);
