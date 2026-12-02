// Fil conducteur de la formation : les 5 étapes de théorie, puis la pratique (conduite), leur objectif, et ce que dit la narration.
// Principes suivis :
//   - Gagné (9 événements d'apprentissage) : capter l'attention, annoncer l'objectif, rappeler les acquis,
//     présenter, guider, faire pratiquer, rétroaction, évaluer, favoriser le transfert ;
//   - Merrill : partir de situations réelles (accidents), activer, démontrer, appliquer, intégrer ;
//   - Mayer : image + voix plutôt que texte à lire, segments courts, ton conversationnel (« vous »),
//     la voix explique l'image au lieu de relire le texte affiché.

export const COURSE_TITLE = 'Conduite sécuritaire du chariot élévateur';

export const STEPS = [
  { tab: 'theory', n: 1, icon: 'securite', title: 'Sécurité', goal: 'Reconnaître les dangers', quiz: 'quiz-rules',
    lead: 'Objectif : reconnaître les principaux dangers et les règles qui les préviennent.',
    voice: 'Étape 1 : la sécurité. Objectif : reconnaître les principaux dangers du chariot élévateur, et les règles qui les préviennent. Cliquez sur les vignettes en haut de l\'écran pour consulter les informations de sécurité de chaque thème. Une vignette consultée se cochera.' },
  { tab: 'discover', n: 2, icon: 'chariot', title: 'Le chariot', goal: 'Connaître ses pièces',
    lead: 'Objectif : nommer les pièces essentielles du chariot et savoir à quoi elles servent.',
    voice: 'Étape 2 : le chariot. Objectif : nommer les pièces du chariot, et savoir à quoi elles servent. Choisissez une pièce dans la liste : elle s\'allume sur le chariot. Les pièces marquées d\'une étoile sont essentielles : pour chacune, retenez son rôle, et la règle de sécurité qui va avec.' },
  { tab: 'demo', n: 3, icon: 'demos', title: 'Démonstrations', goal: 'Comprendre les accidents', quiz: 'quiz-demos',
    lead: 'Objectif : comprendre comment un accident arrive, et quel geste l\'aurait évité.',
    voice: 'Étape 3 : les démonstrations. Vous allez voir des accidents réels, rejoués. D\'abord la mauvaise pratique, puis la même scène au ralenti, puis la bonne pratique. À chaque film, demandez-vous : quel geste aurait évité l\'accident ?' },
  { tab: 'quiz', n: 4, icon: 'quiz', title: 'Quiz', goal: 'Réviser l\'ensemble',
    lead: 'Objectif : réviser l\'ensemble avant de prendre les commandes. Seuil de réussite : 80 %.',
    voice: 'Étape 4 : le quiz. Avant de prendre les commandes, révisons l\'ensemble. Pour chaque question, réfléchissez d\'abord seul, discutez ensuite en groupe, puis regardez la réponse et son explication. L\'objectif est atteint à quatre-vingts pour cent.' },
  { tab: 'synth', n: 5, icon: 'synthese', title: 'Synthèse', goal: 'Se préparer au vrai chariot',
    lead: 'Objectif : retenir l\'essentiel et savoir ce qui vient ensuite, sur un vrai chariot.',
    voice: 'Étape 5 : la synthèse. Voici les dix règles d\'or à retenir : vous les avez toutes vues pendant la formation. Ensuite, vérifiez si vous êtes prêt, et voyez la suite : la pratique, d\'abord dans le simulateur, puis sur un vrai chariot avec votre instructeur.' },
  { tab: 'ex', practice: true, icon: 'conduite', title: 'Conduite', goal: 'Appliquer les règles',
    lead: 'Objectif : appliquer les règles aux commandes, de l\'inspection jusqu\'au stationnement.',
    voice: 'Place à la pratique : la conduite. Après la théorie, c\'est le moment de mettre les règles en pratique. Chaque parcours commence par l\'inspection avant utilisation. Pendant la conduite, le simulateur surveille les règles de sécurité, et un bilan vous attend à la fin. Commencez par le premier parcours, puis progressez.' },
];

// nombre d'étapes de théorie (la conduite, à part, est la pratique)
export const THEORY_STEPS = STEPS.filter((s) => !s.practice).length;

// Proposé quand toutes les vignettes, pièces ou démonstrations d'une étape ont été vues
export const QUIZ_INVITE = 'Vous êtes prêts pour un quiz pour réviser ce que vous venez d\'apprendre ?';

export const WELCOME_VOICE = 'Bienvenue dans la formation sur la conduite sécuritaire du chariot élévateur. Le chariot est un outil précieux, mais il ne pardonne pas l\'imprudence. Ensemble, en cinq étapes, nous allons apprendre à le conduire de façon sécuritaire, pour vous et pour les personnes autour de vous. D\'abord la sécurité, puis le chariot et ses pièces, des accidents rejoués, un quiz et une synthèse. Ensuite, vous passerez à la pratique : la conduite dans le simulateur. Commençons par la première étape.';

export const stepOf = (tab) => STEPS.find((s) => s.tab === tab) || null;
export const nextStep = (tab) => { const i = STEPS.findIndex((s) => s.tab === tab); return i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1] : null; };

// Narration d'une diapositive de la section Sécurité : le danger, puis ce que montre l'image
// (la voix complète l'écran ; elle ne relit pas la liste de règles).
export function slideVoice(sl) {
  if (sl.kind === 'rules') return 'Pendant les parcours, le simulateur surveille ces règles. Une faute retire des points ; une faute grave, comme un renversement ou un piéton heurté, fait échouer le parcours.';
  if (sl.kind === 'calc') return 'Pour aller plus loin : le calculateur montre comment la hauteur de la charge et la vitesse changent la stabilité. Changez une seule valeur à la fois, et regardez les deux résultats.';
  const s = sl.s;
  return `${s.t}. ${s.d ? s.d + ' ' : ''}${s.img || ''}`;
}

// Étape 5 : les règles d'or (chacune illustrée par une image déjà vue pendant la formation),
// l'auto-évaluation « Suis-je prêt ? » et la suite de la formation, sur un vrai chariot.
export const GOLDEN_RULES = [
  { r: 'Inspecter avant chaque quart', art: { insp: 'fourches' }, v: 'Règle 1 : inspecter le chariot avant chaque quart de travail. Un chariot défectueux est retiré du service.' },
  { r: 'Ceinture toujours bouclée', art: { insp: 'ceinture' }, v: 'Règle 2 : la ceinture, toujours bouclée. Si le chariot se renverse, on reste dans la cabine.' },
  { r: 'Charge basse, mât vers l\'arrière', art: { th: 'Circulation et sécurité des personnes' }, v: 'Règle 3 : en déplacement, la charge basse, à dix ou quinze centimètres, et le mât incliné vers l\'arrière.' },
  { r: 'Ralentir avant les virages', art: { th: 'Stabilité' }, v: 'Règle 4 : ralentir avant les virages. Deux fois plus vite, c\'est quatre fois plus de force vers l\'extérieur.' },
  { r: 'Klaxonner aux intersections', art: { insp: 'klaxon' }, v: 'Règle 5 : ralentir et klaxonner à chaque intersection et à chaque angle mort.' },
  { r: 'Le piéton a la priorité', art: { img: 'demo-1' }, v: 'Règle 6 : le piéton a toujours la priorité. On s\'arrête et on établit un contact visuel.' },
  { r: 'Regarder où l\'on va', art: { img: 'demo-4' }, v: 'Règle 7 : regarder dans le sens du déplacement, aussi en marche arrière : tourner la tête et le torse.' },
  { r: 'Respecter la plaque de capacité', art: { insp: 'plaque' }, v: 'Règle 8 : respecter la plaque de capacité. Plus on lève haut, moins on peut lever lourd.' },
  { r: 'Charge en amont dans les pentes', art: { th: 'Pentes et rampes' }, v: 'Règle 9 : dans une pente, la charge toujours en amont, et jamais de virage.' },
  { r: 'Remorque retenue avant d\'entrer', art: { th: 'Quai de chargement et remorque' }, v: 'Règle 10 : au quai, la remorque retenue et le voyant vert avant d\'entrer.' },
];

export const READY = [
  { s: 'Je reconnais les principaux dangers du chariot.', tab: 'theory' },
  { s: 'Je nomme les pièces essentielles et leur rôle.', tab: 'discover' },
  { s: 'J\'explique comment un accident arrive, et quel geste l\'évite.', tab: 'demo' },
  { s: 'J\'ai atteint 80 % au quiz de révision.', tab: 'quiz' },
  { s: 'J\'ai réussi les parcours de conduite.', tab: 'ex' },
];

export const NEXT_PATH = [
  { t: 'Conduite au simulateur', d: 'Les parcours notés de la section Pratique.' },
  { t: 'Pratique supervisée', d: 'Sur un vrai chariot, avec l\'instructeur.' },
  { t: 'Évaluation', d: 'Théorie et pratique, par l\'instructeur.' },
  { t: 'Autorisation', d: 'L\'employeur autorise à conduire ses chariots.' },
  { t: 'Recyclage', d: 'Environ aux 3 ans, ou après un incident.' },
];

// Phrases de la visite guidée et autres phrases dites par la voix (toutes ici pour être préenregistrées)
export const TOUR = {
  open: 'Avant de commencer, regardez ceci.',
  welcome: 'Ce que vous venez de voir arrive vraiment, en moins d\'une seconde. Cette formation est là pour que ça ne vous arrive jamais. ' + WELCOME_VOICE,
  afterTheory: 'Voilà pour la sécurité. Passons à l\'étape 2 : le chariot.',
  afterParts: 'Les autres pièces se présentent de la même façon, dans la liste. Passons à l\'étape 3 : les démonstrations.',
  film: 'Regardons un film en entier : le piéton dans un angle mort. Observez la vitesse à la sortie de l\'allée, et le klaxon.',
  afterFilm: 'Les autres films se lancent de la même façon. Après chacun, demandez au groupe : quel geste aurait évité l\'accident ? Passons à l\'étape 4 : le quiz.',
  quiz: 'Il y a un quiz par étape : la sécurité, les pièces du chariot, et les démonstrations. Faites-les après chaque étape, ou tous à la fin.',
  toDrive: 'Passons à la dernière étape : la conduite.',
  drive: 'Commencez par le premier parcours : prise en main et circulation. Puis progressez, du niveau débutant au niveau avancé. Plus bas, les procédures guidées se font devant le poste correspondant : propane, batterie, levage de personnes.',
  toSynth: 'Passons à la dernière étape : la synthèse.',
  end: 'C\'est la fin de la visite guidée. Bonne formation, et prudence !',
  rules: 'Avant de conduire, voici ce qui est évalué. Les fautes graves font échouer le parcours ; les autres retirent des points.',
  predict: 'Selon vous, que va-t-il se passer ?',
};
export const TOUR_PARTS = ['fourches', 'mat', 'contrepoids', 'protege', 'ceinture', 'plaque'];
export const partVoice = (p) => `${p.name}. ${p.desc} Sécurité : ${p.safety}`;
export const touchVoice = (p) => `Touchez la pièce : ${p.name}.`;
export const lessonVoice = (d) => `À retenir : ${d.lesson[1] || d.lesson[0]}`;

// Phrases fixes des démonstrations
export const DEMO_VOICE = {
  // le bandeau du haut dit déjà « Mauvaise pratique », « Ralenti », « Bonne pratique » : la voix ne le répète pas
  toReplay: 'Revoyons-la au ralenti : observez le moment où tout bascule.',
  toGood: 'Voici ce qui devrait plutôt être fait.',
};

// Ouverture d'une démonstration : « Première démonstration : … Voici une mauvaise pratique. » + la situation
const ORDINAUX = ['Première', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième', 'Sixième', 'Septième', 'Huitième'];
export function demoOpenVoice(d, i) {
  const first = d.phases[0] && d.phases[0].segments[0];
  const sit = first && first.intro && first.cap ? ' ' + first.cap : '';
  return `${ORDINAUX[i] || `Démonstration ${i + 1}`} démonstration : ${d.title}. Voici une mauvaise pratique.${sit}`;
}
