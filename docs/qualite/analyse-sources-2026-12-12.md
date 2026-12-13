# Analyse des documents du formateur — chargeur sur roues et camion-grue

Demande 217. Analyse faite le 13 décembre 2026. Aucune formation n'a été modifiée.

Documents lus en entier (texte et images des pages clés), dans `docs/sources/` :

- « 24Formation Chargeur sur pneus.pdf » et « .pptx » ;
- « Chargeur sur roues_Présentation.pptx » ;
- « Camion grue_Cahier du participant.pdf ».

Formations comparées :

- chargeur sur roues : `/home/user/chargeursurroues/src/data.js` (THEORY, TECH, STAB_SLIDES, TOOL_RATIO, SIGNALS,
  INSPECTION, PARTS, SYMBOLS, QUIZ, DRIVE_MISSIONS) et `src/films.js` (FILMS) ;
- camion-grue : `/home/user/camiongrue/src/data.js` (THEORY, SAFETY, ACCIDENTS, SIGNALS, SIGNAL_RULES, RADIO,
  INSPECT_TOUR, QUIZ).

Règle de lecture : ces documents sont des supports de cours. Ils ne sont pas des sources officielles.
Quand ils donnent une autre valeur que la loi ou un règlement (LSST, RSST, Code de sécurité pour les travaux
de construction), c'est le texte officiel qui compte.

---

## 1. Les documents

### 1.1 « 24Formation Chargeur sur pneus » (PDF et PowerPoint)

- **Titre** : « Formation — Chargeur sur pneus ». SAE Kamouraska–Rivière-du-Loup, Pavillon de l'Avenir.
- **Taille** : 82 pages. Le PDF et le PowerPoint sont identiques : la page du PDF a le même numéro que la diapositive.
  Dans ce rapport, « p. » renvoie à ce document.
- **Public** : les opérateurs en formation. Le texte suit de près le manuel d'un fabricant (consignes de marque,
  tableaux de charge d'une machine précise, « peut différer selon l'équipement »).
- **Plan** :
  1. Règles de sécurité (p. 4 à 19) : symboles, manuel, ÉPI, modifications, vérification journalière, trois points
     d'appui, ceinture, lignes électriques, passagers, renversement.
  2. Règles à observer (p. 21 à 34) : avant la conduite, voyants, cabine ROPS et FOPS, point mort en descente,
     autocollants de la machine.
  3. Techniques de travail à la fourche (p. 36 à 40).
  4. Bras de manutention (p. 42 à 46).
  5. Techniques de travail avec le godet (p. 48 à 54) : refoulement, creusage, reprise au tas, chargement d'un camion.
  6. Charge nominale (p. 56 à 59).
  7. Signalisation (p. 61 à 67), graissage (p. 69), symboles (p. 71), annexes : instruments et commandes (p. 73 à 81).

### 1.2 « Chargeur sur roues_Présentation » (PowerPoint)

- **Titre** : « Opérer les chargeurs sur pneus de façon sécuritaire ». 58 diapositives (« diapo »).
- **Public** : le même. C'est une **version condensée** du document 1.1, avec le même texte, en moins de diapositives.
- **Plan** : précautions générales (diapo 3 à 12), règles à observer (13 à 22), fourches (23 à 27), bras de
  manutention (28 à 32), godet (33 à 37), charge nominale (38 à 41), signalisation (42 à 48), graissage, symboles,
  instruments et commandes (49 à 57).
- **Différences avec 1.1** : trois ajouts utiles.
  - Diapo 28 : « Le transport de personnes avec le bras de manutention est strictement défendu ».
  - Diapo 26 : seules les fourches homologuées pour la machine sont permises ; contrôle de l'usure au talon.
  - Diapo 46 : le signal « Danger (arrêt d'urgence) » est bien décrit (« les deux bras levés, paumes en avant »).
    À la p. 65 du document 1.1, ce signal porte par erreur la description de « Marche avant ».

### 1.3 « Camion grue_Cahier du participant » (PDF)

- **Titre** : « Formation — Opération sécuritaire d'un camion-grue ». 77 pages.
- **Public** : les participants, avec des consignes au formateur (p. 4). Le contenu vise la grue articulée sur camion
  (limiteur de portée ECO-LIMIT, p. 56 à 63).
- **Plan** :
  1. Introduction et diligence raisonnable (p. 4 à 9).
  2. Articles de loi : LSST art. 49, 51 et 12, normes (p. 11 à 14).
  3. Exemples d'accidents (p. 16 à 22) : parc éolien du Lac-Alfred, Coffrages Synergy, Pronex Excavation.
  4. Sécurité générale (p. 24 à 63) : zone de danger, ÉPI, lignes électriques, position, plateau, hydraulique,
     stabilisateurs et sol, vent, limiteur de moment, tableau de charge, dépôt sur un toit, arrimage,
     inspections périodique et quotidienne, limiteur de portée.
  5. Signaux manuels et radio (p. 65 à 73). Conclusion (p. 75 et 76).

Le cahier camion-grue a clairement servi à bâtir la formation camion-grue : presque tout y est déjà.

---

## 2. Comparaison par sujet de sécurité

Verdicts : **déjà couvert** ; **à ajouter** ; **à corriger** (la formation ou le document dit autre chose que
la source officielle ou que l'autre) ; **hors mandat** (apprentissage de la conduite, entretien mécanique, production).

### 2.1 Chargeur sur roues (documents 1.1 et 1.2)

| Sujet | Ce que dit le document | Ce que dit la formation | Verdict |
|---|---|---|---|
| Manuel, formation, règles du site | Lire le manuel, le garder dans la machine, essayer les commandes dans un endroit dégagé (p. 6, 7, 21, 23). | THEORY « Connaître sa machine et son manuel ». | Déjà couvert |
| Autocollants et symboles | Reconnaître les symboles, DANGER = le plus grave (p. 4) ; liste des autocollants (p. 33, 34). | THEORY « Lire les autocollants de sécurité » ; SYMBOLS. | Déjà couvert |
| ÉPI, casque, vêtements | Porter les ÉPI requis, casque, vêtements sûrs (p. 8, 23). | THEORY « Porter l'équipement de protection ». | Déjà couvert |
| Modifications de la machine | Aucune modification sans le distributeur : la stabilité peut changer (p. 9). | THEORY « Cadenasser avant l'entretien » (accord du fabricant) ; « Rester attaché » (cabine). | Déjà couvert |
| Inspection avant utilisation | Inspection visuelle chaque jour ; liste : pneus, attache, pivot, fuites, radiateur, filtre à air, niveaux, cabine, feux, klaxon, hydraulique, freins, alarme de recul (p. 10, 11). | INSPECTION (10 points, tour visuel et essais au poste). | Déjà couvert |
| Montée et descente | Trois points d'appui, face à la machine, marches propres, ne pas sauter (p. 15, 23, 24). | THEORY « Monter et descendre face à la machine ». | Déjà couvert |
| Démarrage et ceinture | Démarrer du siège seulement ; ceinture en tout temps (p. 16, 25, 27). Personne autour avant de bouger (p. 27). | THEORY « Démarrer assis, ceinture bouclée ». | Déjà couvert |
| Facultés affaiblies | Ne pas conduire sous l'effet de l'alcool, de médicaments ou de drogues (p. 25). | Absent. | À ajouter (une phrase, à décider) |
| Porte fermée, issues de secours | Porte fermée ou bloquée en position ouverte ; deux issues : porte et fenêtre de droite (p. 25, 30). | Absent. | À ajouter (à décider ; dépend du modèle) |
| Renversement, cabine ROPS et FOPS | Ne pas sauter, la cabine protège ; se cramponner au volant (p. 19, 30). | THEORY « Rester attaché dans la cabine ». | Déjà couvert |
| Stabilité et charge nominale | Connaître la capacité, ne pas la dépasser (p. 19) ; godet = 50 % de la charge de basculement au braquage maximal (p. 57). | STAB_SLIDES, TOOL_RATIO (godet 50 %). | Déjà couvert |
| Charge nominale des fourches | « Fourches à palettes 60 % » (p. 57). | TOOL_RATIO : 80 % sol ferme et plat, 60 % terrain accidenté. | Déjà couvert (la formation est plus précise) |
| Charge nominale du bras de manutention | Au plus la moitié de la charge de basculement (p. 43, 57) ; table de charge propre à chaque longueur de bras (p. 42). | TECH « Lever à la verticale » : table de charge ; pas de pourcentage. TOOL_RATIO : pas de ligne « bras ». | À ajouter (à décider) |
| Déplacement godet bas | Godet chargé assez proche du sol (p. 49, 53) ; à environ 40 cm (p. 50, 52). Fourches : 30 à 40 cm (p. 38). | TECH « Rouler godet bas et cavé » : « juste assez haut pour franchir les obstacles », sans chiffre. | Déjà couvert (chiffre : à décider, section 3) |
| Charge qui cache la vue | Rouler en marche arrière (p. 38). | TECH « Rouler godet bas et cavé ». | Déjà couvert |
| Pentes | « Ne pas circuler sur une pente » (p. 19) ; en descente chargé, marche arrière ; en montée, marche avant (p. 49). | THEORY « Pentes : côté lourd en haut » (godet chargé et godet vide) ; film « pente ». | Déjà couvert (le document se contredit entre p. 19 et p. 49 ; la formation garde la version juste) |
| Point mort en descente | Interdit : le frein moteur disparaît (p. 31). | THEORY « Pentes » ; QUIZ. | Déjà couvert |
| Changement de sens de marche | Réduire la vitesse et le régime avant d'inverser (p. 31). | Absent. | Hors mandat (conduite), ou une phrase si le formateur le veut |
| Sol qui s'affaisse | Ne pas circuler sur un sol qui ne supporte pas la machine (p. 17, 19). | THEORY « Rester loin des lignes électriques » (bord d'une excavation). | Déjà couvert (en partie) |
| Angle mort, recul, piétons | Rétroviseurs ou personne guide ; vitres propres (p. 18) ; personne autour (p. 27). | THEORY « Garder les piétons hors du rayon d'action » ; film « recul ». | Déjà couvert |
| Articulation centrale | Autocollant : risque de coincement à l'articulation (p. 33). | THEORY « Rester hors de l'articulation » ; film « articulation ». | Déjà couvert |
| Passagers, personnes dans le godet | Pas de passager (p. 17) ; ne pas lever de personnes dans le godet (p. 18) ; ni avec le bras (diapo 28). | THEORY « Garder les piétons… » (« Circulez seul », « jamais une personne dans le godet »). | Déjà couvert (ajouter « ni au bras » : petit ajout) |
| Charge qui bascule vers la cabine | En hauteur, le chargement ne doit pas basculer vers la cabine (p. 18). | PARTS « vérin de cavage » ; SYMBOLS (déversement). Pas dans les fiches de sécurité. | À ajouter dans une fiche (à décider) |
| Passer sous un outil levé | Autocollant : ne pas circuler sous un outil en position haute (p. 33). | THEORY « Cadenasser » (bloquer le bras avant de travailler dessous). | Déjà couvert |
| Lignes électriques | « Ne pas opérer près de câbles électriques » (p. 17) ; « procéder prudemment » (p. 32). Aucune distance. | THEORY « Rester loin des lignes électriques » : distances du CSTC, art. 5.2.1 ; film « ligne ». | Déjà couvert (la formation est plus complète) |
| Outil fixé et verrouillé | Vérifier le verrouillage avant de manœuvrer (p. 32) ; presser l'outil contre le sol (p. 43). | PARTS « Attache rapide » ; INSPECTION « Godet et attache rapide » ; TECH « Lever à la verticale ». | Déjà couvert |
| Fourches : prise et transport | Charge contre le talon, inclinée vers l'arrière, basse ; écart maximal des fourches (p. 37, 38). | TECH « Charge contre le talon, fourches basses ». | Déjà couvert |
| Fourches : usure | Remplacer à 90 % de l'épaisseur d'origine ou si l'angle dépasse 93° ; pas de soudure (p. 39). | TECH « Charge contre le talon » : 10 % d'usure, pas de soudure. Angle absent. | À ajouter (l'angle, à décider) |
| Bras de manutention : charge suspendue | Petit mouvement = grand déplacement ; charge basse ; élingues ; pas au-dessus des gens ; pas de tirage oblique ; vent ; 6 km/h ; virages ; signaleur si la charge est hors de vue (p. 44, 45). | TECH « Lever à la verticale, loin des personnes » ; QUIZ (vent). Pas de vitesse chiffrée. | Déjà couvert (vitesse : à décider) |
| Chargement d'un camion | Vider au centre de la benne ; commencer par l'avant si la benne est longue ; vérifier que le camion n'est plus dessous avant d'abaisser (p. 53, 54). | TECH « Charger à côté de la cabine du camion » (plus complet : cabine, chauffeur). | Déjà couvert |
| Surplomb, éboulement | Faire tomber les matériaux en surplomb ; attention aux éboulements (p. 56). | TECH « Abattre un surplomb à partir du haut ». | Déjà couvert |
| Voyants | Voyant rouge : arrêter tout de suite ; ne pas partir avant que les voyants s'éteignent (p. 26, 28). | SYMBOLS ; QUIZ (voyant rouge, voyants au contact). | Déjà couvert |
| Signaux à bras | Signaux européens : « Stop » = bras droit levé ; « Danger » = deux bras levés ; « Démarrage » = bras à l'horizontale (p. 61 à 67). | SIGNALS : signaux nord-américains (CSA, ASME) : « Arrêt » = bras à l'horizontale, mouvement avant-arrière. | **À corriger : les deux disent autre chose** (décision 1) |
| Stationnement et arrêt | Ne jamais quitter la machine en marche avant ou arrière, moteur tournant (p. 31). | THEORY « Stationner godet au sol, clé retirée ». | Déjà couvert |
| Incendie, plein de carburant | Pièces chaudes ; pas de fumée au plein ; extincteur à portée (p. 13, 14) ; plein en fin de journée (p. 22). | THEORY « Chercher une fuite avec un carton » ; TECH « Faire le plein en fin de quart ». | Déjà couvert |
| Fuite hydraulique | Pas de main nue (p. 12). | THEORY « Chercher une fuite avec un carton ». | Déjà couvert |
| Cadenassage | Absent du document. | THEORY « Cadenasser avant l'entretien » (RSST, art. 195 à 207). | Déjà couvert (la formation va plus loin) |
| Graissage | 10 à 15 coups de pompe par palier (p. 69). | THEORY « Cadenasser » : graisser selon le manuel. | Hors mandat (entretien) |
| Réchauffage par temps froid | Moteur au ralenti jusqu'à ce que l'huile soit chaude (p. 22). | THEORY « Démarrer assis… ». | Déjà couvert |
| Techniques de production | Refoulement, vidage par à-coups, pompage, creusage (p. 48 à 52). | TECH « Entrer dans le tas », « Creuser et niveler ». | Hors mandat (au-delà de ce qui y est déjà) |
| Instruments et commandes d'une marque | Tableau de bord et leviers d'un modèle (p. 73 à 81) ; direction au levier sur route (p. 34). | SYMBOLS, DRIVE_KEYS (génériques). | Hors mandat (propre à une marque) |

### 2.2 Camion-grue (document 1.3)

| Sujet | Ce que dit le document | Ce que dit la formation | Verdict |
|---|---|---|---|
| Diligence raisonnable | Trois devoirs : prévoyance, efficacité, autorité (p. 6 à 9). | THEORY « Pourquoi cette formation ». | Déjà couvert |
| Obligations et droit de refus | LSST, art. 49, 51 et 12 (p. 11 à 13). | THEORY « Vos obligations », « Les obligations de l'employeur », « Le droit de refus ». | Déjà couvert |
| Règlements et normes | CSA Z150.3 ; « Code de sécurité sur les chantiers de construction », « règlement de la CSST » (p. 14). | THEORY « Règlements et normes » : bon nom (Code de sécurité pour les travaux de construction), CNESST. | Déjà couvert ; **le cahier est à corriger** (nom du Code, CSST devenue CNESST) |
| Études d'accidents | Lac-Alfred (p. 16, 17), Coffrages Synergy (p. 18, 19), Pronex Excavation (p. 20, 21). | ACCIDENTS : « balancier » (Pronex), plus trois autres rapports de la CNESST. | Pronex : déjà couvert. Synergy (élingues qui glissent) : **à ajouter** (à décider). Lac-Alfred : le cahier reprend par erreur, à la p. 17, les causes de l'accident Pronex (p. 21) |
| Charge sous le crochet | La charge va toujours sous le point de levage (p. 22). | SAFETY « Écarter les personnes de la zone » ; ACCIDENTS « balancier ». | Déjà couvert |
| Zone de danger, sous la charge | Aucune charge au-dessus des travailleurs (p. 24). | SAFETY « Écarter les personnes de la zone » (CSTC, art. 3.10.4). | Déjà couvert ; la « citation » du Code à la p. 24 contient des phrases absentes du texte officiel (art. 3.10.4, par. 4) |
| Levage d'essai | Vérifier l'équilibre avant de lever à plus de 150 mm (CSA Z150.3, p. 24). | SAFETY « Écarter les personnes… » : « quelques centimètres » ; QUIZ (renvoi à CSA Z150.3). | Déjà couvert (chiffre : à décider ; la norme CSA n'est pas dans nos sources) |
| ÉPI | Lunettes, gants, casque, bottes, dossard (p. 25). | SAFETY « Écarter les personnes… » (la même liste). | Déjà couvert |
| Lignes électriques | **3 m en tout temps** ; le limiteur de portée doit empêcher la flèche d'atteindre cette zone (p. 26, 56, 75). | SAFETY « Garder la distance des lignes électriques » : 3, 5, 8 ou 12 m selon la tension (CSTC, art. 5.2.1). INSPECT_TOUR : « à plus de 3 mètres ». | Formation juste ; **le cahier est à corriger** (décision 2). INSPECT_TOUR : à préciser |
| Limiteur de portée | Le limiteur « NE PEUT détecter la présence d'objets ou de fils électriques » ; il arrête aux limites réglées (p. 57). Réglage ECO-LIMIT (p. 58 à 63). | SAFETY « Garder la distance… » : régler le limiteur, le vérifier à vide. La phrase « il ne voit pas les fils » est absente. | **À ajouter** (une phrase). Le mode d'emploi ECO-LIMIT : hors mandat (propre à une marque) |
| Position de l'opérateur | Distance de la charge ; chemin de fuite ; pas près d'un fossé, pas contre un mur ; sol solide (p. 27). | SAFETY « Se placer hors du trajet de la charge ». | Déjà couvert |
| Accès au plateau | Accès prévus, trois points de contact (p. 28). | SAFETY « Monter sur le plateau et arrimer ». | Déjà couvert |
| Fuite hydraulique | Jamais la main sur une fuite ; hôpital si l'huile entre sous la peau (p. 29). | SAFETY « Inspecter la grue chaque jour ». | Déjà couvert |
| Calage des stabilisateurs | Sortie complète des deux côtés ; loin des stabilisateurs ; capacité du sol ; asphalte 20 ou 100 N/cm² ; calage systématique (p. 30 à 32). | SAFETY « Stabiliser le camion sur un sol ferme » ; QUIZ (60 kN sur 20 N/cm²). | Déjà couvert |
| Vent | Ne pas lever si le vent dépasse **12 m/s, environ 45 km/h** ; échelle de Beaufort (p. 33) ; question du quiz (p. 34). | SAFETY « Planifier le levage » : vitesse maximale du fabricant ; arrêt pendant les rafales et les orages. | Formation conforme au Code ; **écart avec le cahier** (décision 3). Anémomètre absent : à ajouter (à décider) |
| Limiteur de moment de charge | Vert, jaune vers 90 % de la capacité, rouge : seuls les mouvements qui réduisent la charge restent possibles (p. 35). | SAFETY « Lever dans la capacité du tableau » (seuil donné par le manuel). | Déjà couvert |
| Tableau de charge | La capacité baisse quand la flèche s'allonge : 2 200 kg rentrée, 1 000 kg à 19,6 m (p. 36, 37). | SAFETY « Lever dans la capacité du tableau » ; LOAD_CHART (exemple). | Déjà couvert |
| Dépôt sur un toit | Toujours déposer au sol ; le client fournit ses moyens pour un toit (p. 38). | SAFETY « Se placer hors du trajet » : sur un toit, vérifier la capacité de la structure, avec un signaleur. | **À corriger : les deux disent autre chose** (décision 4) |
| Arrimage | Norme 10 : chargement côte à côte, coins de protection, bobines, cerclage (p. 39 à 43) ; le cahier dit que ce n'est pas une formation complète (p. 45). | SAFETY « Monter sur le plateau et arrimer » (Norme 10). | Déjà couvert ; le détail : hors mandat |
| Répartition et ordre de livraison | Répartir la charge ; planifier l'ordre de livraison (p. 44). | SAFETY « Monter sur le plateau et arrimer ». | Déjà couvert |
| Inspection quotidienne | Liste a) à p) (p. 49, 50) ; axes, hydraulique, fourches (p. 51 à 54) ; grille remplie à chaque utilisation : nom, date, modèle, éléments, commentaires, signature (p. 55). | SAFETY « Inspecter la grue chaque jour » (CSTC, art. 2.15.1) ; INSPECT_TOUR. Le contenu de la grille n'est pas détaillé. | Déjà couvert (contenu de la grille : petit ajout possible) |
| Inspection périodique | Par le propriétaire, tous les 1 à 12 mois ; annuelle par une personne qualifiée ; soudures (CSA W59), essais non destructifs (p. 46 à 48). | SAFETY « Inspecter la grue chaque jour » : personne qualifiée, intervalles du fabricant (CSTC, art. 2.15.1). | Déjà couvert ; le détail technique : hors mandat |
| Signaux à bras | Treuils, tout arrêter, arrêt, arrêt d'urgence, levage normal et lent, rotation, distance (p. 65 à 72). | SIGNALS (14 signaux) ; SIGNAL_RULES. | Déjà couvert (les p. 67 et 68 sont en double) |
| Communication radio | Résumé du trajet, puis guidage continu ; exemple en pieds (p. 73). | RADIO (exemple en mètres). | Déjà couvert |
| Conclusion | Huit principes (p. 75, 76). | GOLDEN_RULES. | Déjà couvert |

---

## 3. Valeurs chiffrées

| Valeur | Document, page | Utilisée par la formation ? | Remarque |
|---|---|---|---|
| Ligne électrique : 3 m « en tout temps » | Camion-grue p. 26, 56, 75 | Non : la formation donne 3, 5, 8 ou 12 m selon la tension | **Écart avec le Code** (CSTC, art. 5.2.1) : 3 m vaut seulement sous 125 000 V. Le cahier présente aussi le limiteur comme une solution de rechange. Le Code (art. 5.2.2 c) demande en plus un dispositif à double fonction et une attestation d'ingénieur pour travailler plus près. |
| Vent : 12 m/s, environ 45 km/h | Camion-grue p. 33, 34 | Non : la formation renvoie à la limite du fabricant | Le Code (art. 2.15.1, par. 2 d) fixe la limite du fabricant et demande un anémomètre à la hauteur du travail. Le seul 45 km/h du Code vise les appareils de levage de personnes, sans limite du fabricant (art. 2.15.12, par. 11). 12 m/s font 43 km/h. |
| Levage d'essai : 150 mm | Camion-grue p. 24 (CSA Z150.3) | Non : « quelques centimètres » | La norme CSA n'est pas dans nos sources : à vérifier avant d'écrire le chiffre. |
| Limiteur de moment : jaune vers 90 % | Camion-grue p. 35 | Non : « le manuel donne le seuil » | Valeur d'un fabricant. Le choix actuel de la formation est prudent. |
| Tableau : 2 200 kg à 15°, 1 000 kg à 19,6 m | Camion-grue p. 36 | Non : exemple propre à la formation | Exemple d'une grue précise (ATLAS). Aucun écart. |
| Asphalte : 20 ou 100 N/cm² | Camion-grue p. 32 | Oui : QUIZ (20 N/cm²) | Concorde. |
| Inspection périodique : 1 à 12 mois ; annuelle | Camion-grue p. 46, 47 | Non : intervalles du fabricant | Concorde avec le Code (art. 2.15.1, par. 1 d), qui renvoie au fabricant. « Annuelle » vient sans doute de la norme CSA : à vérifier. |
| Arrimage : angle de 45° ; blocage de 8,9 cm sur 14 cm | Camion-grue p. 42 | Non | Norme 10 (arrimage des bobines). Hors mandat. |
| Élingues | Camion-grue : aucun angle | Oui : 45° au moins, 60° idéal | Pas d'écart. |
| Transport du godet : environ 40 cm (15 po) | Chargeur p. 50, 52 | Non : « juste assez haut pour franchir les obstacles » | Valeur de manuel. 40 cm ne font pas 15 po (38 cm) : petit écart d'arrondi. |
| Transport sur fourches : 30 à 40 cm (12 à 16 po) | Chargeur p. 38 | Non | Valeur de manuel. |
| Charge suspendue au bras : 6 km/h au plus | Chargeur p. 45 | Non : « lentement » | Valeur de manuel, sans source officielle. |
| Godet : 50 % de la charge de basculement au braquage maximal | Chargeur p. 57 (SAE J818, ISO 5998) | Oui (ISO 14397-1) | Concorde. ISO 14397-1 remplace les deux normes citées. |
| Fourches : 60 % | Chargeur p. 57 | Oui : 60 % terrain accidenté, 80 % sol ferme et plat | Le document ne donne que la valeur basse. Pas de contradiction. |
| Bras de manutention : 50 % au plus | Chargeur p. 43, 57 | Non | Valeur du fabricant ; à ajouter seulement avec la fiche technique. |
| Fourche : 90 % d'épaisseur ; angle de 93° | Chargeur p. 39 | 10 % d'usure : oui ; 93° : non | Concorde pour l'épaisseur. |
| Graissage : 10 à 15 coups de pompe | Chargeur p. 69 | Non | Hors mandat. |
| Conducteur de 80 kg ; contrepoids de 176 kg ; pneus 17.5-25 | Chargeur p. 57 | Non | Conditions d'un fabricant. La liste mêle aussi des conditions de base et des conditions qui réduisent la charge (terrain mou, terrain irrégulier). |
| 1 000 mm = 3,2 pieds ; 1 000 kg = 2 200 lb | Chargeur p. 40 | Non | 1 000 mm font 3,28 pieds. Arrondi grossier. |
| Machine de l'exemple : 18 724 kg ; godet de 3,1 m³ ; charge de basculement 13 586 kg et 11 682 kg | Chargeur p. 58 | Oui : STAB_EXAMPLE | Mêmes valeurs. La formation vient de ce tableau. |

**Erreurs à signaler au formateur dans ses documents** (aucune n'est dans nos formations) :

1. Chargeur p. 65 : « Danger (arrêt d'urgence) » porte le texte de « Marche avant ». La présentation (diapo 46) est juste.
2. Chargeur p. 66 : copie de la p. 63. Camion-grue p. 67 et 68 : la même page deux fois.
3. Chargeur p. 19 et p. 49 : « ne pas circuler sur une pente », puis la bonne façon de monter et de descendre une pente.
4. Camion-grue p. 14 : « Code de sécurité sur les chantiers de construction » et « CSST ». Les bons noms sont « Code de
   sécurité pour les travaux de construction » et CNESST.
5. Camion-grue p. 17 : les causes données pour l'accident du Lac-Alfred sont celles de l'accident Pronex (p. 21).
6. Camion-grue p. 24 : la citation attribuée au Code ajoute des phrases qui n'y sont pas (art. 3.10.4, par. 4).
7. Camion-grue p. 26, 56, 75 : distance de 3 m pour toutes les lignes (voir plus haut).
8. Camion-grue p. 11 : « 49.1, 49.2 » sont des paragraphes de l'article 49, pas des articles.

---

## 4. Idées de films de Prévention pour le chargeur

Films déjà faits : pente, recul, articulation, ligne (`src/films.js`). Un autre agent construit d'autres films en ce
moment : vérifier ses choix avant de retenir une idée.

| Situation | Risque | Bon geste | Page |
|---|---|---|---|
| Une charge pend au bras de manutention. Le chargeur tourne vite. | Balancement, personne heurtée, renversement sur le côté | Charge basse, déplacement lent, câble guide, personne hors du trajet | Chargeur p. 44, 45 |
| Le godet plein monte très haut, trop cavé. | Chute de matériau sur la cabine | Surveiller l'angle du godet pendant la levée ; godet de niveau en hauteur | Chargeur p. 18, 30 |
| Le chargeur creuse au pied d'un tas haut. | Éboulement du surplomb sur la machine | Abattre le surplomb à partir du haut, godet levé, à distance | Chargeur p. 56 |
| Le godet passe au-dessus de la cabine du camion ; on l'abaisse sur la benne. | Chute de matériau sur le chauffeur ; godet qui accroche la benne | Godet à côté de la cabine ; reculer avant d'abaisser | Chargeur p. 53, 54 |
| L'opérateur quitte la cabine, moteur en marche, godet levé. | Machine qui bouge ; godet qui descend sur une personne | Godet au sol, point mort, frein serré, commandes verrouillées, clé retirée (CSTC, art. 3.10.4, par. 5) | Chargeur p. 31 |
| Le chargeur roule près du bord d'une excavation ou sur un sol mou. | Affaissement du sol et renversement | Rester loin du bord ; repérer le sol avant de passer | Chargeur p. 17, 19 |
| L'opérateur saute de la dernière marche. | Chute, blessure à la cheville | Trois points d'appui, face à la machine | Chargeur p. 15, 24 |
| L'outil mal verrouillé se détache pendant la levée. | Chute de l'outil ou de la charge | Vérifier le verrouillage, presser l'outil contre le sol | Chargeur p. 32, 43 |
| Une palette loin du talon des fourches, levée haut en roulant. | Chute de la charge, bascule vers l'avant | Charge contre le talon, fourches inclinées, charge basse | Chargeur p. 36 à 38 |

Le cahier camion-grue appuie aussi un film utile au chargeur : la barge levée à la fois par une chargeuse et une grue
(accident Pronex, camion-grue p. 20, 21). Risque : balancement et coincement. Bon geste : crochet à la verticale du centre de
gravité, méthode écrite, personne hors du trajet.

---

## 5. Décisions à soumettre au propriétaire et au formateur

1. **Signaux à bras** : nos formations et le cahier camion-grue suivent les signaux nord-américains (CSA, ASME) ; le document du chargeur suit des signaux européens et dit autre chose pour « Arrêt ». Lequel enseigner ? Nous proposons les signaux nord-américains et la correction du document du chargeur. **Décidé par le propriétaire (12 déc.) : signaux nord-américains.**
2. **Lignes électriques** : le cahier camion-grue dit 3 m pour toutes les lignes. Le Code dit 3, 5, 8 ou 12 m selon la tension. Le formateur corrige-t-il son cahier ? Faut-il aussi préciser « moins de 125 000 volts » dans le tour d'inspection du camion-grue ? **Décidé par le propriétaire (12 déc.) : on garde les distances du Code ; l'écart est signalé au formateur.**
3. **Vent** : le cahier dit 12 m/s (environ 45 km/h). Le Code dit « limite du fabricant » et demande un anémomètre. Garde-t-on la formule actuelle et ajoute-t-on l'anémomètre ? **Décidé par le propriétaire (12 déc.) : limite du fabricant et anémomètre (CSTC, art. 2.15.1) ; ajouté au camion-grue 0.8.36.**
4. **Dépôt sur un toit** : le cahier dit « toujours au sol ». La formation camion-grue permet le toit si la structure le supporte, avec un signaleur. Quelle règle retenir ? **Décidé par le propriétaire (12 déc.) : le règlement l'emporte ; le dépôt sur un toit reste permis, après vérification de la résistance du toit et avec un signaleur (formation inchangée).**
5. **Limiteur de portée** : ajouter au camion-grue que le limiteur ne voit pas les fils et arrête seulement aux limites réglées (cahier p. 57) ? **Décidé par le propriétaire (13 déc.) : oui (demande 245).**
6. **Films de Prévention du chargeur** : lesquels des neuf films proposés retenir, après les quatre déjà faits ? **Décidé par le propriétaire (13 déc.) : six films au plus, déjà atteints ; seulement des situations relevées dans la formation et propres à la machine (demande 247).**
7. **Accident Coffrages Synergy** (élingues qui glissent) : l'ajouter comme étude de cas au camion-grue ? **Décidé par le propriétaire (13 déc.) : oui (demande 246).**
8. **Chiffres de manuel pour le chargeur** : écrire 40 cm (godet en transport), 6 km/h (charge suspendue), 50 % (bras de manutention) et 93° (fourche) ? Ils viennent d'un fabricant, pas d'une source officielle. **Décidé par le propriétaire (13 déc.) : garder « environ » ; le manuel du fabricant a le dernier mot (demande 249).**
9. **Levage d'essai** : écrire 150 mm (CSA Z150.3) au lieu de « quelques centimètres », après vérification de la norme ? **Décidé par le propriétaire (13 déc.) : on s'en remet aux normes, environ 15 cm (demande 250).**
10. **Petits ajouts au chargeur** : facultés affaiblies (alcool, médicaments) ; porte fermée et issues de secours ; « jamais de personne au bras de manutention ». **Décidé par le propriétaire (13 déc.) : les trois (demande 251).**
11. **À laisser de côté (hors mandat)** : graissage, techniques de production, instruments d'une marque, mode d'emploi ECO-LIMIT, détail de l'arrimage, inspection des soudures. **Décidé par le propriétaire (13 déc.) : laissés de côté (demande 252).**
