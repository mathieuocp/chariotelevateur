# Suivi de la qualité des textes — chariot élévateur

> **Pour reprendre : lire ce fichier, puis le lot marqué ▶ (tour 2 corrigé : attendre la critique du tour 3).** Avant : `CLAUDE.md`, `docs/qualite/processus.md`,
> `docs/qualite/grille.md`, `messagerie/demandes.md`. Ne pas refaire un lot coché.
> Branche de travail : `claude/festive-tesla-cv6iaq` (pas de pull request, pas de fusion, pas de changement de version).

## Cible (demande 154 du propriétaire)

**90 / 100**, aucun critère du jury sous **8 / 10**, aucune barrière. La formation sera publiée dès qu'elle l'atteint.

## Mesure

```
npm run -s qualite:textes > /tmp/textes.json        # phrases vues ou entendues (sans les libellés courts)
python3 tools/qualite/analyse.py /tmp/textes.json   # note A sur 40 (--details : chaque phrase signalée, avec son id)
npm run -s qualite:textes -- --libelles             # les libellés (titres, boutons) à relire à part
npm run -s qualite:textes -- --tout                 # tout
```

L'id dit où corriger : `data.js:THEORY[Stabilité].p.b` = fiche Stabilité, point b ; `main.js:L1234` = ligne de `src/main.js`
au moment de l'extraction ; `index.html:L228` = ligne de `index.html`.

## Lots (une section de la formation par lot)

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

| # | Lot | Fichiers et clés | État |
|---|---|---|---|
| 1 | Accueil et parcours | `course.js` : HOME_VOICE, LEVELS, STEPS (lead, voice, voiceWide), slideVoice (rules, calc), VOICE_LINES, QUIZ_INVITE, READY, NEXT_PATH, GOLDEN_LIST ; accueil de `index.html` | réécrit |
| 2 | Fiches de sécurité (dictées, demandes 147 à 151) | `data.js` : THEORY (t, d, p, r, img) ; `voice-text.js` (« bon état », km/h dits) | réécrit |
| 3 | Le chariot : pièces et inspection | `parts.js` : INTRO, CATALOG_HINT, PARTS (desc, safety, sim) ; `data.js` : CHECKLIST (label, ok, bad) ; `course.js` : partVoice | réécrit |
| 4 | Prévention : démonstrations | `demos.js` : DEMOS (title, risk, summary, cap, stops.say, lesson, retenir) ; `course.js` : DEMO_VOICE ; `data.js` : DEMO_QUIZ | réécrit |
| 5 | Quiz de révision et test de classement | `data.js` : QUIZ (q, a, e) | réécrit |
| 6 | Simulateur : défis | `exercises.js` : brief, goals, consignes d'étapes (`text`), aides (`hint`) | réécrit |
| 7 | Règles notées et messages de conduite | `rules.js` : RULES (label, why) et messages ; `main.js` : bilan, messages de conduite ; `forklift.js`, `floors.js` : conseils d'approche et de sol | réécrit |
| 8 | Visite guidée | `tour.js` : étapes (`say`, titres) | réécrit |
| 9 | Démonstration d'une mission (pilote) | `pilote.js` : DEMO_PLANS (`cap`, `say`, `kb`) | réécrit |
| 10 | Interface et aides | `index.html` (pages, aide-mémoire, réglages) ; `main.js` (pages construites, test de classement, réglages) ; `explore.js`, `illustrations.js`, `vr.js`, `guide.js` | réécrit |

## Notes

| Tour | Date | Portée | Phrases | Moy. mots | > 20 mots | A1 | A2 | A3 | A4 | A5 | **A /40** | B /60 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 (départ) | 2026-12-12 | tout | 1611 | 9,6 | 3 % | 8,0 | 5,8 | 3,6 | 5,7 | 5,9 | **29,0** | — | — |
| critique initiale | 2026-12-12 | tout (direction) | | | | | | | | | 28,2 | 38 | 66,2 |
| lot 1 | 2026-12-12 | tout | 1595 | 9,7 | 4 % | 8,0 | 5,7 | 3,6 | 5,7 | 5,9 | **28,8** | | |
| lot 2 (analyse avec filtre style IA) | 2026-12-12 | tout | 1585 | 9,8 | 3 % | 8,0 | 5,8 | 3,8 | 5,6 | 5,9 | **29,1** | | |
| lot 3 | 2026-12-12 | tout | 1584 | 9,8 | 3 % | 8,0 | 5,9 | 3,8 | 5,6 | 5,9 | **29,3** | | |
| lot 4 | 2026-12-12 | tout | 1587 | 9,8 | 3 % | 8,0 | 6,1 | 3,9 | 6,0 | 6,0 | **29,9** | | |
| lot 5 | 2026-12-12 | tout | 1597 | 9,8 | 3 % | 8,0 | 6,5 | 4,0 | 6,0 | 6,0 | **30,4** | | |
| lot 6 | 2026-12-12 | tout | 1584 | 9,9 | 2 % | 8,0 | 6,5 | 3,9 | 6,0 | 5,9 | **30,3** | | |
| lot 7 (extraction élargie : 975 textes) | 2026-12-12 | tout | 1614 | 10,0 | 2 % | | | | | | **30,9** | | |
| lot 8 | 2026-12-12 | tout | 1614 | 10,0 | 2 % | | | | | | **32,5** | | |
| lot 9 | 2026-12-12 | tout | 1598 | 10,1 | 2 % | | | | | | **32,9** | | |
| lot 10 | 2026-12-12 | tout | 1602 | 10,1 | 2 % | | | | | | **33,5** | | |
| critique tour 1 | 2026-12-12 | tout (jury) | 1602 | 10,1 | 2 % | 8,0 | 6,7 | 5,1 | 7,3 | 6,4 | **33,5** | 46 | 79,5 |
| tour 1, P0 (barrières) | 2026-12-12 | tout | 1603 | 10,1 | 2 % | 8,0 | 6,7 | 5,1 | 7,8 | 6,4 | **34,0** | | |
| tour 1, P1 à P3 (+ demande 157) | 2026-12-12 | tout | 1613 | 10,1 | 2 % | 8,0 | 6,8 | 4,9 | 8,0 | 6,6 | **34,3** | | |
| tour 1, balayage (extraction élargie : 1229 textes) | 2026-12-12 | tout | 1965 | 10,0 | 2 % | 8,0 | 7,1 | 5,0 | 8,0 | 6,3 | **34,4** | | |
| critique tour 2 | 2026-12-12 | tout (jury, angle : l'oreille) | 1965 | 10,0 | 2 % | 8,0 | 7,1 | 5,0 | 8,0 | 6,3 | **34,4** | 51 | 85,4 |
| tour 2, corrections (T2-01 à T2-34, phrases longues, symboles) | 2026-12-12 | tout | 2006 | 9,8 | 0 % | 8,0 | 7,9 | 5,1 | 8,0 | 6,6 | **35,6** | | |

## Critique initiale (2026-12-12, `docs/qualite/critiques/2026-12-12-initiale.md`, section 1)

Note : **66,2 / 100** (A 28,2 ; B1 6, B2 6, B3 5, B4 7, B5 8, B6 6). Les numéros de la critique sont ceux de sa propre liste.

| # | Défaut (critique) | Lot | Traitement |
|---|---|---|---|
| 1 | Transitions d'animateur (« Voyons l'effet de la charge », « Passons aux pentes », « Place à… ») | 2 | fait : transitions retirées de l'encadré du bas (gabarit « une phrase neutre, ou rien ») |
| 2 | « Bravo ! » (fin de Levage de personnes) | 2 | fait : « Vous connaissez maintenant les principales règles de sécurité. » (pas « essentielles » : style IA) |
| 3 | Bilan nominal des fiches (« Charge basse, mât vers l'arrière… ») | 2 | fait : les 9 encadrés du bas sont des phrases à l'impératif |
| 4 | Fragments de la visite (« En bas à gauche, la Stabilité. ») | 8 | fait : chaque phrase de la visite a un verbe (« le panneau Stabilité montre l'équilibre du chariot ») |
| 5 | Référent absent (« Les touches à utiliser y sont. ») | 8 | fait : « Il montre les touches à utiliser. » ; « Un vrai chariot de cette taille n'a probablement pas cet instrument. » ; « les boutons du tableau de bord » |
| 6 | Pronom ambigu (« Elle forme des caristes… », Cadre légal) | 2 | fait : « Cette formation vous apprend à… » |
| 7 | « assurez-vous » | 2, 3 | fait (fiches et pièces : « vérifiez », « regardez autour du chariot ») |
| 8 | « uniquement » | 2, 3, 6 | fait partout (« seulement ») |
| 9 | Consignes sans lien (Circulation et piétons) | 2 | fait : points regroupés et liés, 6 points dictés gardés |
| 10 | Roues arrière dites trois fois (Stabilité) | 2 | fait : dit une fois (introduction) ; le point d dit le déport de l'arrière |
| 11 | Pédale de frein qui dérive vers les autres pédales | 3 | fait : la fiche décrit seulement la pédale de frein (la pédale d'approche lente a sa propre fiche) |
| 12 | Bonne pratique sans geste (pneus, gyrophare) | 3 | fait : geste à l'impératif dans chaque bonne pratique |
| 13 | « en bonne condition » | 2 | fait : le texte disait « en bon état », c'est `forVoice` qui le changeait ; remplacement retiré |
| 14 | « Bonne pratique : Commencez » (majuscule après le deux-points) | 3 | fait (`partVoice` met la minuscule). Refusé : retirer « Bonne pratique » de la voix, car l'encadré affiché porte ce titre et chaque pièce s'écoute seule |
| 15 | Détail qui dramatise (« qui pèse plus de 3 tonnes ») | 4 | fait |
| B | Barrière : « cale » contre l'image de la retenue de remorque ; écartement des fourches (« au maximum » / « selon sa largeur ») | 2, 3 | cale : fait (Quai et remorque : « retenue de remorque ou cales », comme l'image qui montre les deux) ; écartement : fait (Tablier, Positionneur : « selon les ouvertures de la palette, le plus écartées possible et centrées », comme la règle notée `spread_load`) |
| — | Fragments des bilans et démos (« Un coup de klaxon. », « Aucun coup de klaxon avant l'intersection. ») | 4, 7, 8 | fait (démos, bilans, visite) |
| — | « Il est maintenant temps… Différentes épreuves vous permettent… » (voix du Simulateur) | 1 | fait (lot 1) |
| — | « kilomètres-heure » dit par la voix | 2 | fait : `forVoice` dit « kilomètres à l'heure » |

## Tour 1 — corrections (critique `docs/qualite/critiques/tour-1.md`, 79,5 / 100, refusé)

**Terminé** (72 faits, 2 refusés : 69, 73). Barrières levées. Balayage : 599 → 22 (exclusions justifiées). Attendre la critique du tour 2.

**Demande 157 (ton des guides de la CNESST, reçue pendant le tour)** : appliquée aux corrections ; chaque consigne
importante des fiches de sécurité est suivie de sa raison technique ; le risque se nomme par son mot exact
(renversement, chute de la charge…), sans dramatiser ; « Ne… jamais » gardé pour une interdiction absolue.

**Arbitrage — encadré du bas des 9 fiches** : la critique (points 14 à 21) veut retirer la phrase de clôture ; la demande 125
du propriétaire veut une synthèse encourageante par fiche. Arbitrage : la formule creuse (« Vous savez maintenant… »,
slogan) disparaît ; l'encadré devient une phrase concrète qui rappelle le geste clé de la fiche, à l'impératif, sans répéter
un point mot pour mot.

### Barrières

| # | Barrière | Points P0 | État |
|---|---|---|---|
| B4-1 | D8 « pièces clés » partout (filtre ★ compris) | 1 à 4 | levée : « pièces clés » dans course.js, explore.js (filtre « ★ Pièces clés », infobulles, compteurs, fiche), main.js, README |
| B4-2 | D17 phrase des 9 thèmes | 5 | levée : 3 phrases (15 et 18 mots) ; titres affichés gardés ; surbrillance vérifiée (9 mots repères trouvés, dans l'ordre) |
| B4-3 | D17 libellés d'écart de `rules.js` | 6 | levée : libellés en état, sans « > » ni reproche ; aucun libellé ne sert de clé (vérifié) |
| B1-1 | RSST 256.2 (16 ans, sans condition) | 7 | levée : « le cariste doit avoir au moins 16 ans » (RSST 256.2, sans condition) |
| B1-2 | CSTC 2.15.10 | 8 | levée : CSTC 2.15.10 lu dans docs/sources ; le chariot est un appareil de levage (CSTC, art. 1, « appareil de levage de matériaux ») |
| B1-3 | RSST 256.1 (dispositif de retenue) ; LSST 49 | 9 | levée : 256.1 cité comme « dispositif de retenue, comme une ceinture » ; LSST 49 rattaché à « protège sa sécurité et celle des autres » |
| B3-1 | Charges spéciales : texte et animation | 10 | levée : le texte suit l'animation (les deux bouts frappent les montants) |
| B3-2 | Centre de gravité : texte et image | 11 | levée : l'image était fausse au regard de la source (« le centre de gravité se déplace vers le haut », dc600) ; levée dessinée verticale, mot « moins stable » ; texte aligné. Point ouvert (demande 150) |
| B3-3 | Cadre légal : ceinture | 12 | levée : « La ceinture est bouclée. » |
| B3-4 | `index.html:L509` « Derrière » | 13 | levée : « le bouton Derrière (œil) » |

### Points de la critique (74)

| # | Prio. | Id | État |
|---|---|---|---|
| 1 | P0 | `course.js:STEPS.discover.lead` | fait |
| 2 | P0 | `course.js:STEPS.discover.voice` | fait |
| 3 | P0 | `course.js:READY.1` | fait |
| 4 | P0 | `explore.js:L174`, `L209`, `L241`, `L273` ; `main.js:L5172` | fait (filtre renommé « ★ Pièces clés ») |
| 5 | P0 | `course.js:STEPS.theory.voice` | fait |
| 6 | P0 | `rules.js` `label` | fait (aussi « Vitesse élevée près d'un piéton », « manœuvre brusque ») |
| 7 | P0 | `data.js:THEORY[Cadre légal (Québec)].p.c` | fait |
| 8 | P0 | `data.js:THEORY[Cadre légal]` et `QUIZ.25.e` | fait (article vérifié, numéro gardé) |
| 9 | P0 | `parts.js:PARTS[ceinture].desc` | fait (+ Cadre légal p.d : « dispositif de retenue, comme une ceinture ») |
| 10 | P0 | `data.js:THEORY[Charges spéciales].img` | fait |
| 11 | P0 | `data.js:THEORY[Centre de gravité].img` | fait (image corrigée selon la source) |
| 12 | P0 | `data.js:THEORY[Cadre légal (Québec)].img` | fait |
| 13 | P0 | `index.html:L509` | fait |
| 14 | P1 | `THEORY[Cadre légal (Québec)].r` | fait (arbitrage demande 125 : une phrase de geste, ordre formation → inspection → ceinture) |
| 15 | P1 | `THEORY[Stabilité].r` | fait autrement : « Tournez lentement et en douceur : le centre de gravité reste ainsi dans le triangle de stabilité. » (geste + raison, demande 157) |
| 16 | P1 | `THEORY[Pentes et rampes].r` | fait |
| 17 | P1 | `THEORY[Charges spéciales].r` | fait |
| 18 | P1 | `THEORY[Propane et batteries].r` | fait |
| 19 | P1 | `THEORY[Circulation et piétons].r` | fait (« stationnez fourches au sol » : 17 mots, sous 20) |
| 20 | P1 | `THEORY[Quai et remorque].r` | fait (« Avant d'entrer, vérifiez… Dans la remorque, freinez en douceur. ») |
| 21 | P1 | `THEORY[Levage de personnes].r` | fait |
| 22 | P1 | `demos.js:DEMOS[renversement].summary` | fait |
| 23 | P1 | `demos.js:DEMOS[renversement].stops.6` | fait |
| 24 | P1 | `rules.js:RULES.ejected.why` | fait |
| 25 | P1 | `main.js:L1757` | fait |
| 26 | P1 | `main.js:L2033` (pupitre) | fait |
| 27 | P1 | `demos.js:DEMOS[renversement].lesson.1` et `data.js:DEMO_QUIZ.renversement.e` | fait (DEMO_QUIZ varié : « pris 2 fois plus vite… 4 fois plus forte », pour éviter le doublon avec la leçon) |
| 28 | P1 | `data.js:CHECKLIST[echappement].ok` | fait (risque déplacé dans `.bad`) |
| 29 | P1 | `data.js:THEORY[Pentes et rampes].d` | fait |
| 30 | P1 | `data.js:THEORY[Charges spéciales].d` | fait |
| 31 | P1 | `demos.js:DEMOS[charge-haute].lesson.0` | fait |
| 32 | P1 | `demos.js:DEMOS[renversement].lesson.4` | fait |
| 33 | P1 | `tour.js:kb.étape3.3` | fait |
| 34 | P1 | `exercises.js:L414` | fait |
| 35 | P1 | `main.js:L1831` | fait |
| 36 | P1 | `parts.js:PARTS[dosseret].desc` | fait |
| 37 | P1 | `data.js:THEORY[Centre de gravité].d` | fait |
| 38 | P1 | `rules.js:RULES.spread_load.why` | fait |
| 39 | P1 | `rules.js:RULES.collision_struct.why` | fait |
| 40 | P1 | `data.js:QUIZ.19.e` | fait (aussi la fiche Pentes, point d, avec la même raison) |
| 41 | P1 | `demos.js:DEMOS[surcharge].lesson.2` | fait |
| 42 | P2 | `parts.js:PARTS[gyrophare].safety` | fait |
| 43 | P2 | `parts.js:PARTS[point-bleu].safety` | fait |
| 44 | P2 | `data.js:QUIZ.22.e` | fait (et `QUIZ` Circulation : « s'ajoutent à ces gestes ») |
| 45 | P2 | `data.js:DEMO_QUIZ.remorque.e`, `QUIZ.0.e` | fait (QUIZ.0.e et DEMO_QUIZ.remorque.e variés ; la leçon garde sa phrase) |
| 46 | P2 | `parts.js:PARTS[chaines].safety` | fait |
| 47 | P2 | `data.js:THEORY[Quai et remorque].p.e` | fait, avec la raison (demande 157) : « une roue trop près du bord peut faire tomber le chariot du quai » |
| 48 | P2 | `exercises.js:EXERCISES[camion].brief` et `exercises.js:L189` | fait (brief, consigne d'étape, réponse du quiz) |
| 49 | P2 | `index.html:L510` | fait |
| 50 | P2 | `exercises.js:EXERCISES[planchers].brief` | fait |
| 51 | P2 | `exercises.js:L128` | fait |
| 52 | P2 | `course.js:STEPS.ex.lead` | fait |
| 53 | P2 | `data.js:THEORY[Propane et batteries].p.b` | fait |
| 54 | P2 | `rules.js:RULES.trailer_speed.why` | fait |
| 55 | P2 | `forklift.js:L2143` | fait |
| 56 | P2 | `forklift.js:L2194`, `L2211` | fait (« Déposez-la. » / « Descendez-la. ») |
| 57 | P2 | `main.js:L3431` | fait |
| 58 | P2 | `index.html:L420` à `L424` (notes du formateur) | fait (5 lignes à l'impératif) |
| 59 | P2 | `index.html:L511` | fait (comportement du bouton vérifié : ceinture, moteur, frein) |
| 60 | P2 | `index.html:L242` (infobulle) | fait |
| 61 | P2 | `index.html:L241` (infobulle de Stabilité) | fait (formules retirées ; le pourcentage décrit sans symbole) |
| 62 | P2 | `parts.js:L106`, `L118` (aides de pièce) | fait |
| 63 | P2 | `data.js:THEORY[Charges spéciales].p.d` | fait |
| 64 | P2 | `parts.js:PARTS[inverseur].desc` | fait |
| 65 | P2 | `data.js:QUIZ.8.a1` | fait |
| 66 | P3 | `course.js:VOICE_LINES.synthActs` | fait |
| 67 | P3 | `data.js:QUIZ.8.q` | fait (« Une nouvelle recrue » ; réponses au féminin) |
| 68 | P3 | `exercises.js:EXERCISES[rampe].brief` | fait |
| 69 | P3 | `course.js:VOICE_LINES.synthReady`, `main.js:L4337`, `index.html:L312`, `main.js:L5786` | refusé : nom de la liste « Suis-je prêt ? » choisi par le propriétaire ; question ouverte (voir Points ouverts) |
| 70 | P3 | `main.js:L4457`, `L4458` (réglages) | fait |
| 71 | P3 | `explore.js:L820` | fait |
| 72 | P3 | `data.js:QUIZ.15.a2` | fait |
| 73 | P3 | `course.js:HOME_VOICE.0` (et accueil `index.html`) | refusé : texte affiché dicté par le propriétaire (demande 142) ; proposition notée aux Points ouverts |
| 74 | P3 | `docs/qualite/suivi.md` | fait (Décisions et Points ouverts mis à jour) |

## Tour 2 — corrections (critique `docs/qualite/critiques/tour-2.md`, 85,4 / 100, refusé : 2 barrières)

**Terminé** : 33 points faits, 1 point traité par la voix seulement (T2-05, texte dicté), 0 refusé. Barrières 3 levées.
Partie A : 34,4 → **35,6** (A2 7,1 → 7,9 ; A3 5,0 → 5,1 ; A5 6,3 → 6,6). Attendre la critique du tour 3.

### Barrières (texte ≠ image)

| # | Id | Constat | Traitement |
|---|---|---|---|
| B3-5 | `data.js:THEORY[Quai et remorque].img` | « crochet rouge » ; le dessin de la retenue est jaune (`illustrations.js` l. 214) | levée : la légende suit le dessin (juste : une retenue de quai est souvent jaune) : « La retenue de remorque, numéro 1, accroche le pare-chocs de la remorque. » Captures Nuit, Classique, Claire vérifiées. |
| B3-6 | `data.js:THEORY[Levage de personnes].img` | « sangle rouge » ; la longe est un trait noir en pointillé (l. 340) | levée : « La longe, en pointillé, relie le harnais au point d'ancrage de la plateforme. » Captures des trois apparences vérifiées. |

### Points de la critique (34)

| # | Id | État |
|---|---|---|
| T2-01 | Quai et remorque, img | fait (barrière B3-5) |
| T2-02 | Levage de personnes, img | fait (barrière B3-6) |
| T2-03 | Circulation et piétons, p.e | fait : « Un bras ou une main qui dépasse peut être coincé contre une structure. » |
| T2-04 | `PARTS[positionneur].desc` | fait : « Il déplace les 2 fourches… Le troisième levier commande le positionneur. » |
| T2-05 | `HOME_VOICE.1` (texte dicté, demande 142) | voix seulement : `forVoice` ajoute une virgule après « « Je découvre » » et « « J'utilise déjà » » (pause : le nom s'entend comme un nom) ; mots et affichage inchangés. Question au propriétaire (Points ouverts). |
| T2-06 | `PARTS[plaque].desc` « 3,0 m » | fait dans `forVoice` : « 3,0 m » se dit « 3 mètres » (règle `(\d),0` devant une unité) ; affichage inchangé. |
| T2-07 | Cadre légal p.g, img « CSA B335 » | fait dans `forVoice` : « CSA bé 335 » (« la norme CSA bé trois cent trente-cinq ») ; affichage inchangé. |
| T2-08 | `DEMO_VOICE.toGood` | fait : « La scène reprend, cette fois avec le bon geste. » |
| T2-09 | `DEMOS[surcharge].lesson.1` « perd … le freinage » | fait : « Les roues arrière, qui dirigent le chariot, décollent du sol : le cariste perd la direction. » Sources : aucune ne dit que le freinage se perd (`docs/sources` : recherche « frein », « freinage », « roues arrière ») ; sur un chariot à contrepoids, les roues avant motrices (et freinées) restent au sol, les roues arrière dirigent (fiche Stabilité, d ; `PARTS[roues-ar]`). Concorde avec `stops.2` (« le volant ne dirige plus le chariot »). |
| T2-10 | `RULES.slope_empty.why` | fait : « Sans charge, le contrepoids est la partie la plus lourde du chariot. Gardez-le du côté du haut de la pente : montez en marche arrière et descendez en marche avant. » Règle : CNESST, *Pour ne rien oublier concernant la sécurité des chariots élévateurs*, p. 21, ch. 5 (`securite-des-chariots-elevateurs.txt` l. 932-935 : « le chariot qui n'est pas chargé doit être conduit avec le dispositif porte-charge dans le sens de la descente ») ; raison : même formulation que la fiche Pentes, b (« contrepoids du côté du haut »). |
| T2-11 | `RULES.collision_truck.why` | fait : « Un choc peut déplacer le camion ou faire tomber une charge du plateau. » (camion à plateau de l'exercice Camion ; même raison que le choc contre le palettier) |
| T2-12 | `RULES.inspection_false.why` | fait (+ « sans raison ») |
| T2-13 | `PROCEDURES[propane].steps.1.why` | fait : « Avant de descendre du chariot, vérifiez qu'il est immobile et sans charge levée. » |
| T2-14 | `DEMOS[recul].lesson.1` | fait : « … avertissent les piétons. Seul votre regard vous montre le piéton derrière le chariot. » |
| T2-15 | `EXERCISES[base-4].brief` | fait : « Dans le virage, l'arrière du chariot se déporte vers l'extérieur. » |
| T2-16 | 6 pièces dites, double deux-points | fait : roues-av, positionneur, marchepied, pedale-acc, gyrophare, plaque coupées en deux phrases (« Bonne pratique : » gardé, D17) |
| T2-17 | `tour.js:touch.étape4.0` | fait : « Touchez le bouton Prêt à rouler. » |
| T2-18 | Levage de personnes, d | fait : « utilisez un équipement conçu à cette fin » |
| T2-19 | `GOLDEN_LIST.8` | fait : « **Circulez seul** : aucun passager sur le chariot ni sur les fourches » |
| T2-20 | `PARTS[extincteur].desc` | fait |
| T2-21 | 4 résumés de démonstrations | fait (phrases avec verbe) |
| T2-22 | `PARTS[chaines].safety`, `PARTS[fourches].desc` | fait (raison ajoutée : rupture de chaîne et chute de la charge ; charge sur toute la longueur des fourches) |
| T2-23 | `cab-mouse.js` « au point mort » | fait : « au neutre » (terme de `CHECKLIST[hydraulique]`) |
| T2-24 | `PROCEDURES[accessoires].steps.3.t` | fait ; valeurs 150 % et 60 % gardées |
| T2-25 | `QUIZ.29.e` | fait |
| T2-26 | `PARTS[levier-incl].safety` | fait : « triangle de stabilité » |
| T2-27 | `QUIZ.7.e` | fait (LSST développée) |
| T2-28 | Propane et batteries, r | fait (« brancher ou de débrancher ») |
| T2-29 | `DEMO_QUIZ.renversement.e` | fait (« risque de renversement ») |
| T2-30 | Charges spéciales, p.a | fait (« loin des montants », mot du dessin) |
| T2-31 | `RULES.ped_speed.why` | fait (« à 4 km/h au plus » ; valeur gardée) |
| T2-32 | `RULES.tip.why` | fait (« du côté opposé à la chute », comme `PARTS[toit]`) |
| T2-33 | `pilote.js` (fin de mission) | fait : « il descend les fourches au sol, touche F, puis il les met à plat, touche G » |
| T2-34 | graphie des nombres | fait dans l'écran signalé (`pilote.js` : « les 2 lisses ») ; règle : chiffres pour une quantité technique, lettres en début de phrase (« Deux palettes vous attendent » reste). |
| — | `RULES.cone.why` (B5, sans raison) | fait : « En virage, le contrepoids se déporte vers l'extérieur et peut accrocher un obstacle. » |
| — | débuts répétés | fait : propane steps.8 (« Elle place aussi… »), `slideVoice.rules`, `main.js` (calculateur) |

### Partie A (phrases longues, symboles)

- Phrases de plus de 20 mots : 33 → 2. Coupées en deux phrases ou resserrées : note du formateur (Révision), pupitre, marchepied,
  pilote (texte8), Palettes hors standard, infobulles (Équilibre, roues arrière, aide-mémoire), Pentes d, plaque, QUIZ.28.e, QUIZ.13.e,
  DEMO_QUIZ.remorque.e, NEXT_PATH (réévaluation), Stabilité img, Levage b, mât, tableau de bord, inverseur, base-2, base-3,
  `RULES.stability`, démarrage (pupitre), calibration.
- Gardées : `THEORY[Centre de gravité].p.b` (21 mots, description citée en exemple par la critique : cause et effet ensemble) ;
  `main.js:L5786` (dialogue de confirmation, 22 mots avec le titre). Avertissement de l'outil (`index.html:L363`) coupé, article 256.3 gardé.
- Postes de la Révision : `PROCEDURES[accessoires].steps.3.t` en deux phrases (valeurs 150 % et 60 % gardées).
- Parenthèses longues retirées : infobulles et réglages (`index.html` 228, 312, 460, 485, 486, 488, 520, 672 ; `main.js` aide de la
  manette ; `cab-mouse.js` approche lente et inclinaison).
- Gardés : « km/h » (unités abrégées à l'écran, CLAUDE.md), flèches des touches (dessin de la touche), « AV, N, AR » et « MIN, MAX »
  (inscriptions visibles sur le bouton et sur la jauge), « Ctrl+Maj+R ».
- A3 (nominalisations et passifs d'état) : ce sont surtout des termes du métier (« la capacité », « la ceinture », « l'écartement »)
  et des états visibles (D15) ; gardés.

## Tour 3 — corrections (critique `docs/qualite/critiques/tour-3.md`, 89,6 / 100, refusé à 0,4 point, aucune barrière)

**Terminé** : 7 bloquants faits ; finition : 14 faits, 2 reportés (T3-19 au propriétaire, T3-22 après la fusion). Partie A : **35,6**
(35,642 → 35,611 : 4 fragments tronqués retirés de la mesure, T3-23). Aucune valeur ni référence changée sans source.
Contrôles : `npm run build`, `narration-texts` (sortie 0), balayage (22 hors extraction, les mêmes exclusions), tests interface,
narration et débordements réussis, captures Playwright des fiches Mât, Plaque, Alarme (1366 × 768, trois apparences).

### Bloquants (7)

| # | Id | État |
|---|---|---|
| T3-01 | `PARTS[plaque].desc` (dit) | fait : « Au-delà de cette hauteur, la capacité du chariot baisse à 1 200 kg. » (valeurs gardées). Affichage : « 2 000 kg » et « 1 200 kg » se coupaient en fin de ligne ; `typo.js` rend maintenant insécable l'espace des milliers devant une unité. |
| T3-02 | `QUIZ.13.e` | fait : « Pour déposer la palette sur une lisse à 3,0 m, vous devez la lever un peu plus haut. » |
| T3-03 | `PROCEDURES[propane].steps.1.why` | fait : « Vous travaillez ensuite à pied, près du chariot. Des fourches levées peuvent descendre, et un chariot sans frein peut rouler. » (une raison, plus de consigne) |
| T3-04 | `PARTS[roues-ar, protege, pedale-approche, alarme, point-bleu].safety` (dits après « Bonne pratique : ») | fait : le geste ouvre, la raison suit. « Bonne pratique : » est gardé (D17) ; il annonce maintenant un geste. Alarme et point bleu : « … avertit les piétons, mais seul votre regard vous montre où ils sont / leur position » (pas de négation ajoutée). Protège-conducteur : « Le toit vous protège seulement si vous restez dans le poste de conduite. » |
| T3-05 | `PARTS[mat].safety` (dit) | fait : « Penchez-vous légèrement pour regarder de chaque côté du mât, sans sortir la tête du poste de conduite. Le mât crée un angle mort devant vous, et une tête qui dépasse peut heurter une structure. Si la charge bloque votre vue, circulez en marche arrière pour voir le chemin. » (une seule consigne, avec sa limite et ses raisons) |
| T3-06 | `RULES.trailer_moved.why` | fait : + « Engagez la retenue de remorque avant d'entrer, et freinez en douceur dans la remorque. » |
| T3-07 | `DEMOS[remorque].summary` | fait : « Le chariot entre dans une remorque sans retenue, et le camion démarre. » (sujet visible, sans négation) |

### Finition (16)

| # | Id | État |
|---|---|---|
| T3-08 | Cadre légal p.a, `QUIZ.7.e` (LSST 186) | fait : le mot de la loi. `LSST-S-2.1.txt` l. 1222 : « Un inspecteur peut ordonner la **suspension** des travaux ». p.a : « ordonner la suspension des travaux » ; quiz : « peuvent suspendre les travaux en cas de danger ». |
| T3-09 | `RULES.slope_empty.label`, `RULES.tilt.label` | fait : « À vide : contrepoids du côté du bas » (même forme que « Charge du côté du bas » ; la règle pénalise le chariot vide dont les fourches pointent vers le haut, donc le contrepoids en bas) ; « Mât non incliné vers l'arrière » (état, comme « Ceinture non attachée », D17). |
| T3-10 | `PARTS[positionneur].safety` | fait : « Consultez alors la plaque de capacité modifiée. » (terme de Charges spéciales, c) |
| T3-11 | `PARTS[marchepied, dosseret, inverseur].safety` | fait : raison ajoutée (« Un saut peut causer une chute ou une blessure à la cheville. » ; « Sans dosseret, une charge haute peut tomber vers le poste de conduite. » ; « Un changement de sens en roulant secoue la charge et use la transmission. ») |
| T3-12 | `RULES.collision_truck.why` | fait : « Approchez-vous lentement du camion, les fourches un peu au-dessus du plateau. » (la proposition « Approchez le camion » voulait dire déplacer le camion : corrigé en « Approchez-vous … du camion ») |
| T3-13 | `PROCEDURES[levage].steps.8.why` | fait : « Une personne ne quitte jamais une plateforme en hauteur. En passant à une échelle ou à un palier, elle perd la protection du garde-corps. » |
| T3-14 | 10 cm / 10 à 15 cm | fait : « de 10 à 15 cm » ou « entre 10 et 15 cm » partout (défis base-1 et base-4, consigne `LIFT_LOW`, pilote : légende et voix ; le pilote lève à 13 cm). Aucune valeur nouvelle ; contrôles du simulateur inchangés. |
| T3-15 | `THEORY[Centre de gravité].img` | fait : « Quand la charge monte, le centre de gravité s'éloigne du sol et le chariot devient moins stable. » (dit ce que l'image montre : levée verticale, mot « moins stable ») |
| T3-16 | `cab-mouse.js:L16` | fait : « L'accélérateur garde le régime du moteur élevé. » |
| T3-17 | `QUIZ.10.e` | fait : « Restez attaché dans le poste de conduite : le toit vous protège seulement à cet endroit. » |
| T3-18 | `EXERCISES[planchers].brief` | fait : « Sur ce béton, le centre de gravité se déplace d'un côté à l'autre : surveillez le triangle de stabilité. » |
| T3-19 | `HOME_VOICE.0` (texte dicté, demande 142) | **refusé ici** : texte dicté par le propriétaire ; proposition ajoutée aux points ouverts. |
| T3-20 | `PROCEDURES[batterie].steps.1.why`, `steps.7.why` | fait : « Un chariot qui bouge pendant la recharge peut arracher le câble du chargeur. » ; « Un chargeur mal branché laisse la batterie vide, et le chariot peut s'arrêter pendant le quart. » |
| T3-21 | sources : 4 km/h, 10 à 15 cm, 3 longueurs | fait : section d) de `verifs-valeurs-2026-12-12.md`. 10 à 15 cm : principe sourcé (« le plus près du sol possible », CNESST dc600), plage chiffrée non sourcée ; 4 km/h : réglage du simulateur ; 3 longueurs : pratique courante. Valeurs gardées ; à confirmer par le formateur. |
| T3-22 | voix « CSA bé 335 » | **reporté** : l'enregistrement n'existe qu'après la fusion dans `main` (action `narration.yml`). À écouter alors ; au besoin, « cé-esse-a bé 335 » dans `forVoice`. |
| T3-23 | `extraire.mjs`, fragments tronqués | fait : un texte qui finit par une lettre seule (coupé à l'apostrophe) et qui commence un autre texte extrait est retiré (4 retirés ; 1230 → 1226 textes). |

Autres retouches de la critique (B4) : `QUIZ.26.e` « pleinement alerte » → « bien éveillé » ; réglages du pupitre « Calibration,
Calibrer » → « Étalonnage, Étalonner » (GDT : étalonnage), aussi dans `pupitre/README.md`.
Gardé : « Cette pratique est interdite » (procédures, interdiction absolue au ton de la CNESST, la raison suit) ; les cartes sans
verbe de `NEXT_PATH` et du menu du simulateur (sous-titres de carte, acceptés par la critique).

## Décisions

- **Mesure sans les libellés** : `extraire.mjs` retire par défaut les textes sans ponctuation finale de 8 mots au plus
  (titres, boutons, étiquettes) ; la grille B1 ne s'applique pas à eux et ils faisaient tomber la moyenne à 8,2 mots.
  Ils se relisent à part (`--libelles`).
- **« angle mort »** (signalé « mort ») : terme du métier (GDT), gardé.
- **Liste des thèmes de la section Sécurité** (voix) : remplacé (D17, tour 1) — trois phrases (« Chaque vignette… ouvre un thème. Les quatre premières vignettes sont… Les cinq suivantes sont… ») ; les titres affichés restent mot pour mot (demande 144) ; surbrillance vérifiée.
- **« pièces essentielles »** : remplacé (D8, tour 1) — « pièces clés » partout, filtre « ★ Pièces clés » compris.
- **Fiches dictées** : même nombre de points qu'avant (l'animation et la navigation point par point suivent l'ordre des points).
- **Plaque de capacité** (pièce) : l'aide disait « en haut à gauche de l'écran » ; la plaque est dans le panneau Stabilité, en bas à gauche (barrière 3) : corrigé.
- **MIN et MAX** (inspection, niveaux) : inscriptions de la jauge, montrées par l'image ; gardées.
- **Transitions des démonstrations** : « Observons la situation. » → « Observez la situation. » ; « Voyons ce qui a mené… » → « La scène reprend et montre ce qui a mené à cette situation. »
- **« La plaque de capacité n'est pas consultée. »** (passif signalé) : gardé, c'est l'exemple même de CLAUDE.md (pas de nominalisation, aucun reproche).
- **« collision »** retiré des questions du quiz de Prévention : « Quel geste protège les piétons ? ».
- **Quiz** : les réponses (libellés courts, de longueur semblable) ne changent pas ; seules les questions et les explications sont réécrites.
- **Consignes d'étape** (« À faire maintenant ») : les gestes d'une même étape sont liés dans une phrase (« Avancez, puis déposez… ») ; les touches restent entre parenthèses après chaque geste (lues par `guideStep`). « Posez les fourches au sol » reste mot pour mot (détecté par `main.js`).
- **Défis masqués** (Prise en main, Slalom, Manutention au sol, Palettes hors standard, Terrain d'essai) : non réécrits, sauf « uniquement ».
- **« Ne sautez pas »** (renversement) : devient « restez assis et attaché, sans sauter » (geste positif, la règle reste entière).
- **« Bravo ! »** du test de classement réussi → titre « Test réussi ».
- **Libellés des écarts** du bilan : remplacé (D17, tour 1) — ils décrivent un état, sans reproche ni « > » (« Ceinture non attachée », « Vitesse au-dessus de 8 km/h »…).
- **Extraction** : `floors.js`, `forklift.js`, `world.js`, `physics.js` ajoutés (conseils d'approche de la palette, notes des sols).
- **Visite** : « Et c'est parti » → « Appuyez enfin sur l'accélérateur pour avancer. » ; « Voici les panneaux… » → « Ces panneaux vous accompagnent pendant la conduite. ». Un segment par élément mis en évidence, comme avant.
- **Pilote** : les légendes à l'écran deviennent de courtes phrases au présent, sujet « il » (le cariste) ; « Voilà une conduite… » → « Cette conduite respecte les règles. » ; « Regardez le cariste. » retiré (la scène le montre).
- **Présentation d'une section au futur** (gabarit de la grille) : « Vous y appliquerez… », « vous appliquerez ces notions ».
- **Aide-mémoire et légendes** (lot 10) : « = » remplacé par « : » ou par une phrase ; les introductions statiques des pages
  (`index.html`) reprennent le texte de `STEPS.lead`, qui les remplace à l'affichage.
- **Phrases longues coupées** (lot 10) : plaque de capacité, levier d'inclinaison, activités de la révision, consignes des défis Camion et Base 1.
- **Encadré du bas des 9 fiches** (tour 1, arbitrage critique / demande 125) : une phrase de geste à l'impératif, sans
  « Vous savez maintenant… » ni slogan.
- **Demande 157** (ton des guides de la CNESST) : chaque consigne importante des fiches a sa raison technique (centre de
  gravité, circulation, levage de personnes, propane, pentes, quai) ; « Ne… jamais » gardé pour une interdiction absolue.
- **Image Centre de gravité** (tour 1, barrière 3) : la levée était dessinée en diagonale (« monte et s'avance »), ce que la
  source ne dit pas (« Lors du soulèvement d'une charge, le centre de gravité se déplace vers le haut », `dc600_202_144web.txt`) ;
  levée dessinée verticale, mot « moins stable ». L'animation du mât incliné attend la demande 150.
- **Articles de loi vérifiés** (tour 1) dans `docs/sources` : RSST 256.1 (dispositif de retenue, « tels une ceinture… »),
  256.2 (16 ans, sans condition), 256.3 ; CSTC 2.15.10 (18 ans, appareil de levage motorisé ; le chariot élévateur à fourche
  est un « appareil de levage de matériaux », CSTC art. 1) ; LSST 49 (2° et 3° : protéger sa sécurité et celle des autres) et 51.
- **Balayage** (`tools/qualite/balayage.py`, tour 1) : `extraire.mjs` couvre maintenant `procedures.js` (postes de la
  Révision), les noms des pièces, les infobulles (`title`, `alt`), les réglages de la manette, du pupitre, de la télécommande
  et de la souris en cabine, et les textes de gabarits imbriqués. Compte : 599 → 22 (extraction par défaut → `--tout`).
  Exclusions justifiées des 22 : champ `sim` des pièces (11, jamais affiché : `padText` n'est appelé nulle part) ; formules
  du « Détail du calcul (pour le formateur) » (2) ; morceaux de code que le balayage prend pour du texte (`main.js` 1641, 3913,
  4256, 6592, 6602, 6605 ; `voice-text.js` 20, 27 ; `pupitre-ui.js` 29 ; leur texte est extrait en entier ailleurs).
- **Étapes des postes de la Révision** (`procedures.js`, cartes à remettre en ordre) : gardées à l'infinitif (libellés de
  cartes mélangées, même forme que les pièges) ; leurs explications sont à l'impératif. « décès » retiré (pièges du levage),
  majuscules d'emphase retirées (LENTEMENT, ARRÊTER, AVEC).
- **Infobulles et réglages** : « = » remplacé par une phrase (souris en cabine, manette, pupitre, calculateur) ; « Cliquer… »,
  « Glisser… » → impératif ; bouton du pupitre « Arrière » → « Derrière » (même nom que la commande).
- Les fiches dictées par le formateur (demandes 147 à 151) gardent toutes leurs idées : seules la langue, la
  construction et les liens changent.

## Points ouverts pour le propriétaire

- « Suis-je prêt ? » (nom de la liste d'auto-évaluation, critique tour 1, point 69) : forme épicène à choisir
  (« Prêt ou prête à conduire ? », « Mon bilan avant la conduite ») ; gardé en attendant.
- Ouverture de l'accueil (critique tour 1, point 73 ; texte dicté, demande 142) : proposition « Le chariot élévateur se conduit
  avec attention et selon des règles de stabilité. » ; gardé en attendant.
- Image Centre de gravité : levée redessinée à la verticale selon la source (voir Décisions) ; l'animation de chaque point
  (mât incliné vers l'avant, vitesse) attend la demande 150.
- « Bonne pratique : » reste dit dans la voix des pièces (même titre que l'encadré affiché, D17) ; depuis le tour 3, chaque encadré ouvre sur le geste (T3-04). Garder ?
- Inscriptions MIN / MAX de la jauge : gardées comme étiquettes ; à confirmer.
- Défis masqués (Prise en main, Slalom, Manutention au sol, Palettes hors standard, Terrain d'essai) : non réécrits (D17).
- Étapes des postes de la Révision à l'infinitif (cartes) : à confirmer (D2 vise les consignes).
- Accueil, deuxième phrase (texte dicté, demande 142 ; critique tour 2, T2-05) : à l'oreille, « « Je découvre » présente… » s'entend
  « Je découvre présente… ». Une pause est ajoutée par la voix seulement (`forVoice`). Proposition pour le texte affiché et dit :
  « Le parcours « Je découvre » présente toute la formation… Le parcours « J'utilise déjà » commence par un test… ». Garder la pause seule ?
- Note jury B : la critique du tour 3 doit donner la note sur 100 (cible 90, aucun critère sous 8).
- Accueil, première phrase (texte dicté, demande 142 ; critique tour 3, T3-19) : « des mises en situation : des situations à risque » fait écho. Proposition : « Elle propose ensuite des situations à risque et les bonnes pratiques à adopter. »
- Valeurs à confirmer par le formateur (T3-21) : charge entre 10 et 15 cm du sol, 4 km/h près d'un piéton (réglage du simulateur), 3 longueurs de chariot derrière un autre chariot.
