# Critique indépendante — tour 2 (chariot élévateur)

Date : 12 décembre 2026. Branche `claude/festive-tesla-cv6iaq`, commit `f473147`. Critique : jury indépendant (n'a rien écrit).
Angle du tour : **l'oreille**. Chaque phrase est jugée comme si elle était entendue une seule fois, par un travailleur
adulte qui lit parfois difficilement. Toute la grille est notée.

Méthode : extraction `npm run -s qualite:textes` (1229 textes, 1965 phrases ; `node tools/qualite/extraire.mjs` direct échoue
sur les `.webp`, le script s'exécute compilé, comme le dit `suivi.md`), mesure `tools/qualite/analyse.py --details`, balayage
`tools/qualite/balayage.py`, lecture intégrale des 1229 textes, lecture de **ce qui est réellement dit** : `tools/narration-texts.mjs`
(307 phrases, passées par `forVoice`), `slideVoiceParts`, `partVoice`, `demoOpenVoice`, `lessonVoice`. Comparaison des valeurs et
des articles avec l'état noté au tour 1 (`8e7a070`, extraction `--tout` dans un arbre de travail temporaire). Lecture du code des
illustrations (`src/illustrations.js`) pour la barrière 3. Sources : `docs/sources/` (RSST, LSST, CSTC, guides de la CNESST).

Ce qui est dit et ce qui est seulement lu : la voix lit les fiches de Sécurité (titre, introduction, points, encadré du bas), les
pièces (« Nom. Description. Bonne pratique : … »), les démonstrations (légendes, arrêts sur image, « À retenir »), la visite, le
pilote, l'accueil et les présentations de section. Le quiz, les postes de la Révision, les consignes des défis et les bilans sont
**lus à l'écran**, pas dits. Les défauts d'oreille ci-dessous visent donc d'abord les textes dits.

## 1. Notes

| Critère | Note | |
|---|---|---|
| A1 Longueur moyenne (10,0 mots) | 8,0 / 8 | |
| A2 Phrases longues (2 % au-dessus de 20 mots) | 7,1 / 8 | |
| A3 Tournures (178 passifs probables, 403 nominalisations probables) | 5,0 / 8 | |
| A4 Ton | 8,0 / 8 | |
| A5 Forme (71 négations, 40 symboles, 5 abréviations) | 6,3 / 8 | |
| **A** | **34,4 / 40** | |
| B1 Phrase complète | 9 / 10 | |
| B2 Cohésion et fluidité | 9 / 10 | |
| B3 Ton de manuel | 9 / 10 | |
| B4 Langue et norme | 8 / 10 | |
| B5 Pédagogie de sécurité | 8 / 10 | |
| B6 Écoute et lecture difficile | 8 / 10 | |
| **B** | **51 / 60** | |
| **Total** | **85,4 / 100** | cible 90 non atteinte ; aucun critère B sous 8 ; **2 barrières ouvertes** (image) |

Progrès net depuis le tour 1 (79,5) : B3 et B5 remontent à 9 et 8, les 10 barrières du tour 1 sont levées, le ton de la CNESST
(consigne puis raison) est appliqué dans les fiches. La partie A plafonne à 34,4 : A3 (passifs d'état, nominalisations du métier)
retient 3 points. **Pour atteindre 90 avec A = 34,4, il faut B ≥ 55,6**, donc presque tous les critères B à 9 ou 10.
Les gains possibles sont surtout en B4, B5, B6 (points ci-dessous) et un peu en A2 et A5.

Balayage : extraction par défaut → 149 textes « hors extraction », tous des libellés courts que l'extracteur retire par choix
(réponses du quiz, consignes d'étape, titres) ; extraction `--tout` → **22**, les mêmes 22 exclusions justifiées au suivi
(11 champs `sim` des pièces, jamais affichés : `padText` n'est appelé nulle part, vérifié ; 2 formules du formateur ; 9 morceaux
de code). **Aucun texte réel vu par le participant ne manque à l'extraction.**

### B1 Phrase complète — 9 / 10

Bien : les fiches, les pièces, la visite et le pilote ont sujet et verbe partout ; les bilans et messages de conduite sont des phrases.
- `pilote.js:texte22` « Avant le virage, il ralentit. Il regarde à gauche, là où il va tourner. »
- `tour.js:touch.étape4.1` « Ce bouton attache la ceinture, démarre le moteur et desserre le frein de stationnement. »

Reste :
- `course.js:DEMO_VOICE.toGood` (dit) « La même scène, avec le bon geste. » — seule transition dite sans verbe.
- Les résumés des cartes de démonstration sont nominaux (affichés) : `demos.js:DEMOS[pieton].summary` « Une sortie d'allée, un piéton
  caché derrière le palettier. » ; `DEMOS[charge-haute].summary` « Déplacement avec une charge levée … suivi d'un freinage brusque. » ;
  `DEMOS[surcharge].summary` « Levage d'une charge qui dépasse la capacité nominale. » ; `DEMOS[recul].summary` « Un recul pendant qu'un piéton passe… ».

### B2 Cohésion et fluidité — 9 / 10

Bien : liens vrais et naturels à l'oreille.
- `data.js:THEORY[Stabilité].p.a` « L'essieu arrière porte 2 roues, mais il pivote en son centre. En virage, le chariot réagit donc comme s'il avait une seule roue arrière, au centre. »
- `data.js:THEORY[Propane et batteries].p.e` « Une étincelle peut enflammer l'hydrogène. Coupez toujours le chargeur avant de brancher ou de débrancher la batterie. »

Reste :
- `demos.js:DEMOS[recul].lesson.1` « … mais ils complètent votre vigilance sans la remplacer. » (formule signalée au tour 1, toujours là, dite) ; même idée dans `DEMO_QUIZ.recul.e`.
- `exercises.js:EXERCISES[base-4].brief` « Avant chaque virage, ralentissez et regardez dans le sens du virage. L'arrière du chariot se déporte **alors** vers l'extérieur. » — « alors » fait croire que le déport vient du regard.
- `procedures.js:PROCEDURES[propane].steps.8.why` « La goupille place… La goupille place aussi… » (début répété).

### B3 Ton de manuel — 9 / 10

Bien : vouvoiement, impératif, risque nommé par son mot exact, sans drame ; aucune occurrence de « quand même », « encore »,
« pourtant », « décès », « mort » (hors « angle mort », D9), « uniquement », « assurez-vous », « voici », « bravo ».
- `data.js:THEORY[Propane et batteries].p.a` « … avec des gants et des lunettes de sécurité. Le propane liquide est très froid et gèle la peau. » (consigne + raison, demande 157)
- `demos.js:DEMOS[renversement].stops.6` « La ceinture n'est pas attachée : le cariste sort de la zone protégée par le toit. » (constat, sans reproche, D20)

Reste (mineur) :
- `procedures.js` : « Cette pratique est interdite » revient 4 fois dans les pièges ; acceptable (interdiction absolue), mais la raison technique suffit souvent.
- « Suis-je prêt ? » (épicène, point 69 du tour 1, en attente du propriétaire).

### B4 Langue et norme (OQLF) — 8 / 10

Bien : guillemets français, espaces, touches en français, « kilomètres à l'heure », « superviseur », « pellicule étirable », « entre 10 et 15 cm ».

Reste :
- **Deux deux-points dans la même phrase dite** : `partVoice` ajoute « Bonne pratique : » devant une consigne qui a déjà son deux-points
  (6 pièces dites : `PARTS[plaque]`, `[roues-av]`, `[positionneur]`, `[marchepied]`, `[pedale-acc]`, `[gyrophare]`), p. ex. « Bonne pratique : consultez toujours la plaque de capacité : plus la charge monte… ».
- `cab-mouse.js:L34` à `L36` « Levier de levée **au point mort** » : un levier hydraulique revient « au neutre » (terme de `CHECKLIST[hydraulique].ok`, « Les leviers reviennent seuls au neutre »).
- `data.js:THEORY[Levage de personnes].d` « **équipez** le chariot d'un **équipement** conçu à cette fin » (répétition entendue).
- Graphie des nombres non harmonisée dans un même écran : « Les 2 fourches » / « les deux lisses » (`pilote.js:texte31`), « Deux palettes » / « 2 palettes » (`exercises.js:L317`).
- `rules.js:RULES.ped_speed.why` « à **environ** 4 km/h **au plus** » (approximation et maximum dans le même groupe).

### B5 Pédagogie de sécurité — 8 / 10

Bien : structure geste – raison dans les fiches ; titres = le bon geste ; le chiffre reste attaché à sa grandeur.
- `data.js:THEORY[Centre de gravité].p.b` « Dans un virage pris **2 fois plus vite**, la force qui pousse le chariot vers l'extérieur est **4 fois plus grande**. **Ralentissez avant chaque virage**. »
- `data.js:THEORY[Quai et remorque].p.e` « … **restez loin du bord**. Une roue trop près du bord peut faire tomber le chariot du quai. »

Reste :
- **Deux légendes d'image disent autre chose que l'image** (barrière 3, voir section 3) : Quai et remorque, Levage de personnes.
- Consignes sans raison dans les bilans (lus) : `rules.js:RULES.slope_empty.why`, `RULES.collision_truck.why`, `RULES.inspection_false.why`, `RULES.cone.why`.
- Consignes sans raison dans des pièces dites : `parts.js:PARTS[chaines].safety` (3 points à vérifier, sans dire pourquoi), `PARTS[fourches].desc` (« Engagez-les à fond, à plat et bien centrées. »).
- `demos.js:DEMOS[surcharge].lesson.1` « le cariste perd alors la direction **et le freinage** » : fait non vérifié dans `docs/sources` ; sur un chariot à contrepoids, le frein agit sur les roues avant, qui restent au sol. L'arrêt sur image `stops.2` dit seulement « le volant ne dirige plus le chariot ». (Préexistant, pas changé par la révision.)

### B6 Écoute et lecture difficile — 8 / 10

Bien : aucun article de loi dit (`forVoice` retire les parenthèses RSST, LSST, CSTC, CSA), « CNESST » épelé, touches dites « touche bé »,
unités dites en toutes lettres, km/h dit « kilomètres à l'heure ».
- `pilote.js:texte2` « Le cariste attache sa ceinture, touche B. Il démarre le moteur, touche M, et desserre le frein, touche P. »
- `tour.js:kb.étape3.3` « Le point montre le centre de gravité. Il bouge dans un virage ou quand la charge monte. »

Reste (phrases qu'il faut entendre deux fois) :
- `course.js:HOME_VOICE.1` (dit, accueil) « « Je découvre » présente toute la formation… « J'utilise déjà » commence par un test… » — à l'oreille, les guillemets disparaissent : on entend « Je découvre présente… », « J'utilise déjà commence… ».
- `data.js:THEORY[Circulation et piétons].p.e` (dit) « **Dehors**, **ils** risquent un coincement contre une structure. » — « dehors » s'entend « à l'extérieur du bâtiment » ; « ils » renvoie à trois noms d'une phrase précédente. (Introduit au tour 1.)
- `parts.js:PARTS[positionneur].desc` (dit) « Le troisième levier le commande : **il** déplace les 2 fourches… » — « il » s'entend « le levier ».
- `parts.js:PARTS[plaque].desc` (dit) « jusqu'à 3,0 m » devient « jusqu'à **trois virgule zéro mètres** ».
- `data.js:THEORY[Cadre légal (Québec)].p.g` (dit) « La norme **CSA B335** prévoit… » : seul sigle et seul code dits dans toute la narration (hors parenthèses).
- `tour.js:touch.étape4.0` (dit) « Touchez Prêt à rouler. » — le nom du bouton ne s'entend pas comme un nom.
- `course.js:GOLDEN_LIST.8` (dit) « Circulez seul : sans passager, ni sur le chariot, ni sur les fourches » — on peut entendre « ne circulez pas sur le chariot ».
- `parts.js:PARTS[extincteur].desc` (dit) « un début de feu, de propane ou d'origine électrique » — énumération boiteuse à l'oreille.
- `procedures.js:PROCEDURES[propane].steps.1.why` (lu) « Avant **votre descente**, le chariot… » — descente du chariot ou de la personne ?

## 2. Vérification du tour 1 (74 points, 10 barrières)

Vérifié texte par texte dans l'extraction du jour (et dans le code pour les barrières) : **72 points faits, 2 refusés**.

| # | Id | Vérification |
|---|---|---|
| 1–4 | « pièces clés » (`STEPS.discover`, `READY.1`, `explore.js`) | fait ; aucun « essentiel » affiché (seul un commentaire de code) |
| 5 | `STEPS.theory.voice` | fait : 3 phrases (13 et 18 mots) ; mots repères de `cards` présents |
| 6 | libellés `rules.js` | fait : « Ceinture non attachée », « Vitesse au-dessus de 8 km/h », « Point conforme déclaré défectueux »… |
| 7 | Cadre légal p.c (16 ans) | fait, conforme à RSST 256.2 (l. 1497) |
| 8 | CSTC 2.15.10 | fait, conforme (CSTC l. 687 : « moins de 18 ans ») |
| 9 | `PARTS[ceinture].desc` | fait (« le dispositif de retenue de ce chariot ») ; Cadre légal p.d « comme une ceinture » conforme à 256.1 |
| 10 | Charges spéciales img | fait (« ses deux bouts frappent les montants ») |
| 11 | Centre de gravité img | fait (« monte quand les fourches lèvent la charge »), conforme au dessin et à `dc600` |
| 12 | Cadre légal img | fait (« La ceinture est bouclée. ») |
| 13 | `index.html:L509` | fait (« bouton Derrière (œil) ») |
| 14–21 | encadrés du bas des 9 fiches | fait : une phrase de geste, sans « Vous savez maintenant… » |
| 22–24 | renversement summary, stops.6, `RULES.ejected.why` | fait, sans reproche |
| 25 | `main.js:L1757` | fait (« Ce chariot doit être retiré du service. ») |
| 26 | `main.js:L2033` | fait (impératif, sans flèches) |
| 27 | renversement lesson.1, `DEMO_QUIZ.renversement.e` | fait, varié |
| 28 | `CHECKLIST[echappement]` | fait (risque passé dans `.bad`) |
| 29–30 | Pentes d, Charges spéciales d | fait |
| 31–32 | charge-haute lesson.0, renversement lesson.4 | fait |
| 33 | `tour.js:kb.étape3.3` | fait |
| 34–35 | `exercises.js:L414`, `main.js:L1831` | fait |
| 36–41 | dosseret, CdG d, spread_load, collision_struct, QUIZ.19.e, surcharge lesson.2 | fait |
| 42–44 | gyrophare, point bleu, QUIZ.22.e | fait ; **reste** `DEMOS[recul].lesson.1` (même formule, non listée au tour 1) |
| 45 | QUIZ.0.e varié | fait |
| 46–49 | chaînes, bord du quai, « entre 10 et 15 cm », « Tiré vers vous » | fait |
| 50–57 | planchers, L128, ex.lead, Propane p.b, trailer_speed, L2143, L2194/L2211, L3431 | fait |
| 58–61 | notes du formateur, L511, L242, L241 | fait (L423 garde 26 mots, note du formateur, lue) |
| 62–68 | aides de pièce, « souvent », inverseur, QUIZ.8, synthActs, « recrue », « préparez-vous » | fait |
| 70–72 | réglages, « La pièce était », « regarder dessous » | fait |

**Les 10 barrières du tour 1 sont levées** (B4-1 à B4-3, B1-1 à B1-3, B3-1 à B3-4), vérifiées dans le texte, dans les sources et dans
le code des illustrations.

**Refus et arbitrages** :
- Point 69 (« Suis-je prêt ? ») : refus **acceptable**, à condition que la question au propriétaire reste ouverte (nom choisi par lui).
- Point 73 (ouverture de l'accueil) : refus **acceptable** (texte dicté, demande 142 : la voix = le texte affiché).
- Arbitrage des 9 encadrés du bas (demande 125) : **acceptable et réussi**. Chaque encadré est une phrase de geste concrète, sans
  formule creuse ; certains reprennent de près un point de la fiche (Circulation, Levage), ce qui sert de rappel à l'oreille.
- Arbitrage « Bonne pratique : » gardé dans la voix des pièces (D17) : acceptable ; il crée seulement le double deux-points (T2-16).

## 3. Barrières

| Barrière | Constat | État |
|---|---|---|
| 1 Valeurs et lois | Aucune valeur numérique ni aucun article de loi changé depuis le tour 1 (comparaison `8e7a070` → `f473147`) ; les seuls chiffres « nouveaux » viennent des postes de la Révision, nouvellement extraits, inchangés dans `procedures.js`. 16 ans (256.2), 18 ans (CSTC 2.15.10), 256.1, 256.3, LSST 49, 51, 186 conformes aux sources. | **aucune** ; un fait à vérifier : `DEMOS[surcharge].lesson.1` « perd … le freinage » (préexistant, T2-09) |
| 2 Termes du métier | mât, tablier, dosseret, contrepoids, vérin, niveleur, retenue de remorque, positionneur, longeron, lisse : gardés. | aucune |
| 3 Texte ≠ image | **B3-5** `data.js:THEORY[Quai et remorque].img` « Le **crochet rouge** de la retenue de remorque tient la remorque » : le dessin de la retenue est **jaune** (`illustrations.js` l. 214, `fill="${YEL}"`), comme la cale. **B3-6** `THEORY[Levage de personnes].img` « La **sangle rouge** relie le harnais au point d'ancrage » : la longe est un trait **noir en pointillé** (l. 340, `stroke="${INK}"`) ; seul le libellé « Harnais à l'ancrage » est rouge. (Les deux sont préexistants et ont échappé au tour 1.) | **2 ouvertes** |
| 4 Clés de narration | `npm run --silent narration-texts > /dev/null` : sortie 0, 307 phrases. D14 respecté. | aucune |
| 4 Consignes du propriétaire (CLAUDE.md) | Titres = bon geste ; aucun mot alarmiste ni de reproche ; loi 101 ; vouvoiement et impératif ; touches nommées (D19). | aucune |

## 4. Problèmes restants

### Bloquants (barrière ou défaut d'oreille dans un texte dit)

| Id | Où | Texte actuel | Problème (règle) | Réécriture proposée |
|---|---|---|---|---|
| T2-01 | `data.js:THEORY[Quai et remorque].img` | Le crochet rouge de la retenue de remorque tient la remorque. | Barrière 3 : le crochet est jaune sur le dessin. | La retenue de remorque, numéro 1, accroche le pare-chocs de la remorque. (ou dessiner le crochet en rouge, `RED`, et garder le texte) |
| T2-02 | `data.js:THEORY[Levage de personnes].img` | La sangle rouge relie le harnais au point d'ancrage. | Barrière 3 : la longe est noire, en pointillé. | La longe, en pointillé, relie le harnais au point d'ancrage. (ou dessiner la longe en rouge) |
| T2-03 | `data.js:THEORY[Circulation et piétons].p.e` (dit) | Dehors, ils risquent un coincement contre une structure. | B6 : « dehors » ambigu, pronom « ils » loin de ses noms ; nominalisation « un coincement ». | Un bras ou une main qui dépasse peut être coincé contre une structure. |
| T2-04 | `parts.js:PARTS[positionneur].desc` (dit) | Le troisième levier le commande : il déplace les 2 fourches en même temps pour les placer devant les ouvertures de la palette. | B6 : « il » s'entend « le levier ». | Le positionneur de fourches est un vérin hydraulique monté sur le tablier. Il déplace les 2 fourches en même temps, pour les placer devant les ouvertures de la palette. Le troisième levier commande le positionneur. |
| T2-05 | `course.js:HOME_VOICE.1` et accueil `index.html` (dit) | « Je découvre » présente toute la formation, une section à la fois. « J'utilise déjà » commence par un test de classement… | B6 : à l'oreille, « Je découvre présente… ». Texte d'accueil (demande 142) : à soumettre au propriétaire, voix et affichage ensemble. | Le parcours « Je découvre » présente toute la formation, une section à la fois. Le parcours « J'utilise déjà » commence par un test de classement : 26 questions, puis les 16 pièces du chariot. |
| T2-06 | `parts.js:PARTS[plaque].desc` (dit) | … la capacité est de 2 000 kg jusqu'à 3,0 m. | B6 : la voix dit « trois virgule zéro mètres ». | Garder l'affichage (valeur de la plaque) ; dans `forVoice`, dire « 3 mètres » pour « 3,0 m » (ex. `.replace(/(\d),0 (?=m\b)/g, '$1 ')` avant la règle des unités). La clé change : nouvel enregistrement automatique. |
| T2-07 | `data.js:THEORY[Cadre légal (Québec)].p.g` (dit) | La norme CSA B335 prévoit une réévaluation des caristes au moins tous les 3 ans, et aussi après un incident. | B6 : sigle et code dits. | La norme canadienne sur les chariots élévateurs (CSA B335) prévoit une **réévaluation** des caristes au moins **tous les 3 ans**, et aussi après un incident. (la parenthèse n'est pas dite) |
| T2-08 | `course.js:DEMO_VOICE.toGood` (dit) | La même scène, avec le bon geste. | B1 : transition sans verbe. | La scène reprend, cette fois avec le bon geste. |
| T2-09 | `demos.js:DEMOS[surcharge].lesson.1` (lu) | Les roues arrière décollent : le cariste perd alors la direction et le freinage. | B5, barrière 1 à surveiller : « perd le freinage » non sourcé ; diffère de `stops.2`. | Les roues arrière décollent : le volant ne dirige plus le chariot. (ou citer la source qui dit le contraire) |
| T2-10 | `rules.js:RULES.slope_empty.why` | Sans charge, gardez les fourches du côté du bas de la pente. Montez en marche arrière et descendez en marche avant. | B5 : consigne sans raison (demande 157). | Sans charge, le contrepoids est la partie la plus lourde du chariot. Gardez-le du côté du haut : montez en marche arrière et descendez en marche avant. |
| T2-11 | `rules.js:RULES.collision_truck.why` | Approchez le camion lentement, avec les fourches à la bonne hauteur. | B5 : consigne sans raison. | Un choc peut déplacer le camion ou faire tomber une charge du plateau. Approchez le camion lentement, fourches à la bonne hauteur. |

### Finition (B2, B4, B5, B6, A)

| Id | Où | Texte actuel | Problème (règle) | Réécriture proposée |
|---|---|---|---|---|
| T2-12 | `rules.js:RULES.inspection_false.why` | Examinez bien chaque point avant de le déclarer non conforme. | B5 : sans raison. | Un point déclaré défectueux à tort retire un chariot du service. Examinez bien chaque point avant de le déclarer non conforme. |
| T2-13 | `procedures.js:PROCEDURES[propane].steps.1.why` | Avant votre descente, le chariot doit être immobile et sans charge levée. | B6 : « votre descente » ambigu. | Avant de descendre du chariot, vérifiez qu'il est immobile et sans charge levée. |
| T2-14 | `demos.js:DEMOS[recul].lesson.1` (dit) | L'alarme de recul et le point bleu avertissent les piétons, mais ils complètent votre vigilance sans la remplacer. | B2 : formule en boucle (tour 1) ; phrase abstraite. | L'alarme de recul et le point bleu avertissent les piétons. Seul votre regard vous montre le piéton derrière le chariot. |
| T2-15 | `exercises.js:EXERCISES[base-4].brief` | … regardez dans le sens du virage. L'arrière du chariot se déporte alors vers l'extérieur. | B2 : « alors » dit un faux lien. | … regardez dans le sens du virage. Dans le virage, l'arrière du chariot se déporte vers l'extérieur. |
| T2-16 | `parts.js:PARTS[plaque\|roues-av\|positionneur\|marchepied\|pedale-acc\|gyrophare].safety` (dits) | Consultez toujours la plaque de capacité : plus la charge monte, plus la capacité permise diminue. | B4 : deux deux-points dans la phrase dite (« Bonne pratique : … : … »). | Consultez toujours la plaque de capacité. Plus la charge monte, plus la capacité permise diminue. (même coupe pour les 5 autres) |
| T2-17 | `tour.js:touch.étape4.0` (dit) | Touchez Prêt à rouler. | B6 : le nom du bouton ne s'entend pas. | Touchez le bouton Prêt à rouler. |
| T2-18 | `data.js:THEORY[Levage de personnes].d` (dit) | Pour lever une personne, équipez le chariot d'un équipement conçu à cette fin. | B4 : répétition entendue. | Pour lever une personne, utilisez un équipement conçu à cette fin. |
| T2-19 | `course.js:GOLDEN_LIST.8` (dit) | **Circulez seul** : sans passager, ni sur le chariot, ni sur les fourches | B6 : se comprend mal à l'oreille. | **Circulez seul** : aucun passager sur le chariot ni sur les fourches |
| T2-20 | `parts.js:PARTS[extincteur].desc` (dit) | Il sert à maîtriser un début de feu, de propane ou d'origine électrique. | B6 : énumération boiteuse. | Il sert à maîtriser un début de feu, par exemple un feu de propane ou un feu d'origine électrique. |
| T2-21 | `demos.js:DEMOS[pieton\|charge-haute\|surcharge\|recul].summary` | Une sortie d'allée, un piéton caché derrière le palettier. (etc.) | B1 : résumés nominaux. | Le chariot sort d'une allée, et un piéton est caché derrière le palettier. / Le chariot roule avec la charge levée et le mât vers l'avant, puis freine brusquement. / Le cariste lève une charge qui dépasse la capacité nominale. / Le chariot recule pendant qu'un piéton passe derrière lui. |
| T2-22 | `parts.js:PARTS[chaines].safety`, `PARTS[fourches].desc` (dits) | … Les chaînes sont lubrifiées. / Engagez-les à fond, à plat et bien centrées. | B5 : consignes sans raison. | … Une chaîne lâche ou abîmée peut casser et laisser tomber la charge. / Engagez-les à fond, à plat et bien centrées : la charge repose alors sur toute la longueur des fourches. |
| T2-23 | `cab-mouse.js:L34` à `L36` | Levier de levée au point mort : … | B4 : terme ; un levier revient « au neutre ». | Levier de levée au neutre : glissez vers vous pour lever, vers l'avant pour descendre |
| T2-24 | `procedures.js:PROCEDURES[accessoires].steps.3.t` | Vérifier les dimensions : rallonges d'au plus 150 % de la longueur des fourches, dont au moins 60 % appuyés sur la fourche | B6 : « 60 % » de quoi ? (valeurs gardées) | Vérifier les dimensions : chaque rallonge mesure au plus 150 % de la longueur de la fourche, et au moins 60 % de la rallonge repose sur la fourche |
| T2-25 | `data.js:QUIZ.29.e` | Le mât et la charge passent ainsi sans accrocher. | B2 : faux lien (vérifier ne fait pas passer). | Vous évitez ainsi que le mât ou la charge accroche. |
| T2-26 | `parts.js:PARTS[levier-incl].safety` (dit) | Le centre de gravité reste ainsi dans la zone stable. | B6 : nouveau terme pour une notion déjà nommée. | Le centre de gravité reste ainsi dans le triangle de stabilité. |
| T2-27 | `data.js:QUIZ.7.e` (lu) | La CNESST veille à l'application de la LSST et de ses règlements (RSST, CSTC). | B6 : sigle non développé hors parenthèse. | La CNESST veille à l'application de la Loi sur la santé et la sécurité du travail (LSST) et de ses règlements (RSST, CSTC). |
| T2-28 | `data.js:THEORY[Propane et batteries].r` (dit) | … et arrêtez le chargeur avant de brancher. | B5 : moins que le point e (brancher **ou débrancher**). | Travaillez dans l'aire prévue, gardez une bonne ventilation et arrêtez le chargeur avant de brancher ou de débrancher. |
| T2-29 | `data.js:DEMO_QUIZ.renversement.e` (lu) | … augmente le risque. | B5 : risque non nommé. | … augmente le risque de renversement. |
| T2-30 | `data.js:THEORY[Charges spéciales].p.a` (dit) | **Passez au centre** des portes et des allées, entre les cadres. | B6 : « entre les cadres » flou à l'oreille. | **Passez au centre** des portes et des allées, loin des montants. |
| T2-31 | `rules.js:RULES.ped_speed.why` | … roulez au pas, à environ 4 km/h au plus. | B4 : « environ » et « au plus » ensemble (valeur gardée). | … roulez au pas, à 4 km/h au plus. |
| T2-32 | `rules.js:RULES.tip.why` | Tenez le volant et penchez-vous du côté opposé. | B6 : « opposé » à quoi ? (ailleurs : « à la chute »). | Tenez fermement le volant et penchez-vous du côté opposé à la chute. |
| T2-33 | `pilote.js:texte16`, `texte42` (dits) | Pour finir, il pose les fourches au sol, touche F, à plat, touche G. | B6 : « à plat, touche G » se suit mal à l'oreille. | Pour finir, il descend les fourches au sol, touche F, puis il les met à plat, touche G. |
| T2-34 | graphie des nombres | « Les 2 fourches » / « les deux lisses » ; « Deux palettes » / « 2 palettes » | B4 : graphie non harmonisée dans un même écran. | Une règle unique (chiffres pour une quantité technique, lettres en début de phrase), appliquée par écran. |

## 5. Bilan

- **A 34,4 / 40 ; B 51 / 60 (B1 9, B2 9, B3 9, B4 8, B5 8, B6 8) ; total 85,4 / 100.**
- **Cible non atteinte** : total sous 90 et **2 barrières ouvertes** (texte ≠ image : T2-01, T2-02). Aucun critère B sous 8.
- Bloquants : **11** (T2-01 à T2-11). Finition : **23** (T2-12 à T2-34).
- Gain attendu : barrières levées ; B6 à 9 (T2-03 à T2-07, T2-17, T2-19, T2-20) ; B5 à 9 (T2-09 à T2-12, T2-22, T2-28) ;
  B4 à 9 (T2-16, T2-18, T2-23, T2-31, T2-34) ; B1 et B2 à 9–10. B ≈ 55–56 ; avec A ≈ 34,5, total ≈ 89,5–90,5. La cible est à portée,
  mais serrée : la partie A (A3) ne bouge presque plus sans toucher aux passifs d'état et aux termes du métier, qui sont justifiés.
- Points pour le propriétaire : T2-05 (texte d'accueil dicté, demande 142) ; « Suis-je prêt ? » (point 69 du tour 1, toujours ouvert).
