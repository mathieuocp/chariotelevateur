// Sort tout le texte de la formation (écran et narration) dans un seul document Markdown,
// précédé du but de la formation et du ton voulu. Sert à faire relire les textes (personne ou autre outil).
// Usage : node tools/textes-formation.mjs > docs/textes-formation.md
import { THEORY, QUIZ, CHECKLIST } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { PARTS } from '../src/parts.js';
import { EXERCISES } from '../src/exercises.js';
import { HOME_VOICE, STEPS, GOLDEN_RULES, VOICE_LINES, QUIZ_INVITE, DEMO_VOICE, LEVELS } from '../src/course.js';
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
L("- Parcours : 1. Sécurité (fiches de loi et de prévention) ; 2. Le chariot (pièces et inspection) ; 3. Prévention (6 situations animées en 3D) ; 4. Révision (quiz) ; puis Conduire (simulateur).");
L();
L('## 2. Ton voulu et règles d\'écriture');
L();
L("- **Mandat** : l'utilisation sécuritaire, pas l'apprentissage de la conduite. Trois choses : comment la machine fonctionne, ses limites, les conditions qui rendent son usage risqué et le geste qui l'évite.");
L("- **Public** : des travailleurs adultes, souvent expérimentés, dont certains lisent difficilement. Le texte est une voix qui accompagne des images : chaque phrase se comprend à la première écoute.");
L("- **Registre** : langage clair, comme une publication gouvernementale de qualité ; vouvoiement ; français du Québec. On dit « formateur » et « participant » (pas « enseignant », « élève »).");
L("- **Respectueux** : des professionnels d'expérience, pas des enfants. Pas de morale, pas d'explication de l'évident.");
L("- **Doux et positif** : aucun mot alarmiste (accident, mort, décès, écraser, blessure grave, conséquence). On parle de situation à risque, de limite, de ce qui arrive, de bons réflexes.");
L("- **Une idée par phrase** (environ 9 mots en moyenne).");
L("- **Le sujet est l'objet visible**, pas le concept : « la roue arrière décolle », pas « la marge de stabilité diminue ».");
L("- **Le visible avant le mécanisme**, et le mécanisme seulement s'il aide le geste.");
L("- **Le geste à la fin, à l'impératif, en une phrase** : « Ralentissez avant le virage. »");
L("- **Le chiffre reste attaché à la grandeur qu'il mesure** : à vitesse double, la poussée vers l'extérieur est 4 fois plus forte (jamais « le chariot penche 4 fois plus »). Les valeurs et les références légales ne changent pas sans vérification.");
L("- **Pas d'abréviation ni de symbole dans une phrase dite** (« Accélérateur », « Avant », « flèche haut »). À l'écran, les unités restent abrégées (kg, m, km/h) et « art. » pour les articles de loi.");
L("- **Le vocabulaire du métier reste** : mât, tablier, dosseret, contrepoids, vérin, niveleur, retenue. Simplifier ne veut pas dire appauvrir.");
L("- **À l'écran, seulement l'essentiel** : les images démontrent, le texte reste court. La question à se poser : qu'est-ce que la personne voit, et que doit-elle faire ?");
L();

L('## 3. Accueil');
L();
li(HOME_VOICE);
for (const lv of LEVELS.filter((x) => !x.hidden)) li(`Choix « ${md(lv.t || lv.name || lv.label || lv.title)} » : ${md(lv.desc || lv.sub || '')} ${md(lv.path || '')}`);
L();
L('### Étapes du parcours (narration)');
for (const s of STEPS) li(`${md(s.title || s.label || s.id)} : ${md(s.voice)}`);
L();

L('## 4. Section 1 : Sécurité (fiches)');
for (const s of THEORY) {
  L(); L(`### ${md(s.t)}${s.w ? ` (vignette : ${md(s.w)})` : ''}`); L();
  if (s.d) L(`**Encadré :** ${md(s.d)}`), L();
  (s.p || []).forEach((p, i) => L(`${String.fromCharCode(97 + i)}) ${md(p)}`));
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
  for (const c of CHECKLIST) li(typeof c === 'string' ? c : [c.t || c.name || c.label, c.d || c.desc || c.help].filter(Boolean).join(' : '));
  L();
}

L('## 6. Section 3 : Prévention (situations animées)');
L();
L("Chaque situation se déroule en trois temps, avec ces étiquettes discrètes à l'écran : « Mise en situation » (la scène, légendes affichées), « Moments charnières » (arrêts sur image qui expliquent les causes) et « Bonnes pratiques » (la même scène, bien faite, légendes dites). La phrase en cours s'affiche en gros sous la vue 3D.");
L();
const MOMENT = { observe: 'Au début de la situation', toReplay: 'Vers les moments charnières', toGood: 'Vers les bonnes pratiques' };
for (const k of Object.keys(DEMO_VOICE)) li(`${MOMENT[k] || k} : ${DEMO_VOICE[k]}`);
DEMOS.forEach((d, n) => {
  L(); L(`### ${n + 1}. ${md(d.title)}`); L();
  if (d.summary) L(`**Résumé :** ${md(d.summary)}`);
  if (d.presente) L(`**Présentation :** ${md(d.presente)}`);
  for (const kind of ['bad', 'good']) {
    const caps = d.phases.filter((ph) => ph.kind === kind).flatMap((ph) => ph.segments.map((sg) => sg.cap).filter(Boolean));
    if (!caps.length) continue;
    L(); L(kind === 'bad' ? '**Mise en situation (légendes) :**' : '**Bonnes pratiques (légendes) :**');
    caps.forEach(li);
  }
  if (d.stops && d.stops.length) { L(); L('**Moments charnières (narration) :**'); d.stops.forEach((s, i) => li(`${i + 1}. ${s.say}`)); }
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
  L(); L(`### ${md(e.title)}${e.level ? ` (${md(e.level)})` : ''}`);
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
