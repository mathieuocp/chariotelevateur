// Sort tout le texte de la formation (écran et narration) dans un seul document Markdown,
// précédé du but de la formation et du ton voulu. Sert à faire relire les textes (personne ou autre outil).
// Usage : node tools/textes-formation.mjs > docs/textes-formation.md
import { THEORY, QUIZ, CHECKLIST } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { PARTS } from '../src/parts.js';
import { EXERCISES } from '../src/exercises.js';
import { HOME_VOICE, STEPS, GOLDEN_RULES, VOICE_LINES, QUIZ_INVITE, DEMO_VOICE, LEVELS, demoOpenVoice } from '../src/course.js';
import { tourTexts } from '../src/tour.js';
import { pilotTexts } from '../src/pilote.js';
import { VERSION } from '../src/version.js';

const o = [];
const L = (s = '') => o.push(s);
const md = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const li = (s) => { if (md(s)) L(`- ${md(s)}`); };

L('# Formation « Conduite sécuritaire du chariot élévateur » : tous les textes');
L();
L(`Version ${VERSION}. Document généré automatiquement à partir du code (tools/textes-formation.mjs).`);
L('Les mots entre ** ** sont affichés en gras.');
L();
L('## 1. À quoi sert cette formation');
L();
L("- Outil de formation du **Service aux entreprises (SAE)** du Centre de services scolaire de Kamouraska–Rivière-du-Loup, avec le Pavillon-de-l'Avenir (formation professionnelle), au Québec.");
L("- Public : des **travailleurs adultes**, souvent avec des années d'expérience sur un chariot élévateur. Certains lisent difficilement ou maîtrisent moins bien le français.");
L("- But : montrer les **pratiques sécuritaires et responsables** du métier. Faire comprendre le fonctionnement de la machine (stabilité, charge, centre de gravité) pour reconnaître les situations qui pourraient mal tourner, et rappeler les obligations de la loi (RSST, LSST, CSTC, norme CSA B335).");
L("- Utilisation : en classe, projeté sur un téléviseur, avec un formateur ; ou seul, à l'ordinateur. Elle complète la formation pratique supervisée, elle ne la remplace pas.");
L("- Parcours : 1. Sécurité (fiches de loi et de prévention) ; 2. Le chariot (pièces et inspection) ; 3. Prévention (5 situations animées en 3D, tirées de cas réels) ; 4. Révision (quiz) ; puis Conduire (simulateur).");
L();
L('## 2. Règles d\'écriture');
L();
L("Les règles de rédaction (registre, ton, phrases, oral, loi 101, vocabulaire officiel) sont dans le guide maison, `docs/guide-maison.md`, section 2 (règles R1 à R23). On ne les recopie pas ici.");
L();

L('## 3. Accueil');
L();
HOME_VOICE.forEach((t) => li(t));
for (const lv of LEVELS.filter((x) => !x.hidden)) li(`Choix « ${md(lv.t || lv.name || lv.label || lv.title)} » : ${md(lv.desc || lv.sub || '')} ${md(lv.path || '')}`);
L();
L('### Étapes du parcours (narration)');
for (const s of STEPS) li(`${md(s.title || s.label || s.id)} : ${md(s.voice)}`);
for (const s of STEPS.filter((x) => x.voiceWide)) li(`${md(s.title)} (grand écran, catalogue) : ${md(s.voiceWide)}`);
L();

L('## 4. Section 1 : Sécurité (fiches)');
for (const s of THEORY) {
  L(); L(`### ${md(s.t)}${s.w ? ` (vignette : ${md(s.w)})` : ''}`); L();
  if (s.d) L(`**Introduction :** ${md(s.d)}`), L();
  (s.p || []).forEach((p, i) => L(`${String.fromCharCode(97 + i)}) ${md(p)}`));
  if (s.r) { L(); L(`**À retenir (encadré du bas) :** ${md(s.r)}`); }
  if (s.img) { L(); L(`**Légende de l'image :** ${md(s.img)}`); }
}
L();

L('## 5. Section 2 : Le chariot (pièces)');
let cat = '';
for (const p of PARTS) {
  if (p.cat !== cat) { cat = p.cat; L(); L(`### ${md(cat)}`); }
  L(); L(`**${md(p.name)}** : ${md(p.desc)}`);
  if (p.safety) L(`  Bonne pratique : ${md(p.safety)}`);
}
L();
if (CHECKLIST && CHECKLIST.length) {
  L('### Inspection avant utilisation (liste)');
  for (const c of CHECKLIST) {
    li(`**${c.label}** (${c.cat}) : ${c.ok}`);
    for (const b of [].concat(c.bad)) L(`  - Défectuosité : ${b}`);
    if (c.why) L(`  - Raison : ${c.why}`);
  }
  L();
}

L('## 6. Section 3 : Prévention (situations animées)');
L();
L("Chaque situation se déroule en trois temps, avec ces étiquettes discrètes à l'écran : « Situation dangereuse » (la scène, légendes affichées, puis la transition « La scène reprend et montre ce qui a mené à cette situation. »), « Les moments clés » (arrêts sur image qui expliquent les causes) et « Méthode sécuritaire » (la même scène, bien faite, légendes dites). Le titre de chaque situation nomme le bon geste ; le sous-titre « Risque : … » nomme le risque. La phrase en cours s'affiche en gros sous la vue 3D.");
L();
const MOMENT = { observe: 'Au début de la situation', toReplay: 'Transition vers les moments clés', toGood: 'Vers la méthode sécuritaire' };
for (const k of Object.keys(DEMO_VOICE)) li(`${MOMENT[k] || k} : ${DEMO_VOICE[k]}`);
DEMOS.forEach((d, n) => {
  L(); L(`### ${n + 1}. ${md(d.title)}`); L();
  if (d.risk) L(`**Risque :** ${md(d.risk)}`);
  if (d.summary) L(`**Résumé :** ${md(d.summary)}`);
  L(`**Ouverture (narration) :** ${md(demoOpenVoice(d, n))}`);
  for (const kind of ['bad', 'good']) {
    const caps = d.phases.filter((ph) => ph.kind === kind).flatMap((ph) => ph.segments.map((sg) => sg.cap).filter(Boolean));
    if (!caps.length) continue;
    L(); L(kind === 'bad' ? '**Situation dangereuse (légendes) :**' : '**Méthode sécuritaire (légendes) :**');
    caps.forEach(li);
  }
  if (d.stops && d.stops.length) { L(); L('**Les moments clés (narration) :**'); d.stops.forEach((s, i) => li(`${i + 1}. ${s.say}`)); }
  if (d.lesson && d.lesson.length) { L(); L('**Analyse :**'); d.lesson.forEach(li); }
  if (d.retenir) { L(); L(`**À retenir :** ${md(d.retenir)}`); }
});
L();

L('## 7. Section 4 : Révision');
L();
L('### Règles d\'or');
for (const g of GOLDEN_RULES) li([g.t || g.title, g.v].filter(Boolean).join(' : '));
L();
L('### Quiz (la bonne réponse est en gras)');
QUIZ.forEach((q, i) => {
  L(); L(`**${i + 1}. ${md(q.q)}**${q.r ? ` (fiche : ${md(q.r)})` : ''}`);
  q.a.forEach((a, j) => L(`- ${j === q.c ? `**${md(a)}**` : md(a)}`));
  if (q.e) L(`  Explication : ${md(q.e)}`);
});
L();

L('## 8. Conduire (exercices du simulateur)');
for (const e of EXERCISES) {
  L(); L(`### ${md(e.title)}${e.level ? ` (${md(e.level)})` : ''}${e.hidden ? ' : masqué de la liste des défis' : ''}`);
  if (e.brief) { L(); L(md(e.brief)); }
  if (e.goals && e.goals.length) { L(); e.goals.forEach(li); }
}
L();
L('### Visite guidée de l\'écran de conduite et démonstrations');
[...tourTexts(), ...pilotTexts()].forEach(li);
L();
L('## 9. Autres phrases de la narration');
L();
li(QUIZ_INVITE);
for (const k of Object.keys(VOICE_LINES)) li(VOICE_LINES[k]);
process.stdout.write(o.join('\n').replace(/\n{3,}/g, '\n\n') + '\n');
