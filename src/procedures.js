// ---------------------------------------------------------------------------
// Activités de procédure : l'élève remet les étapes dans le bon ordre et évite
// les gestes dangereux (pièges). Chaque étape a un rang : les étapes de même rang
// peuvent être faites dans n'importe quel ordre.
// Références : RSST (chariots élévateurs), CSA B335-15, NFPA 58 / CSA B149.2
// (propane), fiches de la CNESST et guides des fabricants.
// Rédaction : règles ASD-STE100 transposées au français. Les étapes et les pièges sont
// des libellés de boutons mélangés : ils gardent la même forme (infinitif, verbe en tête).
// ---------------------------------------------------------------------------

export const PROCEDURES = [
  {
    id: 'propane',
    title: 'Bouteille de propane',
    icon: 'flame',
    station: 'propane',
    duration: '5–10 min',
    intro: "Le moteur perd de la puissance : la bouteille de propane est vide. Le propane liquide sort à −42 °C et peut causer des brûlures par le froid. Le gaz est plus lourd que l'air et s'accumule au sol. Remplacez la bouteille de façon sécuritaire.",
    steps: [
      { r: 1, t: "Conduire le chariot à l'aire de remplacement prévue, bien ventilée et loin des flammes, des étincelles et de la chaleur", why: "Si une fuite se produit, le gaz doit se disperser loin de toute source d'inflammation. Évitez les bouches d'égout et les fosses : le propane s'y accumule." },
      { r: 2, t: "Abaisser les fourches au sol et serrer le frein de stationnement", why: "Vous travaillez ensuite à pied, près du chariot. Des fourches levées peuvent descendre, et un chariot sans frein peut rouler." },
      { r: 3, t: "Mettre des gants en cuir ou résistants au froid et des lunettes de sécurité", why: "Un jet de propane liquide gèle immédiatement la peau et les yeux." },
      { r: 4, t: "Fermer le robinet de la bouteille dans le sens horaire et laisser le moteur tourner jusqu'à l'arrêt", why: "Le moteur utilise le gaz qui reste dans la conduite. La conduite est alors vide au débranchement, et aucun propane ne sort." },
      { r: 5, t: "Tourner la clé en position d'arrêt", why: "La clé en position d'arrêt empêche un redémarrage et ferme l'électrovanne d'alimentation." },
      { r: 6, t: "Débrancher le raccord rapide à la main, sans outil", why: "Le raccord se serre et se desserre à la main. Un outil endommage le joint et cause des fuites." },
      { r: 7, t: "Défaire les sangles et retirer la bouteille vide, avec le dos droit", why: "Une bouteille pleine pèse environ 30 kg. Au besoin, demandez de l'aide. Une bonne posture prévient les blessures au dos. Ne laissez jamais une bouteille tomber ou rouler au sol." },
      { r: 8, t: "Inspecter la bouteille pleine : bosses, corrosion, date de requalification et joint torique du raccord", why: "Si une bouteille est endommagée ou périmée, retirez-la du service et identifiez-la." },
      { r: 9, t: "Installer la bouteille pleine avec la goupille de positionnement dans son trou, puis attacher les sangles", why: "La goupille place la soupape de sûreté en haut, dans la phase gazeuse. Elle place aussi le tube de prélèvement dans le liquide." },
      { r: 10, t: "Brancher le raccord rapide à la main, puis ouvrir lentement le robinet", why: "Une ouverture brusque peut fermer le clapet limiteur de débit." },
      { r: 11, t: "Vérifier l'absence de fuite : odeur, sifflement, givre ou bulles d'eau savonneuse", why: "Cherchez une fuite avec de l'eau savonneuse, jamais avec une flamme. Si une fuite est présente, fermez le robinet. Ne démarrez pas. Avisez votre superviseur." },
      { r: 12, t: "Ranger la bouteille vide dans la cage d'entreposage, avec le robinet fermé, et noter le remplacement", why: "Les bouteilles vides et pleines sont entreposées dans une cage ventilée prévue pour elles. Cette cage est loin des sorties et des escaliers." },
    ],
    traps: [
      { t: "Débrancher la bouteille pendant que le moteur tourne, avec le robinet ouvert", why: "Du propane liquide sortirait, avec un risque d'incendie et de gelure." },
      { t: "Chercher une fuite avec un briquet ou une allumette", why: "Une flamme peut enflammer le gaz et causer une explosion. Utilisez de l'eau savonneuse ou un détecteur." },
      { t: "Fumer pendant que le moteur tourne jusqu'à l'arrêt", why: "Toute source d'inflammation est interdite dans l'aire de remplacement. L'affiche « Interdit de fumer » indique cette règle." },
      { t: "Serrer le raccord avec une clé à tuyau pour éviter une fuite", why: "Serrez le raccord seulement à la main. Un outil endommage le joint." },
      { t: "Faire rouler la bouteille vide sur le sol jusqu'à la cage", why: "Si une bouteille roule ou tombe, sa valve peut casser. Portez la bouteille ou utilisez un diable porte-bouteille." },
    ],
  },
  {
    id: 'batterie',
    title: 'Recharge de batterie',
    icon: 'battery',
    station: 'battery',
    duration: '5–10 min',
    intro: "Votre chariot électrique indique une batterie faible, à moins de 20 %. Pendant la recharge, une batterie plomb-acide dégage de l'hydrogène, un gaz explosif. La batterie contient aussi de l'acide sulfurique, un liquide corrosif.",
    steps: [
      { r: 1, t: "Conduire le chariot au poste de recharge prévu et ventilé", why: "Faites la recharge seulement au poste prévu. Ce poste a une ventilation, une douche oculaire, un extincteur et un affichage." },
      { r: 2, t: "Abaisser les fourches, serrer le frein de stationnement, tourner la clé en position d'arrêt et retirer la clé", why: "Un chariot qui bouge pendant la recharge peut arracher le câble du chargeur." },
      { r: 3, t: "Porter l'équipement de protection individuelle : lunettes étanches, écran facial, gants et tablier résistants aux acides", why: "Cet équipement protège contre les projections d'électrolyte, c'est-à-dire d'acide sulfurique." },
      { r: 3, t: "Repérer la douche oculaire et vérifier que son accès est libre", why: "Si de l'acide atteint les yeux, rincez les yeux immédiatement pendant au moins 15 minutes." },
      { r: 4, t: "Ouvrir le capot du compartiment de la batterie", why: "Le capot ouvert laisse sortir l'hydrogène produit pendant la recharge et évite la surchauffe." },
      { r: 5, t: "Vérifier que le chargeur est à l'arrêt, puis inspecter les câbles et les connecteurs : isolant, fissures et corrosion", why: "Si un câble ou un connecteur est endommagé, signalez-le. Il doit être retiré du service." },
      { r: 6, t: "Brancher le connecteur de la batterie au connecteur du chargeur", why: "Branchez avec le chargeur à l'arrêt. Le connecteur ne produit alors aucun arc électrique près de l'hydrogène." },
      { r: 7, t: "Mettre le chargeur en marche et vérifier qu'il indique la recharge", why: "Un chargeur mal branché laisse la batterie vide, et le chariot peut s'arrêter pendant le quart." },
      { r: 8, t: "À la fin de la recharge, arrêter le chargeur avant de débrancher", why: "Si vous débranchez sous tension, une étincelle peut enflammer l'hydrogène." },
      { r: 9, t: "Après la recharge, vérifier le niveau d'électrolyte et ajouter seulement de l'eau distillée au besoin", why: "L'électrolyte augmente de volume pendant la recharge. Un remplissage avant la recharge ferait déborder l'acide. N'ajoutez jamais d'acide." },
      { r: 10, t: "Fermer le capot, ranger le câble du chargeur et noter la recharge", why: "Un câble au sol peut faire trébucher une personne ou être abîmé par une roue." },
    ],
    traps: [
      { t: "Débrancher le connecteur pendant que le chargeur est en marche", why: "Un arc électrique se forme près de l'hydrogène et peut causer une explosion." },
      { t: "Déposer une clé ou un outil métallique sur la batterie", why: "L'outil peut causer un court-circuit entre les bornes. Un arc électrique, des brûlures ou une explosion peuvent alors se produire." },
      { t: "Remplir les éléments d'eau jusqu'au bord avant la recharge", why: "L'électrolyte augmente de volume pendant la recharge. Il déborderait et projetterait de l'acide." },
      { t: "Éclairer les bouchons avec un briquet pour mieux voir le niveau", why: "La flamme peut enflammer l'hydrogène. Utilisez une lampe de poche." },
      { t: "Brancher le chariot sur une rallonge électrique dans l'allée de circulation", why: "Faites la recharge seulement au poste prévu. Ce poste a la ventilation et l'équipement d'urgence nécessaires." },
    ],
  },
  {
    id: 'levage',
    title: 'Levage de personnes',
    icon: 'person',
    station: 'lift',
    duration: '5–10 min',
    intro: "Un collègue doit remplacer un luminaire à 4 m de hauteur. Ne levez jamais une personne sur les fourches ou sur une palette. Utilisez seulement une plateforme de travail conçue pour le chariot, fixée au tablier et approuvée par le fabricant (CSA B335, RSST).",
    steps: [
      { r: 1, t: "Confirmer que la tâche est autorisée et que le fabricant du chariot permet une plateforme de travail", why: "Le chariot et la plateforme doivent être compatibles. Sinon, utilisez une plateforme élévatrice conçue pour les personnes." },
      { r: 2, t: "Inspecter la plateforme : garde-corps, plinthes, porte à fermeture automatique, plancher antidérapant et plaque de capacité", why: "La plateforme doit être conforme et en bon état. Sa capacité inclut la personne, ses outils et le matériel." },
      { r: 3, t: "Installer la plateforme sur les fourches et la verrouiller au tablier avec les goupilles ou la chaîne de retenue", why: "La plateforme ne doit pas glisser ni basculer hors des fourches." },
      { r: 4, t: "Placer le chariot sur un sol ferme et de niveau, avec le mât vertical et le frein de stationnement serré", why: "Si le mât ou le sol est incliné, la plateforme et la personne se déplacent." },
      { r: 4, t: "Délimiter la zone au sol sous la plateforme avec des cônes ou une barrière", why: "Le périmètre protège les piétons contre la chute d'outils ou de matériel." },
      { r: 5, t: "Faire entrer la personne, qui ferme la porte et attache son harnais au point d'ancrage de la plateforme", why: "Le harnais attaché protège la personne contre une chute de hauteur." },
      { r: 6, t: "Rester aux commandes, garder le contact visuel ou radio et lever lentement", why: "Vous devez pouvoir faire descendre la personne à tout moment." },
      { r: 7, t: "Ne jamais déplacer le chariot pendant que la personne est en hauteur", why: "Ce déplacement est interdit. Avec une personne levée, le chariot peut se renverser ou éjecter la personne." },
      { r: 8, t: "Descendre la plateforme lentement jusqu'au sol avant la sortie de la personne", why: "Une personne ne quitte jamais une plateforme en hauteur. En passant à une échelle ou à un palier, elle perd la protection du garde-corps." },
    ],
    traps: [
      { t: "Faire monter la personne debout sur les fourches ou sur une palette", why: "Cette pratique est interdite : sur les fourches, la personne n'a aucune protection contre une chute de hauteur." },
      { t: "Quitter le poste de conduite pendant que la personne travaille en hauteur", why: "Cette pratique est interdite. Si un problème arrive, aucun cariste ne peut faire descendre la personne." },
      { t: "Avancer lentement jusqu'au luminaire suivant avec la personne en hauteur", why: "Cette pratique est interdite. Descendez la personne au sol. Ensuite, déplacez le chariot et levez de nouveau la personne." },
      { t: "Ajouter des boîtes de matériel dans la plateforme sans vérifier la capacité", why: "La capacité de la plateforme inclut la personne, ses outils et le matériel." },
    ],
  },
  {
    id: 'accessoires',
    title: 'Rallonges de fourches',
    icon: 'wrench',
    station: 'accessory',
    duration: '5 min',
    intro: "Vous devez déplacer des caisses de 1,8 m de profondeur. Des rallonges de fourches sont disponibles. Tout accessoire modifie la capacité du chariot et son centre de charge : rallonges, déplaceur latéral, potence ou pinces.",
    steps: [
      { r: 1, t: "Vérifier que le fabricant du chariot approuve l'accessoire", why: "Un accessoire non approuvé ou fait « maison » peut casser ou rendre le chariot instable." },
      { r: 2, t: "Lire la plaque de capacité modifiée du chariot avec cet accessoire : la capacité résiduelle", why: "L'accessoire ajoute du poids et éloigne le centre de charge : la capacité réelle diminue. Sans plaque à jour, n'utilisez pas l'accessoire." },
      { r: 3, t: "Inspecter l'accessoire : fissures, soudures, usure, goupilles et boyaux hydrauliques", why: "Si l'accessoire est endommagé, signalez-le. Il doit être retiré du service." },
      { r: 4, t: "Vérifier les dimensions : chaque rallonge mesure au plus 150 % de la longueur de la fourche. Au moins 60 % de la rallonge repose sur la fourche.", why: "Les fabricants de rallonges recommandent ces limites. Elles préviennent la flexion ou le bris des fourches et des rallonges." },
      { r: 5, t: "Installer l'accessoire et le verrouiller avec la goupille ou le boulon de retenue", why: "Sans retenue, la rallonge peut glisser vers l'avant, et la charge peut tomber." },
      { r: 6, t: "Faire un essai à vide : lever, incliner et manœuvrer", why: "L'essai confirme que l'accessoire ne gêne pas les commandes et ne frotte pas contre le mât." },
      { r: 7, t: "Manutentionner avec une charge réduite, le mât incliné vers l'arrière et une conduite plus douce", why: "Avec une rallonge, le centre de charge est plus éloigné. Le chariot bascule plus facilement vers l'avant." },
    ],
    traps: [
      { t: "Utiliser la plaque de capacité d'origine, car la charge est légère", why: "Avec un accessoire, la plaque d'origine ne s'applique plus. Seule la capacité résiduelle compte." },
      { t: "Faire souder des rallonges maison par l'atelier pour gagner du temps", why: "Cette pratique est interdite : c'est une modification non approuvée par le fabricant." },
      { t: "Utiliser les rallonges sans goupille de retenue pour un seul transport", why: "Sans retenue, la rallonge peut glisser, et la charge peut tomber." },
      { t: "Lever la charge avec la pointe des rallonges seulement", why: "La charge doit reposer sur toute la longueur des rallonges. Sur la pointe seule, le risque de bris et de basculement augmente." },
    ],
  },
];
