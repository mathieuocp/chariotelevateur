---
name: formation-ecran
description: Démarrer et mener un projet de formation interactive ou de documentation pédagogique affichée à l'écran (TVI, téléviseur de classe, iPad, iPhone) pour la formation professionnelle au Québec. À utiliser au début de tout nouveau projet de ce type (cours, simulateur, fiches, diaporama, livre en ligne) et chaque fois qu'on rédige ou met en page un texte destiné à l'apprenant. Donne les règles de rédaction, de mise en page, la méthode de travail et les vérifications apprises sur le simulateur de chariot élévateur du Pavillon-de-l'Avenir.
---

# Formation à l'écran — règles de création

Leçons tirées du simulateur de chariot élévateur (CFP Pavillon-de-l'Avenir, 75 versions en 4 jours).
Appliquer ces règles **dès le premier jet** : elles évitent la plupart des allers-retours.

## 1. Avant d'écrire une ligne : fixer le cadre (poser ces questions une seule fois)

1. **Public et contexte** : qui lit (élèves de FP, adultes, langue seconde ?), où (TVI en classe à 3–4 m,
   iPad, téléphone), en groupe ou seul.
2. **Compétence visée** : le numéro et l'énoncé de la compétence du programme (MEQ), les critères de
   performance. Si aucun code officiel n'existe, le dire, ne pas en inventer.
3. **Sources de référence** : lois et normes (ex. RSST, CSA, CNESST, code du bâtiment, code de
   l'électricité), documents de l'établissement. Les citer entre parenthèses ; marquer « à confirmer »
   ce qui n'a pas pu être vérifié dans le texte officiel.
4. **Identité visuelle** : logos, couleurs de l'établissement, style choisi (voir § 3).
5. **Publication** : où le site est publié, qui fusionne, qui valide le contenu.

Écrire les réponses dans le `CLAUDE.md` du projet, section « Règles de création », avant de commencer.

## 1 ter. Taille du texte (A− / A+) : le menu ne grossit pas avec le contenu (consigne du propriétaire)

Les boutons A− / A+ agrandissent le **contenu** des pages, pas le menu de gauche.

- **Menu de gauche, deux paliers seulement** : taille normale (100 %) jusqu'au palier suivant inclus (115 %) ;
  plus petit seulement si l'écran l'exige (taille automatique sous 100 %). À 130 % et à 150 %, le menu a
  **une seule et même taille**, un peu plus grande (115 %). Il ne suit jamais le pourcentage au-delà.
- **Le contenu grossit à chaque palier** (titres, paragraphes, fiches, cartes, images).
- **Le texte du contenu n'est jamais plus petit que celui du menu.** Une page qui se réduit pour tenir dans
  l'écran (accueil, fiches) s'arrête à la taille du menu ; s'il manque de place, la page défile.
- Vérifier à 100 % et à 150 %, sur un grand écran (1920 × 1080) et un petit portable (1366 × 768) :
  mesurer la taille réelle du texte (taille de police × zoom) du menu et des pages.
- Style du menu : simple, carré, clair, sans effet à la mode (l'instructeur le veut ainsi).

## 1 quater. Écriture des textes (consigne du propriétaire)

Réunit les consignes du propriétaire et les deux relectures (Gemini, Perplexity), sans contradiction.

- **Mandat** : l'utilisation sécuritaire, pas l'apprentissage de la conduite. Trois choses : comment la machine fonctionne, ses limites, les conditions qui rendent son usage risqué et le geste qui l'évite.
- **Public** : des travailleurs adultes, souvent expérimentés, dont certains lisent difficilement. Le texte est une voix qui accompagne des images : chaque phrase se comprend à la première écoute.
- **Registre** : langage clair, comme une publication gouvernementale de qualité ; vouvoiement ; français du Québec. On dit « formateur » et « participant » (pas « enseignant », « élève »).
- **Respectueux** : des professionnels d'expérience, pas des enfants. Pas de morale, pas d'explication de l'évident.
- **Doux et positif** : aucun mot alarmiste (accident, mort, décès, écraser, blessure grave, conséquence). On parle de situation à risque, de limite, de ce qui arrive, de bons réflexes.
- **Une idée par phrase** (environ 9 mots en moyenne).
- **Le sujet est l'objet visible**, pas le concept : « la roue arrière décolle », pas « la marge de stabilité diminue ».
- **Le visible avant le mécanisme**, et le mécanisme seulement s'il aide le geste.
- **Le geste à la fin, à l'impératif, en une phrase** : « Ralentissez avant le virage. »
- **Le chiffre reste attaché à la grandeur qu'il mesure** : à vitesse double, la poussée vers l'extérieur est 4 fois plus forte (jamais « le chariot penche 4 fois plus »). Les valeurs et les références légales ne changent pas sans vérification.
- **Pas d'abréviation ni de symbole dans une phrase dite** (« Accélérateur », « Avant », « flèche haut »). À l'écran, les unités restent abrégées (kg, m, km/h) et « art. » pour les articles de loi.
- **Le vocabulaire du métier reste** : mât, tablier, dosseret, contrepoids, vérin, niveleur, retenue. Simplifier ne veut pas dire appauvrir.
- **À l'écran, seulement l'essentiel** : les images démontrent, le texte reste court. La question à se poser : qu'est-ce que la personne voit, et que doit-elle faire ?

Les textes sont dans `src/` (data.js, demos.js, parts.js, course.js, tour.js, rules.js, pilote.js) et `index.html`.
`npm run textes` régénère `docs/textes-formation.md` (tous les textes en un document, avec ces règles en tête, pour relecture).

## 1 bis. Images d'abord (consigne du propriétaire, prioritaire)

Une image claire vaut mille mots, et c'est un langage universel. Les apprenants ne lisent pas tous bien
le français ; certains ont des difficultés en lecture. La formation est utilisée dans une école : elle
enseigne (enseignement explicite), ce n'est pas un simple mode d'emploi.

- **L'image remplace le texte** partout où elle peut le faire : interface, fiches, consignes, commandes,
  bilans. Le texte reste pour ce qui ne se dessine pas (articles de loi, normes, définitions).
- **Une image qui démontre** quelque chose : la situation, le geste, la pièce, le bon et le mauvais
  exemple. Jamais un logo générique ni une icône décorative.
- **Commandes** : montrer le dessin de la commande (manette, clavier, pupitre) avec la fonction dessinée
  sur chaque bouton. Pas de noms de touches dans une phrase.
- **À l'écran, seulement l'essentiel** : pas de remplissage, pas de mots superflus (« Aide du
  simulateur », « Voici… »), pas de notes de programmeur ni de reprise des consignes du propriétaire.
  Le titre d'une fiche = le titre de ce qu'elle montre.
- Avant de publier, relire chaque texte affiché : peut-il devenir une image ? peut-il perdre la moitié
  de ses mots ?

## 2. Rédaction : style informatif, pédagogique, explicite

Appliquer aussi `/ste100-writer` (ASD-STE100 transposé au français du Québec) quand il est disponible.

- **Une idée par phrase.** Phrases courtes (≤ 20 mots pour une consigne, ≤ 25 pour une explication).
- **Le pourquoi, puis l'action.** « Le chariot peut basculer vers l'avant. Avant d'entrer, vérifiez… »
- **S'adresser à l'apprenant** : « vous », impératif pour les consignes (« Inclinez le mât… »).
- **Un exemple concret par règle** : chiffre, situation de travail, cas réel (« une charge de 800 kg
  levée à 2 m »). L'exemple vient tout de suite après la règle.
- **Termes techniques définis à la première occurrence**, puis toujours le même mot (pas de synonymes :
  si c'est « remorque », ne pas écrire « semi-remorque » ailleurs).
- **Mots clés en gras**, une à trois par paragraphe, pas plus.
- **Références légales entre parenthèses** à la fin de la phrase (RSST, art. 256.3). La narration ne les lit pas.
- **Français du Québec et loi 101** : noms de touches et de commandes en français ; vérifier les
  expressions (ex. pas « balaie large » : « se déporte vers l'extérieur »).
- **Ton** : professionnel, neutre, sans publicité, sans « étape par étape », sans infantiliser.
- **Légendes** : elles expliquent ce que l'image montre et pourquoi c'est important, pas seulement son titre.

## 3. Principes d'apprentissage (reconnus en formation professionnelle au Québec)

- **Approche par compétences** : chaque section part de l'objectif observable (« Objectif : nommer les
  pièces essentielles… ») et finit par une vérification.
- **Enseignement explicite** : modelage (je montre) → pratique guidée (on fait ensemble) → pratique
  autonome (tu fais). Ex. fiche de sécurité → démonstration filmée → conduite notée.
- **Attirer l'attention plutôt que faire deviner** : pas de « Que va-t-il se passer ? » (les apprenants
  comprennent). On montre plutôt **où regarder** pendant que le danger approche (voir § 3 bis).
- **Rétroaction immédiate et évaluation formative** : quiz court à la fin de chaque étape, explication
  de la bonne réponse, aucune donnée nominative enregistrée.
- **Charge cognitive** : un concept par écran ; texte et image côte à côte (double codage) ; pas plus de
  5 à 7 alinéas par fiche.
- **Conception universelle de l'apprentissage (CUA)** : texte + image + narration ; contraste suffisant ;
  plusieurs moyens d'interagir (souris, tactile, clavier, manette).
- **Transfert** : finir par la pratique la plus proche du réel et rappeler le rôle du formateur.

## 3 bis. Démonstrations tirées d'exemples vécus (consignes du propriétaire)

**Ton** : positif, s'adresse au groupe de façon impersonnelle (« Observons… », « Dans la situation que nous
venons d'observer… »). Dire « conduite risquée » et « bonnes pratiques de conduite », pas « ce qu'il ne
faut pas faire ». Synthétiser : peu de mots, une idée par phrase.

**Présentation de la section** (une fois) : « Voici des démonstrations tirées d'exemples vécus. Chacune
présente d'abord un exemple de conduite risquée, puis un exemple des bonnes pratiques de conduite. »

**Séquence de chaque situation** (même cadre que les pièces : description à gauche, film à droite ; le
texte de gauche suit ce que montre le film) :
1. **Observer en silence** : la conduite risquée joue à vitesse réelle, en entier, sans commentaire.
   Court : dès que l'accident est terminé, on passe à l'explication (pas de temps mort).
2. **Explication** — **seulement quand l'action est rapide** (ex. renversement) : reprise à vitesse réelle
   avec **arrêts sur image**, annoncée ainsi : « Voici maintenant une reprise qui nous permettra d'analyser
   les moments charnières. » Ne jamais parler de ralenti. Si la situation se déroule lentement, pas de
   reprise : on la montre une fois, les arrêts sur image se font pendant ce passage, et l'apprenant peut
   revenir en arrière avec le lecteur s'il veut revoir la scène. Texte des arrêts : « Dans la situation que nous venons
   d'observer… ». À chaque arrêt, un repère visuel (cercle, flèche) **attire l'attention** sur l'élément
   qui montre que le danger approche, dans l'ordre de la chaîne de causes. Ex. renversement : cariste
   non attaché → vitesse trop élevée (compteur) → volant tourné trop vite → centre de gravité qui sort
   du triangle (tableau Équilibre) → bascule → conséquence (blessures graves, rappel de la ceinture).
   L'arrêt dure le temps de la phrase du narrateur, puis le film repart.
3. **Conséquence** nommée clairement (dernier arrêt sur image de la reprise) : perte d'équilibre, contact, chute de charge, etc.
4. **Bonnes pratiques de conduite** : la même situation faite correctement, jouée en entier, légendes dites.
5. **À retenir** : le geste en une phrase, avec l'image de la bonne pratique (finir sur le bon geste).

Le narrateur termine toujours sa phrase avant l'étape suivante (file d'attente, aucune coupure).

## 4. Mise en page pour l'écran (TVI, iPad, téléphone)

Style par défaut : **manuel technique / code** (norme CSA, code du bâtiment, code de l'électricité).

- Papier `#f6f5f1`, encre `#161718`, **un seul** accent (rouge `#a3201a`) pour les numéros et les repères.
- Titres condensés en capitales (Barlow Condensed), texte courant en Barlow ; coins carrés ; pas d'ombre.
- Numéros d'article (1.1, 2.3) en gros et en rouge ; filet épais sous le titre, filet mince ensuite.
- Alinéas a), b), c) séparés par un filet mince ; interligne 1,5 ; texte courant un peu plus pâle que
  les mots en gras.
- Figures encadrées d'un filet, avec « Figure 2.1 a) » et une légende explicative.
- **Taille de lecture sur TVI à 3–4 m** (écran 1920×1080) : titre ≥ 48 px, texte ≥ 24 px, légende ≥ 20 px.
- **Téléphone** : menu déroulant des sections, zone sûre de l'iPhone, portrait **et** paysage vérifiés.
- Éviter les bandes jaunes et noires, les grands aplats de couleur, les icônes ludiques : ça fait enfantin.

## 5. Méthode de travail (remarques dictées → version publiée)

1. Le formateur essaie et **dicte** ses remarques (fautes de transcription possibles : interpréter le sens).
2. Modifier, puis **tests automatiques** : panneaux qui se chevauchent sur bureau, téléviseur, iPad, iPhone
   portrait et paysage ; correcteur de débordements (cartes, boutons, texte coupé) dans chaque page et
   fenêtre ; captures d'écran à regarder.
3. **Publier à chaque série de modifications** (numéro de version qui force le rechargement du cache,
   pull request, fusion, vérification du déploiement).
4. Garder un historique des versions dans le README (ce que l'apprenant voit de nouveau).

## 6. Vérifications du modèle 3D (erreurs typiques de l'IA)

L'assistant place les pièces par coordonnées et **ne voit pas le résultat**. Après toute modification
d'un modèle 3D, faire une capture rapprochée de la zone et vérifier :

- **Pièces qui se traversent** : siège dans le capot, mât dans le toit, vérin dans un montant.
  Vérifier aussi aux positions extrêmes (mât incliné au maximum, fourches en haut).
- **Pièces qui flottent** : chaque pièce a un point d'attache visible (chape, soudure, boulon).
- **Orientation** : volant perpendiculaire à sa colonne, pédales et leviers qui pivotent dans le bon sens.
- **Correction qui en crée une autre** : revérifier les pièces voisines après chaque déplacement.
- **Rendu** : éviter l'aspect trop lustré (rugosité ≥ 0,5, métal discret) ; couleurs réalistes.

## 7. Démarrer un nouveau projet plus vite

- Copier ce dossier de compétence, `ste100-writer` et `publier` dans `.claude/skills/` du nouveau dépôt.
- Créer le `CLAUDE.md` avec : structure, commandes de build et de test, règles de création (§ 1), ton (§ 2).
- Reprendre le thème « manuel technique » (variables CSS du § 4) et les tests de chevauchement multi-écrans.
- Prévoir dès le départ : narration (texte → voix), version téléphone, mode enseignant, quiz par étape.
