// Toutes les phrases dites par la narration, avec la clé de leur enregistrement.
//   node modele-commun/outils/phrases.mjs    écrit la liste en JSON (lue par outils/voix.py)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { RACINE, contenu } from './commun.mjs';

const code = (await esbuild.build({ entryPoints: [path.join(RACINE, '../src/voice-text.js')], bundle: true, format: 'esm', write: false })).outputFiles[0].text;
const { clean, forVoice, voiceKey } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

export function phrases({ modules, textes, commandes, ui }) {
  const t = [textes.accueil.narration, textes.bilan.narration, textes.libre.narration, ...Object.values(textes.libre.messages), ...Object.values(textes.accidents), textes.volant, ui.secours];
  for (const c of Object.values(commandes)) t.push(c.clavier);
  for (const e of modules.flatMap((m) => m.ecrans)) {
    t.push(e.narration, ...(e.segments || []).map((s) => s.texte), ...(e.choix || []).map((c) => c.retour));
    t.push(...(e.situations || []).map((s) => s.retour), ...(e.pieces || []).flatMap((p) => [`${p.nom}.`, p.texte]));
    if (e.gabarit === 'pratique') t.push(`${ui.pratiquer}.`, e.but, ...e.etapes.map((x) => x.texte), e.reussi, ...Object.values(e.gestes), ...Object.values(e.corrections || {}), ...Object.values(e.messages || {}));
  }
  return [...new Set(t.filter(Boolean))].map((texte) => ({ cle: voiceKey(texte), texte, dit: forVoice(clean(texte)) }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(phrases(contenu()), null, 1));
