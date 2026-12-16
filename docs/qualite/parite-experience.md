# Parité de l'expérience des quatre formations

Complète `docs/qualite/parite.md` (code) : ici, un navigateur ouvre les quatre formations et mesure ce que voit le participant.
Outil : `node tools/parite/experience.cjs <dossier des quatre dépôts> <sortie>` (7 écrans : 1920 × 1080 et 1366 × 768 à 100 % et 150 %, iPad, iPhone vertical et horizontal).
Versions mesurées : Chariot 1.99.66, Pont roulant 0.9.37, Chargeur 0.9.31, Camion-grue 0.8.50. Mesuré le 16 décembre 2026.

| Volet | Critère | Chariot | Pont roulant | Chargeur | Camion-grue | Suggestion |
|---|---|---|---|---|---|---|
| Menu | Quatre sections numérotées, puis Simulateur, même ordre | ✓ | ✓ | ✓ | ✗ 5 sections (Signaux) | Décider : Signaux reste une section propre au camion-grue, ou devient un thème de la Sécurité (comme au pont). |
| Menu | Section 2 nommée « Le + machine » | Le chariot | Le pont | Le chargeur | ✗ Camion-grue | Camion : « Le camion-grue ». |
| Menu | Largeur et texte du menu identiques (264 px / 15,5 px à 90 % ; 288 px / 19,8 px à 150 %) | ✓ | ✓ | ✓ | ✓ | — |
| Téléphone | Barre du bas : Cours · Simulateur · Narration · Options | ✓ | ✓ | ✓ | ✗ Accueil · Cours · Le camion · Pratique · Plus | Camion : reprendre la barre du chariot. |
| Accueil | Bouton « Débuter la section 1 » | ✓ | ✓ | ✓ | ✗ « Ouvrir la section 1 » | Camion : « Débuter la section 1 ». |
| Accueil | Cartes de parcours avec pictogramme (1 · ✓) | ✓ | ✗ sans pictogramme | ✓ | ✗ sans pictogramme | Pont et camion : ajouter le pictogramme du chariot. |
| Accueil | Bouton « Écouter la narration » et sceau « En attente de révision » | ✓ | ✓ | ✓ | ✓ | — |
| Pages | Titres et paragraphes de même taille (mesurée) sur les 7 écrans | ✓ | ✓ | ✓ | ✓ | Seul l'accueil varie (titre de 60 à 68 px à 1920) : il s'ajuste à la longueur du texte. |
| Pages | Rien ne dépasse sur le côté ; aucune erreur JavaScript (7 écrans) | ✓ | ✓ | ✓ | ✓ | — |
| Sécurité | Nombre de thèmes (vignettes) | 10 | 10 | 10 | ≈ 15 | Information : le camion en a plus (contenu réglementaire plus large). |
| Sécurité | Même taille de vignette | 154 × 146 | 141 × 139 | 141 × 139 | ✗ 156 × 122 ; sans mot dessous à 90 % | Camion : vignette avec son mot à toutes les tailles, même hauteur que les autres. |
| Sécurité | Passer au point suivant | barre du bas « 1 / 8 » | ✗ aucune | Précédent · Suivant en haut | ✗ aucune | Choisir un seul modèle (barre du bas du chariot) et l'appliquer aux quatre. |
| Sécurité | Objectif affiché sous le titre sur ordinateur | ✗ | ✗ | ✗ | ✓ | Choisir : objectif partout (enseignement explicite) ou nulle part. |
| Sécurité | Tuile Quiz au bout des vignettes | ✗ | ✓ | ✓ | ✗ | Quiz de section partout, ou nulle part. |
| La machine | Catalogue 3D : même cadre (catégories, vue, Présentation, Précédente / Suivante) | ✓ | ✓ | ✓ | ✓ | — |
| La machine | Quiz de la section | 1 | 1 | ≈ 2 (nommer, trouver en 3D) | 1 | Le « Quiz 3D : trouver la pièce » du chargeur pourrait être repris ailleurs. |
| Prévention | Films 3D avec lecteur (ce qui peut arriver, moments clés, bon geste) | ✓ | ✓ | ✓ | ✗ cas CNESST en schémas 2D | Décider : le camion garde ses cas réels (choix voulu ?) ou reçoit aussi des films. |
| Prévention | En-tête « 03 Prévention » et objectif | ✗ | ✗ | ✓ | ✓ | Uniformiser (en-tête partout, page immersive en dessous). |
| Prévention | Bouton de départ | Lancer la situation | Lancer la situation | ✗ Lancer le film | — | Un seul libellé. |
| Prévention | Tuile Quiz | ✗ | ✓ | ✗ | ✓ | Quiz partout, ou nulle part. |
| Révision | Quiz de révision en tête | ✓ | ✓ | ✓ | ✗ pas en tête | Camion : carte du quiz en tête. |
| Révision | Exercice « Remettre les étapes en ordre » | ✓ | ✗ | ✗ | ✗ | Ajouter une procédure en ordre par formation (ex. : élinguer, stationner, installer la grue). |
| Révision | 10 règles d'or et « Suis-je prêt ? » | repliés | ouverts (images) | repliés | ouverts (images) | Choisir : ouverts en images (règle « images d'abord »). |
| Simulateur | Page d'entrée : titre « Simulateur » | ✓ | ✗ titre de l'accueil | ✗ « Simulateur de conduite sécuritaire » | ✗ aucune page : la conduite s'ouvre | Même page d'entrée partout, titre « Simulateur ». |
| Simulateur | Trois parcours : Découvrir · Défis · Conduite libre | ✓ | ✗ | ✗ | ✗ | Reprendre les trois cartes du chariot. |
| Simulateur | Démonstration d'une mission visible d'abord | ✗ (visite) | ✓ | ✓ | ✓ | Chariot : carte « Regarder d'abord ». |
| Simulateur | Défis notés en étoiles, par niveau | ✓ 11 défis | ✗ 8 exercices | ✗ 6 exercices | ✗ 7 exercices | Étoiles et niveaux partout (même grille de cartes). |
| Simulateur | Longueur de la page sur iPhone (écrans à faire défiler) | 6,8 | 5,2 | ✗ 7,9 | 1 (fenêtre) | Chargeur : raccourcir le texte « Avant de prendre les commandes » (images d'abord). |

Critères conformes : Chariot 23 / 28, Pont roulant 20 / 28, Chargeur 20 / 28, Camion-grue 14 / 28.

Note : à 1920 × 1080, la taille automatique est déjà 150 % ; A+ ne grossit donc plus rien (pareil dans les quatre).
