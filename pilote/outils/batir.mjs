// Construit la formation dans pilote/site/ et contrôle le contenu. Une erreur arrête la construction.
//   node pilote/outils/batir.mjs                contrôle complet
//   node pilote/outils/batir.mjs --brouillon    accepte les phrases sans enregistrement (voix de l'appareil)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { phrases } from './phrases.mjs';

const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const F = path.join(RACINE, 'formations/chariot'), SITE = path.join(RACINE, 'site');
const brouillon = process.argv.includes('--brouillon');
const lire = (p) => JSON.parse(readFileSync(p, 'utf8'));

const formation = lire(path.join(F, 'formation.json'));
const ui = lire(path.join(RACINE, `socle/${formation.langue}.json`));
const sources = lire(path.join(F, 'sources.json'));
const points = lire(path.join(F, 'images/points.json'));
const modules = formation.modules.map((m) => lire(path.join(F, formation.langue, `${m}.json`)));
const dossierVoix = path.join(F, 'voix', formation.langue);
const voix = existsSync(dossierVoix) ? readdirSync(dossierVoix).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)) : [];

// --- Contrôles
const MAX = { fiche: 30, demonstration: 12, question: 40, pratique: 15, bilan: 40 };
const mots = (...t) => t.flat().filter(Boolean).join(' ').split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length;
const plusLong = (l) => l.reduce((a, b) => (mots(b) > mots(a) ? b : a), '');
// mots affichés en même temps, dans le pire cas (titre, texte, étiquettes, boutons)
const COMPTE = {
  fiche: (e) => mots(e.titre, e.reperes.map((r) => r.texte), e.raison, ui.source, e.bouton),
  demonstration: (e) => mots(plusLong(e.segments.map((s) => s.texte)), ui.revoir, e.bouton),
  question: (e) => mots(e.titre, e.choix.map((c) => c.texte), plusLong(e.choix.map((c) => c.retour)), ui.source, e.bouton),
  pratique: (e) => Math.max(mots(e.consigne, ui.avancer, ui.freiner, ui.tourner, ui.espace), mots(e.transition, ui.commencer)),
  bilan: (e) => Math.max(mots(e.titre, Object.values(e.gestes).sort((a, b) => mots(b) - mots(a)).slice(0, 3), ui.revoirModule, ui.refaire),
    mots(e.titreReussi, e.reussi, ui.revoirModule, ui.refaire)),
};
const erreurs = [], avis = [];
for (const m of modules) {
  m.ecrans.forEach((e, i) => {
    const ou = `${m.id}, écran ${i + 1} (${e.gabarit})`;
    if (!COMPTE[e.gabarit]) { erreurs.push(`${ou} : gabarit inconnu`); return; }
    const n = COMPTE[e.gabarit](e);
    console.log(`${ou} : ${n} mots sur ${MAX[e.gabarit]}`);
    if (n > MAX[e.gabarit]) erreurs.push(`${ou} : ${n} mots, maximum ${MAX[e.gabarit]}`);
    if (!sources[e.source]) erreurs.push(`${ou} : source manquante`);
    if (e.image && (!points[e.image] || !existsSync(path.join(F, `images/${e.image}.webp`)))) erreurs.push(`${ou} : image « ${e.image} » manquante`);
    if ((e.image || e.film) && !e.description) erreurs.push(`${ou} : description de l'image manquante`);
    if (e.film && !existsSync(path.join(F, 'images', e.film))) erreurs.push(`${ou} : film manquant`);
    if (e.gabarit === 'question' && e.choix.filter((c) => c.bon).length !== 1) erreurs.push(`${ou} : une seule bonne réponse attendue`);
    if (['fiche', 'question', 'pratique'].includes(e.gabarit) && !e.narration) erreurs.push(`${ou} : narration manquante`);
  });
}
const manquantes = phrases(modules).filter((p) => !voix.includes(p.cle));
for (const p of manquantes) (brouillon ? avis : erreurs).push(`sans enregistrement : ${p.texte}`);
if (avis.length) console.log(`${avis.length} phrase(s) dite(s) par la voix de l'appareil, faute d'enregistrement.`);
if (erreurs.length) { console.error(`\nConstruction arrêtée :\n- ${erreurs.join('\n- ')}`); process.exit(1); }

// --- Construction
rmSync(SITE, { recursive: true, force: true });
mkdirSync(path.join(SITE, 'polices'), { recursive: true });
const commun = { bundle: true, minify: true, format: 'iife', target: 'es2020', loader: { '.webp': 'dataurl', '.png': 'dataurl' } };
const donnees = { formation, ui, modules, sources, points, voix };
const app = await esbuild.build({ ...commun, entryPoints: [path.join(RACINE, 'socle/application.js')], write: false });
writeFileSync(path.join(SITE, 'application.js'), `window.FORMATION=${JSON.stringify(donnees)};\n${app.outputFiles[0].text}`);
await esbuild.build({ ...commun, entryPoints: [path.join(F, 'machine/pratique.js')], outfile: path.join(SITE, 'pratique.js') });
await esbuild.build({ entryPoints: [path.join(RACINE, 'socle/style.css')], minify: true, external: ['*.woff2'], bundle: true, outfile: path.join(SITE, 'style.css') });
const premier = modules[0].ecrans[0];
const html = readFileSync(path.join(RACINE, 'socle/index.html'), 'utf8')
  .replaceAll('{{langue}}', formation.langue).replaceAll('{{titre}}', `${modules[0].titre} – ${formation.titre}`).replaceAll('{{image}}', premier.image);
writeFileSync(path.join(SITE, 'index.html'), html);
for (const f of ['barlow-400-latin', 'barlow-600-latin', 'barlow-condensed-700-latin']) cpSync(path.join(RACINE, `../assets/polices/${f}.woff2`), path.join(SITE, `polices/${f}.woff2`));
cpSync(path.join(F, 'images'), path.join(SITE, 'images'), { recursive: true, filter: (f) => !f.endsWith('.json') });
if (voix.length) cpSync(dossierVoix, path.join(SITE, 'voix', formation.langue), { recursive: true });
console.log('Formation construite dans pilote/site/');
