# Vérification finale — chariot élévateur (après le tour 3)

Date : 12 décembre 2026. Branche `claude/festive-tesla-cv6iaq`, textes au commit `8a1c2c1`.
Vérificateur indépendant : n'a écrit aucune des corrections et ne les avait pas vues avant ce contrôle.

Méthode : lecture de `grille.md`, `decisions.md` (D1 à D21), `critiques/tour-3.md`, `suivi.md` (Tour 3 — corrections) et
`CLAUDE.md` ; extraction `npm run -s qualite:textes` (1226 textes, 2007 phrases) ; `tools/qualite/analyse.py --details` ;
`tools/qualite/balayage.py` sur l'extraction par défaut et sur `--tout` ; `git diff --word-diff 7846f73 8a1c2c1` sur `src/` et
`index.html` (tous les changements de texte relus un à un) ; ce que dit la voix (`npm run --silent narration-texts`) ; test de
`typo()` sous Node ; captures Playwright (Chromium, 1366 × 768) de sept fiches de pièces dans les trois apparences ;
`npm run build` et `npm run textes` (aucune différence : paquet et document à jour).

## 1. Notes

| Critère | Note | Justification |
|---|---|---|
| A1 Longueur moyenne (9,9 mots) | 8,0 / 8 | mesure |
| A2 Phrases longues (0 % ; 3 de 21 et 22 mots) | 7,9 / 8 | mesure ; `pilote.js:texte7` passe à 21 mots avec « de 10 à 15 centimètres » (description, sous 25 : admis) |
| A3 Tournures (176 passifs, 403 nominalisations probables) | 5,1 / 8 | mesure |
| A4 Ton | 8,0 / 8 | mesure |
| A5 Forme (72 négations, 30 symboles, 5 abréviations) | 6,6 / 8 | mesure |
| **A** | **35,6 / 40** | |
| B1 Phrase complète | **10** / 10 | Les trois défauts du tour 3 sont réglés sans en créer d'autres. `PARTS[plaque].desc` : « Au-delà de cette hauteur, la capacité du chariot baisse à 1 200 kg. » (le sujet est nommé). `QUIZ.13.e` : « Pour déposer la palette sur une lisse à 3,0 m, vous devez la lever un peu plus haut. » (plus de cataphore). `DEMOS[remorque].summary` : « Le chariot entre dans une remorque sans retenue, et le camion démarre. » (sujet visible, verbe ; les cinq résumés ont maintenant la même forme). Restent seulement les sous-titres de carte sans verbe (`NEXT_PATH`), que la grille classe comme libellés. |
| B2 Cohésion et fluidité | 9 / 10 | « Bonne pratique : » ouvre maintenant sur un geste dans les six pièces (T3-04) : la voix entend « Bonne pratique : avant de tourner, regardez de chaque côté du chariot. », puis la raison. La légende du centre de gravité n'a plus de « donc » forcé. Reste : cette légende dit deux fois la même chose (« le centre de gravité monte quand les fourches lèvent la charge » puis « Quand la charge monte, le centre de gravité s'éloigne du sol ») ; l'écho « mises en situation : des situations » de l'accueil (texte dicté, au propriétaire). |
| B3 Ton de manuel | 9 / 10 | `QUIZ.10.e` « le toit vous protège seulement à cet endroit » et les deux « pourquoi » de la recharge (« Un chariot qui bouge pendant la recharge peut arracher le câble du chargeur. ») sont factuels et sans évidence. Aucun mot de reproche, d'alarme ni d'emphase ajouté (recherche faite sur tout le diff). Reste : « Suis-je prêt ? » (forme épicène en attente du propriétaire) ; « Cette pratique est interdite » répété dans les pièges du levage (admis, ton CNESST). |
| B4 Langue et norme | 9 / 10 | « suspension des travaux » (LSST 186), « régime du moteur élevé », « bien éveillé », « étalonnage » (GDT) : justes. **Défaut voisin créé** par le passage à « étalonnage » : l'aide du pupitre dit encore « Cliquez ensuite sur « Terminer la calibration » » alors que le bouton affiche « ✔ Terminer l'étalonnage » (`pupitre-ui.js` l. 106 ; écran du formateur). Le texte nomme un bouton qui n'existe plus. Une ligne à corriger (faite avant la publication, voir section 5). `pupitre/README.md` garde « calibration » ailleurs (document de fabrication, hors formation). |
| B5 Pédagogie de sécurité | 9 / 10 | Les quatre bloquants B5 sont réglés : le « pourquoi » du propane donne une raison (« Des fourches levées peuvent descendre, et un chariot sans frein peut rouler. ») ; le mât donne une seule consigne avec sa limite et sa raison ; `trailer_moved` finit sur le geste ; marchepied, dosseret, inverseur, levage 8 et `collision_truck` ont leur raison ou leur hauteur. Le chiffre de la charge basse est le même partout (10 à 15 cm). Reste (pas créé par le tour 3, non relevé avant) : une demi-douzaine de consignes de pièces encore sans raison (`siege`, `volant`, `frein-park`, `levier-levee`, `feux`, `verin-levee` « Gardez toujours la zone libre sous les fourches levées. ») ; « levez la charge d'environ 10 à 15 cm » (`exercises.js` l. 128 : « environ » devant une plage). |
| B6 Écoute et lecture difficile | **10** / 10 | Ce que la voix dit : « Au-delà de cette hauteur, la capacité du chariot baisse à 1 200 kilos. » ; « Penchez-vous légèrement pour regarder de chaque côté du mât, sans sortir la tête du poste de conduite. » (plus de consignes qui semblent contraires) ; « Consultez alors la plaque de capacité modifiée. » (plus de « sa » ambigu) ; « Sur ce béton, le centre de gravité se déplace d'un côté à l'autre » ; libellé « À vide : contrepoids du côté du bas » (se lit comme un état, même forme que « Charge du côté du bas »). Aucun sigle, symbole ni article de loi dit dans les textes changés. En attente (hors note) : écouter « CSA bé 335 » après la fusion (T3-22). |
| **B** | **56 / 60** | |
| **Total** | **91,6 / 100** | **Cible atteinte** : ≥ 90, aucun critère B sous 8, aucune barrière. |

## 2. Points bloquants et finition du tour 3

| # | Vérifié dans le texte réel | Défaut voisin ? |
|---|---|---|
| T3-01 plaque | fait ; texte, voix et plaque 3D concordent (2 000 kg jusqu'à 3,0 m ; 1 200 kg au-delà) | aucun |
| T3-02 quiz 13 | fait | aucun |
| T3-03 propane, étape 1 | fait : une raison, plus de consigne | aucun |
| T3-04 « Bonne pratique : » (6 pièces) | fait : roues arrière, protège-conducteur, pédale d'approche, alarme, point bleu ouvrent sur le geste ; mât voir T3-05 | aucun ; « seul votre regard vous montre… » évite une négation |
| T3-05 mât | fait : une consigne, sa limite (« sans sortir la tête »), deux raisons | aucun ; captures : tient dans l'encadré dans les trois apparences |
| T3-06 `trailer_moved` | fait : finit sur le geste | aucun |
| T3-07 résumé remorque | fait | aucun |
| T3-08 LSST 186 | fait : « ordonner la suspension des travaux » ; quiz « suspendre les travaux en cas de danger » | aucun ; conforme à `LSST-S-2.1.txt` l. 1222 |
| T3-09 libellés | fait : « À vide : contrepoids du côté du bas » (conforme au code : pénalité si `!carried && slope > 0.03`, fourches vers le haut, donc contrepoids en bas) ; « Mât non incliné vers l'arrière » | aucun |
| T3-10 positionneur | fait | aucun |
| T3-11 marchepied, dosseret, inverseur | fait | aucun |
| T3-12 `collision_truck` | fait (« Approchez-vous lentement du camion, les fourches un peu au-dessus du plateau. ») | aucun |
| T3-13 levage 8 | fait | aucun |
| T3-14 10 à 15 cm | fait (défis base-1, base-4, `LIFT_LOW`, pilote) | `exercises.js` l. 128 « d'environ 10 à 15 cm » (ancien, mineur) ; `pilote.js:texte7` à 21 mots |
| T3-15 légende centre de gravité | fait ; dit ce que montre le dessin (levée verticale, « moins stable », cote h) | redite avec la première phrase (B2, mineur) |
| T3-16 à T3-18, T3-20 | faits | aucun |
| T3-19 accueil | refusé à bon droit (texte dicté, demande 142) | — |
| T3-21 sources | fait (`verifs-valeurs`, section d) | — |
| T3-22 « CSA bé 335 » | reporté à bon droit (MP3 produit après la fusion) | — |
| T3-23 extracteur | fait : 4 fragments retirés ; aucun texte complet perdu (1230 → 1226) | aucun |
| Étalonnage (B4) | fait dans les boutons et les titres | **aide du pupitre : « Terminer la calibration »** (voir B4) |

**`src/typo.js`** (espace des milliers rendue insécable devant une unité) : testé sous Node. « 2 000 kg », « 1 200 kg »,
« 12 000 kg » deviennent insécables ; « 3,5 100 m » n'est pas touché (garde `(?<![\d,.])`). Cas limites : « 3 100 points »
ou « 2 150 cm » (deux nombres séparés) seraient aussi liés ; aucun texte de la formation n'a cette forme, et l'effet se borne
à empêcher une coupure de ligne. La règle ne change aucun caractère visible. La voix ne passe pas par `typo()`.
Capture : « 2 000 kg » et « 1 200 kg » restent sur une ligne dans les trois apparences. Aucune erreur de page.

## 3. Barrières

| Barrière | Constat | État |
|---|---|---|
| 1 Valeurs et lois | Diff `7846f73..8a1c2c1` : aucun nombre nouveau. LSST 186 : « suspension des travaux » = texte de la loi (`LSST-S-2.1.txt` l. 1222). **10 à 15 cm** : déjà présent avant le tour 3 dans le quiz 14 (`data.js` l. 106), la fiche Circulation (l. 265), la démonstration (`demos.js` l. 248), la règle `forks_high`, les défis (`exercises.js` l. 128, 138, 175, 189, 399) ; présent dès le commit 82372de (début du travail de qualité). Le tour 3 a remplacé « environ 10 cm » par cette plage existante : aucune valeur nouvelle. Plage non chiffrée dans les sources (principe « le plus près du sol possible », dc600), notée à confirmer par le formateur. Plaque : 2 000 kg / 3,0 m / 1 200 kg inchangés et conformes à la plaque 3D. | **aucune** |
| 2 Termes du métier | mât, dosseret, contrepoids, plateau, retenue de remorque, plaque de capacité modifiée, régime du moteur, transmission, garde-corps : gardés ou ajoutés justement. « Calibration » → « étalonnage » (GDT). | aucune |
| 3 Texte ≠ image | Captures 1366 × 768, Nuit, Classique, Claire (apparence choisie par le menu des réglages `#opt-look` ; fonds mesurés : Nuit rgb(18, 22, 28) ; Classique et Claire rgb(246, 245, 241), Claire avec texte plus gros et classe `theme-clair`) : Plaque (texte = plaque 3D), Mât, Alarme, Protège-conducteur, Roues arrière, Positionneur, Point bleu. Légende du centre de gravité conforme au dessin (`illustrations.js` l. 182-197). | aucune |
| 4 Clés de narration | `npm run --silent narration-texts > /dev/null` : sortie 0. | aucune |
| 4 Consignes du propriétaire | Impératif et vouvoiement ; raison après la consigne (demande 157) ; libellés d'écart = état sans reproche (D17, D20) ; « Ne… jamais » seulement pour une interdiction absolue (levage 8) ; loi 101 ; aucun texte dicté réécrit sans accord (T3-19) ; balayage `--tout` : les mêmes 22 exclusions justifiées. | aucune |

## 4. Bilan

- **A 35,6 / 40 ; B 56 / 60 (B1 10, B2 9, B3 9, B4 9, B5 9, B6 10) ; total 91,6 / 100.**
- Cible atteinte : ≥ 90, aucun critère sous 8, aucune barrière. **Publication autorisée** (demande 154).
- Parcours : 66,2 (critique initiale) → tour 1 → tour 2 → 89,6 (tour 3) → **91,6**.

## 5. À faire (non bloquant)

1. `pupitre-ui.js` l. 106 : « Terminer la calibration » → « Terminer l'étalonnage » (nom du bouton). Corrigé avec la publication.
2. Légende du centre de gravité : retirer la redite (une seule phrase sur la montée du centre de gravité).
3. `exercises.js` l. 128 : « levez la charge de 10 à 15 cm » (sans « environ »).
4. Raisons à ajouter aux consignes de pièces : siège, volant, frein de stationnement, levier de levée, phares, vérin de levée.
5. Après la fusion : écouter « CSA bé 335 » (T3-22).
6. Au propriétaire : accueil (T2-05, T3-19), « Suis-je prêt ? », valeurs à confirmer par le formateur (10 à 15 cm, 4 km/h, 3 longueurs).
