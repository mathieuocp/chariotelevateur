# Scénario : visite guidée de l'écran de conduite (narration qui guide)

Étape C2 de la chaîne (guide maison, section 6) : textes et narration de la visite (`src/tour.js`, gabarit G1).
À valider par l'expert du métier avant la production. Source de l'écran : `index.html` et `src/tour.js`
de la branche `claude/correctifs-199`.

## Principes

- **Une voix de formateur, à côté du participant.** La narration ne lit pas la carte : elle montre où regarder,
  nomme chaque élément au moment où il s'éclaire, dit à quoi il sert, puis donne le geste.
- **Un élément éclairé à la fois.** `[surligne : X]` : l'élément X s'éclaire (projecteur secondaire dans le panneau)
  au début de la phrase qui le nomme, et reste éclairé jusqu'au repère suivant. Le panneau entier reste éclairé en fond.
- **La carte ne répète pas la voix.** Une image d'abord, puis une phrase courte au plus, avec d'autres mots.
- **Rythme.** Une pause d'environ 0,6 s entre deux repères `[surligne]`. Chaque étape dure 25 s au plus.
  La personne avance quand elle est prête : rien ne passe tout seul.
- **Pour continuer** (la même pour toutes les étapes, dite seulement à l'étape 1) : bouton **Suivant**.
  Clavier : Entrée ou flèche droite. Manette : bouton du bas. Tactile : toucher Suivant. Dernière étape : **Commencer**.
- **Variantes** seulement quand l'appareil change ce qu'on voit (le tableau de bord n'existe qu'à l'ordinateur ;
  sur tablette et téléphone, les commandes sont à l'écran).

Durée estimée (narration seule, débit posé de 140 à 150 mots par minute) : **environ 3 min 20 s à 3 min 35 s** au clavier
(12 étapes, environ 500 mots). Manette : à peu près la même. Tactile : environ 3 min (11 étapes).
Étape la plus longue : 23 s environ (étape 5).

---

## Étape 1 : Présentation

- **Écran** : carte au centre ; tous les panneaux visibles, assombris.
- **Narration** :
  « Bienvenue dans le simulateur.
  Cette visite présente l'écran, un panneau à la fois.
  Certaines aides de l'écran n'existent pas sur un vrai chariot.
  Elles facilitent la compréhension pendant la formation.
  Sur un vrai chariot, votre observation les remplace.
  Pour continuer, choisissez Suivant. »
- **Carte** : image : plan miniature de l'écran, les panneaux numérotés dans l'ordre de la visite. Texte : « Aides de formation : absentes d'un vrai chariot. »
- **Action** : Suivant.

## Étape 2 : À faire maintenant

- **Écran** : panneau `#hud-steps`.
- **Narration** :
  « [surligne : panneau À faire maintenant] Ce panneau est votre point de départ.
  [surligne : consigne `#step-text`] Il affiche l'action à faire maintenant.
  [surligne : dessin de la commande `#step-hint`] Le dessin montre la commande à utiliser.
  Ensuite, l'action suivante s'affiche au même endroit.
  [surligne : bouton Historique] Historique montre l'objectif et les actions faites.
  Avant chaque action, regardez ce panneau. »
- **Carte** : image : la consigne « Attachez votre ceinture » avec son dessin. Texte : « Une action à la fois. »
- **Action** : Suivant.

## Étape 3 : Tableau de bord, les commandes du poste

- **Écran** : panneau `#hud-dash`, puis ses boutons, un à la fois.
- **Narration** :
  « [surligne : tableau de bord] Le tableau de bord fonctionne un peu comme celui du chariot.
  [surligne : Ceinture] La ceinture.
  [surligne : Moteur] Le moteur.
  [surligne : Frein P] Le frein de stationnement.
  [surligne : Klaxon] Le klaxon, pour signaler votre présence.
  Un bouton allumé indique une fonction active.
  Pour agir, cliquez sur le bouton ou utilisez la commande qui clignote. »
- **Ajout dans les exercices du quai seulement** (boutons visibles), avant « Un bouton allumé » :
  « [surligne : Retenue] La retenue de remorque immobilise la remorque au quai.
  [surligne : Niveleur] Le niveleur de quai fait le pont entre le quai et la remorque. »
- **Carte** : image : un bouton éteint et le même bouton allumé. Texte : « Allumé : fonction active. »
- **Action** : Suivant.
- **Variante tactile** (pas de tableau de bord) : surligne le bouton **Prêt à rouler** (`#ctx-acts`).
  « [surligne : Prêt à rouler] Sur écran tactile, ce bouton attache la ceinture, démarre le moteur et desserre le frein de stationnement.
  [surligne : Klaxon] Le klaxon est au-dessus des pédales.
  Un bouton allumé indique une fonction active.
  Pour agir, touchez le bouton. »

## Étape 4 : Tableau de bord, les instruments

- **Écran** : partie droite de `#hud-dash` (`.dd-inst`), puis chaque instrument.
- **Narration** :
  « [surligne : vitesse] La vitesse s'affiche ici, en kilomètres à l'heure.
  [surligne : barre de l'accélérateur, clavier seulement] La barre dessous montre l'accélérateur.
  [surligne : inverseur] L'inverseur montre le sens de marche : avant, neutre ou arrière.
  [surligne : fourches] La hauteur des fourches est en mètres.
  [surligne : inclinaison] L'inclinaison du mât est en degrés.
  Surveillez la vitesse et les fourches. »
- **Carte** : image : l'inverseur, avant allumé. Texte : « Sens de marche, vitesse, fourches. »
- **Action** : Suivant.
- **Variante manette et tactile** : supprimer la phrase de la barre de l'accélérateur (elle n'existe qu'au clavier).
  Tactile : surligner dans le panneau Stabilité la vitesse (`.gauge-big`), puis les valeurs (`.gauges`) ; même texte.

## Étape 5 : Stabilité, le triangle

- **Écran** : panneau `#hud-bl`, puis la vue de dessus (`#g-meter`), puis le mot d'état (`#gm-state`).
- **Narration** :
  « [surligne : panneau Stabilité] Ce panneau est une aide de formation.
  [surligne : triangle] Le triangle de stabilité relie les roues avant et le pivot de l'essieu arrière.
  [surligne : point] Le point est le centre de gravité du chariot et de sa charge.
  Freiner, tourner ou lever haut déplace ce point.
  [surligne : mot d'état] Le mot d'état suit le point.
  Gardez le point à l'intérieur du triangle. »
- **Carte** : image : trois petits triangles, le point à l'intérieur (vert), près du bord (jaune), dehors (rouge). Texte : « Point dans le triangle : chariot stable. »
- **Action** : Suivant.

## Étape 6 : Stabilité, les roues, le mât et la plaque

- **Écran** : panneau `#hud-bl`, puis les pourcentages des roues, la vue de côté (`#mast-view`), la plaque (`.st-plate`).
- **Narration** :
  « [surligne : pourcentages des roues] Les pourcentages donnent la part du poids sur chaque roue.
  [surligne : vue de côté] À droite, la vue de côté montre le mât et les fourches.
  [surligne : plaque de capacité] La plaque de capacité donne la charge permise.
  Jusqu'à 3 mètres de hauteur, 2 000 kilogrammes.
  Au-dessus, 1 200 kilogrammes.
  Avant de lever, comparez la charge à la plaque. »
- **Carte** : image : la plaque de capacité agrandie. Texte : « Plus haut, moins lourd. »
- **Action** : Suivant.

## Étape 7 : Plan

- **Écran** : panneau `#map-panel`, puis le chariot, la ligne, un piéton, une allée piétonne. Le bouton « ? » (légende) n'est pas nommé : sa légende se lit à l'écran.
- **Narration** :
  « [surligne : plan] Le plan montre l'entrepôt vu de haut.
  [surligne : votre chariot] Le triangle, c'est votre chariot.
  [surligne : ligne] Pendant un défi, une ligne trace le chemin jusqu'au prochain objectif.
  [surligne : piéton] Les points orange sont des piétons.
  [surligne : allée piétonne] Les bandes vertes sont les allées piétonnes.
  Le piéton a toujours la priorité.
  Avant de rouler, repérez les piétons. »
- **Carte** : image : un piéton orange sur une allée verte, le chariot arrêté devant. Texte : « Priorité au piéton, toujours. »
- **Action** : Suivant.

## Étape 8 : Évaluation

- **Écran** : panneau `#hud-tr`, puis le score, Son, Pause et, en conduite libre, Terminer.
- **Narration** :
  « [surligne : score] Chaque situation commence avec 100 points.
  Chaque manœuvre qui ne respecte pas les règles de sécurité retire des points.
  Ces points sont indicatifs : ils attirent votre attention sur les gestes à améliorer.
  [surligne : Son] Ce bouton coupe ou remet le son.
  [surligne : Pause] Pause arrête la conduite.
  [surligne : Terminer, conduite libre seulement] En conduite libre, Terminer affiche le bilan.
  Aucune limite de temps : prenez le vôtre. »
- **Carte** : image : le score 100 et le bouton Pause. Texte : « 100 points au départ, à titre indicatif. »
- **Action** : Suivant.

## Étape 9 : Trois vues

- **Écran** : bouton Vue, puis Où suis-je ?, puis Tour (`#hud-tr`).
- **Narration** :
  « [surligne : Vue] Le bouton Vue change de vue : Vue extérieure, Vue cabine, Vue fourches.
  La Vue fourches aide à aligner les fourches.
  [surligne : Où suis-je ?] Où suis-je ? montre le chariot et sa cible.
  [surligne : Tour] Tour fait le tour du chariot.
  Ces deux aides sont propres au simulateur.
  Sur le terrain, regardez autour de vous. »
- **Carte** : image : les trois vues en vignettes, dans l'ordre. Texte : « Changez de vue au besoin. »
- **Action** : Suivant.

## Étape 10 : Commandes

- **Écran** : panneau `#ctrl-card`, puis chaque groupe de commandes, dans sa couleur (S7).
- **Narration (clavier)** :
  « [surligne : panneau Commandes] Le panneau Commandes montre seulement les commandes de l'activité.
  Chaque tâche a sa couleur.
  [surligne : groupe Démarrer] Orange pour démarrer.
  [surligne : groupe Rouler] Vert pour rouler.
  [surligne : groupe Fourches] Bleu pour les fourches.
  [surligne : groupe Regarder] Violet pour regarder et klaxonner.
  La commande à utiliser maintenant clignote. »
  Exercices du quai, avant la dernière phrase : « [surligne : groupe Quai] Turquoise pour le quai. »
- **Narration (manette)** : même texte, avec le dessin de la manette (`.pad-icons`) ; les boutons du groupe nommé s'éclairent.
- **Narration (tactile)** : les commandes sont à l'écran.
  « [surligne : volant] Le volant se tourne avec le doigt.
  [surligne : inverseur] L'inverseur choisit le sens : avant, neutre ou arrière.
  [surligne : pédales] L'accélérateur est à droite, le frein à gauche.
  [surligne : leviers] Les leviers lèvent, inclinent et écartent les fourches.
  Gardez un doigt près du frein. »
- **Narration (pupitre)** : « Le pupitre fonctionne comme un vrai chariot. La commande à utiliser maintenant clignote à l'écran. »
- **Carte** : image : une ligne de commande qui clignote. Texte : « Une couleur par tâche. »
- **Action** : Suivant.

## Étape 11 : Le clavier, ou la manette (pas d'étape au tactile ni au pupitre)

- **Écran** : carte large au centre, l'image du clavier complet (G2) ou le dessin de la manette (G4).
- **Narration (clavier)** :
  « Cette image montre le clavier en entier.
  Chaque touche utilisée a la couleur de sa tâche.
  Si vous roulez de la main gauche, choisissez Gauche. »
- **Narration (manette)** :
  « Ce dessin montre la manette en entier.
  Chaque bouton porte le dessin de sa fonction. »
- **Carte** : l'image seule, avec la légende des couleurs. Pas de phrase.
- **Action** : Suivant.

## Étape 12 : À vous

- **Écran** : la consigne de `#hud-steps` et, en même temps, la ligne qui clignote dans `#ctrl-card` (tactile : le bouton Prêt à rouler).
- **Narration** :
  « [surligne : consigne] Votre première action s'affiche ici.
  [surligne : commande qui clignote] Sa commande clignote dans le panneau Commandes.
  À la fin d'une manœuvre, posez les fourches au sol, à plat ou légèrement inclinées vers l'avant.
  Choisissez Commencer. »
- **Carte** : image : flèche de la consigne vers la commande qui clignote. Texte : « Consigne ici, commande là. »
- **Action** : Commencer (la visite se ferme, la conduite reprend).

---

## Pour la suite : un guidage qui s'efface

Le principe : d'abord on montre, puis on guide, puis on laisse faire (P5). Les rappels de sécurité restent à tous les niveaux.

| Moment | À faire maintenant | Commandes | Plan | Narration |
|---|---|---|---|---|
| Découverte et défis Débutant | Une action à la fois, avec le dessin de la commande. | La commande clignote. | Ligne jusqu'à l'objectif. | Dit chaque nouvelle action, la première fois seulement. |
| Défis Intermédiaire | Une étape de la tâche (« Déposez la palette sur la lisse du bas »), sans la commande. | Clignote seulement après une hésitation (délai à confirmer). | Ligne jusqu'à l'objectif. | Seulement les nouveautés et les rappels de sécurité. |
| Défis Avancé | Seulement l'objectif de l'exercice. | Ne clignote plus. | Ligne jusqu'à l'objectif. | Rappels de sécurité seulement. |
| Conduite libre | Aucun objectif imposé. | Ne clignote plus. | Pas de ligne. | Rappels de sécurité seulement. |

- **Courtes visites au bon moment** : le premier exercice du quai éclaire la Retenue et le Niveleur avec leurs deux phrases
  de l'étape 3 ; la première charge levée rappelle la plaque de capacité (étape 6).
- **Rappels de sécurité** (tous les niveaux) : le mot d'état du panneau Stabilité qui change, un piéton proche,
  la vitesse au-dessus de la limite.
- **La visite complète** s'affiche au premier lancement seulement ; elle se revoit depuis l'écran Pause.

---

## Révision (grille `docs/grilles/redaction.md`)

| Ligne | Résultat | Remarque |
|---|---|---|
| RD1 | OK | « formateur » et « participant » ne paraissent pas dans les textes dits. |
| RD2 | OK | Plus de « Voici », « Voyons », « vous allez ». Le brouillon du propriétaire est réécrit dans ce sens. |
| RD3 | OK | Aucun mot alarmiste ; « Risque de basculement » est le mot d'état officiel. |
| RD4 | OK | « observation » à l'étape 1. |
| RD5 | OK | Phrase dite la plus longue : 17 mots (étape 3, variante tactile ; étape 12, phrase du stationnement de P12). |
| RD6 | OK | Chaque étape finit par un geste à l'impératif, sauf l'étape 11 manette (description seule) et l'étape 10 clavier (« La commande … clignote ») : voir doute 1. |
| RD7 | OK | 3 mètres, 2 000 kilogrammes, 1 200 kilogrammes, 100 (score, sans unité). |
| RD8 | OK | Aucun texte de carte ne reprend son titre. |
| RD9 | OK | « Frein P », « AV », « N », « AR », « km/h » ne sont jamais dits : « frein de stationnement », « avant, neutre ou arrière », « kilomètres à l'heure ». |
| RD10 | OK | Aucun nom de touche ; « la commande qui clignote » et le dessin la montrent. |
| RD11 | OK | |
| RD12 | OK | |
| RD13, RD14 | Sans objet | Aucune touche nommée. |
| RD15 | OK | Vue extérieure, Vue cabine, Vue fourches, dans l'ordre. |
| RD16 | OK | Triangle de stabilité, centre de gravité, Stable, Limite proche, Risque de basculement. |
| RD17 | OK | Plaque de capacité, inverseur, frein de stationnement, retenue de remorque, niveleur de quai, allée, piéton. |
| RD19 | OK | « 2 000 kg » et « 1 200 kg » avec espace insécable dans le code. |
| RD20 | OK | Plaque : 2 000 kg jusqu'à 3,0 m, 1 200 kg au-dessus (`index.html`, `.st-plate`). Phrase du piéton identique à `src/data.js` et `src/demos.js`. Stationnement identique à P12. |

**Doutes qui restent**

1. Étape 10 (clavier) : elle finit sur une description. La dernière phrase pourrait devenir un geste,
   « Suivez la commande qui clignote. » ; le geste est déjà donné à l'étape 12, d'où le choix actuel.
2. À l'écran, hors du scénario : « Frein P », « AV / N / AR », « Incl. », « Écart. », « Accél. » (commandes tactiles)
   sont des abréviations que R12 ne permet pas à l'écran (seuls kg, m, km/h, art.). À trancher avec le graphiste.
3. `index.html` garde le titre « État du chariot » (`#hud-tl`, et `.st-t` du panneau Stabilité). R20 l'interdit ;
   à vérifier s'il s'affiche encore.
4. Le bouton s'appelle « Tour » à l'écran et « Faire le tour » dans son infobulle : un seul nom à choisir.
   « Tour » peut aussi se confondre avec la visite.
5. Étape 7 : le chariot est-il bien un triangle sur le plan (légende « Votre chariot ») ? À confirmer sur une capture.
6. Prononciation à écouter : « Où suis-je ? », « 2 000 », « Frein P » (jamais dit, mais présent dans le titre affiché).
   Toute correction va dans `forVoice`.
7. Tous ces textes sont nouveaux : chacun crée un nouvel enregistrement MP3 à la fusion (T8).
