# Revue linguistique et ordre d'importance : formation CHARIOT ÉLÉVATEUR (demande 264)

Dépôt : /home/user/mathieuocp/chariotelevateur (lecture seule, aucun fichier modifié). Texte lu : `docs/textes-formation.md`
(v. 1.99.65, tout le texte, dans l'ordre du parcours) et les sources `src/*.js` (v. 1.99.67). Attention : des modifications
non validées d'un autre agent sont en cours dans `src/course.js` (objectifs des 4 sections). `docs/textes-formation.md` est
en retard sur le code (ex. : `synthActs` met maintenant le quiz en premier) : relancer `npm run textes` après la série.

## Résumé (10 lignes)

1. Le texte est propre, au bon ton (vous, impératif, raison technique). Environ 30 corrections de phrases, surtout de petites : redites, « donc » mal placés, deux idées sans lien dans un même point, un pronom ambigu.
2. Ordre : les sections et les films commencent déjà par le plus grave (renversement latéral, puis heurt d'un piéton). C'est le bon ordre d'après la CNESST (dc600, p. 7, 9 et 11 du fichier).
3. À l'intérieur des fiches, l'ordre ne suit pas le risque. Circulation et piétons commence par la hauteur de la charge, pas par les piétons. Propane et batteries commence par le changement de bouteille, pas par le monoxyde de carbone. Cadre légal commence par les pouvoirs de la CNESST, pas par la formation et la ceinture.
4. Pièces : la Vue d'ensemble commence par le Châssis (pièce non clé). Proposé : Contrepoids, puis Roues arrière et Roues avant. Dans Poste de conduite, mettre la Ceinture et le Protège-conducteur en premier.
5. Règles d'or : l'ordre suit la journée (inspection d'abord). Proposé : la ceinture et le virage lent en tête, l'inspection et le stationnement à la fin. On peut aussi garder l'ordre de la journée : au formateur de choisir.
6. Films : proposé 1, 2, 5, 6, puis 4 et 3. On regroupe ainsi les deux heurts de piéton, puis le quai (accident mortel décrit dans la source).
7. Les quiz sont tirés au hasard : leur ordre n'a pas d'importance. Les défis suivent la difficulté : on garde cet ordre.
8. Incohérences : la légende des Charges spéciales n'est pas dans l'ordre des points. Le CO n'a pas d'image. Une fiche dit que le chariot « s'éclaire » et une autre qu'il « s'allume ». Les questions 13 et 14 renvoient à une fiche qui ne parle pas du centre de charge. Le sous-titre « Risque » des films 2 et 5 ne nomme pas le risque (heurt).
9. Sans source dans docs/sources : « 10 à 15 cm » (déjà signalé par qualite/verifs-valeurs), « en moins d'une seconde » et « le propane est plus lourd que l'air ».
10. Pour les quatre formations : même principe d'ordre (cadre légal, puis le risque mortel n° 1, puis les personnes autour, puis le reste) dans les vignettes, les films, les règles d'or et les catégories de pièces.

Sources de gravité utilisées (citées plus bas par leur abréviation) :
- **PAT** = *Prévention au travail*, hiver 2014-2015, dossier chariots élévateurs (`docs/sources/dc600_202_144web.txt`, pages
  du fichier) : p. 7 « de deux à trois décès par année au Québec » ; p. 11 « renversement latéral, principale cause de décès
  associée à l'utilisation de chariots élévateurs au Québec » (causes : vitesse, arrêts brusques, virages avec fourches hautes,
  sols, pentes) ; p. 9 « le heurt de piétons est la seconde cause d'accident mortel la plus fréquente » ; p. 11 accident du
  10 février 2011 (semi-remorque avancée, chariot tombé du quai, cariste écrasé) ; p. 8 intoxication au CO (2007) ; p. 12 chute
  de 3,6 m d'un travailleur levé sans harnais ; p. 12 et 15 ceinture / renversement (accident de « Guillaume »).
- **PRNO** = CNESST, *Pour ne rien oublier concernant la sécurité des chariots élévateurs* (`securite-des-chariots-elevateurs.txt`).

---

## A. Ordre proposé, liste par liste

### A1. Vignettes de la Sécurité (ordre des thèmes)

Le propriétaire juge l'ordre des titres correct. On le garde par défaut. Voici quand même une proposition, à valider.

| Ordre actuel | Ordre proposé | Justification |
|---|---|---|
| 1 Cadre légal | 1 Cadre légal | En tête pour la pédagogie : le cadre d'abord (à garder dans les 4 formations). |
| 2 Stabilité | 2 Stabilité | Renversement latéral = 1re cause de décès (PAT p. 11). |
| 3 Centre de gravité | 3 Centre de gravité | Même risque (charge haute, vitesse en virage). |
| 4 Quai et remorque | 4 **Circulation et piétons** | Heurt de piétons = 2e cause d'accident mortel (PAT p. 9). Aujourd'hui en 8e position. |
| 5 Pentes et rampes | 5 Quai et remorque | Accident mortel décrit (PAT p. 11). |
| 6 Charges spéciales | 6 Pentes et rampes | Facteur de renversement nommé (PAT p. 11). |
| 7 Propane et batteries | 7 Levage de personnes | Chute de hauteur mortelle (PAT p. 12). |
| 8 Circulation et piétons | 8 Charges spéciales | Chute de la charge : aucune statistique dans les sources. |
| 9 Levage de personnes | 9 Propane et batteries | CO, incendie (PAT p. 8) : grave, mais moins fréquent d'après les sources. |

Si l'on change l'ordre, il faut changer aussi la voix de la section 1 (`src/course.js`, `STEPS[0].voice` et `cards`). Elle nomme les vignettes « dans l'ordre affiché » (demande 144).

### A2. Points de chaque fiche de la Sécurité

| Fiche | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Cadre légal | a CNESST et art. 186 ; b formation ; c âge ; d ceinture ; e responsabilités ; f fatigue ; g réévaluation | **b, d**, f, c, e, g, a | L'intro parle de la formation : b doit venir juste après. La ceinture (d) protège le cariste dans un renversement, la 1re cause de décès (PAT p. 11 et 12). L'aptitude (f) touche la sécurité tout de suite. Les pouvoirs de la CNESST (a) sont du contexte : à la fin. **Ne pas reformuler** les renvois RSST, LSST et CSTC : on les déplace avec leur point. |
| Stabilité | a triangle ; b CG dans le triangle ; c sol inégal ; d déport arrière et piétons | a, b, **+ vitesse en virage**, d, c | a et b vont ensemble : on les garde en tête. La fiche ne dit nulle part de ralentir en virage, alors que c'est la 1re cause de renversement (PAT p. 11) et que son « À retenir » le demande. Déplacer ici le point b de Centre de gravité (« 2 fois plus vite, 4 fois plus grande »). d (piétons, 2e cause) passe avant c. |
| Centre de gravité | a hauteur, mât et levée à l'arrêt ; b virage ; c charge trop lourde ou freinage ; d inclinaison du mât ; e zone sous la charge | a1 (hauteur et inclinaison), a2 (« Levez et abaissez seulement à l'arrêt », point séparé), c, d, e | Le point b va dans Stabilité (voir plus haut), ou devient le premier point si on le garde ici. Le point a réunit deux idées : on le coupe en deux. |
| Quai et remorque | a retenue et voyant ; b niveleur ; c freinage dans la remorque ; d chandelle ; e bord du quai | a, **d**, **e**, b, c | La remorque qui part = accident mortel (PAT p. 11) : a reste en tête. d et e sont aussi des chutes (remorque qui bascule, chariot qui tombe du quai). Elles passent avant b et c. |
| Pentes et rampes | a chargé ; b à vide ; c ligne droite ; d stationnement | **c**, a, b, d | Virage ou diagonale dans une pente = renversement latéral (PAT p. 11 : « pentes » ; p. 12 : « ne doit pas prendre la pente de côté »). a et b restent ensemble. |
| Charges spéciales | a charge longue ; b pile ; c accessoire et capacité ; d positionneur | **c**, b, a, d | Un accessoire qui réduit la capacité mène au basculement vers l'avant. Une pile instable mène à la chute de la charge. Le positionneur est un réglage : il va en dernier. Aucune statistique dans les sources : ordre selon la gravité. |
| Propane et batteries | a changer la bouteille ; b CO ; c signes du CO ; d poste de recharge ; e étincelle | **b, c**, a, d, e | L'intro nomme le CO, un gaz toxique. L'intoxication au CO est décrite dans la source (PAT p. 8 et 9). On regroupe ensuite le propane, puis la batterie. |
| Circulation et piétons | a charge basse et vitesse ; b klaxon et priorité ; c plan et zone ; d distance ; e hauteur libre et bras ; f stationnement | **b, c**, a, d, e, f | L'intro dit « protéger les piétons » : les piétons sont la 2e cause de décès (PAT p. 9). Déplacer aussi la phrase « Si la charge bloque votre vue, circulez en marche arrière » de b vers a (vue). |
| Levage de personnes | a circulez seul ; b plateforme ; c harnais ; d restez aux commandes | a, b, c, d (inchangé) | Ordre logique et décroissant. Le harnais (c) répond au risque de chute (PAT p. 12, RSST art. 264 cité par la source). |

### A3. Pièces du chariot (catégories et pièces)

Catégories : ordre actuel Vue d'ensemble, Mât et levage, Poste de conduite, Pédales et commandes, Signalisation et sécurité.
Proposé : **Vue d'ensemble, Poste de conduite, Pédales et commandes, Mât et levage, Signalisation et sécurité.**
La Vue d'ensemble reste en tête pour la pédagogie : la machine fonctionne comme une balance. Le Poste de conduite vient ensuite,
car la ceinture et le toit protègent du renversement (PAT p. 11 et 12 ; RSST art. 256.1). Les commandes servent à garder la
maîtrise. Le Mât et levage protège de la chute de la charge. La signalisation ne fait qu'aider le regard (le texte le dit lui-même).

| Catégorie | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Vue d'ensemble | Châssis, Contrepoids★, Capot, Bouteille de propane, Roues avant, Roues arrière★ | **Contrepoids★, Roues arrière★, Roues avant**, Châssis, Bouteille de propane, Capot | L'exemple du propriétaire. L'intro dit « fonctionne comme une balance dont l'essieu avant serait le pivot ». On commence donc par le contrepoids, puis les roues arrière (direction, déport, piétons), puis les roues avant (le pivot). Le châssis est une définition et n'est pas une pièce clé. |
| Poste de conduite | Protège-conducteur★, Marchepied, Siège, Ceinture★, Volant, Klaxon★, Tableau de bord, Plaque★, Clé | **Ceinture★, Protège-conducteur★, Plaque★, Klaxon★**, Volant, Siège, Marchepied, Tableau de bord, Clé | Les pièces clés d'abord, de la plus vitale à la moins vitale : renversement (PAT p. 11 et 12), puis capacité, puis piétons (PAT p. 9). |
| Pédales et commandes | Accélérateur, Frein★, Approche lente, Inverseur, Frein de stationnement★, Levier de levée★, Levier d'inclinaison★, Levier du positionneur★ | **Frein★, Frein de stationnement★, Levier de levée★, Levier d'inclinaison★**, Accélérateur, Inverseur, Approche lente, Levier du positionneur★ | Arrêter le chariot passe avant le faire avancer. Autre choix à soumettre au formateur : garder l'ordre physique (pédales de droite à gauche, leviers 1, 2, 3), plus facile à repérer dans la cabine. |
| Mât et levage | Mât★, Vérin de levée, Chaînes★, Vérins d'inclinaison, Tablier, Dosseret★, Positionneur, Fourches★ | Mât★, **Fourches★, Chaînes★, Dosseret★**, Vérins d'inclinaison, Vérin de levée, Tablier, Positionneur | Les pièces clés d'abord. Les fourches et les chaînes portent la charge : leur rupture cause la chute de la charge. Le dosseret protège le cariste. |
| Signalisation et sécurité | Gyrophare, Phares, Alarme de recul★, Extincteur, Point bleu | **Alarme de recul★, Point bleu**, Gyrophare, Phares et feux, Extincteur | Recul et piétons = 2e cause de décès (PAT p. 9). L'alarme et le point bleu vont ensemble (leurs bonnes pratiques disent presque la même chose). |
| Inspection (liste) | Fuites, Fourches et chaînes, Pneus, Propane, Plaque ; puis Accès et ceinture, Freins et direction, Levée, Klaxon et feux | Tour visuel : Fourches et chaînes, Plaque, Pneus, Propane, Fuites. Essais : **Freins et direction**, Accès et ceinture, Levée, Klaxon et feux | Les deux temps (tour visuel, puis essais) restent : c'est l'ordre réel du travail (PRNO). À l'intérieur de chaque temps, le plus grave d'abord. À confirmer par le formateur : beaucoup de fiches d'inspection suivent le trajet autour du chariot. |

### A4. Films de la Prévention

| Ordre actuel | Ordre proposé | Justification |
|---|---|---|
| 1 Ralentir avant le virage (renversement) | 1 (inchangé) | 1re cause de décès (PAT p. 11). |
| 2 Ralentir, klaxonner, regarder (piéton) | 2 (inchangé) | 2e cause (PAT p. 9). |
| 3 Charge basse, freinage en douceur | 3 **Regarder dans le sens du déplacement** (ex-5) | Même risque que le film 2 (heurt d'un piéton) : on les regroupe. |
| 4 Respecter la plaque de capacité | 4 **Remorque retenue, voyant vert** (ex-6) | Accident mortel décrit (PAT p. 11). |
| 5 Regarder dans le sens du déplacement | 5 Respecter la plaque (ex-4) | Basculement vers l'avant : pas de statistique. |
| 6 Remorque retenue, voyant vert | 6 Charge basse, freinage en douceur (ex-3) | Chute de la charge : pas de statistique. L'ordre de 5 et 6 est libre. |

Si l'ordre change, il faut aussi changer la numérotation dite par la voix (« Situation 1 : … ») et l'ordre des questions DEMO_QUIZ (aucun effet, car elles sont tirées au hasard).

### A5. Règles d'or

| Actuel | Proposé (risque d'abord) | Justification |
|---|---|---|
| 1 Inspectez | 1 Bouclez votre ceinture | Protège dans la 1re cause de décès (PAT p. 11 et 12 ; RSST art. 256.1). |
| 2 Ceinture | 2 Charge basse, ralentir avant les virages | Prévient la 1re cause (PAT p. 11). |
| 3 Charge basse et virages | 3 Klaxonnez aux intersections, cédez le passage | 2e cause (PAT p. 9). |
| 4 Klaxonnez et piétons | 4 Regardez dans le sens du déplacement | Même risque (heurt d'un piéton). |
| 5 Regardez | 5 Vérifiez que la remorque est retenue | Accident mortel (PAT p. 11). |
| 6 Plaque | 6 Respectez la plaque | Basculement vers l'avant. |
| 7 Pente | 7 Pente : charge du côté du haut | Renversement en pente. |
| 8 Remorque | 8 Circulez seul | Chute ou écrasement du passager. |
| 9 Circulez seul | 9 Inspectez avant chaque quart | Prévention en amont. |
| 10 Stationnez | 10 Stationnez | Fin du quart. |

Autre choix, à soumettre au formateur : garder l'ordre de la journée de travail (inspection, ceinture, conduite, stationnement). Il se défend pour l'enseignement. Il faudrait le dire et l'appliquer de la même façon dans les quatre formations.
Petit écart : seule la règle 9 a des mots en gras (« **Circulez seul** »). Mettre du gras partout, ou nulle part.

### A6. Quiz et exercices

- Quiz : les questions et les réponses sont mélangées (`shuffle`, `src/main.js` l. 3524-3530). Leur ordre n'a donc pas d'importance.
- Défis (ordre affiché par `defiGroups()`) : Débutant (Première palette, Premier palettier, Tourner avec la charge, Reculer et
  tourner), Intermédiaire (Ranger dans l'entrepôt, Gerbage, Camion, Planchers), Avancé (Charge lourde, Quai, Pente, Allée
  étroite). L'ordre suit la difficulté (enseignement explicite) : on le garde. Seule remarque : dans Avancé, mettre Quai
  (accident mortel) avant Charge lourde, si le formateur le veut.

### A7. Ordres à rendre identiques dans les quatre formations

1. Thèmes de la Sécurité : le Cadre légal d'abord, puis le risque mortel n° 1 propre à la machine, puis les personnes autour (piétons, travailleurs), puis le reste par gravité.
2. Dans chaque fiche : le point du plus grave risque d'abord. Les points qui forment un raisonnement (une définition, puis son effet) restent ensemble.
3. Pièces : la vue d'ensemble d'abord, puis ce qui protège l'opérateur, puis les commandes, puis l'organe de levage, puis la signalisation. Les pièces clés avant les autres, dans chaque catégorie.
4. Films et règles d'or : le même principe, et le même choix pour les règles d'or (par le risque ou par la journée de travail).

---

## B. Phrases à corriger ou à retirer

| Lieu | Texte actuel | Proposition | Raison |
|---|---|---|---|
| Accueil (`src/course.js`, texte d'accueil ; textes l. 20) | « Elle propose ensuite des mises en situation : des situations à risque et les bonnes pratiques à adopter. » | « Elle présente ensuite des situations à risque et le bon geste pour chacune. » | Redite « mises en situation : des situations ». |
| Accueil (textes l. 21 et 24) | « … 26 questions, puis les 16 pièces du chariot. » | « … puis les 16 pièces clés du chariot. » | Le chariot a plus de 16 pièces : le test porte sur les 16 pièces clés (`key: true`). |
| Mode classe (textes l. 22) | « Le mode individuel suit la progression de chaque participant. Pour l'activer, touchez le bouton En classe, dans le menu. » | « Pour passer au mode individuel, touchez le bouton En classe, dans le menu. » | « l'activer » est ambigu : on croit que le bouton En classe active le mode classe. |
| Voix du simulateur (l. 31) | « Vous pouvez aussi passer à la conduite libre. Elle garde une trace de votre conduite et présente un bilan à la fin. » | « La conduite libre garde aussi une trace de votre conduite et présente un bilan à la fin. » | On ne sait pas à quoi renvoie « Elle » (le simulateur ou la conduite libre ?). |
| Catalogue (l. 32) | « … cliquer sur une pièce du chariot : elle s'éclaire. » | « … elle s'allume. » | Un terme pour une chose : la voix de la section 2 dit « elle s'allume ». |
| Cadre légal, intro | « La loi exige que les caristes suivent une formation. Cette formation vous apprend à reconnaître… » | « La loi exige que les caristes suivent une formation théorique et pratique. Ce cours en est la partie théorique : il vous apprend à reconnaître les situations à risque. » | « Cette formation » peut désigner la formation exigée par la loi ou ce cours. À valider : la formation dit ailleurs qu'elle complète la pratique. |
| Cadre légal f | « …laissez le chariot à l'arrêt et avisez votre superviseur. » | Pas de changement de texte. Le placer en 3e position (A2). | Ce n'est pas un article de loi, mais une aptitude. Sa place dans le Cadre légal se défend à côté de la responsabilité du cariste (LSST art. 49). |
| Stabilité, intro | « …ses roues arrière dirigent. Il demande donc une conduite douce et des virages lents. » | « …ses roues arrière dirigent et il n'a pas de suspension. Il se renverse plus facilement : conduisez en douceur et tournez lentement. » | Le « donc » ne tient pas : les roues arrière expliquent le déport, pas le besoin de tourner lentement. Source : PAT p. 7 (« bien plus enclins au renversement ») et p. 11 (« n'a pas de suspension »). |
| Stabilité a | « En virage, le chariot réagit donc comme s'il avait une seule roue arrière, au centre. » | « Le chariot réagit donc comme s'il avait une seule roue arrière, au centre. » | L'essieu pivote tout le temps, pas seulement en virage. « En virage » fausse le sens. |
| Centre de gravité a | 4 phrases : hauteur, inclinaison, puis « Levez et abaissez la charge seulement à l'arrêt… » | Couper en deux points : (1) hauteur et inclinaison ; (2) « Levez et abaissez la charge seulement à l'arrêt : en roulant, une charge qui monte rend le chariot moins stable. » | Deux idées dans un même point. |
| Centre de gravité c | « Une charge trop lourde ou un freinage brusque peut soulever l'arrière du chariot. Pour arrêter le chariot sans soulever l'arrière, freinez… » | « Une charge plus lourde que la capacité de la plaque soulève l'arrière du chariot : comparez sa masse à la plaque avant de lever. Un freinage brusque a le même effet : freinez en douceur et de façon régulière. » | Deux causes sont nommées, mais une seule action est donnée. La plaque n'est nommée que dans l'intro (« respecte la capacité »), alors que le film 4 porte sur elle. |
| Quai e | « Si la porte du quai est ouverte et que le quai est vide… » | « Si la porte est ouverte et qu'aucune remorque n'est à quai… » | « quai vide » se comprend mal (vide de quoi ?). La légende dit « Sans remorque ». |
| Quai b | « Observez le niveleur de quai : il doit reposer… » | « Vérifiez que le niveleur de quai repose bien à plat… » | « Vérifiez » est le même verbe qu'aux points a et d : c'est une vérification. |
| Charges spéciales a | « Avant un virage avec une charge large ou longue, vérifiez qu'elle est bien équilibrée. Passez au centre des portes… » | « Prenez une charge longue en son centre : elle reste équilibrée. Passez lentement, en ligne droite, au centre des portes et des allées, loin des montants. » | On vérifie l'équilibre au moment de prendre la charge, pas avant un virage. Le lien avec la phrase suivante manque. Aligné avec l'explication du quiz 22. |
| Charges spéciales d | « …vous aurez souvent besoin du troisième levier… » | « Pour une charge spéciale, réglez l'écartement avec le troisième levier, qui commande le positionneur. » | « aurez souvent besoin » est vague. Le futur est inutile. |
| Propane b | « Coupez le moteur dès que le chariot reste à l'arrêt. » | « Coupez le moteur dès que vous n'utilisez plus le chariot. » | « reste à l'arrêt » laisse croire qu'il faut couper le moteur à chaque arrêt. (Sans valeur dans les sources : ne pas ajouter de durée.) |
| Circulation a | « Gardez la charge basse, le plus bas possible, à environ 10 à 15 cm du sol… » | « Gardez la charge à environ 10 à 15 cm du sol… » | Redite « basse, le plus bas possible ». La même redite se trouve dans l'Analyse du film 3, le défi Camion, Première palette et Tourner avec la charge. Valeur sans source chiffrée (qualite/verifs-valeurs, ligne 85) : à confirmer par le formateur. |
| Circulation b | « …cédez toujours le passage aux piétons. Si la charge bloque votre vue, circulez en marche arrière. » | Déplacer la 2e phrase au point a (vue dégagée). | Elle n'a pas de lien avec le klaxon et la priorité. |
| Circulation d | « …À 12 km/h, un chariot a besoin de 7 à 8 m pour s'arrêter. **Restez dans votre voie** aux intersections… » | Faire de « Restez dans votre voie… » un point à part, ou le retirer (il est déjà dans le quiz 29). | La phrase n'a pas de lien avec la distance de freinage. La valeur de 12 km/h est sourcée (PAT p. 11). |
| Pièce Capot | « Le capot couvre le moteur au propane, sous le siège et derrière celui-ci. » | « Le capot couvre le moteur, sous le siège et derrière lui. » | Lourd. « au propane » est déjà dit à la bouteille. |
| Pièce Capot, bonne pratique | « …Coupez toujours le moteur avant de faire le plein ou de remplacer la bouteille de propane. » | Déplacer cette phrase vers Bouteille de propane, ou la retirer (la bouteille dit déjà « moteur arrêté »). | Elle n'a pas de lien avec le capot. |
| Pièce Roues avant | « …et restent fixes. » | « …et ne pivotent pas. » | « fixes » se comprend comme « ne tournent pas », alors qu'elles roulent. |
| Pièce Mât | « Ce mât triplex à 3 sections… » | « Ce mât à 3 sections (triplex)… » | Redite : triplex veut dire 3 sections. |
| Pièce Positionneur, bonne pratique | « Un accessoire réduit la capacité du chariot. Consultez alors la plaque de capacité modifiée. » | « Le positionneur est un accessoire : il réduit la capacité du chariot. Consultez la plaque de capacité modifiée. » | On ne sait pas à quoi renvoie « alors ». Le lien entre le positionneur et l'accessoire n'est pas dit. |
| Pièce Siège | « Il comporte souvent un capteur de présence. » | Dire à quoi il sert (selon le fabricant), ou retirer la phrase. | La phrase ne dit pas ce que fait le capteur. |
| Pièce Approche lente, bonne pratique | « Repérez bien chaque pédale avant de rouler. Enfoncée à fond, cette pédale freine aussi le chariot. » | Mettre « Enfoncée à fond, elle freine aussi le chariot » dans la description. Garder en bonne pratique « Repérez chaque pédale avant de rouler. » | La 2e phrase décrit la pièce : ce n'est pas une bonne pratique. Les deux phrases n'ont pas de lien. |
| Pièce Contrepoids, bonne pratique | « …En virage, le contrepoids se déporte vers l'extérieur. Avant de tourner, vérifiez… » | Retirer, ou garder seulement dans Roues arrière. | La même idée est déjà dans Roues arrière, Stabilité d et le film 1. |
| Film 1, moments 1 et 7 | « 1. La ceinture n'est pas attachée. » … « 7. La ceinture n'est pas attachée : le cariste sort… » | Moment 7 : « 7. Sans ceinture, le cariste sort de la zone protégée par le toit. » | Répétition mot à mot. |
| Film 1, analyse | « …le chariot peut alors basculer en moins d'une seconde. » (aussi quiz 10) | Retirer « en moins d'une seconde », ou trouver une source. | Sans source dans docs/sources. |
| Film 2, sous-titre Risque | « piéton caché par le palettier » | « heurt d'un piéton (angle mort) » | Le risque doit se nommer avec le mot exact (CLAUDE.md). « Piéton caché » est la cause, pas le risque. |
| Film 5, sous-titre Risque | « piéton derrière le chariot » | « heurt d'un piéton en marche arrière » | Même raison. |
| Film 6, analyse 3 | « Contrôlez ensuite l'état et la capacité du plancher… » | « Vérifiez aussi l'état et la capacité du plancher… » | « ensuite » laisse croire qu'on le fait une fois entré. |
| Quiz 3, explication | « Le propane est inflammable et plus lourd que l'air : il s'accumule au sol. … Serrez le raccord à la main pour éviter de l'endommager. » | Garder la première idée si une source est trouvée. Retirer la dernière phrase, ou la sourcer (manuel du fabricant). | Sans source dans docs/sources. La dernière phrase n'a pas de lien avec la question (détecter une fuite). |
| Quiz 26 | « Un participant de 17 ans a réussi sa formation de cariste. » | « Une recrue de 17 ans a réussi sa formation de cariste. » | « Participant » désigne la personne qui suit ce cours. Le quiz 9 dit déjà « recrue ». |
| Quiz (réponses) | Formes mêlées : groupes nominaux (q. 1, 6, 15) et « Je … » (q. 3, 4, 5, 11) | Garder ce mélange seulement si c'est voulu. Sinon, mettre « Je … » quand la question est « Que faites-vous ? ». | Uniformité de la forme. |
| Visite guidée (l. 915-916) | « Cet instrument sert à la formation. Un vrai chariot de cette taille n'a probablement pas cet instrument. » | « Cet instrument sert à la formation : un chariot réel ne l'a généralement pas. » | « probablement » est flou. Deux phrases pour une seule idée. |
| Visite guidée (l. 911-913) | « Il montre les touches à utiliser. Pour rouler, utilisez les flèches du clavier. » | Conforme si ce n'est que la voix. Vérifier que ces phrases ne s'affichent pas. | Règle « touches seulement dans la voix » (formation pont). Au chariot, la règle est plus souple (demande 70). |
| Défis (Slalom, Manutention au sol, Gerbage, Quai, Reculer et tourner, Premier palettier, Ranger) | « (touche R) », « (V) », « (C) », « (Q) », « (N) », « (K) » dans le texte affiché | Pas d'erreur au chariot : `keyless()` retire ces lettres sur un appareil tactile, et la demande 70 permet de nommer la touche. **Écart avec la formation pont roulant**, qui n'affiche aucun nom de touche. | À trancher pour l'homogénéité des quatre formations. |
| Pupitre et démonstration (l. 943-944) | « Le chariot reste immobile. Un geste à la fois : il lève… » | « Le chariot reste immobile. Il fait un geste à la fois : il lève… » | La phrase sans verbe vient de la langue parlée. La variante clavier (l. 944) dit déjà « Il fait un geste à la fois ». |

---

## C. Incohérences texte / image / voix

| Lieu | Constat | Proposition |
|---|---|---|
| Charges spéciales, légende | La légende suit l'ordre a (charge longue), d (positionneur), b (pile). Le point c (accessoire et capacité) n'a pas d'image. | Mettre les points dans l'ordre de l'image, ou l'inverse. Si l'on adopte l'ordre de A2 (c, b, a, d), revoir l'ordre de la scène. |
| Propane et batteries, légende | L'image montre le propane et la batterie, mais pas le CO. Or l'intro et deux points (b, c) en parlent. | Ajouter une petite scène du CO (moteur coupé, aération), surtout si le CO passe en tête. |
| Stabilité | Le « À retenir » dit « Tournez lentement… ». Aucun point ne parle de la vitesse en virage : elle est dans Centre de gravité b. | Déplacer le point (A2). La légende de Stabilité montre déjà le virage brusque qui fait sortir le CG du triangle. |
| Voix de la section 1 | La voix nomme les vignettes dans l'ordre affiché (demande 144). | Si l'ordre change (A1), changer la voix et les `cards` dans le même commit. |
| Voix de la Révision | `docs/textes-formation.md` (v. 1.99.65) dit « La première consiste à remettre des étapes en ordre ». Le code (v. 1.99.67) dit « La première est un quiz ». | Relancer `npm run textes` et vérifier que l'ordre des activités affichées est celui de la voix. |
| Quiz 13 et 14 | Ils renvoient à la fiche « Centre de gravité », qui ne parle ni du centre de charge (600 mm) ni de la capacité en hauteur. | Les rattacher au film 4 ou à la pièce Plaque de capacité. Autre choix : ajouter le centre de charge au point c de Centre de gravité. |
| Quiz 18 et 25 | Ils renvoient au Cadre légal. Le lien est faible (inspection, défectuosité). | Acceptable : le point e parle de signaler une défectuosité. |
| Quiz 11 | L'explication ajoute « appuyez les pieds au plancher ». Ce geste n'est ni dans la pièce Protège-conducteur ni dans le film 1. | Ajouter le même geste aux deux endroits, ou le retirer de l'explication. |
| Catalogue (voix et écran) | La voix dit « elle s'allume ». Le texte du catalogue dit « elle s'éclaire ». | Un seul verbe : « s'allume ». |
| Inspection et pièces | La liste d'inspection met « Accès, siège et ceinture » dans les essais. La pièce Ceinture dit « Attachez toujours votre ceinture ». | Cohérent. Rien à faire. |
| Films 2 et 5 | L'écran affiche « Risque : piéton caché… ». La voix et l'analyse parlent du heurt. | Nommer le risque « heurt d'un piéton » (B). |

Rien n'a été modifié dans le dépôt. Les fichiers déjà modifiés (`src/course.js`, `src/main.js`, etc.) le sont par un autre agent.
