// Mécanisme de révision : vérifie la formation contre la grille (cahier des charges et demandes du propriétaire),
// avant de la montrer. Écrit revision/rapport.md et ajoute une ligne à revision/journal.md.
//   node modele-commun/outils/reviser.mjs            construit, lance tous les essais, écrit le rapport
//   node modele-commun/outils/reviser.mjs --rapport  refait le rapport avec les derniers résultats
// Trois sortes de règles : « essai » et « texte » (mesurées ici), « oeil » (jugées sur captures par un relecteur qui n'a pas
// fait le travail : revision/regard.json), « personne » (formateur, participants, vrais appareils : jamais cochées ici).
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { RACINE, F, FORMATION, contenu } from './commun.mjs';

const REV = path.join(RACINE, 'revision'), JOURNAUX = path.join(REV, 'essais');
mkdirSync(JOURNAUX, { recursive: true });
const lire = (f, d) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : d);
const seulRapport = process.argv.includes('--rapport');

// Essais, par vagues : au plus deux navigateurs à la fois, et la mesure de vitesse toute seule
const VAGUES = [
  [['vitesse', 'vitesse.mjs']],
  [['voix', 'parcours.mjs', 'voix']],
  [['clavier', 'parcours.mjs', 'clavier'], ['reglages', 'parcours.mjs', 'reglages']],
  [['suite', 'parcours.mjs', 'suite'], ['aide', 'parcours.mjs', 'aide']],
  [['tactile', 'parcours.mjs', 'tactile'], ['secours', 'parcours.mjs', 'secours']],
  [['pratiques', 'pratiques.mjs'], ['films', 'films.mjs']],
  ...[['telephone-portrait', 'ordinateur'], ['telephone-paysage', 'televiseur'], ['tablette-portrait', 'tablette-paysage']].map((l) => l.map((f) => [`ecrans-${f}`, 'ecrans.mjs', f])),
];
const essayer = ([nom, fichier, ...args]) => new Promise((fini) => {
  const p = spawn('node', [path.join(RACINE, 'tests', fichier), ...args]);
  let s = '';
  const t0 = Date.now(), garde = setTimeout(() => p.kill(), 480000);
  p.stdout.on('data', (d) => { s += d; }); p.stderr.on('data', (d) => { s += d; });
  p.on('close', (code) => {
    clearTimeout(garde);
    if (code === null || (code && !/ERREUR/.test(s))) s += `\nERREUR  ${nom} : essai interrompu`;
    writeFileSync(path.join(JOURNAUX, `${nom}.txt`), s);
    console.log(`${code ? 'à corriger' : 'réussi    '}  ${nom} (${Math.round((Date.now() - t0) / 1000)} s)`);
    fini();
  });
});
if (!seulRapport) {
  const b = spawnSync('node', [path.join(RACINE, 'outils/batir.mjs'), ...(process.argv.includes('--brouillon') ? ['--brouillon'] : [])], { encoding: 'utf8' });
  if (b.status) { console.error(b.stdout + b.stderr); process.exit(1); }
  for (const v of VAGUES) await Promise.all(v.map(essayer));
}

// --- Résultats
const { CONTROLES } = await import('./controles.mjs');
const grille = lire(path.join(REV, 'grille.json')), regards = lire(path.join(REV, 'regard.json'), {});
const journal = (essai) => readdirSync(JOURNAUX).filter((f) => f === `${essai}.txt` || f.startsWith(`${essai}-`)).map((f) => readFileSync(path.join(JOURNAUX, f), 'utf8')).join('\n');
// un regard vaut pour ce qui a été regardé : dès que les images, les films ou les textes changent, il est à refaire
const empreinte = createHash('sha256');
for (const d of [path.join(F, 'images'), path.join(F, contenu().formation.langue), path.join(RACINE, 'socle')]) for (const f of readdirSync(d).sort()) empreinte.update(f).update(readFileSync(path.join(d, f)));
const vu = empreinte.digest('hex').slice(0, 12);
const juger = (g) => {
  if (g.par === 'personne') return { etat: 'à valider', preuve: `par ${g.qui}` };
  if (g.par === 'texte') {
    const l = g.controles.flatMap((k) => CONTROLES[k]());
    return l.length ? { etat: 'à corriger', preuve: `${l.length} cas`, detail: l } : { etat: 'réussi', preuve: 'contrôle du texte' };
  }
  if (g.par === 'oeil') {
    const x = regards[g.question];
    if (!x) return { etat: 'à regarder', preuve: 'aucun regard' };
    if (x.empreinte !== vu) return { etat: 'à regarder', preuve: `modifié depuis le regard du ${x.date}` };
    // l'ouvrage entier se cote sur 10 : la cote doit atteindre le seuil
    const reussi = g.seuil ? x.cote >= g.seuil : x.reussi;
    return { etat: reussi ? 'réussi' : 'à corriger', preuve: g.seuil ? `${x.cote} sur 10. ${x.note}` : x.note, detail: x.problemes };
  }
  const j = journal(g.essai);
  if (!j) return { etat: 'à corriger', preuve: `essai « ${g.essai} » absent` };
  const lignes = j.split('\n'), m = new RegExp(g.motif || '', 'i');
  const ko = lignes.filter((l) => /^ERREUR/.test(l)).map((l) => l.replace(/^ERREUR\s+/, '')).filter((l) => m.test(l) || /interrompu|JavaScript/.test(l));
  if (ko.length) return { etat: 'à corriger', preuve: `${ko.length} cas`, detail: ko };
  const ok = lignes.filter((l) => /^réussi/.test(l)).map((l) => l.replace(/^réussi\s+/, '')), cite = ok.filter((l) => m.test(l));
  return { etat: 'réussi', preuve: cite.length === 1 || (g.motif && cite.length && cite.length < 4) ? cite.join(' ; ') : `${ok.length} vérifications` };
};
const resultats = grille.map((g) => ({ ...g, ...juger(g) }));
const n = (e) => resultats.filter((r) => r.etat === e).length;
const version = contenu().formation.version, quand = new Date().toLocaleString('fr-CA', { timeZone: 'America/Toronto', dateStyle: 'long', timeStyle: 'short' });
const bilan = `${n('réussi')} règles respectées, ${n('à corriger')} à corriger, ${n('à regarder')} à regarder, ${n('à valider')} à valider par une personne`;
const ligne = (r) => `| ${r.id} | ${r.regle} | ${r.origine} | **${r.etat}** | ${String(r.preuve).replaceAll('|', '/')} |`;
const details = resultats.filter((r) => r.detail?.length && r.etat !== 'réussi');
writeFileSync(path.join(REV, 'rapport.md'), `# Révision : ${FORMATION}, version ${version}\n\n${quand}. ${bilan}.\n\n| Règle | Ce qui est vérifié | Origine | Résultat | Preuve |\n|---|---|---|---|---|\n${resultats.map(ligne).join('\n')}\n${details.length ? `\n## À corriger\n${details.map((r) => `\n### ${r.id}. ${r.regle}\n\n${r.detail.slice(0, 40).map((d) => `- ${d}`).join('\n')}${r.detail.length > 40 ? `\n- et ${r.detail.length - 40} autres` : ''}\n`).join('')}` : ''}`);
writeFileSync(path.join(REV, 'rapport.json'), `${JSON.stringify({ version, quand, empreinte: vu, resultats: resultats.map(({ id, regle, origine, etat, preuve }) => ({ id, regle, origine, etat, preuve })) }, null, 1)}\n`);
if (!seulRapport) {
  const f = path.join(REV, 'journal.md');
  if (!existsSync(f)) writeFileSync(f, '# Journal des révisions\n\nUne ligne par tour. Ce que chaque tour a fait corriger est noté dessous.\n');
  appendFileSync(f, `\n- **${quand}** : ${bilan}.${details.length ? ` À corriger : ${details.map((r) => r.id).join(', ')}.` : ''}\n`);
}
console.log(`\n${bilan}. Empreinte ${vu}.`);
for (const r of details) console.log(`- ${r.id} ${r.regle}\n${r.detail.slice(0, 5).map((d) => `    ${d}`).join('\n')}`);
process.exit(n('à corriger') ? 1 : 0);
