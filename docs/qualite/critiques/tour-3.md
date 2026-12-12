# Critique indépendante — tour 3 (chariot élévateur)

Date : 12 décembre 2026. Branche `claude/festive-tesla-cv6iaq`, textes au commit `dafb827` (HEAD `4598fed`, sans changement de texte).
Critique : jury indépendant (n'a rien écrit). Dernier tour prévu par le processus.

Angle du tour : **deux lecteurs simulés**. Chaque texte est lu deux fois :
- **Lecteur 1** : un cariste de 50 ans, d'expérience, qui lit difficilement et entend la narration une seule fois.
  Comprend-il chaque phrase du premier coup ? Quelque chose est-il condescendant ou évident ?
- **Lecteur 2** : un inspecteur de la CNESST ou un formateur. Les valeurs, les références légales et les termes du métier
  sont-ils exacts et sourcés ? Chaque consigne porte-t-elle sa raison technique ? Le ton est-il neutre, comme les guides de la
  CNESST, avec « vous » et l'impératif ?

Méthode : extraction `npm run -s qualite:textes` (1229 textes, 2006 phrases), `--tout` pour le balayage, `--libelles` pour les
titres ; `tools/qualite/analyse.py --details` ; `tools/qualite/balayage.py` ; lecture intégrale des 1229 textes ; lecture de
**ce qui est dit** (`npm run --silent narration-texts` : 307 phrases, passées par `forVoice`) ; `git diff f41c165 HEAD` sur
`src/` et `index.html` ; captures Playwright (Chromium) des deux illustrations corrigées dans les trois apparences ;
sources : `docs/sources/` (LSST, RSST, CSTC, *Pour ne rien oublier concernant la sécurité des chariots élévateurs*,
*Le chariot élévateur* dc600, avis de danger).

## 1. Notes

| Critère | Note | |
|---|---|---|
| A1 Longueur moyenne (9,8 mots) | 8,0 / 8 | |
| A2 Phrases longues (0 % ; 2 phrases de 21 et 22 mots, gardées et justifiées) | 7,9 / 8 | |
| A3 Tournures (178 passifs probables, 401 nominalisations probables) | 5,1 / 8 | |
| A4 Ton | 8,0 / 8 | |
| A5 Forme (73 négations, 30 symboles, 5 abréviations) | 6,6 / 8 | |
| **A** | **35,6 / 40** | |
| B1 Phrase complète | 9 / 10 | |
| B2 Cohésion et fluidité | 9 / 10 | |
| B3 Ton de manuel | 9 / 10 | |
| B4 Langue et norme | 9 / 10 | |
| B5 Pédagogie de sécurité | 9 / 10 | |
| B6 Écoute et lecture difficile | 9 / 10 | |
| **B** | **54 / 60** | |
| **Total** | **89,6 / 100** | cible 90 **non atteinte, à 0,4 point** ; aucun critère B sous 8 ; **aucune barrière** |

Avec A = 35,6, il fallait B ≥ 54,4, donc un seul critère à 10. Aucun n'y est, et pour deux d'entre eux (B1, B6) c'est
à cause d'un défaut **créé par une correction du tour 2** (T3-01, T3-02). Les sept points bloquants de la section 4 sont
courts ; corrigés, ils portent B1, B5 et B6 à 10 (B ≈ 57, total ≈ 92,6).

Balayage : extraction `--tout` → **22** textes hors extraction, les mêmes 22 exclusions justifiées au suivi (champs `sim`,
formules du formateur, morceaux de code). Rien de visible par le participant ne manque.
Note d'outil : l'extracteur produit encore 4 fragments tronqués à l'apostrophe (`data.js:L193`, `L212`, `L257`,
`parts.js:L129`, ex. « La sécurité du chariot est une **responsabilité partagée**. L ») ; ce sont des doublons de textes
extraits en entier, comptés dans la partie A. Effet négligeable, mais à nettoyer.

### B1 Phrase complète — 9 / 10

Bien : toute la prose (fiches, pièces, démonstrations, bilans, pilote, visite, postes de la Révision) a sujet, verbe et
complément ; le sujet est presque toujours l'objet visible.
- `demos.js:DEMOS[surcharge].lesson.1` « Les roues arrière, qui dirigent le chariot, décollent du sol : le cariste perd la direction. »
- `rules.js:RULES.cone.why` « En virage, le contrepoids se déporte vers l'extérieur et peut accrocher un obstacle. »

Reste :
- `parts.js:PARTS[plaque].desc` (dit) « … ce chariot peut lever 2 000 kg jusqu'à 3,0 m. Au-delà, **elle** baisse à 1 200 kg. » —
  depuis la réécriture du tour 2, « elle » n'a plus d'antécédent (« la capacité » a disparu de la phrase). **Défaut créé.**
- `data.js:QUIZ.13.e` « Pour **la** déposer sur une lisse à 3,0 m, vous devez lever **la palette** un peu plus haut. » — le pronom
  annonce un nom qui vient après (cataphore) ; il faut relire. **Défaut créé.**
- `demos.js:DEMOS[remorque].summary` « Remorque non immobilisée : le camion démarre… » — seul résumé encore nominal (T2-21 a
  corrigé les quatre autres).
- Cartes sans verbe, à la limite du libellé : `course.js:NEXT_PATH.0.d` à `.2.d` (« Sur un vrai chariot, avec la supervision du
  formateur. »), `main.js:L6603` à `L6605`. Acceptables comme sous-titres de carte.

### B2 Cohésion et fluidité — 9 / 10

Bien : liens vrais (donc, alors, ainsi, puis) ; plus de débuts répétés (outil : 0).
- `data.js:THEORY[Stabilité].p.a` « L'essieu arrière porte 2 roues, mais il pivote en son centre. En virage, le chariot réagit donc comme s'il avait une seule roue arrière, au centre. »
- `rules.js:RULES.slope_empty.why` « Sans charge, le contrepoids est la partie la plus lourde du chariot. Gardez-le du côté du haut de la pente… »

Reste :
- **« Bonne pratique : » suivi d'un constat** dans la voix de 6 pièces : l'oreille attend un geste et entend un fait.
  `PARTS[roues-ar]` « Bonne pratique : le chariot tourne très court… », `[mat]` « Bonne pratique : le mât crée un angle mort… »,
  `[protege]` « Bonne pratique : le protège-conducteur vous protège seulement si… », `[pedale-approche]` « Bonne pratique : enfoncée
  à fond, cette pédale freine aussi… », `[alarme]` « Bonne pratique : l'alarme de recul aide à avertir… », `[point-bleu]`
  « Bonne pratique : le point bleu avertit les piétons. »
- `data.js:THEORY[Centre de gravité].img` « … c'est l'axe de basculement. **Circulez donc** avec une charge basse… » : une consigne
  dans une légende, liée par un « donc » qui ne découle pas de l'image.
- `course.js:HOME_VOICE.0` « des **mises en situation** : des **situations** à risque » (écho entendu).

### B3 Ton de manuel — 9 / 10

Bien : le ton des guides de la CNESST est tenu partout : vouvoiement, impératif, consigne puis raison, risque nommé par son mot
exact (renversement, chute de la charge, gelure, explosion), aucun reproche (D20), aucune emphase. Recherche vide pour « quand même »,
« encore », « pourtant », « décès », « mort » (hors « angle mort »), « crucial », « essentiel », « assurez-vous », « uniquement »,
« voici », « bravo ». Lecteur 1 ne trouve rien de condescendant dans les fiches ni dans les pièces.
- `data.js:THEORY[Propane et batteries].p.a` « Le propane liquide est très froid et gèle la peau. »
- `rules.js:RULES.inspection_false.why` « Un point déclaré défectueux à tort retire un chariot du service sans raison. »

Reste (mineur) :
- `data.js:QUIZ.10.e` « c'est la seule façon de **profiter de** la protection du toit » : registre léger pour un fait de sécurité.
- `procedures.js` : « Cette pratique est interdite » trois fois dans les pièges du levage, et une fois dans les accessoires ;
  acceptable (interdiction absolue, ton CNESST), mais la raison suffit souvent.
- Lecteur 1 (expérimenté) : `PROCEDURES[batterie].steps.7.why` « Cette vérification confirme le début de la recharge. » et
  `steps.1.why` « Le chariot ne doit pas bouger pendant la recharge. » disent l'évident.
- « Suis-je prêt ? » (épicène) : toujours en attente du propriétaire.

### B4 Langue et norme (OQLF) — 9 / 10

Bien : typographie québécoise (outil : 0 faute), guillemets français, touches en français (loi 101), « au neutre » (T2-23),
« longe », « capacité résiduelle », « pellicule étirable », « micrologiciel », « préréglage ». Graphie des nombres harmonisée
dans les écrans signalés au tour 2.

Reste :
- `data.js:THEORY[Cadre légal (Québec)].p.a` et `QUIZ.7.e` « ordonner l'**arrêt** des travaux (LSST, art. 186) » : le texte de
  l'article dit « ordonner la **suspension** des travaux » (`LSST-S-2.1.txt` l. 1222). Lecteur 2 relève l'écart de terme.
- `cab-mouse.js:L16` « L'accélérateur garde **le moteur haut**. » (familier) → « garde le régime du moteur élevé » (terme de `PARTS[pedale-approche]`).
- `data.js:QUIZ.26.e` « pleinement **alerte** » : correct, mais rare à l'oral ; « bien éveillé » est plus courant.
- `pupitre-ui.js` « Calibration » (réglages du formateur) : le GDT privilégie « étalonnage » ; à vérifier.

### B5 Pédagogie de sécurité — 9 / 10

Bien : la raison suit la consigne presque partout (demande 157) ; les nouvelles raisons des règles notées sont justes ; le chiffre
reste attaché à sa grandeur (« la force qui pousse le chariot vers l'extérieur est 4 fois plus grande ») ; la leçon de la surcharge
ne dit plus que le freinage se perd.
- `parts.js:PARTS[chaines].safety` « … Une chaîne usée ou mal tendue peut casser et laisser tomber la charge. »
- `rules.js:RULES.slope_empty.why` conforme à la source (`securite-des-chariots-elevateurs.txt` l. 932-935 : « dispositif
  porte-charge dans le sens de la descente »).

Reste :
- `procedures.js:PROCEDURES[propane].steps.1.why` « Avant de descendre du chariot, vérifiez qu'il est immobile et sans charge levée. » :
  le champ « pourquoi » contient maintenant une **consigne sans raison** (la réécriture T2-13 a enlevé la seule raison implicite).
  **Défaut créé.**
- `parts.js:PARTS[mat].safety` (dit) « Penchez-vous pour regarder de chaque côté. Gardez la tête, les bras et les mains à l'intérieur
  du poste de conduite. » : Lecteur 1 entend deux consignes contraires ; Lecteur 2 veut savoir jusqu'où se pencher.
- `rules.js:RULES.trailer_moved.why` : deux constats, **aucun geste**.
- `rules.js:RULES.collision_truck.why` « avec les fourches **à la bonne hauteur** » : laquelle ? (le plateau est à 1,3 m).
- Consignes sans raison (pièces dites, procédures lues) : `PARTS[marchepied].safety` « Descendez toujours par le marchepied, sans
  sauter. », `PARTS[dosseret].safety` « Gardez toujours le dosseret en place. », `PARTS[inverseur].safety` « Changez de sens
  seulement lorsque le chariot est à l'arrêt complet. », `PROCEDURES[levage].steps.8.why` (règle sans raison).
- Cohérence des chiffres : « entre 10 et 15 cm » (fiches, quiz, démonstration, règle `forks_high`) mais « à environ 10 cm du sol »
  (`EXERCISES[base-1]`, `[base-4]`, `exercises.js:L61`, pilote « environ 10 centimètres »). Lecteur 2 y voit deux règles.
- Sources (Lecteur 2) : 10 à 15 cm, « 3 longueurs de chariot » et « 4 km/h » près d'un piéton ne figurent dans aucun texte de
  `docs/sources/` ni dans `verifs-valeurs-2026-12-12.md`. Valeurs inchangées depuis le tour 1 (pas une barrière), mais à sourcer
  (la règle du simulateur pénalise au-dessus de 4,2 km/h, `rules.js` l. 221).

### B6 Écoute et lecture difficile — 9 / 10

Bien : aucun article de loi dit ; sigles épelés ; unités dites en toutes lettres ; « 3,0 m » se dit « 3 mètres » ; touches dites
« touche B » (D19) ; plus de pronom loin de son nom dans les fiches.
- `pilote.js:texte42` « Pour finir, il descend les fourches au sol, touche F, puis il les met à plat, touche G. »
- `data.js:THEORY[Circulation et piétons].p.e` « Un bras ou une main qui dépasse peut être coincé contre une structure. »

Reste :
- `PARTS[plaque].desc` (dit) « Au-delà, elle baisse à 1 200 kilos. » : Lecteur 1 ne sait pas ce qui baisse (voir B1). C'est la
  valeur clé de l'exercice Charge lourde.
- `rules.js:RULES.slope_empty.label` « **À vide : fourches vers le haut** » : se lit comme une consigne, alors que c'est l'écart
  (la consigne est l'inverse). Même ambiguïté, plus faible, pour `RULES.tilt.label` « Mât à incliner vers l'arrière ».
- `parts.js:PARTS[positionneur].safety` « Un accessoire réduit la capacité du chariot. Consultez alors **sa** plaque de capacité. » :
  la plaque de l'accessoire ou du chariot ?
- `exercises.js:EXERCISES[planchers].brief` « **Le sol penché** déplace le centre de gravité » : formule floue ; la phrase d'avant
  dit déjà « Le béton usé et inégal incline le chariot ».
- Accueil (`HOME_VOICE.1`, voix seulement) : « « Je découvre », présente… » — voir section 3.

## 2. Vérification du tour 2 (34 points, 2 barrières)

Vérifié texte par texte dans l'extraction du jour, dans la narration réelle (`narration-texts`) et dans le paquet
`app/simulateur.js` (à jour : « Seul votre regard vous montre », `CSA b\xE9 335`, « la partie la plus lourde du chariot » présents).
**36 points vérifiés : 34 faits, dont 3 avec un défaut voisin créé.**

| # | Id | Vérification |
|---|---|---|
| T2-01 | Quai et remorque, img | fait ; capture : la retenue est le n° 1, jaune, accrochée au pare-chocs ; voyant vert et niveleur posé en fin d'animation |
| T2-02 | Levage de personnes, img | fait ; capture : longe noire en pointillé du dos du harnais au point d'ancrage du garde-corps |
| T2-03 | Circulation p.e | fait |
| T2-04 | `PARTS[positionneur].desc` | fait ; plus d'ambiguïté |
| T2-05 | `HOME_VOICE.1` | voix seulement (virgule) ; voir section 3 ; question au propriétaire ouverte |
| T2-06 | « 3,0 m » dit | fait : « jusqu'à 3 mètres » ; aucune autre valeur touchée (« 2,6 mètres », « 4,5 mètres » intacts) |
| T2-07 | « CSA B335 » dit | fait : « La norme CSA bé 335 prévoit… » |
| T2-08 | `DEMO_VOICE.toGood` | fait |
| T2-09 | surcharge lesson.1 | fait ; concorde avec `stops.2` ; fait juste (roues arrière directrices) |
| T2-10 | `RULES.slope_empty.why` | fait ; conforme à la source |
| T2-11 | `RULES.collision_truck.why` | fait ; « à la bonne hauteur » reste vague (T3-12) |
| T2-12 | `RULES.inspection_false.why` | fait |
| T2-13 | propane steps.1.why | fait, mais **défaut créé** : le « pourquoi » est devenu une consigne (T3-03) |
| T2-14 | recul lesson.1 | fait |
| T2-15 | base-4 brief | fait |
| T2-16 | double deux-points (6 pièces) | fait pour les 6, mais **défaut créé** dans la plaque : « elle » sans antécédent (T3-01) |
| T2-17 | « Touchez le bouton Prêt à rouler. » | fait |
| T2-18 | Levage d | fait |
| T2-19 | `GOLDEN_LIST.8` | fait |
| T2-20 | extincteur | fait |
| T2-21 | 4 résumés | fait ; le 5ᵉ (`DEMOS[remorque].summary`) reste nominal (T3-07) |
| T2-22 | chaînes, fourches | fait |
| T2-23 | « au neutre » | fait (3 lignes) |
| T2-24 | rallonges 150 % / 60 % | fait, valeurs gardées |
| T2-25 | `QUIZ.29.e` | fait |
| T2-26 | levier-incl | fait (« triangle de stabilité ») |
| T2-27 | `QUIZ.7.e` | fait |
| T2-28 | Propane r | fait |
| T2-29 | renversement e | fait |
| T2-30 | « loin des montants » | fait |
| T2-31 | `ped_speed` | fait (« à 4 km/h au plus » ; seuil du simulateur 4,2 km/h) |
| T2-32 | `RULES.tip.why` | fait |
| T2-33 | pilote, fin de mission | fait (`texte16`, `texte42`) |
| T2-34 | graphie des nombres | fait (« les 2 lisses ») |
| — | `RULES.cone.why` | fait ; raison juste |
| — | `QUIZ.13.e` (phrase longue coupée) | **défaut créé** : cataphore (T3-02) |

### Points demandés

- **Légendes corrigées (captures Playwright, 1366 × 768, Nuit, Classique, Claire)** : les deux légendes disent ce que l'image
  montre. Quai : retenue n° 1 jaune accrochée au pare-chocs, cale jaune derrière la roue, niveleur posé et voyant vert à la fin
  de l'animation (le rouge et le niveleur levé au début : la légende décrit l'état final, ce qui convient). Levage : longe en
  pointillé, harnais, ancrage, garde-corps, verrouillage au tablier. **Barrières B3-5 et B3-6 levées.**
- **« perd la direction »** : juste et cohérent. Lecteur 2 : en surcharge, le centre de gravité passe devant l'essieu avant, les
  roues arrière (directrices) décollent ; les roues avant, motrices et freinées, restent au sol. La phrase colle à l'arrêt sur
  image `stops.2`. Aucune source ne disait « perd le freinage » : le retrait est correct.
- **Nouvelles raisons des règles** :
  - `slope_empty` : exact (CNESST, p. 21) ; Lecteur 1 comprend mieux si le lien avec la charge est dit (« comme une charge, la
    partie lourde va du côté du haut »), mais la phrase se comprend.
  - `collision_truck` : raison plausible et neutre ; « à la bonne hauteur » ne dit pas laquelle (T3-12).
  - `cone` : juste et visible (contrepoids qui se déporte) ; cohérent avec Stabilité d et `collision_struct`.
- **Voix (`forVoice`)** :
  - « 3 mètres » : naturel ; l'expression régulière ne touche que « ,0 » suivi d'une unité ; « 2,6 mètres » et « 4,5 mètres »
    restent dits « deux virgule six », ce qui est normal.
  - « CSA bé 335 » : se dit « la norme cé-esse-a bé trois cent trente-cinq » si la voix épelle CSA. Le risque est que la voix lise
    « CSA » comme un mot (ce qui est arrivé à CNESST, d'où « cé-ène-é-esse-esse-té ») : **écouter l'enregistrement** dès qu'il est
    produit (après fusion dans `main`) et, au besoin, écrire « cé-esse-a bé 335 ».
  - Virgules après les noms de choix (« « Je découvre », présente… », « « J'utilise déjà », commence… ») : la pause aide à entendre
    un nom, mais une virgule entre le sujet et le verbe s'entend comme une hésitation. C'est une rustine acceptable en attendant le
    propriétaire ; la solution durable reste « Le parcours « Je découvre » présente… » (affichage et voix).

## 3. Barrières

| Barrière | Constat | État |
|---|---|---|
| 1 Valeurs et lois | `git diff f41c165 HEAD` : aucun nombre changé. Seul changement de formulation sur une valeur : « à **environ** 4 km/h au plus » → « à 4 km/h au plus » (valeur gardée ; seuil du simulateur 4,2 km/h, `rules.js` l. 221). Références : `QUIZ.7.e` LSST développée ; Cadre légal p.a « veille à l'application » → « fait appliquer » (même sens) ; surcharge : un fait non sourcé retiré. Revérifiés dans les sources : RSST 256.1, 256.2 (16 ans), 256.3 (pratique d'abord hors de la zone des opérations courantes, `QUIZ.8.e` conforme), CSTC 2.15.10, LSST 49, 51, 186, CSA B335 (perfectionnement au moins tous les trois ans, CNESST p. 5). | **aucune** ; à sourcer : 4 km/h, 10 à 15 cm, 3 longueurs (anciens) ; « arrêt » / « suspension » (LSST 186, B4) |
| 2 Termes du métier | mât, tablier, dosseret, contrepoids, vérin, niveleur, retenue de remorque, positionneur, longeron, lisse, chandelle, longe, capacité résiduelle : gardés ; « au neutre » remplace « au point mort » (terme juste pour un levier). | aucune |
| 3 Texte ≠ image | Quai et remorque, Levage de personnes : conformes (captures, trois apparences). | **aucune** (B3-5 et B3-6 levées) |
| 4 Clés de narration | `npm run --silent narration-texts > /dev/null` : sortie 0, 307 phrases (D14). | aucune |
| 4 Consignes du propriétaire (CLAUDE.md) | Titres = bon geste ; libellés d'écart sans reproche (D17, D20) ; loi 101 ; vouvoiement et impératif ; touches nommées (D19) ; « Ne… jamais » réservé aux interdictions absolues. Écart mineur : `THEORY[Centre de gravité].img` met une consigne dans une légende (« Les légendes d'images expliquent ce que l'image montre ») — finition T3-15. | aucune |

## 4. Problèmes restants

### Bloquants (ils retiennent B1, B5 ou B6 à 9 ; textes dits ou défauts créés par le tour 2)

| Id | Où | Texte actuel | Problème (règle) | Réécriture proposée |
|---|---|---|---|---|
| T3-01 | `parts.js:PARTS[plaque].desc` (dit) | … ce chariot peut lever 2 000 kg jusqu'à 3,0 m. Au-delà, elle baisse à 1 200 kg. | B1, B6 : « elle » sans antécédent (défaut créé par T2-16). | … ce chariot peut lever 2 000 kg jusqu'à 3,0 m. Au-delà de cette hauteur, sa capacité baisse à 1 200 kg. |
| T3-02 | `data.js:QUIZ.13.e` | Pour la déposer sur une lisse à 3,0 m, vous devez lever la palette un peu plus haut. | B1 : cataphore, il faut relire (défaut créé). | Pour déposer la palette sur une lisse à 3,0 m, vous devez la lever un peu plus haut. |
| T3-03 | `procedures.js:PROCEDURES[propane].steps.1.why` | Avant de descendre du chariot, vérifiez qu'il est immobile et sans charge levée. | B5 : le « pourquoi » est une consigne sans raison (défaut créé par T2-13). | Une charge levée peut descendre seule, et un chariot sans frein peut rouler. Vous travaillez ensuite à l'arrière du chariot, à pied. |
| T3-04 | `parts.js:PARTS[roues-ar\|mat\|protege\|pedale-approche\|alarme\|point-bleu].safety` (dits) | Bonne pratique : le chariot tourne très court, et l'arrière se déporte… (etc.) | B2, B5 : « Bonne pratique : » annonce un geste et la voix dit un fait ; le geste vient après. | Ouvrir par le geste, la raison ensuite. Ex. roues-ar : « Avant de tourner, regardez de chaque côté du chariot. Le chariot tourne très court, et l'arrière se déporte vers l'extérieur du virage. » ; alarme : « En marche arrière, regardez toujours dans le sens du déplacement. L'alarme de recul avertit les piétons, mais elle ne vous montre pas le piéton. » ; point-bleu : « Gardez votre regard dans le sens du déplacement. Le point bleu avertit les piétons ; il ne vous les montre pas. » ; pedale-approche : « Repérez bien chaque pédale avant de rouler. Enfoncée à fond, cette pédale freine aussi le chariot. » ; protege : « Attachez votre ceinture et gardez les mains, les bras et la tête sous le toit. Le toit vous protège seulement si vous restez dans le poste de conduite. … » ; mat : voir T3-05. |
| T3-05 | `parts.js:PARTS[mat].safety` (dit) | Le mât crée un angle mort devant vous. Penchez-vous pour regarder de chaque côté. Gardez la tête, les bras et les mains à l'intérieur du poste de conduite. | B5, B6 : deux consignes qui semblent contraires à l'oreille. | Regardez de chaque côté du mât en vous penchant légèrement, sans sortir la tête du poste de conduite. Le mât crée un angle mort devant vous. Si la charge bloque votre vue, circulez en marche arrière. |
| T3-06 | `rules.js:RULES.trailer_moved.why` | Dans une remorque non retenue, chaque freinage du chariot pousse la remorque vers l'avant. L'espace entre le quai et la remorque augmente. | B5 : aucun geste (demande 157, gabarit du bilan). | … L'espace entre le quai et la remorque augmente. Engagez la retenue de remorque avant d'entrer, et freinez en douceur dans la remorque. |
| T3-07 | `demos.js:DEMOS[remorque].summary` | Remorque non immobilisée : le camion démarre pendant que le chariot entre. | B1 : seul résumé nominal (oubli de T2-21). | La remorque n'est pas retenue, et le camion démarre pendant que le chariot entre. |

### Finition

| Id | Où | Texte actuel | Problème (règle) | Réécriture proposée |
|---|---|---|---|---|
| T3-08 | `data.js:THEORY[Cadre légal (Québec)].p.a`, `QUIZ.7.e` | … peuvent ordonner l'arrêt des travaux (LSST, art. 186). / peuvent arrêter les travaux… | B4, Lecteur 2 : l'article dit « suspension des travaux ». | … ses inspecteurs peuvent **ordonner la suspension des travaux** (LSST, art. 186). / … peuvent suspendre les travaux en cas de danger (LSST, art. 186). |
| T3-09 | `rules.js:RULES.slope_empty.label` | À vide : fourches vers le haut | B6 : se lit comme une consigne (c'est l'écart). | À vide : fourches du côté du haut de la pente |
| T3-10 | `parts.js:PARTS[positionneur].safety` (dit) | Un accessoire réduit la capacité du chariot. Consultez alors sa plaque de capacité. | B6 : « sa » ambigu. | Un accessoire réduit la capacité du chariot. Consultez alors la plaque de capacité modifiée. (terme de `THEORY[Charges spéciales].p.c`) |
| T3-11 | `parts.js:PARTS[marchepied\|dosseret\|inverseur].safety` (dits) | … sans sauter. / Gardez toujours le dosseret en place. / Changez de sens seulement lorsque le chariot est à l'arrêt complet. | B5 : consigne sans raison. | … sans sauter : un saut peut causer une chute ou une blessure à la cheville. / … Sans dosseret, une charge peut tomber vers vous. / … Un changement de sens en roulant secoue la charge et use la transmission. |
| T3-12 | `rules.js:RULES.collision_truck.why` | … avec les fourches à la bonne hauteur. | B5, B6 : hauteur non dite. | Approchez le camion lentement, fourches un peu au-dessus du plateau. |
| T3-13 | `procedures.js:PROCEDURES[levage].steps.8.why` | Une personne ne quitte jamais une plateforme en hauteur, ni vers une échelle ni vers un palier. | B5 : règle sans raison. | … En passant d'une plateforme à une échelle ou à un palier, la personne n'est plus retenue par le garde-corps ni par le harnais. |
| T3-14 | 10 cm et 10 à 15 cm | « à environ 10 cm du sol » (`EXERCISES[base-1]`, `[base-4]`, `exercises.js:L61`, `pilote.js` texte6 à 8) | B5, Lecteur 2 : deux chiffres pour une même règle (grille : « les chiffres concordent »). | « entre 10 et 15 cm du sol » partout (valeur déjà dans les fiches ; aucune valeur nouvelle). |
| T3-15 | `data.js:THEORY[Centre de gravité].img` | … c'est l'axe de basculement. Circulez donc avec une charge basse et le mât incliné vers l'arrière. | B2 et CLAUDE.md (la légende explique l'image) : consigne dans la légende, « donc » sans lien. | … c'est l'axe de basculement. Quand la charge monte, le centre de gravité s'éloigne du sol et le chariot devient moins stable. |
| T3-16 | `cab-mouse.js:L16` | L'accélérateur garde le moteur haut. | B4 : familier. | L'accélérateur garde un régime moteur élevé. |
| T3-17 | `data.js:QUIZ.10.e` | … c'est la seule façon de profiter de la protection du toit. | B3 : registre. | Restez attaché dans le poste de conduite : le toit vous protège seulement à cet endroit. |
| T3-18 | `exercises.js:EXERCISES[planchers].brief` | Le sol penché déplace le centre de gravité : surveillez le triangle de stabilité. | B6 : formule floue. | Sur ce sol, le centre de gravité se déplace d'un côté à l'autre : surveillez le triangle de stabilité. |
| T3-19 | `course.js:HOME_VOICE.0` (texte dicté, demande 142) | des mises en situation : des situations à risque… | B2 : écho. Texte dicté : au propriétaire. | Elle propose ensuite des situations à risque et les bonnes pratiques à adopter. |
| T3-20 | `procedures.js:PROCEDURES[batterie].steps.7.why`, `steps.1.why` | Cette vérification confirme le début de la recharge. / Le chariot ne doit pas bouger pendant la recharge. | B3, Lecteur 1 : évident. | Un chargeur mal branché ne recharge pas, et le chariot tombe en panne pendant le quart. / Un chariot qui bouge peut arracher le câble de recharge. |
| T3-21 | sources (Lecteur 2) | 4 km/h près d'un piéton ; 10 à 15 cm ; 3 longueurs de chariot | Valeurs anciennes absentes de `docs/sources/` et de `verifs-valeurs`. | Les ajouter à `verifs-valeurs-2026-12-12.md` avec leur source (ou noter « réglage du simulateur » pour 4 km/h). |
| T3-22 | voix « CSA bé 335 » | — | B6 : rendu à écouter. | Écouter le MP3 produit après la fusion ; si « CSA » est lu comme un mot, écrire « cé-esse-a bé 335 » dans `forVoice`. |
| T3-23 | `tools/qualite/extraire.mjs` | fragments tronqués (`data.js:L193`, `L212`, `L257`, `parts.js:L129`) | Outil : doublons partiels comptés dans A. | Ignorer les chaînes coupées à l'apostrophe (ou dédoublonner par préfixe). |

## 5. Bilan

- **A 35,6 / 40 ; B 54 / 60 (B1 9, B2 9, B3 9, B4 9, B5 9, B6 9) ; total 89,6 / 100.**
- **Cible non atteinte, à 0,4 point** : il manque un critère B à 10. Aucun critère sous 8. **Aucune barrière** (les deux
  barrières d'image du tour 2 sont levées, vérifiées sur captures).
- Bloquants : **7** (T3-01 à T3-07), dont 3 défauts créés par les corrections du tour 2 (T3-01, T3-02, T3-03). Finition : **16** (T3-08 à T3-23).
- Gain attendu : T3-01, T3-02, T3-07 → B1 à 10 ; T3-03 à T3-06 → B5 à 10 ; T3-01, T3-05 → B6 à 10. B ≈ 57, total ≈ 92,6.
- Lecteur 1 : comprend presque tout du premier coup ; il bute sur la plaque (« elle »), sur le mât (se pencher / rester dedans)
  et, à l'accueil, sur « Je découvre, présente ». Rien de condescendant dans les fiches ; deux « pourquoi » évidents dans la Révision.
- Lecteur 2 : références légales exactes sauf « arrêt » pour « suspension » (LSST 186) ; trois valeurs anciennes à sourcer ;
  la raison technique manque encore à une dizaine de consignes secondaires (pièces, bilans, Révision).
- Le processus prévoit trois tours : la direction tranche. Recommandation : corriger les 7 bloquants (courts, sans valeur ni
  référence touchée), puis faire vérifier ces seuls points ; un quatrième tour complet n'est pas nécessaire.
- Points pour le propriétaire : accueil (T2-05, T3-19, texte dicté, demande 142) ; « Suis-je prêt ? » (épicène).
