# Simulateur de chariot élévateur

Simulateur 3D web pour la formation des caristes en centre de formation professionnelle.
Il est entièrement en français et fonctionne dans un navigateur, sans installation ni serveur.

> ⚠️ **Outil d'apprentissage complémentaire.** Il ne remplace pas la formation théorique et la pratique supervisée exigées par l'article 256.3 du RSST, ni l'évaluation de l'instructeur. Le contenu s'inspire du RSST (art. 256 à 256.3), de la norme CSA B335-15 et des publications de la CNESST. **L'instructeur doit le valider** avec la politique de son établissement et les textes officiels.

## Lancer le simulateur

- **Le plus simple :** double-cliquez sur `index.html`. Il s'ouvre dans Chrome, Edge ou Firefox, même hors ligne.
- **Sur le Web :** activez GitHub Pages (Settings → Pages → branche `main`, dossier `/`). Le simulateur est alors accessible depuis les postes, les tablettes et les téléphones.
- **Serveur local** (facultatif) :

  ```bash
  npm run serve
  ```

Le navigateur doit prendre en charge WebGL.

Version actuelle : **1.9.1**. Elle s'affiche à côté du titre dans le menu principal, dans la fenêtre de pause, en bas du rapport d'exercice et dans le mode « Découvrir le chariot ». Elle est définie dans `src/version.js` (à garder identique à `package.json`).

## Contenu

### Découvrir le chariot (pour les débutants)

- Onglet « Découvrir le chariot » : qu'est-ce qu'un chariot élévateur, et nomenclature de 33 pièces avec leur rôle.
- Exploration 3D pièce par pièce : la pièce est encadrée et nommée, la caméra se place dessus, et une fiche explique à quoi elle sert, comment l'utiliser dans le simulateur et la règle de sécurité associée.
- Animations : pédales qui s'enfoncent, leviers, montée des fourches, inclinaison du mât, roues arrière qui pivotent, klaxon, gyrophare, alarme de recul, point bleu.

### Exercices pratiques (notés sur 100)

| # | Exercice | Compétences |
|---|----------|-------------|
| 1 | Prise en main et circulation | Démarrage, direction par les roues arrière, klaxon aux intersections, stationnement |
| 2 | Slalom avant et arrière | Gabarit, marche arrière en regardant derrière |
| 3 | Manutention au sol | Approche, engagement des fourches, transport charge basse, dépose |
| 4 | Gerbage en palettier (1,5 m) | Levée à l'arrêt, dépose sur les lisses |
| 5 | Dégerbage et chargement du camion | Retrait d'une palette du palettier, chargement d'un plateau |
| 6 | Plaque de capacité et charge lourde | Lecture de la plaque, choix de la charge admissible à 3,0 m |
| 7 | Quai de chargement et remorque *(optionnel)* | Retenue de remorque et voyants, niveleur de quai, chargement d'une remorque, ordre de libération du quai |
| 8 | Pente et rampe *(optionnel)* | Charge en amont, montée en marche avant et descente en marche arrière avec charge, aucun virage dans la pente |
| 9 | Charges longues et instables *(optionnel)* | Gabarit d'une charge de 4,2 m, conduite douce avec une charge haute non filmée |
| 10 | Pratique libre | Toutes les règles sont surveillées ; panneau « Situation » : remorque retenue, non retenue ou absente, charges longue ou instable, piétons |

### Procédures guidées (optionnelles, notées sur 100)

L'élève remet les étapes dans le bon ordre, devant le poste 3D correspondant (coin nord-ouest de l'entrepôt), et doit éviter les gestes dangereux proposés parmi les choix. Une étape hors séquence coûte 5 points ; un geste dangereux coûte 15 points et entraîne la reprise.

| Procédure | Poste 3D | Points clés |
|-----------|----------|-------------|
| Changement de la bouteille de propane | Cage d'entreposage ventilée, affiches, extincteur | Robinet fermé et moteur qui s'arrête, gants et lunettes, raccord serré à la main, goupille de positionnement, fuite à l'eau savonneuse |
| Recharge de la batterie | Chargeur, batterie de traction, douche oculaire | ÉPI contre l'acide, capot ouvert (hydrogène), chargeur arrêté avant de brancher ou débrancher, eau distillée après la charge |
| Levage de personnes | Plateforme de travail sur les fourches | Plateforme approuvée et verrouillée, harnais, zone délimitée, cariste aux commandes, aucun déplacement en hauteur |
| Utilisation d'un accessoire | Râtelier (rallonges, déplaceur latéral, potence) | Accessoire approuvé, plaque de capacité résiduelle, inspection, goupille de retenue, règles 150 % / 60 % des rallonges |

**Avant chaque exercice : inspection avant utilisation** (désactivable). L'élève parcourt 13 points de vérification. Dans environ la moitié des cas, une défectuosité est cachée parmi eux : fourche fissurée, fuite, klaxon, freins, ceinture, etc. Si l'élève ne la détecte pas, il est pénalisé.

**Règles surveillées en continu :**

- ceinture ;
- vitesse (8 km/h) ;
- vitesse près des piétons ;
- klaxon et vitesse aux intersections ;
- circulation dans l'allée piétonne ;
- hauteur des fourches en déplacement ;
- levée en roulant ;
- inclinaison de la charge ;
- chocs (palettier, structures, charges, cônes) ;
- surcharge ;
- palette mal engagée ;
- stabilité en virage ;
- quai : entrée dans une remorque non retenue, remorque qui avance sous l'effet du freinage, vitesse dans la remorque ;
- pente : charge en aval, fourches vers le haut à vide, virage dans la pente, vitesse ;
- charge instable : manœuvre trop brusque.

Les fautes critiques entraînent l'échec : **renverser le chariot**, **heurter un piéton**, **faire tomber la charge**, **basculer vers l'avant** et **tomber du quai**.

**Physique :**

- direction par les roues arrière ;
- stabilité latérale qui dépend de la vitesse, du virage, de la hauteur et de la masse de la charge ;
- capacité de 2000 kg jusqu'à 3,0 m, puis 1200 kg au-delà ;
- prise de palette réaliste : les fourches doivent être à plat, alignées et engagées à fond.

### Démonstrations automatisées de situations dangereuses

Chaque scénario montre la **mauvaise pratique**, puis la **bonne pratique**, et se termine par une fiche « À retenir » :

1. Renversement latéral en virage. Le cariste, sans ceinture, est éjecté.
2. Piéton dans un angle mort à l'intersection, sans klaxon.
3. Freinage brusque avec une charge haute : la charge tombe.
4. Surcharge : le chariot bascule vers l'avant.
5. Marche arrière sans regarder.
6. Remorque qui part du quai : la retenue n'est pas engagée, le camion démarre et le chariot tombe entre le quai et la remorque.

Ces scénarios s'inspirent de types d'accidents décrits dans des rapports d'enquête de la CNESST.

### Théorie, quiz et suivi

- Notions : cadre légal québécois, stabilité, circulation, barème complet.
- Quiz de 10 questions tirées au hasard parmi 15, avec explications.
- Rapport imprimable après chaque exercice, avec les signatures de l'élève et de l'instructeur.
- **Suivi des résultats sans serveur** : comme le simulateur est une simple page (GitHub Pages), rien n'est enregistré en ligne. Chaque élève **exporte son dossier de suivi** (fichier `.json`) à la fin de la séance et le **réimporte** à la séance suivante, sur n'importe quel poste, pour cumuler ses essais. Un rappel s'affiche après chaque activité, et le navigateur avertit si l'on ferme la page avec des résultats non exportés.
- **Poste partagé** (élèves à tour de rôle sur le téléviseur de la classe) : chaque élève inscrit son nom ou clique « 👥 Changer d'élève » ; l'Espace enseignant affiche directement tous les élèves enregistrés sur le poste, et une sauvegarde du poste regroupe tous leurs dossiers dans un seul fichier.
- **Espace enseignant** : import des dossiers de toute la classe, tableau de progression (exercices réussis, quiz, démonstrations vues, nombre d'essais), rapport imprimable par élève, exports CSV (synthèse et détail). Une empreinte détecte les fichiers modifiés à la main (vérification simple, non infaillible).
- Réglages : seuil de réussite (75 par défaut), qualité graphique, commandes tactiles.

## Pupitre de commande physique (projet d'atelier)

Le dossier [`pupitre/`](pupitre/) contient tout ce qu'il faut pour fabriquer un vrai poste de conduite qui remplace la manette :
- [`pupitre/cahier-des-charges-pupitre.pdf`](pupitre/cahier-des-charges-pupitre.pdf) : **cahier des charges en PDF**, prêt à imprimer. ⚠ Version du 1er décembre 2026, **à régénérer une fois le projet plus avancé** (voir [`pupitre/A_FAIRE.md`](pupitre/A_FAIRE.md)) ;
- [`pupitre/README.md`](pupitre/README.md) : **cahier des charges** (commandes, électronique, mécanique, plan de réalisation par programme, essais, sécurité) ;
- [`pupitre/liste-des-pieces-pupitre.xlsx`](pupitre/liste-des-pieces-pupitre.xlsx) : **liste des pièces en Excel** (budget avec taxes, suivi des achats) ;
- [`pupitre/nomenclature.csv`](pupitre/nomenclature.csv) : la même liste au format CSV ;
- [`pupitre/firmware/pupitre_chariot/`](pupitre/firmware/pupitre_chariot/) : **micrologiciel ESP32-S3** (USB natif, vu comme une manette sans pilote).

Dans le simulateur : **Commandes et réglages → Pupitre de commande physique** (détection, moniteur en direct, assignation et calibration).

## Commandes

| Action | Clavier | Manette |
|--------|---------|---------|
| Avancer / reculer | W / S (ou flèches) | Gâchettes droite / gauche |
| Diriger | A / D | Stick gauche |
| Frein | Espace | B |
| Lever / descendre | R / F (Maj : mode précis) | Stick droit ↕ |
| Incliner arrière / avant | T / G | Stick droit ↔ |
| Klaxon | H | A |
| Regarder derrière | V (maintenir) | LB |
| Ceinture / moteur / frein de stationnement | B / E / P | X / Back / RB |
| Caméra (cabine, extérieure, fourches, dessus) | C | Y |
| Pause | Échap | Start |
| Menus (naviguer · valider · retour · onglets) | Souris | Croix ou stick · A · B · LB/RB |

Pendant la conduite, une carte « Commandes » (touche **Tab** ou bouton 🎮) rappelle toutes les touches et s’illumine quand on appuie dessus ; elle s’dapte automatiquement à la manette si elle est branchée.

Sur tablette et téléphone, un joystick et des boutons à l'écran s'affichent automatiquement.

## Développement

Le code source se trouve dans `src/`. Il utilise des modules ES et Three.js. Le paquet `app/simulateur.js` est généré et **versionné**, pour que `index.html` fonctionne directement.

```bash
npm install
```

```bash
npm run build
```

| Fichier | Rôle |
|---------|------|
| `src/world.js` | Entrepôt, palettiers, zones, palettes, piétons |
| `src/forklift.js` | Modèle 3D, physique, collisions, prise et dépose des palettes, stabilité |
| `src/rules.js` | Règles de sécurité et barème |
| `src/exercises.js` | Exercices et étapes |
| `src/demos.js` | Démonstrations scénarisées |
| `src/data.js` | Inspection, quiz, notions théoriques |
| `src/main.js` | Interface, caméras, boucle de jeu, rapports |

Pour ajouter un exercice, ajoutez un objet à `EXERCISES` dans `src/exercises.js`. Il comprend une fonction `setup()` et une liste d'étapes, chacune avec une fonction `check()`. Lancez ensuite `npm run build`.

## Historique des versions

- **1.12.0** : fenêtre « Qui es-tu ? » au démarrage et à chaque changement d'élève (nom pour enregistrer sa progression, ou « Continuer sans nom » ; Entrée pour valider) ; page d'accueil allégée en écrans successifs illustrés (découvrir, dangers, s'exercer, progression), guide détaillé dans une section repliable ; menus et fenêtres opaques (la 3D ne gêne plus la lecture) ; procédures guidées accessibles sans nom.
- **1.11.0** : poste partagé par plusieurs élèves (téléviseur de la classe) — bouton « 👥 Changer d'élève », rappel « Élève : … — Pas toi ? » au début de chaque activité notée ; Espace enseignant « élèves enregistrés sur ce poste » (tableau, rapports, CSV sans export ni import) ; sauvegarde de tout le poste en un seul fichier, restaurable sur ce poste ou importable avec les dossiers remis par les élèves.
- **1.10.0** : interface pensée pour le téléviseur interactif 16:9 — thème clair par défaut (thème sombre en option), menu en barre latérale avec contenu large sur plusieurs colonnes (beaucoup moins de défilement), réglage « Taille de l'interface » (automatique, grande, très grande), bouton plein écran ; entrepôt plus lumineux avec luminaires. Modèle 3D : protège-conducteur et siège retravaillés, volant perpendiculaire à la colonne, clé qui tourne sur son axe, inverseur de marche visible, cariste avec jambes et bras articulés (mains sur la molette et le levier), piétons avec bras, essieu directeur arrière (fusées, biellettes, vérin) et géométrie d'Ackermann. Physique : palette posée exactement sur les fourches (plus de fourche à travers le bois), dépose avec fourches inclinées (la palette pivote sur un bord), renversement qui s'arrête sur la première pièce touchant le sol, cariste sans ceinture éjecté lors d'un choc ou d'un renversement (nouvelle faute critique). Démos : caméras qui montrent l'action et le résultat. Exploration : transparence seulement de près, sans clignotement.
- **1.9.1** : logos du Pavillon de l'Avenir et du Centre de services scolaire de Kamouraska–Rivière-du-Loup dans le menu principal, le tableau de bord de conduite et les rapports imprimables (version foncée du logo du Pavillon à l'impression) ; logo du Pavillon sur le chariot 3D (tableau de bord et flancs du châssis, intégré au bundle via `--loader:.png=dataurl` pour fonctionner en `file://`). Fichiers dans `assets/` et `src/decal-*.png`.
- **1.9.0** : quai de chargement avec remorque (retenue et voyants, niveleur, remorque qui avance si elle n'est pas retenue, chute possible entre le quai et la remorque) ; rampe de 7,5 % et plateforme, le chariot suit le sol (gravité dans la pente) ; nouveaux exercices optionnels 7 (quai), 8 (pente) et 9 (charges longues et instables) ; démonstration « Remorque qui part du quai » ; procédures guidées (propane, batterie, levage de personnes, accessoires) avec postes 3D ; panneau « Situation » en pratique libre ; nouvelles règles surveillées, théorie et questions de quiz.

- **1.8.0** : finition du modèle 3D (bonbonne sur berceau avec sangles, essieu avant et fixations du mât, jantes, volant à branches, console des leviers, supports du frein à main, de la poignée et du marchepied, siège détaillé, pédales striées, clé, alarme, projecteurs du point bleu, goupilles des fourches) ; exploration 3D : pièces qui masquent la vue rendues transparentes, pièce centrée dans la zone libre, vues revues pour les 34 pièces ; nouvelle activité notée « Identifier les pièces » enregistrée dans le dossier de suivi.
- **1.7.0** : physique réaliste de la stabilité : centre de gravité combiné, triangle de stabilité, renversement latéral et basculement avant calculés (moments, inertie de rotation, point de non-retour), glissement de la charge par frottement, chute de la charge en corps rigide (gravité, rebonds, frottement) ; adhérence des pneus ; indicateur chiffré dans le tableau de bord ; calculateur de stabilité dans l'onglet Théorie ; nouvelles fautes critiques « chute de la charge » et « basculement vers l'avant ».
- **1.6.1** : pédales corrigées (charnière au talon, plaque inclinée vers l'avant, bascule vers l'avant quand on appuie).
- **1.6.0** : prise en charge d'un pupitre de commande physique (ESP32-S3 vu comme manette USB) : détection, moniteur en direct, assignation, calibration, commandes à position fixe (clé, ceinture, frein à main), inverseur AV/N/AR, navigation des menus ; dossier `pupitre/` (cahier des charges, nomenclature, micrologiciel).
- **1.5.1** : « À propos et guide » devient la page d'accueil, avec un encadré demandant à l'élève d'inscrire son nom pour pouvoir transmettre une preuve de ses résultats.
- **1.5.0** : dossier de suivi de l'élève (export / réimport d'un fichier .json pour cumuler les essais d'une séance à l'autre), rapport de progression imprimable, espace enseignant (import des dossiers de la classe, tableau, exports CSV), onglet « À propos et guide ».
- **1.4.1** : vérins d'inclinaison reliés au châssis et au mât, animés avec l'inclinaison.
- **1.4.0** : section « Découvrir le chariot » (nomenclature et exploration 3D), pédales et commandes animées dans la cabine, numéro de version.
- **1.3.0** : démonstrations avec plan d'introduction, ralenti et reprise au ralenti.
- **1.2.0** : navigation des menus à la manette, titres et légende sur les panneaux de l'interface.
- **1.1.0** : carte des commandes pendant la conduite.
- **1.0.0** : première version (exercices, inspection, règles, démonstrations, quiz, rapport).
