// Fil conducteur de la formation : les 4 étapes de théorie, puis la pratique (conduite), leur objectif, et ce que dit la narration.
// Principes suivis :
//   - Gagné (9 événements d'apprentissage) : capter l'attention, annoncer l'objectif, rappeler les acquis,
//     présenter, guider, faire pratiquer, rétroaction, évaluer, favoriser le transfert ;
//   - Merrill : partir de situations réelles (accidents), activer, démontrer, appliquer, intégrer ;
//   - Mayer : image + voix plutôt que texte à lire, segments courts, ton conversationnel (« vous »),
//     la voix explique l'image au lieu de relire le texte affiché.

export const COURSE_TITLE = 'Conduite sécuritaire du chariot élévateur';
// Code du cours (ministère), affiché au-dessus du titre à l'accueil et sous le titre du menu ; vide = rien d'affiché
export const COURSE_CODE = '';

// Page d'accueil : présentation lue par la narration (bouton de narration activé sur l'accueil)
export const HOME_VOICE = 'Conduite sécuritaire du chariot élévateur. '
  + 'La conduite d\'un chariot élévateur engage la sécurité du cariste et celle des personnes qui travaillent à proximité. '
  + 'Le cours comporte quatre étapes de théorie. La première traite des situations à risque, des règles qui les préviennent et des principes de stabilité. '
  + 'La deuxième décrit le chariot et la fonction de ses principales pièces. '
  + 'La troisième analyse des situations de travail réelles, reconstituées, afin de distinguer la pratique à risque de la bonne pratique. '
  + 'Chacune de ces étapes se conclut par un court questionnaire de vérification. '
  + 'La quatrième étape rassemble l\'essentiel avant la conduite au simulateur. '
  + 'Pour débuter, sélectionnez « Commencer l\'étape 1 ».';

export const STEPS = [
  { tab: 'theory', n: 1, icon: 'securite', title: 'Sécurité', goal: 'Reconnaître les risques', quiz: 'quiz-rules',
    lead: 'Objectif : reconnaître les situations à risque et appliquer les règles qui les préviennent.',
    voice: 'Étape 1 : la sécurité. Cette étape vise à reconnaître les situations à risque et à appliquer les règles qui les préviennent. Chaque vignette, en haut de l\'écran, ouvre un thème : stabilité, circulation, charges, quai, entretien. Une coche indique les thèmes déjà consultés.' },
  { tab: 'discover', n: 2, icon: 'chariot', title: 'Le chariot', goal: 'Connaître ses pièces',
    lead: 'Objectif : nommer les pièces essentielles du chariot et savoir à quoi elles servent.',
    voice: 'Étape 2 : le chariot. Cette étape présente les pièces du chariot et leur fonction. La pièce sélectionnée dans la liste s\'éclaire sur le modèle en trois dimensions. Les pièces marquées d\'une étoile sont essentielles : pour chacune, retenez sa fonction et la règle de sécurité qui s\'y rattache.' },
  { tab: 'demo', n: 3, icon: 'demos', title: 'Prévention', goal: 'Retenir les bons gestes', quiz: 'quiz-demos',
    lead: 'Objectif : reconnaître une situation à risque dans des scènes réelles et retenir le geste qui assure la sécurité.',
    voice: 'Étape 3 : la prévention. Cette étape analyse des situations de travail réelles, reconstituées en trois temps : la pratique à risque à vitesse normale, la même séquence au ralenti, puis la bonne pratique. Pour chaque scène, relevez le geste qui maintient la sécurité.' },
  { tab: 'synth', n: 4, icon: 'synthese', title: 'Révision', goal: 'Réviser et se préparer',
    lead: 'Objectif : réviser l\'ensemble (seuil de réussite : 80 %) et retenir les règles d\'or avant de prendre les commandes.',
    voice: 'Étape 4 : la révision. Le questionnaire de révision reprend des questions de toutes les étapes ; le seuil de réussite est de quatre-vingts pour cent. En groupe, chaque question peut d\'abord faire l\'objet d\'une discussion avant l\'affichage de la réponse. Les dix règles d\'or résument ensuite l\'essentiel, et la liste « Suis-je prêt ? » permet de vérifier sa préparation avant le simulateur, puis la conduite d\'un vrai chariot avec l\'instructeur.' },
  { tab: 'ex', practice: true, icon: 'conduite', title: 'Conduite', goal: 'Appliquer les règles',
    lead: 'Objectif : conduire en respectant les règles, de l\'inspection au stationnement.',
    voice: 'Pratique : la conduite. Les activités de conduite mettent en application les règles étudiées en théorie. Chacune débute par l\'inspection avant utilisation. Le simulateur relève le respect des règles de sécurité tout au long de la conduite et présente un bilan à la fin. La conduite libre permet de se familiariser avec les commandes ; les défis s\'abordent ensuite par ordre de difficulté.' },
];

// nombre d'étapes de théorie (la conduite, à part, est la pratique)
export const THEORY_STEPS = STEPS.filter((s) => !s.practice).length;

// Proposé quand toutes les vignettes, pièces ou démonstrations d'une étape ont été vues
export const QUIZ_INVITE = 'Souhaitez-vous faire un court quiz pour vérifier ce que vous venez d\'apprendre ?';


export const stepOf = (tab) => STEPS.find((s) => s.tab === tab) || null;
export const nextStep = (tab) => { const i = STEPS.findIndex((s) => s.tab === tab); return i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1] : null; };

// Narration d'une diapositive de la section Sécurité : le danger, puis ce que montre l'image
// (la voix complète l'écran ; elle ne relit pas la liste de règles).
export function slideVoice(sl) {
  if (sl.kind === 'rules') return 'Pendant les parcours, le simulateur observe le respect de ces règles. Chaque écart retire des points ; un écart grave, comme un renversement ou un piéton heurté, oblige à reprendre le parcours.';
  if (sl.kind === 'calc') return 'Pour aller plus loin, le calculateur montre comment la hauteur de la charge et la vitesse modifient la stabilité. Changez une seule valeur à la fois et observez les deux résultats.';
  const s = sl.s;
  // le titre, le danger, puis les règles à retenir (le texte sous l'image, qui explique ce qu'elle montre, reste affiché)
  return `${s.t}. ${s.d ? s.d + ' ' : ''}${(s.p || []).join(' ')}`;
}

// Étape 5 : les règles d'or (chacune illustrée par une image déjà vue pendant la formation),
// l'auto-évaluation « Suis-je prêt ? » et la suite de la formation, sur un vrai chariot.
export const GOLDEN_RULES = [
  { r: 'Inspectez le chariot avant chaque quart de travail', art: { insp: 'fourches' }, v: 'Règle 1 : inspectez le chariot avant chaque quart de travail. Signalez toute défectuosité : le chariot reste hors service jusqu\'à sa réparation.' },
  { r: 'Bouclez votre ceinture avant de démarrer', art: { insp: 'ceinture' }, v: 'Règle 2 : bouclez votre ceinture avant de démarrer. Elle vous retient dans le poste de conduite, à l\'abri sous le protège-conducteur.' },
  { r: 'Circulez avec la charge basse, le mât incliné vers l\'arrière', art: { th: 'Circulation et piétons' }, v: 'Règle 3 : en déplacement, gardez la charge basse, à dix ou quinze centimètres du sol, et le mât incliné vers l\'arrière.' },
  { r: 'Ralentissez avant d\'aborder un virage', art: { th: 'Stabilité' }, v: 'Règle 4 : ralentissez avant d\'aborder un virage. À vitesse double, la force qui pousse le chariot vers l\'extérieur devient quatre fois plus grande.' },
  { r: 'Klaxonnez aux intersections et aux angles morts', art: { insp: 'klaxon' }, v: 'Règle 5 : à chaque intersection et à chaque angle mort, ralentissez et klaxonnez.' },
  { r: 'Cédez toujours le passage aux piétons', art: { img: 'demo-1' }, v: 'Règle 6 : cédez toujours le passage aux piétons. Arrêtez-vous et établissez un contact visuel avec eux avant de repartir.' },
  { r: 'Regardez dans le sens du déplacement', art: { img: 'demo-4' }, v: 'Règle 7 : regardez toujours dans le sens du déplacement. En marche arrière, tournez la tête et le torse vers l\'arrière.' },
  { r: 'Respectez la capacité indiquée sur la plaque', art: { insp: 'plaque' }, v: 'Règle 8 : respectez la capacité indiquée sur la plaque. Plus la charge est levée haut, plus la capacité diminue.' },
  { r: 'Dans une pente, gardez la charge du côté du haut', art: { th: 'Pentes et rampes' }, v: 'Règle 9 : dans une pente, gardez la charge du côté du haut et attendez d\'être sur un sol plat pour tourner.' },
  { r: 'Vérifiez que la remorque est retenue avant d\'y entrer', art: { th: 'Quai et remorque' }, v: 'Règle 10 : au quai, vérifiez que la remorque est retenue et que le voyant est vert avant d\'y entrer.' },
];

export const READY = [
  { s: 'Je reconnais les situations à risque et les règles qui les préviennent.', tab: 'theory' },
  { s: 'Je nomme les pièces essentielles et leur rôle.', tab: 'discover' },
  { s: 'Je reconnais une situation à risque et le geste qui assure la sécurité.', tab: 'demo' },
  { s: 'J\'ai atteint 80 % au quiz de révision.', tab: 'synth' },
  { s: 'J\'ai réussi les défis de conduite.', tab: 'ex' },
];

export const NEXT_PATH = [
  { t: 'Conduite au simulateur', d: 'La conduite libre et les défis notés de la section Conduite.' },
  { t: 'Pratique supervisée', d: 'Sur un vrai chariot, sous la supervision de l\'instructeur.' },
  { t: 'Évaluation', d: 'L\'instructeur évalue vos connaissances et votre conduite.' },
  { t: 'Autorisation', d: 'L\'employeur vous autorise à conduire ses chariots.' },
  { t: 'Recyclage', d: 'Au moins tous les 3 ans, ou après un incident.' },
];

// Autres phrases dites par la voix (toutes ici pour être préenregistrées)
export const VOICE_LINES = {
  rules: 'Le tableau suivant présente les règles évaluées pendant la conduite. Un écart grave entraîne l\'échec de l\'activité ; les autres écarts retirent des points.',
};
export const partVoice = (p) => `${p.name}. ${p.desc} Sécurité : ${p.safety}`;
export const touchVoice = (p) => `Touchez la pièce : ${p.name}.`;
// Pause avant le film : invitation à observer, avec ce qu'il faut regarder dans CETTE démonstration
export const predictVoice = (d) => [d.presente, d.focus].filter(Boolean).join(' ').trim();
export const lessonVoice = (d) => `À retenir : ${d.lesson[1] || d.lesson[0]}`;

// Phrases fixes des démonstrations
export const DEMO_VOICE = {
  // le bandeau du haut dit déjà « Pratique à risque », « Ralenti », « Bonne pratique » : la voix ne le répète pas
  toReplay: 'La même séquence, au ralenti : observez l\'instant où la situation bascule.',
  toGood: 'La bonne pratique, dans la même situation.',
};

// Ouverture d'une démonstration : « Première démonstration : … Voici d'abord une pratique à risque. » + la situation
const ORDINAUX = ['Première', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième', 'Sixième', 'Septième', 'Huitième'];
export function demoOpenVoice(d, i) {
  const first = d.phases[0] && d.phases[0].segments[0];
  const sit = first && first.intro && first.cap ? ' ' + first.cap : '';
  return `${ORDINAUX[i] || `Démonstration ${i + 1}`} situation : ${d.title}. D\'abord, la pratique à risque.${sit}`;
}
