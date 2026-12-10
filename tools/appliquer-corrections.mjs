// Intègre dans les fichiers sources les corrections de textes faites par le formateur dans editeur.html.
//
// Fonctionnement
//   - Le formateur corrige les textes dans editeur.html. Ses corrections s'accumulent dans
//     corrections/textes.json, sur la branche « corrections-textes » du dépôt (jamais sur main).
//   - Pendant la période d'édition, rien n'est publié et la voix n'est pas réenregistrée.
//   - À la version suivante (avec l'accord du propriétaire), on lance cet outil : chaque texte « avant »
//     est remplacé par le texte « après » dans son fichier source (remplacement exact de la chaîne écrite
//     entre guillemets, ou du texte entre deux balises pour index.html). Ensuite :
//         npm run build && npm run textes
//     puis la publication habituelle (/publier). Après la fusion dans main, la narration enregistre
//     une seule fois les phrases modifiées.
//   - Une correction dont le texte « avant » n'est plus trouvé (texte déjà changé dans le code depuis)
//     est signalée et laissée de côté : la régler à la main.
//   - Après l'intégration, vider la liste en attente : sur la branche corrections-textes, remplacer
//     corrections/textes.json par {"format":1,"corrections":[]} (l'historique Git garde tout).
//
// Usage (depuis la racine du dépôt)
//   node tools/appliquer-corrections.mjs                 lit la branche corrections-textes (git fetch origin)
//   node tools/appliquer-corrections.mjs fichier.json    lit un fichier local
//   options : --essai   montre ce qui serait fait, sans rien écrire
//             --racine <dossier>   applique dans un autre dossier (essais)
//
// Format de corrections/textes.json (écrit par editeur.html)
//   { "format": 1, "corrections": [ { "id", "endroit", "fichier", "ligne", "guillemet", "rang", "nombre",
//       "source", "avant", "apres", "date" } ] }
//   guillemet : ' " ` ou html ; source : le texte exact entre les guillemets dans le fichier ;
//   rang : n-ième apparition de ce texte dans le fichier (utile seulement s'il y figure plusieurs fois) ;
//   nombre : nombre d'apparitions quand la liste a été faite (s'il a changé, la correction est signalée).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const essai = args.includes('--essai');
const ri = args.indexOf('--racine');
const racine = ri >= 0 ? path.resolve(args[ri + 1]) : process.cwd();
const fichierJson = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--racine');

function lire() {
  if (fichierJson) return fs.readFileSync(fichierJson, 'utf8');
  console.log('Lecture de la branche corrections-textes (git fetch origin corrections-textes)…');
  execFileSync('git', ['fetch', 'origin', 'corrections-textes'], { stdio: 'inherit' });
  return execFileSync('git', ['show', 'FETCH_HEAD:corrections/textes.json'], { encoding: 'utf8' });
}

// texte → chaîne écrite dans la source, avec les mêmes guillemets
export function encoder(texte, guillemet, sourceAvant = '') {
  if (guillemet === 'html') return texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // caractères que la source écrivait en \uXXXX (espace insécable, par exemple) : on les garde ainsi
  const esc = new Set([...sourceAvant.matchAll(/\\u([0-9a-fA-F]{4})/g)].map((m) => String.fromCharCode(parseInt(m[1], 16))));
  let out = '';
  for (const ch of texte) {
    if (ch === '\\') out += '\\\\';
    else if (ch === guillemet) out += '\\' + ch;
    else if (ch === '\n') out += '\\n';
    else if (ch === '\t') out += '\\t';
    else if (ch === '\r') out += '\\r';
    else if (esc.has(ch) || ch.charCodeAt(0) < 0x20) out += '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0');
    else out += ch;
  }
  if (guillemet === '`') out = out.replace(/\$\{/g, '\\${');
  return out;
}

const positions = (src, s) => { const p = []; let at = -1; while ((at = src.indexOf(s, at + 1)) !== -1) p.push(at); return p; };

function appliquer(liste) {
  const fichiers = new Map(); // fichier → texte d'origine
  const parFichier = new Map(); // fichier → [{ at, ancien, nouveau }]
  const faites = [], introuvables = [];
  for (const c of liste) {
    if (!c || !c.fichier || typeof c.apres !== 'string') { introuvables.push({ c, raison: 'correction incomplète' }); continue; }
    if (c.apres === c.avant) continue;
    if (c.fichier.includes('..') || path.isAbsolute(c.fichier)) { introuvables.push({ c, raison: 'fichier refusé' }); continue; }
    const f = path.join(racine, c.fichier);
    if (!fichiers.has(f)) {
      if (!fs.existsSync(f)) { introuvables.push({ c, raison: 'fichier absent' }); continue; }
      fichiers.set(f, fs.readFileSync(f, 'utf8'));
      parFichier.set(f, []);
    }
    // toutes les positions se cherchent dans le fichier d'origine ; les remplacements se font à la fin
    const src = fichiers.get(f);
    const q = c.guillemet || "'";
    const borne = (s) => (q === 'html' ? s : q + s + q);
    // la chaîne exacte de la source ; à défaut, le texte « avant » réécrit avec les mêmes guillemets
    const essais = [c.source, encoder(c.avant ?? '', q, c.source || '')].filter((s, i, a) => typeof s === 'string' && s && a.indexOf(s) === i);
    let trouve = null;
    for (const s of essais) {
      const p = positions(src, borne(s));
      if (p.length) { trouve = { s, p }; break; }
    }
    if (!trouve) { introuvables.push({ c, raison: 'texte « avant » introuvable (déjà appliquée, ou changé depuis)' }); continue; }
    // texte écrit plusieurs fois : si l'une des apparitions a déjà été changée (correction déjà appliquée,
    // ou code modifié depuis), on ne sait plus laquelle est la bonne
    if (Number.isInteger(c.nombre) && trouve.p.length !== c.nombre && (trouve.p.length > 1 || c.nombre > 1)) {
      introuvables.push({ c, raison: `texte présent ${trouve.p.length} fois au lieu de ${c.nombre} (déjà appliquée ?)` }); continue;
    }
    let at = trouve.p[0];
    if (trouve.p.length > 1) {
      if (Number.isInteger(c.rang) && c.rang < trouve.p.length) at = trouve.p[c.rang];
      console.log(`  attention : texte présent ${trouve.p.length} fois dans ${c.fichier}, apparition n° ${(trouve.p.indexOf(at)) + 1} remplacée`);
    }
    const lst = parFichier.get(f);
    if (lst.some((r) => r.at === at)) { introuvables.push({ c, raison: 'même texte corrigé deux fois' }); continue; }
    lst.push({ at, ancien: borne(trouve.s), nouveau: borne(encoder(c.apres, q, trouve.s)) });
    faites.push(c);
  }
  const resultat = new Map(); // fichiers modifiés seulement ; remplacements de la fin vers le début
  for (const [f, src] of fichiers) {
    let out = src;
    for (const r of parFichier.get(f).sort((x, y) => y.at - x.at)) out = out.slice(0, r.at) + r.nouveau + out.slice(r.at + r.ancien.length);
    if (out !== src) resultat.set(f, out);
  }
  return { fichiers: resultat, faites, introuvables };
}

const court = (s) => { s = String(s ?? '').replace(/\s+/g, ' '); return s.length > 90 ? s.slice(0, 87) + '…' : s; };

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  let donnees;
  try { donnees = JSON.parse(lire()); } catch (e) { console.error('Lecture impossible des corrections :', e.message); process.exit(2); }
  const liste = Array.isArray(donnees) ? donnees : donnees.corrections || [];
  console.log(`${liste.length} correction(s) en attente.${essai ? ' (essai : rien n\'est écrit)' : ''}`);
  const { fichiers, faites, introuvables } = appliquer(liste);
  for (const c of faites) console.log(`OK  ${c.fichier} · ${c.endroit || c.id}\n    avant : ${court(c.avant)}\n    après : ${court(c.apres)}`);
  for (const { c, raison } of introuvables) console.log(`À RÉGLER À LA MAIN  ${c && c.fichier} · ${(c && (c.endroit || c.id)) || '?'} : ${raison}\n    avant : ${court(c && c.avant)}\n    après : ${court(c && c.apres)}`);
  if (!essai) for (const [f, src] of fichiers) fs.writeFileSync(f, src);
  console.log(`\n${faites.length} appliquée(s), ${introuvables.length} à régler à la main.`);
  if (faites.length && !essai) console.log('Ensuite : npm run build && npm run textes');
  process.exit(introuvables.length ? 1 : 0);
}
export { appliquer };
