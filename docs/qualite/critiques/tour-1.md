# Critique indépendante — tour 1 (chariot élévateur)

Date : 12 décembre 2026. Branche `claude/festive-tesla-cv6iaq`, commit `8e7a070`. Critique : jury indépendant (n'a rien écrit).
Angle du tour : **phrase et norme** (construction, cohésion, OQLF). Toute la grille est notée.
Méthode : extraction `npm run -s qualite:textes` (974 textes, 1602 phrases), mesure `tools/qualite/analyse.py` (+ `--details`),
lecture intégrale des 974 textes, comparaison texte par texte avec l'état d'avant (762c6d5, même extracteur), lecture du code
des illustrations (`src/illustrations.js`, `app/style.css`), des surbrillances synchronisées (`watchNarrHL`, `HOME_MARKS`,
`STEPS.theory.cards`), de `tools/narration-texts.mjs` (D14) et des articles officiels (`docs/sources`).
Le fichier `docs/qualite/suivi.md` a été lu **après** la notation.

## 1. Notes

| Critère | Note | |
|---|---|---|
| A1 Longueur moyenne (10,1 mots) | 8,0 / 8 | |
| A2 Phrases longues (35 > 20 mots, 2 %) | 6,7 / 8 | |
| A3 Tournures (134 passifs, 333 nominalisations probables) | 5,1 / 8 | |
| A4 Ton (« essentielles » ×6, « encore » ×2) | 7,3 / 8 | |
| A5 Forme (40 négations, 42 symboles, 6 abréviations) | 6,4 / 8 | |
| **A** | **33,5 / 40** | |
| B1 Phrase complète | 8 / 10 | |
| B2 Cohésion et fluidité | 8 / 10 | |
| B3 Ton de manuel | **7 / 10** | sous le seuil |
| B4 Langue et norme | 8 / 10 | |
| B5 Pédagogie de sécurité | **7 / 10** | sous le seuil |
| B6 Écoute et lecture difficile | 8 / 10 | |
| **B** | **46 / 60** | |
| **Total** | **79,5 / 100** | cible 90 non atteinte ; 2 critères B sous 8 ; **barrières ouvertes** |

Progrès net depuis la critique initiale (66,2) : les fragments de la visite, du pilote et des consignes d'étape sont devenus
des phrases complètes et liées ; « uniquement », « assurez-vous », « voilà », « bravo », « voyons » ont disparu.

### B1 Phrase complète — 8 / 10

Bien : le pilote et la visite ont maintenant sujet et verbe partout.
- `pilote.js:texte9` « Il roule lentement, charge basse. » ; `tour.js:kb.étape3.0` « En bas à gauche, le panneau Stabilité montre l'équilibre du chariot. »
- `parts.js:PARTS[frein-park].desc` « Le frein de stationnement est un levier à main. Il immobilise le chariot à l'arrêt, comme le frein à main d'une voiture. » (gabarit de fiche de pièce respecté).

Reste :
- `exercises.js:L414` « Terrain extérieur, sans palettier ni piéton. Ici, pas de pointage : le simulateur donne des conseils. » — exactement le défaut type de la grille (« Ici, la caméra… »).
- `main.js:L1831` « Vitesse limitée à 5 km/h, tolérances plus larges, aides : arrêt quand les fourches sont engagées à fond, levée ralentie aux bonnes hauteurs, Vue fourches automatique. » (26 mots, sans verbe).
- `data.js:THEORY[Pentes et rampes].d` « Sa manutention demande donc des **gestes particuliers**. » — sujet abstrait (nominalisation) et possessif flou.
- `demos.js:DEMOS[renversement].lesson.1` « En virage, le chariot perd vite sa stabilité quand la vitesse augmente. » — l'objet réel du verbe est un concept (« stabilité »), pas ce qu'on voit.

### B2 Cohésion et fluidité — 8 / 10

Bien : liens vrais (« puis », « ensuite », « donc », « alors », « ainsi »).
- `course.js:VOICE_LINES.synthActs` « La révision comporte deux activités. La première consiste à remettre des étapes en ordre. … La seconde est un quiz de 10 questions sur toutes les sections. »
- `data.js:THEORY[Quai et remorque].p.c` « À chaque freinage, le chariot pousse la remorque vers l'avant. Dans la remorque, **roulez lentement** et **freinez progressivement**. »

Reste : formules en boucle.
- « … complète(nt) … sans la/les remplacer » cinq fois : `parts.js:PARTS[gyrophare].safety`, `PARTS[point-bleu].safety`, `demos.js:DEMOS[recul].lesson.1`, `data.js:QUIZ.16.e`, `QUIZ.22.e`.
- Clôtures des fiches toutes bâties pareil : « Vous savez maintenant aborder une pente. », « Vous savez maintenant manipuler l'énergie du chariot en sécurité. », « Vous connaissez maintenant vos obligations. », « Vous connaissez maintenant les principales règles de sécurité. »
- `demos.js:DEMOS[remorque].lesson.0` = `data.js:QUIZ.0.e` = `DEMO_QUIZ.remorque.e` (première phrase mot pour mot) ; `DEMOS[renversement].lesson.1` = `DEMO_QUIZ.renversement.e` (première phrase).

### B3 Ton de manuel — 7 / 10

Bien : vouvoiement, impératif, aucune alarme dans les fiches ; transitions d'animateur retirées.
Reste (anti-style IA, emphase, reproche) :
- Clichés de clôture : `data.js:THEORY[Circulation et piétons].r` « Votre attention protège les gens autour de vous. » (slogan) ; `THEORY[Charges spéciales].r` « Chaque charge a ses particularités, et vous savez maintenant les reconnaître. » ; `THEORY[Quai et remorque].r` « Avec ces vérifications, vous entrez dans la remorque en confiance. »
- Emphase contraire à **D8** : `course.js:STEPS.discover.voice` « Objectif : nommer les pièces essentielles du chariot … Commencez par les pièces essentielles, marquées d'une étoile. » ; `course.js:READY.1` « Je nomme les pièces essentielles et leur fonction. »
- Reproche : `demos.js:DEMOS[renversement].summary` « Virage rapide avec une charge levée, cariste sans ceinture. » ; `main.js:L1757` « Le cariste devait retirer ce chariot du service. » ; libellé `rules.js:no_belt` « Sans ceinture » (contraire à D17).

### B4 Langue et norme (OQLF) — 8 / 10

Bien : guillemets français, espaces, « kilomètres à l'heure » dit, touches en français (Maj, Échap), « superviseur » partout, « pellicule étirable » (et non « film »).
- `index.html:L488` « molette : zoom. Sur écran tactile, glissez un doigt sur la vue ; pincez pour le zoom. » (« = » remplacé).
Reste :
- `parts.js:PARTS[chaines].safety` « vérifiez trois points : la tension est égale des 2 côtés » — deux graphies des nombres dans la même phrase (aussi « deux lisses » / « 2 palettes », « deux activités » / « 2 sources d'énergie »).
- `data.js:THEORY[Quai et remorque].p.e` « gardez une distance sécuritaire avec le bord » — construction maladroite (« distance de », ou « restez loin du bord »).
- `exercises.js:EXERCISES[camion].brief` « Redescendez la charge à 10 à 15 cm du sol. » (« entre 10 et 15 cm ») ; `index.html:L510` « Tiré vers soi » à côté de « Tiré vers vous » (`PARTS[levier-levee].desc`).
- Épicène : `course.js:VOICE_LINES.synthReady` « Suis-je prêt ? » ; `VOICE_LINES.synthActs` « Réfléchissez d'abord seul » ; `data.js:QUIZ.8.q` « Un nouvel employé ».

### B5 Pédagogie de sécurité — 7 / 10

Bien : titres = geste (« Ralentir avant le virage », « Charge basse, freinage en douceur ») ; chiffre attaché à sa grandeur :
- `data.js:THEORY[Centre de gravité].p.b` « Dans un virage pris **2 fois plus vite**, la force qui pousse le chariot vers l'extérieur est **4 fois plus grande**. **Ralentissez avant chaque virage**. »
- `rules.js:RULES.speed.why` « À haute vitesse, le chariot s'arrête plus loin et se renverse plus facilement. Respectez la limite de vitesse de l'établissement. »
Reste :
- Le geste n'est plus à la fin de 6 encadrés : `THEORY[Pentes et rampes].r` « Gardez la charge du côté du haut, circulez en ligne droite et tournez sur le plat. Vous savez maintenant aborder une pente. » (même schéma : Cadre légal, Stabilité, Charges spéciales, Propane, Levage).
- Deux légendes d'image disent autre chose que l'image (voir barrières B3-1 et B3-2).
- `data.js:THEORY[Cadre légal (Québec)].p.c` « Dans certaines situations, la conduite d'un chariot est permise dès **16 ans** » — règle inexacte (barrière B1-1).
- `data.js:CHECKLIST[echappement].ok` « … Une fuite d'échappement libère du monoxyde de carbone près du cariste. » — le risque est placé dans la description de l'état **conforme**.

### B6 Écoute et lecture difficile — 8 / 10

Bien : pas de sigle dit, articles de loi entre parenthèses (retirés par `forVoice`), touches dites « touche B ».
- `pilote.js:texte2` « Le cariste attache sa ceinture, touche B. Il démarre le moteur, touche M, et desserre le frein, touche P. »
Reste :
- `course.js:STEPS.theory.voice` : phrase dite de **32 mots** (« Chaque vignette du haut de l'écran ouvre un thème : Cadre légal, Stabilité, … Levage de personnes. »), contraire à **D17**.
- `tour.js:kb.étape3.3` « Le point montre le transfert de masse, dans un virage ou quand la charge monte. » — même point appelé « centre de gravité » partout ailleurs (`index.html:L225`).
- `exercises.js:EXERCISES[planchers].brief` « Le dévers déplace le centre de gravité » (mot rare, jamais expliqué) ; `parts.js:PARTS[dosseret].desc` « Il retient la charge vers l'arrière » (sens peu clair).

## 2. Barrières

Comparaison avant/après : 303 textes modifiés. **Aucune valeur numérique, aucun nom de touche, aucun article de loi changé ou perdu**
par la révision (seules différences : « 1200 » → « 1 200 » ; « les 2 résultats » → « les deux résultats » ; retrait de
« qui pèse plus de 3 tonnes », demandé par la critique initiale ; « positionneur » et « protège-conducteur » reformulés dans une
phrase mais présents ailleurs dans le même écran). Clés de code vérifiées : `HOME_MARKS` (lois, pièces, mises en situation, quiz,
défis de conduite) et `STEPS.theory.cards` sont toujours trouvés dans les voix ; `keyless()` trouve toujours « la commande
« Derrière » (V) » ; arrêts sur image des démos intacts ; D14 respecté (`narration-texts.mjs` lit les textes à la source).
Accueil (demande 142) : la voix = le texte affiché.

| # | Barrière | Où | État |
|---|---|---|---|
| B4-1 | **D8 non respectée** : « pièces essentielles » au lieu de « pièces clés » (motif de l'auteur : nom du filtre ★ ; D8 dit « partout ») | `course.js:STEPS.discover.lead`, `.voice` (×2), `READY.1` ; `explore.js:L174`, `L209`, `L241`, `L273` ; `main.js:L5172` | ouverte |
| B4-2 | **D17 non appliquée** : phrase des 9 thèmes de 32 mots dite par la voix | `course.js:STEPS.theory.voice` | ouverte |
| B4-3 | **D17 non appliquée** : libellés d'écart du bilan qui nomment la faute (« Sans ceinture », « Cariste éjecté », « Défectuosité manquée », « Fausse défectuosité », « Intersection sans klaxonner »…) et symboles « > » | `rules.js` (champ `label`) | ouverte |
| B1-1 | **Référence légale inexacte** : RSST 256.2 dit « Tout cariste doit avoir au moins 16 ans pour conduire un chariot élévateur » (sans condition). Le texte dit « Dans certaines situations, la conduite … est permise dès 16 ans ». (Préexistant, non corrigé.) | `data.js:THEORY[Cadre légal (Québec)].p.c` | ouverte |
| B1-2 | **Article non vérifié** : CSTC art. 2.15.10 (« numéro d'article à confirmer », `docs/qualite/sources/sources-chariot.md`) ; le CSTC n'est pas dans `docs/sources`. À vérifier avant publication. | `THEORY[Cadre légal].p.c`, `QUIZ.25.e` | à vérifier |
| B1-3 | Article cité un peu au-delà de son texte : RSST 256.1 exige « un dispositif de retenue, tels une ceinture de sécurité, des portes grillagées… » ; le texte dit « la ceinture … est **le** dispositif de retenue exigé ». LSST 49 ne nomme ni l'inspection ni le signalement (déduit des paragraphes 2° et 5°). | `parts.js:PARTS[ceinture].desc` ; `THEORY[Cadre légal].p.e` | à corriger (256.1) ; à noter au suivi (49) |
| B3-1 | **Texte ≠ animation** : l'image « Charges spéciales » montre la charge longue, vue de dessus, qui avance tout droit et **frappe les deux montants** (« Choc » rouge, `th-swing`/`th-hit`) ; le texte dit « … pendant le virage, et le chariot passe au centre de la porte ». (Préexistant.) | `data.js:THEORY[Charges spéciales].img` | ouverte |
| B3-2 | **Texte ≠ image** : l'image « Centre de gravité » montre que **lever la charge** fait monter **et avancer** le centre de gravité (« Lever la charge : le centre de gravité monte et s'avance »), la ligne rouge est « Essieu avant = axe de basculement » ; aucune inclinaison du mât n'est dessinée. Le texte attribue l'avance au mât incliné. (Préexistant.) | `data.js:THEORY[Centre de gravité].img` | ouverte |
| B3-3 | **Texte ≠ image** (introduit par la révision) : « Le cariste a attaché sa ceinture. » ; le panneau ne montre qu'une boucle (« Toujours bouclée »), aucun cariste. | `data.js:THEORY[Cadre légal (Québec)].img` | ouverte |
| B3-4 | **Texte ≠ interface** : l'aide tactile parle du « bouton Arrière (regarder derrière) » ; le bouton tactile affiche « Derrière » (`tactile.js:38`), comme le panneau Commandes. (Préexistant.) | `index.html:L509` | ouverte |

Aucune consigne de CLAUDE.md enfreinte en dehors des points ci-dessus ; les fiches dictées (demandes 147 à 151) gardent toutes
leurs idées et leur nombre de points (vérifié point par point).

## 3. Corrections nécessaires pour atteindre 90

Gain attendu : B3 et B5 à 9, B1, B2, B6 à 9, B4 à 8–9 (≈ 53/60) ; A ≈ 35,5 (A2, A4, A5). Total visé ≈ 89–91.
Les réécritures gardent les valeurs, les articles, les touches et les termes du métier.

### P0 — barrières (à faire avant toute nouvelle note)

| # | Id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 1 | `course.js:STEPS.discover.lead` | Objectif : nommer les pièces essentielles du chariot et connaître leur fonction. | Objectif : nommer les pièces clés du chariot et connaître leur fonction. | D8, B3, A4 |
| 2 | `course.js:STEPS.discover.voice` | … nommer les pièces essentielles … Commencez par les pièces essentielles, marquées d'une étoile. | … nommer les pièces clés … Commencez par les pièces clés, marquées d'une étoile. | D8 |
| 3 | `course.js:READY.1` | Je nomme les pièces essentielles et leur fonction. | Je nomme les pièces clés et leur fonction. | D8 |
| 4 | `explore.js:L174`, `L209`, `L241`, `L273` ; `main.js:L5172` | « Commencez par les pièces ★ essentielles », « (… au lieu de … essentielles) », « … essentielles vues », « voir les … pièces essentielles » | « pièces ★ clés », « (… au lieu de … clés) », « … pièces clés vues », « voir les … pièces clés » (renommer aussi le filtre ★) | D8 |
| 5 | `course.js:STEPS.theory.voice` | Chaque vignette du haut de l'écran ouvre un thème : Cadre légal, Stabilité, Centre de gravité, Quai et remorque, Pentes et rampes, Charges spéciales, Propane et batteries, Circulation et piétons, Levage de personnes. | Chaque vignette du haut de l'écran ouvre un thème. Les trois premiers sont le cadre légal, la stabilité et le centre de gravité. Suivent le quai et remorque, les pentes et rampes, et les charges spéciales. Les derniers sont propane et batteries, circulation et piétons, et levage de personnes. (Garder chaque mot repère de `cards` en minuscules pour la surbrillance, demande 144 ; vérifier l'éclairage des vignettes.) | D17, B6, A2 |
| 6 | `rules.js` `label` | Sans ceinture · Excès de vitesse (> 8 km/h) · Intersection : > 5 km/h · Remorque : > 5 km/h · Pente : > 5 km/h · Cariste éjecté · Intersection sans klaxonner · Défectuosité manquée · Fausse défectuosité · Procédure de stationnement incomplète · Mât non incliné · Palette mal engagée | Ceinture non attachée · Vitesse au-dessus de 8 km/h · Intersection au-dessus de 5 km/h · Remorque : vitesse au-dessus de 5 km/h · Pente : vitesse au-dessus de 5 km/h · Cariste hors du poste de conduite · Intersection sans coup de klaxon · Défectuosité non signalée · Point conforme déclaré défectueux · Stationnement incomplet · Mât à incliner vers l'arrière · Fourches engagées à moitié (vérifier qu'aucun libellé ne sert de clé) | D17, B3, A5 |
| 7 | `data.js:THEORY[Cadre légal (Québec)].p.c` | Dans certaines situations, la conduite d'un chariot est permise dès **16 ans** (RSST, art. 256.2). | Pour conduire un chariot, le cariste doit avoir au moins **16 ans** (RSST, art. 256.2). (La 2ᵉ phrase, 18 ans sur un chantier, reste.) | Barrière 1, B5 |
| 8 | `data.js:THEORY[Cadre légal]` et `QUIZ.25.e` | (CSTC, art. 2.15.10) | Vérifier le numéro d'article dans le CSTC (S-2.1, r. 4) et l'ajouter à `docs/sources` ; sinon citer « (CSTC) » sans numéro. | Barrière 1 |
| 9 | `parts.js:PARTS[ceinture].desc` | La ceinture ventrale fixée au siège est le dispositif de retenue exigé au Québec (RSST, art. 256.1). | La ceinture ventrale fixée au siège est le dispositif de retenue de ce chariot (RSST, art. 256.1). | Barrière 1 |
| 10 | `data.js:THEORY[Charges spéciales].img` | À gauche, une charge longue déborde loin sur les côtés pendant le virage, et le chariot passe au centre de la porte. | À gauche, vue de dessus, une charge longue est plus large que la porte : ses deux bouts frappent les montants. (ou corriger l'animation pour montrer le passage au centre, puis garder le texte) | Barrière 3 |
| 11 | `data.js:THEORY[Centre de gravité].img` | Sur l'image, le centre de gravité monte avec les fourches. Si le mât est incliné vers l'avant, le centre de gravité avance vers l'essieu avant. La ligne rouge indique la limite de basculement. | Sur l'image, le centre de gravité monte et s'avance quand les fourches lèvent la charge. La ligne rouge passe par l'essieu avant : c'est l'axe de basculement. (ou dessiner le mât incliné ; demande 150 en attente) | Barrière 3 |
| 12 | `data.js:THEORY[Cadre légal (Québec)].img` | Le cariste a attaché sa ceinture. | La ceinture est bouclée. | Barrière 3 |
| 13 | `index.html:L509` | À côté : inverseur AV · N · AR et bouton Arrière (regarder derrière). | À côté : l'inverseur (AV, N, AR) et le bouton Derrière (œil), pour regarder derrière. | Barrière 3, B4 |

### P1 — pour remonter B3 et B5 à 8 ou plus

| # | Id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 14 | `THEORY[Cadre légal (Québec)].r` | Suivez la formation, attachez votre ceinture, inspectez le chariot et restez vigilant. Vous connaissez maintenant vos obligations. | Suivez la formation, inspectez le chariot, attachez votre ceinture et restez vigilant. | B5, B3 (geste à la fin) |
| 15 | `THEORY[Stabilité].r` | Une conduite douce garde le centre de gravité dans le triangle. Vous savez maintenant ce qui maintient le chariot sur ses roues. | Une conduite douce garde le centre de gravité dans le triangle. Tournez lentement et regardez autour du chariot. | B5 |
| 16 | `THEORY[Pentes et rampes].r` | … et tournez sur le plat. Vous savez maintenant aborder une pente. | Gardez la charge du côté du haut, circulez en ligne droite et tournez sur le plat. | B5 |
| 17 | `THEORY[Charges spéciales].r` | Équilibrez la charge, stabilisez la pile et respectez la plaque de capacité. Chaque charge a ses particularités, et vous savez maintenant les reconnaître. | Équilibrez la charge, stabilisez la pile et respectez la plaque de capacité. | B3, B5 |
| 18 | `THEORY[Propane et batteries].r` | … arrêtez le chargeur avant de brancher. Vous savez maintenant manipuler l'énergie du chariot en sécurité. | Travaillez dans l'aire prévue, gardez une bonne ventilation et arrêtez le chargeur avant de brancher. | B3, B5 |
| 19 | `THEORY[Circulation et piétons].r` | … et stationnez correctement. Votre attention protège les gens autour de vous. | Gardez la charge basse, klaxonnez aux intersections, laissez passer les piétons et stationnez fourches au sol, frein serré, clé retirée. | B3 (slogan), B5 |
| 20 | `THEORY[Quai et remorque].r` | … puis freinez en douceur. Avec ces vérifications, vous entrez dans la remorque en confiance. | Vérifiez la retenue, le voyant vert et le niveleur. Dans la remorque, freinez en douceur. | B3, B5 |
| 21 | `THEORY[Levage de personnes].r` | … harnais attaché. Vous connaissez maintenant les principales règles de sécurité. | Les fourches portent des marchandises. Pour lever une personne, utilisez une plateforme approuvée, harnais attaché. | B3, B5 |
| 22 | `demos.js:DEMOS[renversement].summary` | Virage rapide avec une charge levée, cariste sans ceinture. | Le chariot tourne vite avec une charge levée, et la ceinture n'est pas attachée. | B3, D17 |
| 23 | `demos.js:DEMOS[renversement].stops.6` | Sans ceinture, le cariste sort de la zone protégée par le toit. | La ceinture n'est pas attachée : le cariste sort de la zone protégée par le toit. | B3, D17 |
| 24 | `rules.js:RULES.ejected.why` | Sans ceinture, le cariste sort du poste de conduite pendant un choc ou un renversement. | Si la ceinture n'est pas attachée, le cariste sort du poste de conduite pendant un choc ou un renversement. | B3, D17 |
| 25 | `main.js:L1757` | Le cariste devait retirer ce chariot du service. | Ce chariot doit être retiré du service. | B3 |
| 26 | `main.js:L2033` (pupitre) | Pour démarrer : boucler la ceinture → clé sur MARCHE → klaxon → desserrer le frein P → inverseur sur AVANT → accélérateur | Pour démarrer : bouclez la ceinture, tournez la clé sur Marche, klaxonnez, desserrez le frein P, placez l'inverseur sur Avant, puis accélérez. | D2, B4, A5 |
| 27 | `demos.js:DEMOS[renversement].lesson.1` et `data.js:DEMO_QUIZ.renversement.e` | En virage, le chariot perd vite sa stabilité quand la vitesse augmente. | Dans un virage, plus le chariot va vite, plus la poussée vers l'extérieur est forte. | B1, B5 (sujet visible) |
| 28 | `data.js:CHECKLIST[echappement].ok` | … Il n'a pas de fissure ni de trace de suie. Une fuite d'échappement libère du monoxyde de carbone près du cariste. | Le tuyau d'échappement est bien fixé, sans fissure ni trace de suie. (déplacer la phrase du risque dans `.bad` : « … Cette fuite libère du monoxyde de carbone près du cariste. ») | B5 |
| 29 | `data.js:THEORY[Pentes et rampes].d` | Dans une pente, la charge tend à **glisser vers le bas**. Sa manutention demande donc des **gestes particuliers**. | Dans une pente, la charge tend à **glisser vers le bas**. Le sens de marche dépend donc de la **position de la charge**. | B1, A3 |
| 30 | `data.js:THEORY[Charges spéciales].d` | … Une **pile sans retenue** peut glisser ou tomber. | … Une **pile mal attachée** peut glisser ou tomber. Vérifiez la charge avant de la déplacer. (« retenue » désigne déjà la retenue de remorque ; idée dictée gardée) | B5, B6 |
| 31 | `demos.js:DEMOS[charge-haute].lesson.0` | Au freinage, elle bascule facilement vers l'avant. | Au freinage, la charge glisse facilement vers l'avant. (même verbe que `stops.3` et `RULES.load_fall`) | B2, B6 |
| 32 | `demos.js:DEMOS[renversement].lesson.4` | Si le chariot bascule, restez attaché, tenez fermement le volant … | Si le chariot bascule, restez assis et attaché, tenez fermement le volant … (même consigne que `RULES.tip`, `PARTS[protege].safety`) | B2 |
| 33 | `tour.js:kb.étape3.3` | Le point montre le transfert de masse, dans un virage ou quand la charge monte. | Le point montre le centre de gravité. Il bouge dans un virage ou quand la charge monte. | B6, cohérence |
| 34 | `exercises.js:L414` | Terrain extérieur, sans palettier ni piéton. Ici, pas de pointage : le simulateur donne des conseils. | Ce terrain extérieur est libre de palettiers et de piétons. Le simulateur y donne des conseils, sans points. | B1 |
| 35 | `main.js:L1831` | Vitesse limitée à 5 km/h, tolérances plus larges, aides : arrêt quand … Vue fourches automatique. | La vitesse est limitée à 5 km/h et les tolérances sont plus larges. Des aides arrêtent le chariot quand les fourches sont engagées à fond, ralentissent la levée et passent en Vue fourches. | B1, A2 |
| 36 | `parts.js:PARTS[dosseret].desc` | Il retient la charge vers l'arrière lorsque le mât est incliné ou la charge levée. | Il empêche la charge de tomber vers le cariste quand le mât est incliné vers l'arrière ou la charge levée. | B6 |
| 37 | `data.js:THEORY[Centre de gravité].d` | Avec une charge **basse** et **dans la capacité** du chariot, vous circulez en sécurité. | Avec une charge **basse** qui **respecte la capacité** du chariot, vous circulez en sécurité. | B4 |
| 38 | `rules.js:RULES.spread_load.why` | Le positionneur de fourches ne sert pas à serrer la charge. | Le positionneur sert seulement à régler l'écartement des fourches. | B5 (positif), A5 |
| 39 | `rules.js:RULES.collision_struct.why` | … et blesser le cariste. | … et secouer fortement le cariste. | B3 (doux) |
| 40 | `data.js:QUIZ.19.e` | Dans une pente, le frein de stationnement seul peut ne pas suffire. | Dans une pente, le frein de stationnement seul ne suffit pas toujours. | A5, B6 |
| 41 | `demos.js:DEMOS[surcharge].lesson.2` | Si une charge dépasse la capacité du chariot, utilisez un équipement adapté. | Si une charge dépasse la capacité du chariot, utilisez un chariot de plus grande capacité. | B5 (geste précis) |

### P2 — cohésion, norme, écoute (B2, B4, B6, A2, A5)

| # | Id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 42 | `parts.js:PARTS[gyrophare].safety` | Le gyrophare complète le klaxon et votre vigilance, sans les remplacer. | Klaxonnez aux intersections et regardez autour du chariot : le gyrophare s'ajoute à ces gestes. | B2 (varier la formule) |
| 43 | `parts.js:PARTS[point-bleu].safety` | Le point bleu avertit les piétons, mais il complète votre regard et votre vigilance sans les remplacer. | Le point bleu avertit les piétons. Gardez votre regard dans le sens du déplacement. | B2 |
| 44 | `data.js:QUIZ.22.e` | Ils complètent votre regard direct dans le sens du déplacement, sans le remplacer. | Regardez directement dans le sens du déplacement : ces aides s'ajoutent à votre regard. | B2 |
| 45 | `data.js:DEMO_QUIZ.remorque.e`, `QUIZ.0.e` | (1ʳᵉ phrase identique à `DEMOS[remorque].lesson.0`) | QUIZ.0.e : « Sans retenue, la remorque peut partir avec le camion ou avancer sous le chariot. » (varier l'une des trois) | B2, contrôle « aucune phrase en double » |
| 46 | `parts.js:PARTS[chaines].safety` | À l'inspection, vérifiez trois points : la tension est égale des 2 côtés, aucun maillon n'est étiré ou tordu, et les chaînes sont lubrifiées. | À l'inspection, vérifiez 3 points. La tension est égale des 2 côtés. Les maillons sont droits. Les chaînes sont lubrifiées. | B4, A2, A5 |
| 47 | `data.js:THEORY[Quai et remorque].p.e` | … **gardez une distance sécuritaire avec le bord**. | … **restez loin du bord**. | B4 |
| 48 | `exercises.js:EXERCISES[camion].brief` et `exercises.js:L189` | Redescendez la charge à 10 à 15 cm du sol. | Redescendez la charge entre 10 et 15 cm du sol. | B4 |
| 49 | `index.html:L510` | Tiré vers soi, un levier lève, incline vers l'arrière ou rapproche. | Tiré vers vous, un levier lève, incline vers l'arrière ou rapproche. | B4 |
| 50 | `exercises.js:EXERCISES[planchers].brief` | Cette activité comporte 3 surfaces : un époxy lustré et poussiéreux, qui adhère peu ; un carrelage, qui vibre sur les joints ; un béton usé et inégal, qui incline le chariot. … Le dévers déplace le centre de gravité | Cette activité comporte 3 surfaces. L'époxy lustré et poussiéreux adhère peu. Le carrelage vibre sur les joints. Le béton usé et inégal incline le chariot. … Le sol penché déplace le centre de gravité | A2, B6 |
| 51 | `exercises.js:L128` | Avant de circuler, levez la charge d'environ 10 à 15 cm (touche R), puis inclinez le mât vers l'arrière (touche T) pour appuyer la charge contre le dosseret. | Avant de circuler, levez la charge d'environ 10 à 15 cm (touche R). Inclinez ensuite le mât vers l'arrière (touche T) : la charge s'appuie contre le dosseret. | A2 |
| 52 | `course.js:STEPS.ex.lead` | Ce simulateur sert à exercer votre jugement et à reconnaître les situations à risque, pas à reproduire la conduite d'un vrai chariot. | Ce simulateur exerce votre jugement face aux situations à risque. La conduite d'un vrai chariot s'apprend en pratique supervisée. | A2, A5 (positif) |
| 53 | `data.js:THEORY[Propane et batteries].p.b` | **Coupez le moteur** plutôt que de le laisser tourner au ralenti : faites-le tourner seulement lorsque c'est nécessaire. | **Coupez le moteur** dès que le chariot reste à l'arrêt. | B2 (redondance) |
| 54 | `rules.js:RULES.trailer_speed.why` | Le plancher peut être fragile ou mal éclairé. | Le plancher peut être fragile, et l'intérieur mal éclairé. | B6 |
| 55 | `forklift.js:L2143` | … réglez les fourches à vide, avant de vous engager dans la palette. | … réglez l'écartement à vide, avant d'engager les fourches dans la palette. | B1, B6 |
| 56 | `forklift.js:L2194`, `L2211` | Surcharge : la charge de … kg dépasse la capacité de … kg. | La charge de … kg dépasse la capacité de … kg. Déposez-la. (CLAUDE.md cite « Surcharge » comme titre à éviter) | B3, B5 |
| 57 | `main.js:L3431` | Étape trop tôt (−5). Une autre étape la précède : … | Cette étape vient trop tôt (−5 points). Une autre étape la précède : … | B1 |
| 58 | `index.html:L420` à `L424` (notes du formateur) | Présenter une vignette à la fois. Faire décrire l'image avant la narration. … | Présentez une vignette à la fois. Faites décrire l'image avant la narration. … (impératif partout) | D2 |
| 59 | `index.html:L511` | Ils s'affichent seulement quand ils servent : Prêt à rouler (ceinture, moteur, frein desserré), Frein P et Moteur à l'arrêt, Retenue et Niveleur au poste du quai. | Ils s'affichent seulement quand ils servent. Prêt à rouler attache la ceinture, démarre et desserre le frein. Frein P et Moteur servent à l'arrêt ; Retenue et Niveleur, au poste du quai. | A2, B1 |
| 60 | `index.html:L242` (infobulle) | À gauche, la vue de côté montre le centre de gravité de chaque pièce et le centre de gravité combiné, par rapport à l'essieu avant. | À gauche, la vue de côté montre le centre de gravité de chaque pièce et celui de l'ensemble, par rapport à l'essieu avant. | A2 |
| 61 | `index.html:L241` (infobulle de Stabilité) | Latéral : accélération centrifuge actuelle v² ÷ R … g × distance … | Le pourcentage montre la marge avant le renversement : à 100 %, les roues arrière décollent. (formules réservées au formateur) | B6, A5 |
| 62 | `parts.js:L106`, `L118` (aides de pièce) | ↑ pour avancer, ↓ pour reculer … (AV, N ou AR) | Flèche du haut pour avancer, flèche du bas pour reculer … (avant, neutre ou arrière) | A5, B6 |
| 63 | `data.js:THEORY[Charges spéciales].p.d` | … vous aurez probablement besoin du **troisième levier** … | … vous aurez souvent besoin du **troisième levier** … | B3 (précision) |
| 64 | `parts.js:PARTS[inverseur].desc` | Il choisit le sens : poussé pour la marche avant … | Il sert à choisir le sens : poussé pour la marche avant … | B1 |
| 65 | `data.js:QUIZ.8.a1` | Il pratique sous supervision, si possible hors des opérations | Il pratique sous supervision, si possible hors de la zone de travail habituelle (texte de 256.3) | B4 |

### P3 — finitions (épicène, mots rares, mesure A)

| # | Id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 66 | `course.js:VOICE_LINES.synthActs` | Réfléchissez d'abord seul, puis discutez en groupe. | Réfléchissez d'abord chacun de votre côté, puis discutez en groupe. | épicène |
| 67 | `data.js:QUIZ.8.q` | Un nouvel employé a terminé la partie théorique … | Une nouvelle personne a terminé la partie théorique … | épicène |
| 68 | `exercises.js:EXERCISES[rampe].brief` | … soyez prêt à freiner. | … préparez-vous à freiner. | épicène |
| 69 | `course.js:VOICE_LINES.synthReady`, `main.js:L4337`, `index.html:L312`, `main.js:L5786` | Suis-je prêt ? | Question au propriétaire (nom de la liste) : « Prêt ou prête à conduire ? » ou « Mon bilan avant la conduite ». | épicène |
| 70 | `main.js:L4457`, `L4458` (réglages) | … pas encore enregistré … pas encore générée … | … qui n'a pas d'enregistrement … ; « Voix préenregistrée à venir. » | A4 (« encore ») |
| 71 | `explore.js:L820` | C'était : …. | La pièce était : …. | B1 |
| 72 | `data.js:QUIZ.15.a2` | Je lève un peu la charge pour regarder sous la charge | Je lève un peu la charge pour regarder dessous | B4 (répétition) |
| 73 | `course.js:HOME_VOICE.0` (et accueil `index.html`) | Conduire un chariot élévateur demande une attention constante et une bonne connaissance des principes de stabilité. | (texte affiché du propriétaire, demande 142) Proposer : « Le chariot élévateur se conduit avec attention et selon des règles de stabilité. » — à soumettre, pas à imposer. | B3 (ouverture générique) |
| 74 | `docs/qualite/suivi.md` | « pièces essentielles » gardé ; libellés « Sans ceinture » gardés ; liste des thèmes en une phrase | Mettre à jour selon D8 et D17 (décisions postérieures ou supérieures aux choix de l'auteur). | suivi |

## 4. Bilan

- Corrections : **P0 = 13** (dont 10 barrières), **P1 = 28**, **P2 = 24**, **P3 = 9** ; total **74**.
- Sans les P0, la formation ne peut pas être notée au-dessus de la barrière, quelle que soit la note.
- Les P0 et P1 suffisent pour remonter B3 et B5 à 8–9 ; les P2 donnent la marge sur B2, B4, B6 et sur la partie A (A2, A5).
