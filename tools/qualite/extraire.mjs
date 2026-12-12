// Extrait tous les textes vus ou entendus par le participant, pour la mesure de qualité (docs/qualite/).
// Sortie : JSON [{ "id": "fichier:clé lisible", "texte": "…" }] ; l'id dit où corriger.
// Usage : npm run -s qualite:textes > /tmp/textes.json   (options après « -- » : --tout, --libelles)   (le script est compilé par esbuild, comme tools/textes-formation.mjs)
// Sources : les données structurées (src/data.js, course.js, parts.js, demos.js, exercises.js, rules.js, tour.js,
// pilote.js), puis les chaînes en français des autres modules (main.js…) et le texte de index.html.
import fs from 'node:fs';
import { THEORY, QUIZ, CHECKLIST, DEMO_QUIZ } from '../../src/data.js';
import { DEMOS } from '../../src/demos.js';
import { PARTS, INTRO, CATALOG_HINT } from '../../src/parts.js';
import { EXERCISES } from '../../src/exercises.js';
import { RULES } from '../../src/rules.js';
import { HOME_VOICE, STEPS, LEVELS, GOLDEN_RULES, READY, NEXT_PATH, VOICE_LINES, QUIZ_INVITE, DEMO_VOICE, slideVoice } from '../../src/course.js';
import { tourSteps } from '../../src/tour.js';
import { pilotTexts } from '../../src/pilote.js';
import { PROCEDURES } from '../../src/procedures.js';

// racine du dépôt : le script est compilé dans /tmp, il se lance depuis la racine (npm run)
const RACINE = process.cwd();
const out = [];
const vus = new Set();
const add = (id, t) => {
  if (typeof t !== 'string') return;
  const s = t.replace(/\s+/g, ' ').trim();
  if (!s || vus.has(s)) return;
  vus.add(s);
  out.push({ id, texte: s });
};

// ---- accueil et parcours (course.js)
HOME_VOICE.forEach((t, i) => add(`course.js:HOME_VOICE.${i}`, t));
LEVELS.filter((l) => !l.hidden).forEach((l) => ['t', 'd', 'path', 'start'].forEach((k) => add(`course.js:LEVELS.${l.id}.${k}`, l[k])));
STEPS.forEach((s) => ['title', 'goal', 'lead', 'voice', 'voiceWide'].forEach((k) => add(`course.js:STEPS.${s.tab}.${k}`, s[k])));
add('course.js:slideVoice.rules', slideVoice({ kind: 'rules' }));
add('course.js:slideVoice.calc', slideVoice({ kind: 'calc' }));
GOLDEN_RULES.forEach((g, i) => add(`course.js:GOLDEN_LIST.${i}`, g.r));
READY.forEach((r, i) => add(`course.js:READY.${i}`, r.s));
NEXT_PATH.forEach((r, i) => { add(`course.js:NEXT_PATH.${i}.t`, r.t); add(`course.js:NEXT_PATH.${i}.d`, r.d); });
Object.entries(VOICE_LINES).forEach(([k, t]) => add(`course.js:VOICE_LINES.${k}`, t));
add('course.js:QUIZ_INVITE', QUIZ_INVITE);
Object.entries(DEMO_VOICE).forEach(([k, t]) => add(`course.js:DEMO_VOICE.${k}`, t));

// ---- section Sécurité (data.js : THEORY)
THEORY.forEach((s) => {
  const k = `data.js:THEORY[${s.t}]`;
  add(`${k}.t`, s.t); add(`${k}.d`, s.d);
  (s.p || []).forEach((p, i) => add(`${k}.p.${String.fromCharCode(97 + i)}`, p));
  add(`${k}.r`, s.r); add(`${k}.img`, s.img);
});

// ---- le chariot : pièces et inspection
INTRO.forEach((t, i) => add(`parts.js:INTRO.${i}`, t));
add('parts.js:CATALOG_HINT', CATALOG_HINT);
// `sim` des pièces : champ jamais affiché (padText n'est appelé nulle part), exclu de la mesure
PARTS.forEach((p) => ['name', 'desc', 'safety'].forEach((k) => add(`parts.js:PARTS[${p.id}].${k}`, p[k])));
CHECKLIST.forEach((c) => {
  ['label', 'ok', 'why'].forEach((k) => add(`data.js:CHECKLIST[${c.id}].${k}`, c[k]));
  [].concat(c.bad).forEach((t, i) => add(`data.js:CHECKLIST[${c.id}].bad.${i}`, t));
});

// ---- Révision : étapes à remettre en ordre (procedures.js ; les étapes et les pièges sont des cartes à l'infinitif)
PROCEDURES.forEach((pr) => {
  const k = `procedures.js:PROCEDURES[${pr.id}]`;
  add(`${k}.title`, pr.title); add(`${k}.intro`, pr.intro);
  (pr.steps || []).forEach((s, j) => { add(`${k}.steps.${j}.t`, s.t); add(`${k}.steps.${j}.why`, s.why); });
  (pr.traps || []).forEach((s, j) => { add(`${k}.traps.${j}.t`, s.t); add(`${k}.traps.${j}.why`, s.why); });
});

// ---- Prévention (demos.js)
DEMOS.forEach((d) => {
  const k = `demos.js:DEMOS[${d.id}]`;
  add(`${k}.title`, d.title); add(`${k}.risk`, d.risk); add(`${k}.summary`, d.summary);
  (d.phases || []).forEach((ph) => ph.segments.forEach((sg, j) => add(`${k}.${ph.kind}.seg${j}.cap`, sg.cap)));
  (d.stops || []).forEach((s, j) => add(`${k}.stops.${j}`, s.say));
  (d.lesson || []).forEach((t, j) => add(`${k}.lesson.${j}`, t));
  add(`${k}.retenir`, d.retenir);
});

// ---- quiz
QUIZ.forEach((q, i) => {
  add(`data.js:QUIZ.${i}.q`, q.q);
  q.a.forEach((a, j) => add(`data.js:QUIZ.${i}.a${j}`, a));
  add(`data.js:QUIZ.${i}.e`, q.e);
});
Object.entries(DEMO_QUIZ).forEach(([id, q]) => {
  add(`data.js:DEMO_QUIZ.${id}.q`, q.q);
  q.a.forEach((a, j) => add(`data.js:DEMO_QUIZ.${id}.a${j}`, a));
  add(`data.js:DEMO_QUIZ.${id}.e`, q.e);
});

// ---- simulateur : défis, règles notées, visite, démonstration d'une mission
EXERCISES.filter((e) => !e.hidden).forEach((e) => {
  const k = `exercises.js:EXERCISES[${e.id}]`;
  add(`${k}.title`, e.title); add(`${k}.brief`, e.brief);
  (e.goals || []).forEach((g, j) => add(`${k}.goals.${j}`, g));
});
Object.entries(RULES).forEach(([k, r]) => { add(`rules.js:RULES.${k}.label`, r.label); add(`rules.js:RULES.${k}.why`, r.why); });
for (const dev of ['kb', 'pad', 'touch', 'pupitre']) {
  tourSteps(dev, { dock: true, free: true }).forEach((st, i) => {
    add(`tour.js:${dev}.étape${i + 1}.titre`, st.title);
    (st.segs || []).forEach((s, j) => add(`tour.js:${dev}.étape${i + 1}.${j}`, s.say));
  });
}
pilotTexts().forEach((t, i) => add(`pilote.js:texte${i}`, t));

// ---- chaînes en français des autres modules (consignes des défis, messages, pages construites par main.js…)
const FICHIERS = ['exercises.js', 'rules.js', 'main.js', 'tour.js', 'pilote.js', 'explore.js', 'guide.js', 'illustrations.js',
  'inspection-art.js', 'floors.js', 'forklift.js', 'world.js', 'physics.js', 'parts.js', 'data.js', 'course.js', 'demos.js', 'tactile.js', 'vr.js', 'records.js', 'route.js',
  'procedures.js', 'pupitre-ui.js', 'pupitre.js', 'cab-mouse.js', 'manette.js', 'padmap.js', 'gamepad.js', 'input.js', 'camera.js', 'home3d.js',
  'remote-phone.js', 'remote-host.js', 'telecommande.js', 'hardhat.js', 'explore.js', 'audio.js', 'narrator.js'];
const sansBalises = (s) => s.replace(/\$\{[^}]*\}/g, '…').replace(/<[^>]*>/g, '  ').replace(/&nbsp;|&#160;/g, ' ').replace(/\\n/g, ' ').replace(/\\(['"`])/g, '$1');
const francais = (s) => {
  const t = s.trim();
  if (t.split(/\s+/).length < 3) return false;
  if (/[{}=]|;(?! )|[^ ];|\bif \(|&&|\|\||\bthis\.|-->|\/\/|\bpx\b|\.(js|css|png|webp|mp3)\b|^[#.][\w-]|^\w+\(|function|return\b|var\(--/.test(t)) return false;
  if (!/[a-zà-ÿ]{3,}/.test(t)) return false;
  return /[éèàùçêâôîû]|\b(le|la|les|des|du|de|un|une|vous|votre|et|à|au)\b/i.test(t);
};
for (const f of FICHIERS) {
  const p = `${RACINE}/src/${f}`;
  if (!fs.existsSync(p)) continue;
  const lignes = fs.readFileSync(p, 'utf8').split('\n');
  lignes.forEach((ligne, i) => {
    if (/^\s*\/\//.test(ligne) || /^\s*sim: /.test(ligne)) return;
    const code = ligne.replace(/\s\/\/\s.*$/, '');
    const re = /'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
    let m;
    while ((m = re.exec(code))) {
      const brut = m[1] ?? m[2] ?? m[3];
      if (/console\.|querySelector|classList|getElementById|addEventListener/.test(code.slice(Math.max(0, m.index - 30), m.index))) continue;
      const t = sansBalises(brut).replace(/\s+/g, ' ').trim();
      // une page construite par main.js peut contenir plusieurs blocs de texte : les séparer
      t.split(/\s{2,}| … (?=[A-ZÀ-Ý])/).forEach((x) => { if (francais(x)) add(`${f}:L${i + 1}`, x.replace(/^…\s*|\s*…$/g, '').trim()); });
    }
  });
}

// Second passage : texte placé dans des gabarits imbriqués (`…${`…`}…`), que l'expression ci-dessus coupe mal.
// Chaque ligne de code (sans commentaire) est coupée aux guillemets, aux balises et aux ${ } ; un morceau qui
// commence par une majuscule et compte 4 mots en français est un texte vu par le participant.
for (const f of FICHIERS) {
  const p = `${RACINE}/src/${f}`;
  if (!fs.existsSync(p)) continue;
  fs.readFileSync(p, 'utf8').split('\n').forEach((ligne, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(ligne) || /^\s*sim: /.test(ligne)) return;
    const code = ligne.replace(/\s\/\/\s.*$/, '').replace(/\\(['"`])/g, '$1');
    for (const m of code.matchAll(/\b(?:title|aria-label|alt|placeholder)="([^"$]{8,})"/g)) if (francais(m[1])) add(`${f}:L${i + 1}`, m[1].trim());
    code.split(/<[^>]*>|\$\{|\}|`|(?<![A-Za-zÀ-ÿ])'|'(?![A-Za-zÀ-ÿ])|"/).forEach((x) => {
      const t = x.replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ').trim().replace(/^[,.;:)]\s*/, '');
      if ((/^[A-ZÀ-Ý«0-9]/.test(t) ? t.split(' ').length >= 4 : t.split(' ').length >= 5 && /^[a-zà-ÿ]/.test(t) && !/[[\]|\\]/.test(t)) && francais(t)) add(`${f}:L${i + 1}`, t);
    });
  });
}

// ---- index.html : texte des éléments et infobulles
{
  const html = fs.readFileSync(`${RACINE}/index.html`, 'utf8')
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, (x) => x.replace(/[^\n]/g, ' '));
  const lignes = html.split('\n');
  lignes.forEach((ligne, i) => {
    for (const m of ligne.matchAll(/\b(?:title|aria-label|placeholder|alt)="([^"]+)"/g)) if (francais(m[1]) || m[1].split(/\s+/).length >= 2) add(`index.html:L${i + 1}`, m[1]);
  });
  // texte entre balises (les éléments peuvent couvrir plusieurs lignes : on garde la ligne de début)
  const re = />([^<>]+)</g;
  let m;
  while ((m = re.exec(html))) {
    const t = m[1].replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—').replace(/&rsquo;/g, '’').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/\s+/g, ' ').trim();
    if (t.split(/\s+/).length < 2 || !/[a-zà-ÿ]{3,}/.test(t)) continue;
    const ligne = html.slice(0, m.index).split('\n').length;
    add(`index.html:L${ligne}`, t);
  }
}

// Fragments coupés à l'apostrophe par le balayage des chaînes (« … est une **responsabilité partagée**. L ») :
// doublons partiels d'un texte extrait en entier, retirés (critique tour 3, T3-23).
for (let i = out.length - 1; i >= 0; i--) {
  const t = out[i].texte;
  if (/(^|\s)[A-Za-zÀ-ÿ]$/.test(t) && out.some((y, j) => j !== i && y.texte.length > t.length && y.texte.startsWith(t))) out.splice(i, 1);
}

// Libellés (titres, boutons, étiquettes) : sans ponctuation finale et 8 mots au plus. La grille B1 ne s'applique
// pas à eux et ils fausseraient la longueur moyenne : ils sont retirés de la mesure par défaut.
// --tout : tout sortir ; --libelles : seulement les libellés (pour les relire à part).
const libelle = (x) => !/[.!?:…»]$/.test(x.texte) && x.texte.split(/\s+/).length <= 8;
const arg = process.argv.slice(2);
const choix = arg.includes('--tout') ? out : arg.includes('--libelles') ? out.filter(libelle) : out.filter((x) => !libelle(x));
process.stdout.write(JSON.stringify(choix, null, 1) + '\n');
