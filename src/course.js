// Fil conducteur de la formation : les 4 étapes de théorie, puis la pratique (conduite), leur objectif, et ce que dit la narration.
// Principes suivis :
//   - Gagné (9 événements d'apprentissage) : capter l'attention, annoncer l'objectif, rappeler les acquis,
//     présenter, guider, faire pratiquer, rétroaction, évaluer, favoriser le transfert ;
//   - Merrill : partir de situations réelles (accidents), activer, démontrer, appliquer, intégrer ;
//   - Mayer : image + voix, segments courts, ton conversationnel (« vous »).
// La voix suit le texte affiché à l'écran : même ordre, mêmes idées, mêmes mots autant que possible ;
// elle peut ajouter une courte consigne d'action (« choisissez… »), jamais une idée absente de l'écran.

import { INTRO, CATALOG_HINT } from './parts.js';

export const COURSE_TITLE = 'Conduite sécuritaire du chariot élévateur';
// Code du cours (ministère), affiché au-dessus du titre à l'accueil et sous le titre du menu ; vide = rien d'affiché
export const COURSE_CODE = '';

// Page d'accueil : présentation lue par la narration (bouton de narration activé sur l'accueil), en deux parties.
// La première est le texte affiché, lu d'un trait (demande 142) : pendant la lecture, chaque section nommée
// s'éclaire dans le menu (HOME_MARKS : mot repère → section), sans arrêter la voix. La seconde présente les deux choix.
export const HOME_VOICE = [
  'Conduite sécuritaire du chariot élévateur. Cette formation présente les lois et les règlements, puis les pièces du chariot. Elle présente ensuite des mises en situation : chaque situation dangereuse, puis la méthode de travail sécuritaire. Des quiz vérifient vos apprentissages. À la fin, vous appliquerez ces notions dans des défis de conduite, au simulateur.',
  'La formation s\'adapte à votre expérience. « Je découvre » présente toute la formation, une section à la fois. « J\'utilise déjà » commence par un test de classement : 26 questions, puis les 16 pièces clés du chariot. Vous revoyez ensuite seulement les notions manquées.',
  // mode classe (demande 238) : remplace la phrase précédente ; les deux choix sont alors désactivés
  'Le mode classe est activé : toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. Pour passer au mode individuel, touchez le bouton En classe, dans le menu.',
];
export const HOME_MARKS = [['lois', 'theory'], ['pièces', 'discover'], ['mises en situation', 'demo'], ['quiz', 'synth'], ['défis de conduite', 'ex']];

// Niveaux d'expérience (choix à l'accueil). Le contenu est le même pour tous : seuls le chemin
// et l'accompagnement changent. « À revoir » : fiches liées aux questions manquées.
// Deux choix à l'accueil. « connais » (ancien choix) suit le chemin « experimente » ; « enseignant » : menu ⚙.
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: 'Commencez par la section 1, une section à la fois.', badge: '1',
    path: 'Les sections s\'ouvrent dans l\'ordre. La narration vous accompagne.',
    start: 'Débuter' },
  { id: 'experimente', t: 'J\'utilise déjà', d: 'Commencez par le test de classement.', badge: '✓',
    path: 'Un test couvre toute la matière : 26 questions, puis les 16 pièces clés du chariot. Vous revoyez ensuite seulement les notions manquées.',
    start: 'Débuter le test' },
  { id: 'connais', hidden: true, t: 'J\'utilise déjà', d: '', path: 'Un test couvre toute la matière : 26 questions, puis les 16 pièces clés du chariot. Vous revoyez ensuite seulement les notions manquées.', start: 'Débuter le test' },
  { id: 'enseignant', hidden: true, t: 'Je suis formateur', d: 'J\'anime la formation en classe.',
    path: 'Toutes les sections sont ouvertes.',
    start: 'Débuter' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const STEPS = [
  { tab: 'theory', n: 1, icon: 'securite', title: 'Sécurité', goal: 'Reconnaître les risques', quiz: 'quiz-rules',
    lead: 'Objectif : reconnaître les situations à risque et appliquer les règles de sécurité.',
    // thèmes nommés dans la présentation → vignette surlignée pendant la narration (titre de la diapositive)
    // (les mots sont ceux écrits sous les vignettes)
    // demande 144 : la voix dit le titre écrit sous chaque vignette, dans l'ordre affiché
    // demande 264 : ordre d'importance (cadre légal, renversement, piétons, puis le reste)
    cards: [['cadre légal', 'Cadre légal (Québec)'], ['stabilité', 'Stabilité'], ['centre de gravité', 'Centre de gravité'], ['circulation et piétons', 'Circulation et piétons'],
      ['quai et remorque', 'Quai et remorque'], ['pentes et rampes', 'Pentes et rampes'], ['levage de personnes', 'Levage de personnes'], ['charges spéciales', 'Charges spéciales'], ['propane et batteries', 'Propane et batteries']],
    voice: 'Section 1, Sécurité. Objectif : reconnaître les situations à risque et appliquer les règles de sécurité. Les vignettes du haut de l\'écran forment quatre groupes. Le premier présente le cadre légal. Avant de commencer, il y a Stabilité et Centre de gravité. Pendant le travail, il y a Circulation et piétons, Quai et remorque, Pentes et rampes, Levage de personnes, et Charges spéciales. À la fin du travail, il y a Propane et batteries. Un court quiz termine chaque groupe.' },
  { tab: 'discover', n: 2, icon: 'chariot', title: 'Le chariot', goal: 'Connaître ses pièces',
    lead: 'Objectif : identifier les pièces du chariot et leur rôle dans la sécurité.',
    // liste des pièces (téléphone, tablette, petite fenêtre) : l'objectif et les 3 étapes écrites au-dessus de la liste
    voice: 'Section 2, Le chariot. Objectif : identifier les pièces du chariot et leur rôle dans la sécurité. Commencez par les pièces clés, marquées d\'une étoile. Choisissez une pièce : elle s\'allume sur le chariot. Lisez ensuite sa fonction et sa bonne pratique.',
    // catalogue (grand écran) : la présentation affichée tant qu'aucune pièce n'est choisie
    voiceWide: ['Section 2, Le chariot. Objectif : identifier les pièces du chariot et leur rôle dans la sécurité. Le chariot élévateur à contrepoids.', ...INTRO, CATALOG_HINT].join(' ') },
  { tab: 'demo', n: 3, icon: 'demos', title: 'Prévention', goal: 'Retenir la méthode sécuritaire', quiz: 'quiz-demos',
    lead: 'Objectif : reconnaître une situation dangereuse, puis retenir la méthode de travail sécuritaire.',
    voice: 'Section 3, Prévention. Objectif : reconnaître une situation dangereuse, puis retenir la méthode de travail sécuritaire. Chaque situation se déroule en 3 temps : la situation dangereuse, les moments clés, puis la méthode sécuritaire. Choisissez une situation parmi les cartes du haut.' },
  { tab: 'synth', n: 4, icon: 'synthese', title: 'Révision', goal: 'Réviser et se préparer',
    lead: 'Objectif : vérifier vos connaissances et vous préparer à la pratique supervisée.',
    // suivi des deux activités (VOICE_LINES.synthActs), des règles d'or (VOICE_LINES.synthGold, puis GOLDEN_RULES.v)
    // et de « Suis-je prêt ? » (VOICE_LINES.synthReady), dans l'ordre de la page (pageMore)
    voice: 'Section 4, Révision. Objectif : vérifier vos connaissances et vous préparer à la pratique supervisée.' },
  { tab: 'ex', practice: true, icon: 'conduite', title: 'Simulateur', goal: 'Appliquer les règles',
    lead: 'Objectif : appliquer les règles de sécurité dans des situations de travail.',
    voice: 'Simulateur de conduite sécuritaire. Objectif : appliquer les règles de sécurité dans des situations de travail. La conduite d\'un vrai chariot s\'apprend en pratique supervisée. Regardez d\'abord la démonstration d\'une mission : le pilote automatique conduit, et la voix explique chaque geste. Faites ensuite la Découverte du simulateur : elle vous mène aux défis. Faites les défis dans l\'ordre, du plus simple au plus difficile. Vous pouvez aussi passer à la conduite libre. La conduite libre garde une trace de votre conduite et présente un bilan à la fin.' },
];

// Durée estimée de chaque section pour le participant, en minutes (demande 290, édition 1.0 bêta, les quatre formations).
// Affichée à l'accueil (« ≈ 25 min » par section, « Environ 3 h 35 » au total). Calcul du 18 déc. 2026 (version 1.99.84) :
// mots narrés de la section (docs/textes-formation.md) ÷ 130 mots par minute, plus la durée des films, plus 30 s par
// question de quiz ; Simulateur : somme des durées des défis affichés (milieu de chaque fourchette). Arrondi à 5 min.
// - Sécurité : 2 325 mots (9 fiches) = 17,9 min ; quiz de 10 questions = 5 min ; 4 courts quiz par groupe (20 déc. 2026),
//   15 questions = 7,5 min ; total 30,4 → 30.
// - Le chariot : 2 063 mots (pièces, sans la liste d'inspection, qui ouvre chaque défi) = 15,9 min ;
//   2 quiz de 10 questions (nommer la pièce, trouver la pièce) = 10 min ; total 25,9 → 25.
// - Prévention (revu le 19 déc. 2026, 5 situations tirées de cas réels) : ≈ 1 590 mots = 12,3 min ; films (somme des
//   segments) = 2,1 min, plus la reprise aux moments clés ≈ 1,3 min ; quiz de 5 questions = 2,5 min ; total 18,2 → 20.
// - Révision : règles d'or 117 mots = 0,9 min ; quiz de 10 questions = 5 min ; 4 procédures à remettre en ordre
//   (5–10, 5–10, 5–10 et 5 min : 27,5 min) ; total 33,4 → 35.
// - Simulateur : 12 défis (4, 5, 6,5, 5, 10, 10, 12, 10, 10, 12,5, 12,5 et 10 min ; la conduite libre n'est pas comptée)
//   = 107,5 min → 110.
// Revoir ces valeurs quand une section change beaucoup.
// Participants qui lisent en langue seconde (demande du propriétaire, 20 déc. 2026, les quatre formations) : les valeurs
// ci-dessus valent pour une lecture dans sa langue ; lecture, écoute et quiz sont comptés une fois et demie plus lents.
// Le simulateur garde sa durée. Arrondi à 5 min.
const DUREES_BASE = { theory: 30, discover: 25, demo: 20, synth: 35, ex: 110 }, LENT = 1.5;
export const DUREES = Object.fromEntries(Object.entries(DUREES_BASE).map(([k, v]) => [k, k === 'ex' ? v : Math.round((v * LENT) / 5) * 5]));
// Libellé commun aux quatre formations : « ≈ 20 min », « ≈ 1 h 50 » ; total : « Environ 3 h 35 »
// (espaces insécables : le nombre ne se sépare jamais de son unité)
export const dureeTxt = (m) => (m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''}`);

// nombre d'étapes de théorie (la conduite, à part, est la pratique)
export const THEORY_STEPS = STEPS.filter((s) => !s.practice).length;

// Proposé quand toutes les vignettes, pièces ou démonstrations d'une étape ont été vues
export const QUIZ_INVITE = 'Voulez-vous répondre à un court quiz pour vérifier vos connaissances ?';


export const stepOf = (tab) => STEPS.find((s) => s.tab === tab) || null;
export const nextStep = (tab) => { const i = STEPS.findIndex((s) => s.tab === tab); return i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1] : null; };

// Narration d'une diapositive de la section Sécurité : le titre, l'introduction, puis les alinéas, dans l'ordre de l'écran.
export function slideVoice(sl) {
  if (sl.kind === 'rules') return 'Pendant la conduite, le simulateur vérifie ces règles. Un écart important est noté au bilan, dans la liste À améliorer. Le défi s\'arrête après un écart majeur, par exemple un renversement ou un piéton heurté.';
  if (sl.kind === 'calc') return 'Le calculateur montre l\'effet de la hauteur de la charge et de la vitesse sur la stabilité. Changez une seule valeur à la fois, puis comparez les deux résultats.';
  const s = sl.s;
  // le titre, l'introduction, puis les règles à retenir (le texte sous l'image, qui explique ce qu'elle montre, reste affiché)
  return `${s.t}. ${s.d ? s.d + ' ' : ''}${(s.p || []).join(' ')}`;
}

// Même texte que slideVoice, en parties : titre et introduction, puis chaque alinéa (une partie = un point
// de la fiche, mis en évidence pendant la lecture et dans la zone de navigation du bas, demande 117). Les autres diapositives restent d'un seul bloc.
export function slideVoiceParts(sl) {
  if (sl.kind !== 'theory') return [slideVoice(sl)];
  const s = sl.s;
  return [`${s.t}. ${s.d || ''}`.trim(), ...(s.p || []), ...(s.r ? [s.r] : [])];
}

// Étape 5 : les règles d'or (chacune illustrée par une image déjà vue pendant la formation),
// l'auto-évaluation « Suis-je prêt ? » et la suite de la formation, sur un vrai chariot.
// Ordre de la journée de travail (demande 265, les quatre formations) : inspection, installation, prise de la charge,
// circulation, quai, stationnement en fin de quart.
const GOLDEN_LIST = [
  { r: 'Inspectez le chariot avant chaque quart de travail', art: { insp: 'fourches' } },
  { r: 'Bouclez votre ceinture avant de démarrer', art: { insp: 'ceinture' } },
  { r: 'Circulez seul : aucun passager sur le chariot ni sur les fourches', art: { th: 'Levage de personnes' } },
  { r: 'Respectez la plaque de capacité', art: { insp: 'plaque' } },
  { r: 'Circulez avec une charge basse et ralentissez avant les virages', art: { th: 'Stabilité' } },
  { r: 'Klaxonnez aux intersections et cédez le passage aux piétons', art: { img: 'demo-1' } },
  { r: 'Regardez dans le sens du déplacement', art: { img: 'demo-2' } },
  { r: 'Dans une pente, gardez la charge du côté du haut', art: { th: 'Pentes et rampes' } },
  { r: 'Vérifiez que la remorque est retenue avant d\'y entrer', art: { th: 'Quai et remorque' } },
  { r: 'Stationnez : fourches au sol, frein serré, clé retirée', art: { th: 'Circulation et piétons' } },
];
// la voix dit la règle telle qu'elle est écrite sur la carte, précédée de son numéro
export const GOLDEN_RULES = GOLDEN_LIST.map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'Je reconnais les situations à risque et les règles de prévention.', tab: 'theory' },
  { s: 'Je nomme les pièces clés et leur fonction.', tab: 'discover' },
  { s: 'Je reconnais une situation dangereuse et la méthode de travail sécuritaire.', tab: 'demo' },
  { s: 'J\'ai fait le quiz de révision et revu les questions manquées.', tab: 'synth' },
  { s: 'J\'ai terminé les défis de conduite.', tab: 'ex' },
];

export const NEXT_PATH = [
  { t: 'Conduite au simulateur', d: 'La conduite libre et les défis du simulateur, avec leur bilan.' },
  { t: 'Pratique supervisée', d: 'Sur un vrai chariot, avec la supervision du formateur.' },
  { t: 'Formation au milieu de travail', d: 'Les règles, les trajets, les charges et les chariots de votre employeur.' },
  { t: 'Évaluation', d: 'Le formateur évalue vos connaissances et votre conduite.' },
  { t: 'Autorisation', d: 'L\'employeur vous autorise à conduire ses chariots.' },
  { t: 'Réévaluation', d: 'Au moins tous les 3 ans. Elle a lieu aussi après un incident ou une conduite non sécuritaire. Un changement de chariot ou de milieu de travail la demande aussi.' },
];

// Autres phrases dites par la voix (toutes ici pour être préenregistrées)
export const VOICE_LINES = {
  theoryNext: 'Appuyez sur Suivant pour continuer.',
  essai: 'Bienvenue dans cette formation sur la conduite sécuritaire du chariot élévateur.',
  // fenêtre « Évaluation » : aucun point (demande 271)
  rules: 'Évaluation. Un écart majeur arrête le défi. Les écarts importants sont notés au bilan, dans la liste À améliorer. Les autres règles donnent seulement un conseil.',
  // Révision : les deux activités du haut, puis le volet « Suis-je prêt ? » et celui des règles d'or
  synthActs: 'La révision comporte deux activités. La première est un quiz de 10 questions sur toutes les sections. Réfléchissez d\'abord chacun de votre côté, puis discutez en groupe. Regardez ensuite la réponse et son explication. La seconde consiste à remettre des étapes en ordre. Choisissez un poste, placez les étapes dans le bon ordre et écartez les gestes à risque.',
  synthReady: 'Suis-je prêt ? Cochez chaque énoncé qui vous décrit.',
  synthGold: 'Les 10 règles d\'or.',
};
// après « Bonne pratique : », minuscule (OQLF : explication après le deux-points) ; lowerFirst est défini plus bas
export const partVoice = (p) => `${p.name}. ${p.desc} Bonne pratique : ${lowerFirst(p.safety)}`;
export const touchVoice = (p) => `Touchez la pièce : ${p.name}.`;
// après le deux-points : minuscule (« À retenir : la stabilité… »), sauf sigle ou nom propre (CSA, RSST…)
const lowerFirst = (t) => (/^[A-ZÀ-Ý][a-zà-ÿ'’ ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
// À retenir : une phrase, dite sur l'image de la bonne pratique (fin de la démonstration)
export const lessonVoice = (d) => `À retenir : ${lowerFirst(d.retenir || d.lesson[1] || d.lesson[0])}`;

// Phrases fixes des démonstrations
export const DEMO_VOICE = {
  observe: 'Observez la situation.',
  toReplay: 'La scène reprend aux moments clés.',
  toGood: 'La scène reprend, cette fois avec la méthode de travail sécuritaire.',
};

// Présentation de la situation, dite pendant que le film démarre : numéro et titre (comme la carte), puis
// la légende affichée pendant l'ouverture (segment « intro » de la mise en situation).
export function demoOpenVoice(d, i) {
  const bad = (d.phases || []).find((ph) => ph.kind === 'bad');
  const intro = bad && bad.segments.find((sg) => sg.intro && sg.cap);
  return `Situation ${i + 1} : ${d.title}. ${intro ? intro.cap : ''}`.trim();
}
