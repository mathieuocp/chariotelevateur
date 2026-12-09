# Règles de présentation : simulateur de chariot élévateur

Version 1.98.4. Ce document décrit les règles visuelles du site et de l'écran de conduite.
Il sert à faire vérifier la présentation par une autre personne ou une autre IA.

- **Section 1** : les règles déjà en place.
- **Section 2** : les incohérences connues, mesurées dans le code et à l'écran.
- **Section 3** : les règles qui manquent, proposées pour corriger ces incohérences.
- **Section 4** : ce que la personne qui vérifie doit regarder.

Site : https://mathieuocp.github.io/chariotelevateur/

## 1. Règles en place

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
- **Classique** : l'apparence par défaut, foncée.
- **Claire** : en option, dans Outils > Apparence. Elle change les pages du cours, pas l'écran de conduite.

### Taille du texte (réglage 100 %, 115 %, 130 %, 150 %)
- **Menu de gauche** : il garde sa taille de 100 % à 115 %. À 130 % et à 150 %, il passe à une seule taille plus grande, ×1,15.
- **Contenu** : il n'est jamais plus petit que le texte du menu. S'il manque de place, la page défile au lieu de rapetisser.

### Écran de conduite (ordinateur) : trois zones fixes, sans chevauchement
- **En haut à gauche** :
  - « À faire maintenant » : une seule consigne, l'historique derrière un bouton ;
  - dessous, « Commandes » : seulement les commandes de l'exercice, groupées par tâche.
- **En bas au centre** :
  - le tableau de bord : ceinture, moteur, frein P et klaxon en gros boutons ;
  - la vitesse, l'inverseur et les fourches.
- **En bas à droite** : « Stabilité », toujours visible. Le triangle de stabilité change de couleur, avec un seul mot : Stable, Limite proche ou Risque de basculement. Une seule plaque de capacité.
- **En haut à droite** :
  - la barre du score et des boutons : vue, son, pause, Où suis-je ?, tour du chariot ;
  - dessous, le plan.
- **Panneaux** :
  - fond foncé translucide `rgba(26,30,34,.9)` ;
  - bordure grise de 1 px ;
  - coins de 2 px ;
  - titre en petites majuscules.
- **Couleurs d'état** : vert (normal), jaune (limite proche) et rouge (risque). Ce sont les mêmes seuils partout : 60 % et 85 %.
- **Couleurs des tâches**, les mêmes dans l'image du clavier et la carte Commandes :
  - Démarrer : orange ;
  - Rouler : vert ;
  - Fourches : bleu ;
  - Regarder : violet ;
  - Quai : gris.
- **Ce qui clignote** : la commande à utiliser maintenant, dans la carte Commandes et dans le tableau de bord.

### Textes
- **Style** : français du Québec, vouvoiement, une idée par phrase.
- **Ordre** : ce qu'on voit d'abord, puis le mécanisme. Le geste vient à la fin, à l'impératif.
- **Mots doux** : pas de mots alarmistes.
- **Nombres** : toujours avec leur unité. Pas d'abréviation dans ce que la narration lit.
- **Détail** : voir `docs/textes-formation.md`, section 2.

## 2. Incohérences connues

Mesures prises le 9 décembre 2026, sur un écran de 1366 × 768 à 150 % et de 1920 × 1080 à 100 %.

1. **Coins** : il y a 15 rayons différents dans le CSS (2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18 et 20 px, plus 999 px pour les pilules).
   - Les panneaux de conduite ont des coins de 2 px.
   - Les boutons de la barre du score et l'étiquette de la cible sont des pilules (999 px).
   - Le mot d'état « Stable » a des coins de 6 px.
   - Les touches de clavier dessinées ont des coins de 4 px.
   - La fenêtre de la visite guidée a des coins de 16 px.
   - Les boutons du tableau de bord ont des coins carrés.
2. **Largeurs de la colonne de droite**, à 1366 × 768 et 150 % :
   - barre du score : 509 px ;
   - plan : 351 px ;
   - Stabilité : 414 px.
   Les trois panneaux ne s'alignent ni à gauche ni en largeur. La colonne de gauche est à 391 px.
3. **Bouton « Terminer »** (conduite libre) : il est ajouté dans la barre du score. Il n'est pas centré, n'a pas la même forme que les autres boutons et allonge la barre.
4. **Boutons de la barre du score** :
   - « Vue extérieure » a un texte, alors que son, pause, Où suis-je ? et tour n'ont qu'une icône ;
   - les icônes Pause et Tour du chariot ne se comprennent pas d'elles-mêmes ;
   - les hauteurs et les largeurs varient.
5. **Plaque de capacité** : c'est le seul bloc à fond clair dans un écran foncé.
6. **Bordures** :
   - les boutons du tableau de bord ont des bordures pointillées ;
   - la consigne a une bordure supérieure épaisse et bleue ;
   - les autres panneaux ont une bordure grise de 1 px.
7. **Tailles de titres** : les titres des panneaux, de la consigne, de la visite guidée et du tableau de bord n'ont pas une échelle commune.
8. **Espacements** : la marge au bord de l'écran est de 12 px, l'écart entre panneaux de 10 px, et les marges intérieures varient d'un panneau à l'autre.
9. **Visite guidée** : sa carte blanche aux coins très arrondis ne ressemble pas aux panneaux foncés et carrés de l'écran.

## 3. Règles qui manquent (proposées)

- **R1. Coins** : deux rayons seulement.
  - 4 px pour les panneaux, boutons, touches, étiquettes et fenêtres ;
  - 999 px (pilule) réservé aux pastilles d'état très petites.
- **R2. Grille** :
  - marge au bord : 12 px ;
  - écart entre panneaux : 12 px ;
  - marge intérieure des panneaux : 12 px ;
  - chaque colonne a une seule largeur : tous les panneaux d'une colonne ont la largeur de la colonne.
- **R3. Bordures** :
  - 1 px gris pour tous les panneaux ;
  - une couleur seulement pour signaler un état (bleu : sélection ; jaune ou rouge : alerte) ;
  - pas de pointillés.
- **R4. Fonds** : un seul fond de panneau dans l'écran de conduite. Aucun bloc clair dans l'apparence foncée.
- **R5. Boutons de commande** :
  - une seule hauteur : 44 px à 100 % ;
  - une icône et un mot court sous l'icône, pour tous, ou une icône seule pour tous ;
  - les actions de fin, comme Terminer, dans un emplacement fixe et réservé, pas ajoutées au bout d'une barre.
- **R6. Typographie** : une échelle de 4 tailles.
  - titre de panneau : 13 px, majuscules ;
  - texte : 16 px ;
  - consigne : 22 px ;
  - chiffre important : 28 px.
- **R7. Fenêtres par-dessus** (visite guidée, bilan, pause) : même famille que les panneaux, soit les mêmes coins, la même bordure et le même titre.
- **R8. Vérification** : à chaque changement, une capture à 1920 × 1080 à 100 % et à 1366 × 768 à 150 %. On compare les largeurs, les coins et les alignements avec ces règles.

## 4. Pour la personne qui vérifie

- **Comment voir l'écran de conduite** : ouvrez le site, choisissez la section Conduire, puis « Découverte du simulateur ». Faites aussi la visite guidée, puis un exercice.
- **Pages à regarder** : les pages Accueil, Sécurité, Le chariot, Prévention et Révision, en Classique et en Claire.
- **Autres incohérences à noter** : alignements, coins, tailles, couleurs, boutons qui ne se ressemblent pas, et textes trop longs ou techniques.
- **Pour chaque incohérence, donner** :
  - l'endroit ;
  - ce qui ne va pas ;
  - la règle à appliquer.
