# Standard de présentation des formations

Version 1.99.0. Ce document est le **standard unique** de présentation des quatre formations :
chariot élévateur, camion-grue, chargeur sur roues et pont roulant.
Il remplace les règles et les propositions des versions précédentes (1.98.4).
Une autre IA (Gemini) l'a relu : elle a validé les règles R1 à R8, tranché R2 et R5, et ajouté R9 à R11.

- **Section 1** : le contexte et les règles générales.
- **Section 2** : les règles R1 à R11, à appliquer partout.
- **Section 3** : les variables CSS communes.
- **Section 4** : ce qui a été corrigé dans le chariot élévateur (1.99.0).
- **Section 5** : ce que la personne qui vérifie doit regarder.

Site du chariot élévateur : https://mathieuocp.github.io/chariotelevateur/

## 1. Contexte et règles générales

### Public et contexte
- **Public** : des travailleurs adultes, au Québec. Certains lisent difficilement.
- **Projection** : l'écran est projeté en classe sur un téléviseur et lu de loin. Il sert aussi seul, à l'ordinateur.
- **Images d'abord** : une image claire remplace le texte partout où c'est possible.
- **Essentiel seulement** : pas de remplissage, pas de notes techniques à l'écran.
- **Couleurs du SAE** :
  - marine `#1e516d` ;
  - bleu `#2b7399` ;
  - bleu moyen `#4590b7` ;
  - bleu clair `#78b9d9` ;
  - rouge `#da3a42` ;
  - gris `#babbbd`.
- **Polices** : Barlow pour le texte, Barlow Condensed pour les titres.

### Deux apparences
- **Classique** : l'apparence par défaut. Les personnes qui révisent le contenu ne voient pas l'apparence changer sans prévenir.
- **Claire** : en option, dans les réglages (⚙, « Apparence »). Elle change les pages du cours, pas l'écran de conduite.
- Les deux apparences suivent ce standard. Toute modification se vérifie dans les deux.

### Taille du texte (réglage A− / A+)
- **Menu de gauche** : il garde sa taille de 100 % à 115 %. À 130 % et à 150 %, il passe à une seule taille plus grande, × 1,15.
- **Contenu** : il n'est jamais plus petit que le texte du menu. S'il manque de place, la page défile au lieu de rapetisser.
- Les tailles en pixels de ce document sont données **à 100 %**. Elles suivent le réglage A− / A+.

### Écran de conduite (ordinateur) : deux colonnes et un tableau de bord, sans chevauchement
- **Colonne de gauche** (demandes 52 et 62) :
  - « À faire maintenant » : une seule consigne et la ligne du panneau Commandes qui lui correspond ; l'historique et la narration derrière des boutons ;
  - dessous, l'aide à l'approche, quand elle sert (à droite de la colonne si la hauteur manque) ;
  - en bas, « Stabilité », la même qu'en Prévention : vue de dessus (triangle) et vue de côté (mât, fourches, tablette visée).
- **Colonne de droite** :
  - en haut, la barre du score et ses six boutons (R5) ;
  - dessous, le plan ;
  - en bas, « Commandes » : seulement les commandes de l'exercice, groupées par tâche.
- **En bas, au centre** : le tableau de bord, le même en Prévention et en Conduire. Ceinture, moteur, gyrophare, frein P et klaxon en gros boutons ; la vitesse et l'inverseur (avant, neutre, arrière : cliquables).
- **Stabilité** : le triangle de stabilité change de couleur, avec un seul mot : Stable, Limite proche ou Risque de basculement. Une seule plaque de capacité.
- **Couleurs d'état** : vert (normal), jaune (limite proche) et rouge (risque). Les mêmes seuils partout : 60 % et 85 %.
- **Couleurs des tâches**, les mêmes dans l'image du clavier et la carte Commandes :
  - Démarrer : orange ;
  - Rouler : vert ;
  - Fourches : bleu ;
  - Regarder : violet ;
  - Quai : turquoise.
- **Ce qui clignote** : la commande à utiliser maintenant, dans la carte Commandes et dans le tableau de bord.

### Textes
- **Style** : français du Québec, vouvoiement, une idée par phrase.
- **Ordre** : ce qu'on voit d'abord, puis le mécanisme. Le geste vient à la fin, à l'impératif.
- **Mots doux** : pas de mots alarmistes.
- **Nombres** : toujours avec leur unité. Pas d'abréviation dans ce que la narration lit.
- **Loi 101** : aucun mot anglais à l'écran. Noms de touches en français (Maj, Échap, Entrée).
- **Détail** : voir `docs/textes-formation.md`, section 2.

## 2. Règles R1 à R11

### R1. Coins
- **4 px** pour les panneaux, les boutons, les touches, les étiquettes et les fenêtres.
- **999 px (pilule)** seulement pour les très petites pastilles d'état (voyants, barres de progression).
- Aucun autre rayon dans l'écran de conduite et dans les fenêtres.

### R2. Grille et largeur des colonnes
- **Marge au bord de l'écran** : 12 px.
- **Écart entre panneaux** : 12 px.
- **Marge intérieure des panneaux** : 12 px.
- **Une largeur par colonne** : tous les panneaux d'une colonne ont la largeur de la colonne.
- **Largeur plafonnée** : 280 px à 100 %, et jamais plus de 22 % de la largeur de l'écran. La vue 3D reste dominante.
  Exception (demande 62) : la colonne de gauche, qui porte les deux vues de la Stabilité, va jusqu'à 380 px à 100 % et 30 % de l'écran.
- **Panneaux fixes** : on ne les déplace pas (pas de glisser-déposer).
- **Repli en un clic** : un bouton `—` / `+` au bout du titre du **Plan** et de **Stabilité** (et de Commandes).
  - Il marche à la souris, au toucher et au clavier : bouton qui a le focus, puis Entrée ou Espace. Tout le titre sert aussi de poignée.
  - Espace reste le frein après un clic de souris sur un bouton : seul un bouton qui a le focus du clavier prend Espace.
  - Le choix est mémorisé sur le poste, avec les autres réglages.
  - Stabilité repliée garde son mot d'état dans le titre : Stable, Limite proche ou Risque de basculement.
  - Stabilité repliée se range sous le plan : la colonne reste tassée vers le haut.
  - S'il manque de hauteur, le plan se retire. Replier Stabilité lui redonne sa place.

### R3. Bordures
- **1 px gris** pour tous les panneaux.
- Une couleur seulement pour signaler un état : bleu pour la sélection ou la commande à utiliser ; jaune ou rouge pour une alerte.
- Pas de pointillés, pas de bordure épaisse.

### R4. Fonds
- Un seul fond de panneau dans l'écran de conduite : `rgba(26, 30, 34, .9)`.
- Aucun bloc clair dans un écran foncé : la plaque de capacité aussi est foncée, avec un filet.

### R5. Boutons de commande
- **Une seule hauteur** : 44 px à 100 %.
- **Un dessin et un mot court sous le dessin**, pour tous les boutons de la barre du score. Aucun bouton à dessin seul.
  - Barre du score : Vue, Son, Pause, Où suis-je ?, Tour, Terminer.
  - Sur ordinateur : trois colonnes, deux rangées. Sur tablette et téléphone : deux colonnes, trois rangées.
- **Terminer** a un emplacement fixe et réservé : la dernière place de la grille. Hors conduite libre, cette place reste vide. La barre ne change jamais de taille.

### R6. Typographie : une échelle de 4 tailles (à 100 %)
- **Titre de panneau** : 13 px, majuscules. Les mots des boutons de la barre du score ont aussi 13 px.
- **Texte** : 16 px. Les listes compactes (carte Commandes, légendes) : 14 px au plus.
- **Consigne** (« À faire maintenant ») : 22 px.
- **Chiffre important** (score) : 28 px.
- **Minimum à l'écran** : 12 px réels (taille × zoom), aussi sur téléphone. Un dessin trop petit (Stabilité sur téléphone) garde ses chiffres et retire ses légendes secondaires.
- **Lignes de la carte Commandes** : deux lignes au plus, jamais un mot seul sur une ligne. Colonne étroite : les lignes à trois commandes prennent le nom de la tâche (Démarrer, Regarder).

### R7. Fenêtres par-dessus
- Visite guidée, pause, bilan, quiz : la même famille que les panneaux.
- Mêmes coins (4 px), même bordure (1 px), titre en Barlow Condensed.
- Une fenêtre tient dans l'écran sans couper son contenu (téléphone à l'horizontale : boutons sur deux colonnes).
- La carte de la visite guidée ne cache jamais la zone qu'elle montre : s'il manque de place, elle se rétrécit à côté.
- La ligne « Manette : … = Suivant » s'affiche seulement si une manette est branchée.

### R9. Téléphone : le contenu d'abord (demande du 22 déc. 2026)
Styles : `app/mobile.css`, chargé en dernier, actif seulement avec `body.phone-ui`. Le téléviseur, l'ordinateur et l'iPad ne changent pas.
1. **Le contenu commence dans le premier tiers de l'écran.** Sur un iPhone à la verticale, le texte d'une fiche se lit sans faire défiler.
2. **En-tête d'une ligne** : numéro et titre. L'objectif tient sur une ligne ; on le touche pour le lire au complet. À l'horizontale, l'objectif est caché.
3. **Les images servent le contenu** : au plus le quart de l'écran pour le dessin d'une fiche ; dans une liste (Prévention, Simulateur), une petite image à gauche du titre.
4. **Une seule échelle de texte sur tous les téléphones** : 18 px pour le point d'une fiche (16 px à l'horizontale), 20 px pour son titre, 14 px pour les objectifs et les risques, 12 px au minimum.
5. **Les flèches et la position (1 / 7) restent visibles** en bas, au-dessus de la barre (à l'horizontale : sous le texte).
6. **Cibles tactiles de 44 px** (36 px à l'horizontale, faute de hauteur).
7. **À l'horizontale : dessin à gauche, texte et flèches à droite.** Aucun bandeau ne prend plus de 15 % de la hauteur.
8. **Catégories de Sécurité en pastilles de texte**, sans vignettes ; les outils du formateur (tout décocher) sont cachés sur téléphone.
- Vérifier : iPhone 13 (390 × 844 et 844 × 390) et Android (Pixel 7, 412 × 915), dans les trois apparences.

### R8. Vérification
- À chaque changement de présentation, une capture :
  - ordinateur 1920 × 1080 à 100 % ;
  - portable 1366 × 768 à 150 % (fenêtre de 911 × 512) ;
  - téléphone à l'horizontale (874 × 330, tactile) et à la verticale (390 × 844).
- Dans les deux apparences, Classique et Claire.
- On compare les largeurs, les coins, les alignements et les textes avec ces règles. Aucun texte coupé, aucun mot anglais.

### R9. Pages du cours (écran 16:9)
- Le contenu principal est **centré**, avec une largeur d'au plus **1240 px** (à 100 %).
- Les lignes de texte restent courtes sur grand écran. Le menu de gauche ne change pas.
- La largeur suit le réglage A− / A+ : la longueur des lignes, en mots, reste la même.
- Cette règle remplace l'ancienne consigne « pages alignées à gauche, Sécurité sur toute la largeur ».

### R10. Rendu 3D : 1080p au plus
- La vue 3D ne dessine jamais plus de pixels qu'un écran **1920 × 1080**, même sur un téléviseur 4K ou un écran à haute densité.
- Les textes HTML (panneaux, pages) restent nets : seule la vue 3D est plafonnée.
- Le régulateur de qualité peut encore réduire la résolution si l'image saccade.

### R11. Cohérence de l'écran de conduite et de l'aide
- **Étiquette de la cible** (« P1 · 10 m ») : jamais derrière un panneau.
- **Aucun indicateur en double** : un seul bloc Stabilité ; la vitesse et l'inverseur au tableau de bord ; les fourches (hauteur, inclinaison, écartement) seulement dans la vue de côté de la Stabilité (demande 62).
- **Touche C** : l'aide du clavier donne les noms officiels des vues : **Vue poursuite**, **Vue cabine**, **Vue fourches**, **Vue cinéma**, dans cet ordre.

## 3. Variables CSS communes

Définies une seule fois dans `:root`, à la fin de `app/style.css` (bloc « STANDARD DE PRÉSENTATION »).
Les pages du cours et l'écran de conduite les utilisent. Les quatre formations copient ce bloc tel quel.

| Variable | Valeur | Règle |
|---|---|---|
| `--std-r` | 4px | R1 |
| `--std-pill` | 999px | R1 |
| `--std-edge`, `--std-gap`, `--std-pad` | 12px | R2 |
| `--std-col-max` | 280px (et 22 % de l'écran au plus) | R2 |
| `--std-line` | 1px solid #70767d | R3 |
| `--std-sel` | #78b9d9 | R3 |
| `--std-ok`, `--std-near`, `--std-risk` | #34d07a, #f5b800, #ff5a4e | couleurs d'état |
| `--std-bg` | rgba(26, 30, 34, .9) | R4 |
| `--std-btn-h` | 44px | R5 |
| `--std-fs-title`, `--std-fs-text`, `--std-fs-cue`, `--std-fs-num` | 13px, 16px, 22px, 28px | R6 |
| `--std-font`, `--std-font-title` | Barlow, Barlow Condensed | R6, R7 |
| `--std-page-max` | 1240px | R9 |

La largeur réelle des colonnes (`--col-w`) est calculée par `layoutDesk()` (`src/main.js`, constantes `COL_MAX` et `COL_PCT`).
Le plafond du rendu 3D est `MAX_RENDER_PX` (`src/main.js`, `pixelRatio()`).
L'apparence Claire reprend le même rayon (`--tc-r: 4px` dans `app/theme-clair.css`).

## 4. Corrections appliquées au chariot élévateur (1.99.0)

Largeur réelle des panneaux à l'écran, en pixels de la fenêtre.

| Panneau | 911 × 512 avant | 911 × 512 après | 1920 × 1080 avant | 1920 × 1080 après |
|---|---|---|---|---|
| Colonne de gauche (consigne, commandes) | 289 | 201 (22 %) | 391 | 322 |
| Barre du score | 464 | 201 | 622 | 322 |
| Plan | 306 (retiré) | 201 (retiré si Stabilité est ouverte) | 483 | 322 |
| Stabilité | 306 | 201 | 483 | 322 |

911 × 512 = portable 1366 × 768 à 150 %. À 1920 × 1080, l'interface de conduite est à 115 % : 280 px × 1,15 = 322 px.

- **R1** : coins de 4 px pour les panneaux, les boutons (barre du score, tableau de bord, plan), l'étiquette de l'étape, l'état « Stable », l'avertissement, la visite guidée et toutes les fenêtres (avant : 2, 6, 16, 20 et 999 px).
- **Contrôle de qualité** : rayons restants ramenés à 4 px (tableau de bord, légende, boutons du plan, réglette du volume, étiquette de la cible, leviers tactiles, fenêtre Pause) ; Espace active le bouton de repli qui a le focus ; étiquette de la cible jamais derrière Stabilité sur téléphone ; Pause tient sur téléphone ; textes du téléphone à 12 px au moins.
- **R2** : colonnes plafonnées et de même largeur ; marge, écart et marge intérieure de 12 px ; bouton `—` / `+` au titre du Plan, de Stabilité et de Commandes, mémorisé dans les réglages.
- **R3** : plus de pointillés autour de la commande à utiliser (trait bleu plein) ; plus de bordure épaisse au-dessus de la consigne.
- **R4** : plaque de capacité foncée, avec un filet.
- **R5** : six boutons identiques, dessin et mot dessous ; Terminer à une place fixe.
- **R6** : titres 13 px, consigne 22 px, score 28 px. Le numéro de l'étape devient « 1 / 13 » pour tenir sur la ligne du titre.
- **R7** : visite guidée et fenêtres à coins de 4 px et filet de 1 px ; plus de bande épaisse en haut de la visite.
- **R9** : pages du cours centrées, 1240 px au plus.
- **R10** : rendu 3D plafonné à 1920 × 1080 pixels (avant : 2,8 millions de pixels).
- **R11** : la vue de côté du mât, qui répétait la hauteur et l'inclinaison des fourches du tableau de bord, est retirée du bloc Stabilité sur ordinateur. L'aide de la touche C, la visite guidée et la carte Commandes nomment les trois vues officielles.

## 5. Pour la personne qui vérifie

- **Comment voir l'écran de conduite** : ouvrez le site, choisissez la section Conduire, puis « Découverte du simulateur ». Faites aussi la visite guidée, un exercice et la conduite libre (bouton Terminer).
- **Pages à regarder** : Accueil, Sécurité, Le chariot, Prévention et Révision, en Classique et en Claire.
- **Repli** : repliez et dépliez le Plan et Stabilité à la souris, au clavier et au toucher ; rechargez la page : le choix reste.
- **Pour chaque écart, donner** :
  - l'endroit ;
  - ce qui ne va pas ;
  - la règle (R1 à R11) à appliquer.
