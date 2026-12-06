# Cahier des charges : contrôleur de table imprimé en 3D

**Projet :** version compacte, imprimée en 3D, du [pupitre de commande physique](../pupitre/README.md). Elle se pose sur une table et pilote le simulateur de chariot élévateur.
**Microcontrôleur :** ESP32-S3 (carte Espressif **ESP32-S3-DevKitC-1-N8**). C'est la même carte que le pupitre, avec **le même micrologiciel**.
**Version du document :** 0.1 (avant-projet), 3 décembre 2026, pour le simulateur v1.61.1.
**Destinataires :** la personne responsable de la conception et de l'impression, ainsi que les enseignants et élèves qui monteront et câbleront le contrôleur.

> ⚠ **Statut du document.** Avant-projet : la disposition, les mécanismes et la liste du matériel sont arrêtés. Les cotes des composants achetés viennent de fiches techniques ou de valeurs typiques : il faut **les mesurer sur les pièces reçues** et imprimer l'**éprouvette de perçage** (§ 7.4) avant les grandes pièces. Rien n'a encore été imprimé ni assemblé.

---

## Table des matières
1. [Contexte et objectifs](#1-contexte-et-objectifs)
2. [Livrables](#2-livrables)
3. [Exigences fonctionnelles : les commandes](#3-exigences-fonctionnelles--les-commandes)
4. [Exigences non fonctionnelles](#4-exigences-non-fonctionnelles)
5. [Architecture générale](#5-architecture-générale)
6. [Électronique](#6-électronique)
7. [Conception mécanique et plan](#7-conception-mécanique-et-plan)
8. [Vérification des fixations](#8-vérification-des-fixations)
9. [Liste du matériel](#9-liste-du-matériel)
10. [Plan de réalisation](#10-plan-de-réalisation)
11. [Essais et critères d'acceptation](#11-essais-et-critères-dacceptation)
12. [Points ouverts](#12-points-ouverts)

---

## 1. Contexte et objectifs

Le pupitre de commande physique est un poste de conduite soudé grandeur nature : réaliste, mais lourd, encombrant et coûteux (environ 1 000 à 1 200 $). On veut **en plus** un contrôleur de table :

- **Transportable et peu coûteux :** il se pose sur une table de classe, à côté de l'ordinateur ; on peut en fabriquer plusieurs.
- **Mêmes gestes que le pupitre :** volant avec pommeau, inverseur AV / N / AR, trois leviers hydrauliques aux couleurs du simulateur, clé, ceinture, frein de stationnement, klaxon et pédalier séparé.
- **Fabrication à l'école :** pièces imprimées en 3D, vis et composants courants, aucun soudage.
- **Aucune modification du simulateur :** le contrôleur se présente comme le pupitre (manette USB « Pupitre chariot CFP »). Les écrans de **détection, d'assignation et de calibration** existants (Commandes et réglages → Pupitre de commande physique) s'appliquent tels quels.

## 2. Livrables

| # | Livrable | État |
|---|----------|------|
| L1 | Cahier des charges (ce document) | Version 0.1 |
| L2 | Plan d'ensemble coté : [`plans/plan-controleur.svg`](plans/plan-controleur.svg) (A3, échelle 1:2) | Version 0.1 |
| L3 | Modèle 3D paramétrique : [`cao/controleur.scad`](cao/controleur.scad) (OpenSCAD) ; produit les fichiers STL à imprimer | Version 0.1 |
| L4 | Vérification automatique des fixations et des collisions : [`cao/verifier.py`](cao/verifier.py) et son rapport [`cao/verification.md`](cao/verification.md) | Faite (§ 8) |
| L5 | Liste du matériel : [`nomenclature.csv`](nomenclature.csv) | Version 0.1 |
| L6 | Fichiers STL de toutes les pièces, contrôleur imprimé et assemblé | À faire |
| L7 | Rapport d'essais (§ 11) | À faire |

Micrologiciel : celui du pupitre, [`../pupitre/firmware/pupitre_chariot/`](../pupitre/firmware/pupitre_chariot/), sans changement pour les 6 axes et les 16 boutons.

## 3. Exigences fonctionnelles : les commandes

Disposition inspirée du chariot à contrepoids : direction à gauche, hydraulique à droite.

| Commande | Organe sur le contrôleur | Capteur | Entrée ESP32 |
|---|---|---|---|
| Volant | Volant imprimé Ø120 mm + pommeau, colonne inclinée de 35° vers l'élève | Potentiomètre 10 tours | GPIO 1 |
| Accélérateur | Pédale de **droite** du pédalier | SS49E + aimant | GPIO 2 |
| Frein | Pédale du **centre** | SS49E + aimant | GPIO 4 |
| Approche lente | Pédale de **gauche** | SS49E + aimant | GPIO 5 |
| Levée | Levier **rouge**, ramené au centre par ressorts | SS49E + aimant | GPIO 6 |
| Inclinaison | Levier **bleu**, ramené au centre | SS49E + aimant | GPIO 7 |
| Positionneur de fourches | Levier **vert**, ramené au centre | SS49E + aimant | GPIO 9 (voir § 12, point 1) |
| Inverseur AV / N / AR | Mini-inverseur ON-OFF-ON à gauche de la colonne (vers l'avant = AV) | 2 contacts | GPIO 11 / 12 |
| Klaxon | Bouton 22 mm rouge, avant gauche | Contact | GPIO 13 |
| Frein de stationnement | Levier imprimé sur la paroi gauche | Microrupteur | GPIO 14 |
| Ceinture | Boucle automobile sur la paroi droite | Contact de la boucle | GPIO 15 |
| Clé de contact | Interrupteur à clé 19 mm, à droite de la colonne | Contact | GPIO 16 |
| Regarder derrière, Caméra, Mode précis, Pause | 4 boutons 16 mm, rangée arrière droite | Contacts | GPIO 17, 18, 21, 39 |
| Navigation (6) | Croix de 5 boutons 16 mm + « retour » | Échelle de résistances | GPIO 8 |
| Témoin | DEL verte 5 mm | — | GPIO 40 |

Comme sur le pupitre, la clé, la ceinture et le frein de stationnement sont des contacts **maintenus**, lus en état absolu.

**Direction sans butée.** Le volant n'a pas de butée mécanique : quand le potentiomètre arrive en bout de course, un **embrayage à friction** patine (§ 7.2). C'est le comportement d'une direction hydrostatique de chariot réel : en braquage maximal, le volant continue de tourner et la position du pommeau se décale.

## 4. Exigences non fonctionnelles

| Exigence | Valeur cible |
|---|---|
| Encombrement de la console | 400 × 190 mm ; hauteur 58 mm à l'avant, 98 mm à l'arrière ; haut du volant ≈ 155 mm |
| Pédalier | 200 × 190 × 30 mm (pédales au repos : ≈ 70 mm), relié par un câble réseau de 2 m |
| Imprimante | Plateau d'au moins **220 × 220 mm** ; toutes les pièces tiennent avec 5 mm de marge (§ 8.3) |
| Matériau | **PETG** pour toutes les pièces porteuses ; PLA admis pour le volant et les étiquettes |
| Alimentation | Câble USB de l'ordinateur seulement (5 V). Aucune pile, aucune tension secteur |
| Raccordement | Un câble USB-B sur la prise de panneau ; la carte ne reçoit jamais l'effort du câble |
| Fixation à la table | 4 patins antidérapants par moitié + 2 fentes pour serre-joints à l'avant |
| Robustesse | Usage par des élèves : 10 000 cycles de levier et de pédale ; pédales : 30 kg d'appui (pied d'une personne assise) |
| Démontage | Chaque commande se débranche (JST-XH) ; couvercles vissés dans des inserts filetés (démontages répétés sans usure) |
| Temps d'impression | Environ 45 à 55 h au total (estimation, buse 0,4 mm, couches de 0,2 mm) |
| Budget | Environ **500 $** en pièces neuves (≈ 630 $ avec 10 % d'imprévus et les taxes) ; voir § 9 |

## 5. Architecture générale

```mermaid
flowchart LR
  subgraph Console["Console (2 moitiés boulonnées)"]
    V[Volant<br/>pot. 10 tours] --> MCU
    L[3 leviers<br/>capteurs Hall] --> MCU
    S[Clé · ceinture · frein à main<br/>inverseur · klaxon · 4 boutons] --> MCU
    N[Navigation<br/>échelle de résistances] --> MCU
    MCU[ESP32-S3-DevKitC-1<br/>sur carte à borniers]
  end
  P[Pédalier<br/>3 capteurs Hall] -- câble RJ45 2 m --> MCU
  MCU -- USB : manette HID --> PC[Ordinateur<br/>Chrome / Edge]
```

La console est faite de **deux moitiés de 200 mm** (gauche : direction ; droite : hydraulique, tableau de bord et électronique), boulonnées par 3 vis M4 dans la paroi de jonction. Les fils passent d'une moitié à l'autre par une ouverture de 40 × 25 mm dans cette paroi.

## 6. Électronique

L'électronique est **celle du pupitre**. Il faut s'y reporter pour le brochage, le raccordement des capteurs Hall et du potentiomètre, l'échelle de navigation et le code de couleurs des fils ([cahier du pupitre, § 6](../pupitre/README.md#6-électronique)). Ce qui change :

- **Pas de câble blindé** dans la console : les fils mesurent moins de 30 cm. Garder les condensateurs de 100 nF aux borniers des entrées analogiques.
- **Liaison du pédalier par câble réseau** (Cat5e, 2 m, prises RJ45 de panneau aux deux bouts, adaptateurs RJ45 vers borniers à l'intérieur) :

  | Broche RJ45 (T568B) | Couleur du câble | Signal |
  |---|---|---|
  | 1 | blanc-orange | 3,3 V |
  | 2 | orange | GND |
  | 3 | blanc-vert | Accélérateur → GPIO 2 |
  | 4 | bleu | Frein → GPIO 4 |
  | 5 | blanc-bleu | Approche lente → GPIO 5 |
  | 6 | vert | GND |
  | 7, 8 | brun | Réserve |

  ⚠ La prise RJ45 du pédalier ne doit **jamais** être branchée sur un réseau informatique : l'étiqueter « PÉDALIER — NE PAS BRANCHER AU RÉSEAU ».
- **Levier vert (positionneur)** : capteur sur GPIO 9, entrée analogique libre. Le micrologiciel actuel n'envoie que 6 axes (§ 12, point 1).
- **Klaxon** : sur le dessus de la console, pas sur le volant. Il n'y a donc pas de bague collectrice.

## 7. Conception mécanique et plan

### 7.1 Plan d'ensemble

Le plan [`plans/plan-controleur.svg`](plans/plan-controleur.svg) (feuille A3, échelle 1:2) contient :

- la **vue de dessus** avec l'implantation de toutes les commandes et de l'électronique ;
- le **tableau des perçages** des couvercles (repère, X, Y, Ø) ;
- la **coupe A-A** de la colonne de direction ;
- la **coupe B-B** d'un levier hydraulique ;
- la **vue de côté du pédalier**.

Il est produit à partir du modèle 3D (`python3 cao/plan.py`) : modifier une cote dans `controleur.scad` puis relancer le script met le plan à jour.

![Vue d'ensemble du contrôleur](plans/vue-ensemble.png)

![Vue intérieure : électronique et mécanismes](plans/vue-interieur.png)

### 7.2 Mécanismes

**Boîtier.** Chaque moitié est un **bac** (fond de 3 mm, parois de 3 mm) imprimé debout, fermé par un **couvercle plat** incliné de 11,9° vers l'élève. Le couvercle est imprimé **à plat**, face visible sur le plateau : son épaisseur est exactement 3,0 mm, ce qui convient à tous les composants de panneau (§ 8). Quatre vis M3 à tête fraisée par couvercle, dans des inserts filetés posés à chaud dans les bossages d'angle.

**Colonne de direction (coupe A-A).** Tube imprimé Ø40 mm, incliné de 35° par rapport à la verticale, fixé au fond par une bride de 70 × 64 mm (4 vis M3 par-dessous, dans des inserts). De bas en haut :

1. **Potentiomètre 10 tours** dans son logement, douille serrée dans une plaque de **3,0 mm** venue d'impression, avec un trou pour l'ergot anti-rotation. Le câble sort par une encoche de la bride.
2. **Embrayage à friction** : un moyeu sur l'axe 1/4 po du potentiomètre (vis de pression M3), avec un joint torique 8 × 1,5 mm, coiffé par une coupelle fixée sur la tige M8. Le couple de patinage se règle par la section du joint (1,5 ou 2 mm) ou par le Ø de la coupelle. **Cible : entre 2 et 5 N·cm**, au-dessus du couple de rotation du potentiomètre et bien en dessous de la résistance de sa butée interne (valeur à lire dans la fiche Bourns 3590).
3. **Deux roulements 608ZZ** séparés par une entretoise imprimée, sur une **tige filetée M8** (bagues intérieures serrées par écrous).
4. **Chapeau** vissé (3 vis M3), rondelle de feutre (friction : le volant ne tourne pas seul), **volant** Ø120 mm à 3 branches (écrou M8 prisonnier + écrou nylock), **pommeau** sur vis M5.

Une fenêtre latérale donne accès à la vis de pression de l'embrayage.

> **Pourquoi pas une butée à écrou, comme sur le pupitre ?** Une butée à écrou sur tige filetée M8 (pas de 1,25 mm) transforme un couple de 3,6 N·m au volant (60 N au pommeau) en une poussée axiale de plusieurs kilonewtons : une pièce imprimée s'écraserait. L'embrayage protège le potentiomètre sans effort important sur le plastique.

**Recentrage du volant.** Si la position du volant ne correspond plus au centre (après un patinage) : tourner le volant à fond à gauche jusqu'à ce que l'embrayage patine, puis faire exactement 5 tours vers la droite. Le potentiomètre est alors au milieu de sa course. Le simulateur utilise les **2 tours** de chaque côté du centre (calibration).

**Leviers hydrauliques (coupe B-B).** Trois leviers imprimés (10 × 12 mm) sur un **axe commun M5** porté par un **berceau** imprimé vissé au fond. Débattement **± 20°**, retour au centre par **deux ressorts de compression Ø6 × 15 mm** par levier. Un **aimant 10 × 3** est collé sur le bras inférieur de chaque levier, face à un **SS49E** logé dans une ailette du berceau, à 1,5 mm. Les lumières du couvercle (15 × 62 mm) sont décalées de 3 mm vers l'arrière pour tenir compte de la pente. Les pommeaux (boules Ø25 à 30 mm, M8) sont vissés sur une tige M8 collée dans le levier. Entraxe : 35 mm.

**Frein de stationnement.** Levier imprimé pivotant sur une vis M5 dans la paroi gauche (2 positions, cran par languette élastique) ; une came traverse la paroi et actionne un **microrupteur Omron SS-5GL** vissé sur un support venu d'impression. Pièce à dessiner en version 0.2.

**Ceinture.** Boucle automobile avec contact intégré, boulonnée (7/16 po, rondelle d'acier large) sur une patte de 6 mm venue d'impression sur la paroi droite. La languette est sur une courte sangle.

**Pédalier.** Bac de 200 × 190 × 30 mm ; trois pédales imprimées (55 × 155 mm, nervurées) sur un **axe M6 commun** au talon ; au repos à 20°, enfoncées à 5° ; rappel par ressort de compression Ø12 × 25 mm sous la pointe. L'aimant est sous la pédale, à 32 mm de l'axe ; le SS49E est dans un poteau du fond (écart d'environ 11 mm au repos à 4 mm enfoncée).

![Pédalier : trois pédales sur un axe commun](plans/vue-pedalier.png)

### 7.3 Pièces imprimées

| Pièce | Qté | Dimensions (mm) | Orientation d'impression | Remarques |
|---|---|---|---|---|
| Bac gauche | 1 | 200 × 190 × 105 | Debout (fond sur le plateau) | Support du microrupteur, encoche RJ45 |
| Bac droit | 1 | 206 × 190 × 105 | Debout | Bossages de la carte et de l'échelle, patte de ceinture, encoche USB |
| Couvercle gauche | 1 | 200 × 194 × 3 | À plat, face visible en dessous | Perçages A, B, C ; ouverture de la colonne |
| Couvercle droit | 1 | 200 × 194 × 3 | À plat, face visible en dessous | Perçages N, T, D ; lumières L1 à L3 |
| Colonne | 1 | 70 × 115 × 114 | Bride sur le plateau | Supports pour le surplomb de la bride |
| Chapeau, entretoise, embrayage (2 pièces) | 1 de chaque | ≤ 40 × 40 × 29 | À plat | |
| Volant | 1 | Ø120 × 23 | Moyeu sur le plateau | PLA noir admis |
| Leviers | 3 | 95 × 16 × 10 | Couchés | 100 % de remplissage, PETG |
| Berceau des leviers | 1 | 96 × 48 × 35 | Semelle sur le plateau | |
| Bac du pédalier | 1 | 200 × 190 × 30 | Debout | |
| Pédales | 3 | 55 × 154 × 68 | Nervures vers le haut | 5 périmètres, 40 % de remplissage |
| Éprouvette de perçage | 1 | 150 × 60 × 10 | À plat | **À imprimer en premier** |

Réglages de départ (PETG) : buse 0,4 mm, couches de 0,2 mm, **4 périmètres**, 25 % de remplissage gyroïde, plateau 80 °C. Les dimensions et la liste viennent du modèle (`cao/verification.md`, § 8.3).

### 7.4 Éprouvette de perçage

Petite plaque de 3 mm (pièce `eprouvette`, 30 min d'impression) qui reproduit **chaque perçage et chaque logement** : 22,3 / 19,2 / 16,2 / 8 / 6,2 mm avec ergot, trou du potentiomètre avec ergot, découpe RJ45, lumière de levier, logement d'aimant, poche du capteur Hall, logement de roulement 608 et trou d'insert M3. On y monte les vraies pièces : si un trou est trop serré ou trop lâche (retrait du plastique, réglage de l'imprimante), on corrige la cote dans `controleur.scad` **avant** d'imprimer les grandes pièces.

## 8. Vérification des fixations

### 8.1 Méthode

Chaque composant acheté est représenté dans le modèle par son **encombrement** (gabarit), à partir des cotes de sa fiche technique : tête au-dessus du panneau, corps et cosses en dessous. Le script `cao/verifier.py` calcule, pour chacun :

1. l'intersection avec **toutes les pièces imprimées** (bacs, couvercles, colonne, berceau) ;
2. l'intersection avec **tous les autres composants** ;
3. pour les leviers, les deux positions extrêmes (± 20°).

Une intersection vide signifie que le composant a sa place. Le script vérifie aussi que chaque pièce tient sur un plateau de 220 × 220 mm. Le rapport complet est dans [`cao/verification.md`](cao/verification.md). Le calcul prend une dizaine de minutes (OpenSCAD 2021) ; le relancer après chaque déplacement de composant.

La première passe a trouvé **5 conflits**, tous corrigés dans la version 0.1 :

| Conflit trouvé | Correction |
|---|---|
| Le corps de la clé touchait la paroi arrière (la pente du couvercle l'incline vers l'arrière) | Clé avancée de 10 mm (Y = 155) |
| La carte ESP32 chevauchait un bossage de vis du couvercle et la prise USB | Carte déplacée (X = 214, Y = 100) ; prise USB déplacée à X = 300 |
| La plaque de l'échelle de navigation touchait un bossage d'angle | Plaque déplacée (X = 214) |
| Le bras inférieur des leviers frappait la semelle du berceau à 20° | Bras raccourci de 24 à 20 mm ; capteurs remontés |
| En position « tirée », les leviers frottaient l'arrière de la lumière (couvercle en pente) | Lumière allongée à 62 mm et décalée de 3 mm vers l'arrière |

### 8.2 Fixation de chaque composant

| Composant | Fixation | Cote critique | Statut |
|---|---|---|---|
| **ESP32-S3-DevKitC-1** | Enfichée sur la carte à borniers ; **la DevKitC-1 n'a pas de trou de fixation** | Circuit 62,74 × 25,4 mm (plan Espressif) | ⚠ Acheter une carte à borniers **avec 4 trous M3** et reporter son entraxe dans le modèle (gabarit : 50 × 66 mm) |
| Carte à borniers | 4 vis M3 dans des inserts, bossages de 6 mm (place pour les soudures dessous) | Entraxe des trous | Modèle OK ; entraxe à relever |
| Potentiomètre Bourns 3590S | Douille 3/8-32 serrée sur la plaque de 3,0 mm de la colonne + ergot | Panneau admis **2,46 à 3,81 mm** ; trou 10,31 à 10,41 mm ; ergot à R 7,42 mm | ✔ 3,0 mm. Serrer modérément (plastique) avec une rondelle |
| Bouton 22 mm (klaxon) | Écrou de panneau | Trou 22,3 (+0,4 / 0) ; panneau plastique **2 à 6 mm** ; profondeur ≤ 45 mm | ✔ 3,0 mm ; profondeur vérifiée par le modèle |
| Boutons 16 mm (×10) | Écrou de panneau | Trou 16,2 ; profondeur ≤ 30 mm | ✔ (à confirmer selon le modèle acheté) |
| Interrupteur à clé 19 mm | Écrou de panneau | Trou 19,2 ; profondeur ≤ 45 mm | ✔ après déplacement |
| Mini-inverseur ON-OFF-ON | Écrou de la douille 6 mm + ergot | Trou 6,2 ; trou d'ergot Ø2,2 à 6 mm | ✔ (position de l'ergot à vérifier sur la pièce) |
| Porte-DEL 5 mm | Écrou M8 | Trou 8 mm | ✔ |
| Capteurs SS49E (×6) | Poche imprimée 4,3 × 1,9 × 3,2 mm + colle chaude | Boîtier TO-92S ≈ 4,1 × 3,0 × 1,6 mm (selon le fabricant) | ✔ ; vérifier avec l'éprouvette |
| Aimants 10 × 3 (×6) | Logement Ø10,2 × 3,1 + colle | — | ✔ |
| Roulements 608ZZ (×2) | Logements Ø22,15 (légèrement serrés) | Ø22 | ✔ ; ajuster avec l'éprouvette |
| Microrupteur SS-5GL | 2 vis M2 autotaraudeuses dans le support | Trous Ø2,35 à 9,5 mm d'entraxe | ✔ |
| Prise USB-B de panneau | 2 vis M3 + écrous dans la paroi arrière | Découpe selon la pièce | ⚠ Relever la découpe sur la pièce reçue |
| Prises RJ45 de panneau (×2) | 2 vis M3 + écrous | Découpe 21 × 17 mm | ⚠ Relever sur la pièce reçue |
| Boucle de ceinture | Boulon 7/16 po + rondelle d'acier large sur patte de 6 mm | Effort de traction de l'élève | ⚠ Essai T10 (§ 11) |
| Plaque de l'échelle | 2 vis M2,5 sur bossages | — | ✔ |
| Couvercles, colonne, berceau | Vis M3 dans **inserts à chaud** | Trou d'insert Ø4,0 (selon le fabricant) | ✔ ; vérifier avec l'éprouvette |

### 8.3 Pièces et plateau d'impression

Toutes les pièces tiennent sur un plateau de 220 × 220 mm avec 5 mm de marge ; la plus grande est le bac droit (206 × 190 × 105 mm, patte de ceinture comprise). Détail : [`cao/verification.md`](cao/verification.md).

### 8.4 Ce que la vérification ne couvre pas

- Le **passage des fils** et des connecteurs JST (prévoir 15 mm sous chaque bouton).
- Les cotes réelles des pièces achetées (d'où l'éprouvette et les ⚠ ci-dessus).
- La **résistance** des pièces : elle sera vérifiée par les essais T9 et T10.

## 9. Liste du matériel

La liste complète est dans [`nomenclature.csv`](nomenclature.csv) : 41 lignes avec, pour chaque pièce, la quantité, le numéro de pièce, le prix estimé, les fournisseurs et **la façon dont elle est fixée**. Résumé :

| Groupe | Contenu | Coût estimé |
|---|---|---|
| Électronique (E1 à E9) | ESP32-S3-DevKitC-1, carte à borniers, potentiomètre 10 tours, 8 SS49E, aimants, résistances, condensateurs, DEL | ≈ 114 $ |
| Commandes (C1 à C7) | Klaxon 22 mm, 10 boutons 16 mm, mini-inverseur, clé, boucle de ceinture, microrupteurs, pommeaux | ≈ 97 $ |
| Connectique et câblage (B, W) | Prise USB de panneau, câble USB, prises et câble RJ45, fils, JST-XH | ≈ 100 $ |
| Mécanique (M1 à M14) | Tige M8, roulements 608, joints toriques, vis, inserts, ressorts, patins, serre-joints | ≈ 90 $ |
| Impression et finition (P, S) | 2 kg de PETG, 1 kg de PLA, étiquettes | ≈ 95 $ |
| **Total** | | **≈ 500 $** (≈ 630 $ avec imprévus et taxes) |

Beaucoup de pièces sont communes avec le pupitre (ESP32, SS49E, aimants, résistances) : les commander ensemble.

**Outillage :** imprimante 3D (plateau ≥ 220 mm), fer à souder avec pointe pour inserts, multimètre, pince à sertir JST, tournevis, clés de 13 mm et 7 mm, colle époxy.

## 10. Plan de réalisation

| Phase | Contenu | Durée indicative |
|---|---|---|
| 0 | Commande des pièces ; **mesure des pièces reçues** et mise à jour des cotes du modèle | 1 à 2 semaines |
| 1 | Éprouvette de perçage ; corrections | 1 jour |
| 2 | Prototype électronique sur table (si le pupitre ne l'a pas déjà fait) : ESP32 + 1 potentiomètre + 1 SS49E + navigation | 1 semaine |
| 3 | Impression de la colonne, du berceau et d'un levier ; essais de l'embrayage et du retour au centre | 1 semaine |
| 4 | Impression des bacs, couvercles et du pédalier (≈ 40 h) | 1 à 2 semaines |
| 5 | Assemblage, câblage, calibration dans le simulateur | 1 semaine |
| 6 | Essais d'acceptation (§ 11), étiquetage | 2 à 3 jours |

## 11. Essais et critères d'acceptation

Les essais T1 à T8 du pupitre ([§ 11 du cahier du pupitre](../pupitre/README.md#11-essais-et-critères-dacceptation)) s'appliquent tels quels. S'y ajoutent :

| # | Essai | Critère |
|---|---|---|
| T9 | Embrayage du volant | Patine en bout de course du potentiomètre sans l'abîmer ; ne patine pas en conduite normale ; recentrage (§ 7.2) en moins de 30 s |
| T10 | Robustesse | 1 000 cycles par levier et par pédale sans jeu ni fissure ; pédale chargée à 30 kg sans déformation ; boucle de ceinture tirée à 200 N sans dommage |
| T11 | Stabilité | La console ne glisse pas quand on tourne le volant énergiquement (avec patins ; avec serre-joints) |
| T12 | Démontage | Ouverture d'un couvercle et remplacement d'un bouton en moins de 10 min, sans outil spécial |
| T13 | Sécurité | Aucune arête vive, aucun point de pincement accessible (leviers, pédales) |

## 12. Points ouverts

1. **Levier vert (positionneur de fourches).** Le simulateur a une commande « Levier du positionneur de fourches » assignable à un axe, mais le micrologiciel n'envoie que **6 axes** (limite de la manette USB standard de l'ESP32). Options : (a) un descripteur HID à 7 ou 8 axes dans le micrologiciel ; (b) convertir le levier en deux boutons (gauche / droite) — le positionneur est tout ou rien dans le simulateur (touches Y / U). **Décision à prendre** ; la mécanique et le capteur sont prévus.
2. **Carte à borniers** : choisir le modèle exact (avec trous de fixation) et reporter son entraxe dans le modèle.
3. **Couple de patinage de l'embrayage** : confirmer la résistance de la butée du Bourns 3590S dans la fiche du fabricant, puis régler le joint.
4. **Levier du frein à main** et **pommeau du volant** : à dessiner en version 0.2.
5. **Pédalier sur la table ou au sol ?** Conçu pour le sol (pied d'une personne assise) ; à confirmer selon l'aménagement de la classe.
