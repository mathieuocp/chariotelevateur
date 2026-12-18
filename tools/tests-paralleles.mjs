// Lance les tests du navigateur en parallèle (3 à la fois) au lieu de l'un après l'autre.
// Usage : node tools/tests-paralleles.mjs [nom…]   (sans nom : tous les tests)
// Noms : interface, mobile, debordements, orientation, narration, cadrage, demo, plein-ecran.
// « nom@1/2 » : première moitié du test (variable TEST_SHARD), pour le répartir sur deux machines.
// Chaque test écrit sa sortie dans un tampon ; elle est affichée en entier à la fin du test,
// pour que les messages de deux tests ne se mélangent pas. Code de sortie 1 si un test échoue.
import { spawn } from 'node:child_process';
import os from 'node:os';

const TESTS = {
  interface: 'tests/interface-chevauchements.js',
  mobile: 'tests/audit-mobile.js',
  debordements: 'tests/debordements.js',
  orientation: 'tests/orientation.js',
  narration: 'tests/narration-place.js',
  cadrage: 'tests/cadrage-pieces.js',
  demo: 'tests/demo-narration.js',
  'plein-ecran': 'tests/plein-ecran.js',
};
const asked = process.argv.slice(2);
for (const n of asked) if (!TESTS[n.split('@')[0]]) { console.error(`Test inconnu : ${n}. Noms : ${Object.keys(TESTS).join(', ')}`); process.exit(2); }
const queue = (asked.length ? asked : Object.keys(TESTS)).slice();
// la 3D sans carte graphique occupe un processeur par navigateur : au plus 3 navigateurs à la fois
const MAX = Math.max(1, Math.min(3, os.cpus().length - 1));
const t0 = Date.now();
const failed = [];

function run(name) {
  return new Promise((resolve) => {
    const start = Date.now();
    const [base, shard] = name.split('@');
    const p = spawn(process.execPath, [TESTS[base]], { env: { ...process.env, ...(shard ? { TEST_SHARD: shard } : {}) } });
    let out = '';
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { out += d; });
    p.on('close', (code) => {
      const s = ((Date.now() - start) / 1000).toFixed(0);
      console.log(`\n=== ${name} : ${code === 0 ? 'réussi' : 'ÉCHEC'} (${s} s) ===\n${out.trim()}`);
      if (code !== 0) failed.push(name);
      resolve();
    });
  });
}

async function worker() { while (queue.length) await run(queue.shift()); }
await Promise.all(Array.from({ length: MAX }, worker));
const total = ((Date.now() - t0) / 1000).toFixed(0);
console.log(`\nTests terminés en ${total} s : ${failed.length ? 'échec de ' + failed.join(', ') : 'tous réussis'}.`);
process.exit(failed.length ? 1 : 0);
