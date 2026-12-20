// Grille de parité des quatre formations (demande 206).
// Vérifie, dans le code de chaque formation, les décisions prises au chariot, et produit une grille :
//   critère (ligne) × formation (colonne), groupés par volet, avec la demande et la source de chaque critère.
// Usage : node tools/parite/parite.mjs [dossier contenant les quatre dépôts] [fichier HTML de sortie]
// Les dépôts doivent être à jour (git fetch + checkout de origin/main) avant le calcul.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.argv[2] || path.resolve(process.cwd(), '..');
const OUT = process.argv[3] || 'docs/qualite/parite.html';
const FORMATIONS = [
  { id: 'chariotelevateur', nom: 'Chariot élévateur' },
  { id: 'pontsroulants', nom: 'Pont roulant' },
  { id: 'chargeursurroues', nom: 'Chargeur sur roues' },
  { id: 'camiongrue', nom: 'Camion-grue' },
];

// lecture des fichiers d'une formation
const read = (repo, rel) => { try { return fs.readFileSync(path.join(ROOT, repo, rel), 'utf8'); } catch { return ''; } };
const srcFiles = (repo) => {
  const dir = path.join(ROOT, repo, 'src');
  try { return fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => 'src/' + f); } catch { return []; }
};
// textes affichés : index.html et les fichiers de données (sans les commentaires de code)
const shown = (repo) => {
  const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/<!--[\s\S]*?-->/g, '');
  return strip(read(repo, 'index.html')) + '\n' + srcFiles(repo).filter((f) => /data|demos|parts|course|tour|rules|pilote|exercises|illustrations/.test(f)).map((f) => strip(read(repo, f))).join('\n');
};
const all = (repo) => read(repo, 'index.html') + '\n' + srcFiles(repo).map((f) => read(repo, f)).join('\n') + '\n' + read(repo, 'app/style.css');
const claude = (repo) => read(repo, 'CLAUDE.md');
const has = (txt, re) => re.test(txt);
const count = (txt, re) => (txt.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g')) || []).length;

// durée des voix (minutes), d'après assets/voix/index.js et ffprobe
function voixMinutes(repo) {
  const idx = read(repo, 'assets/voix/index.js');
  const keys = [...idx.matchAll(/"([0-9a-f]{8})"/g)].map((m) => m[1]);
  let tot = 0;
  for (const k of keys) {
    const f = path.join(ROOT, repo, 'assets/voix', k + '.mp3');
    if (!fs.existsSync(f)) continue;
    try { tot += parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString()) || 0; } catch {}
  }
  return Math.round(tot / 60);
}

// vérification faite à l'œil (captures), notée dans tools/parite/verifs.json : { critère: { formation: "date (version)" } }
// demande 286 : images des cartes (rendues depuis la 3D) plus récentes que la dernière modification du décor 3D
const DECOR_3D = {
  chariotelevateur: { decor: ['src/world.js', 'src/terrain.js', 'src/floors.js', 'src/forklift.js', 'src/materials.js', 'src/textures.js', 'src/personnage.js'], images: 'assets/cartes', outil: 'tools/vignettes-defis.mjs' },
  pontsroulants: { decor: ['src/world.js', 'src/crane.js', 'src/pontier.js', 'src/personnage.js'], images: 'assets/cartes', outil: 'tools/cartes.js' },
  chargeursurroues: { decor: ['src/loader.js', 'src/sim-yard.js', 'src/sim-site.js', 'src/camion-modele.js', 'src/personnage.js', 'src/signalisation-qc.js'], images: 'assets/cartes', outil: 'tools/cartes.js' },
};
const gitDate = (repo, paths) => { try { const o = execFileSync('git', ['-C', path.join(ROOT, repo), 'log', '-1', '--format=%ct', '--', ...paths], { encoding: 'utf8' }).trim(); return o ? +o : 0; } catch { return 0; } };
const jour = (t) => new Date(t * 1000).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' });
const cartesAJour = (r) => {
  const c = DECOR_3D[r];
  if (!c) return { ok: true, note: 'sans image 3D' };
  const d = gitDate(r, c.decor), i = gitDate(r, [c.images]);
  if (!d || !i) return { ok: null, note: 'historique absent' };
  // images regardées et jugées encore justes après le changement du décor (ex. : geste animé seulement) : verifs.json « cartes-vues »
  let vu = null; try { vu = (JSON.parse(read('chariotelevateur', 'tools/parite/verifs.json'))['cartes-vues'] || {})[r]; } catch {}
  if (vu && d <= Date.parse(vu.le + 'T23:59:59Z') / 1000) return { ok: true, note: `images vues le ${jour(Date.parse(vu.le) / 1000)} : ${vu.note}` };
  return d <= i ? { ok: true, note: `images du ${jour(i)}` } : { ok: false, note: `décor du ${jour(d)}, images du ${jour(i)} : ${c.outil}` };
};
const verif = (r, k) => { let j = {}; try { j = JSON.parse(read('chariotelevateur', 'tools/parite/verifs.json')); } catch {} const x = (j[k] || {})[r]; return { ok: !!x, note: x ? `vu le ${x}` : 'à vérifier' }; };
// Critères : v = volet, d = demande du propriétaire, s = source ou raison, test(repo) → { ok: true|false|null, note }
// ok null = information (pas de jugement), ok 'na' = ne s'applique pas
const navOf = (r) => (read(r, 'index.html').match(/<aside[^>]*id="side-nav"[\s\S]*?<\/aside>/) || [''])[0];
// fonction qui éclaire ce que dit la voix (watchNarrHL)
const hlFn = (r) => (all(r).match(/watchNarrHL\s*\([^)]*\)\s*\{[\s\S]*?\n  \}\n/) || [''])[0];
const CRITERES = [
  // Structure : les sections du chariot (demande 211 : le chargeur n'en avait que 3) ; d'après le menu de gauche
  { v: 'Structure', d: 211, t: 'Section Prévention (films de démonstration)', s: 'chariot : section 3',
    test: (r) => ({ ok: />\s*Prévention\s*</.test(navOf(r)), note: '' }) },
  { v: 'Structure', d: 211, t: 'Au moins quatre sections numérotées, puis le Simulateur', s: 'Sécurité, la machine, Prévention, Révision',
    test: (r) => { const n = (navOf(r).match(/class="step-n">\d+</g) || []).length; return { ok: n >= 4 && /Simulateur/.test(navOf(r)), note: `${n} sections` }; } },
  { v: 'Narration', d: 234, t: "Accueil : la section que la voix présente s'éclaire dans le menu", s: 'chariot : HOME_MARKS (src/course.js), watchNarrHL (src/main.js), classe narr-hl',
    test: (r) => { const ok = /HOME_MARKS/.test(read(r, 'src/course.js') + read(r, 'src/data.js') + read(r, 'src/main.js')) && /narr-hl/.test(read(r, 'src/main.js') + read(r, 'app/style.css')); return { ok, note: ok ? '' : 'voix seulement' }; } },
  { v: 'Commandes', d: 224, t: 'Manette dessinée : la fonction sur chaque bouton (pas une liste de boutons)', s: 'chariot : src/manette.js (padIconsSVG, padCardHTML)',
    test: (r) => { const ok = /<svg/.test(read(r, 'src/manette.js')); return { ok, note: ok ? '' : 'liste seulement' }; } },
  { v: 'Structure', d: 211, t: 'Films de Prévention', s: 'chariot : 5 (demande 298 : seulement des cas réels documentés)', info: true,
    test: (r) => { const t = read(r, 'src/demos.js'); return { ok: null, note: t ? String((t.match(/^\s{2,4}id: '/gm) || []).length) : '—' }; } },

  // Critères ajoutés le 13 déc. (demande 236 : les sept propositions retenues)
  { v: 'Simulateur', d: 236, t: "Visite guidée de l'écran de conduite", s: 'chariot : src/tour.js (demande 81)',
    test: (r) => ({ ok: !!read(r, 'src/tour.js'), note: read(r, 'src/tour.js') ? '' : 'absente' }) },
  { v: 'Simulateur', d: 236, t: "Démonstration d'une mission (pilote automatique)", s: 'chariot : src/pilote.js (DEMO_PLANS)',
    test: (r) => ({ ok: !!read(r, 'src/pilote.js'), note: read(r, 'src/pilote.js') ? '' : 'absente' }) },
  { v: 'Simulateur', d: 236, t: "Téléphone : conduite seulement à l'horizontale", s: 'chariot : #rotate-hint',
    test: (r) => ({ ok: /Tournez votre appareil à l.horizontale/.test(all(r)), note: '' }) },
  { v: 'Simulateur', d: 236, t: 'Conduite : un bouton Son visible (bruits et voix)', s: 'chariot : #mute-btn, touche J',
    test: (r) => { const ok = /id="mute-btn"/.test(all(r)); return { ok, note: ok ? '' : 'touche seulement, pas de bouton' }; } },
  { v: 'Exactitude', d: 236, t: 'Signaux à bras nord-américains (CSA, ASME)', s: 'décision 1 du 12 déc.',
    test: (r) => { const t = shown(r); if (!/signaux à bras|signaleur/i.test(t)) return { ok: 'na', note: 'pas de signaux' }; const eu = /(Stop|Arrêt)[^.]{0,40}bras droit levé|deux bras levés/i.test(t); return { ok: !eu, note: eu ? 'signal européen' : '' }; } },
  { v: 'Exactitude', d: 236, t: 'Lignes électriques : distances du Code selon la tension', s: 'CSTC, art. 5.2.1 ; décision 2 du 12 déc.',
    test: (r) => { const t = shown(r); if (!/lignes? électriques?/i.test(t)) return { ok: 'na', note: 'pas de ligne' }; const ok = /125\s?000/.test(t) && /\b3 m\b/.test(t.replace(/\*/g, '')); return { ok, note: ok ? '' : 'tableau du Code absent' }; } },
  { v: 'Tests', d: 236, t: 'Tests automatiques de débordement et de narration', s: 'chariot : test:debordements, test:narration',
    test: (r) => { const p = read(r, 'package.json'); const m = ['debordements', 'narration'].filter((k) => !p.includes('"test:' + k + '"')); return { ok: m.length === 0, note: m.length ? 'manque : ' + m.join(', ') : '' }; } },
  { v: 'Tests', d: 236, t: 'Revue visuelle du tableau de bord (aucune information en double)', s: 'captures ; registre tools/parite/revues.json',
    test: (r) => { let j = {}; try { j = JSON.parse(read('chariotelevateur', 'tools/parite/revues.json')); } catch {} const x = j[r]; return { ok: !!x, note: x ? `revue du ${x}` : 'à faire' }; } },

  // Narration (demande 243 : les dix critères de narration du chariot)
  { v: 'Narration', d: 243, t: 'Sécurité : la vignette nommée par la voix s\'éclaire', s: 'chariot : watchNarrHL, .sec-thumb[data-slide] + narr-hl',
    test: (r) => ({ ok: /sec-thumb/.test(hlFn(r)), note: '' }) },
  { v: 'Narration', d: 243, t: 'Révision : la règle d\'or lue s\'éclaire', s: 'chariot : watchNarrHL, .gold[data-gold] + narr-hl',
    test: (r) => ({ ok: /gold/.test(hlFn(r)), note: '' }) },
  { v: 'Narration', d: 243, t: 'Position de lecture mesurée (progress)', s: 'chariot : Narrator.progress() (src/narrator.js)',
    test: (r) => ({ ok: /progress\s*\(\)\s*\{/.test(read(r, 'src/narrator.js')), note: '' }) },
  { v: 'Narration', d: 243, t: 'Menu rentré : la narration va au coin supérieur droit', s: 'chariot : #narr-dock',
    test: (r) => ({ ok: /id="narr-dock"/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Narration', d: 243, t: 'Boutons phrase précédente et suivante', s: 'chariot : .nci-prev, .nci-next',
    test: (r) => ({ ok: /nci-prev/.test(all(r)) && /nci-next/.test(all(r)), note: '' }) },
  { v: 'Narration', d: 243, t: 'Volume de la voix', s: 'chariot : .nci-vol, réglette du porte-voix',
    test: (r) => ({ ok: /nci-vol/.test(all(r)), note: '' }) },
  { v: 'Narration', d: 243, t: 'Vitesse de la voix', s: 'chariot : .nci-rate, #opt-narr-rate',
    test: (r) => ({ ok: /nci-rate|opt-narr-rate/.test(all(r)), note: '' }) },
  { v: 'Narration', d: 243, t: 'Choix de la voix (femme, homme, appareil)', s: 'chariot : #opt-voix',
    test: (r) => ({ ok: /id="opt-voix"/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Narration', d: 243, t: 'Bouton pour relire la page', s: 'chariot : porte-voix #voice-btn',
    test: (r) => ({ ok: /id="voice-btn"/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Narration', d: 243, t: 'La voix attend un premier geste avant de parler', s: 'chariot : navigator.userActivation.hasBeenActive',
    test: (r) => ({ ok: /userActivation/.test(all(r)), note: '' }) },

  // Exactitude : aucune valeur sans source
  { v: 'Exactitude', d: 172, t: 'Aucune distance chiffrée après un contact avec une ligne', s: 'CNESST : aucune distance publiée',
    test: (r) => { const n = count(shown(r), /(au moins|sur au moins|moins de)\s*\**\s*10\s*m\b/i); return { ok: n === 0, note: n ? `${n} mention(s) de 10 m` : '' }; } },
  { v: 'Exactitude', d: 173, t: 'Pas de « 4 km/h » près des piétons', s: 'aucune source',
    test: (r) => { const n = count(shown(r), /4\s*km\/h/i); return { ok: n === 0, note: n ? `${n} mention(s)` : '' }; } },
  { v: 'Exactitude', d: 173, t: 'Pas de « 3 longueurs » de distance', s: 'aucune source',
    test: (r) => { const n = count(shown(r), /(3|trois) longueurs/i); return { ok: n === 0, note: n ? `${n} mention(s)` : '' }; } },
  // camion-grue (décision du propriétaire, 20 déc.) : sur un chantier, le CSTC s'applique : extincteur dans la vérification
  // journalière du carnet de bord de la grue mobile (annexe 9), chargé et facilement accessible (art. 3.4.4)
  { v: 'Exactitude', d: 287, t: 'Extincteur : seulement ce que disent les sources (fixé, plein, inspecté chaque mois par l\'employeur, NFPA 10 ; camion-grue : CSTC, annexe 9 et art. 3.4.4)', s: 'guide CNESST p. 19 ; RSST 37 ; NFPA 10 ; CSTC annexe 9, art. 3.4.4',
    test: (r) => { const t = shown(r); if (!/extincteur/i.test(t)) return { ok: 'na', note: 'pas d\'extincteur' };
      if (r === 'camiongrue') { const ok = /extincteur[^\n]*CSTC[^\n]*annexe 9/i.test(t); return { ok, note: ok ? 'CSTC : carnet de bord (annexe 9)' : 'CSTC, annexe 9 absent' }; }
      return { ok: /chaque mois/i.test(t) && /NFPA 10/.test(t), note: '' }; } },
  { v: 'Exactitude', d: 187, t: 'Règle des sources dans les consignes du projet', s: 'CLAUDE.md',
    test: (r) => ({ ok: /source consultée|Chaque fait vient/i.test(claude(r)), note: '' }) },

  // Textes et ton
  { v: 'Textes', d: 200, t: 'Priorité de la qualité des textes dans les consignes', s: 'CLAUDE.md',
    test: (r) => ({ ok: /demande 200|qualité des textes, égale/i.test(claude(r)), note: '' }) },
  { v: 'Textes', d: 157, t: 'Ton des guides de la CNESST dans les consignes', s: 'CLAUDE.md',
    test: (r) => ({ ok: /CNESST/.test(claude(r)) && /raison\s+technique/i.test(claude(r)), note: '' }) },
  { v: 'Textes', d: 157, t: 'On dit « participant » et « formateur » (pas élève, enseignant, apprenant)', s: 'consigne du propriétaire',
    test: (r) => { const t = shown(r); const re = /(^|[^\p{L}'"])(élèves|l'élève|un élève|enseignants?|apprenants?)(?![\p{L}'"])/giu; const ms = [...t.matchAll(re)]; return { ok: ms.length === 0, note: ms.length ? `${ms.length} : « ${t.slice(Math.max(0, ms[0].index - 30), ms[0].index + 30).replace(/\s+/g, ' ')} »` : '' }; } },
  { v: 'Textes', d: 157, t: 'Pas de « mort », « décès », « accident mortel » à l\'écran', s: 'ton CNESST, sans dramatiser',
    test: (r) => { const n = count(shown(r), /\b(décès|accident mortel|mortelle?s?)\b/i); return { ok: n === 0, note: n ? `${n} mention(s)` : '' }; } },

  // Licence et crédits
  { v: 'Licence', d: 174, t: 'Mention « Conçu par Mathieu Ouellet »', s: 'demandes 141, 162',
    test: (r) => ({ ok: /Conçu par Mathieu Ouellet/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Licence', d: 174, t: 'Licence CC BY-NC-SA 4.0 avec son lien', s: 'demandes 141, 162',
    test: (r) => ({ ok: /by-nc-sa\/4\.0/i.test(read(r, 'index.html')), note: '' }) },
  { v: 'Licence', d: 240, t: "Bas de l'accueil : sceau IA, texte sur toute la largeur, sans la mention de l'auteur", s: 'demandes 233, 240',
    test: (r) => { const h = read(r, 'index.html'); const d = (h.match(/<div class="disclaimer">[\s\S]*?<\/div>\s*<\/div>/) || [''])[0]; const ok = /ai-badge/.test(d) && !/lic-line|Conçu par/.test(d); return { ok, note: ok ? '' : (/Conçu par/.test(d) ? "mention de l'auteur à l'accueil" : 'sceau absent') }; } },
  { v: 'Licence', d: 241, t: 'Mention de l\'auteur : en collaboration avec Gilbert Michaud, formateur', s: 'demande 241',
    test: (r) => ({ ok: /Gilbert Michaud/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Licence', d: 176, t: 'Section Sources et licence dans les Réglages', s: 'demande 156',
    test: (r) => ({ ok: /Sources et licence|Sources de référence/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Licence', d: 202, t: 'Note de l\'auteur (repliée)', s: 'demande 202',
    test: (r) => ({ ok: /note-auteur|Note de l'auteur/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Licence', d: 261, t: 'Sceau « En attente de révision par un formateur » et consignes du formateur prioritaires', s: 'demande 261 (remplace la 170 : pas encore approuvé)',
    test: (r) => { const t = all(r); const ok = /En attente de révision par un formateur/.test(t) && /consignes du formateur ont priorité/.test(t) && !/révisé et approuvé par un formateur/i.test(t); return { ok, note: ok ? '' : 'sceau « approuvé » encore affiché' }; } },
  { v: 'Licence', d: 141, t: 'Jamais « CSS KamLoup » ni « scolaires » au pluriel', s: 'identité SAE',
    test: (r) => { const n = count(all(r), /CSS KamLoup|services scolaires/i); return { ok: n === 0, note: n ? `${n} mention(s)` : '' }; } },

  // Interface
  { v: 'Interface', d: 90, t: 'Apparence Nuit offerte (par défaut au chariot)', s: 'demande 90',
    test: (r) => ({ ok: /theme-nuit/.test(all(r)), note: '' }) },
  { v: 'Interface', d: 91, t: 'Menu escamotable en rail', s: 'demande 91',
    test: (r) => ({ ok: /nav-rail/.test(all(r)), note: '' }) },
  { v: 'Interface', d: 9, t: 'Logo du SAE : retour aux autres formations', s: 'demande 9',
    test: (r) => ({ ok: /logo-sae/.test(read(r, 'index.html')), note: '' }) },

  // Personnages : un seul personnage (piétons, opérateurs, travailleurs des films), copié du chariot
  { v: 'Interface', d: 214, t: 'Personnage commun : src/personnage.js identique à celui du chariot', s: 'chariot : src/personnage.js (casque CSA Z94.1)',
    test: (r) => { const t = read(r, 'src/personnage.js'); if (!t) return { ok: false, note: 'absent' }; return { ok: t === read('chariotelevateur', 'src/personnage.js'), note: t === read('chariotelevateur', 'src/personnage.js') ? '' : 'copie différente' }; } },

  // Accessibilité
  { v: 'Accessibilité', d: 196, t: 'Zoom à deux doigts permis hors conduite', s: 'WCAG 1.4.4',
    test: (r) => ({ ok: !/user-scalable=no/.test((read(r, 'index.html').match(/<meta name="viewport"[^>]*>/) || [''])[0]), note: '' }) },
  { v: 'Accessibilité', d: 196, t: 'Page déclarée en français', s: 'WCAG 3.1.1',
    test: (r) => ({ ok: /<html[^>]*lang="fr/.test(read(r, 'index.html')), note: '' }) },
  { v: 'Accessibilité', d: 196, t: 'Animations calmées sur demande (mouvement réduit)', s: 'WCAG 2.3.3',
    test: (r) => ({ ok: /prefers-reduced-motion/.test(all(r)), note: '' }) },

  // Décisions du propriétaire (16 déc.), vérifiées à l'œil : registre tools/parite/verifs.json (formation → date et version)
  { v: 'Simulateur', d: 266, t: 'Page Simulateur identique au chariot (cartes, tailles, alignement, textes courts)', s: 'chariot : #tab-ex ; registre verifs.json',
    test: (r) => verif(r, 'page-simulateur') },
  { v: 'Interface', d: 268, t: 'Grilles de cartes harmonieuses : rangées pleines ou équilibrées (8 → 4 par rangée, 6 → 3), cartes jamais plus grandes que celles du chariot', s: 'demande 268 ; registre verifs.json',
    test: (r) => verif(r, 'grilles') },
  { v: 'Narration', d: 269, t: 'Démonstrations : avec la voix, l\'étape suivante attend la fin de la phrase ; démonstration courte, sans ralenti', s: 'demande 269 ; registre verifs.json',
    test: (r) => verif(r, 'demo-voix') },
  { v: 'Simulateur', d: 270, t: 'Inspection avant utilisation en images, comme le chariot (étapes, cartes dessinées)', s: 'chariot : #inspection ; registre verifs.json',
    test: (r) => verif(r, 'inspection-images') },
  { v: 'Simulateur', d: 271, t: 'Simulateur sans score affiché (demande du propriétaire)', s: 'demande 271 ; registre verifs.json',
    test: (r) => verif(r, 'sans-score') },

  { v: 'Simulateur', d: 273, t: 'Caméra : le point de vue montre l\'endroit où se rendre (la prochaine destination reste dans l\'image)', s: 'demande 273 ; registre verifs.json',
    test: (r) => verif(r, 'camera-destination') },
  { v: 'Simulateur', d: 273, t: 'Flèches qui indiquent la prochaine destination, comme au chariot', s: 'chariot : flèche au-dessus de la destination ; registre verifs.json',
    test: (r) => verif(r, 'fleches-destination') },
  { v: 'Simulateur', d: 275, t: 'Évaluation formative : aucun seuil de réussite, bilan sans verdict, liste À améliorer', s: 'demande 275 ; registre verifs.json',
    test: (r) => verif(r, 'formative') },
  { v: 'Interface', d: 276, t: 'Points, étoiles et scores seulement en mode Individuel ; en mode Classe, seulement les cartes cochées', s: 'demande 276 ; registre verifs.json',
    test: (r) => verif(r, 'points-individuel') },
  { v: 'Simulateur', d: 277, t: 'Caméra : plan Objectif (objet et destination), puis retour derrière l\'appareil ; zone libre calculée sans les menus', s: 'demande 277 ; registre verifs.json',
    test: (r) => verif(r, 'plan-objectif') },
  { v: 'Interface', d: 278, t: 'Grilles de 6 cartes en 3 + 3, cartes petites', s: 'demande 278 ; registre verifs.json',
    test: (r) => verif(r, 'six-cartes') },
  { v: 'Simulateur', d: 281, t: 'Prochaine destination sans bouger la caméra : message avec cible dessinée, cible qui pulse sur le plan, consigne mise en évidence ; plan Objectif au départ seulement', s: 'demande 281 ; registre verifs.json',
    test: (r) => verif(r, 'dest-cue') },
  { v: 'Narration', d: 282, t: 'La narration se termine toujours : aucune étape automatique, fin de démonstration ni bilan ne coupe une phrase ; seule une action du participant (Suivant, Continuer, Arrêter) l’arrête', s: 'demande 282 ; registre verifs.json',
    test: (r) => verif(r, 'narration-complete') },
  { v: 'Simulateur', d: 282, t: 'Démonstration sur téléphone : légende compacte hors du centre, scène visible ; Continuer reprend sans retour en arrière ; aucune consigne « appuyez sur Continuer »', s: 'demande 282 ; registre verifs.json',
    test: (r) => verif(r, 'demo-legende') },
  { v: 'Prévention', d: 283, t: 'Films de prévention : mise en situation crédible (tâche normale, piéton avec un trajet) ; gros plan sur chaque élément manqué et sur chaque bon geste ; ralentis courts', s: 'demandes 267 et 283 ; registre verifs.json',
    test: (r) => verif(r, 'prevention-plans') },
  { v: 'Prévention', d: 295, t: 'Films de prévention vraisemblables : chaque film représente une situation de travail qui a un sens (décor, tâche normale), avec des comportements ou des conditions dangereuses montrés de façon vraisemblable', s: 'demande 295 ; revue des films, registre verifs.json',
    test: (r) => verif(r, 'films-vraisemblables') },
  { v: 'Images', d: 286, t: 'Images des cartes à jour : refaites depuis la scène 3D après la dernière modification du décor (personnages, machine, chantier)', s: 'demande 286 ; historique git (décor 3D ↔ images des cartes)',
    test: (r) => cartesAJour(r) },
  { v: 'Interface', d: 284, t: 'Plein écran sur téléphone : API plein écran (ordinateur, Android, iPad) ; iPhone : aide en images « Sur l’écran d’accueil », ligne « Plein écran » dans Options ; manifeste et icône d’application (module commun app/plein-ecran.js)', s: 'demande 284 ; fichiers app.webmanifest et app/plein-ecran.js',
    test: (r) => { const m = read(r, 'app.webmanifest'), j = read(r, 'app/plein-ecran.js'); const ok = /"display"\s*:\s*"fullscreen"/.test(m) && /pe-row/.test(j) && /pleinEcran/.test(read(r, 'index.html') + read(r, 'src/main.js')); return { ok, note: ok ? 'oui' : 'non' }; } },

  // Contenu (information : pas de jugement)
  { v: 'Contenu', d: 186, t: 'Points de l\'inspection avant utilisation', s: 'chariot : 9 (CNESST)', info: true,
    test: (r) => { const t = read(r, 'src/data.js'); const m = t.match(/export const (CHECKLIST|INSPECTION|INSPECT_TOUR) = \[([\s\S]*?)\n\];/); return { ok: null, note: m ? String((m[2].match(/^\s{2}[{'"]/gm) || []).length) : '—' }; } },
  { v: 'Contenu', d: 203, t: 'Minutes de narration enregistrée (vitesse 1,1)', s: 'mesure des fichiers', info: true,
    test: (r) => ({ ok: null, note: `${voixMinutes(r)} min` }) },
  { v: 'Contenu', d: 203, t: 'Version en ligne', s: 'package.json', info: true,
    test: (r) => { try { return { ok: null, note: JSON.parse(read(r, 'package.json')).version }; } catch { return { ok: null, note: '?' }; } } },
];

// calcul
const rows = CRITERES.map((c) => ({ ...c, res: FORMATIONS.map((f) => { try { return c.test(f.id); } catch (e) { return { ok: false, note: 'erreur : ' + e.message }; } }) }));
const judged = rows.filter((r) => !r.info);
const score = FORMATIONS.map((_, i) => { const xs = judged.map((r) => r.res[i].ok).filter((o) => o === true || o === false); return Math.round(100 * xs.filter(Boolean).length / xs.length); });

// sortie HTML (grille) et Markdown (registre)
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cell = (o) => o.ok === true ? `<td class="ok">✓${o.note ? `<small>${esc(o.note)}</small>` : ''}</td>`
  : o.ok === false ? `<td class="ko">✗${o.note ? `<small>${esc(o.note)}</small>` : ''}</td>`
  : o.ok === 'na' ? `<td class="na">—<small>${esc(o.note)}</small></td>` : `<td class="info">${esc(o.note)}</td>`;
const date = new Intl.DateTimeFormat('fr-CA', { timeZone: 'America/Toronto', dateStyle: 'long', timeStyle: 'short' }).format(new Date());
let body = '', vol = '';
for (const r of rows) {
  if (r.v !== vol) { vol = r.v; body += `<tr class="vol"><th colspan="${FORMATIONS.length + 2}">${esc(vol)}</th></tr>`; }
  body += `<tr><th>${esc(r.t)}<small>Demande ${r.d} · ${esc(r.s)}</small></th>${r.res.map(cell).join('')}<td class="cnt">${r.info ? '' : r.res.filter((o) => o.ok === true).length + ' / ' + r.res.filter((o) => o.ok === true || o.ok === false).length}</td></tr>`;
}
const manque = FORMATIONS.map((f, i) => ({ f, ko: judged.filter((r) => r.res[i].ok === false) }));
const html = `<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Grille de parité des formations</title>
<style>
:root{color-scheme:dark;--bg:#12161c;--ink:#e8ebf0;--soft:#a2aab8;--line:#2a3340;--card:#1a212b}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 ui-sans-serif,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:1100px;margin:0 auto;padding:28px 18px}
h1{margin:0 0 4px;font-size:1.6rem}p.d{margin:0 0 18px;color:var(--soft)}
.sc{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:0 0 20px}
.sc div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}.sc b{display:block;font-size:1.8rem}
.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:760px}
th,td{border-bottom:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
thead th{position:sticky;top:0;background:#1e516d;color:#fff}
tbody th{font-weight:600;width:38%}tbody th small,td small{display:block;color:var(--soft);font-weight:400;font-size:.8rem}
tr.vol th{background:#1d242e;color:#78b9d9;text-transform:uppercase;letter-spacing:.05em;font-size:.85rem}
td{text-align:center;font-size:1.2rem}td.ok{color:#7fd18b}td.ko{color:#ff8a8f;background:#2c2124}td.na{color:var(--soft)}td.info{font-size:1rem}td.cnt{font-size:.9rem;color:var(--soft)}
h2{margin:26px 0 8px;font-size:1.2rem}ul{margin:0 0 10px 20px;padding:0}
</style></head><body><main>
<h1>Grille de parité des quatre formations</h1>
<p class="d">Calculée le ${esc(date)}, à partir du code en ligne. Chaque ligne est une décision prise au chariot ; ✓ = appliquée, ✗ = manquante.</p>
<div class="sc">${FORMATIONS.map((f, i) => `<div>${esc(f.nom)}<b>${score[i]} %</b></div>`).join('')}</div>
<div class="wrap"><table><thead><tr><th>Critère</th>${FORMATIONS.map((f) => `<th>${esc(f.nom)}</th>`).join('')}<th>Total</th></tr></thead><tbody>${body}</tbody></table></div>
<h2>Ce qui manque</h2>
${manque.map(({ f, ko }) => `<p><b>${esc(f.nom)}</b> : ${ko.length ? '' : 'rien.'}</p>${ko.length ? `<ul>${ko.map((r) => `<li>${esc(r.t)} (demande ${r.d})</li>`).join('')}</ul>` : ''}`).join('')}
</main></body></html>`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
const md = ['# Grille de parité des quatre formations', '', `Calculée le ${date}. Outil : \`node tools/parite/parite.mjs\`.`, '',
  `| Critère | Demande | ${FORMATIONS.map((f) => f.nom).join(' | ')} |`, `|---|---|${FORMATIONS.map(() => '---').join('|')}|`,
  ...rows.map((r) => `| ${r.v} : ${r.t} | ${r.d} | ${r.res.map((o) => o.ok === true ? '✓' : o.ok === false ? '✗ ' + (o.note || '') : o.ok === 'na' ? '—' : o.note).join(' | ')} |`),
  '', `Parité : ${FORMATIONS.map((f, i) => `${f.nom} ${score[i]} %`).join(', ')}.`, ''].join('\n');
fs.writeFileSync(OUT.replace(/\.html$/, '.md'), md);
// données pour le tableau de bord de la Messagerie (demande 216) : % par volet et par formation
const volets = [...new Set(judged.map((r) => r.v))];
const parVolet = Object.fromEntries(FORMATIONS.map((f, i) => [f.id, Object.fromEntries(volets.map((v) => { const xs = judged.filter((r) => r.v === v).map((r) => r.res[i].ok).filter((o) => o === true || o === false); return [v, xs.length ? Math.round(100 * xs.filter(Boolean).length / xs.length) : null]; }))]));
fs.writeFileSync(OUT.replace(/\.html$/, '.json'), JSON.stringify({ date, volets, score: Object.fromEntries(FORMATIONS.map((f, i) => [f.id, score[i]])), parVolet, manque: Object.fromEntries(manque.map((m) => [m.f.id, m.ko.map((r) => r.t)])) }, null, 1));
console.log(md);
