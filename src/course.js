// Fil conducteur de la formation : les 5 étapes, leur objectif, et ce que dit la narration.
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
    voice: 'Étape 1 : la sécurité. Objectif : reconnaître les principaux dangers du chariot élévateur, et les règles qui les préviennent. Chaque vignette présente un danger, avec une image. Regardez bien l\'image : elle montre ce qui se passe.' },
  { tab: 'discover', n: 2, icon: 'chariot', title: 'Le chariot', goal: 'Connaître ses pièces',
    lead: 'Objectif : nommer les pièces essentielles du chariot et savoir à quoi elles servent.',
    voice: 'Étape 2 : le chariot. Objectif : nommer les pièces du chariot, et savoir à quoi elles servent. Choisissez une pièce dans la liste : elle s\'allume sur le chariot. Les pièces marquées d\'une étoile sont essentielles : pour chacune, retenez son rôle, et la règle de sécurité qui va avec.' },
  { tab: 'demo', n: 3, icon: 'demos', title: 'Démonstrations', goal: 'Comprendre les accidents', quiz: 'quiz-demos',
    lead: 'Objectif : comprendre comment un accident arrive, et quel geste l\'aurait évité.',
    voice: 'Étape 3 : les démonstrations. Vous allez voir des accidents réels, rejoués. D\'abord la mauvaise pratique, puis la même scène au ralenti, puis la bonne pratique. À chaque film, demandez-vous : quel geste aurait évité l\'accident ?' },
  { tab: 'quiz', n: 4, icon: 'quiz', title: 'Quiz', goal: 'Réviser l\'ensemble',
    lead: 'Objectif : réviser l\'ensemble avant de prendre les commandes. Seuil de réussite : 80 %.',
    voice: 'Étape 4 : le quiz. Avant de prendre les commandes, révisons l\'ensemble. Pour chaque question, réfléchissez d\'abord seul, discutez ensuite en groupe, puis regardez la réponse et son explication. L\'objectif est atteint à quatre-vingts pour cent.' },
  { tab: 'ex', n: 5, icon: 'conduite', title: 'Conduite', goal: 'Appliquer les règles',
    lead: 'Objectif : appliquer les règles aux commandes, de l\'inspection jusqu\'au stationnement.',
    voice: 'Étape 5 : la conduite. C\'est le moment de mettre les règles en pratique. Chaque parcours commence par l\'inspection avant utilisation. Pendant la conduite, le simulateur surveille les règles de sécurité, et un bilan vous attend à la fin. Commencez par le premier parcours, puis progressez.' },
];

export const WELCOME_VOICE = 'Bienvenue dans la formation sur la conduite sécuritaire du chariot élévateur. Le chariot est un outil précieux, mais il ne pardonne pas l\'imprudence. Ensemble, en cinq étapes, nous allons apprendre à le conduire de façon sécuritaire, pour vous et pour les personnes autour de vous. D\'abord la sécurité, puis le chariot et ses pièces, des accidents rejoués, un quiz, et enfin la conduite dans le simulateur. Commençons par la première étape.';

export const stepOf = (tab) => STEPS.find((s) => s.tab === tab) || null;
export const nextStep = (tab) => { const i = STEPS.findIndex((s) => s.tab === tab); return i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1] : null; };

// Narration d'une diapositive de la section Sécurité : le danger, puis ce que montre l'image
// (la voix complète l'écran ; elle ne relit pas la liste de règles).
export function slideVoice(sl) {
  if (sl.kind === 'rules') return 'Pendant les parcours, le simulateur surveille ces règles. Une faute retire des points ; une faute grave, comme un renversement ou un piéton heurté, fait échouer le parcours.';
  if (sl.kind === 'calc') return 'Pour aller plus loin : le calculateur montre comment la hauteur de la charge et la vitesse changent la stabilité. Changez une seule valeur à la fois, et regardez les deux résultats.';
  const s = sl.s;
  return `${s.t}. ${s.d ? 'Danger : ' + s.d + ' ' : ''}${s.img || ''}`;
}
