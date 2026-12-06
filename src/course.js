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
  + 'La conduite d\'un chariot élévateur présente des risques. Le cariste doit connaître ces risques pour protéger les personnes à proximité et pour se protéger lui-même. '
  + 'Le cours a 4 étapes de théorie et une pratique au simulateur. '
  + 'L\'étape 1, Sécurité, présente les lois, les règlements et les règles de conduite sécuritaire. '
  + 'L\'étape 2, Le chariot, présente les pièces du chariot, leur nom et leur fonction. '
  + 'L\'étape 3, Prévention, présente des démonstrations de situations à risque. Ces situations reprennent des types d\'accidents décrits dans des rapports d\'enquête de la CNESST. Chaque démonstration montre d\'abord la conduite risquée, puis les bonnes pratiques de conduite. '
  + 'Les étapes 1 à 3 se terminent par un court quiz. '
  + 'L\'étape 4, Révision, a un quiz sur toutes les notions du cours. '
  + 'Quand vous êtes prêt, passez à la conduite au simulateur. '
  + 'Pour commencer, choisissez votre niveau d\'expérience. Le parcours s\'adapte à votre choix. Le contenu reste le même pour tous.';

// Niveaux d'expérience (choix à l'accueil). Le contenu est le même pour tous : seuls le chemin
// et l'accompagnement changent. « À revoir » : fiches liées aux questions manquées.
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: 'Je n\'ai jamais conduit de chariot élévateur.',
    path: 'Faites les étapes dans l\'ordre. Chaque étape s\'ouvre quand la précédente est terminée. La narration vous accompagne.',
    start: 'Débuter l\'étape 1' },
  { id: 'connais', t: 'Je connais déjà', d: 'J\'ai déjà conduit un chariot élévateur.',
    path: 'Chaque étape commence par son quiz. Si vous manquez une question, la fiche liée est marquée « À revoir ». Lisez ces fiches pour terminer l\'étape.',
    start: 'Débuter le quiz Sécurité' },
  { id: 'experimente', t: 'Je suis expérimenté', d: 'Je conduis un chariot depuis plusieurs années.',
    path: 'Faites d\'abord le test de positionnement sur toute la matière. Ensuite, lisez les fiches marquées « À revoir ». La conduite s\'ouvre après le test réussi et les fiches lues.',
    start: 'Débuter le test de positionnement' },
  { id: 'enseignant', t: 'Je suis enseignant', d: 'J\'anime la formation en classe.',
    path: 'Toutes les étapes sont ouvertes. Les outils de l\'animateur sont dans le menu ⚙.',
    start: 'Débuter l\'étape 1' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const STEPS = [
  { tab: 'theory', n: 1, icon: 'securite', title: 'Sécurité', goal: 'Reconnaître les risques', quiz: 'quiz-rules',
    lead: 'Objectif : reconnaître les situations à risque et appliquer les règles de prévention.',
    // thèmes nommés dans la présentation → vignette surlignée pendant la narration (titre de la diapositive)
    cards: [['cadre légal', 'Cadre légal (Québec)'], ['stabilité', 'Stabilité'], ['centre de gravité', 'Centre de gravité'], ['quai', 'Quai et remorque'],
      ['pentes', 'Pentes et rampes'], ['charges', 'Charges spéciales'], ['énergie', 'Propane et batteries'], ['circulation', 'Circulation et piétons'], ['levage de personnes', 'Levage de personnes']],
    voice: 'Étape 1 : la sécurité. Cette étape montre comment reconnaître les situations à risque et appliquer les règles de prévention. Chaque vignette, en haut de l\'écran, ouvre un thème : cadre légal, stabilité, centre de gravité, quai, pentes, charges, énergie, circulation et levage de personnes. Une coche indique les thèmes déjà consultés.' },
  { tab: 'discover', n: 2, icon: 'chariot', title: 'Le chariot', goal: 'Connaître ses pièces',
    lead: 'Objectif : nommer les pièces essentielles du chariot et connaître leur fonction.',
    voice: 'Étape 2 : le chariot. Cette étape présente les pièces du chariot et leur fonction. Sélectionnez une pièce dans la liste : la pièce s\'allume sur le modèle en 3 dimensions. Une étoile marque les pièces essentielles. Pour chaque pièce essentielle, retenez sa fonction et sa règle de sécurité.' },
  { tab: 'demo', n: 3, icon: 'demos', title: 'Prévention', goal: 'Retenir les bons gestes', quiz: 'quiz-demos',
    lead: 'Objectif : reconnaître une situation à risque dans des scènes réelles et retenir le geste sécuritaire.',
    voice: 'Étape 3 : la prévention. Voici des démonstrations tirées d\'exemples vécus. Chacune présente d\'abord un exemple de conduite risquée, puis un exemple des bonnes pratiques de conduite.' },
  { tab: 'synth', n: 4, icon: 'synthese', title: 'Révision', goal: 'Réviser et se préparer',
    lead: 'Objectif : réviser toute la matière et retenir les règles d\'or avant la conduite. Seuil de réussite : 80 %.',
    voice: 'Étape 4 : la révision. Le quiz de révision contient des questions de toutes les étapes. Le seuil de réussite est de 80 %. En groupe, discutez de chaque question avant d\'afficher la réponse. Ensuite, les 10 règles d\'or résument l\'essentiel. La liste « Suis-je prêt ? » permet de vérifier votre préparation avant le simulateur et avant la conduite d\'un vrai chariot avec l\'instructeur.' },
  { tab: 'ex', practice: true, icon: 'conduite', title: 'Conduite', goal: 'Appliquer les règles',
    lead: 'Objectif : conduire selon les règles, de l\'inspection au stationnement.',
    voice: 'Pratique : la conduite. Les activités de conduite appliquent les règles de la théorie. Chaque activité commence par l\'inspection avant utilisation. Pendant la conduite, le simulateur vérifie les règles de sécurité et présente un bilan à la fin. Utilisez d\'abord la conduite libre pour apprendre les commandes. Ensuite, faites les défis notés par ordre de difficulté.' },
];

// nombre d'étapes de théorie (la conduite, à part, est la pratique)
export const THEORY_STEPS = STEPS.filter((s) => !s.practice).length;

// Proposé quand toutes les vignettes, pièces ou démonstrations d'une étape ont été vues
export const QUIZ_INVITE = 'Voulez-vous répondre à un court quiz pour vérifier vos connaissances ?';


export const stepOf = (tab) => STEPS.find((s) => s.tab === tab) || null;
export const nextStep = (tab) => { const i = STEPS.findIndex((s) => s.tab === tab); return i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1] : null; };

// Narration d'une diapositive de la section Sécurité : le danger, puis ce que montre l'image
// (la voix complète l'écran ; elle ne relit pas la liste de règles).
export function slideVoice(sl) {
  if (sl.kind === 'rules') return 'Pendant la conduite, le simulateur vérifie ces règles. Chaque écart retire des points. Un écart grave, par exemple un renversement ou un piéton heurté, oblige à recommencer l\'activité.';
  if (sl.kind === 'calc') return 'Le calculateur montre l\'effet de la hauteur de la charge et de la vitesse sur la stabilité. Changez une seule valeur à la fois. Ensuite, comparez les 2 résultats.';
  const s = sl.s;
  // le titre, le danger, puis les règles à retenir (le texte sous l'image, qui explique ce qu'elle montre, reste affiché)
  return `${s.t}. ${s.d ? s.d + ' ' : ''}${(s.p || []).join(' ')}`;
}

// Même texte que slideVoice, en parties : titre et danger, puis chaque alinéa (une partie = une ligne
// mise en évidence pendant la lecture). Les autres diapositives restent d'un seul bloc.
export function slideVoiceParts(sl) {
  if (sl.kind !== 'theory') return [slideVoice(sl)];
  const s = sl.s;
  return [`${s.t}. ${s.d || ''}`.trim(), ...(s.p || [])];
}

// Étape 5 : les règles d'or (chacune illustrée par une image déjà vue pendant la formation),
// l'auto-évaluation « Suis-je prêt ? » et la suite de la formation, sur un vrai chariot.
export const GOLDEN_RULES = [
  { r: 'Inspectez le chariot avant chaque quart de travail', art: { insp: 'fourches' }, v: 'Règle 1 : inspectez le chariot avant chaque quart de travail. Signalez chaque défectuosité. Le chariot reste hors service jusqu\'à sa réparation.' },
  { r: 'Bouclez votre ceinture avant de démarrer', art: { insp: 'ceinture' }, v: 'Règle 2 : bouclez votre ceinture avant de démarrer. La ceinture vous retient dans le poste de conduite, sous le protège-conducteur.' },
  { r: 'Circulez la charge basse et ralentissez avant les virages', art: { th: 'Stabilité' }, v: 'Règle 3 : pendant un déplacement, gardez la charge basse, entre 10 et 15 cm du sol, et le mât incliné vers l\'arrière. Ralentissez avant chaque virage.' },
  { r: 'Klaxonnez aux intersections et cédez le passage aux piétons', art: { img: 'demo-1' }, v: 'Règle 4 : à chaque intersection et à chaque angle mort, ralentissez et klaxonnez. Cédez toujours le passage aux piétons. Établissez un contact visuel avant de repartir.' },
  { r: 'Regardez dans le sens du déplacement', art: { img: 'demo-4' }, v: 'Règle 5 : regardez toujours dans le sens du déplacement. En marche arrière, tournez la tête et le torse vers l\'arrière.' },
  { r: 'Respectez la plaque de capacité', art: { insp: 'plaque' }, v: 'Règle 6 : respectez la capacité indiquée sur la plaque de capacité. Si la charge monte plus haut, la capacité diminue.' },
  { r: 'Dans une pente, gardez la charge du côté du haut', art: { th: 'Pentes et rampes' }, v: 'Règle 7 : dans une pente, gardez la charge du côté du haut. Tournez seulement sur un sol plat.' },
  { r: 'Vérifiez que la remorque est retenue avant d\'y entrer', art: { th: 'Quai et remorque' }, v: 'Règle 8 : avant d\'entrer dans une remorque, vérifiez que la remorque est retenue et que le voyant du quai est vert.' },
  { r: 'Aucun passager sur le chariot ni sur les fourches', art: { th: 'Levage de personnes' }, v: 'Règle 9 : ne transportez jamais de passager. Pour lever une personne, utilisez seulement une plateforme de travail approuvée.' },
  { r: 'Stationnez : fourches au sol, frein serré, clé retirée', art: { th: 'Circulation et piétons' }, v: 'Règle 10 : pour stationner, posez les fourches au sol, serrez le frein de stationnement, arrêtez le moteur et retirez la clé. Ne bloquez pas les sorties ni les extincteurs.' },
];

export const READY = [
  { s: 'Je reconnais les situations à risque et les règles de prévention.', tab: 'theory' },
  { s: 'Je nomme les pièces essentielles et leur fonction.', tab: 'discover' },
  { s: 'Je reconnais une situation à risque et le geste sécuritaire.', tab: 'demo' },
  { s: 'J\'ai obtenu 80 % au quiz de révision.', tab: 'synth' },
  { s: 'J\'ai réussi les défis de conduite.', tab: 'ex' },
];

export const NEXT_PATH = [
  { t: 'Conduite au simulateur', d: 'La conduite libre et les défis notés de la section Conduite.' },
  { t: 'Pratique supervisée', d: 'Sur un vrai chariot, avec la supervision de l\'instructeur.' },
  { t: 'Formation au milieu de travail', d: 'Les règles, les trajets, les charges et les chariots de votre employeur.' },
  { t: 'Évaluation', d: 'L\'instructeur évalue vos connaissances et votre conduite.' },
  { t: 'Autorisation', d: 'L\'employeur vous autorise à conduire ses chariots.' },
  { t: 'Réévaluation', d: 'Au moins tous les 3 ans. Aussi après un incident, une conduite non sécuritaire, un nouveau chariot ou un nouveau milieu.' },
];

// Autres phrases dites par la voix (toutes ici pour être préenregistrées)
export const VOICE_LINES = {
  essai: 'Bonjour. Je suis le narrateur de la formation sur la conduite sécuritaire du chariot élévateur.',
  rules: 'Le tableau suivant présente les règles évaluées pendant la conduite. Une faute éliminatoire cause l\'échec de l\'activité. Une faute grave retire des points. Les autres règles donnent un conseil, sans points.',
};
export const partVoice = (p) => `${p.name}. ${p.desc} Sécurité : ${p.safety}`;
export const touchVoice = (p) => `Touchez la pièce : ${p.name}.`;
// après le deux-points : minuscule (« À retenir : la stabilité… »), sauf sigle ou nom propre (CSA, RSST…)
const lowerFirst = (t) => (/^[A-ZÀ-Ý][a-zà-ÿ'’ ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
// À retenir : une phrase, dite sur l'image de la bonne pratique (fin de la démonstration)
export const lessonVoice = (d) => `À retenir : ${lowerFirst(d.retenir || d.lesson[1] || d.lesson[0])}`;

// Phrases fixes des démonstrations
export const DEMO_VOICE = {
  observe: 'Observons la situation.',
  toReplay: 'Voici maintenant une reprise qui nous permettra d\'analyser les moments charnières.',
  toGood: 'Voici maintenant un exemple des bonnes pratiques de conduite.',
};

// Présentation de la situation, dite pendant que le film démarre : numéro, titre et une phrase.
const ORDINAUX = ['Première', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième', 'Sixième', 'Septième', 'Huitième'];
export function demoOpenVoice(d, i) {
  return `${ORDINAUX[i] ? `${ORDINAUX[i]} situation` : `Situation ${i + 1}`} : ${d.title}. ${(d.presente || '').trim()}`;
}
