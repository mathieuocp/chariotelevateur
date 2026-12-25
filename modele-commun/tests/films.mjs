// Rythme des films : la vraie vie, jamais un film accéléré (remarque du propriétaire du 25 décembre 2026).
// Au plus 10 km/h, 1,7 tour de volant par seconde, et aucun départ ni freinage plus brusque que celui d'un vrai chariot.
//   node modele-commun/tests/films.mjs [film…]
import path from 'node:path';
import esbuild from 'esbuild';
import { RACINE, ouvrirNavigateur, rapport } from './commun.mjs';

const TOURS = 2.25 / 1.25;   // tours de volant par radian de braquage (src/forklift.js)
const LIMITES = { vitesse: 10, volant: 1.7, acceleration: 4 };
const r = rapport(), nav = await ouvrirNavigateur(), p = await nav.newPage();
const code = (await esbuild.build({ entryPoints: [path.join(RACINE, 'formations/chariot/machine/film.js')], bundle: true, write: false, format: 'iife', loader: { '.webp': 'dataurl', '.png': 'dataurl' } })).outputFiles[0].text;
await p.setContent('<canvas id="c"></canvas>');
await p.addScriptTag({ content: code });
const films = await p.evaluate(() => { window.f = window.Film.ouvrir(document.getElementById('c')); window.f.taille(48, 36); return window.f.films; });
for (const id of Object.keys(films).filter((k) => process.argv.length < 3 || process.argv.includes(k))) {
  const mesures = await p.evaluate(([k, plans]) => {
    window.f.choisir(k);
    let avant = null;
    return plans.map((pl) => {
      const m = { id: pl.id, vitesse: 0, volant: 0, acceleration: 0, penche: false };
      for (let t = pl.de; t < pl.a - 0.02; t += 1 / 24) {
        const e = window.f.image(t);
        if (!e.penche) m.vitesse = Math.max(m.vitesse, Math.abs(e.v) * 3.6);
        if (avant && t - pl.de > 0.05) {
          m.volant = Math.max(m.volant, Math.abs(e.volant - avant.volant) * 24);
          if (!e.penche) m.acceleration = Math.max(m.acceleration, Math.abs(e.v - avant.v) * 24);
        }
        m.penche ||= !!e.penche;
        m.perdu ||= e.perdu;
        avant = e;
      }
      return m;
    });
  }, [id, films[id]]);
  for (const m of mesures) {
    m.volant *= TOURS;
    r.attendre(!m.perdu && Object.entries(LIMITES).every(([k, max]) => m[k] <= max + 0.01), `film ${id}, ${m.id} : ${m.vitesse.toFixed(1)} km/h, volant ${m.volant.toFixed(2)} tour/s, ${m.acceleration.toFixed(1)} m/s²${m.penche ? ', le chariot bascule' : ''}${m.perdu ? ', une charge disparaît' : ''}`);
  }
}
await r.finir(nav);
