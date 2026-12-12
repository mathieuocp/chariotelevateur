# Demande 155 — Commandes communes aux quatre simulateurs

Lecture seule des dépôts (aucune modification). État au 2026-12-12.
Référence : chariot élévateur. Comparés : pont roulant, camion-grue (grue libre), chargeur sur roues.

Note : le camion-grue ne se conduit pas (le camion reste stationné ; seule la grue se commande). La famille
« déplacement » n'y existe donc pas ; la rotation de la colonne en tient lieu.

---

## 1. Inventaire par simulateur

### 1.1 Chariot élévateur (référence)

Sources : `src/input.js` (clavier l. 11-13, 52-54, 183-206 ; manette l. 112-170 ; tactile l. 207-218),
`src/padmap.js` (disposition par défaut l. 79, modifiable dans les Réglages), `src/vr.js` (l. 104-122 ; textes RV l. 154-160),
`src/tactile.js` (l. 24-56), `src/cab-mouse.js` (leviers et pédales à la souris en cabine, l. 16-20),
`src/pupitre.js` (pupitre physique de l'école), `src/main.js` (actions l. 1349-1410 ; aide-mémoire `renderControls` l. 2030-2068).

| Fonction | Clavier | Manette (défaut) | Tactile | Souris (cabine) | RV |
|---|---|---|---|---|---|
| Avancer | ↑ / W, **à crans** (5 vitesses visées, l. 52, 66-88) | gâchette droite (RT) | pédale Accél. × inverseur | — | manche gauche ↑ |
| Freiner | Espace (progressif) ; ↓ / S en roulant sans cran | gâchette gauche (LT) | pédale Frein | pédale de frein (clic maintenu) | gâchette gauche |
| Reculer | ↓ / S à l'arrêt (crans négatifs) | LT tenue 0,5 s à l'arrêt (l. 226-230) | inverseur AR + Accél. | — | manche gauche ↓ |
| Inverseur AV / N / AR | aucun (implicite) | aucun (implicite) | boutons **AV · N · AR** (gauche → droite) | — | — |
| Approche lente | — | — | — | pédale d'approche | — |
| Diriger | ← → / A D (le volant tourne et reste) | manche gauche ← → | volant | — | manche gauche ← → |
| Lever · descendre | R / F (et Page préc. / suiv.) | manche droit : **tirer = lever** (l. 160) | levier **rouge** Levée | levier de levée | manche droit ↕ |
| Incliner | T (arrière) / G (avant) | manche droit : **à droite = arrière** (l. 161) | levier **bleu** Incl. | levier d'inclinaison | manche droit ↔ |
| Positionneur (écarter · rapprocher) | Y / U | pavé ← / → (l. 162) | levier **vert** Écart. | levier aux. | B + manche droit ↔ |
| Ceinture | B | pavé ↑ | tableau de bord | — | bouton X |
| Moteur | M | bouton Affichage ⧉ | tableau de bord | — | bouton Y |
| Frein de stationnement | P | pavé ↓ | tableau de bord | — | poignée gauche |
| Klaxon | K (affiché) et H | bouton de gauche (X) | bouton Klaxon (cornet) | — | gâchette droite |
| Regarder derrière | V | bouton du bas (A) | bouton Derrière | — | tourner la tête |
| Tête à gauche · à droite (cabine) | Z / X | bouton supérieur gauche (LB) / droit (RB) | — | — | tête |
| Précision (lent) | Maj | — | — | — | bouton B (droit) |
| Quai : retenue · niveleur | Q / N | pavé ↓ / ↑ près du poste | — | — | clic manche G / D |
| Vue suivante | C | bouton du haut (Y) | bouton Vue | — | C |
| Où suis-je ? · Tour du chariot | O · L | manche gauche enfoncé (L3) · droit (R3) | — | — | — |
| Pause | Échap | bouton Menu ☰ | bouton Pause | — | — |
| Son | J | — | bouton Son | — | — |
| Commandes (afficher) | Tabulation | — | — | — | — |

Aides : carte « Commandes » dessinée (clavier : dessin + touches, seulement les commandes de l'exercice, `exUses()` ;
manette : schéma `padIconsSVG()` de `src/manette.js`, le bouton utile clignote) ; visite guidée `src/tour.js` ;
consignes avec jeton de touche « (B) », traduit en geste RV (`vrKeys`). Manettes Xbox et PlayStation reconnues
(`src/gamepad.js`, marquages ✕ ○ □ △, L1…), disposition modifiable et manches inversables (`src/padmap.js`).

### 1.2 Pont roulant

Sources : `src/main.js` classe `Input` (clavier l. 96-109 ; boîte de commande à l'écran l. 113-164 ;
lecture l. 165-196 ; manette l. 175-193), `index.html` l. 175-198 (boîte de commande), `src/cheatsheet.js`
(aide-mémoire dessiné : clavier, boîte, manette), `src/tour.js`.

| Fonction | Clavier | Manette | Boîte à l'écran (souris et tactile) |
|---|---|---|---|
| Pont vers le nord · sud | ↑ ↓ / W S | manche gauche ↕ et pavé ↑ ↓ | N · S |
| Chariot du palan est · ouest | → ← / D A | manche gauche ↔ et pavé → ← | E · O |
| Monter · descendre le crochet | R / F | manche droit : **pousser = monter** (l. 185) | ▲ Monter · ▼ Descendre |
| Vitesse 2 | **Maj = plus vite** | gâchette droite (RT) | bouton Vitesse 2 ; glisser le doigt |
| Arrêt d'urgence | **Espace** | bouton de droite (B) | ARRÊT |
| Marche (réarmer) | **E** | bouton Affichage ⧉ | MARCHE |
| Klaxon | H | **bouton du bas (A)** | 📢 Klaxon |
| Élinguer | Entrée | bouton de gauche (X) | Élinguer |
| Caméra | C | bouton du haut (Y) | — |
| Pause | Échap | bouton Menu ☰ | — |
| Son | — (bouton à l'écran seulement) | — | — |

Remarques : la manette est lue directement (`navigator.getGamepads()`), sans `standardPad()` du chariot :
pas de correction pour Firefox / Linux, pas de marquages PlayStation. Le dessin du klaxon (`cheatsheet.js` l. 13,
et 📢 dans la boîte) est un **haut-parleur**, contraire à la règle du chariot (un cornet).

### 1.3 Camion-grue (grue libre)

Sources : `src/libre.js` (mouvements `AXES` l. 61-68 ; clavier `bindKeys` l. 357-376 ; manette l. 1017-1034 ;
boutons maintenus à l'écran l. 186-187, 300-318 ; carte des commandes `renderControls` l. 610-648 ; jetons de consignes
`CMD` l. 46-51), `src/padmap.js` (disposition par défaut l. 39-43, modifiable, sens inversable).

| Fonction | Clavier | Manette (défaut) | Écran (souris, tactile) |
|---|---|---|---|
| Rotation | ← / → | manche gauche ↔ | boutons maintenus |
| Flèche principale monter · descendre | **↑ / ↓** | manche gauche : tirer = monter | idem |
| Flèche secondaire | **R / F** | manche droit : tirer = monter | idem |
| Rallonges sortir · rentrer | **T / G** | manche droit ↔ (droite = sortir) | idem |
| Treuil : descendre · monter | **H / Y** | **gâchette droite (RT) = descendre**, gauche (LT) = monter | idem |
| Stabilisateurs | S | bouton du haut (Y) | tableau de bord |
| Accrocher · décrocher | **Espace** | bouton du bas (A) | tableau de bord |
| Ranger la grue | P | bouton de gauche (X) | tableau de bord |
| Arrêt de tous les mouvements | **Échap** | bouton de droite (B) | Arrêt |
| Inspection | I | pavé ↑ | bouton Inspection |
| Vue suivante · vues 1 à 5 | C · 1 à 5 | **bouton Affichage ⧉** | bouton Caméra |
| Tourner la vue | souris (glisser, molette) | bouton supérieur gauche (LB) / droit (RB) | glisser, pincer |
| Lent | Maj | — | — |
| Pause | **touche Pause** | bouton Menu ☰ | bouton Pause |
| Son (narration) | — | — | bouton |
| Klaxon | — (absent) | — | — |

Le fichier `padmap.js` écrit déjà la règle « commune aux formations : tirer le manche vers soi = lever ».

### 1.4 Chargeur sur roues

Sources : `src/sim-input.js` (clavier l. 8-11, 83-95 ; manette l. 14, 41-63 ; manche du godet à l'écran l. 99-115 ;
boutons maintenus l. 117-129), `src/data.js` l. 581-609 (aide-mémoire `DRIVE_KEYS`, `DRIVE_TOUCH`), `src/sim.js`
(actions l. 350-378), `index.html` l. 380-405 (console, pavé tactile).

| Fonction | Clavier | Manette | Tactile / souris |
|---|---|---|---|
| Accélérer | ↑ / W, **tenue** (pas de crans) | gâchette droite (RT) | Accélérateur |
| Freiner | **S, ↓ ou Espace** (jamais de recul) | gâchette gauche (LT) | Frein |
| Inverseur AV · N · AR | **E · X · Q** | RB (un cran vers l'avant) · LB (vers l'arrière) | console **AR · N · AV** (ordre inverse du chariot) |
| Rapport 1 · 2 | 1 · 2 | **pavé ↓ · ↑** | console 1 · 2 |
| Articuler (diriger) | ← → / A D | manche gauche ↔ | ◀ ▶ |
| Lever · abaisser le bras | R / F | manche droit : tirer = lever | Lever · Abaisser ; manche à l'écran |
| Caver · déverser le godet | T / G | manche droit : **à gauche = caver** | Caver · Déverser ; manche |
| Frein de stationnement | P | **bouton de gauche (X)** | console |
| Ceinture | B | **bouton de droite (B)** | console |
| Klaxon | H | **bouton du bas (A)** | — |
| Vue suivante | C | bouton du haut (Y) | bouton Caméra |
| Tourner la vue | **J / L**, souris | **pavé ← →** | glisser, pincer |
| Aide-mémoire | Tabulation | **bouton Affichage ⧉** | — |
| Pause | Échap | bouton Menu ☰ | Pause |
| Son | **M** | — | — |
| Moteur | — (toujours en marche) | — | voyant seulement |
| Regarder derrière | — | — | — |

---

## 2. Familles communes

1. **Déplacement** : avancer (gaz), freiner, reculer / inverseur, diriger. Pont : translation pont et chariot du palan. Grue : rotation (mouvement horizontal de la charge).
2. **Mouvement vertical de la charge** : fourches, crochet du pont, bras du chargeur, treuil de la grue.
3. **Mouvement secondaire 1** (2e levier) : inclinaison du mât, godet (caver · déverser), flèche de la grue.
4. **Mouvement secondaire 2** (3e levier) : positionneur de fourches, rallonges (télescope), 2e flèche.
5. **Sécurité et état** : arrêt (frein / arrêt d'urgence / arrêt des mouvements), klaxon, ceinture, frein de stationnement, moteur / marche, stabilisateurs, accrocher.
6. **Caméra et interface** : vue suivante, tourner la vue, regarder derrière, vitesse lente ou rapide (Maj), pause, son, aide-mémoire.

---

## 3. Tableau comparatif et incohérences

Légende : ⚠ = incohérence ; [T] même fonction, touche différente ; [O] même touche, fonction opposée ou autre ;
[A] fonction absente d'un mode d'entrée ; [EN] mnémonique anglaise.

### 3.1 Déplacement

| Fonction | Chariot | Pont roulant | Grue | Chargeur |
|---|---|---|---|---|
| Avancer, clavier | ↑ / W à crans | ↑ / W = pont nord | ↑ = **flèche monte** ⚠[O] | ↑ / W **tenue** ⚠ (comportement différent) |
| Avancer, manette | RT | manche gauche ↑ (RT = vitesse 2) | — | RT ✔ |
| Freiner, clavier | Espace (+ ↓ en roulant) | Espace = **arrêt d'urgence** (même idée : arrêter) | Espace = **accrocher** ⚠[O] | Espace, S, ↓ ✔ |
| Freiner, manette | LT | — | LT = **treuil monte** ⚠[O] | LT ✔ |
| Reculer | ↓ à l'arrêt ; LT tenue à l'arrêt | ↓ = pont sud | — | inverseur obligatoire (Q ou LB) ⚠[T] |
| Inverseur (écran) | AV · N · AR | — | — | AR · N · AV ⚠ ordre inversé |
| Diriger | ← → ; manche gauche ↔ | ← → = chariot du palan ; manche gauche ↔ ✔ | ← → = rotation ; manche gauche ↔ ✔ | ← → ; manche gauche ↔ ✔ |

Le gaz et le frein (RT, LT) sont déjà communs au chariot et au chargeur. La différence porte sur le recul :
implicite au chariot (LT tenue à l'arrêt), sélecteur obligatoire au chargeur (LB / RB).

### 3.2 Mouvement vertical de la charge

| | Chariot (fourches) | Pont (crochet) | Grue (treuil) | Chargeur (bras) |
|---|---|---|---|---|
| Clavier | R / F | R / F ✔ | **H / Y** ⚠[T][EN] (H = « hoist » ; H = klaxon ailleurs ⚠[O]) | R / F ✔ |
| Manette | manche droit, tirer = lever | manche droit, **pousser = monter** ⚠[O] | **gâchettes** (RT = descendre) ⚠[T][O] | manche droit, tirer = lever ✔ |
| Écran | levier rouge | ▲ ▼ | boutons | Lever · Abaisser, manche |

Dans la grue, R / F et le manche droit ↕ commandent la **flèche secondaire** : la même touche qui lève la charge
ailleurs y fait un autre mouvement ⚠[O].

### 3.3 Mouvements secondaires

| | Chariot | Grue | Chargeur |
|---|---|---|---|
| 2e levier, clavier | T = incliner vers l'arrière, G = vers l'avant | T / G = **rallonges** ⚠ | T = caver, G = déverser ✔ (même logique : T ramène vers soi) |
| 2e levier, manette | manche droit **à droite** = arrière | manche droit ↔ = rallonges | manche droit **à gauche** = caver ⚠[O] |
| 3e levier, clavier | Y / U (positionneur) | (flèche 2 sur R / F) | — |
| 3e levier, manette | pavé ← → | manche droit ↕ | — |
| Couleurs à l'écran | rouge levée, bleu inclinaison, vert positionneur | couleurs propres par mouvement | sans couleur de levier ⚠ |

### 3.4 Sécurité et état

| Fonction | Chariot | Pont | Grue | Chargeur |
|---|---|---|---|---|
| Arrêter (urgence / tous mouvements) | Espace = frein | Espace ; B | **Échap** ⚠[T] ; B | Espace = frein |
| Klaxon, clavier | K (et H) | H [EN] | absent [A] | H [EN] |
| Klaxon, manette | **X** | **A** ⚠[T] | — | **A** ⚠[T] |
| Klaxon, dessin | cornet | **haut-parleur 📢** ⚠ | — | — |
| Ceinture | B [EN : belt] ; pavé ↑ | — | — | B ; **bouton B** ⚠[T] |
| Frein de stationnement | P ; pavé ↓ | — | — | P ; **bouton X** ⚠[T] |
| Moteur / marche | M ; ⧉ | **E** ⚠[T] ; ⧉ ✔ | — | absent ; M = **son** ⚠[O] |
| Accrocher / élinguer | — | Entrée ; **X** | **Espace** ⚠[T] ; **A** ⚠[T] | — |
| Stabilisateurs | — | — | S ; Y | — |

Bouton de droite (B) : arrêt d'urgence au pont et à la grue, **ceinture** au chargeur ⚠[O].
Bouton du haut (Y) : caméra au chariot, au pont et au chargeur, **stabilisateurs** à la grue ⚠[O].
Bouton Affichage ⧉ : moteur (chariot), marche (pont), **vue** (grue), **aide-mémoire** (chargeur) ⚠.

### 3.5 Caméra et interface

| Fonction | Chariot | Pont | Grue | Chargeur |
|---|---|---|---|---|
| Vue suivante | C ; Y | C ; Y ✔ | C, 1 à 5 ; **⧉** ⚠[T] | C ; Y ✔ |
| Tourner la vue / la tête | Z / X ; LB / RB | — [A] | souris ; LB / RB ✔ | **J / L** ⚠[T] ; **pavé ← →** ⚠[T] (LB / RB = inverseur ⚠[O]) |
| Regarder derrière | V ; A | — | — | absent [A] (les consignes disent « regardez derrière vous ») |
| Maj | **lent (précision)** | **vitesse 2 (rapide)** ⚠[O] | lent ✔ | — |
| Pause | Échap ; ☰ | Échap ; ☰ ✔ | **touche Pause** ⚠[T] ; ☰ | Échap ; ☰ ✔ |
| Son | **J** | bouton seulement [A] | bouton seulement [A] | **M** ⚠[T] |
| Aide-mémoire / Commandes | Tabulation | — [A] | — [A] | Tabulation ; ⧉ |
| Pavé ↑ ↓ | ceinture · frein P | pont nord · sud | inspection · — | **rapport 2 · 1** ⚠[O] |

### 3.6 Modes d'entrée

| | Chariot | Pont | Grue | Chargeur |
|---|---|---|---|---|
| Clavier | ✔ | ✔ | ✔ | ✔ |
| Manette (Xbox et PlayStation, correction Firefox) | ✔ `gamepad.js` | ⚠ lecture brute, marquages Xbox seulement | ✔ copie de `gamepad.js` | ✔ copie de `gamepad.js` |
| Disposition modifiable | ✔ boutons + manches inversables | ⚠ fixe | ✔ boutons + mouvements + sens | ⚠ fixe |
| Tactile | poste de conduite complet | boîte de commande | boutons du tableau | pavé + manche du godet |
| Souris | leviers et pédales en cabine | boîte de commande | boutons, glisser la vue | boutons, glisser la vue |
| RV | ✔ `vr.js` | — | — | — |
| Pupitre physique | ✔ | — | — | — |

---

## 4. Schéma de commandes commun

Principe : **la main gauche déplace la machine, la main droite commande la charge**, comme sur le chariot.
Les gâchettes sont les pédales (droite = gaz, gauche = frein). Le manche droit est le levier hydraulique :
**tirer vers soi = lever** ; **vers soi = ramener la charge vers soi** (incliner vers l'arrière, caver).
Au clavier, les flèches (ou W A S D) font ce que fait le manche gauche ; R F T G Y U sont les leviers,
dans l'ordre du chariot.

### 4.1 Table commune

| Famille | Clavier | Manette | Tactile / écran |
|---|---|---|---|
| Avancer (gaz) | ↑ / W | gâchette droite (RT) | pédale Accél., à droite |
| Freiner | Espace (et ↓ en roulant) | gâchette gauche (LT) | pédale Frein, à gauche |
| Reculer | ↓ / S à l'arrêt | LT tenue à l'arrêt (ou sélecteur, voir question 3) | inverseur AV · N · AR (cet ordre partout) |
| Diriger, tourner la machine | ← → / A D | manche gauche ↔ | volant ou ◀ ▶ |
| Mouvement horizontal sans conduite (pont, flèche) | ↑ ↓ ← → | manche gauche (et pavé au pont) | croix |
| Lever · descendre la charge (levier **rouge**) | R / F | manche droit ↕, tirer = lever | levier rouge, ▲ ▼ |
| Mouvement secondaire 1 (levier **bleu**) | T (vers soi) / G (vers l'avant) | manche droit ↔ | levier bleu |
| Mouvement secondaire 2 (levier **vert**) | Y / U | pavé ← → (ou gâchettes s'il n'y a pas de conduite) | levier vert |
| Arrêter tout (frein, arrêt d'urgence, arrêt des mouvements) | Espace | LT pour rouler ; bouton de droite (B) = arrêt d'urgence | bouton rouge ARRÊT |
| Klaxon | **K** (H accepté) | bouton de gauche (X) | bouton Klaxon, dessin du cornet |
| Ceinture | B | pavé ↑ | tableau de bord |
| Frein de stationnement · stabilisateurs (immobiliser) | P (S à la grue) | pavé ↓ | tableau de bord |
| Moteur / Marche | M | bouton Affichage ⧉ | tableau de bord |
| Action principale (accrocher, élinguer) | Entrée | bouton du bas (A) | bouton |
| Regarder derrière | V | bouton du bas (A) (quand il n'y a pas d'action principale) | bouton Derrière |
| Vue suivante | C | bouton du haut (Y) | bouton Vue |
| Tourner la tête ou la vue | Z / X ; souris | bouton supérieur gauche (LB) / droit (RB) | glisser, pincer |
| Lent, précis | Maj (maintenir) | — | — |
| Pause | Échap | bouton Menu ☰ | bouton Pause |
| Son | J | — | bouton Son |
| Aide-mémoire des commandes | Tabulation | — (dans la pause) | — |

### 4.2 Application à chaque machine

**Chariot élévateur** — modèle tel quel. Seuls points à revoir : sens du manche droit ↔ (voir question 1) ;
afficher K pour le klaxon (déjà le cas). Rien d'autre à changer.

**Pont roulant** — adaptation, parce qu'il n'y a pas de conduite : la vraie commande est une boîte à boutons.
- S'applique tel quel : R / F = crochet ; C / Y = vue ; Échap / ☰ = pause ; Espace = ARRÊT (même famille « arrêter tout ») ; B = arrêt d'urgence ; ⧉ = Marche (déjà le moteur au chariot).
- À changer :
  - manche droit : **tirer = monter** (aujourd'hui pousser = monter) ;
  - klaxon : **K** au clavier, **bouton de gauche (X)** à la manette, dessin du **cornet** au lieu du haut-parleur ;
  - élinguer : **bouton du bas (A)** (comme accrocher à la grue) ; Entrée reste ;
  - Marche : **M** au clavier (E devient un second nom) ;
  - son : J ; aide-mémoire : Tabulation ;
  - lire la manette avec `findGamePad()` / `standardPad()` du chariot (Firefox, PlayStation).
- Adaptation justifiée : les flèches et le manche gauche déplacent le pont et le chariot du palan (il n'y a pas de gaz).
  La gâchette droite (RT) = vitesse 2 garde l'idée « RT = aller plus vite ».
- Maj = vitesse 2 est l'inverse du chariot et de la grue (Maj = lent). Ce n'est pas grave en pratique : la vitesse 1
  est déjà la vitesse lente du pont. Proposition : garder Maj = vitesse 2 et la gâchette droite (RT), et le montrer
  dans l'aide-mémoire par le dessin « vitesse 2 » (écart documenté, pas de nouvelle touche).

**Camion-grue** — adaptation : pas de conduite, cinq leviers de grue. On range les cinq mouvements dans les familles.
- Rotation : ← → ; manche gauche ↔ (inchangé, famille « tourner la machine »).
- Flèche principale : ↑ ↓ ; manche gauche ↕, tirer = monter (inchangé).
- **Treuil (crochet)** : **R / F** ; **manche droit ↕, tirer = monter** (aujourd'hui H / Y et gâchettes). Même commande que les fourches et le crochet du pont.
- **Flèche secondaire** : **T / G** ; **manche droit ↔** (aujourd'hui R / F et manche droit ↕).
- **Rallonges** : **Y / U** ; **gâchette droite (RT) = sortir, gauche (LT) = rentrer** (aujourd'hui T / G et manche droit ↔). La gâchette droite pousse la charge vers l'avant, comme le gaz.
- Arrêt : **Espace** (aujourd'hui Échap) ; bouton B inchangé. Accrocher : **Entrée** (aujourd'hui Espace) ; bouton A inchangé.
- Pause : **Échap** (la touche Pause reste aussi). Vue suivante : **bouton du haut (Y)** (aujourd'hui ⧉).
- Stabilisateurs : S au clavier ; **pavé ↓** à la manette (famille « immobiliser », comme le frein P) ; inspection : pavé ↑ (inchangé).
- Ranger la grue : bouton de gauche (X) tant que la grue n'a pas de klaxon ; si un klaxon est ajouté, il prend X et « ranger » va au manche gauche enfoncé (L3).
- Son : J ; aide-mémoire : Tabulation.
- Attention : les jetons des consignes (`CMD` : {H}, {Y}, {R}, {F}, {U}, {D}, {T}, {G}) portent le nom des **anciennes touches** ; il faut les renommer par fonction ({TR+}, {F2+}…), sinon les consignes afficheront de mauvaises touches.

**Chargeur sur roues** — le plus proche du chariot ; adaptation pour le sélecteur de marche et les rapports.
- S'applique tel quel : RT / LT gaz et frein ; ← → et manche gauche ↔ = articulation ; R / F et manche droit ↕ = bras (tirer = lever) ; T / G = godet ; C / Y = vue ; Échap / ☰ = pause ; P = frein P ; B = ceinture.
- À changer :
  - klaxon : **K** ; **bouton de gauche (X)** (aujourd'hui A) ;
  - ceinture à la manette : **pavé ↑** (aujourd'hui bouton B) ; frein P : **pavé ↓** (aujourd'hui X) ;
  - **bouton du bas (A) = regarder derrière** (nouvelle fonction, les consignes la demandent) ;
  - son : **J** (aujourd'hui M) ; M devient libre (moteur, si on l'ajoute) ;
  - tourner la vue : **LB / RB** et **Z / X** si le sélecteur quitte LB / RB (question 3) ; sinon garder pavé ← → et J / L, écart documenté ;
  - rapports 1 · 2 : touches 1 · 2 ; à la manette, **pavé ← →** (le pavé ↑ ↓ prend ceinture et frein P) ;
  - console : ordre **AV · N · AR** comme le chariot ; couleurs des leviers à l'écran : rouge = bras, bleu = godet ;
  - sens du manche droit ↔ : voir question 1.

### 4.3 Décisions du propriétaire (3 questions)

1. **Sens des manches : une seule règle pour toutes les manettes ?** « Tirer le manche vers soi = lever » partout
   (le pont roulant fait aujourd'hui l'inverse), et « manche droit **à gauche** = ramener vers soi » (caver, incliner le mât
   vers l'arrière). Aujourd'hui le chariot incline vers l'arrière **à droite**, le chargeur cave **à gauche**.
   *Recommandation : oui. Tirer = lever partout. Pour le côté, prendre le chargeur comme règle (à gauche = vers soi),
   parce que c'est la disposition du vrai manche de chargeur ; changer le chariot (manette, RV) en conséquence.*
   *Si le propriétaire veut que le chariot ne bouge pas : inverser plutôt le chargeur.*

2. **Grue : refaire la disposition pour suivre le chariot ?** R / F et manche droit ↕ = treuil (crochet) ;
   T / G = flèche secondaire ; Y / U et gâchettes = rallonges ; Espace = arrêt ; Échap = pause ; Entrée = accrocher.
   *Recommandation : oui. C'est le plus gros écart : la touche qui lève la charge partout ailleurs bouge une flèche
   dans la grue, et Espace y accroche au lieu d'arrêter.*

3. **Reculer au chargeur : sélecteur ou gâchette ?** Au chariot, la gâchette gauche freine puis recule (à l'arrêt) ;
   au chargeur, il faut choisir la marche arrière (LB, ou Q au clavier).
   *Recommandation : garder le sélecteur du chargeur (la vraie machine l'exige, et les consignes enseignent « arrêtez-vous
   avant de changer de sens »), mais lui donner les mêmes boutons au clavier et à l'écran que l'inverseur du chariot
   (ordre AV · N · AR). Le gaz et le frein restent RT et LT partout.*

---

## 5. Effort de mise en œuvre

| Simulateur | Fichiers à toucher | Effort |
|---|---|---|
| Chariot élévateur | `src/input.js` (signe de `tilt`, l. 161, si question 1), `src/vr.js` (l. 116-118, textes `VR_KEYS`), `src/manette.js` (schéma), `src/cab-mouse.js` (rien), textes qui décrivent le manche (`src/parts.js`, `src/tour.js`) ; tests `interface`, `narration` | **Petit** |
| Pont roulant | `src/main.js` (`Input` : touches l. 103, signe du crochet l. 185, boutons l. 187, lecture de la manette → `gamepad.js` à copier), `src/cheatsheet.js` (dessins clavier et manette, cornet), `index.html` (infobulles de la boîte, 📢), `src/tour.js`, textes des exercices et démos qui citent une touche ; tests d'orientation | **Moyen** |
| Camion-grue | `src/libre.js` (`AXES`, `bindKeys`, `CMD` et toutes les consignes à jetons, `renderControls`, boutons de l'écran), `src/padmap.js` (`PAD_DEFAULT` ; les dispositions enregistrées sur les postes passent à la nouvelle valeur par défaut), `src/libre-ex.js`, `src/tour.js`, textes de `src/data.js` ; tests d'orientation (vues et commandes) | **Moyen à gros** |
| Chargeur sur roues | `src/sim-input.js` (`KEY_ACTIONS`, `PAD_ACTIONS`, `pad()`), `src/data.js` (`DRIVE_KEYS`, `DRIVE_TOUCH`, jetons des missions), `src/sim.js` (action « regarder derrière », son), `index.html` (ordre AV · N · AR, couleurs), `src/sim-guide.js` (visite) | **Moyen** |

Ordre conseillé : (1) écrire le schéma commun une fois (une page « Commandes communes » dans le dépôt du chariot,
copiée dans les autres CLAUDE.md, comme `cadrage.js`) ; (2) chargeur (proche du chariot) ; (3) pont roulant ;
(4) grue ; (5) retouche du chariot selon la question 1. Chaque simulateur : aide-mémoire dessiné, visite guidée,
consignes et narration à revoir ensemble (`npm run textes` dans chaque dépôt).
