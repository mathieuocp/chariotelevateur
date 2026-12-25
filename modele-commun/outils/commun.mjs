// Chemins, contenu et comptage des mots, communs à la construction, aux phrases et à la révision.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

export const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const FORMATION = process.env.FORMATION || 'chariot';
export const F = path.join(RACINE, 'formations', FORMATION);
export const SITE = path.join(RACINE, 'site');
const lire = (p, defaut) => (defaut !== undefined && !existsSync(p) ? defaut : JSON.parse(readFileSync(p, 'utf8')));

export function contenu() {
  const formation = lire(path.join(F, 'formation.json')), l = formation.langue, dossier = path.join(F, l);
  const films = lire(path.join(F, 'images/films.json'), {});
  const modules = formation.modules.map((m) => lire(path.join(dossier, `${m}.json`)));
  // les temps des films viennent du rendu : le contenu nomme seulement les plans
  const temps = (id, plan) => films[id]?.find((p) => p.id === plan);
  for (const m of modules) for (const e of m.ecrans) {
    for (const s of e.segments || []) Object.assign(s, { de: temps(e.film, s.plan)?.de, a: temps(e.film, s.plan)?.a });
    if (e.secours) { const p = e.secours.plans.map((x) => temps(m.id, x)); Object.assign(e.secours, { de: p[0]?.de, a: p.at(-1)?.a }); }
  }
  const voix = path.join(F, 'voix', l);
  return {
    formation, modules, ui: lire(path.join(RACINE, `socle/${l}.json`)), textes: lire(path.join(dossier, 'formation.json')), commandes: lire(path.join(dossier, 'commandes.json')),
    sources: lire(path.join(F, 'sources.json')), points: lire(path.join(F, 'images/points.json'), {}),
    voix: existsSync(voix) ? readdirSync(voix).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)) : [],
  };
}

// --- Mots affichés en même temps, dans le pire cas (titre, texte, étiquettes, boutons). Menu et mots de la scène exclus.
export const MAX = { accueil: 60, piece: 20, fiche: 30, equilibre: 40, demonstration: 12, question: 40, pratique: 15, bilan: 40 };
export const mots = (...t) => t.flat().filter(Boolean).join(' ').split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length;
const longs = (l, n = 1) => [...l].sort((a, b) => mots(b) - mots(a)).slice(0, n);
export function compter(e, c, commandes = []) {
  const { ui } = c, fin = e.source ? ui.source : '';
  const bouton = { piece: ui.continuer, fiche: ui.continuer, equilibre: ui.continuer, question: ui.demonstration }[e.gabarit];
  const noms = commandes.filter((k) => ['pedale', 'volant'].includes(c.commandes[k].type)).map((k) => c.commandes[k].nom);
  return {
    accueil: () => mots(c.textes.titre, e.texte, Object.values(c.textes.parties).flatMap((p) => Object.values(p)), e.rappel, ui.source, ui.commencer),
    piece: () => mots(e.titre, e.texte, fin, bouton),
    fiche: () => mots(e.titre, e.reperes?.map((r) => r.texte), e.raison, fin, bouton),
    demonstration: () => mots(longs(e.segments.map((s) => s.texte)), ui.revoir, ui.pratiquer),
    question: () => mots(e.titre, e.choix.map((x) => x.texte), longs(e.choix.map((x) => x.retour)), fin, bouton),
    equilibre: () => mots(e.titre, e.situations.map((x) => x.texte), longs(e.situations.map((x) => x.retour)), fin, bouton),
    pratique: () => Math.max(
      mots(longs([e.but || '', ...e.etapes.map((x) => x.texte), ...Object.values(e.gestes), ...Object.values(e.corrections || {})]), noms, noms.length ? c.commandes.freiner.touches : '', e.bonEtat, e.aSignaler),
      mots(ui.ameliorer, longs(Object.values(e.gestes)), ui.refaire, ui.continuer), mots(e.reussi, ui.refaire, ui.continuer)),
    bilan: () => Math.max(
      mots(e.titre, longs(c.modules.flatMap((m) => Object.values(m.ecrans.at(-1).gestes || {})), 3), ui.refaire, ui.refaire, ui.refaire, e.rappel, ui.source, ui.continuer),
      mots(e.titreReussi, e.reussi, e.rappel, ui.source, ui.accueil), mots(e.titreReste, e.reste, e.rappel, ui.source, ui.continuer)),
  }[e.gabarit]?.();
}
export const ecransGeneraux = (c) => [{ gabarit: 'accueil', titre: c.textes.titre, ...c.textes.accueil }, { gabarit: 'bilan', ...c.textes.bilan }];
// Charge un module de la formation dans Node (images comprises).
export async function importer(f) {
  const code = (await esbuild.build({ entryPoints: [path.join(F, f)], bundle: true, format: 'esm', write: false, loader: { '.webp': 'dataurl', '.png': 'dataurl' }, logLevel: 'error' })).outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}
