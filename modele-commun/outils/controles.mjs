// Contrôles de texte de la révision : chacun rend la liste des problèmes trouvés (vide = règle respectée).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { RACINE, F, SITE, MAX, compter, contenu, ecransGeneraux, importer, mots } from './commun.mjs';
import { phrases } from './phrases.mjs';

const { PRATIQUES } = await importer('machine/pratiques.js');
const c = contenu(), ecrans = [...ecransGeneraux(c).map((e) => ({ e, ou: e.gabarit })), ...c.modules.flatMap((m) => m.ecrans.map((e, i) => ({ e, m, ou: `${m.id}, écran ${i + 1}` })))];
const dites = phrases(c);
// tous les textes affichés, avec leur endroit
const HORS = new Set(['id', 'image', 'source', 'aussi', 'carte', 'film', 'plan', 'plans', 'gabarit', 'point', 'piece', 'trace', 'lettres', 'clavier', 'type', 'recherche']);
const textes = [];
const parcourir = (o, ou) => {
  if (typeof o === 'string') textes.push({ t: o, ou });
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!HORS.has(k)) parcourir(v, `${ou}.${k}`);
};
for (const m of c.modules) parcourir(m, m.id);
parcourir(c.textes, 'formation');
parcourir(c.ui, 'interface');
const formation = textes.filter((x) => !/\.(description|credit)$/.test(x.ou));
const chercher = (motif, l = formation) => l.filter(({ t }) => motif.test(t)).map(({ t, ou }) => `${ou} : « ${t} »`);
const phrasesDe = (t) => t.split(/(?<=[.!?])\s+/).filter(Boolean);
const fichiers = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? fichiers(path.join(d, f.name)) : [path.join(d, f.name)]));

export const CONTROLES = {
  motsParEcran: () => ecrans.map(({ e, m, ou }) => [ou, compter(e, c, PRATIQUES[m?.id]?.commandes), MAX[e.gabarit]]).filter(([, n, max]) => n > max).map(([ou, n, max]) => `${ou} : ${n} mots, maximum ${max}`),
  consignes: () => formation.concat(dites.map((p) => ({ t: p.texte, ou: 'narration' }))).flatMap(({ t, ou }) => phrasesDe(t).filter((p) => mots(p) > 20).map((p) => `${ou} : ${mots(p)} mots, « ${p} »`)),
  moyenne: () => { const l = dites.flatMap((p) => phrasesDe(p.texte)).map((p) => mots(p)), m = l.reduce((a, b) => a + b, 0) / l.length; return m <= 14 ? [] : [`moyenne de ${m.toFixed(1)} mots par phrase`]; },
  // fiches, pièces et modules : le geste à l'impératif, jamais la faute
  titres: () => [...c.modules.map((m) => [m.id, m.titre]), ...ecrans.filter(({ e }) => e.gabarit === 'fiche').map(({ e, ou }) => [ou, e.titre])]
    .filter(([, t]) => !/^(?:À vide, |Sur une pente, |Sans charge, )?(?:[\p{L}][\p{L}'’-]*(?:ez|tes)(?:-vous)?)(?=\s|,|$)/u.test(t)).map(([ou, t]) => `${ou} : « ${t} » ne commence pas par un geste`),
  sources: () => ecrans.filter(({ e }) => !c.sources[e.source]).map(({ ou }) => `${ou} : source manquante`)
    .concat(Object.entries(c.sources).filter(([, s]) => !/(p\. ?\d|page|art\. ?\d|article)/i.test(s.titre)).map(([k, s]) => `source « ${k} » sans page ni article : ${s.titre}`)),
  // comprendre (deux modules au plus), faire (un module par geste, toujours dans le même ordre), puis vérifier (des situations nouvelles)
  structure: () => {
    const p = [], de = (x) => c.modules.filter((m) => m.partie === x), savoirs = de('comprendre'), gestes = de('faire'), fin = de('verifier');
    if (gestes.length < 6 || gestes.length > 8) p.push(`${gestes.length} modules de gestes (6 à 8)`);
    if (!savoirs.length || savoirs.length > 2) p.push(`${savoirs.length} modules de savoirs (1 ou 2)`);
    if (fin.length !== 1) p.push(`${fin.length} modules de vérification (1)`);
    if ([...savoirs, ...gestes, ...fin].some((m, i) => m !== c.modules[i])) p.push('ordre attendu : comprendre, faire, vérifier');
    for (const m of c.modules) {
      const g = m.ecrans.map((e) => e.gabarit), n = (x) => g.filter((y) => y === x).length;
      if (!m.court) p.push(`${m.id} : sans nom court`);
      if (n('fiche') > 3) p.push(`${m.id} : ${n('fiche')} fiches`);
      if (m.partie !== 'verifier' && n('question') !== 1) p.push(`${m.id} : ${n('question')} questions`);
      if (m.partie === 'faire' && !/^(fiche ){1,3}question demonstration pratique$/.test(g.join(' '))) p.push(`${m.id} : ordre attendu fiches, question, démonstration, pratique (${g.join(', ')})`);
      if (m.partie === 'comprendre' && n('pratique')) p.push(`${m.id} : une pratique dans les savoirs`);
      if (m.partie === 'verifier' && (g.length < 5 || g.length > 8 || n('question') !== g.length || m.ecrans.some((e) => !e.module || !e.geste))) p.push(`${m.id} : 5 à 8 questions, chacune liée au module à relire`);
    }
    return p;
  },
  // la question n'a pas sa réponse sous les yeux : son image n'est pas celle d'une fiche du même module
  questionLoyale: () => c.modules.flatMap((m) => { const vues = new Set(m.ecrans.filter((e) => e.gabarit === 'fiche').map((e) => e.image)); return m.ecrans.filter((e) => e.gabarit === 'question' && vues.has(e.image)).map(() => `${m.id} : la question reprend l'image d'une fiche`); }),
  rappel: () => [c.textes.accueil.rappel, c.textes.bilan.rappel].filter((t) => !/supervis/i.test(t) || !/instructeur/i.test(t)).map((t) => `rappel incomplet : « ${t} »`),
  verdict: () => chercher(/\b(points?|score|note|étoiles?|bravo|félicitations|réussite|échec|échoué|réussi)\b/i, formation.filter(({ t }) => !/Deux points sont|point de/i.test(t))),
  sensation: () => chercher(/\b(mort\w*|décès|décéd\w*|tué\w*|écras\w*|drame|tragi\w*|catastroph\w*)\b/i),
  reproche: () => chercher(/\b(quand même|pourtant|évidemment|bien sûr|simplement|encore)\b/i),
  remplissage: () => chercher(/\b(voici|bienvenue|n'hésitez pas|étape par étape|oups|il est important|veuillez)\b|!/i),
  vocabulaire: () => chercher(/\b(élèves?|étudiants?|apprenants?|enseignants?|CSS KamLoup|scolaires|opérer|score|checklist|OK)\b/i, textes),
  verbesTernes: () => chercher(/\b(effectue[rz]?|procéde[rz]|assurez-vous|il faut|permet de)\b/i),
  symboles: () => dites.filter((p) => /[<>=→←↑↓%&+]|\b(km\/h|kg|cm|art\.|min\.|max\.)/.test(p.dit)).map((p) => `narration : « ${p.dit} »`),
  cnesst: () => dites.filter((p) => /CNESST/.test(p.dit)).map((p) => `narration : « ${p.dit} »`),
  vitesse: () => chercher(/\d+\s*(km\/h|kilomètres)/i),
  touches: () => chercher(/\b(touche|W ?A ?S ?D|Shift|Enter|Esc\b|Tab\b)/, c.modules.flatMap((m) => formation.filter((x) => x.ou.startsWith(m.id)))),
  repetitions: () => {
    // deux phrases voisines qui commencent par les deux mêmes mots, dans une même narration
    return dites.flatMap((p) => { const l = phrasesDe(p.texte).map((x) => x.toLowerCase().split(/\s+/).slice(0, 2).join(' ')); return l.some((x, i) => i && x === l[i - 1]) ? [`« ${p.texte} »`] : []; });
  },
  narrationProche: () => ecrans.filter(({ e }) => e.gabarit === 'fiche').filter(({ e }) => {
    // la voix reprend le texte affiché : les mots du titre et des repères se retrouvent dans la narration
    const m = (t) => new Set((t.toLowerCase().match(/\p{L}{5,}/gu) || []).map((x) => x.slice(0, 6))), n = m(e.narration), a = [...m(e.reperes.map((r) => r.texte).join(' '))];
    return a.filter((x) => n.has(x)).length < a.length * 0.6;
  }).map(({ ou }) => `${ou} : la narration s'éloigne du texte affiché`),
  enregistrements: () => dites.filter((p) => !c.voix.includes(p.cle)).map((p) => `sans enregistrement : « ${p.texte} »`),
  images: () => ecrans.filter(({ e }) => !e.image && !e.film && !['bilan'].includes(e.gabarit)).map(({ ou }) => `${ou} : sans image`),
  // un repère reste visible quand l'image est recadrée (téléphone, téléviseur), et n'en cache pas un autre
  reperesVisibles: () => ecrans.flatMap(({ e, ou }) => {
    const p = c.points[e.image] || {}, l = [...(e.reperes || []).map((r, i) => [i + 1, p[r.point]]), ...(e.lettres || []).map((x) => [x, p[x]?.slice(0, 1)])].flatMap(([n, q]) => (q || []).map((xy) => [n, xy]));
    return [...l.filter(([, [x, y]]) => x < 190 || x > 1010 || y < 130 || y > 770).map(([n]) => `${ou} : repère ${n} trop près du bord`),
      ...(e.trace || []).filter((t) => t.fleche).flatMap((t) => { const [x, y] = p[t.ligne]?.at(-1) || [0, 0]; return x < 150 || x > 1050 || y < 90 || y > 810 ? [`${ou} : pointe de la flèche « ${t.ligne} » trop près du bord`] : []; }),
      ...l.flatMap(([n, a], i) => l.slice(i + 1).filter(([, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 78).map(([m]) => `${ou} : repères ${n} et ${m} superposés`))];
  }),
  descriptions: () => ecrans.filter(({ e }) => (e.image || e.film) && e.gabarit !== 'pratique' && !e.description).map(({ ou }) => `${ou} : image sans description`),
  socleNeutre: () => fichiers(path.join(RACINE, 'socle')).flatMap((f) => (/\.(js|json|css|html)$/.test(f) ? readFileSync(f, 'utf8').split('\n').flatMap((l, i) => (/\b(chariot|élévateur|fourches?|cariste|mât|palette|godet|pont roulant|grue)\b/i.test(l) ? [`${path.relative(RACINE, f)}:${i + 1}`] : [])) : [])),
  editionPublique: () => (existsSync(SITE) ? fichiers(SITE).filter((f) => /edit|admin/i.test(path.basename(f))).map((f) => path.relative(SITE, f)) : ['site non construit']),
  credit: () => (/Mathieu Ouellet, conseiller pédagogique du numérique/.test(c.textes.credit) && /Gilbert Michaud, formateur/.test(c.textes.credit) && /Service aux entreprises du Centre de services scolaire de Kamouraska–Rivière-du-Loup/.test(c.textes.credit) ? [] : [`mention incomplète : « ${c.textes.credit} »`]),
  voixHomme: () => (/fr-CA-AntoineNeural/.test(readFileSync(path.join(RACINE, 'outils/voix.py'), 'utf8')) ? [] : ['la voix par défaut n\'est pas la voix d\'homme']),
  personnage: () => (fichiers(F).filter((f) => /\.js$/.test(f)).some((f) => /personnage/i.test(path.basename(f))) ? ['un autre personnage que src/personnage.js'] : []),
  bonneReponse: () => ecrans.filter(({ e }) => e.gabarit === 'question' && e.choix.some((x) => !x.retour)).map(({ ou }) => `${ou} : réponse sans explication`)
    .concat((() => { const l = ecrans.filter(({ e }) => e.gabarit === 'question').map(({ e }) => e.choix.findIndex((x) => x.bon)); const n = [0, 1, 2].map((k) => l.filter((x) => x === k).length); return Math.max(...n) > l.length * 0.6 ? [`la bonne réponse est trop souvent au même rang (${n.join(', ')})`] : []; })()),
};
