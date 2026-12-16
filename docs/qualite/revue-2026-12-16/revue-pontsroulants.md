# Revue linguistique et ordre d'importance — formation PONT ROULANT (demande 264)

Dépôt : `/home/user/pontsroulants` (lecture seule, aucun fichier modifié). Textes lus dans `src/data.js`, `src/demos.js`,
`src/exercises.js`, `src/rules.js`, `src/tour.js`, `src/pilote.js`, `src/illustrations.js`, `index.html`, dans l'ordre du
participant (accueil → Sécurité → Le pont roulant → Prévention → Révision → Simulateur). Note : `docs/textes-formation.md`
est en retard sur `src/data.js` (ex. objectifs des sections) ; la revue suit `src/`.

## Résumé (10 lignes)

1. Titres et ordre des sections : à garder. Le travail porte sur l'ordre **dans** chaque liste.
2. Sécurité : garder « Loi » en tête, puis monter **Personnes** au 2e rang (chute de la charge = 1er risque, a5 p. 10 ; RSST 255, 6°), puis l'ordre d'un levage : Inspection, Capacité, Élingage, Équilibre, Balancement, Signaux, Énergie.
3. Dans les fiches : 7 sur 9 gagnent à être réordonnées (ex. Capacité : « trouvez le poids » d'abord, *Gréage et levage* p. 6 : « la toute première précaution »).
4. Trois points sont mal placés : câble guide et « marchez à côté » (dans Balancement), « fin du quart » (dans Énergie). Ils vont dans Personnes. En échange, « transportez bas » passe dans Balancement. Les étiquettes du quiz font déjà ce rangement.
5. Pièces : ne pas commencer par la structure. Ordre proposé : Vue d'ensemble, Commandes et sécurité (arrêt d'urgence d'abord), Crochet et palan (crochet, linguet, câble d'abord), Accessoires, Structure.
6. Films : 1. Personnes, 2. Câble guide, 3. Fin de course, 4. Angle, 5. Centrage, 6. Ralentir (ordre des fiches, personnes d'abord).
7. Règles d'or : les règles « personnes » d'abord (RSST 255, 5° à 7°). Il manque le **cadenassage** (seul thème de la Sécurité absent). Proposition : fondre le klaxon dans la règle 1 pour lui faire une place.
8. Inspection du simulateur : prendre l'ordre de la fiche et de son image (visuel, puis essais à vide). Aujourd'hui, les trois ordres diffèrent.
9. Incohérences texte, image et voix : 11, dont la légende des signaux (ordre ≠ dessin), le sectionneur (« ouvrir », « couper » ou « Arrêt »), 4° ou 6° pour le balancement, et le butoir renvoyé à la fiche Inspection.
10. À rendre commun aux quatre formations : « Loi » en tête ; la zone des personnes juste après ; l'inspection avant les gestes de levage. Le camion-grue met l'inspection en dernier ; le chariot met Circulation au 8e rang.

**Sources utilisées** (dossier `/home/user/mathieuocp/chariotelevateur/docs/sources/`) :
- [a5] `a5-appareils_levage_2024_0.txt`, ASFETM / ASP Construction, « Les appareils de levage », diapo 10 : « Pont roulant — principaux facteurs de risques : chute de charge, fausse manœuvre, heurter / coincer une personne, opération sur camion à plateforme, mauvais fonctionnement, bris élingue et/ou accessoire de levage ». Moyens : formation, inspection, analyse de la charge, angle d'élingage, positionnement.
- [a4] `a4_carrefoursst_mcq.txt`, H. Bernard (CNESST), « Le pont roulant et ses accessoires » : statistiques des accidents (p. 9 : 128 à 191 accidents par an, 2019 à 2023, appareils à charges suspendues, sans répartition par cause) ; accidents types : entretien (p. 11, pont heurté par un 2e pont), charge qui pivote et se décroche (p. 13), chute de la charge après un élingage inadéquat (p. 15 et 16) ; bonnes pratiques (p. 18 à 21 : formation, inspection, klaxon, poids, angle ≥ 45°, glissement en panier, coincement, protections, « interdiction de laisser une charge suspendue sans surveillance »).
- [G] `guide-greage-levage.txt`, CNESST, *Gréage et levage – Guide de sécurité* : p. 6 (« la toute première précaution […] déterminer le poids de la charge » ; risques courants : CMU inconnue, accessoires défectueux, équipement dangereux) ; p. 108 (palans et ponts roulants : liste d'inspection et de conduite).
- [R] `RSST-S-2.1-r13.txt` : art. 254, 254.1, **255** (1° élingage vérifié, 2° levage vertical, 4° câbles de guidage, 5° jamais sans surveillance avec une charge suspendue, 6° éviter les charges au-dessus des personnes, 7° personne sur la charge, le crochet ou l'élingue, 8° linguet), 195 à 207.
- **Aucune source ne classe les causes par fréquence.** L'ordre proposé suit la gravité (chute de charge sur une personne d'abord), l'ordre des risques de [a5], puis la chronologie d'un levage. Aucune statistique n'est inventée.

---

## A. Ordre proposé, liste par liste

### A1. Thèmes de la section Sécurité (`src/data.js` l. 18-19 et 62-169 ; voix l. 16)

| Rang | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| 1 | Loi | **Loi** (garder) | Raison pédagogique : le cadre légal d'abord, comme dans les quatre formations ; RSST 254.1 |
| 2 | Capacité | **Personnes** | Le 1er facteur de risque est la chute de la charge [a5 diapo 10]. La zone libre sous la charge protège quelle que soit la cause [R 255, 6° et 7°] |
| 3 | Élingage | **Inspection** | Se fait avant tout levage ; elle prévient le « mauvais fonctionnement » et le « bris d'élingue » [a5] ; 2e bonne pratique de [a4 p. 18], après la formation |
| 4 | Équilibre | **Capacité** | « La toute première précaution » d'un levage [G p. 6] |
| 5 | Balancement | **Élingage** | Bris d'élingue [a5] ; accident type de chute de la charge [a4 p. 15-16] |
| 6 | Personnes | **Équilibre** | Charge qui pivote et se décroche [a4 p. 13] ; RSST 255, 2° |
| 7 | Signaux | **Balancement** | Heurter / coincer une personne [a5] ; souvent moins grave qu'une chute de la charge |
| 8 | Inspection | **Signaux** | « Fausse manœuvre » [a5] |
| 9 | Énergie | **Énergie** (garder en dernier) | Accident grave [a4 p. 11], mais il touche l'entretien, rarement le pontier. Le cadenassage clôt la section, comme au chariot |

Autre ordre possible (moins de changement) : garder l'ordre actuel et seulement monter Personnes au 2e rang. À changer en même temps : la voix de la section (l. 16 : « Les cinq premières vignettes sont… »), `cards` (l. 18-19), `HOME_MARKS` n'est pas touché.

### A2. Points de chaque fiche (p[0] = 1er point ; d = risque, reste en tête)

| Fiche | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Loi (l. 66-72) | 1 CNESST · 2 formateur · 3 « vous apprenez à vérifier » · 4 CSA B167 · 5 règles de l'employeur | **2 · 3 · 5 · 4 · 1** | Obligation de la personne d'abord (formation : RSST 254.1 ; vérifier), puis les règles qui s'appliquent dans l'atelier ; l'organisme qui fait respecter la loi en dernier (contexte, pas un geste) |
| Capacité (l. 78-84) | 1 plaque · 2 accessoires · 3 étiquette de l'élingue · 4 trouver le poids · 5 limiteur | **4 · 1 · 2 · 5 · 3** | [G p. 6] : déterminer le poids, puis la capacité ; le poids des accessoires compte [G p. 7] ; le limiteur prolonge le point 4 ; l'étiquette de l'élingue revient dans Élingage |
| Élingage (l. 90-96) | 1 angle 45°/60° · 2 facteurs · 3 type d'élingage · 4 protections · 5 sans nœud, abîmée = hors service | **1 · 2 · 5 · 4 · 3** | Angle d'abord [a4 p. 19 ; D1] ; élingue abîmée = bris [a5] ; protections [a4 p. 20] ; type d'élingage (calcul) en dernier |
| Équilibre (l. 102-107) | 1 centre de gravité · 2 levée d'essai · 3 à la verticale · 4 fond du crochet + linguet | **1 + 3 fondus · 4 · 2** | Ordre du geste : centrer, accrocher, faire la levée d'essai [G p. 108 : « placer l'appareil directement au-dessus », « bien asseoir l'anneau dans la gorge du crochet »] ; RSST 255, 2° et 8° |
| Balancement (l. 113-119) | 1 vitesse lente · 2 arrêter le balancement · 3 élingueur + câble guide · 4 arrêt avant changement de sens · 5 marchez à côté | **1 · 4 · 2 · (transport bas, venu de Personnes)** ; **3 et 5 vont dans Personnes** | 3 et 5 parlent de la position des personnes, pas du démarrage (titre « Démarrer et arrêter en douceur ») ; [G p. 108] « éviter les démarrages, les arrêts et les changements de direction brusques » |
| Personnes (l. 125-131) | 1 klaxon + à côté · 2 cônes · 3 transport bas · 4 restez au poste · 5 ne montez jamais | **1 (règle d'abord, klaxon ensuite) · 5 · 4 (+ fin du quart, venue d'Énergie) · câble guide (venu de Balancement) · marchez à côté (venu de Balancement) · 2** | RSST 255, 6° (à côté), 7° (jamais sur le crochet), 5° (jamais sans surveillance), 4° (câbles de guidage) ; coincement [a4 p. 20 ; a5] ; balisage en dernier. Si six points sont de trop : fondre « marchez à côté » avec le câble guide (« Tenez-vous à côté de la charge, jamais entre la charge et un obstacle »). |
| Signaux (l. 138-141) | 1 signaleur · 2 normalisés, lui seul · 3 arrêt d'urgence (toute personne) · 4 signal flou | **garder** | Ordre logique : qui → « lui seul » → « sauf l'arrêt d'urgence » → en cas de doute. L'arrêt d'urgence ne peut pas passer en tête sans casser l'opposition « lui seul / toute personne » |
| Inspection (l. 149-153) | 1 visuel · 2 essais à vide · 3 rôle de la fin de course · 4 défaut = hors service · 5 inspection périodique | **1 · 2 · 4 · 3 · 5** | Le geste qui protège le plus suit l'inspection [G p. 6 : « Équipement dangereux – ne doit pas s'en servir avant d'avoir signalé »] ; l'explication de la fin de course après |
| Énergie (l. 161-165) | 1 cadenassez · 2 sectionneur + cadenas · 3 monter sur le pont · 4 courant coupé · 5 fin du quart | **1 · 2 · 3 · 4** ; **5 va dans Personnes (point 4)** | Le point 5 répète « déposez la charge avant de partir » (Personnes p. 4) ; il n'est pas un cadenassage |

Attention technique (partie C) : les dessins s'allument par numéro de point (`H([k], …)` dans `src/illustrations.js`, l. 88-249 ; `data-pt` dans `src/main.js` l. 45-46). Tout changement d'ordre demande de renuméroter ces `k` et les scènes `pr-*`.

### A3. Pièces du pont roulant (`src/data.js` l. 185-215)

Réponse à l'exemple du propriétaire : la liste ne commence pas par une pièce « contrepoids ». Elle commence par la **Structure** (chemin de roulement, poutres, sommiers, galets). Ce sont les pièces que le pontier touche le moins et qui protègent le moins directement.

| Catégorie | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Catégories | Vue d'ensemble · Structure · Chariot et palan · Commandes et sécurité · Accessoires | **Vue d'ensemble · Commandes et sécurité · Chariot et palan · Accessoires de levage · Structure** | Le pontier agit d'abord par la boîte de commande (arrêt d'urgence, plaque) [G p. 108, 1er point d'inspection : les commandes] ; la chute de la charge passe par le crochet, le câble et les élingues [a5] ; la structure en dernier |
| Vue d'ensemble | pont · chemin de roulement | **pont** seul ; le chemin de roulement va dans Structure | Le chemin de roulement est une pièce de structure (pièce non étoilée dans la vue d'ensemble) |
| Commandes et sécurité | boîte · arrêt d'urgence · sectionneur · plaque · klaxon · gyrophare · feston · barres collectrices | **arrêt d'urgence · boîte de commande · marques de direction (venues de Structure) · plaque · klaxon · sectionneur · barres collectrices · gyrophare · feston** | L'arrêt d'urgence coupe tout ; les marques de direction préviennent la « fausse manœuvre » [a5] et vont avec les boutons ; la plaque : [G p. 6] ; les barres (électrisation) avant les pièces sans risque direct |
| Chariot et palan | chariot · palan · tambour · câble · bloc-crochet · crochet · linguet · fin de course | **crochet · linguet · câble de levage · fin de course · palan (frein) · tambour · bloc-crochet · chariot** | Crochet et linguet : RSST 255, 8° ; câble : 1er point d'inspection du levage [G p. 108] ; le chariot (déplacement) en dernier. On peut renommer la catégorie « Crochet et palan » |
| Accessoires de levage | sangle · chaîne · manille · palonnier · câble guide | **sangle · chaîne · câble guide · manille · palonnier** | Bris d'élingue [a5] ; câble guide = protection contre le coincement (RSST 255, 4°) |
| Structure | poutres · sommiers · galets · butoirs · marques | **poutres (plaque) · butoirs · chemin de roulement · sommiers · galets** | Les butoirs sont liés à une règle notée (`bumper`) ; les galets et les sommiers en dernier |

À changer en même temps : `PART_GROUPS`, `g` de chaque pièce, `CAT_ILLUS` (indexé par catégorie, `src/illustrations.js` l. 253) et le quiz « nommer la pièce » s'il suit l'ordre.

### A4. Films de la section Prévention (`src/demos.js` l. 31-283)

| Rang | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| 1 | Contourner les personnes | **Contourner les personnes** (garder) | Chute de la charge sur une personne [a5 ; R 255, 6°] |
| 2 | Ralentir tôt avant la dépose | **Guider la charge avec un câble guide** | Coincement d'une personne [a5 ; R 255, 4° ; a4 p. 20] ; suit la fiche Personnes proposée |
| 3 | Centrer le crochet | **Essayer la fin de course** | Rupture du câble = chute de la charge ; suit Inspection |
| 4 | Garder les élingues à 45° | **Garder les élingues à 45° ou plus** | Rupture d'élingue [a4 p. 15-16] ; suit Élingage |
| 5 | Essayer la fin de course | **Centrer le crochet avant de lever** | Charge qui frappe l'élingueur [a4 p. 13] ; suit Équilibre |
| 6 | Câble guide | **Ralentir tôt avant la dépose** | La charge frappe un objet (pile) ; le moins grave des six |

Avantage : les films suivent l'ordre des fiches (cohérence « d'un à l'autre »). `DEMO_VOICE.bad` numérote d'elle-même (« Situation N ») ; vérifier les images `assets/cartes/` et les renvois par index.

### A5. Règles d'or (`src/data.js` l. 260-271)

| Rang | Actuel | Proposé | Source |
|---|---|---|---|
| 1 | Inspectez… | **Klaxonnez, puis faites passer la charge à côté des personnes** (fusion des règles 5 et 8) | R 255, 6° ; a4 p. 18 (klaxon) |
| 2 | Charge nominale | **Ne montez jamais sur le crochet ni sur la charge** | R 255, 7° |
| 3 | Élingues 45° | **Déposez la charge avant de quitter le poste** | R 255, 5° ; a4 p. 21 |
| 4 | Centrez + levée d'essai | **Inspectez le pont et les accessoires avant chaque quart** | a4 p. 18 ; G p. 108 |
| 5 | À côté des personnes | **Respectez la charge nominale, accessoires compris** | G p. 6-7 |
| 6 | Ne montez jamais | **Gardez les élingues à 45° ou plus, idéalement à 60°** | D1 |
| 7 | Démarrez doucement | **Centrez le crochet et faites une levée d'essai près du sol** | R 255, 2° |
| 8 | Klaxonnez | **Démarrez et arrêtez doucement** | G p. 108 |
| 9 | Signal flou | **Si un signal est flou, arrêtez et faites-le répéter** | G p. 108 |
| 10 | Déposez avant de quitter | **(nouvelle) Cadenassez le sectionneur avant l'entretien** | R 195 à 207 ; a4 p. 11 |

Le cadenassage est le seul thème de la Sécurité sans règle d'or. `art: { gold: n }` désigne une image par clé : la garder avec sa règle, et prévoir une image pour la règle 10 (celle de la fiche Énergie peut servir).

### A6. Autres listes

| Liste | Avis | Justification |
|---|---|---|
| Inspection du simulateur (`data.js` l. 296-305) : zone · plaque · boîte · arrêt d'urgence · câble · crochet · frein · élingues | **zone · plaque · câble · crochet et linguet · élingues · boîte et directions · arrêt d'urgence et klaxon · frein et fin de course** | Même ordre que la fiche (« inspectez le câble, le crochet, les élingues, puis à vide… ») et que la légende de son image (l. 155) ; visuel d'abord, essais à vide ensuite |
| Exercices du simulateur | **garder** (Prise en main, puis du Débutant à l'Avancé, tri `src/main.js` l. 1116) | Raison pédagogique : progression de difficulté |
| Règles notées (`rules.js`) | **garder** (les 4 règles d'arrêt en tête, personnes d'abord) | Déjà dans l'ordre de gravité |
| « Suis-je prêt ? » (`READY`, l. 273-280) | **risques · angle · signaux · pièces · Prévention · inspection** | Suivre l'ordre des sections (aujourd'hui, une ligne Sécurité suit une ligne Pièces) |
| Suite de la formation (`NEXT_PATH`) | **garder** | Ordre chronologique |
| Quiz | ordre sans effet (questions mélangées, `main.js` l. 1541-1552) | — mais voir C4 (fiche de rattachement) |

### Choix qui devraient être les mêmes dans les quatre formations

- « Loi » toujours en premier (déjà le cas partout).
- La zone des personnes juste après la loi, quand la source place le heurt ou la chute de la charge en tête. Pont roulant : 6e aujourd'hui. Camion-grue : 3e (« zone »). Chariot : Circulation 8e.
- L'inspection avant les gestes de levage ou de conduite. Elle est aujourd'hui 8e au pont roulant et dernière au camion-grue.
- Les films de Prévention dans l'ordre des fiches. Les règles d'or dans l'ordre de gravité. Chaque thème de la Sécurité a au moins une règle d'or.
- Les pièces : les commandes et les pièces de sécurité avant la structure.

---

## B. Phrases à corriger ou à retirer

| Lieu | Texte actuel | Proposition | Raison |
|---|---|---|---|
| `index.html` l. 276 et `data.js` l. 52 (accueil) | « Cette formation présente les lois et les règlements, puis les pièces… » / voix : « Vous verrez d'abord les lois et les règlements… » | « …présente les **règles de sécurité**, puis les pièces… » (garder le mot repère de `HOME_MARKS`, ou le changer en même temps) | La section 1 couvre 9 thèmes, dont un seul sur la loi |
| `data.js` l. 39-40 (J'utilise déjà) | d : « Commencez par le test de classement. » + path : « Vous commencez par un test de 25 questions… puis par les pièces… » | path : « Le test compte 25 questions sur toute la matière. Ensuite viennent les pièces du pont roulant, puis seulement les notions à revoir. » | « Commencez par » dit deux fois ; « puis par » maladroit. Vérifier que le test compte bien 25 questions (`main.js` l. 1549) |
| `data.js` l. 36-37 (Je découvre) | « Commencez par la section 1, une section à la fois. » + « Vous suivez les sections dans l'ordre. » | d : « Commencez par la section 1. » | « Une section à la fois » = « dans l'ordre » |
| `data.js` l. 28 (voix Révision) | « Faites d'abord le quiz de révision, puis relisez les dix règles d'or. Vous saurez ainsi ce qu'il reste à revoir. » | « Faites d'abord le quiz de révision : il montre ce qu'il reste à revoir. Relisez ensuite les dix règles d'or. » | « Ainsi » renvoie aux règles d'or, alors que c'est le quiz qui montre les notions à revoir |
| `data.js` l. 25 (voix Prévention) | « Chaque film reconstitue une situation de travail **réelle** » | « …une situation de travail **courante** » | Aucun film n'est tiré d'un rapport précis dans `docs/sources/` (le commentaire de `demos.js` dit « s'inspirent ») |
| `data.js` l. 29 | head : « Utilisation sécuritaire **d'un** pont roulant » | « …**du** pont roulant » | Même titre que `COURSE_TITLE` |
| Loi p. 3 (l. 69) | « Vous apprenez à vérifier le pont et les élingues, et à suivre les règles de sécurité. » | « **Inspectez** le pont et les élingues au début de chaque quart : la fiche Inspection montre comment. » | Ce n'est pas une consigne, et la phrase répète d (« Cette formation vous apprend… ») ; l'image dit « Inspection chaque quart » |
| Capacité p. 5 (l. 83) | « …une élingue peut casser avant qu'il bloque la levée. Trouvez le poids avant de lever, même avec un limiteur. » | « Il protège le pont, pas les élingues : une élingue peut casser avant qu'il bloque la levée. » | La 3e phrase répète le point 4 (qui sera juste avant) |
| Élingage, manque (source) | — | Ajouter : « En panier, une élingue synthétique peut glisser. Faites un double tour, ou accrochez la charge par ses points de levage. » | [a4 p. 20] ; c'est la cause de l'accident type [a4 p. 16] : glissement, puis chute de la charge. Rien sur ce sujet dans la fiche |
| Équilibre p. 3 (l. 105) | « Levez à la verticale, sans tirer ni traîner la charge. Une levée en biais… » | Fondre avec p. 1 : « Placez le crochet juste au-dessus : la levée reste verticale, sans tirer ni traîner la charge (RSST, art. 255, 2°). » | p. 1 et p. 3 disent la même chose |
| Équilibre p. 2 (l. 104) | « Vérifiez que la charge reste droite et que les élingues tiennent. » | « …que les élingues tiennent et que le **frein** retient la charge. » | Le quiz (l. 228), la pièce Palan (l. 195) et la règle `no_trial` citent le frein |
| Balancement p. 3 (l. 116) | « L'élingueur, la personne qui attache la charge, guide une charge longue… Gardez vos mains loin… » | Déplacer dans Personnes (A2) | Sans lien avec le titre « Démarrer et arrêter en douceur » ; la phrase parle à l'élingueur, puis à « vous » |
| Balancement p. 5 (l. 118) | « …marchez à côté de la charge, face au trajet. » | Déplacer dans Personnes | Position de la personne, pas balancement ; le quiz (l. 234) la range déjà dans Personnes |
| Personnes p. 1 (l. 126) | « Klaxonnez avant de déplacer le pont. Le klaxon avertit…, mais il ne les protège pas… Faites passer la charge à côté des personnes. » | « Faites passer la charge **à côté des personnes**, jamais au-dessus (RSST, art. 255, 6°). Klaxonnez avant de déplacer le pont : le klaxon avertit, mais il ne protège pas d'une chute. » | La règle principale arrive en 3e phrase, après le moyen le plus faible |
| Personnes p. 4 (l. 129) | « Restez à votre poste tant que la charge est suspendue… » | Ajouter la référence « (RSST, art. 255, 5°) » et y fondre Énergie p. 5 (« À la fin du quart, déposez la charge, montez le crochet… ») | Article vérifié ; supprime une répétition |
| Énergie p. 5 (l. 165) | « À la fin du quart, déposez la charge… coupez le courant. » | Déplacer dans Personnes p. 4 | Sans lien avec le cadenassage ; il répète « déposez-la avant de partir » |
| Pièce Câble guide (l. 214) | « Tenez-vous loin de la charge et guidez-la avec le câble guide. Gardez vos mains loin de la charge : elle peut les coincer… » | « Guidez la charge avec le câble guide, à distance : près de la charge, vos mains peuvent être coincées contre un obstacle. » | « Loin de la charge » deux fois |
| Pièce Feston (l. 208) | règle : « Tenez la boîte de commande par son boîtier, sans tirer sur son câble… » | Déplacer cette règle vers la pièce Boîte de commande ; règle du feston : « Gardez le trajet du feston libre. » (ou retirer) | La règle parle d'une autre pièce que celle qui est allumée |
| Pièce Sectionneur (l. 204) et quiz l. 239 | « ouvrez-le pour couper le courant » / « Ouvrir le sectionneur principal » | « Mettez-le à **Arrêt**, puis cadenassez-le » / « Mettre le sectionneur principal à Arrêt et le cadenasser » | « Ouvrir » est un terme d'électricien, compris à l'envers par beaucoup ; l'image dit « Arrêt » (voir C3) |
| Quiz l. 250 (palonnier) | e : « Le palonnier répartit la charge également entre les élingues. Il a… » | e : « Il a sa propre plaque de charge nominale, et son poids compte dans le poids à lever. » | La 1re phrase répète mot pour mot la bonne réponse |
| Quiz l. 249 (sectionneur) | e : « Une autre personne peut réarmer l'arrêt d'urgence, mais votre cadenas reste en place sur le sectionneur. Pour l'entretien… » | « Le sectionneur coupe le courant de tout le pont. Une autre personne peut réarmer l'arrêt d'urgence, mais pas retirer votre cadenas. Pour l'entretien, cadenassez le sectionneur. » | La 1re phrase arrive sans lien avec la question (« quelle pièce coupe… ») |
| Règle notée `overload` (`rules.js` l. 9) | « …lisez la plaque du pont et l'étiquette de la charge. » | « …lisez la plaque du pont et trouvez le poids de la charge. » | « Étiquette de la charge » n'existe nulle part ailleurs (fiche : bon de livraison, plan, marque de la pièce) |
| Faits sans source dans `docs/sources/` | « au moins 2 tours de câble » (l. 196, quiz l. 247) ; « formation de rappel… à chaque changement d'équipement » (l. 287) ; « petit mouvement dans le même sens » (l. 115) | Trouver la source (CSA B167, ASME B30.2, fabricant) ou dire qui décide (« selon le fabricant », « selon l'employeur ») | Règle « chaque fait vient d'une source consultée » (demande 187) |
| Textes de loi | — | Aucun texte cité n'est à reformuler. Les références RSST 254, 254.1, 255, 7° et 195 à 207 sont exactes (vérifiées dans `RSST-S-2.1-r13.txt` l. 1468-1495). | — |

---

## C. Incohérences texte, image et voix

| # | Lieu | Constat | Proposition |
|---|---|---|---|
| C1 | Signaux : légende (`data.js` l. 143) ↔ dessin (`illustrations.js` l. 201-207) | Légende : monter, descendre, pont, **chariot, arrêt, arrêt d'urgence**. Dessin : monter, descendre, pont / **arrêt, arrêt d'urgence, chariot** | Mettre la légende dans l'ordre du dessin, ou l'inverse |
| C2 | Inspection : fiche (l. 149-150) et légende de son image (l. 155) ↔ simulateur (l. 296-305) | Fiche et image : câble, crochet, élingues, puis boîte, arrêt d'urgence, fin de course. Simulateur : zone, plaque, boîte, arrêt d'urgence, câble, crochet, frein, élingues | Ordre de A6 |
| C3 | Sectionneur : fiche Énergie (« Coupez le courant avec le sectionneur »), pièce (« ouvrez-le »), quiz (« Ouvrir le sectionneur »), image (« passe à Arrêt ») | Trois mots pour un geste | Un seul : « mettre à Arrêt » |
| C4 | Quiz : fiche de rattachement (`r`) | « À quelle hauteur transportez-vous la charge ? » (l. 232) renvoie à Balancement, mais le texte est dans Personnes. « Où marchez-vous ? » (l. 234) renvoie à Personnes, mais le texte est dans Balancement. Le bilan « notions à revoir » ouvre donc la mauvaise fiche | Le déplacement proposé en A2 règle les deux renvois, sans toucher au quiz |
| C5 | Règle notée `bumper` (`rules.js` l. 22) | Renvoie à la fiche « Inspection et fin de course », qui ne parle pas des butoirs (seule la pièce Butoirs en parle) | Renvoyer à « Balancement de la charge » (ralentir tôt) ou ajouter les butoirs au point « ralentissez tôt » |
| C6 | Balancement : tour guidé (`tour.js` l. 31 : « moins de 6° ») ↔ exercice « Contrôle du balancement » (« sous 4° ») ↔ avertissement dès 4° (`rules.js` l. 115) ↔ règle à 6° | Deux seuils à l'écran | Dire « dans le vert » au tour guidé, ou montrer le seuil de l'exercice |
| C7 | Personnes : image (`illustrations.js` l. 181-199) | Le point 3 (« transportez la charge le plus bas possible ») allume le trajet vert d'une **vue de dessus** : la hauteur ne se voit pas | Le point passe dans Balancement (A2), dont la vue de côté peut montrer la hauteur ; sinon aucune surbrillance |
| C8 | Cadre légal : image, case 2 « Inspection chaque quart » ↔ point 3 « Vous apprenez à vérifier le pont » | L'image dit « chaque quart », le texte non | Texte de B (Loi p. 3) |
| C9 | Charge nominale : image | L'étiquette dit « Surcharge : ne levez pas », mais l'animation et la légende montrent la charge de 6 t qui décolle, puis retombe | Garder l'animation (elle montre la conséquence) ; changer l'étiquette en « Surcharge : la charge retombe » ou faire décoller la charge à peine |
| C10 | Accueil : écran (`index.html` l. 276) ↔ voix (`data.js` l. 52) | Même ordre, mais d'autres mots (« présente » / « Vous verrez d'abord » ; « montrent les risques et les bonnes pratiques » / « vous montreront les bonnes pratiques » ; « vérifient » / « vous aideront à vérifier ») | Aligner l'écran sur la voix (ou l'inverse). Le participant qui lit et écoute en même temps doit entendre ce qu'il lit |
| C11 | Points sans image | Loi p. 1 et 5 ; Élingage p. 3 et 5 ; Balancement p. 3 ; Personnes p. 4 et 5 ; Énergie p. 3 et 4 ; Inspection p. 5 : rien ne s'allume pendant la lecture | Au moment de réordonner (A2), renuméroter `H([k])` et les scènes `pr-*`. Pour la règle d'or « Ne montez jamais », l'image `gold: 5` existe déjà et peut servir à Personnes p. 5 |

Les points suivants sont cohérents : chaque fiche est lue dans l'ordre de l'écran (`slideVoice`, `main.js` l. 43 : titre, risque, points) ; les légendes des films sont dites dans l'ordre affiché ; la démonstration de mission (`pilote.js`) suit les étapes de l'exercice « Levage d'une caisse ».
