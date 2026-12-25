// Construit la formation dans modele-commun/site/ et contrôle le contenu. Une erreur arrête la construction.
//   node modele-commun/outils/batir.mjs                contrôle complet
//   node modele-commun/outils/batir.mjs --brouillon    accepte les phrases sans enregistrement (voix de l'appareil)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import esbuild from 'esbuild';
import { F, MAX, RACINE, SITE, compter, contenu, ecransGeneraux, importer } from './commun.mjs';
import { phrases } from './phrases.mjs';

const brouillon = process.argv.includes('--brouillon');
const c = contenu(), { formation, modules, sources, points, ui, textes, commandes, voix } = c;
const { PICTOS, VOLANT } = await importer('machine/pictos.js');
const { PRATIQUES } = await importer('machine/pratiques.js');
const { SITUATIONS } = await importer('machine/equilibre.js');
const { PIECES } = await importer('machine/pieces.js');

// --- Contrôles du contenu
const erreurs = [], avis = [];
const image = (i) => existsSync(path.join(F, `images/${i}.webp`));
const controler = (e, ou, id) => {
  const n = compter(e, c, PRATIQUES[id]?.commandes);
  if (n === undefined) { erreurs.push(`${ou} : gabarit inconnu`); return; }
  if (n > MAX[e.gabarit]) erreurs.push(`${ou} : ${n} mots, maximum ${MAX[e.gabarit]}`);
  if ([e.source, ...(e.aussi || [])].some((k) => !sources[k])) erreurs.push(`${ou} : source manquante`);
  if (e.image && !image(e.image)) erreurs.push(`${ou} : image « ${e.image} » manquante`);
  if ((e.image || e.film) && !e.description && e.gabarit !== 'pratique') erreurs.push(`${ou} : description de l'image manquante`);
  if (e.reperes?.some((r) => r.point && !points[e.image]?.[r.point])) erreurs.push(`${ou} : repère sans point sur l'image`);
  if (e.lettres?.some((l) => !points[e.image]?.[l])) erreurs.push(`${ou} : lettre sans point sur l'image`);
  if (e.film && !(existsSync(path.join(F, `images/${e.film}.mp4`)) && image(`film-${e.film}`))) erreurs.push(`${ou} : film manquant`);
  if (e.segments?.some((s) => s.de === undefined)) erreurs.push(`${ou} : plan du film inconnu`);
  if (e.gabarit === 'question' && e.choix.filter((x) => x.bon).length !== 1) erreurs.push(`${ou} : une seule bonne réponse attendue`);
  if (['pieces', 'fiche', 'question', 'equilibre', 'accueil', 'bilan'].includes(e.gabarit) && !e.narration) erreurs.push(`${ou} : narration manquante`);
  if (e.pieces?.some((x) => !PIECES[x.id] || !image(`piece-${x.id}`))) erreurs.push(`${ou} : pièce inconnue de la machine ou sans image`);
  if (e.module && !modules.some((m) => m.id === e.module)) erreurs.push(`${ou} : module « ${e.module} » inconnu`);
  if (e.situations?.some((s) => !SITUATIONS[s.id])) erreurs.push(`${ou} : situation inconnue de la machine`);
  if (e.gabarit === 'pratique') {
    const p = PRATIQUES[id], ids = p.points || p.etapes.map((x) => x.id);
    if (ids.join() !== e.etapes.map((x) => x.id).join()) erreurs.push(`${ou} : étapes différentes de la machine (${ids.join(', ')})`);
  }
};
for (const m of modules) {
  if (!image(m.carte)) erreurs.push(`${m.id} : image de la carte manquante`);
  m.ecrans.forEach((e, i) => controler(e, `${m.id}, écran ${i + 1} (${e.gabarit})`, m.id));
}
for (const e of ecransGeneraux(c)) controler(e, e.gabarit);
for (const p of phrases(c).filter((x) => !voix.includes(x.cle))) (brouillon ? avis : erreurs).push(`sans enregistrement : ${p.texte}`);
if (avis.length) console.log(`${avis.length} phrase(s) dite(s) par la voix de l'appareil, faute d'enregistrement.`);
if (erreurs.length) { console.error(`\nConstruction arrêtée :\n- ${erreurs.join('\n- ')}`); process.exit(1); }

// --- Construction
rmSync(SITE, { recursive: true, force: true });
mkdirSync(path.join(SITE, 'polices'), { recursive: true });
const commun = { bundle: true, minify: true, format: 'iife', target: 'es2020', loader: { '.webp': 'dataurl', '.png': 'dataurl' } };
const donnees = { formation, textes, ui, modules, sources, points, commandes, pictos: PICTOS, volant: VOLANT, voix };
const app = await esbuild.build({ ...commun, entryPoints: [path.join(RACINE, 'socle/application.js')], write: false });
writeFileSync(path.join(SITE, 'application.js'), `window.FORMATION=${JSON.stringify(donnees)};\n${app.outputFiles[0].text}`);
await esbuild.build({ ...commun, entryPoints: [path.join(F, 'machine/pratique.js')], outfile: path.join(SITE, 'pratique.js') });
await esbuild.build({ entryPoints: [path.join(RACINE, 'socle/style.css')], minify: true, external: ['*.woff2'], bundle: true, outfile: path.join(SITE, 'style.css') });
writeFileSync(path.join(SITE, 'index.html'), readFileSync(path.join(RACINE, 'socle/index.html'), 'utf8')
  .replaceAll('{{langue}}', formation.langue).replaceAll('{{titre}}', textes.titre).replaceAll('{{description}}', textes.recherche).replaceAll('{{image}}', textes.accueil.image));
for (const f of ['barlow-400-latin', 'barlow-600-latin', 'barlow-condensed-700-latin']) cpSync(path.join(RACINE, `../assets/polices/${f}.woff2`), path.join(SITE, `polices/${f}.woff2`));
// seulement les images et les films que la formation montre
const montrees = new Set([textes.libre.image, ...modules.map((m) => m.carte)]);
for (const e of [...modules.flatMap((m) => m.ecrans), ...ecransGeneraux(c)]) { if (e.image) montrees.add(e.image); if (e.film) montrees.add(`film-${e.film}`); for (const x of e.pieces || []) montrees.add(`piece-${x.id}`); }
mkdirSync(path.join(SITE, 'images'), { recursive: true });
for (const i of montrees) cpSync(path.join(F, `images/${i}.webp`), path.join(SITE, `images/${i}.webp`));
for (const e of modules.flatMap((m) => m.ecrans)) if (e.film) cpSync(path.join(F, `images/${e.film}.mp4`), path.join(SITE, `images/${e.film}.mp4`));
for (const l of formation.logos) cpSync(path.join(RACINE, '..', l.fichier), path.join(SITE, 'images', path.basename(l.fichier)));
// seulement les enregistrements utiles à cette version
const utiles = new Set(phrases(c).map((p) => p.cle));
mkdirSync(path.join(SITE, 'voix', formation.langue), { recursive: true });
for (const v of voix) if (utiles.has(v)) cpSync(path.join(F, 'voix', formation.langue, `${v}.mp3`), path.join(SITE, 'voix', formation.langue, `${v}.mp3`));
// mode hors ligne : la liste des fichiers et une version qui change avec eux
const fichiers = readdirSync(SITE, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.relative(SITE, path.join(f.parentPath, f.name)).replaceAll('\\', '/')).sort();
const empreinte = createHash('sha256');
for (const f of fichiers) empreinte.update(f).update(readFileSync(path.join(SITE, f)));
writeFileSync(path.join(SITE, 'sw.js'), readFileSync(path.join(RACINE, 'socle/sw.js'), 'utf8')
  .replace('{{version}}', `${formation.id}-${empreinte.digest('hex').slice(0, 12)}`)
  .replace('{{base}}', JSON.stringify(['./', ...fichiers.filter((f) => !f.endsWith('.mp4'))])).replace('{{films}}', JSON.stringify(fichiers.filter((f) => f.endsWith('.mp4')))));
console.log(`Formation construite dans modele-commun/site/ : ${modules.length} modules, ${fichiers.length + 1} fichiers.`);
