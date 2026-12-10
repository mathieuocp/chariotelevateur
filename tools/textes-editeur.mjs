// Liste des textes de la formation pour l'éditeur du formateur (editeur.html) : écrit app/textes.json.
// Lancé par `npm run textes` (après docs/textes-formation.md).
//
// Chaque texte = une chaîne écrite telle quelle dans un fichier source (src/*.js ou index.html) :
//   id        identifiant stable (chemin dans les données quand il est connu, sinon fichier + empreinte du texte)
//   section   Accueil et parcours, Sécurité, Le chariot, Prévention, Révision, Conduire, Visite guidée, Page
//   endroit   libellé lisible (« Prévention · Situation 3 · Arrêt sur image 2 »)
//   fichier   src/demos.js…   ligne : numéro de ligne dans le fichier
//   texte     le texte tel qu'il s'affiche (échappements résolus)
//   source    le texte exact entre les guillemets, dans la source (pour le remplacer)
//   guillemet ' " ` ou html     rang : n-ième apparition de `guillemet+source+guillemet` dans le fichier
//   nombre    nombre d'apparitions de ce texte dans le fichier
//   ailleurs  vrai si le même texte est écrit plusieurs fois (titre servant de repère, par exemple)
// Les textes fabriqués par le code (gabarits avec ${…}) ne sont pas modifiables ici : on corrige leurs morceaux.
//
// Usage : esbuild (voir package.json, script « textes ») puis node, depuis la racine du dépôt.
import fs from 'node:fs';
import * as data from '../src/data.js';
import * as demos from '../src/demos.js';
import * as parts from '../src/parts.js';
import * as course from '../src/course.js';
import * as exercises from '../src/exercises.js';
import * as rules from '../src/rules.js';
import { tourSteps } from '../src/tour.js';
import { DEMO_PLANS } from '../src/pilote.js';
import { VERSION } from '../src/version.js';

const FILES = ['src/course.js', 'src/data.js', 'src/parts.js', 'src/demos.js', 'src/exercises.js', 'src/rules.js', 'src/tour.js', 'src/pilote.js'];

// ---------------------------------------------------------------- lecture des chaînes d'un fichier JS
// Petit analyseur : commentaires, chaînes '…' "…", gabarits `…` (avec ${…} imbriqués), expressions régulières.
function scanJs(src) {
  const out = [];
  let i = 0, line = 1, prev = '';
  const n = src.length;
  const isRegexStart = () => !prev || /[(,=:[!&|?{};+\-*%<>~^]$/.test(prev) || /^(return|typeof|case|of|in|void|delete|throw|new|else|do)$/.test(prev);
  const skipTemplate = () => { // i est sur le ` d'ouverture ; renvoie { raw, subst }
    const start = i, l0 = line; i++;
    let subst = false;
    while (i < n && src[i] !== '`') {
      if (src[i] === '\\') { i += 2; continue; }
      if (src[i] === '\n') line++;
      if (src[i] === '$' && src[i + 1] === '{') {
        subst = true; i += 2;
        let depth = 1;
        while (i < n && depth) { // contenu de l'expression : on saute chaînes et gabarits imbriqués
          const c = src[i];
          if (c === '{') depth++;
          else if (c === '}') depth--;
          else if (c === '\n') line++;
          else if (c === "'" || c === '"') { const q = c; i++; while (i < n && src[i] !== q) { if (src[i] === '\\') i++; i++; } }
          else if (c === '`') { skipTemplate(); continue; }
          i++;
        }
        continue;
      }
      i++;
    }
    i++;
    return { raw: src.slice(start + 1, i - 1), subst, line: l0 };
  };
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); line += (src.slice(i, e).match(/\n/g) || []).length; i = e + 2; continue; }
    if (c === "'" || c === '"') {
      const start = i, l0 = line; i++;
      while (i < n && src[i] !== c) { if (src[i] === '\\') i++; i++; }
      i++;
      out.push({ raw: src.slice(start + 1, i - 1), q: c, line: l0, pos: start });
      prev = 'str'; continue;
    }
    if (c === '`') {
      const start = i;
      const t = skipTemplate();
      if (!t.subst) out.push({ raw: t.raw, q: '`', line: t.line, pos: start });
      prev = 'str'; continue;
    }
    if (c === '/' && isRegexStart()) {
      i++; let cls = false;
      while (i < n && (cls || src[i] !== '/')) { if (src[i] === '\\') i++; else if (src[i] === '[') cls = true; else if (src[i] === ']') cls = false; i++; }
      i++; while (/[a-z]/i.test(src[i] || '')) i++;
      prev = 're'; continue;
    }
    if (/[\w$]/.test(c)) { let j = i; while (j < n && /[\w$À-ÿ]/.test(src[j])) j++; prev = src.slice(i, j); i = j; continue; }
    prev = c; i++;
  }
  return out;
}

export function decodeJs(raw) {
  return raw.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|\r?\n|[\s\S])/g, (m, e) => {
    if (e[0] === 'u') return String.fromCodePoint(parseInt(e[1] === '{' ? e.slice(2, -1) : e.slice(1), 16));
    if (e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
    if (e === '\n' || e === '\r\n') return '';
    return { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' }[e] ?? e;
  });
}

// ---------------------------------------------------------------- texte affiché ou code ?
const TECH_KEYS = new Set(['id', 'tab', 'icon', 'quiz', 'sel', 'focus', 'kind', 'key', 'cam', 'mode', 'type', 'pt', 'act', 'th', 'insp', 'target', 'seg', 'dev', 'k', 'cls', 'src', 'href', 'img', 'ic']);
function isProse(v, key, ctx) {
  const s = v.trim();
  if (s.length < 2 || !/\p{L}/u.test(s)) return false;
  if (/^[\p{Ll}\d_\-.\/#:%=]+$/u.test(s)) return false; // identifiant, chemin, mot-clé
  if (/^[#.[]/.test(s) || /\[data-|\.(webp|png|jpe?g|mp3|svg|js|css)\b/.test(s)) return false; // sélecteur, fichier
  if (/^[A-Z0-9_]+$/.test(s) && s.length > 3) return false; // CONSTANTE
  if (/^(rgba?|hsla?)\(|^\d+(px|%|em|rem)\b/.test(s)) return false;
  if (key && TECH_KEYS.has(key) && !/\s/.test(s)) return false;
  if (/^\s*</.test(s) || /^[a-z]+[A-Z]\w*$|^[A-Z][a-z]+[A-Z]\w*$/.test(s)) return false; // balise HTML, nomDeCode
  if (ctx && /(class(Name|List\.\w+)\s*[=(]\s*|querySelector(All)?\(\s*|getElementById\(\s*|addEventListener\(\s*|setAttribute\(\s*|removeAttribute\(\s*|dataset\.\w+\s*=\s*|[!=]==?\s*|localStorage\.\w+\(\s*|matchMedia\(\s*|case\s+)$/.test(ctx)) return false;
  return true;
}

// ---------------------------------------------------------------- libellés à partir des données
const SECTION_OF = {
  COURSE_TITLE: 'Accueil et parcours', HOME_VOICE: 'Accueil et parcours', LEVELS: 'Accueil et parcours', STEPS: 'Accueil et parcours',
  READY: 'Accueil et parcours', NEXT_PATH: 'Accueil et parcours', VOICE_LINES: 'Accueil et parcours', QUIZ_INVITE: 'Révision',
  THEORY: 'Sécurité',
  PARTS: 'Le chariot', INTRO: 'Le chariot', CATALOG_HINT: 'Le chariot', PART_CATS: 'Le chariot', CHECKLIST: 'Le chariot',
  DEMOS: 'Prévention', DEMO_VOICE: 'Prévention',
  QUIZ: 'Révision', DEMO_QUIZ: 'Révision', GOLDEN_LIST: 'Révision', GOLDEN_RULES: 'Révision',
  EXERCISES: 'Conduire', RULES: 'Conduire', DEMO_PLANS: 'Conduire',
  TOUR: 'Visite guidée',
};
const NAME_OF = {
  COURSE_TITLE: 'Titre du cours', HOME_VOICE: 'Narration de l\'accueil', LEVELS: 'Choix du niveau', STEPS: 'Sections',
  READY: 'Prêt pour la suite', NEXT_PATH: 'Après la formation', VOICE_LINES: 'Phrases de la narration', QUIZ_INVITE: 'Invitation au quiz',
  THEORY: 'Fiches', PARTS: 'Pièces', INTRO: 'Présentation', CATALOG_HINT: 'Aide du catalogue', PART_CATS: 'Catégories',
  CHECKLIST: 'Inspection avant utilisation', DEMOS: 'Situations', DEMO_VOICE: 'Phrases fixes', QUIZ: 'Quiz',
  DEMO_QUIZ: 'Quiz des situations', GOLDEN_LIST: 'Règles d\'or', GOLDEN_RULES: 'Règles d\'or', EXERCISES: 'Défis',
  RULES: 'Règles notées', DEMO_PLANS: 'Démonstration d\'une mission', TOUR: 'Visite de l\'écran',
};
const KEY_FR = {
  t: 'Titre', title: 'Titre', d: 'Description', p: 'Paragraphe', img: 'Légende de l\'image', w: 'Vignette', q: 'Question',
  a: 'Réponse', e: 'Explication', r: 'Règle', name: 'Nom', desc: 'Description', safety: 'Bonne pratique', cat: 'Catégorie',
  summary: 'Résumé', cap: 'Légende', say: 'Phrase dite', lesson: 'Analyse', retenir: 'À retenir', brief: 'Consigne',
  goals: 'Objectifs', level: 'Niveau', duration: 'Durée', label: 'Nom', why: 'Explication', voice: 'Narration',
  voiceWide: 'Narration (grand écran)', lead: 'Objectif affiché', goal: 'But', path: 'Parcours', start: 'Bouton',
  text: 'Texte', phases: 'Phase', segments: 'Plan', stops: 'Moment charnière', s: 'Énoncé', cards: 'Vignette',
  hint: 'Indice', bad: 'Défaut montré', sim: 'Dans le simulateur', th: 'Fiche liée', tip: 'Conseil', help: 'Aide', ok: 'Réussite', fail: 'Échec', msg: 'Message', short: 'Titre court',
};
const ITEM = { DEMOS: (x, i) => `Situation ${i + 1}`, QUIZ: (x, i) => `Question ${i + 1}`, THEORY: (x) => `Fiche « ${x.t} »`,
  PARTS: (x) => `Pièce « ${x.name} »`, EXERCISES: (x) => `Défi « ${x.title} »`, STEPS: (x) => `Section « ${x.title} »`,
  LEVELS: (x) => `Choix « ${x.t} »` };
const MOMENT = { observe: 'Au début de la situation', toReplay: 'Vers les moments charnières', toGood: 'Vers les bonnes pratiques' };
const PHASE = { bad: 'Mise en situation', good: 'Bonnes pratiques', replay: 'Moments charnières' };
const itemName = (top, it, i) => {
  if (it && typeof it === 'object') {
    if (ITEM[top]) return ITEM[top](it, i);
    const t = it.title || it.t || it.name || it.label;
    if (typeof t === 'string' && t.trim()) return `« ${t.trim()} »`;
  }
  return `n° ${i + 1}`;
};
// mot pour l'élément i d'une liste rangée sous la clé k (« Moment charnière 3 », « Paragraphe 2 »)
const elemName = (k, x, i) => {
  if (k === 'phases' && x && PHASE[x.kind]) return PHASE[x.kind];
  if (k === 'segments' && x && x.intro) return 'Ouverture';
  return `${KEY_FR[k] || 'Élément'} ${i + 1}`;
};

const labels = new Map(); // texte → [{ id, section, endroit }]
const record = (v, top, path, words) => {
  if (!labels.has(v)) labels.set(v, []);
  const name = ITEM[top] ? null : (NAME_OF[top] || top);
  labels.get(v).push({ top, id: `${top}.${path.join('.')}`.replace(/\.$/, ''), section: SECTION_OF[top] || 'Autres', endroit: [SECTION_OF[top], name, ...words].filter(Boolean).join(' · ') });
};
function walk(v, top, path, words, depth = 0) {
  if (depth > 9 || v == null) return;
  if (typeof v === 'string') { record(v, top, path, words); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, top, [...path, i], [...words, itemName(top, x, i)], depth + 1)); return; }
  if (typeof v === 'object') {
    Object.entries(v).forEach(([k, x], rangCle) => {
      if (typeof x === 'function') return;
      if (Array.isArray(x)) { x.forEach((y, i) => walk(y, top, [...path, k, i], [...words, elemName(k, y, i)], depth + 2)); return; }
      let w = (top === 'QUIZ' && k === 'r') ? 'Fiche liée' : KEY_FR[k];
      if (depth === 0 && top === 'DEMO_VOICE') w = MOMENT[k] || `Phrase ${rangCle + 1}`;
      if (depth === 0 && top === 'DEMO_QUIZ') w = `Question ${rangCle + 1}`;
      if (!w && depth === 0) w = (x && (x.label || x.t || x.title)) ? `« ${x.label || x.t || x.title} »` : `Phrase ${rangCle + 1}`;
      walk(x, top, [...path, k], [...words, w || 'Texte'], depth + 1);
    });
  }
}
for (const mod of [course, data, parts, demos, exercises, rules]) {
  for (const [k, v] of Object.entries(mod)) if (typeof v !== 'function' && SECTION_OF[k]) walk(v, k, [], []);
}
// visite guidée : chaque appareil
const DEV = { kb: 'clavier', pad: 'manette', touch: 'tactile', pupitre: 'pupitre' };
for (const [d, nom] of Object.entries(DEV)) {
  tourSteps(d, { dock: true, free: true }).forEach((st, i) => {
    const base = [`Étape ${i + 1} « ${st.title || st.id} »`, nom];
    for (const k of ['title', 'text']) if (typeof st[k] === 'string') walk(st[k], 'TOUR', [d, i, k], [...base, KEY_FR[k]], 9);
    (st.segs || []).forEach((sg, j) => { if (typeof sg.say === 'string') walk(sg.say, 'TOUR', [d, i, 'segs', j], [...base, `Phrase ${j + 1}`], 9); });
  });
}
// démonstration d'une mission : légendes de chaque plan
{
  const fake = { data: { zone: { minX: 0, maxX: 1, minZ: 0, maxZ: 1 }, cps: [{ x: 0, z: 0 }], p5: { x: 0 } } };
  const ex = Object.fromEntries((exercises.EXERCISES || []).map((e) => [e.id, e.title]));
  for (const [id, f] of Object.entries(DEMO_PLANS)) {
    try { f(fake).filter((a) => a.cap).forEach((a, j) => walk(a.cap, 'DEMO_PLANS', [id, j], [`« ${ex[id] || id} »`, `Légende ${j + 1}`], 9)); } catch { /* plan qui demande d'autres données */ }
  }
}

// ---------------------------------------------------------------- correspondance source ↔ données
const hash = (s) => { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
const topDecl = (src, pos) => { // déclaration de premier niveau qui contient la position
  const before = src.slice(0, pos);
  const m = [...before.matchAll(/^(?:export\s+)?(?:const|let|function|class)\s+([\w$]+)/gm)].pop();
  return m ? m[1] : '';
};
const FILE_SECTION = { 'src/course.js': 'Accueil et parcours', 'src/data.js': 'Sécurité', 'src/parts.js': 'Le chariot', 'src/demos.js': 'Prévention',
  'src/exercises.js': 'Conduire', 'src/rules.js': 'Conduire', 'src/tour.js': 'Visite guidée', 'src/pilote.js': 'Conduire', 'index.html': 'Page' };

const items = [];
const FILE_SECTION_TOPS = new Set(Object.keys(SECTION_OF).filter((k) => k !== 'TOUR' && k !== 'DEMO_PLANS' && k !== 'GOLDEN_RULES'));
const used = new Map(); // texte → nombre de correspondances déjà prises
const seenId = new Map();
const allQuoted = new Map(); // texte → nombre d'apparitions dans tous les fichiers

function add(file, lit, src) {
  const texte = lit.q === 'html' ? decodeHtml(lit.raw) : decodeJs(lit.raw);
  const keyM = lit.q === 'html' ? null : src.slice(Math.max(0, lit.pos - 40), lit.pos).match(/([\w$]+)\s*:\s*$/);
  if (!isProse(texte, keyM && keyM[1], lit.q === 'html' ? '' : src.slice(Math.max(0, lit.pos - 60), lit.pos))) return;
  const quoted = lit.q === 'html' ? lit.raw : lit.q + lit.raw + lit.q;
  // rang de cette apparition dans le fichier (pour un remplacement exact)
  let rang = 0, nombre = 0, at = -1;
  while ((at = src.indexOf(quoted, at + 1)) !== -1) { if (at < lit.pos) rang++; nombre++; }
  // index.html : jamais les libellés des données ; sinon, de préférence ceux de la déclaration qui contient le texte
  const declIci = lit.q === 'html' ? '' : topDecl(src, lit.pos);
  const tous = lit.q === 'html' ? [] : labels.get(texte) || [];
  const memes = tous.filter((l) => l.top === declIci);
  const known = memes.length ? memes : tous.filter((l) => !FILE_SECTION_TOPS.has(l.top) || l.top === declIci);
  const cle = texte + '\u0000' + (memes.length ? declIci : '');
  const k = used.get(cle) || 0; used.set(cle, k + 1);
  const lab = known.length ? known[Math.min(k, known.length - 1)] : null;
  let id, section, endroit;
  if (lab) ({ id, section, endroit } = lab);
  else {
    const decl = lit.q === 'html' ? '' : topDecl(src, lit.pos);
    section = SECTION_OF[decl] || FILE_SECTION[file] || 'Autres';
    let where = NAME_OF[decl] || '';
    if (file === 'src/exercises.js') { // défi : titre le plus proche au-dessus
      const t = [...src.slice(0, lit.pos).matchAll(/^ {4}title: '((?:[^'\\]|\\.)*)'/gm)].pop();
      if (t && decl === 'EXERCISES') where = `Défi « ${decodeJs(t[1])} »`;
    }
    if (lit.tag) where = lit.tag;
    endroit = [section, where, `ligne ${lit.line}`].filter(Boolean).join(' · ');
    id = `${file.replace(/^src\//, '')}:${decl || lit.tag || 'texte'}:${hash(texte)}`;
  }
  const dup = (seenId.get(id) || 0) + 1; seenId.set(id, dup);
  if (dup > 1) id += `~${dup}`;
  allQuoted.set(texte, (allQuoted.get(texte) || 0) + 1);
  items.push({ id, section, endroit, fichier: file, ligne: lit.line, texte, source: lit.raw, guillemet: lit.q, rang, nombre });
}

for (const f of FILES) {
  const src = fs.readFileSync(f, 'utf8');
  for (const lit of scanJs(src)) add(f, lit, src);
}

// ---------------------------------------------------------------- index.html : texte entre les balises
function decodeHtml(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', laquo: '«', raquo: '»', hellip: '…', mdash: '—', ndash: '–' }[e.toLowerCase()] ?? m;
  });
}
{
  const f = 'index.html';
  const src = fs.readFileSync(f, 'utf8');
  const skip = [];
  for (const m of src.matchAll(/<(script|style|svg|template)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi)) skip.push([m.index, m.index + m[0].length]);
  const re = />([^<>]+)</g;
  let m;
  while ((m = re.exec(src))) {
    const pos = m.index + 1;
    if (skip.some(([a, b]) => pos > a && pos < b)) continue;
    const lead = m[1].match(/^\s*/)[0].length;
    const raw = m[1].trim();
    if (!raw) continue;
    const p0 = pos + lead;
    const line = src.slice(0, p0).split('\n').length;
    const open = [...src.slice(0, pos).matchAll(/<(h[1-6]|p|button|label|li|b|span|div|a|th|td|figcaption|summary|option|small|strong|em)\b[^>]*>/gi)].pop();
    const TAG = { h1: 'Titre', h2: 'Titre', h3: 'Sous-titre', h4: 'Sous-titre', p: 'Paragraphe', button: 'Bouton', label: 'Étiquette', li: 'Liste', b: 'Gras', strong: 'Gras', a: 'Lien', figcaption: 'Légende', summary: 'Titre repliable', option: 'Choix' };
    add(f, { raw, q: 'html', line, pos: p0, tag: open ? (TAG[open[1].toLowerCase()] || 'Texte') : 'Texte' }, src);
  }
}

for (const it of items) if (allQuoted.get(it.texte) > 1) it.ailleurs = true;
const ORDER = ['Accueil et parcours', 'Sécurité', 'Le chariot', 'Prévention', 'Révision', 'Conduire', 'Visite guidée', 'Page', 'Autres'];
items.sort((a, b) => ORDER.indexOf(a.section) - ORDER.indexOf(b.section) || FILES.concat('index.html').indexOf(a.fichier) - FILES.concat('index.html').indexOf(b.fichier) || a.ligne - b.ligne);

fs.writeFileSync('app/textes.json', JSON.stringify({ version: VERSION, genere: new Date().toISOString().slice(0, 10), sections: ORDER.filter((s) => items.some((x) => x.section === s)), textes: items }, null, 1) + '\n');
console.error(`app/textes.json : ${items.length} textes`);
