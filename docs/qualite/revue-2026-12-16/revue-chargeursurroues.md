# Revue linguistique et ordre d'importance : CHARGEUR SUR ROUES (demande 264)

Dépôt lu : `/home/user/mathieuocp/chargeursurroues` (lecture seule ; aucun fichier modifié). Textes lus dans l'ordre du
participant : accueil (`index.html`, `WELCOME_VOICE`), section 1 (`SAFETY` = `THEORY` + `STAB_SLIDES` + `TECH`, `src/data.js`),
section 2 (`PARTS`, `SYMBOLS`, `src/explore.js` INTRO), section 3 (`src/films.js`), section 4 (quiz, règles d'or, « Suis-je
prêt ? », « Et après ? »), simulateur (`INSPECTION`, `DRIVE_RULES`, `DRIVE_MISSIONS`, messages de `src/sim.js`).
Sources : `/home/user/mathieuocp/chariotelevateur/docs/sources/` (le dépôt du chargeur n'a pas de dossier `docs/sources`).

## Résumé (10 lignes)

1. Langue déjà bonne (note 90,3 au dernier tour) : peu de fautes ; les défauts restants sont surtout des **redites** et quelques **phrases déplacées**.
2. **Aucune statistique de fréquence propre au chargeur** n'est dans les sources ; l'ordre proposé repose sur la **gravité** (effets « décès » listés par la fiche CNESST *Chargeuse frontale en cour d'usine*, 2025, p. 16 à 21) et sur les obligations du RSST et du CSTC.
3. Problème principal d'ordre : les thèmes de Sécurité suivent l'ordre **chronologique** des anciennes fiches (ÉPI avant ceinture, plein avant cadenassage, godet bas en 15e point du thème « Rouler godet bas »).
4. Propositions clés : thème Cabine = **ceinture / ROPS d'abord** ; Stabilité = **godet bas d'abord** ; Arrêt = **stationner, cadenasser, fuite, puis plein** ; Chargement = **camion (personne exposée) d'abord** ; Manutention = **« jamais de personne sur le bras » d'abord**.
5. Pièces : commencer par **Cabine et sécurité** (ROPS, ceinture, alarme de recul), puis l'équipement de travail, puis châssis (articulation et barre avant contrepoids) ; le contrepoids passe en fin de groupe.
6. Films : **recul (piéton)** d'abord, puis pente, ligne, articulation, quitter la cabine, camion ; même ordre pour le quiz des films (non mélangé).
7. Phrases déplacées : alcool dans « Démarrer assis » (→ thème Loi, LSST art. 49.1) ; « bord d'une excavation » dans Lignes électriques (→ Surplomb) ; « modifier la machine » dans Cadenassage (→ Loi ; et le CSTC 3.10.1 h exige l'attestation d'un **ingénieur**, pas seulement l'accord du fabricant).
8. Incohérences : le simulateur avertit à **10 km/h** alors que la vitesse par défaut va à **13 km/h** ; cabine « deux sorties » (pièces) contre « selon votre machine, une fenêtre » (Sécurité) ; durées du Guide de séance ≠ durées des étapes ; dessins de deux règles d'or mal choisis.
9. Sources à ajouter (citations, sans reformuler) : RSST art. 277-278 et CSTC 3.10.3 (ROPS/FOPS), CSTC 3.10.12 (alarme de recul), CSTC 3.10.1 b (vérification quotidienne), CSTC 3.10.3.2-3.10.3.3 (manutention et levage avec une chargeuse).
10. À harmoniser dans les quatre formations : « Loi » en tête ; dans chaque thème, **le geste qui protège la vie d'abord**, l'entretien et la fin de quart en dernier ; films ouverts par le heurt d'un piéton.

---

## A. Ordre proposé, liste par liste

Critère (spec) : 1) le plus à risque (gravité, puis fréquence si une source la donne), 2) ce qui protège le plus, 3) le reste.
Fréquences : **sans source** au dossier pour le chargeur. Gravité : la fiche CNESST *Risques… conductrice et conducteur de
chargeuse frontale en cour d'usine* (janvier 2025, `Chargeuse_cour_usine.txt`) liste « Décès » pour : zones d'écrasement et
coincement (p. 16-17), contact véhicule–piéton (p. 18-19), chutes et **basculement de la chargeuse** (p. 19-20), incendies (p. 21).
Elle place en tête de ses mesures : interdire les piétons, restreindre le recul, **garder le godet le plus bas possible** (p. 19),
et pour les chutes et le basculement : restreindre le levage, **interdire le levage de personnes**, entretien, godet bas (p. 20).

### A1. Ordre des thèmes de Sécurité (`SAFETY`, `src/data.js:494-504`)

Le propriétaire juge l'ordre des titres correct : **aucun changement proposé**. Ordre actuel : Loi, Charge, Stabilité, Cabine,
Piétons, Distances, Chargement, Manutention, Arrêt. Remarque pour les quatre : Piétons est 5e ici, « Personnes » 6e au pont,
« Circulation » 8e au chariot. Si les quatre doivent suivre la même logique (gravité), Piétons pourrait monter en 3e
partout ; à décider une seule fois pour les quatre.

### A2. Ordre des fiches d'origine dans chaque thème (`theme(...)`, `src/data.js:495-503`)

Le premier titre de la liste donne le risque du thème (`d`) et le premier dessin : changer l'ordre change donc la phrase
d'ouverture et l'image, ce qui est voulu.

| Thème | Ordre actuel | Ordre proposé | Justification (source) |
|---|---|---|---|
| Loi | Connaître sa machine et son manuel ; Lire les autocollants | inchangé | Cadre légal d'abord (raison pédagogique, comme les trois autres formations). |
| Charge | Charge de basculement ; Respecter la charge nominale ; Poids du godet | inchangé | La définition doit précéder la règle (enseignement explicite). |
| Stabilité | Godet bas virages/pentes (schéma) ; Pentes : côté lourd en haut ; Rouler godet bas et cavé | **Rouler godet bas et cavé ; Pentes : côté lourd en haut ; Godet bas virages/pentes (schéma)** | Le titre du thème est « Rouler godet bas… » mais ce geste arrive au 15e point. Le godet bas est la mesure que la fiche CNESST répète contre le heurt de piéton et le basculement (p. 19 mesure 3 ; p. 20 mesure 6). Le schéma à régler devient l'explication du geste (« pourquoi »). |
| Cabine | ÉPI ; Monter face à la machine ; Démarrer assis, ceinture ; Rester attaché | **Rester attaché (ROPS, ceinture) ; Démarrer assis, ceinture ; Monter face à la machine ; ÉPI** | Renversement = risque le plus grave du thème (« décès », fiche CNESST p. 19-20) ; ROPS obligatoire (RSST art. 277-278 ; CSTC art. 3.10.3). Aujourd'hui le thème « Monter face à la machine et rester attaché » s'ouvre sur « Hors de la cabine, vous devenez un piéton », sans lien avec son titre. Chute à la montée : blessures (fracture), moins grave. |
| Piétons | Piétons hors du rayon ; Articulation ; Un seul signaleur | inchangé | Heurt de piéton en tête (fiche CNESST p. 18-19). |
| Distances | Lignes électriques ; Surplomb | inchangé | Électrisation en tête. |
| Chargement | Tas ; Creuser et niveler ; Camion | **Camion ; Tas ; Creuser et niveler** | Le camion expose une personne (le chauffeur) à la chute de matériau ; le tas et le nivellement exposent surtout la machine (patinage, choc). |
| Manutention | Fourches ; Bras de manutention | **Bras de manutention ; Fourches** | Le bras porte une charge suspendue près des personnes et touche au levage de personnes, que la fiche CNESST interdit (p. 20, mesure 3). |
| Arrêt | Stationner ; Plein en fin de quart ; Cadenasser ; Fuite au carton | **Stationner ; Cadenasser ; Fuite au carton ; Plein en fin de quart** | Cadenassage obligatoire avant tout travail dans la zone dangereuse (RSST art. 196) ; coincement et amputation (fiche CNESST p. 16-17). La fiche Plein a pour risque une eau de condensation qui abîme l'injection : un dommage à la machine, le moins grave du thème. |

### A3. Ordre des points dans chaque fiche (`THEORY`, `STAB_SLIDES`, `TECH`)

Numéros = rang actuel des alinéas `p` (1 = premier).

| Fiche (fichier:ligne) | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Connaître sa machine (`data.js:72-83`) | 1 CNESST/LSST 186 ; 2 employeur forme (LSST 51) ; 3 manuel ; 4 essayer les commandes ; 5 règles de l'employeur (LSST 49) | **2 ; 5 ; 3 ; 4 ; 1** | Ce qui concerne directement le participant d'abord : être formé (51), puis ses propres obligations (49). Le rôle de la CNESST est une information de contexte : en dernier. Le risque d'ouverture (« erreur de commande ») se relie alors aux points 3 et 4. Les citations restent mot pour mot. |
| Autocollants (`:84-95`) | DANGER ; AVERTISSEMENT ; ATTENTION ; AVIS ; propres et lisibles | inchangé | Déjà du plus grave au moins grave. |
| ÉPI (`:96-105`) | ÉPI de base ; lunettes, gants ; vêtements ajustés | inchangé | |
| Monter et descendre (`:106-117`) | 3 points ; face à la machine ; marche par marche ; marches propres ; mains courantes plutôt que volant | **3 points ; face à la machine ; mains courantes plutôt que volant ; marche par marche ; marches propres** | Le point « volant ou levier » protège d'un mouvement de la machine (bras qui bouge) : plus important que la propreté. |
| Démarrer assis (`:118-130`) | 1 alcool ; 2 assis ; 3 ceinture ; 4 zone libre, klaxon ; 5 frein, point mort ; 6 temps froid | **3 ; 2 ; 5 ; 4 ; 6** ; point 1 déplacé au thème Loi | La ceinture protège la vie (renversement). Le point Alcool n'a pas de lien avec le risque de la fiche (siège vide) : voir B. |
| Rester attaché (`:131-143`) | 1 ROPS ; 2 FOPS ; 3 renversement : restez dans la cabine ; 4 cabine intacte ; 5 porte ; 6 issues | **1 ; 3 ; 4 ; 2 ; 6 ; 5** | Le geste en cas de renversement suit directement la ROPS qu'il utilise. |
| Piétons (`:144-155`) | 1 hors du rayon ; 2 avant de reculer ; 3 signaleur ; 4 vitres propres ; 5 seul dans la cabine + personne dans le godet | **1 ; 2 ; 5 (seulement « jamais une personne dans le godet ») ; 3 ; 4** ; « Circulez seul » en fin | Levage de personnes interdit (fiche CNESST p. 20). |
| Articulation (`:157-165`) | hors de l'espace ; barre pour l'entretien ; retirer la barre | inchangé | |
| Lignes électriques (`:166-178`) | 1 distances ; 2 ailleurs, mêmes distances ; 3 Info-Excavation + bord d'excavation ; 4 contact : restez ; 5 feu : sautez ; 6 petits pas | **1 ; 2 ; 4 ; 5 ; 6 ; 3** (et « bord d'une excavation » → fiche Surplomb) | Les gestes d'urgence électrique doivent suivre la distance, sans être coupés par les conduites souterraines. |
| Pentes (`:179-191`) | ligne droite ; côté lourd en haut ; godet chargé ; godet vide ; godet bas, tourner sur le plat ; point mort | **côté lourd en haut ; godet chargé ; godet vide ; ligne droite ; tourner sur le plat ; point mort** | Le titre et la règle d'or portent sur le côté lourd ; « ligne droite » reste juste après. |
| Fuite au carton (`:192-203`) | carton ; urgence ; relâcher la pression ; extincteur ; débris | **carton ; urgence ; relâcher la pression ; débris ; extincteur** | Enlever les débris prévient le feu ; l'extincteur sert après. |
| Stationner (`data.js:204-215`) | 1 sol plat, cales ; 2 godet au sol, point mort, frein ; 3 verrouiller ; 4 ralenti, moteur, clé ; 5 arrêter le moteur avant de quitter | **2 ; 3 ; 4 (fusionné avec 5) ; 1** | Le risque de la fiche est le godet qui descend et la machine qui bouge : le godet au sol d'abord. Le point 5 redit le point 4 (voir B). |
| Cadenasser (`:216-228`) | cadenassage ; godet au sol ; barre ; graissage ; modifier la machine | **cadenassage ; godet au sol ; barre ; graissage** ; « modifier la machine » → thème Loi | Voir B. |
| Rouler godet bas (`TECH`, `:232-242`) | godet bas ; caver ; vitesse, virages ; vue cachée → marche arrière | inchangé | |
| Tas (`:243-253`) | inchangé | inchangé | Ordre des gestes = ordre du cycle. |
| Camion (`:265-277`) | 1 placement, cycle en V ; 2 à côté de la cabine, jamais au-dessus d'une personne ; 3 chauffeur dans sa cabine ; 4 lever avant d'arriver ; 5 dos au vent ; 6 reculer avant d'abaisser | **2 ; 3 ; 1 ; 4 ; 6 ; 5** | La protection du chauffeur d'abord. |
| Surplomb (`:278-287`) | hors de la zone ; abattre par le haut ; tas plus bas | inchangé (+ « bord d'une excavation » ajouté ici) | |
| Fourches (`:288-299`) | talon ; inclinées, basses ; charge nominale ; vérifier ; souder | **talon ; charge nominale ; inclinées, basses ; vérifier ; souder** | La charge nominale est la limite de stabilité ; elle suit le placement. |
| Bras de manutention (`:300-313`) | 1 bras homologué ; 2 verrouillage ; 3 élingues ; 4 lentement, câble guide ; 5 loin des personnes, verticale ; 6 vent ; 7 jamais de personne | **7 ; 5 ; 1 ; 2 ; 3 ; 4 ; 6** | Interdiction absolue en tête (fiche CNESST p. 20 : « Ne pas utiliser la chargeuse comme équipement de levage de travailleurs ») ; puis la zone sous la charge (CSTC 3.10.3.2 b et 3.10.3.3 a : aucun travailleur sous les bras de levage ou sous la charge). |
| Un seul signaleur (`:314-324`) | une seule personne ; convenir ; toute personne : arrêt ; perdu de vue : arrêtez | **une seule personne ; toute personne : arrêt ; perdu de vue : arrêtez ; convenir** | Les règles d'arrêt protègent la vie ; l'entente préalable est de la préparation. |
| Plein en fin de quart (`:325-334`) | plein, moteur arrêté ; nettoyer ; noter les défectuosités | **noter les défectuosités ; plein, moteur arrêté ; nettoyer** | Une défectuosité non signalée met le prochain conducteur en danger. CSTC 3.10.1 d : moteur arrêté au plein (déjà dit). |
| Charge de basculement / nominale / poids (`STAB_SLIDES`, `:455-477`) | définition ; nominale ; fiche technique ; 50 % godet ; 80/60 % fourches ; braquage max ; réduire la charge ; poids | définitions ; fiche technique ; **réduire la charge** ; fourches ; poids | Retirer les redites (B). Le geste « réduisez la charge » monte. |
| Godet bas virages et pentes (`:467-472`) | ce qui réduit la stabilité ; godet levé ; marge faible : abaissez | inchangé | |

### A4. Pièces du chargeur (`PART_GROUPS`, `PARTS`, `src/data.js:352-379`)

Exemple du propriétaire : le groupe « Châssis et roues » met le contrepoids en 8e, après le châssis avant et arrière.

| Liste | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Groupes | Vue d'ensemble ; Châssis et roues ; Équipement de travail ; Cabine et sécurité | **Vue d'ensemble ; Cabine et sécurité ; Équipement de travail ; Châssis et roues** | Vue d'ensemble d'abord (raison pédagogique). La cabine porte ce qui protège la vie : ROPS/FOPS (RSST 277-278, CSTC 3.10.3), ceinture, alarme de recul (CSTC 3.10.12). L'équipement de travail (bras, godet) crée les zones d'écrasement (fiche CNESST p. 16-17). |
| Cabine et sécurité | cabine ; marches ; rétroviseurs ; phares ; gyrophare ; alarme de recul ; échappement | **cabine ROPS/FOPS ; alarme de recul ; rétroviseurs ; marches ; gyrophare ; phares ; échappement** | Recul et angle mort = heurt de piéton (fiche CNESST p. 18-19, mesure 2 « restreindre les manœuvres de recul »). |
| Équipement de travail | bras ; vérins de levage ; vérin de cavage ; timonerie ; attache ; godet ; lame ; dents | **bras ; vérins de levage ; godet ; attache rapide ; vérin de cavage ; timonerie ; dents ; lame** | Bras et vérins de levage : « jamais sous le bras levé ». Attache mal verrouillée : chute de l'outil. Lame et dents : usure. |
| Châssis et roues | châssis avant ; châssis arrière ; articulation ; vérins de direction ; barre ; essieu oscillant ; roues ; contrepoids ; capot | **articulation ; barre de verrouillage ; vérins de direction ; roues et pneus ; essieu oscillant ; contrepoids ; châssis avant ; châssis arrière ; capot** | Articulation = coincement mortel (fiche CNESST p. 17). Pneus : explosion au soudage et au gonflage. Contrepoids : stabilité, sans geste à risque immédiat. Châssis : description. |

Le quiz « Nommer la pièce » et le test de classement suivent `order()` ou sont mélangés : rien d'autre à changer.

### A5. Poste de conduite (`SYMBOLS`, `src/data.js:385-414`)

| Groupe | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Voyants d'alerte (rouges) | huile moteur ; température moteur ; pression de freinage ; direction de secours ; alarme centrale | **pression de freinage ; direction de secours ; alarme centrale ; huile moteur ; température moteur** | Perte de freinage ou de direction = perte de contrôle de la machine (personnes) ; huile et température = dommage au moteur. |
| Voyants d'alerte (jaunes) | batterie ; filtre à air ; transmission ; huile hydraulique ; carburant | **huile hydraulique ; transmission ; batterie ; carburant ; filtre à air** | L'huile hydraulique touche le bras et la direction. |
| Témoins et interrupteurs | frein de stationnement ; préchauffage ; ceinture ; clignotants ; feux de route ; phares ; gyrophare ; essuie-glace ; suspension ; flottement ; retour au creusage ; verrouillage hydraulique | **ceinture ; frein de stationnement ; verrouillage hydraulique ; flottement ; gyrophare ; phares de travail ; essuie-glace ; suspension ; retour au creusage ; clignotants ; feux de route ; préchauffage** | Ceinture (renversement), frein (machine qui avance seule, film 6), verrouillage (geste involontaire), flottement (bras qui descend seul). |
| Commandes | levage ; cavage ; rétrogradation ; sélecteur ; klaxon ; clé | **sélecteur de marche ; levage ; cavage ; klaxon ; clé ; rétrogradation** | Le sélecteur au point mort sert au démarrage et au stationnement (film 6). |

Attention : `DASH_ART` (`src/explore.js:10`) montre les 4 premiers voyants du groupe 0 : l'image changera avec l'ordre (souhaité : freinage et direction en tête).

### A6. Films de Prévention (`FILMS`, `src/films.js:236-…`) et quiz des films (`QUIZ` s:'demo', `data.js:520-526`, non mélangé)

| Ordre actuel | Ordre proposé | Justification |
|---|---|---|
| 1 Pente (basculement) ; 2 Recul (piéton) ; 3 Articulation (coincement) ; 4 Ligne (électrisation) ; 5 Camion (chute de matériau) ; 6 Quitter (machine qui avance seule) | **1 Recul ; 2 Pente ; 3 Ligne ; 4 Articulation ; 5 Quitter ; 6 Camion** | Le heurt de piéton ouvre les mesures de la fiche CNESST (p. 19 : interdire les piétons, restreindre le recul) et touche une autre personne que le conducteur. Puis basculement et électrisation (décès). Le camion vient en dernier : le chauffeur est sous un toit de cabine. Fréquences : sans source. Le quiz des films suit le même ordre (questions 1 à 6 réordonnées). |

### A7. Règles d'or (`GOLDEN_RULES`, `src/data.js:597-608`)

| Ordre actuel | Ordre proposé |
|---|---|
| 1 vérification journalière ; 2 trois points ; 3 ceinture ; 4 piétons ; 5 articulation ; 6 godet bas ; 7 pente ; 8 charge nominale ; 9 lignes ; 10 stationnement | **1 ceinture ; 2 piétons ; 3 godet bas ; 4 pente, côté lourd en haut ; 5 charge nominale ; 6 lignes électriques ; 7 articulation ; 8 stationnement ; 9 vérification journalière ; 10 trois points d'appui** |

Justification : renversement et heurt de piéton d'abord (fiche CNESST p. 18-20), puis les causes du renversement (godet levé,
pente, surcharge), électrisation, coincement, puis les gestes de préparation. La vérification journalière reste une
obligation (CSTC art. 3.10.1 b : vérifiée « quotidiennement » par une personne expérimentée) ; si le propriétaire préfère un
ordre chronologique pour cette liste, garder « vérification » en tête et le dire : c'est le seul cas où la chronologie se défend.
La voix lit « Règle N » : elle suit l'ordre sans autre changement.

### A8. Autres listes

| Liste | Avis |
|---|---|
| « Suis-je prêt ? » (`READY`, `:610-618`) | Grouper par section : risques ; charge de basculement ; méthodes ; pièces ; voyants ; vérification ; transport godet bas. Aujourd'hui les renvois sautent de section en section (theory, discover, theory, theory, discover, drive, drive). |
| « Et après ? » (`NEXT_PATH`) | Garder : ordre chronologique du parcours (raison pédagogique). |
| Inspection (`INSPECTION`, `:639-670`) | Garder l'ordre du tour de la machine (raison pédagogique et pratique). Au poste : **ceinture, freins et direction, voyants…, bras et godet** si le formateur l'accepte ; sinon garder l'ordre du test des voyants au contact. |
| Règles du simulateur (`DRIVE_RULES`, `:674-682`) | Aucune règle sur les **piétons**, alors que le simulateur en place et les note (`sim.js:734-739`). Proposé : ceinture ; piétons et marche arrière ; godet bas ; virages ; lever près du camion ; tas ; caver. |
| Missions (`DRIVE_MISSIONS`) | Garder : ordre du cycle de travail. |
| Signaux (`SIGNALS`) | Arrêt, arrêt d'urgence en tête : déjà bon. |
| Quiz de section et de révision | Mélangés à l'affichage (`main.js:1577-1593`) : l'ordre du fichier n'a pas d'effet, sauf le quiz des films (A6). |

---

## B. Phrases à corriger ou à retirer

Citations de loi : aucune n'est reformulée ci-dessous ; seuls des déplacements ou des ajouts de référence sont proposés.

| Lieu | Texte actuel | Proposition | Raison |
|---|---|---|---|
| `data.js:122` (Démarrer assis, p1) | « Ne conduisez **jamais** sous l'effet de l'**alcool**, de **médicaments** ou de **drogues**. Ils réduisent vos réflexes et votre jugement. » | **Déplacer** au thème Loi, après LSST art. 49, en ajoutant la référence (LSST, art. 49.1). | Sans lien avec le risque de la fiche (moteur démarré siège vide). L'obligation existe : LSST art. 49.1 (`LSST-S-2.1.txt:303`). |
| `data.js:172` (Lignes, p3) | « … Restez loin du **bord d'une excavation**, car le sol peut s'affaisser. » | **Déplacer** cette phrase dans la fiche Surplomb. | Phrase déposée dans la fiche électrique : effondrement du sol ≠ électrisation. |
| `data.js:171` | « Ces distances s'appliquent aux chantiers de construction. Ailleurs, … respectez les **mêmes distances**. » | « Ces distances viennent du Code de sécurité pour les travaux de construction. Ailleurs, l'employeur fixe la distance ; appliquez au moins les mêmes. » ou citer une source. | Exigence hors chantier **sans source** au dossier (règle 187 : dire qui décide). |
| `data.js:224` (Cadenasser, p5) | « Obtenez l'accord du **fabricant** avant de modifier la machine, car sa stabilité peut changer. » | **Déplacer** au thème Loi (Connaître sa machine) et vérifier : sur un chantier, le CSTC art. 3.10.1 h exige « une attestation signée et scellée d'un ingénieur ». | Sans lien avec le cadenassage ; contenu incomplet par rapport au CSTC. |
| `data.js:211-212` (Stationner, p4 et p5) | « Si le manuel du fabricant le demande, laissez d'abord tourner le moteur au ralenti : le ralenti laisse refroidir le moteur. Arrêtez-le ensuite et retirez la **clé**. … » / « Arrêtez toujours le moteur avant de quitter la cabine, sauf si la procédure du site demande le contraire. » | Une seule phrase : « Arrêtez le moteur et retirez la **clé** : personne d'autre ne peut alors démarrer la machine. Si le manuel le demande, laissez d'abord le moteur au ralenti quelques minutes pour qu'il refroidisse. » Retirer p5. | Redite (signalée au dernier tour : « ralenti… ralenti, moteur… moteur ») ; « sauf si la procédure… le contraire » contredit « toujours » et n'a pas d'exemple. |
| `data.js:462` et `:464` (Respecter la charge nominale, p1 et p3) | « Pour un **godet**, la charge nominale égale **50 %**… » ; « Au **braquage maximal**, la machine est pliée au maximum… » | **Retirer** les deux. | Redites mot pour mot de `STAB_TEXT[0]` et `[1]`, lues juste avant dans le même thème. |
| `data.js:470` (Godet bas virages, p1) et `:238` (Rouler godet bas, p2), `:191` (Pentes, p4) | « Le **godet levé** monte le centre de gravité… » ; « Adaptez la vitesse au terrain… » ; « Gardez le godet **bas**… Adaptez la **vitesse** au terrain. » | Garder une seule fois chaque idée dans le thème Stabilité (après le réordonnancement A2). | Trois redites dans un même thème (godet levé, vitesse, godet bas). |
| `data.js:152` (Piétons, p5) | « Circulez **seul** dans la cabine : … Ne levez **jamais** une personne dans le godet : elle peut tomber ou rester coincée. » | Deux alinéas : l'interdiction du godet en 3e (A3) ; « Circulez seul » en dernier. | Deux règles sans lien dans un alinéa ; l'interdiction absolue est noyée en fin de phrase. |
| `data.js:76` (Loi, p1) | « Au Québec, la **CNESST** est l'organisme public… (LSST, art. 186). » | Inchangé, mais placé en dernier (A3). | En tête, il ne répond pas au risque annoncé (« erreur de commande ») : on ne voit pas pourquoi la phrase suit. |
| `data.js:98` (ÉPI, d) | « Hors de la cabine, vous devenez un **piéton** sur le chantier… » | Inchangé si l'ordre A2 est retenu. | Aujourd'hui c'est la phrase d'ouverture d'un thème intitulé « … rester attaché » : décalage titre / première phrase. |
| `data.js:199` (Fuite, p4) | « Si la machine a un **extincteur**, … Hors du vert, l'extincteur n'est pas assez chargé. Son examen complet se fait lors de l'entretien périodique prévu par l'employeur : l'étiquette donne la date du dernier examen. » | « Si la machine a un **extincteur**, vérifiez qu'il est **en place** et que l'aiguille est **dans le vert**. Hors du vert, il n'est pas assez chargé. » | Quatre phrases ; la dernière est une information d'entretien sans geste pour le participant. |
| `data.js:327` (Plein, d) | « Dans un réservoir à moitié vide, de l'eau se **condense** pendant la nuit. Cette eau abîme ensuite le système d'injection. » | Garder, mais le risque de sécurité de la fiche est le **feu** au plein (déjà dit en p1) ; ou ouvrir sur « Une défectuosité non notée met en danger la personne du quart suivant. » | Le risque affiché est un dommage à la machine, dans une section Sécurité. |
| `data.js:137` (Rester attaché, p3) | « Tenez fermement le volant et penchez-vous du côté opposé au renversement. » | Ajouter la source (manuel du fabricant) ou écrire « selon le manuel de votre machine ». | **Sans source** au dossier du chargeur. |
| `data.js:295` (Fourches, p4) | « Retirez du service une fourche dont la lame a perdu **10 %** de son épaisseur. » | Citer la source ou écrire « selon le fabricant ». | **Sans source** au dossier du chargeur (la valeur vient des normes de chariots élévateurs). |
| `data.js:678` (`DRIVE_RULES`, 4) | « … godet **bas**, à environ 40 cm du sol ou selon le manuel… » | « … godet **bas**, juste assez haut pour franchir les obstacles… » (comme la fiche `TECH` et le quiz). | 40 cm sans source ; la fiche CNESST dit « le plus bas possible » (p. 19). Deux formulations pour une même règle. |
| `data.js:300-313` (Bras de manutention) | — | Ajouter, sans reformuler, la référence CSTC art. 3.10.3.2 et 3.10.3.3 (manutention selon une méthode écrite de l'employeur ; levage limité aux égouts, aqueducs, ponceaux et sautage ; élingue aux dents du godet interdite). | Point ouvert 9 du dernier tour, toujours ouvert. |
| `data.js:135` (Rester attaché, p1) | « … la structure **ROPS** (ISO 3471). » | Ajouter « (RSST, art. 277 ; CSTC, art. 3.10.3) ». | Obligation québécoise disponible dans les sources ; la norme seule ne dit pas que c'est exigé. |
| `data.js:149` (Piétons, p2) | « … Vérifiez aussi que l'**alarme de recul** sonne… » | Ajouter « (CSTC, art. 3.10.12) ». | Alarme exigée sur les engins de terrassement. |
| `data.js:404` (`SYMBOLS.kickdown`) | d : « … plus de force dans le tas » ; act : « … Le premier rapport donne plus de force… » | act : « Utilisez-le en entrant dans le tas à basse vitesse : vous évitez ainsi le choc. » | Redite signalée au dernier tour (B4). |
| Quiz `data.js:520` et `:544` | « Le godet est chargé. Comment descendez-vous une pente ? » (films) et « Le godet est chargé. Comment descendre une pente ? » (Sécurité) | Changer la question des films : « Dans le film, qu'est-ce qui a fait basculer le chargeur ? » | La même question peut sortir deux fois dans la révision. |
| `CLAUDE.md` du dépôt (consigne interne, pas un texte affiché) | « RSST (art. 188.1 à 188.13, cadenassage) » | « RSST (art. 195 à 207) » | L'art. 188.1 est « (Remplacé) » ; les textes affichés citent déjà 195 à 207, correctement. |

---

## C. Incohérences texte / image / voix

| Lieu | Constat | Proposition |
|---|---|---|
| `sim.js:723` contre `DRIVE_KEYS` (`data.js:689`) et Réglages | Le message dit « La vitesse dépasse 10 km/h, la limite du chantier », mais le rapport 2 va à **13 km/h par défaut** (choix 10, 13, 16, 20). Le participant est noté en faute à une vitesse que le simulateur lui permet. | Lier le seuil au réglage (`S.maxKmh`) ou fixer le rapport 2 à 10 km/h par défaut. |
| `PARTS.cabine` (`data.js:372`) contre `THEORY` Rester attaché (`:140`) | « La cabine a **deux sorties** : la porte et une sortie de secours » contre « la porte et, **selon votre machine**, une fenêtre ouvrable ». | Aligner sur la fiche : « … la porte et, selon le modèle, une sortie de secours. » |
| Guide de séance (`index.html`) contre `STEPS.min` (`data.js:16-26`) | Sécurité : 60–90 min contre 45 ; Le chargeur : 45–60 min contre 30. | Une seule durée par section. |
| Règle d'or 1 (`data.js:598`) | « Faites la vérification journalière… » avec le dessin `manuel` (le manuel de l'opérateur). | Dessin d'inspection (`src/inspection-art.js`, p. ex. le tour de la machine). |
| Règle d'or 8 (`data.js:605`) | « Respectez la charge nominale de l'outil » avec le dessin `fourches`. | Dessin `stabCote` ou `stabPoids` (godet, l'outil principal de la formation). |
| Film 6 Quitter (`films.js:524`) | « À retenir » : « posez le godet au sol, serrez le frein, arrêtez le moteur et retirez la clé ». Le bon geste filmé montre aussi le **point mort** et le **verrouillage des commandes**, que la fiche Stationner et la règle d'or 10 nomment. | « … posez le godet au sol, mettez le point mort, serrez le frein, verrouillez les commandes, arrêtez le moteur et retirez la clé. » |
| Voix de la section 1 (`STEPS[1].voice`) | Nomme les 9 vignettes dans l'ordre de l'écran : cohérent. Si l'ordre des fiches change (A2), rien à changer ici. | — |
| `WELCOME_CHOICES` (« 33 questions ») | Vérifié par calcul : `quizBase('placement')` donne bien 33. Le nombre changera si des questions sont ajoutées (ROPS, CSTC). | Recompter après tout ajout. |
| Thème Cabine | Le premier dessin du thème est celui des ÉPI ; le titre parle de monter et de rester attaché. | Réglé par l'ordre A2 (dessin ROPS en premier). |
| Films : voix et écran | Les légendes (`cap`) et les arrêts (`say`) disent la même chose que l'image, dans le même ordre (`filmTexts()`) : rien à signaler. | — |
| Choix d'ordre à rendre communs aux quatre formations | (1) « Loi » en tête ; (2) dans chaque thème, l'interdiction absolue ou le geste qui protège la vie en premier, l'entretien et la fin de quart en dernier ; (3) films : heurt d'une personne en premier ; (4) pièces : vue d'ensemble, puis ce qui protège la personne (cabine, protège-conducteur, ceinture, alarme), puis l'équipement de travail, puis la structure ; (5) règles d'or par gravité ; (6) listes chronologiques gardées pour l'inspection, les missions et « Et après ? ». | À décider une fois pour les quatre. |
