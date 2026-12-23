// Toutes les phrases dites par la narration, avec la clé de leur enregistrement.
//   node pilote/outils/phrases.mjs    écrit la liste en JSON (lue par outils/voix.py)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const code = (await esbuild.build({ entryPoints: [path.join(RACINE, '../src/voice-text.js')], bundle: true, format: 'esm', write: false })).outputFiles[0].text;
const { clean, forVoice, voiceKey } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

// combinaisons possibles des gestes du bilan, dans l'ordre d'affichage (trois au plus)
const combinaisons = (l) => l.reduce((r, x) => [...r, ...r.map((c) => [...c, x])], [[]]).filter((c) => c.length && c.length <= 3);

export function phrases(modules) {
  const t = [];
  for (const m of modules) {
    for (const e of m.ecrans) {
      if (e.gabarit === 'pratique') t.push(`${e.narration} ${e.narrationTactile}`, `${e.narration} ${e.narrationClavier}`, e.transition, e.secours.texte);
      else if (e.gabarit === 'bilan') t.push(`${e.titreReussi}. ${e.reussi}`, ...combinaisons(Object.values(e.gestes)).map((g) => `${e.titre} : ${g.join(' ')}`));
      else t.push(e.narration, ...(e.segments || []).map((s) => s.texte), ...(e.choix || []).map((c) => c.retour));
    }
  }
  return [...new Set(t.filter(Boolean))].map((texte) => ({ cle: voiceKey(texte), texte, dit: forVoice(clean(texte)) }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const F = path.join(RACINE, 'formations/chariot');
  const f = JSON.parse(readFileSync(path.join(F, 'formation.json'), 'utf8'));
  console.log(JSON.stringify(phrases(f.modules.map((m) => JSON.parse(readFileSync(path.join(F, f.langue, `${m}.json`), 'utf8')))), null, 1));
}
