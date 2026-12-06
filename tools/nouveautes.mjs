// Nouveautés (Outils de l'animateur) : extrait du README les entrées de la version en cours et des
// 2 précédentes, dans app/nouveautes.json (lu par l'application à l'ouverture des Outils).
import { readFileSync, writeFileSync } from 'node:fs';

const md = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const num = (v) => v.split('.').map(Number);
const cmp = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i]; return 0; };
const L = [...md.matchAll(/^- \*\*(\d+\.\d+\.\d+)\*\* : (.+)$/gm)].map((m) => ({ v: m[1], t: m[2] }));
L.sort((a, b) => cmp(a.v, b.v));
const i = Math.max(0, L.findIndex((e) => cmp(e.v, version) >= 0));
writeFileSync(new URL('../app/nouveautes.json', import.meta.url), JSON.stringify({ version, list: L.slice(i, i + 3) }) + '\n');
