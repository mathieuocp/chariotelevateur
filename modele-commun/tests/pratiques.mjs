// Chaque pratique, conduite par un pilote automatique : faisable, dans l'ordre des étapes, et chaque erreur donne le bon geste.
//   node modele-commun/tests/pratiques.mjs [module…]
import path from 'node:path';
import esbuild from 'esbuild';
import { ADRESSE, RACINE, ouvrirNavigateur, rapport } from './commun.mjs';

const r = rapport();
const code = (await esbuild.build({ entryPoints: [path.join(RACINE, 'tests/pilotes.js')], bundle: true, write: false, format: 'iife', loader: { '.webp': 'dataurl', '.png': 'dataurl' } })).outputFiles[0].text;
const nav = await ouvrirNavigateur();
const p = await nav.newPage({ viewport: { width: 200, height: 150 } });
p.on('pageerror', (e) => r.attendre(false, `JavaScript : ${e.message}`));
await p.goto(ADRESSE);
await p.waitForFunction(() => window.Socle);
await p.addScriptTag({ content: code });
await p.evaluate(async () => { window.m = await window.Socle.ctx.machine(); });
const modules = await p.evaluate(() => Object.keys(window.Pilotes));
for (const id of modules.filter((x) => process.argv.length < 3 || process.argv.includes(x))) {
  for (const nom of await p.evaluate((k) => Object.keys(window.Pilotes[k]), id)) {
    const x = await p.evaluate(([k, n]) => {
      const def = window.Pilotes[k][n], pilote = Array.isArray(def) ? def[0] : def, a = window.m, etapes = [], erreurs = [], vus = {};
      let fin = null, premiere = null;
      a.demarrer(k, { surEtape: (e, x) => { etapes.push(e); a.essai() && (a.essai().x_action = x); premiere = x; }, surAction: (x) => { a.essai().x_action = x; }, surErreur: (g) => { if (window.Socle.ctx.modules.find((m) => m.id === k).ecrans.at(-1).gestes[g]) erreurs.push(g); }, surFin: (f) => { fin = f; } });
      a.pause();
      a.essai().x_action ??= premiere;
      let volant = 0, avant = a.chariot.steer, i = 0;
      for (; i < 120 * 90 && !fin; i++) {
        a.commandes.actif = true;
        a.essaiPas(1, pilote(a, a.chariot, a.essai()));
        // le chariot reste visible à chaque étape (rien devant lui)
        if (i % 60 === 0 && !fin && a.visible) { const e = etapes.at(-1); vus[e] = Math.min(vus[e] ?? 1, a.visible()); }
        volant = Math.max(volant, Math.abs(a.chariot.steer - avant) * 120); avant = a.chariot.steer;
      }
      return { fin, vus, etapes, erreurs, attendu: Array.isArray(def) ? def[1] : null, repris: Array.isArray(def) && !def[1], duree: i / 120, etat: a.etat(), prevues: window.Socle.ctx.modules.find((m) => m.id === k).ecrans.at(-1).etapes.map((e) => e.id) };
    }, [id, nom]);
    const f = x.fin;
    // « revenir » ne sert qu'après une erreur ; un chariot déjà lent devant les piétons passe l'étape « ralentir »
    const prevues = x.prevues.filter((e) => e !== 'revenir' && !(id === 'pietons' && e === 'ralentir' && !x.etapes.includes(e)));
    // stationnement : l'erreur se voit seulement quand le moteur est arrêté
    if (x.attendu) r.attendre(f?.gestes.includes(x.attendu) && (x.erreurs.includes(x.attendu) || id === 'stationnement'), `${id}, ${nom} : geste « ${x.attendu} » (${f ? `${f.cause}, ${f.gestes.join(', ') || 'aucun geste'}` : `pas de fin ${JSON.stringify(x.etat)}`} ; montré en route : ${x.erreurs.join(', ') || 'rien'})`);
    else if (x.repris) r.attendre(f?.cause === 'arrivee' && !f.gestes.length, `${id}, ${nom} : réussie en suivant l'aide (${f ? `${f.cause}, ${f.gestes.join(', ') || 'aucun geste'}` : `pas de fin ${JSON.stringify(x.etat)}`} ; étapes ${x.etapes.join(', ')})`);
    else r.attendre(f?.cause === 'arrivee' && !f.gestes.length && x.etapes.join() === prevues.join(), `${id}, bien conduit en ${x.duree.toFixed(0)} s (${f ? `${f.cause}, ${f.gestes.join(', ') || 'aucun geste'}` : `pas de fin ${JSON.stringify(x.etat)}`} ; étapes ${x.etapes.join(', ')})`);
    if (!x.attendu) r.attendre(Object.values(x.vus).every((v) => v >= 0.35), `${id}, ${nom} : chariot visible à chaque étape (${Object.entries(x.vus).map(([k, v]) => `${k} ${Math.round(v * 100)} %`).join(', ')})`);
  }
}
await r.finir(nav);
