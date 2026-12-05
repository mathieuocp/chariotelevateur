# Formation : conduite sécuritaire du chariot élévateur

Formation complète pour les caristes en centre de formation professionnelle, construite autour d'un **simulateur 3D**.
Elle se présente en classe sur un téléviseur interactif, avec narration vocale, et fonctionne dans un navigateur, sans installation ni serveur. Entièrement en français.

> ⚠️ **Outil d'apprentissage complémentaire.** Il ne remplace pas la formation théorique et la pratique supervisée exigées par l'article 256.3 du RSST, ni l'évaluation de l'instructeur. Le contenu s'inspire du RSST (art. 256 à 256.3), de la norme CSA B335-15 et des publications de la CNESST. **L'instructeur doit le valider** avec la politique de son établissement et les textes officiels.
>
> Ce document de formation a été élaboré à l'aide de l'intelligence artificielle.

## Lancer le simulateur

- **Le plus simple :** double-cliquez sur `index.html`. Il s'ouvre dans Chrome, Edge ou Firefox, même hors ligne.
- **Sur le Web :** activez GitHub Pages (Settings → Pages → branche `main`, dossier `/`). Le simulateur est alors accessible depuis les postes, les tablettes et les téléphones.
- **Serveur local** (facultatif) :

  ```bash
  npm run serve
  ```

Le navigateur doit prendre en charge WebGL.

Version actuelle : **1.49.8**. Elle s'affiche en petit sous « Formation Chariot élévateur », en haut de la barre de navigation, dans la fenêtre de pause et dans le mode « Découvrir le chariot ». Elle est définie dans `src/version.js` (à garder identique à `package.json` et au paramètre `?v=` des liens vers `app/style.css` et `app/simulateur.js` dans `index.html`, qui force les navigateurs à recharger les fichiers à chaque nouvelle version).

## Animer la formation (guide de l'animateur)

La formation suit **6 étapes**, toujours dans le même ordre. Chaque page annonce son **objectif** et la voix la présente ; on passe d'une étape à l'autre par le **menu de gauche** (numéros 1 à 6, cochés une fois vus).

| Étape | Objectif | Durée suggérée | Comment l'animer |
|---|---|---|---|
| Accueil | Situer la formation | 5 min | **▶ Visite guidée** : la voix présente toute la formation, étape par étape (⏭ Passer, ⏹ Arrêter dans le menu de gauche). |
| 1. Sécurité | Reconnaître les dangers | 30–45 min | Une vignette à la fois ; laisser décrire l'image avant d'écouter. Les vignettes vues se cochent ✔. **Quiz de l'étape** à la fin. |
| 2. Le chariot | Connaître ses pièces | 20–30 min | Faire nommer la pièce allumée ; insister sur les 15 pièces essentielles ★. **Quiz de l'étape**. |
| 3. Démonstrations | Comprendre les accidents | 30 min | Avant chaque film : « que va-t-il se passer ? ». Après : « quel geste l'aurait évité ? ». **Quiz de l'étape**. |
| 4. Quiz | Réviser l'ensemble | 15–20 min | **Révision générale** : réponse individuelle, discussion en groupe, puis la bonne réponse. Objectif atteint à 80 %. Rien n'est enregistré. |
| 5. Conduite | Appliquer les règles | selon le groupe | Montrer d'abord **Ce qui est évalué** ; inspection avant utilisation, puis parcours du plus simple au plus avancé ; commenter le bilan ensemble. |
| 6. Synthèse | Se préparer au vrai chariot | 10–15 min | Les 10 règles d'or (images déjà vues), « Suis-je prêt ? » (revoir au besoin), puis la suite : pratique supervisée, évaluation, autorisation de l'employeur, recyclage. |

Le guide de séance est aussi dans la page **Outils** de la formation. Conseils : passer en plein écran (bouton en haut à droite) ; le bouton **🔊 Narration** coupe ou rétablit la voix partout ; la voix ne démarre qu'après un premier clic (règle des navigateurs).

Principes pédagogiques appliqués : les 9 événements d'apprentissage de Gagné (attention, objectif, rappel, présentation, guidage, pratique, rétroaction, évaluation, transfert), les principes de Merrill (partir de situations réelles, démontrer, appliquer, intégrer) et ceux de Mayer pour le multimédia (image et voix plutôt que texte à lire, segments courts, ton direct). Texte lisible du fond de la classe, typographie de l'OQLF, accessibilité WCAG 2.2 AA.

## Contenu

Le simulateur est pensé comme un **outil de présentation pour l'enseignant**, projeté en classe : présenter les pièces du chariot, les règles de sécurité, les manœuvres de base et les dangers. Il n'y a **aucun suivi des élèves** : pas de nom à inscrire, aucun résultat enregistré ni exporté. Le menu suit l'**ordre d'apprentissage** dans une barre latérale : Accueil, 1. Sécurité (les règles), 2. Le chariot (ouvre directement le chariot en 3D, seul sans l'entrepôt, avec la liste des pièces regroupées par partie), 3. Démonstrations (manœuvres dangereuses), 4. Quiz (un quiz par section : Sécurité, Le chariot, Démonstrations), 5. Conduite (parcours et procédures), puis Réglages.

### Le chariot

- Section « Le chariot » : qu'est-ce qu'un chariot élévateur, et les 34 pièces classées par famille (un clic ouvre la pièce en 3D).
- Quiz en classe « Identifier les pièces » : 10 pièces mises en évidence, à nommer ensemble ; affiché en grand, rien n'est enregistré.
- Exploration 3D pièce par pièce : la pièce est mise en évidence (contour et teinte lumineuse) et nommée, la caméra se place dessus, et sa fiche s'ouvre sous son nom, dans la liste : à quoi elle sert et la règle de sécurité associée.
- Animations : pédales qui s'enfoncent, leviers, montée des fourches, inclinaison du mât, roues arrière qui pivotent, klaxon, gyrophare, alarme de recul, point bleu.

### Parcours de base (5 manœuvres essentielles)

Les grilles d'évaluation pratique (CSA B335 et fiches des ASP au Québec, CACES R489, RTITB) reprennent
toujours les mêmes manœuvres. Le parcours de base les présente dans l'ordre, de la plus simple à la plus
complète. Les exercices 1 à 4 se font sur le terrain extérieur : beaucoup d'espace, aucun piéton, guidage
au sol. Les fautes mineures s'affichent comme des conseils ; les fautes graves sont notées.

| # | Exercice | Lieu | Compétences |
|---|----------|------|-------------|
| 1 | Première palette | Terrain | Prendre la palette droit devant, la transporter basse, la déposer dans un carré de 4 m × 4 m |
| 2 | Reculer et tourner avec la charge | Terrain | Marche arrière avec charge en regardant derrière (V), virage lent, dépose dans une zone de 4,5 m × 5,5 m |
| 3 | Premier palettier | Terrain | Palettier d'une travée (lisses à 1,2 m) : arrêt à la ligne blanche, levée à l'arrêt, dépose sur les lisses, fourches redescendues |
| 4 | Charger un camion | Terrain | Camion à plateau (1,3 m) chargé par le côté : approche perpendiculaire, levée à l'arrêt, dépose, recul |
| 5 | Ranger dans l'entrepôt | Entrepôt | Allée piétonne traversée à angle droit, klaxon, virage à 90° dans l'allée large, dépose au sol en A3, stationnement |

### Exercices avancés (notés sur 100)

| # | Exercice | Compétences |
|---|----------|-------------|
| 1 | Prise en main et circulation | Démarrage, direction par les roues arrière, klaxon aux intersections, stationnement |
| 2 | Slalom avant et arrière | Gabarit, marche arrière en regardant derrière |
| 3 | Manutention au sol | Approche, engagement des fourches, transport charge basse, dépose |
| 4 | Gerbage en palettier (1,5 m) | Levée à l'arrêt, dépose sur les lisses (allée large, 5,8 m) |
| 5 | Dégerbage et chargement du camion | Retrait d'une palette du palettier, chargement d'un plateau |
| 6 | Plaque de capacité et charge lourde | Lecture de la plaque, choix de la charge admissible à 3,0 m |
| 7 | Quai de chargement et remorque *(optionnel)* | Retenue de remorque et voyants, niveleur de quai, chargement d'une remorque, ordre de libération du quai |
| 8 | Pente et rampe *(optionnel)* | Charge en amont, montée en marche avant et descente en marche arrière avec charge, aucun virage dans la pente |
| 9 | Charges longues et instables *(optionnel)* | Gabarit d'une charge de 4,2 m, conduite douce avec une charge haute non filmée |
| 10 | Allée étroite (4,4 m) | Virage à 90° dans une allée de 4,4 m, dépose au niveau 2, sortie en marche arrière |
| 11 | Palettes hors standard | Positionneur de fourches (3e levier) : écarter pour une palette large de 1,4 m, rapprocher pour une palette étroite de 0,7 m, réglage à vide |
| 12 | Conduite libre | Toutes les règles sont surveillées ; panneau « Situation » : remorque retenue, non retenue ou absente, charges longue ou instable, piétons, type de plancher |
| 13 | Types de plancher | Époxy lustré et poussiéreux (adhérence faible : arrêt sans faire glisser les roues), carrelage à joints (vibrations), béton usé et inégal (dévers, transport de charge lent) |
| 14 | Terrain d'essai | Terrain extérieur, sans palettier ni piéton, sans points retirés (les règles s'affichent comme conseils) : ligne en huit, slalom, demi-tour, piste de freinage (afficheur « Votre vitesse », mesure de la distance d'arrêt à la ligne rouge), charge de 1 100 kg pour voir le transfert de masse ; bande au sol devant le chariot : distance d'arrêt à la vitesse actuelle (1 s de réaction + freinage) |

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

Lecteur de démonstration (comme un lecteur vidéo) : ⏮ retour au début (deux fois : démonstration précédente), ⏪ / ⏩ reculer / avancer de 5 s (flèches gauche / droite), ⏯ lecture / pause (Espace), ⏭ démonstration suivante. La barre de temps est divisée en passages colorés (mauvaise pratique, ralenti, bonne pratique) et la mention du passage en cours s'affiche à côté de la légende. Narration, son du moteur et volume sont regroupés à droite. Pendant le film, un grand compteur de vitesse s'allume en rouge quand le chariot tourne trop vite (plus de 5 km/h), et le panneau « Point clé » montre en direct ce qui rend la conduite sécuritaire (vitesse en virage, hauteur de la charge, ceinture, klaxon, masse et capacité, regard en reculant, retenue de remorque).

### Sécurité (théorie et quiz)

- Notions en sections repliables : cadre légal québécois, stabilité, circulation, quai, pentes, charges particulières, règles surveillées, calculateur de stabilité.
- Quiz en classe de 10 questions tirées au hasard, avec explications, affiché en grand ; résultat de la classe à la fin, rien n'est enregistré.
- Bilan à l'écran après chaque parcours (score et erreurs expliquées), sans nom ni impression.
- Plan de l'entrepôt pendant les parcours : la **prochaine destination** de l'étape en cours (palette à prendre, zone de dépôt, emplacement du palettier, point de passage, stationnement) est indiquée par une cible bleue et une ligne pointillée depuis le chariot.
- Réglages : seuil de réussite des parcours (75 par défaut), qualité graphique, commandes tactiles.

## Pupitre de commande physique (projet d'atelier)

Le dossier [`pupitre/`](pupitre/) contient tout ce qu'il faut pour fabriquer un vrai poste de conduite qui remplace la manette :
- [`pupitre/cahier-des-charges-pupitre.pdf`](pupitre/cahier-des-charges-pupitre.pdf) : **cahier des charges en PDF**, prêt à imprimer. ⚠ Version du 1er décembre 2026, **à régénérer une fois le projet plus avancé** (voir [`pupitre/A_FAIRE.md`](pupitre/A_FAIRE.md)) ;
- [`pupitre/README.md`](pupitre/README.md) : **cahier des charges** (commandes, électronique, mécanique, plan de réalisation par programme, essais, sécurité) ;
- [`pupitre/liste-des-pieces-pupitre.xlsx`](pupitre/liste-des-pieces-pupitre.xlsx) : **liste des pièces en Excel** (budget avec taxes, suivi des achats) ;
- [`pupitre/nomenclature.csv`](pupitre/nomenclature.csv) : la même liste au format CSV ;
- [`pupitre/firmware/pupitre_chariot/`](pupitre/firmware/pupitre_chariot/) : **micrologiciel ESP32-S3** (USB natif, vu comme une manette sans pilote).

Dans le simulateur : **Commandes et réglages → Pupitre de commande physique** (détection, moniteur en direct, assignation et calibration).

## Conduite en réalité virtuelle (Meta Quest 3)

Dans le navigateur du casque (Meta Quest Browser), ouvrez l'adresse du simulateur, choisissez un parcours de la section Conduite, puis **« 🥽 Conduire en réalité virtuelle »** sur la fiche du parcours (le bouton n'apparaît que sur un appareil compatible WebXR). Restez **assis** : la vue démarre à la place du cariste ; recentrez-la au besoin avec le bouton Meta (appui long).

| Manette gauche | | Manette droite | |
|---|---|---|---|
| Manche | avancer / reculer, diriger | Manche vers vous / vers l'avant | lever / descendre les fourches |
| Gâchette | freiner | Manche à droite / à gauche | incliner le mât vers l'arrière / l'avant |
| Poignée | frein de stationnement | Gâchette ou A | klaxon |
| X | ceinture | Poignée | mode précis |
| Y | moteur | Clic du manche | niveleur de quai |
| Clic du manche | retenue de remorque | | |
| | | B maintenu + manche à gauche / à droite | écarter / rapprocher les fourches |

Un panneau au-dessus du tableau de bord affiche la vitesse, le sens de marche, les fourches, la consigne, le score et les alertes. En fin de parcours, on sort de la réalité virtuelle pour voir le bilan. Conseil : commencez par de courtes séances, à basse vitesse (risque de mal des transports).

## Narration préenregistrée

Les phrases dites par la voix sont des fichiers MP3 dans `assets/voix/` (un fichier par phrase, nommé par une clé calculée à partir du texte).

- **Voix :** Microsoft fr-CA Sylvie (voix neuronale gratuite, accent du Québec), vitesse 1,1, MP3 mono 48 kbit/s.
- **Mise à jour automatique :** à chaque modification du contenu (`src/`) envoyée sur `main`, le flux GitHub Actions `.github/workflows/narration.yml` extrait toutes les phrases (`tools/narration-texts.mjs`), génère les enregistrements nouveaux ou modifiés, supprime ceux qui ne servent plus (`tools/gen-voices.py`) et les ajoute au dépôt. On peut aussi le lancer à la main : onglet **Actions → Narration (enregistrements) → Run workflow**.
- **Secours :** une phrase pas encore enregistrée est lue par la voix de l'ordinateur.
- **Nouvelle phrase dite par la voix :** l'ajouter dans `src/course.js` (ou dans le contenu existant) et dans la liste de `tools/narration-texts.mjs` si elle vient d'ailleurs.
- **Réglages :** dans **Outils**, narration des diapositives et des pages (désactivée par défaut) et narration des démonstrations, vitesse et **voix du narrateur** : femme (Sylvie, `assets/voix/`), homme (Antoine, `assets/voix/homme/`), neutre (Sylvie plus grave, `assets/voix/neutre/`) ou voix de l'ordinateur.

## Télécommande sur téléphone

Dans **Outils de l'animateur**, section **Télécommande (téléphone)** :

1. Touchez **Afficher le code QR**.
2. Balayez le code QR avec l'appareil photo du téléphone.
3. Le téléviseur affiche un code à 4 chiffres. Vérifiez que le téléphone affiche le même code, puis touchez **Accepter**.

Le téléphone commande alors :
- les diapositives (précédente, suivante);
- la narration (lecture, pause, parties, volume, couper);
- la taille du texte;
- les sections;
- un pointeur, avec un pavé tactile : glisser pour déplacer le pointeur, toucher pour cliquer, glisser à 2 doigts pour faire défiler.

**Sécurité :**
- Le code QR ne sert qu'une fois.
- Une seule télécommande peut être connectée à la fois.
- Chaque nouvelle connexion demande l'accord de l'animateur, sur le téléviseur.
- **Déconnecter** oublie le téléphone. **Nouveau code** change l'identifiant et la clé.

**Liaison :** le téléphone et le téléviseur communiquent en direct (WebRTC, bibliothèque PeerJS). Seul le premier contact passe par le serveur public de PeerJS, qui reçoit seulement des identifiants tirés au hasard. Il faut une connexion Internet. Un réseau qui bloque WebRTC peut empêcher la liaison.

## Projets pour plus tard

Idées notées pour des versions futures (rien n'est commencé) :

- **Pupitre de commande physique** : poste de conduite réel (volant, pédales, leviers) branché comme une manette ; voir la section précédente et le dossier [`pupitre/`](pupitre/).
- **Casque de réalité virtuelle** : conduite en immersion (WebXR), vue depuis le siège, mains sur les leviers.
- **Souris** : étendre les commandes cliquables (inverseur de marche, pédales, regard par le rétroviseur).

## Commandes

| Action | Clavier | Manette |
|--------|---------|---------|
| Avancer / reculer | W / S (ou flèches) | Gâchettes droite / gauche |
| Diriger | A / D | Manche gauche |
| Frein | Espace | Bouton B (rond) |
| Lever / descendre | R / F (Maj : mode précis) | Manche droit : tirer vers soi = lever, pousser = descendre |
| Incliner arrière / avant | T / G | Manche droit : à droite = arrière, à gauche = avant |
| Écarter / rapprocher les fourches (positionneur) | Y / U | Pavé directionnel ← / → |
| Klaxon | H | Bouton A (croix) |
| Regarder derrière | V (maintenir) | Bouton supérieur gauche (LB · L1) |
| Ceinture / moteur / frein de stationnement | B / E / P | Bouton supérieur droit (RB · R1) / bouton Affichage ⧉ / bouton X (carré) |
| Caméra (accompagnée, cabine, fourches, dessus) | C | Bouton Y (triangle) |
| Où suis-je ? (vue d'ensemble du chariot et de la cible) | O | Manche gauche enfoncé (L3) |
| Faire le tour du chariot avec la caméra | L | Manche droit enfoncé (R3) |
| Tourner autour du chariot (vues Accompagnée et Dessus) | Glisser la souris (un doigt sur écran tactile) | — |
| Caméra plus proche / plus loin (vues Accompagnée et Dessus) | Molette (pincer sur écran tactile) | Pavé directionnel ↑ / ↓ (au poste du quai : niveleur / retenue) |
| Pause | Échap | Bouton Menu ☰ (Options) |
| Menus (naviguer · valider · retour · sections) | Souris | Pavé directionnel ou manche · bouton A · bouton B · boutons supérieurs |
| Clé, klaxon, frein de stationnement, ceinture | Clic sur la pièce, en cabine | — |
| Leviers de levée, d'inclinaison et du positionneur | Glisser le levier (vers soi = tirer) ou molette dessus | — |

Pendant la conduite, le panneau « Commandes » rappelle toutes les touches et s’illumine quand on appuie dessus ; il s’adapte automatiquement à la manette si elle est branchée. Comme tous les panneaux de conduite, il se replie ou se déplie par son titre (▾ / ▸) ou avec la touche de **tabulation** (Tab ↹).

Sur tablette et téléphone, un poste de conduite tactile s'affiche automatiquement : volant à tourner du doigt (à gauche), boutons, trois leviers (rouge = levée, bleu = inclinaison, vert = positionneur ; tirer vers soi = lever), inverseur AV / N / AR, pédale de frein et accélérateur (à droite). Sur téléphone, la conduite se fait à l'horizontale.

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
| `src/main.js` | Interface, caméras, boucle de jeu, bilans |

Pour ajouter un exercice, ajoutez un objet à `EXERCISES` dans `src/exercises.js`. Il comprend une fonction `setup()` et une liste d'étapes, chacune avec une fonction `check()`. Lancez ensuite `npm run build`.

## Vérifier l'interface

Après une modification de l'interface : `npm run build`, puis `npm run test:interface`. Le test ouvre le simulateur dans Chromium (Playwright) en conduite (avec notifications et avertissement), en démonstration, en procédure guidée et dans la vue 3D du chariot, sur 5 tailles d'écran (de 1280×720 au téléviseur 2560×1440) et sur 3 iPad émulés (tactile, à l'horizontale et à la verticale), et signale tout panneau qui en touche ou en chevauche un autre (écart minimal de 6 px).

## Historique des versions

### Non publié

- **Caméra de conduite** : nouvelle vue **Accompagnée**, la vue de départ (le bouton Caméra ou la touche C passe ensuite à Cabine, Fourches et Dessus ; la vue choisie reste pour les exercices suivants). La caméra suit le chariot par derrière, en hauteur. Plus le chariot roule vite, plus elle s'éloigne. En marche arrière, elle reste derrière le chariot et montre la zone où il recule. Près d'une palette, d'un palettier ou du lieu de dépôt, et fourches levées, elle descend de trois quarts sur le côté, à la hauteur des fourches : on voit la hauteur des fourches par rapport à la palette ou à la lisse. Elle évite les palettiers et les murs qui cachent le chariot et reste sous les luminaires. Glisser sur la vue 3D (souris ou un doigt) tourne autour du chariot ; molette ou pincer : zoom ; après 4 s, la caméra revient derrière le chariot. Au départ d'un exercice, une vue du haut montre le chariot (« Vous ») et la cible, puis la caméra se place (toute commande l'abrège). Boutons **Où suis-je ?** (O, manche gauche enfoncé L3 : vue d'ensemble du chariot et de la cible) et **Tour** (L, manche droit enfoncé R3 : la caméra fait le tour du chariot). Distance à la cible affichée dans la vue 3D (« P2 · 6 m »), désactivable dans Outils.

- **Parcours de base** : 5 exercices simples, notés, avant les autres défis (« Exercices avancés »). Ils suivent les 5 manœuvres que les grilles d'évaluation pratique demandent le plus souvent (CSA B335 et ASP, CACES R489, RTITB) : 1 prendre et déposer une palette au sol ; 2 reculer et tourner avec la charge ; 3 poser une palette sur un palettier ; 4 charger un camion par le côté ; 5 circuler et ranger dans l'entrepôt, puis stationner. Les 4 premiers se font sur le terrain extérieur, qui a maintenant un palettier d'une travée (lisses à 1,2 m) et un camion à plateau : beaucoup d'espace, aucun piéton, grandes zones de dépôt, guidage au sol jusqu'aux lisses et au plateau. Une seule étape pour préparer le chariot et une seule pour le laisser en sécurité ; les fautes mineures s'affichent comme des conseils, les fautes graves sont notées. La carte « Conduite libre » n'est plus présentée comme le point de départ : son surtitre devient « Sans consigne ».

- **1.86.0** : téléphone (iPhone et Android, portrait et paysage) : nouvelle navigation au style des applications iOS. Plus de défilement de côté : la zone de la page défilait à l'horizontale dès qu'un élément dépassait (boutons et tableau du pupitre dans les Outils, glissement des fiches Sécurité) ; la page ne défile plus qu'à la verticale et l'audit mobile échoue maintenant si une page ou une zone défile de côté. Barre du haut mince : titre de la section et « Étape n sur 4 », fine barre de progression, bouton du narrateur (un toucher) et bouton ⋯. Le grand titre de la page s'affiche d'abord ; il passe dans la barre du haut au défilement. Toucher le titre de la barre = retour en haut de la page. Barre d'onglets en bas : Accueil, Cours (feuille « Parcours de formation » avec les étapes vues ✔ et l'étape affichée), Le chariot, Pratique, Plus (outils et réglages) ; elle disparaît en conduite, en démonstration, dans les quiz et les fenêtres. Bouton ⋯ : feuille d'options (narration, texte de la narration, taille du texte, mode En classe / Individuel, réglages et aide). Les feuilles se ferment en les glissant vers le bas, par le fond ou avec Échap. Fiches Sécurité : la fiche suit le doigt, revient en place si le geste est court, résistance à la première et à la dernière fiche (les bords de l'écran restent au geste « retour » de Safari). Allure plus légère : texte à 100 %, cartes blanches à coins arrondis et ombre douce, filets fins, bouton principal marine plein, boutons d'au moins 44 px. Commande de la narration : un seul groupe de boutons (précédente, lecture / pause, suivante, arrêt), toujours en haut à droite : barre d'outils du menu, coin supérieur droit dans la vue 3D, les quiz et les fenêtres, barre du haut sur téléphone ; la barre flottante du bas est retirée. Nouveau test `npm run test:narration`. Icônes : une seule famille au trait (symboles `i-…` en tête de `index.html`, `icon()` dans `src/icons.js`) pour lecture, pause, précédente, suivante, arrêt, volume, texte, réglages, fermer, retour, caméra, plein écran, menu, ⋯, coche, aide ; le narrateur devient une icône au trait (tête et ondes). Simulateur : seules les fautes graves retirent des points ; les autres règles donnent un conseil, affiché une seule fois par parcours (les répétitions sont comptées dans le bilan). L'ordinateur, le téléviseur et l'iPad gardent le menu de gauche et la barre d'outils. Bouton Précédent du navigateur (et geste de retour de l'iPhone) : il ferme le quiz, la démonstration, la procédure, le quiz des pièces ou la feuille ouverte, ou revient à la section précédente, au lieu de quitter la formation ; en conduite, il met en pause. La section est dans l'adresse (#theory…) : un rechargement y revient. Clavier hors de la conduite : Tab, Espace, flèches et PageUp / PageDown gardent leur rôle normal ; la touche M ne coupe plus le son dans les menus. A+ / A− : la diapositive de Sécurité est réajustée ; avec un grand texte, elle s'empile et la page défile (le texte n'est plus coupé). Barre du haut sur iPad et fenêtre étroite : avec la narration, elle cache d'abord la vitesse et le volume, puis la taille du texte, et le titre de la section descend sous elle (plus de recouvrement). Libellés du menu de gauche à la taille du menu. Rendu 3D arrêté derrière les quiz, consignes, inspection, pause et bilans (une seule image) : moins de batterie sur iPhone et iPad. Catalogue des pièces : la disposition se refait quand la fenêtre passe sous 1000 px. Textes selon le mode : « Votre résultat » et « Revoyez les points manqués » en mode Individuel ; « onglet Cours » au lieu de « menu de gauche » sur téléphone. Quiz des pièces : « Recommencer » relance le même quiz ; « Retour aux pièces ».
- **1.85.1** : vérification de l'orientation (gauche / droite, avant / arrière). Terrain d'essai : les lignes peintes au sol (couloir et ligne de freinage, huit jaune, boîtes des ateliers) étaient tournées vers le bas, donc invisibles ; elles sont maintenant visibles. Catalogue des pièces : le bouton « Côté » devient « Côté gauche » (la vue montre le côté du marchepied). Manette : l'aide-mémoire et la fiche du levier du positionneur indiquent maintenant le bon sens (pavé directionnel ← = écarter, → = rapprocher). Tableau de bord : la flèche des roues arrière montre le sens où les roues pointent, comme le dessin (virage à gauche → roues vers la droite). Réalité virtuelle : manche droit à droite = incliner vers l'arrière et B + manche à gauche = écarter, comme la manette. Nouveau test automatique `npm run test:orientation` (caméras, commandes, aide à l'approche, consignes du volant, plan, triangle d'équilibre, textes au sol).
- **1.85.0** : accueil : le chariot seul en 3D, sans décor, la caméra en fait le tour comme un drone ; de temps en temps, un mouvement léger (fourches, mât, roues arrière, gyrophare). Catalogue des pièces : chaque vue centre le chariot (ou la pièce) au milieu de la partie visible du cadre, d'après sa silhouette à l'écran. Vérification avant utilisation : on peut continuer sans cocher chaque point (présentation en classe).
- **1.84.1** : thème allégé, plus proche du camion-grue et du chargeur sur roues : fond papier clair et neutre, menu des sections sur fond clair (section active en blanc avec un filet bleu à gauche, filet bleu clair à droite du menu), boutons principaux blancs à contour bleu, filets bleus SAE pour les titres, les cartes et les encadrés au lieu des grands aplats marine ; figures sur papier chaud ; bouton des sections du téléphone en blanc. Le poste de conduite ne change pas.
- **1.84.0** : nouveau défi « Terrain d'essai » (Débutant) : terrain extérieur sans palettier ni piéton, aucun point retiré ; ateliers ligne, slalom, demi-tour, freinage et charge ; quadrillage au sol, balises et afficheur de vitesse pour sentir la vitesse ; distance d'arrêt projetée au sol et mesurée à la ligne de freinage.
- **1.83.4** : écran de bureau réorganisé : panneau « État du chariot » en bas à gauche (équilibre et pneus, roues arrière qui tournent avec le volant, vue de côté du mât : hauteur, inclinaison, écartement des fourches, charge, repère 3,0 m ; plaque de capacité) ; boîte Messages à droite, sous l'évaluation ; aide à l'approche en haut à gauche ; la consigne de l'étape reste en haut. Bande de guidage au sol seulement à moins d'environ 8 m de la cible (le plan guide de plus loin).
- **1.83.3** : contact fourches–palette plus permissif (bouts de fourches arrondis, on se dégage toujours en reculant, la palette engagée se réaligne sur les fourches) ; vue Extérieure d'ensemble : la caméra cadre le chariot et la cible (palette à prendre ou lieu de dépôt), plonge davantage quand la cible est loin, poutres du plafond masquées en hauteur.
- **1.83.2** : contact fourches–palette corrigé (la palette ne pivote plus dans les fourches ; tourner avec les fourches engagées entraîne la palette) ; plus de points retirés pour toucher ou pousser une palette, un conseil précis à la place (trop haut, trop bas, de biais, décalé), sans répétition ; vue Extérieure en chasse, derrière le chariot, rapprochée ou éloignée avec la molette ou la croix ↑ ↓ ; flèches au-dessus des charges à prendre ; aide à l'approche des palettes (vue des fourches, hauteur, centrage, angle, distance), désactivable dans Outils ; guidage au sol par les allées (ne traverse plus les palettiers, traverse l'allée piétonne à angle droit), bande plus discrète ; messages en haut à gauche, triangle d'équilibre au-dessus de la plaque ; piétons qui contournent un chariot arrêté ; manette : ceinture sur le bouton supérieur droit (RB), frein de stationnement sur le bouton X ; la ceinture ne se détache qu'à l'arrêt, frein serré.
- **1.83** : narration activée et coupée par l'enseignant avec le bouton du narrateur (petit x rouge quand elle est coupée) ; activée, la voix lit les pages et les diapositives ; coupée, aucune voix ; coupée à chaque ouverture du simulateur.
- **1.82** : la narration ne démarre plus seule au changement de page ; le bouton de narration lit la page affichée et s'allume seulement pendant que la voix parle.
- **1.80** : choix de la voix du narrateur dans Outils (femme, homme, neutre ou voix de l'ordinateur, bouton Écouter) ; les commentaires du ralenti des démonstrations sont maintenant enregistrés avec la même voix que le reste (avant, la voix de l'ordinateur les lisait).
- **1.79** : optimisation graphique pour les portables de travail — décor fixe de l'entrepôt fusionné (≈ 780 → 380 appels de dessin par image, 87 → 34 textures), aucune image 3D dessinée derrière les pages du menu, carte graphique intégrée détectée au démarrage (pas d'occlusion ambiante, résolution plafonnée, ombres plus légères), régulateur de qualité plus rapide et actif aussi dans les démonstrations et Le chariot.
- **1.78** : démonstrations — la carte de départ présente seulement la situation ; pendant la reprise au ralenti, le narrateur fait observer le triangle de stabilité, les barres Avant / Côté ou la vitesse (panneau encadré) ; inspection avant utilisation : cartes qui ne se chevauchent plus et correcteur automatique de mise en page (`npm run test:debordements`) ; volant qui revient doucement au centre quand on le lâche (plus vite en roulant, en accélérant ou roues très braquées) ; pavé directionnel de la manette : ← élargit les fourches, → les rapproche ; boules des leviers en caoutchouc mat ; Le chariot : plus de plateau rond, le chariot seul sur la page comme une illustration de manuel (glisser pour le tourner).
- **1.77** : lecture à l'écran plus aérée dans Sécurité (alinéas a), b), c) séparés par un filet, interligne plus grand) ; le chariot est présenté sur une page de manuel (fond papier, filet d'encre) au lieu d'un plateau sombre ; compétence `formation-ecran` (règles de création réutilisables pour les prochains projets).
- **1.76.1** : démonstrations sur téléphone à la verticale : la caméra garde le chariot dans le cadre (champ élargi, caméra du ralenti qui suit le chariot) ; le bandeau « Ralenti » ne passe plus sous le panneau Vitesse ; panneaux plus petits, « État du chariot » masqué.
- **1.76** : thème « manuel technique » (comme une norme ou un code : papier, encre noire, accent rouge, numéros d'étape en rouge, filets au lieu des bandes jaunes et noires, coins carrés, table des matières sur papier) sur ordinateur, iPad et téléphone. Le poste de conduite garde ses couleurs. Aussi : trois sujets de sécurité ajoutés (CNESST, RSST, CSA B335). Fiche « Cadre légal » : âge minimal du cariste, 16 ans (RSST, art. 256.2) et 18 ans sur un chantier de construction (CSTC). Fiche « Circulation et piétons » : plan de circulation de l'employeur (allées distinctes, passages pour piétons marqués, miroirs aux angles morts, aucun piéton dans la zone de travail du chariot). Fiche « Quai et remorque » : remorque dételée du tracteur, avant soutenu par une chandelle (risque de basculement vers l'avant sur les béquilles). Une question par sujet ajoutée au quiz de l'étape 1. La narration ne lit pas la référence (CSTC).
- **1.75.0** : conduite sur téléphone et tablette : poste de conduite tactile. Volant à tourner du doigt (270° de chaque côté = braquage complet ; relâché, il reste braqué), inverseur de marche AV / N / AR, pédale de frein et accélérateur (plus le doigt appuie bas, plus la pédale est enfoncée), trois leviers à ressort (rouge = levée, bleu = inclinaison, vert = positionneur ; tirer vers soi = lever), boutons ceinture, moteur, frein de stationnement, klaxon, regard arrière, caméra. Plusieurs doigts à la fois. Vibreur du téléphone (Android) aux joints de dalle et aux chocs. Ces commandes sont dans un paquet séparé (app/tactile.js, 4,5 Ko) chargé seulement sur écran tactile : l'ordinateur de la classe ne le télécharge pas. Chariot moins lustré : peinture semi-mate, acier patiné, reflets atténués. Textes : « l'arrière balaie large » devient « l'arrière se déporte vers l'extérieur du virage » ; une charge longue « déborde » sur les côtés.
- **1.74.0** : regard du cariste en cabine. En ligne droite au-dessus de 5 km/h, coup d'œil à gauche ou à droite toutes les 5 à 9 s (0,5 s pour tourner la tête, 0,8 s de regard, retour) ; lentement ou à l'arrêt, les yeux suivent la pointe des fourches, tête penchée à côté du mât. Orienter la vue à la souris suspend le regard automatique 3 s ; réglage « Regard automatique en conduite » dans Outils pour le désactiver. Vue extérieure : après 1 s à l'arrêt, la caméra passe de trois quarts avant, près des fourches, et cadre leurs pointes ; elle revient derrière au départ.
- **1.73.0** : accélérateur relâché, le chariot ne roule plus en roue libre. Effort résistant = roulement des pneus pleins (proportionnel au poids, plus fort avec une charge qui écrase le caoutchouc) + frottement fixe de la transmission (engrenages, différentiel, roulements) + frein moteur (transmission tenue en charge, croissant avec la vitesse). À 11 km/h sur béton : arrêt en ≈ 4,5 m et 3,4 s à vide (≈ 1,3 m/s² au début, ≈ 0,6 m/s² à la fin), ≈ 5,6 m avec 1 500 kg ; avant : ≈ 10 m et 8,6 s.
- **1.72.0** : performances. Résolution du rendu 3D plafonnée à ≈ 2,8 millions de pixels (téléviseur 4K, iPad). Régulateur de qualité : si l'image tombe sous 40 images/s pendant la conduite, la qualité baisse d'un cran (occlusion ambiante, résolution, ombres, puis plus d'ombres), sans retour en arrière pendant la séance. Les très petites pièces ne projettent plus d'ombre (≈ moitié moins d'appels de dessin par image : 828 → 410 dans la conduite). Mémoire vidéo libérée entre deux exercices (fuite de géométries corrigée).
- **1.71.0** : affichage de conduite plat, de type manuel technique : plus de panneaux inclinés en perspective, de lueurs, de flou ni de coins lumineux ; angles droits, filet fin. Interface plus discrète (panneaux plus étroits, échelle réduite sur grand écran), plan plus zoomé, panneau Commandes sans barre de défilement (le contenu se réduit pour tenir), fenêtre « Commandes de la manette » sans défilement. Direction : au clavier et à la manette, la commande fait tourner le volant (accélération douce) ; relâché, le volant reste braqué, comme sur un vrai chariot (pas de retour au centre). Caméra extérieure : poursuite en trois quarts arrière, qui suit le cap avec un léger retard et passe devant en marche arrière ; règle : aucun obstacle (palettier, mur, colonne, palettes) entre la caméra et le chariot, la caméra cherche un angle dégagé ou se rapproche. Contact des fourches ou du chariot avec un objet : réaction amortie (recul de quelques centimètres, ≈ 0,4 s) au lieu d'un arrêt net. Cabine : regard moins plongeant (≈ 10°) et champ de vision un peu plus serré. Vibration de la manette : joints de dalle du béton, planchers à relief, collisions.
- **1.70.0** : illustrations redessinées comme les planches d'un manuel d'utilisation (Sécurité, règles d'or, inspection) : dessin au trait, angles droits, sol hachuré, cotes, repères numérotés, symbole normalisé du centre de gravité, cadres sur fond papier. Inspection avant utilisation : cartes compactes, le tour visuel tient à l'écran sans défilement. Manette de jeu : manche droit tiré vers soi = lever, poussé = descendre ; à droite = incliner vers l'arrière, à gauche = vers l'avant (comme le levier d'un vrai chariot). Volant moins rapide : environ 1,3 tour par seconde au clavier et à la manette.
- **1.69.0** : catalogue des pièces (section Le chariot, sur ordinateur et téléviseur) : index numéroté des pièces, fiche technique (référence, catégorie, fonction, commande au simulateur), chariot encadré avec la pièce éclairée et cinq angles de vue (gros plan, isométrique, côté, face, arrière), consigne de sécurité sur toute la largeur en bas. L'occlusion ambiante est désactivée en rendu logiciel (poste sans carte graphique).
- **1.68.0** : présentation du chariot au départ de chaque activité de conduite : la caméra en fait le tour comme un drone, puis entre dans la cabine et s'immobilise à la place du cariste (une touche ou un clic l'abrège). Planchers : béton lissé, époxy lustré et poussiéreux, carrelage à joints, béton usé et inégal, chacun avec son adhérence, sa résistance au roulement (pneus pleins) et son relief ; le freinage et le virage sont limités par l'adhérence (les roues bloquées glissent), le relief fait tanguer et pencher le chariot, et le dévers entre dans le calcul de la stabilité (jauge d'équilibre). Choix du plancher dans la conduite libre et nouveau défi « Types de plancher » (Intermédiaire). Rendu industriel : reflets d'environnement, peinture émaillée légèrement usée, acier brossé, caoutchouc granuleux, plancher et marchepied en tôle larmée, occlusion ambiante (qualité élevée, sur ordinateur ; désactivée seule si l'image devient saccadée). Rédaction : commande `/ste100-writer` (règles ASD-STE100 de rédaction technique simplifiée, transposées au français du Québec) et révision de l'ensemble des textes de la formation selon ces règles.
- **1.67.0** : nouvelle interface de conduite (écrans de bureau et téléviseurs), style industriel avec profondeur : jauge d'équilibre en haut à gauche ; commandes à droite, dessinées comme une petite manette dont chaque bouton porte l'icône de sa fonction ; bande du bas avec voyants (ceinture, moteur, gyrophare, frein P), vitesse, sens de marche, hauteur des fourches, inclinaison et charge ; plaque de capacité en bas à gauche ; messages au centre. Section Conduite : la conduite libre en grand (choix par défaut) et les défis regroupés par niveau (Débutant, Intermédiaire, Avancé). Les 10 règles d'or reformulées en phrases complètes et naturelles.
- **1.66.1** : tonalité neutre et positive : l'étape 3 « Accidents » devient « Prévention » (situations réelles rejouées), « Mauvaise pratique » devient « Pratique à risque », textes de l'étape et de l'inspection reformulés. Icônes : vrai casque de sécurité (coque, nervure, rebord) et chariot aux proportions réelles (plus large que haut). Le mot « Formation » retiré de l'en-tête du menu et de l'accueil : le titre du cours suffit. Section Conduite : la carte « Évaluation » est remplacée par un accueil (« Bienvenue dans l'entrepôt ») qui explique que chaque geste a des répercussions, avec la liste repliée des fautes qui retirent des points, la mise en garde sur les fautes graves et un mot d'encouragement. Emplacement prévu pour le code du cours du ministère (`COURSE_CODE` dans `src/course.js`), affiché au-dessus du titre de l'accueil lorsqu'il est renseigné.
- **1.66.0** : tableau de bord centré sur l'équilibre. Nouvelle jauge « transfert de masse » (vue de dessus) : triangle de stabilité et point où pèse le chariot chargé, déplacé par l'inertie (freinage, accélération, virage, charge haute) ; barres Côté / Avant et panneau qui s'allume à l'approche de la limite. Vitesse et sens de marche réduits à une ligne. Commandes de la manette simplifiées : fonctions regroupées par tâche (Démarrer, Rouler, Fourches, Autres) avec des pastilles aux couleurs des boutons, sans schéma à lignes ; le panneau s'adapte seul au clavier, à la manette ou au pupitre. Message d'aide de la manette retiré des menus. En-tête de la section Conduite allégé. Plus de ▶ sur les cartes de conduite et de procédures (ce ne sont pas des vidéos).
- **1.65.0** : parcours simplifié et ton revu. Quatre étapes : Sécurité, Le chariot, Accidents (ancien « Démonstrations »), Révision (fusion de Quiz et Synthèse : quiz de révision, règles d'or, « Suis-je prêt ? », la suite). Chaque quiz reste dans sa section ; au Chariot, deux boutons distincts : « Quiz : nommer la pièce » et « Quiz 3D : trouver la pièce ». Présentation d'accueil plus naturelle. Textes reformulés sur un ton positif et informatif : la formation explique la responsabilité du cariste et les gestes qui préviennent les accidents.
- **1.64.0** : physique et commandes plus justes. La charge se balance sur le côté en virage (vers l'extérieur, davantage quand elle est haute) et un peu à la sortie du virage. Choc : léger rebond du chariot, la charge continue sur sa lancée et peut glisser des fourches, courte secousse de la cabine. Tolérance : toucher une palette lentement (moins de ≈ 3 km/h) en l'approchant donne un simple avis, pas une faute ; palettier et structures restent pénalisés au-delà d'un effleurement. Commandes moins nerveuses : gâchettes et manches de levée et d'inclinaison progressifs, bouton de frein de la manette progressif (≈ 0,7 s), direction au clavier un peu plus lente.
- **1.63.0** : narration continue : à l'arrivée sur une page, l'intro de l'étape puis tout le contenu affiché (diapositive de sécurité, règles d'or) ; la voix de l'ordinateur lit phrase par phrase (elle ne s'interrompt plus au milieu d'un long texte). Vitesse de narration réglable (0,8× à 1,5×) dans la barre du haut et dans Outils. Boutons de la barre du haut réguliers (même taille, coins arrondis, icônes de même taille). Avertissement de la fiche Pentes reformulé. Le chariot : la pièce choisie est entourée d'un contour lumineux (plus de fil de fer de triangles) ; au quiz des pièces, elle pulse et une flèche la désigne. Quiz : une fois la question répondue, les réponses vertes et rouges ne réagissent plus à la souris. Résultat du quiz des pièces : boutons Recommencer et Retour au menu de même forme. Synthèse : la narration de la règle 10 dit « Assurez-vous que la remorque est retenue… ». Salle de classe (téléviseur vu de loin) : texte des fenêtres nettement plus gros, pages de lecture de l'inspection moins larges, cartes d'inspection plus lisibles. Conduite : plan plus grand, plus zoomé et légende plus grosse. Manette : direction progressive et braquage plus lent, surtout en vitesse (le chariot ne se renverse plus au moindre coup de manche) ; schéma de la manette avec la fonction de chaque bouton (panneau Commandes et Outils). Titres raccourcis : démonstrations, fiches, exercices, procédures, fautes notées, boutons (ex. « Surcharge », « Quai et remorque », « Sans ceinture », « Évaluation »). Barre du haut : « Mode enseignant / étudiant » devient un bouton « En classe / Individuel » de même style que les autres. Vignettes : bouton ▶ au centre de l'image, sobre (jaune au survol), retiré des cartes qui ne sont pas des vidéos (Évaluation, quiz) ; images des exercices 10, 11 et 12 corrigées. Menu de navigation : texte et icônes plus gros, icônes de même taille et même trait (Accueil redessinée), numéros d'étape toujours affichés (le ✔ d'étape terminée passe au bout de la ligne), version lisible.
- **1.62.1** : la narration présente la page d'accueil (elle ne disait rien sur l'accueil) ; génération des enregistrements de narration rétablie.
- **1.62.0** : démonstrations : lecteur comme un lecteur vidéo (⏮ ⏪ ⏯ ⏩ ⏭, barre de temps divisée par passage, mention mauvaise pratique / ralenti / bonne pratique), sons regroupés, carte de description centrée avec le point à observer (sans doublon dans la barre), compteur de vitesse avec alerte en virage et panneau « Point clé » en direct.
- **1.61.2** : vérins d'inclinaison placés à l'intérieur des poteaux du protège-conducteur (ils les traversaient), chape fixée à l'arrière du montant du mât.
- **1.61.1** : retrait de l'outil de remarques (bouton 💬 Remarque, dictée, envoi des remarques).
- **1.61.0** : rayon de braquage réaliste (≈ 2,3 m, comme un chariot de 2,5 t : braquage des roues arrière ≈ 82° intérieur / 62° extérieur, contrepoids plus court aux coins arrondis) ; volant à ≈ 2,25 tours du centre à la butée. Entrepôt à deux largeurs d'allée (large 5,8 m, étroite 4,4 m, largeur peinte au sol) et nouvel exercice « Allée étroite ». Palettes hors standard (large à quatre longerons, étroite) qui obligent à régler l'écartement avec le positionneur de fourches ; conseil affiché quand une fourche bute sur un longeron ; nouvel exercice « Palettes hors standard ».
- **1.60.1** : démonstrations : une seule carte de présentation de la situation (numéro, titre, type de pratique, courte description propre à chaque démonstration, bouton « Continuer » qui lance le film, sans décompte ni lancement automatique), au style de la section Sécurité ; le bandeau de phase apparaît au lancement du film. Avertissement de conduite placé sous le panneau des étapes sur téléviseur.
- **1.60.0** : outil de remarques pour la révision du contenu : bouton 💬 Remarque toujours offert, dictée, endroit noté automatiquement, enregistrement direct ; poignée du frein à main arrondie ; chapeau du narrateur bien posé sur sa tête.
- **1.59.0** : stabilité latérale plus réaliste : l'essieu arrière oscillant arrive en butée (≈ 3,5°) et la roue arrière extérieure reprend la charge ; le chariot penche (une roue avant se soulève, faute « perte de stabilité ») avant de se renverser, qui demande alors une accélération latérale nettement plus forte. Volant au clavier plus progressif (≈ 0,9 s jusqu'à la butée). Calculateur de stabilité : vitesse où une roue se soulève et vitesse de renversement.
- **1.58.0** : positionneur de fourches sur le 3e levier (Y / U, pavé directionnel → / ←) ; faute « écartement réglé sous charge » ; noms de touches et de commandes en français (loi 101) ; manette Xbox reconnue dans tous les navigateurs ; outils de développement (CLAUDE.md, commande /publier, tests automatiques sur chaque pull request).
- **1.49.6** : titres du parcours de l'accueil (« 3. DÉMONSTRATIONS ») qui ne débordent plus de leur carte ; aucun texte ne dépasse de son bouton ou de sa carte (vérifié de 1280×600 à 3840×1960).
- **1.49.5** : narration de l'étape Sécurité : « Cliquez sur les vignettes en haut de l'écran pour consulter les informations de sécurité de chaque thème. »
- **1.49.4** : coin supérieur droit simplifié : « Narration » et icône de plein écran (entrer / quitter) sur une ligne, mode enseignant / étudiant en dessous ; numéro de version en petit sous « Formation Chariot élévateur » ; contenu centré verticalement quand il reste de la place (plein écran, téléviseur).
- **1.49.3** : physique : plus d'effet de suspension (pneus pleins rigides, sans oscillation ; mât plus rigide et bien amorti) ; démonstrations inchangées ; vue cabine : glisser la souris tourne la vue dans le même sens que la vue 3D du chariot (glisser à gauche = regarder à droite).
- **1.49.2** : commandes à la souris : les boules et les tiges des leviers de levée et d'inclinaison répondent (le bras du cariste ne bloque plus le clic) ; levier auxiliaire expliqué par une bulle.
- **1.49.1** : zones « KLAXON » déplacées : elles commencent 2 m avant le bout des palettiers (et non plus dans l'intersection), pour klaxonner en approchant ; consigne et explication de la faute reformulées (« klaxonnez avant d'arriver à l'intersection »).
- **1.49.0** : Sécurité : « Loi » montre les trois exigences à égalité (formation, ceinture, norme CSA B335) ; stabilité : la roue braque d'abord, le centre de gravité suit avec un retard ; charge longue : le chariot avance et la poutre frappe les montants de la porte (« choc ») ; le levage de personnes passe d'« Énergie » (devenue « Propane et batteries ») à « Circulation et sécurité des personnes », illustration comprise ; quiz dans l'ordre de la formation (révision générale à la fin), quiz du chariot nommés « nommer la pièce » et « trouver la pièce » ; inspection : bouteille de propane et raccord bien visibles.
- **1.48.2** : orientations vérifiées : schéma des pentes corrigé (en montée, flèche derrière le chariot qui le pousse vers le haut ; en descente, flèche devant qui le pousse vers le bas ; la flèche et la ligne de l'autre phase disparaissent) ; légendes des démonstrations sans « gauche / droite » ambigus (piéton et travailleur repérés par leur veste orange) ; textes jaune et cyan des schémas assombris sur fond clair.
- **1.48.1** : Sécurité réécrite en phrases complètes adressées à l'apprenant (« vous ») : le risque expliqué, puis ce qu'il faut faire ; règle des pentes à vide expliquée clairement ; mot « Danger » retiré (l'icône ⚠ suffit) ; légendes des illustrations en phrases.
- **1.48.0** : thème industriel (signalisation d'usine, manuel d'entretien) : jaune sécurité et noir, barre latérale graphite, fond gris béton, bande de danger rayée sous les en-têtes, numéro d'étape sur étiquette jaune, titres condensés en capitales (Barlow Condensed), coins carrés, boutons principaux jaunes.
- **1.47.1** : démonstrations narrées comme une présentation : « Première démonstration : … Voici une mauvaise pratique », la situation, « Selon vous, que va-t-il se passer ? », le film, le ralenti sans relire les légendes (« observez le moment où tout bascule »), « Voici ce qui devrait plutôt être fait », la bonne pratique, puis « À retenir » ; répétitions retirées (« Mauvaise pratique », « Reprise au ralenti », « Bonne pratique », « Fin de la démonstration », légendes en double) ; cartes et bandeau numérotés (« Démonstration 1 · … »).
- **1.47.0** : **narration préenregistrée** : chaque phrase dite par la voix (présentation des étapes, diapositives, pièces, démonstrations, visite guidée, règles d'or) est un MP3 généré avec une voix neuronale gratuite du Québec (Microsoft fr-CA Sylvie, vitesse 1,1), mono 48 kbit/s ; GitHub Actions refait automatiquement les enregistrements quand le contenu change ; la voix de l'ordinateur ne sert plus que de secours ; voix Piper retirée.
- **1.46.0** : **mode enseignant** (par défaut : toutes les étapes ouvertes) et **mode étudiant** (progression étape par étape : une étape s'ouvre quand la précédente est terminée ; critères affichés dans chaque en-tête ; étapes verrouillées 🔒 dans le menu ; progression remise à zéro dans Outils) ; deux réglages de narration séparés : diapositives et pages (désactivée par défaut, activée en mode étudiant) et démonstrations ; Outils : mode et narration en tête de page.
- **1.45.2** : navigation simplifiée : boutons « Étape suivante » retirés (en-têtes, Le chariot, fin de quiz) ; on change d'étape par le menu de gauche seulement ; la fin d'un quiz ramène à son étape.
- **1.45.1** : icônes des 6 étapes redessinées en traits fins, d'une seule couleur, style manuel technique (casque, chariot avec repère, pellicule, planchette, chariot en mouvement, mortier).
- **1.45.0** : mise en page « manuel technique » pour les 16–19 ans : fond neutre, texte presque noir, couleur réservée aux repères, coins peu arrondis, police IBM Plex Sans, en-têtes numérotés « 01 » avec filet au lieu des bandeaux colorés, boutons principaux sombres, encadrés à filet gauche, icônes du menu en traits.
- **1.44.0** : nouvelle mise en page « cahier », inspirée des fiches pédagogiques du CSS : fond clair et aéré, cartes blanches arrondies à bordure fine, bandeau d'étape coloré (orange ou sarcelle en alternance) avec pastille, surtitre « Étape n sur 6 », encadrés nommés (danger, à revoir, « Suis-je prêt ? » en pointillé vert), schémas sur fond clair, police Poppins ; contrastes vérifiés (WCAG AA).
- **1.43.0** : feuille de style réorganisée (révision proposée par Gemini : règles en double regroupées, barres de défilement discrètes, boutons d'en-tête de même largeur) ; 56 règles inutilisées retirées ; numéro de version gardé visible ; navigation à la manette dans l'inspection corrigée (cartes).
- **1.42.1** : cartes de Conduite plus distinctes : manutention au sol (la palette au sol), gerbage (l'allée du palettier), plaque de capacité (charge lourde au palettier).
- **1.42.0** : nouveau quiz « Le chariot : toucher la pièce », pensé pour le tableau interactif : la pièce est nommée (et dite par la voix), l'élève la touche sur le chariot en 3D ; en cas d'erreur, la bonne pièce s'allume avec son rôle.
- **1.41.0** : la visite guidée s'ouvre sur un accident réel (le renversement latéral, avec la pause de prédiction) avant la bienvenue, pour capter l'attention ; à l'étape 3, elle montre un autre film en entier (le piéton dans un angle mort).
- **1.40.0** : démonstrations : pause de prédiction avant chaque film (« Que va-t-il se passer ? », scène figée sur la situation de départ, décompte de 10 s ou « Lancer le film »).
- **1.39.0** : rétroaction → remédiation : le bilan d'un parcours propose « À revoir » avec les diapositives Sécurité liées aux fautes commises (Loi, Stabilité, Équilibre, Quai, Pentes, Charges, Circulation) ; explications des fautes de stabilité en langage simple (sans formules) ; description de la page et écran de chargement au nom de la formation.
- **1.38.0** : nouvelle étape **6. Synthèse** : les 10 règles d'or (chacune illustrée par une image déjà vue, narrée au clic), « Suis-je prêt ? » (auto-évaluation par étape, avec « Revoir »), « Et après ? » (pratique supervisée, évaluation, autorisation de l'employeur, recyclage) ; accueil, parcours et visite guidée sur 6 étapes (la visite se termine par les règles d'or) ; menu de gauche resserré sur les fenêtres basses. Plan pédagogique : voir `docs/plan-pedagogique.md`.
- **1.37.0** : Sécurité : Stabilité (le triangle) et Équilibre (ce qui déplace le centre de gravité) ne se répètent plus ; Le chariot : 15 **pièces essentielles** marquées ★, sur lesquelles porte le quiz des pièces.
- **1.36.0** : Sécurité ne garde que les dangers (8 vignettes) ; « Ce qui est évalué » déplacé dans Conduite (carte en tête des parcours : fautes graves et fautes à points, sur une page) ; Réglages devient **Outils de l'animateur** : guide de séance (objectif, durée, comment animer chaque étape), calculateur de stabilité, commandes, réglages.
- **1.35.0** : évaluation formative : bouton « ✔ Quiz de l'étape » dans Sécurité, Le chariot et Démonstrations ; résultat lié à l'objectif (atteint à 80 %), avec « Revoir l'étape » et « Étape suivante » ; nouveau quiz « Révision générale » (questions mêlées) ; banque de questions révisée : doublons fusionnés (quai, pente), question du passager recentrée, 5 nouvelles mises en situation (charge longue, marche arrière, vitesse en virage, priorité du piéton, moment de l'inspection).
- **1.34.0** : la visite guidée parcourt toute la formation : Sécurité (chaque diapositive), Le chariot (6 pièces clés), Démonstrations (un film complet et ce qu'il faut retenir), Quiz, Conduite (premier parcours) ; barre « Visite guidée » dans le menu de gauche, visible aussi en 3D, avec ⏭ Passer et ⏹ Arrêter ; carte présentée mise en évidence.
- **1.33.0** : l'outil devient une **formation** : accueil repensé (titre de la formation, bienvenue, « Votre parcours » en 5 étapes avec leur objectif), **visite guidée narrée** (bienvenue, parcours, puis l'étape 1 et chacune de ses diapositives), narration de chaque page à l'arrivée, de chaque diapositive Sécurité (le danger et ce que montre l'image) et de chaque pièce du chariot ; objectif et bouton « Étape suivante » dans chaque section ; étapes vues cochées ✔ dans le menu et le parcours ; bouton 🔊 Narration en haut à droite ; guide de l'animateur dans ce README.
- **1.32.1** : accessibilité (WCAG 2.2 AA, vérifié avec axe-core sur les menus, l'inspection, la fiche d'exercice, la conduite et la pause) : rouge plus clair pour un contraste d'au moins 4,5:1, contour de focus clavier bien visible.
- **1.32.0** : plus d'images, moins de texte : cartes illustrées (image tirée du simulateur, bouton ▶, titre) pour les démonstrations (moment critique de chaque accident), les parcours et les procédures ; quiz avec les mêmes cartes ; la carte entière se clique ; Démonstrations et Quiz ajustés à la fenêtre sans ascenseur.
- **1.31.0** : lisibilité à distance (téléviseur) : texte des menus plus gros ; Sécurité réécrite en phrases courtes (une idée par ligne, danger en une phrase, légende d'image en une phrase) et texte de la diapositive ajusté automatiquement à la plus grande taille qui tient ; typographie française automatique (espaces insécables avant « : », dans les guillemets, entre nombre et unité, 2 000 kg).
- **1.30.2** : Sécurité : un mot par vignette (Loi, Stabilité, Équilibre, Quai, Pentes, Charges, Énergie, Circulation, Évaluation, Calculateur) ; navigation par les vignettes seulement (plus de Précédent / Suivant) ; l'illustration s'ajuste à la hauteur (plus de double défilement) ; « tout décocher » dans l'en-tête.
- **1.30.1** : Sécurité : la diapositive tient dans la fenêtre même petite (texte qui défile à l'intérieur, boutons Précédent / Suivant toujours visibles).
- **1.30.0** : accueil sans ascenseur sur écran 16:9 (s'ajuste à la hauteur de la fenêtre, barres du navigateur comprises) et sans tuiles (le menu de gauche suffit) : bouton « Commencer » ; chaque section a le même en-tête (icône, titre, but de la section) ; Sécurité refaite en **vignettes** (illustration + titre, cochées une fois vues) et grande diapositive (illustration, danger, règles), règles des parcours et calculateur compris ; version et plein écran en haut à droite ; logo du CSS seul en bas du menu.
- **1.29.2** : icônes des sections dessinées pour le cours : casque de sécurité, chariot et ses pièces, clap de cinéma (démonstrations), planchette cochée (quiz), chariot élévateur en mouvement (conduite) ; mot de bienvenue réorganisé.
- **1.29.1** : accueil : image du chariot du simulateur (rendu du modèle 3D, vue de trois quarts avant) à droite du mot de bienvenue.
- **1.29.0** : accueil qui explique la raison d'être du cours et présente chaque section ; inspection avant utilisation en **cartes illustrées** (dessin au recto, la défectuosité est dessinée sans être nommée ; boutons Conforme / Non conforme ; clic = description au verso) ; conduite : tous les panneaux se replient de la même façon (le panneau Commandes ne disparaît plus), plan orienté par deux icônes (chariot en haut / nord en haut), **commandes à la souris** en cabine (clé, klaxon, ceinture, frein de stationnement, leviers glissés ou à la molette), regard par défaut un peu plus bas pour voir le tableau de bord ; Le chariot : fiche de la pièce ouverte sous son nom dans la liste, sécurité en texte de même taille, notes « dans le simulateur » retirées ; plaque de capacité rivetée à plat sur le tableau de bord ; touches retirées des pages hors conduite (tables repliées dans Réglages).
- **1.28.0** : narration plus naturelle et gratuite, vitesse 1,1 par défaut : voix naturelle du navigateur quand il en offre (Microsoft Edge : Sylvie, Jean, Antoine… ; Chrome : Google français), sinon voix neuronale libre Piper (« siwis », ~60 Mo téléchargés une fois depuis Hugging Face, exécutée dans le navigateur, mise en cache), sinon, sans Internet, voix de base de l'ordinateur ; état de la voix affiché dans Réglages. Démonstrations : titre de la démonstration affiché en permanence dans le bandeau du haut.
- **1.27.1** : démonstrations : retrait du badge de phase dans la légende du bas (déjà indiqué par le bandeau du haut).
- **1.27.0** : section Sécurité centrée sur les dangers : encadré « Danger » en tête de chaque rubrique et légende qui explique chaque illustration ; rubrique « Physique de la stabilité » réécrite en notions simples (« Centre de gravité et renversement ») ; explication du tableau des règles surveillées ; calculateur de stabilité présenté comme outil facultatif, avec mode d'emploi, deux résultats clés et détail du calcul replié ; remorque du quai aux proportions réalistes (essieux près de l'arrière, cale du côté opposé au quai).
- **1.26.0** : tablette (iPad) et petits écrans : interface réduite automatiquement (taille 0,85 sous 1 300 px ou sur écran tactile) ; panneaux de conduite repliables en tiroirs (bouton ▾ / ▸, choix mémorisé ; état du chariot et plan repliés au départ sur tablette) ; démonstrations sans commandes tactiles, légende sur deux lignes ; notifications sous le panneau Évaluation ; à la verticale, consigne d'étape sous les panneaux du haut ; test d'interface étendu à 3 iPad (tactile, horizontal et vertical).
- **1.25.0** : démonstrations : grand bandeau de phase en haut de l'écran (✖ Mauvaise pratique, 🔁 Reprise au ralenti, ✔ Bonne pratique), voyant de ralenti clignotant en haut à droite (▶▶ RALENTI ×0,4), narration vocale des légendes (voix française du navigateur, de préférence québécoise), coupée par le bouton « Voix » ou dans Réglages sans couper les bruits de la scène ; entre deux passages, la démonstration attend la fin de la phrase.
- **1.24.8** : barre de navigation de gauche moins large (220 px au lieu de 260, variable `--nav-w`), les 5 tuiles de l'accueil sur une ligne dès 1366 px de large.
- **1.24.7** : le tablier et le dosseret tournent autour de l'articulation du mât, d'un bloc avec le mât et les chapes des vérins d'inclinaison (les vérins traversaient le dosseret à l'inclinaison avant et arrière) ; inclinaison avant limitée au sol pour le mât comme pour le tablier ; animation d'inclinaison de la vue 3D avec les fourches levées de 30 cm ; levier de levée : seul le levier est mis en évidence (le boîtier fait partie du tableau de bord) ; nouvelle prise de vue initiale du marchepied et de la poignée.
- **1.24.6** : illustration « Propane, batteries et levage de personnes » : plateforme de travail redessinée (sur les fourches, plancher, plinthe, garde-corps, lisse intermédiaire) avec une personne complète (casque, harnais, bras au garde-corps, jambes) et la longe attachée au point d'ancrage.
- **1.24.5** : illustration « Pentes et rampes » : animation en deux temps, chariot toujours tourné vers le haut de la pente (charge en amont) : montée en marche avant, puis descente en marche arrière, avec la flèche et la ligne de texte de la phase en cours.
- **1.24.4** : illustration « Quai » : roues de la remorque visibles (pneus, jantes, essieu), ligne du sol, cale appuyée contre la roue.
- **1.24.3** : illustration « Stabilité » : les pneus avant roulent et la roue arrière directrice braque en même temps que le centre de gravité se déplace ; une flèche « virage à gauche » montre la cause (le centre de gravité part vers l'extérieur du virage).
- **1.24.2** : schéma « Équilibre » animé : le centre de gravité glisse (position lissée), laisse une trace des 3 dernières secondes, et une flèche le relie au repère du centre de gravité « à vide » (vue de côté et vue de dessus).
- **1.24.1** : interface : la légende des démonstrations se place à droite du tableau de bord (elle le chevauchait) ; les notifications se placent sous le panneau Évaluation (elles le chevauchaient) ; nouveau test `npm run test:interface` qui vérifie qu'aucun panneau ne se touche, dans chaque mode et sur 5 tailles d'écran.
- **1.24.0** : centre de gravité combiné calculé pièce par pièce (châssis 1 830 kg, contrepoids 1 300 kg à 1,85 m derrière l'essieu, cariste, mât extérieur qui tourne avec l'inclinaison, sections intérieures qui montent avec les fourches, tablier, charge avec sa hauteur, sa position sur les fourches, son décalage latéral et le déplacement dû à l'inclinaison et à la flexion du mât) ; renversement latéral calculé du côté de la chute (une charge décalée rend ce côté moins stable) ; schéma « Équilibre » en direct dans le tableau de bord (vue de côté et triangle de stabilité) ; calculateur de stabilité : position de la charge sur les fourches, décalage latéral, inclinaison du mât, distance du contrepoids et tableau des moments pièce par pièce.
- **1.23.0** : balancement du chariot : tangage du châssis sur ses pneus (masse totale × accélération × hauteur du centre de gravité combiné) et flexion du mât en porte-à-faux (masse portée × accélération × hauteur de la charge), avec oscillation après l'arrêt ; l'inertie ressentie par la charge inclut ce balancement ; une charge juste en deçà du point d'équilibre peut basculer sur l'appui le plus avancé (bout des fourches ou avant de la palette) si l'inertie l'emporte sur son poids, d'autant plus que les fourches sont hautes ; montée progressive de l'effort de freinage (≈ 0,15 s).
- **1.22.0** : points de contact précis : arête de bascule sur le dessus de la pointe des fourches (dessous du plateau de la palette) ; lâcher quand un coin réel de la charge touche la surface en dessous ; en chute, 98 points de contact répartis sur la charge, surface d'appui réelle sous chaque point (sol, rampe, plateforme, lisses, plateau du camion, autres palettes), arêtes exactes des supports voisins et dessus des fourches (tous les 10 cm, au niveau des ouvertures de la palette) ; résolution par impulsions cumulées (répartition réelle des appuis : une charge ne bascule d'un bord que si son centre de gravité le dépasse) ; hauteur réelle d'une charge tombée enregistrée (elle peut reposer sur une lisse ou une palette) ; vue 3D du chariot : boutons Précédente / Suivante et animation en haut de la fiche, à position fixe.
- **1.21.0** : charge qui glisse au bout des fourches : dès que son centre de gravité dépasse les pointes, elle bascule nez vers le bas en pivotant sur l'arête des pointes (moment de la gravité et de l'inertie au freinage ÷ moment d'inertie autour de l'arête), continue de glisser, puis quitte les fourches (nez au sol ou arrière au-delà des pointes) en gardant sa rotation ; une palette prise seulement du bout des fourches bascule de la même façon.
- **1.20.0** : section Sécurité : une illustration animée (SVG) à droite de chaque rubrique (carte de formation et ceinture, triangle de stabilité et centre de gravité, centre de gravité qui monte avec la charge, remorque retenue au quai, charge en amont dans la rampe, charge longue et charge instable, propane / batterie / plateforme, circulation charge basse et klaxon) ; animations coupées si le poste demande moins d'animations ; accélérateur au clavier en crans de 10 % avec reptation du moteur (chaque cran donne une vitesse distincte : ≈ 2, 4, 6, 8, 10 km/h, puis jusqu'à 12 km/h).
- **1.19.0** : physique d'accélération et de ralentissement par bilan des forces sur la masse réelle (chariot 3 900 kg + charge) : effort de traction de 5 200 N limité en puissance (14 kW), réponse progressive du moteur, régulateur à 12 km/h, résistance au roulement et frein moteur en roue libre, effort de freinage fixe (la charge allonge la distance d'arrêt), gravité dans la pente ; repères mesurés : 0 → 10 km/h en 3,5 s, roue libre depuis 12 km/h ≈ 11 m, freinage à fond à vide ≈ 1,2 m ; démonstrations vérifiées (mêmes accidents).
- **1.18.1** : vue 3D du chariot : fiche de la pièce mise en évidence (bordure jaune, fond plus clair, texte plus gros), entière et sans chevauchement (la liste des pièces défile dessous) ; bouton « Fermer » retiré (la barre de navigation suffit, Échap fonctionne toujours).
- **1.18.0** : inspection avant utilisation en pages avec indicateur d'étapes : 1. Pourquoi inspecter ? (importance de la vérification, chariot défectueux retiré du service), 2. Tour visuel, 3. Essais au poste de conduite, 4. Résultat avec récapitulatif de chaque point ; « Suivant » exige toutes les réponses de la page ; correction : une inspection précédente ne pénalise plus un exercice lancé avec l'inspection désactivée.
- **1.17.0** : barre de navigation de gauche toujours affichée, sauf pendant la conduite (inspection, consignes, parcours, pause, bilan) ; dans la vue 3D du chariot, fiche et liste des pièces dans une colonne à droite ; cliquer une section quitte proprement la vue 3D, la démonstration, le quiz ou la procédure en cours ; scène 3D centrée dans l'espace libre.
- **1.16.0** : accélérateur à crans au clavier (chaque appui sur ↑ ou W ajoute un cran de 20 % qui reste en position ; ↓ ou S freine tant qu'on la tient, puis passe en marche arrière à l'arrêt), barre de l'accélérateur dans le tableau de bord ; carte « chariot en haut » par défaut ; « Le chariot » ouvre directement la vue 3D (plus de page intermédiaire) ; carte des commandes du clavier compacte (10 lignes) qui ne chevauche plus le tableau de bord.
- **1.15.0** : plan de l'entrepôt : chariot vu de dessus (carrosserie, contrepoids, fourches) avec cône de vision vers l'avant ; prochain point toujours affiché (celui de l'étape suivante pendant les étapes sans déplacement) avec sa distance dans le titre du plan ; bouton « Nord en haut / Chariot en haut » (carte qui tourne avec le chariot, comme un GPS), mémorisé sur le poste.
- **1.14.0** : menu dans l'ordre d'apprentissage (Sécurité, Le chariot, Démonstrations, Quiz, Conduite), numéroté ; nouvelle section Quiz qui regroupe les quiz par section, dont un nouveau quiz Démonstrations (« quelle mauvaise pratique a causé l'accident ? », construit à partir des 6 démonstrations) ; pièces du chariot en listes regroupées par partie ; exploration 3D du chariot seul, sans l'entrepôt, sur un plateau sombre.
- **1.13.3** : capot moteur raccourci derrière le siège : le siège ne le traverse plus.
- **1.13.2** : exploration 3D : une pièce ne devient transparente que si elle cache au moins la moitié de la pièce étudiée (centres de ses morceaux réels) ; le châssis ne devient plus transparent pour le marchepied ; vérifié pour les 34 pièces.
- **1.13.1** : correction du démarrage après une mise à jour (« Cannot set properties of null ») : le navigateur gardait l'ancien programme en cache ; les liens vers le programme et le style portent maintenant le numéro de version.
- **1.13.0** : fusion avec la version 1.12.0 ; outil de présentation pour l'enseignant : retrait de tout le suivi des élèves (nom, dossier .json, export/import, espace enseignant, rapports imprimables et signatures) ; nouveau menu sombre avec barre de navigation latérale (Accueil, Le chariot, Sécurité, Dangers, Conduite, Réglages), texte plus gros pour grand écran, théorie en sections repliables ; quiz affichés en grand, sans enregistrement ; plan de l'entrepôt corrigé (il était inversé gauche-droite) et indication de la prochaine destination de l'étape en cours ; retrait de la fenêtre « Qui es-tu ? », du poste partagé (changer d'élève), de l'accueil en diaporama et du thème clair (thème sombre uniquement) ; conservés de la 1.10.0 à 1.12.0 : taille de l'interface pour téléviseur et bouton plein écran ; démonstrations jouées à vitesse réelle au premier passage (on voit la vraie chute, gravité 9,81 m/s²), ralenti seulement à la reprise ; vue cabine plus lisible : protège-conducteur jaune, lampe de cabine douce, ombres moins noires.
- **1.12.0** : fenêtre « Qui es-tu ? » au démarrage et à chaque changement d'élève (nom pour enregistrer sa progression, ou « Continuer sans nom » ; Entrée pour valider) ; page d'accueil allégée en écrans successifs illustrés (découvrir, dangers, s'exercer, progression), guide détaillé dans une section repliable ; menus et fenêtres opaques (la 3D ne gêne plus la lecture) ; procédures guidées accessibles sans nom.
- **1.11.0** : poste partagé par plusieurs élèves (téléviseur de la classe) — bouton « 👥 Changer d'élève », rappel « Élève : … — Pas toi ? » au début de chaque activité notée ; Espace enseignant « élèves enregistrés sur ce poste » (tableau, rapports, CSV sans export ni import) ; sauvegarde de tout le poste en un seul fichier, restaurable sur ce poste ou importable avec les dossiers remis par les élèves.
- **1.10.0** : interface pensée pour le téléviseur interactif 16:9 — thème clair par défaut (thème sombre en option), menu en barre latérale avec contenu large sur plusieurs colonnes (beaucoup moins de défilement), réglage « Taille de l'interface » (automatique, grande, très grande), bouton plein écran ; entrepôt plus lumineux avec luminaires. Modèle 3D : protège-conducteur et siège retravaillés, volant perpendiculaire à la colonne, clé qui tourne sur son axe, inverseur de marche visible, cariste avec jambes et bras articulés (mains sur la molette et le levier), piétons avec bras, essieu directeur arrière (fusées, biellettes, vérin) et géométrie d'Ackermann. Physique : palette posée exactement sur les fourches (plus de fourche à travers le bois), dépose avec fourches inclinées (la palette pivote sur un bord), renversement qui s'arrête sur la première pièce touchant le sol, cariste sans ceinture éjecté lors d'un choc ou d'un renversement (nouvelle faute critique). Démos : caméras qui montrent l'action et le résultat. Exploration : transparence seulement de près, sans clignotement.
- **1.9.2** : mode « Découvrir le chariot » : la pièce choisie est mise en évidence par un contour et une teinte (plus de boîte englobante), arrière-plan sombre, animations jouées deux fois puis arrêtées (bouton « Revoir l'animation ») ; chapes des vérins d'inclinaison fixées visiblement sur les montants du mât.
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
