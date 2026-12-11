// Textes de la formation pour l'éditeur du formateur (demande 128). L'éditeur n'est PAS sur le site public :
// c'est une page privée sur claude.ai (artéfact partagé seulement avec le formateur). Ce script écrit le
// fichier de données dans le dossier donné en argument (jamais dans app/ : rien ne doit être publié).
// Classement : section → carte → paragraphe, dans l'ordre de l'écran.
// Usage : npm run textes:formateur -- <dossier>
import fs from 'node:fs';
import { THEORY, QUIZ, DEMO_QUIZ } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { PARTS } from '../src/parts.js';
import { PROCEDURES } from '../src/procedures.js';
import { HOME_VOICE, LEVELS, GOLDEN_RULES, READY, NEXT_PATH } from '../src/course.js';
import { EXERCISES } from '../src/exercises.js';
import { DEMO_PLANS } from '../src/pilote.js';
import { VERSION } from '../src/version.js';

const out = process.argv[2];
if (!out) { console.error('Dossier de sortie manquant'); process.exit(1); }
const sections = [];
let sec, card;
const S = (t) => { sec = { t, cards: [] }; sections.push(sec); };
const C = (t) => { card = { t, items: [] }; sec.cards.push(card); };
const I = (id, label, text) => { if (typeof text === 'string' && text.trim()) card.items.push({ id, label, text }); };
const ab = (i) => String.fromCharCode(97 + i);

S('Accueil');
C('Narration de l\'accueil');
HOME_VOICE.forEach((t, i) => I(`HOME_VOICE.${i}`, `Phrase ${i + 1}`, t));
C('Votre expérience');
(Array.isArray(LEVELS) ? LEVELS : Object.values(LEVELS)).forEach((l, i) => { I(`LEVELS.${i}.t`, `Choix ${i + 1} : titre`, l.t); I(`LEVELS.${i}.d`, `Choix ${i + 1} : description`, l.d); });

S('1 · Sécurité');
THEORY.forEach((s, k) => {
  C(s.t);
  I(`THEORY.${k}.t`, 'Titre', s.t);
  I(`THEORY.${k}.d`, 'Introduction (encadré du haut)', s.d);
  (s.p || []).forEach((p, i) => I(`THEORY.${k}.p.${i}`, `Paragraphe ${ab(i)})`, p));
  I(`THEORY.${k}.r`, 'À retenir (encadré du bas)', s.r);
  I(`THEORY.${k}.img`, 'Légende de l\'image (à droite)', s.img);
});

S('2 · Le chariot');
let cat = '';
PARTS.forEach((p, k) => {
  if (p.cat !== cat) cat = p.cat;
  C(`${p.cat} · ${p.name}`);
  I(`PARTS.${k}.name`, 'Nom de la pièce', p.name);
  I(`PARTS.${k}.desc`, 'Description', p.desc);
  I(`PARTS.${k}.safety`, 'Bonne pratique', p.safety);
});

S('3 · Prévention');
DEMOS.forEach((d, k) => {
  C(`${k + 1}. ${d.title}`);
  I(`DEMOS.${k}.title`, 'Titre', d.title);
  I(`DEMOS.${k}.risk`, 'Risque', d.risk);
  I(`DEMOS.${k}.summary`, 'Résumé', d.summary);
  (d.stops || []).forEach((st, i) => I(`DEMOS.${k}.stops.${i}.say`, `Moment ${i + 1}`, st.say));
  for (const key of Object.keys(d)) if (!['id', 'title', 'risk', 'summary', 'icon', 'stops'].includes(key) && typeof d[key] === 'string' && d[key].length > 12) I(`DEMOS.${k}.${key}`, { retenir: 'À retenir', lesson: 'Leçon' }[key] || key, d[key]);
});

S('4 · Révision');
PROCEDURES.forEach((pr, k) => {
  C(`Remettre en ordre : ${pr.title}`);
  I(`PROCEDURES.${k}.title`, 'Titre', pr.title);
  I(`PROCEDURES.${k}.intro`, 'Mise en situation', pr.intro);
  (pr.steps || []).forEach((st, i) => { I(`PROCEDURES.${k}.steps.${i}.t`, `Étape ${i + 1}`, st.t); I(`PROCEDURES.${k}.steps.${i}.why`, `Étape ${i + 1} : pourquoi`, st.why); });
});
C('Suis-je prêt ?');
READY.forEach((r, i) => I(`READY.${i}.s`, `Énoncé ${i + 1}`, r.s));
C('Les 10 règles d\'or');
GOLDEN_RULES.forEach((g, i) => I(`GOLDEN_RULES.${i}.r`, `Règle ${i + 1}`, g.r));
C('Et après ?');
NEXT_PATH.forEach((n, i) => { I(`NEXT_PATH.${i}.t`, `Étape ${i + 1} : titre`, n.t); I(`NEXT_PATH.${i}.d`, `Étape ${i + 1} : description`, n.d); });

S('Quiz');
const quiz = (name, list, label) => Object.entries(list).forEach(([k, q], n) => {
  C(`${label} · question ${n + 1}`);
  for (const [key, v] of Object.entries(q)) {
    if (typeof v === 'string' && v.length > 2) I(`${name}.${k}.${key}`, { q: 'Question', e: 'Explication', r: 'Fiche liée' }[key] || key, v);
    if (key === 'a' && Array.isArray(v)) v.forEach((c, i) => typeof c === 'string' && I(`${name}.${k}.${key}.${i}`, `Choix ${ab(i)})`, c));
  }
});
quiz('QUIZ', QUIZ, 'Quiz');
quiz('DEMO_QUIZ', DEMO_QUIZ, 'Quiz de prévention');

S('Conduire');
const LV = ['Débutant', 'Intermédiaire', 'Avancé', 'Tous'];
EXERCISES.filter((ex) => !ex.hidden).sort((a, b) => LV.indexOf(a.level) - LV.indexOf(b.level) || (a.basic || a.rank || 99) - (b.basic || b.rank || 99)).forEach((ex) => {
  const k = EXERCISES.indexOf(ex);
  C(`${ex.level} · ${ex.title}`);
  I(`EXERCISES.${k}.title`, 'Titre', ex.title);
  for (const key of ['desc', 'brief', 'goal', 'summary', 'objective']) I(`EXERCISES.${k}.${key}`, { desc: 'Description', brief: 'Consigne', goal: 'Objectif', summary: 'Résumé', objective: 'Objectif' }[key], ex[key]);
  const plan = DEMO_PLANS[ex.id];
  if (plan) {
    const fake = { data: { zone: { minX: 0, maxX: 1, minZ: 0, maxZ: 1 }, cps: [{ x: 0, z: 0 }], p5: { x: 0 } } };
    plan(fake).filter((a) => a.cap).forEach((a, i) => {
      I(`DEMO_PLANS.${ex.id}.${i}.cap`, `Démonstration ${i + 1} : à l'écran`, a.cap);
      I(`DEMO_PLANS.${ex.id}.${i}.say`, `Démonstration ${i + 1} : voix`, a.say);
    });
  }
});

for (const s of sections) s.cards = s.cards.filter((c) => c.items.length);
const n = sections.reduce((t, s) => t + s.cards.reduce((u, c) => u + c.items.length, 0), 0);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/textes.json`, JSON.stringify({ version: VERSION, sections }));
console.error(`${out}/textes.json : ${n} textes, ${sections.length} sections`);
