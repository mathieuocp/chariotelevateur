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
      const def = window.Pilotes[k][n], pilote = Array.isArray(def) ? def[0] : def, a = window.m, etapes = [], erreurs = [];
      let fin = null;
      a.demarrer(k, { surEtape: (e) => etapes.push(e), surErreur: (g) => erreurs.push(g), surFin: (f) => { fin = f; } });
      a.pause();
      let volant = 0, avant = a.chariot.steer, i = 0;
      for (; i < 120 * 90 && !fin; i++) {
        a.commandes.actif = true;
        a.essaiPas(1, pilote(a, a.chariot, a.essai()));
        volant = Math.max(volant, Math.abs(a.chariot.steer - avant) * 120); avant = a.chariot.steer;
      }
      return { fin, etapes, erreurs, attendu: Array.isArray(def) ? def[1] : null, duree: i / 120, etat: a.etat(), prevues: window.Socle.ctx.modules.find((m) => m.id === k).ecrans.at(-1).etapes.map((e) => e.id) };
    }, [id, nom]);
    const f = x.fin;
    if (x.attendu) r.attendre(f?.gestes.includes(x.attendu) && x.erreurs.every((g) => f.gestes.includes(g)), `${id}, ${nom} : geste « ${x.attendu} » (${f ? `${f.cause}, ${f.gestes.join(', ') || 'aucun geste'}` : `pas de fin ${JSON.stringify(x.etat)}`} ; montré en route : ${x.erreurs.join(', ') || 'rien'})`);
    else r.attendre(f?.cause === 'arrivee' && !f.gestes.length && !x.erreurs.length && x.etapes.join() === x.prevues.join(), `${id}, bien conduit en ${x.duree.toFixed(0)} s (${f ? `${f.cause}, ${f.gestes.join(', ') || 'aucun geste'}` : `pas de fin ${JSON.stringify(x.etat)}`} ; étapes ${x.etapes.join(', ')})`);
  }
}
await r.finir(nav);
