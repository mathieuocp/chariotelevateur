// Comportement de la formation construite : narration jamais coupée, clavier, écran tactile, bilan, mode classe, corrections,
// animations réduites, hors ligne, secours sans 3D.
//   node modele-commun/tests/parcours.mjs [suite|aide|voix|clavier|tactile|reglages|secours…]
import path from 'node:path';
import esbuild from 'esbuild';
import { ADRESSE, FORMATS, RACINE, ouvrirNavigateur, ouvrirPage, rapport } from './commun.mjs';

const r = rapport(), nav = await ouvrirNavigateur();
const net = (t) => t.replace(/’/g, "'").replace(/\*\*|\s/g, '');   // comparer deux textes sans les apostrophes, le gras ni les espaces
const F = Object.fromEntries(FORMATS.map((f) => [f[0], f]));
const pilotes = (await esbuild.build({ entryPoints: [path.join(RACINE, 'tests/pilotes.js')], bundle: true, write: false, format: 'iife', loader: { '.webp': 'dataurl', '.png': 'dataurl' } })).outputFiles[0].text;
const ouvrir = (format, { son = false, ...o } = {}) => ouvrirPage(nav, F[format], { reglages: { son } }, r, o);
const vers = (p, id, i = 0) => p.evaluate(([a, b]) => window.Socle.aller(a, b), [id, i]);
const rang = (p, id, gabarit) => p.evaluate(([a, g]) => window.Socle.ctx.modules.find((m) => m.id === a).ecrans.findIndex((e) => e.gabarit === g), [id, gabarit]);
const gabarit = (p) => p.evaluate(() => document.body.dataset.gabarit);
const pret = (p) => p.waitForFunction(() => document.querySelector('.commandes')?.children.length, null, { timeout: 60000 });
const etat = (p, f) => p.waitForFunction(`window.essai && (${f})(window.essai.etat())`, null, { timeout: 30000 });
const suivreMachine = (p) => p.evaluate(async () => { window.essai = await window.Socle.ctx.machine(); });

async function conduire(p, id, nom) {
  await p.addScriptTag({ content: pilotes });
  await p.evaluate(async ([k, n]) => {
    const a = await window.Socle.ctx.machine(), d = window.Pilotes[k][n], f = Array.isArray(d) ? d[0] : d;
    a.pause();
    for (let i = 0; i < 120 * 90 && a.essai() && !a.etat().fini; i++) a.essaiPas(1, f(a, a.chariot, a.essai()));
  }, [id, nom]);
}

// Inspection : chaque point au toucher, avec la bonne réponse
async function inspecter(p) {
  await p.waitForSelector('.reponses button', { timeout: 60000 });
  for (let i = 0; i < 12 && await p.isHidden('.carte'); i++) {
    const defaut = await p.evaluate(async () => (await window.Socle.ctx.machine()).juste(true));
    await p.locator(defaut ? '[data-defaut]' : '[data-bon]').dispatchEvent('click');
    await p.waitForTimeout(50);
  }
}

const ESSAIS = {
  // Critères 21, 22 et 24 : de l'accueil au bilan avec le seul bouton principal, chaque écran une seule fois, même après une erreur
  async suite() {
    const p = await ouvrir('ordinateur');
    const prevus = await p.evaluate(() => window.Socle.ctx.modules.flatMap((m) => m.ecrans.map((e, i) => `${m.id} ${i}`)));
    const vus = [], parties = [];
    for (let n = 0; n < 80; n++) {
      const g = await gabarit(p), e = await p.evaluate(() => ({ ...window.Socle.etat(), partie: window.Socle.ctx.module?.partie }));
      if (g === 'bilan') break;
      if (g !== 'accueil') { vus.push(`${e.id} ${e.i}`); parties.push(e.partie); }
      if (g === 'question') await p.locator('.choix button').first().click();
      if (g === 'pratique') {
        if (e.id === 'inspection') await inspecter(p);
        else { await pret(p); await conduire(p, e.id, e.id === 'virage' ? 'vite' : 'bien'); }
        await p.waitForSelector('.carte .principal');
        r.attendre(await p.textContent('.carte .principal') === 'Continuer', `${e.id} : « Continuer » est le bouton principal${e.id === 'virage' ? ', même avec un geste à améliorer' : ''}`);
        await p.waitForTimeout(950);
        await p.locator('.carte .principal').click();
      } else await p.locator('.principal:visible').first().click();
      await p.waitForTimeout(60);
    }
    r.attendre(await gabarit(p) === 'bilan' && vus.join() === prevus.join(), `de l'accueil au bilan avec le bouton principal : ${vus.length} écrans sur ${prevus.length}, chacun une seule fois`);
    r.attendre(parties.indexOf('faire') > 0 && !parties.slice(parties.indexOf('faire')).includes('comprendre'), 'les savoirs viennent avant le premier geste');
    r.attendre(parties.at(-1) === 'verifier', 'la formation finit par des situations à résoudre');
    const l = await p.$$eval('.gestes.revoir li span', (x) => x.map((s) => s.textContent)), faits = await p.locator('.gestes.faits li').count();
    r.attendre(l.some((x) => /^Ralentissez avant le virage/.test(x)) && new Set(l).size === l.length && faits > 0 && !await p.locator('.gestes.reste').count(), `bilan : ${l.length} gestes à revoir, sans doublon, et ${faits} modules pratiqués`);
    // relire un module depuis le bilan : il revient au bilan, et ne s'y trouve plus à revoir
    const k = await p.$$eval('.gestes.revoir li button', (b) => b.findIndex((x) => /Relire/.test(x.textContent)));
    if (r.attendre(k >= 0, 'une réponse à revoir propose de relire le module')) {
      const texte = l[k];
      await p.locator('.gestes.revoir li button').nth(k).click();
      for (let n = 0; n < 12 && await gabarit(p) !== 'bilan'; n++) {
        const g = await gabarit(p), id = await p.evaluate(() => window.Socle.etat().id);
        if (g === 'question') { const i = await p.evaluate(() => { const e = window.Socle.etat(); return window.Socle.ctx.modules.find((m) => m.id === e.id).ecrans[e.i].choix.findIndex((x) => x.bon); }); await p.locator('.choix button').nth(i).click(); }
        if (g === 'pratique') { if (id === 'inspection') await inspecter(p); else { await pret(p); await conduire(p, id, 'bien'); } await p.waitForSelector('.carte .principal'); await p.waitForTimeout(950); await p.locator('.carte .principal').click(); } else await p.locator('[data-suite]').click();
        await p.waitForTimeout(60);
      }
      const apres = await p.$$eval('.gestes.revoir li span', (x) => x.map((s) => s.textContent));
      r.attendre(await gabarit(p) === 'bilan' && !apres.includes(texte), `« ${texte} » relu : retour au bilan, il n'est plus à revoir`);
    }
  },

  // Critère 23 : aucune aide au départ ; elle paraît après 10 s sans action, une erreur ou un toucher, puis se retire
  async aide() {
    const p = await ouvrir('ordinateur');
    const consigne = () => p.textContent('.consigne'), avance = (s, e = {}) => p.evaluate(async ([n, x]) => { const a = await window.Socle.ctx.machine(); a.pause(); a.essaiPas(n * 120, { throttle: 0, steer: 0, brake: 0, lift: 0, tilt: 0, ...x }); }, [s, e]);
    const ouvre = async (id) => { await vers(p, 'accueil'); await vers(p, id, await rang(p, id, 'pratique')); await pret(p); await suivreMachine(p); return p.evaluate(() => { const e = window.Socle.ctx.module.ecrans.at(-1); return { but: e.but, premiere: e.etapes[0].texte, gestes: e.gestes }; }); };
    let e = await ouvre('depart');
    r.attendre(net(await consigne()) === net(e.but) && !await p.locator('.encours').count(), 'au départ : le but seulement, aucune aide');
    await avance(9); r.attendre(net(await consigne()) === net(e.but), 'après 9 s sans action : toujours aucune aide');
    await avance(2); r.attendre(net(await consigne()) === net(e.premiere) && await p.locator('.encours').count() > 0, 'après 10 s sans action : l\'étape et sa commande se montrent');
    await p.evaluate(async () => { (await window.Socle.ctx.machine()).commandes.surAppui('ceinture'); }); await avance(1);
    r.attendre(net(await consigne()) === net(e.but) && !await p.locator('.encours').count(), 'le bon geste est fait : l\'aide se retire');
    e = await ouvre('depart');
    await p.click('[data-aide]'); r.attendre(net(await consigne()) === net(e.premiere), 'un toucher sur « Aide » la montre tout de suite');
    e = await ouvre('depart');
    await p.evaluate(async () => { (await window.Socle.ctx.machine()).commandes.surAppui('moteur'); }); await avance(0.1);
    await p.evaluate(async () => { (await window.Socle.ctx.machine()).commandes.surAppui('frein'); }); await avance(3, { throttle: 1 });
    r.attendre(net(await consigne()) === net(e.gestes.ceinture), 'une erreur montre le bon geste');
  },

  // Critères 6 et 17 : la voix part vite, chaque phrase va au bout ; seul le participant la coupe
  async voix() {
    const p = await ouvrir('ordinateur', { son: true, mouvement: 'no-preference', avant: () => {
      window.journal = [];
      const A = window.Audio;
      window.Audio = function () { const a = new A(); a.addEventListener('ended', () => window.journal.push(['fin', performance.now()])); a.addEventListener('playing', () => window.journal.push(['voix', performance.now()])); return a; };
    } });
    await p.waitForTimeout(2500);
    const t0 = await p.evaluate(() => performance.now());
    await p.click('[data-suite]');
    await p.waitForFunction(() => window.journal.length, null, { timeout: 8000 });
    const delai = await p.evaluate((t) => window.journal[0][1] - t, t0);
    r.attendre(delai < 1000, `la narration commence ${Math.round(delai)} ms après le toucher (cible 1 000)`);
    await vers(p, 'virage', await rang(p, 'virage', 'demonstration') - 1);
    await p.locator('.choix button').nth(1).click();
    await p.waitForTimeout(800);
    await p.evaluate(() => {
      window.journal = [];
      new MutationObserver(() => { const l = document.querySelector('.legende'); if (l && l.textContent !== window.der) { window.der = l.textContent; window.journal.push(['légende', performance.now()]); } }).observe(document.querySelector('#ecran'), { childList: true, subtree: true, characterData: true });
    });
    await p.click('[data-suite]');
    await p.waitForFunction(() => document.querySelector('[data-revoir]')?.hidden === false, null, { timeout: 90000 });
    const j = (await p.evaluate(() => window.journal)).map((x) => x[0]), n = j.filter((x) => x === 'légende').length;
    r.attendre(n === 6 && j.filter((x) => x === 'fin').length >= n && !/légende( voix)? légende/.test(j.join(' ')), `film : ${n} légendes, chaque phrase dite en entier avant la suivante`);
    await p.click('[data-revoir]');
    await p.waitForTimeout(600);
    await p.click('[data-suite]');
    r.attendre(await gabarit(p) === 'pratique', '« Continuer » reste possible pendant une phrase');
  },

  // Critère 10 : tout au clavier
  async clavier() {
    const p = await ouvrir('ordinateur');
    const entree = async (sel) => { await p.focus(sel); await p.keyboard.press('Enter'); };
    await p.keyboard.press('Tab');
    const contour = await p.evaluate(() => { const s = getComputedStyle(document.activeElement); return document.activeElement !== document.body && s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; });
    r.attendre(contour, 'le contour de l\'élément choisi se voit');
    await vers(p, 'virage');
    let n = 0;
    while (await gabarit(p) !== 'pratique' && n++ < 12) {
      if (await gabarit(p) === 'question') { await entree('.choix button:nth-child(1)'); r.attendre(await p.isVisible('.retour.bon, .retour.autre'), 'chaque réponse montre son explication'); }
      await entree('[data-suite]');
    }
    await pret(p); await suivreMachine(p);
    await p.keyboard.down('ArrowUp'); await etat(p, '(e) => e.v > 0.5');
    await p.keyboard.down('ArrowRight'); await etat(p, '(e) => e.volant < -0.1');
    await p.keyboard.up('ArrowRight'); await p.keyboard.up('ArrowUp');
    await p.keyboard.down('Space'); await etat(p, '(e) => e.v < 0.1'); await p.keyboard.up('Space');
    r.attendre(true, 'clavier : avancer, tourner à droite, freiner');
    await p.keyboard.press('Escape');
    r.attendre(await p.isVisible('.carte [data-r]'), 'Échap ouvre la pause');
    await entree('.carte [data-r]');
    await conduire(p, 'virage', 'vite');
    await p.waitForSelector('.carte [data-c]');
    const carte = await p.textContent('.carte');
    r.attendre(/ralenti/i.test(carte) && !/bravo|échec|point|note/i.test(carte), 'virage pris vite : la carte nomme le geste, sans note ni verdict');
    await vers(p, 'bilan');
    r.attendre(await p.locator('.gestes.revoir li').count() === 1 && await p.locator('.gestes.reste li').count() === 10, 'bilan partiel : le geste à revoir, puis ce qui reste à faire');
    await entree('.gestes.revoir button');
    r.attendre(await gabarit(p) === 'pratique', '« Refaire » ouvre la pratique de ce geste');
    await p.reload(); await p.waitForFunction(() => window.Socle);
    await vers(p, 'accueil');
    r.attendre(/Reprendre/.test(await p.textContent('[data-suite]')), 'au retour, l\'accueil propose de reprendre');
  },

  async tactile() {
    const p = await ouvrir('telephone-paysage');
    await vers(p, 'virage', await rang(p, 'virage', 'pratique'));
    await pret(p); await suivreMachine(p);
    const ordre = await p.$$eval('.pedale', (l) => l.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map((e) => e.dataset.c));
    r.attendre(ordre.join() === 'freiner,reculer,avancer', `pédales : frein à gauche, accélérateur à droite (${ordre.join(', ')})`);
    const v = await p.locator('.volant').boundingBox(), a = await p.locator('[data-c=avancer]').boundingBox();
    await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await etat(p, '(e) => e.v > 0.4'); await p.mouse.up();
    const cx = v.x + v.width / 2, cy = v.y + v.height / 2, q = v.width * 0.4;
    await p.mouse.move(cx, cy - q); await p.mouse.down();
    for (let i = 1; i <= 8; i++) await p.mouse.move(cx + q * Math.sin(i * 0.2), cy - q * Math.cos(i * 0.2));
    await etat(p, '(e) => e.volant < -0.2'); await p.mouse.up();
    r.attendre(true, 'écran tactile : pédale, puis volant vers la droite');
    await conduire(p, 'virage', 'bien');
    await p.waitForSelector('.carte [data-c]');
    await p.tap('.carte [data-c]');
    r.attendre(await gabarit(p) === 'pratique', 'un toucher trop rapide ne ferme pas la carte de fin');
    await p.waitForTimeout(1000); await p.tap('.carte [data-c]');
    r.attendre(await p.evaluate(() => window.Socle.etat().id) === 'charge', '« Continuer » passe au module suivant');
    await vers(p, 'depart', await rang(p, 'depart', 'pratique'));
    await pret(p);
    await p.tap('.actions [data-c=ceinture]');
    await p.waitForFunction(() => document.querySelector('[data-c=ceinture]').getAttribute('aria-pressed') === 'true', null, { timeout: 10000 });
    r.attendre(true, 'écran tactile : la ceinture se boucle d\'un toucher');
    await vers(p, 'inspection', await rang(p, 'inspection', 'pratique'));
    await inspecter(p);
    r.attendre(await p.isVisible('.carte .principal'), 'inspection : chaque point se fait au toucher, jusqu\'à la fin');
    const q2 = await ouvrir('telephone-portrait');
    await vers(q2, 'virage', await rang(q2, 'virage', 'pratique'));
    r.attendre(await q2.isVisible('.tourner'), 'téléphone à la verticale : l\'image demande de tourner l\'appareil');
  },

  async reglages() {
    const p = await ouvrir('televiseur', { son: true });
    await vers(p, 'virage');
    await p.click('[data-reglages]'); await p.click('summary'); await p.click('[data-classe]'); await p.keyboard.press('Escape');
    r.attendre(await p.getAttribute('[data-son]', 'aria-pressed') === 'false', 'mode classe : narration coupée au départ');
    const i0 = (await p.evaluate(() => window.Socle.etat())).i;
    await p.keyboard.press('ArrowRight');
    r.attendre((await p.evaluate(() => window.Socle.etat())).i === i0 + 1, 'mode classe : une touche, un écran');
    await vers(p, 'virage', await rang(p, 'virage', 'demonstration'));
    await p.waitForTimeout(500); await p.keyboard.press('Space');
    r.attendre(/Lecture|Relancer|Reprendre/i.test(await p.getAttribute('.film [data-pause]', 'aria-label')), 'mode classe : Espace fige l\'image');
    await p.reload(); await p.waitForFunction(() => window.Socle);
    r.attendre(await p.evaluate(() => document.documentElement.dataset.mode) === 'classe', 'le mode classe est gardé sur l\'appareil');
    // correction d'un texte : proposée, puis exportée ; rien n'est publié
    await vers(p, 'virage');
    await p.click('[data-reglages]'); await p.click('[data-corriger]');   // en mode classe, la partie du formateur est ouverte
    const avant = await p.textContent('h1');
    await p.click('h1'); await p.fill('#correction', `${avant} (essai)`); await p.click('[data-ok]');
    const f = await p.evaluate(() => window.Socle.corrige.fichier());
    r.attendre(/^corrections-.*\.md$/.test(f.nom) && f.texte.includes(`${avant} (essai)`) && f.texte.includes(avant), `correction exportée dans un fichier (${f.nom})`);
    // 200 % : le texte double vraiment
    const q = await ouvrir('ordinateur');
    const taille = () => q.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    const t0 = await taille();
    await q.click('[data-reglages]'); for (let k = 0; k < 5; k++) await q.click('[data-t="1"]');
    r.attendre(await taille() >= 1.99 * t0, `texte agrandi de ${t0} à ${await taille()} px`);
  },

  async secours() {
    const sansTrois = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...x) { return /webgl/.test(k) ? null : g.call(this, k, ...x); }; };
    const p = await ouvrir('telephone-paysage', { avant: sansTrois });
    for (const id of await p.evaluate(() => window.Socle.ctx.modules.filter((m) => m.partie === 'faire').map((m) => m.id))) {
      await vers(p, id, await rang(p, id, 'pratique'));
      r.attendre(await p.waitForSelector('.film video', { timeout: 20000 }).then(() => true, () => false), `sans 3D, ${id} : la vidéo remplace la pratique`);
    }
    const q = await ouvrir('ordinateur');   // animations réduites : les plans restent fixes, sans son
    await vers(q, 'virage', await rang(q, 'virage', 'demonstration'));
    await q.waitForTimeout(1200);
    const [a, b] = await q.evaluate(async () => { const v = document.querySelector('video'), x = v.currentTime; await new Promise((f) => setTimeout(f, 1000)); return [x, v.currentTime]; });
    r.attendre(a === b && a > 2, `animations réduites : l'image finale du plan reste fixe (${a.toFixed(1)} s)`);
    await q.waitForFunction(() => document.querySelector('[data-revoir]')?.hidden === false, null, { timeout: 60000 });
    r.attendre(true, 'sans son ni mouvement, la démonstration va au bout avec ses légendes');
    // hors ligne, après une première visite
    const c = await nav.newContext(), h = await c.newPage();
    await h.goto(ADRESSE); await h.evaluate(() => navigator.serviceWorker.ready); await h.waitForTimeout(3000);
    await c.setOffline(true);
    const ok = await h.reload({ timeout: 15000 }).then(() => h.waitForFunction(() => window.Socle, null, { timeout: 8000 })).then(() => true, () => false);
    r.attendre(ok, 'hors ligne : la formation s\'ouvre après une première visite');
  },
};
const choix = Object.keys(ESSAIS).filter((k) => process.argv.length < 3 || process.argv.includes(k));
for (const k of choix) await ESSAIS[k]().catch((e) => r.attendre(false, `${k} : ${e.message.split('\n')[0]}`));
await r.finir(nav);
