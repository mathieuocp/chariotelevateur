# Revue linguistique et ordre d'importance — formation CAMION-GRUE (demande 264)

Dépôt : `/home/user/camiongrue` (lu, rien modifié). Lecture de tout le texte dans l'ordre du participant : accueil,
Sécurité (15 vignettes), Le camion-grue (pièces), Prévention, Signaux, Révision, Simulateur (exercices, missions,
messages, visite guidée, démonstration), quiz, narration. Extraction : `tools/qualite/extraire.mjs` (786 textes).

## Résumé (10 lignes)

1. Le texte est propre (tour 3 de qualité : 90/100) ; peu de phrases fautives, mais **l'ordre des points suit souvent la chronologie ou l'ordre des articles, pas le risque**.
2. **Sécurité** : garder le cadre légal en tête (raison pédagogique), puis commencer la sécurité générale par **Électricité + Contact** (première cause de mortalité au levage : CNESST, *Gréage et levage*, p. 7 et p. 141), puis **Stabilisateurs → Planifier → Capacité** (renversement), puis Zone, Élingues, Position, Inspection, Plateau.
3. Dans les vignettes, l'**interdiction absolue** passe en premier : « Ne laissez jamais personne sous une charge suspendue » est **au 5e rang sur 5** dans « Zone » (l'ÉPI est 1er) ; « Déplacez la charge en l'éloignant de vous » est 2e dans « Position » ; l'appel au distributeur (couper la ligne) est 6e sur 6 dans « Électricité ».
4. **Pièces** : la liste commence par Cabine, Châssis, Plateau (groupe « Camion porteur ») ; proposer Vue d'ensemble → Stabilisation → Commandes et sécurité (limiteur d'abord) → Levage (crochet, linguet d'abord) → Grue articulée → Camion porteur.
5. **Prévention** : commencer par le cas de la **ligne électrique (EN004204)**, puis les cas de camion-grue (EN004130, EN004136), puis ceux d'autres grues (Coffrages Synergy, Pronex).
6. **Signaux** : commencer par Arrêt d'urgence, Arrêt, Tout arrêter ; treuil auxiliaire et distance restante à la fin. **Règles d'or** : lignes, contact, stabilisateurs d'abord ; inspection en dernier.
7. À garder : progression des exercices et des missions du simulateur (du simple au complexe) ; NEXT_PATH (chronologique) ; l'ordre du QUIZ dans data.js est sans effet (questions mêlées à l'affichage).
8. Phrases : 30 relevés (B), surtout des points qui réunissent 2 ou 3 idées sans lien, des répétitions dans la même phrase, « aussi » sans antécédent, « flèche gauche » (touche) confondu avec la flèche de la grue.
9. Incohérences (C) : voix de la Prévention (« choisissez la mesure ») contre deux questions « Pourquoi… » ; CCQ « 30 t » à l'écran Sources seulement ; rapport Coffrages Synergy absent des Sources ; seuil du témoin jaune (90 % au simulateur, « voir le fabricant » à la fiche).
10. **Attention technique** : les scènes des illustrations sont liées au numéro du point (`show: N`, `on: [N]` dans `src/illustrations.js`) ; tout changement d'ordre des points ou des vignettes demande de renuméroter les scènes, la voix de la section 1 (`cards`) et `PART_GROUPS`/`CAT_SHORT`/`CAT_ILLUS`.

Sources utilisées (toutes dans `/home/user/mathieuocp/chariotelevateur/docs/sources/`) :
- **Gréage** = CNESST, *Gréage et levage – Guide de sécurité* (`guide-greage-levage.txt`) : p. 7 (« La cause la plus fréquente d'accident mortel chez les gréeurs est l'électrocution par suite du contact … avec une ligne électrique ») ; p. 137 (« Plus de 50 % des accidents mettant en jeu une grue mobile sont le fait d'erreurs commises pendant le montage et le démontage » ; « ne pas improviser ») ; p. 141 (« Le contact avec une ligne à haute tension constitue la principale cause de mortalité associée aux travaux de levage » ; le distributeur peut couper le courant s'il est averti à l'avance).
- **Grutier** = CNESST, fiche des risques du grutier (`Grutier.txt`) : p. 7-8 (électricité ; mesures de prévention dans l'ordre : 1 mise hors tension, 2 mesures convenues avec le distributeur, 3 limiteur de portée) ; p. 25-26 (renversement : sol meuble ou incliné, creusement, capacité du sol, surcharge ; mesures : distance des creusements, capacité portante du sol, cales).
- **CSTC** (`CSTC-S-2.1-r4.txt`) : art. 2.15.1 (inspection quotidienne, périodique, orage, vent, anémomètre), 3.10.4 par. 4 (personne sous une charge), 5.2.1 (distances). **LSST** art. 49 et 51.
- **Cahier** = *Camion grue – Cahier du participant* (PDF du formateur, extrait en texte) : diligence raisonnable (p. 6-8 : la formation fait partie du devoir de prévoyance).
- Aucune statistique de fréquence propre aux camions-grues (grues articulées) n'est dans les sources : l'ordre entre renversement, chute de charge et coincement est donc fondé sur la gravité décrite par les guides (Grutier p. 25-26) et sur les cas de la CNESST, **sans statistique chiffrée**.

---

## A. Ordre proposé, liste par liste

### A1. Vignettes de la Sécurité (`src/data.js` : `THEORY` l. 81-139, `SAFETY` l. 140-264 ; voix `STEPS[1].voice` et `cards` l. 24-30)

| Rang | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| 1-5 | Formation, Travailleur, Employeur, Refus, Normes | **inchangé** | Cadre légal d'abord : raison pédagogique (comme le chariot, « Cadre légal » en tête). |
| 6 | Planifier | **Électricité** (Garder la distance des lignes) | Principale cause de mortalité au levage (Gréage p. 7 et p. 141). |
| 7 | Zone | **Contact** (que faire) | Suite directe de l'électricité ; geste qui sauve après l'erreur. |
| 8 | Électricité | **Stabilisateurs** | Renversement (Grutier p. 25-26) ; plus de 50 % des accidents de grue mobile surviennent à l'installation (Gréage p. 137). |
| 9 | Contact | **Planifier** | Poids total et portée : prépare directement « Capacité » (renversement par surcharge, Grutier p. 26). |
| 10 | Stabilisateurs | **Capacité** | Surcharge = renversement (Grutier p. 26). |
| 11 | Capacité | **Zone** | Chute de la charge sur une personne (CSTC 3.10.4 ; cas EN004130). |
| 12 | Élingues | **Élingues** | Chute de la charge (cas Coffrages Synergy). |
| 13 | Position | **Position** | Coincement (cas EN004136). |
| 14 | Plateau | **Inspection** | Protège contre le bris ; moins grave et moins fréquent dans les cas étudiés. |
| 15 | Inspection | **Plateau** | Chute de plain-pied ou du plateau, arrimage : gravité moindre dans les sources. |

Variante acceptable : garder « Planifier » en tête de la sécurité générale (la planification est la première étape du
levage, Gréage p. 137 « ne pas improviser »), puis Électricité, Contact, Stabilisateurs, Capacité… Dans les deux cas,
**l'électricité doit passer avant la zone**. À reprendre : `cards` et la voix (« Les cinq suivantes sont… »),
`tools/ordre-vignettes.mjs` le vérifie.

### A2. Points à l'intérieur de chaque vignette

| Vignette (ligne) | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Pourquoi cette formation (l. 85-90) | CNESST · Diligence raisonnable · Personne qui dirige · Manuel | **Diligence raisonnable** · Personne qui dirige · CNESST · (Manuel : retirer, voir B2) | Le titre demande « pourquoi » : la formation fait partie de la diligence raisonnable (Cahier p. 6-7). La CNESST (sanction) vient ensuite. |
| Vos obligations (l. 96-101) | Lisez · Protégez · Veillez · Participez (ordre de LSST 49 : 1°, 2°, 3°, 5°) | **Protégez · Veillez** · Participez · Lisez | Ce qui protège le plus d'abord. Les points sont des reprises libres, pas des citations : on peut les déplacer. Si le formateur préfère l'ordre de la loi, le garder et le dire. |
| Obligations de l'employeur (l. 107-113) | Méthodes · Équipement · Formation · Autorisation · Chantier | **Formation** · Équipement · Méthodes · Autorisation · Chantier | Le participant suit une formation : l'obligation qui le touche d'abord (LSST 51, 9°) ; le quiz demande justement « avant de vous confier le camion-grue ». |
| Droit de refus (l. 119-124) | inchangé | inchangé | Ordre logique : aviser, rester, démarche, exemple. |
| Règlements et normes (l. 130-136) | inchangé | inchangé | Du lieu (CSTC / RSST) aux normes, puis au fabricant. |
| Planifier (l. 144-150) | Poids · Portée · Rapprocher · Vent · Orage | inchangé (option : ajouter en tête « Repérez les lignes électriques et appelez le distributeur à l'avance », Gréage p. 141) | Le poids et la portée mènent à la surcharge ; le vent ensuite. |
| Zone (l. 156-162) | ÉPI · Délimitez · Dirigez + personnes + câble · Crochet vertical + 15 cm · **Ne laissez jamais personne sous la charge** | **Ne laissez jamais personne sous la charge** · Délimitez · Dirigez à l'écart · Jamais de personne levée · ÉPI ; déplacer « crochet vertical + 15 cm » dans Élingues | Interdiction absolue d'abord (CSTC 3.10.4, par. 4 ; cas EN004130). L'ÉPI protège le moins contre une charge qui tombe. |
| Électricité (l. 168-175) | Distance · Placez le camion · Limiteur · Yeux · Hors chantier · Tension inconnue / distributeur | Distance (+ « sur un chantier comme ailleurs ») · **Tension inconnue ou travail proche : appelez le distributeur, qui peut couper la ligne** · Placez le camion · Limiteur · Yeux | Grutier p. 8 : mise hors tension (1), entente avec le distributeur (2), limiteur (3). Gréage p. 141 : le distributeur coupe s'il est averti à l'avance. |
| Contact (l. 182-188) | inchangé | inchangé | Suite logique des gestes. |
| Stabilisateurs (l. 194-200) | Sortez au complet · Restez loin + niveau · Sol · Calage · Avant de déplacer | **Vérifiez le sol** · Calage · Sortez au complet (+ niveau) · Restez loin pendant la sortie · Avant de déplacer | Grutier p. 26 : sol meuble, creusement et capacité du sol en tête des causes de renversement ; c'est aussi l'ordre du geste et de l'image (calage déjà sous le patin). |
| Capacité (l. 207-212) | Lisez · Entre deux portées · Sortez les stabilisateurs · Surveillez le limiteur (6 phrases) · Gardez le limiteur actif | Lisez (avec les stabilisateurs sortis comme le tableau l'indique) · Entre deux portées · **Gardez le limiteur actif** · Surveillez les témoins · Au rouge : descendez avec le treuil | Le limiteur désactivé enlève toute protection (cas du droit de refus et du quiz). |
| Élingues (l. 220-226) | Étiquette · Angle · Inspectez · Arêtes · Fourche | **Inspectez + étiquette** · Angle · Arêtes · Fourche · Crochet à la verticale + essai à 15 cm (venu de Zone) | Une élingue abîmée ou sans étiquette se retire avant tout calcul ; l'essai à 15 cm vérifie l'élingage (cas Coffrages Synergy, Pronex). |
| Position (l. 232-238) | Poste et chemin de fuite · Éloignez la charge · Télécommande · Signaleur + toit · Madriers | **Éloignez la charge de vous** · Poste et chemin de fuite · Télécommande · Signaleur · Dépôt (madriers + toit) | Cas EN004136 (coincement) ; c'est aussi une règle d'or. |
| Plateau (l. 244-250) | inchangé | inchangé (option : « Attendez l'arrêt complet » en 1er) | Chute à l'accès d'abord ; ordre défendable. |
| Inspection (l. 256-261) | inchangé | inchangé | Quotidienne, fiche, fuites, périodique : du plus fréquent au plus rare. |

### A3. Pièces du camion-grue (`PART_GROUPS` l. 447, `PARTS` l. 448-478)

| Rang | Groupe actuel | Groupe proposé | Ordre des pièces proposé |
|---|---|---|---|
| 1 | Vue d'ensemble | **Vue d'ensemble** (raison pédagogique : le tout avant les parties) | camion |
| 2 | Camion porteur | **Stabilisation** | bras, vérins, patins, calage (ordre du déploiement : garder) |
| 3 | Grue articulée | **Commandes et sécurité** | **limiteur, témoins, tableau**, arrêt d'urgence, leviers, poste ; réservoir → groupe Grue articulée |
| 4 | Levage | **Levage** | **moufle et crochet, linguet**, câble, treuil |
| 5 | Stabilisation | **Grue articulée** | inchangé (de la base vers le bout), + réservoir près des boyaux |
| 6 | Commandes et sécurité | **Camion porteur** | marchepied et poignées, plateau, châssis, cabine |

Justification : renversement (stabilisateurs, limiteur, tableau) d'abord (Grutier p. 25-26 ; Gréage p. 137), puis chute de
la charge (crochet, linguet, câble), puis structure ; la cabine ne sert pas au levage. À reprendre : `CAT_SHORT`
(`src/explore.js` l. 24), `CAT_ILLUS` (`src/illustrations.js`), numéros de référence (calculés), conseil du formateur
(`index.html` l. 116).

### A4. Prévention (`ACCIDENTS` l. 291-402)

| Rang | Actuel | Proposé | Justification |
|---|---|---|---|
| 1 | poste (EN004136, coincement) | **ligne (EN004204, électrisation)** | Principale cause de mortalité au levage (Gréage p. 7, p. 141) ; camion-grue. |
| 2 | fourches (EN004130, chute de charge) | **fourches (EN004130)** | Camion-grue ; personne sous la charge (CSTC 3.10.4). |
| 3 | ligne (EN004204) | **poste (EN004136)** | Camion-grue ; coincement. |
| 4 | balancier (Pronex) | **elingues (Coffrages Synergy)** | Chute de charge ; grue à tour (leçon transposée). |
| 5 | elingues (Coffrages Synergy) | **balancier (Pronex)** | Grue mobile + chargeuse : cas le plus éloigné du camion-grue. |

### A5. Signaux (`SIGNALS` l. 405-420, `SIGNAL_RULES` l. 422-428, `RADIO` l. 430-442)

| Liste | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Signaux | Treuil principal, auxiliaire, monter, descendre, lentement, flèche ↑, flèche ↓, rotation, rallonges ×2, arrêt, urgence, tout arrêter, distance | **Arrêt d'urgence, Arrêt, Tout arrêter**, monter, descendre, lentement, flèche ↑, flèche ↓, rotation, rallonges ×2, treuil principal, treuil auxiliaire, distance (usage courant) | Les signaux d'arrêt protègent le plus et toute personne peut donner l'arrêt d'urgence (`SIGNAL_RULES`). Le treuil auxiliaire est rare sur une grue articulée (sans source : à confirmer par le formateur). L'ordre de la norme ASME B30.5 n'est pas dans docs/sources (non vérifié). |
| Règles des signaux | Une seule personne · Placement · Urgence · Pas clair · Arrêt entre deux | Une seule personne · **Toute personne : arrêt d'urgence** (l'exception suit la règle) · Pas clair → arrêt · Placement · Arrêt entre deux | Les deux règles d'arrêt avant le placement. |
| Radio | Canal · Consignes courtes · Sans arrêt / arrêt · Trajet avant de lever | **S'il ne vous entend plus, il arrête** · Canal · Trajet avant de lever · Consignes courtes | Perte de communication = premier risque (quiz des signaux). |

### A6. Révision (`GOLDEN_RULES` l. 613-624, `READY` l. 626-634, `NEXT_PATH`)

| Liste | Ordre actuel | Ordre proposé | Justification |
|---|---|---|---|
| Règles d'or | Inspection, poids/portée, tableau, stabilisateurs, lignes, contact, sous la charge, éloigner, limiteur, signaleur | **Lignes, Contact, Stabilisateurs, Poids/portée, Tableau, Limiteur, Sous la charge, Éloigner de vous, Signaleur, Inspection** | Même critère que A1 (Gréage p. 7/141 ; Grutier p. 25-26). La voix numérote (« Règle 1… ») : rien d'autre à changer. |
| Suis-je prêt ? | Obligations, cas, tableau/calage, ligne, contact, pièces, signaux | **Ligne, Contact, Tableau/calage, Signaux, Pièces, Cas, Obligations** | Même critère ; ou garder l'ordre des sections (navigation) : à choisir de la même façon dans les quatre formations. |
| Parcours après la formation | chronologique | **inchangé** | Étapes dans le temps. |

### A7. Simulateur et quiz

| Liste | Décision | Justification |
|---|---|---|
| Exercices (`src/libre-ex.js` l. 27-78) : inspection, palette, livraison, ligne, piéton, limiteur | **Garder** | Progression pédagogique (Débutant → Intermédiaire) ; l'inspection d'abord. Option : passer « limiteur » (Débutant, 3 min) avant « livraison ». |
| Missions (`FREE_MISSIONS` l. 723-729) | **Garder** | Progression : charge permise, puis charges qui dépassent la capacité, puis rangement. |
| Tour d'inspection (`INSPECT_TOUR` l. 709-716) : sol, stabilisateurs, crochet, poste, ligne, zone | Option : **ligne électrique en premier** | On repère les fils avant de s'installer (Gréage p. 141) ; sinon garder l'ordre du trajet de la caméra. |
| QUIZ (l. 485-602) | **Aucun changement utile** | Les questions sont mêlées à l'affichage (`shuffle`, `src/main.js` l. 1360). Option de lisibilité : regrouper les questions « safety » dans l'ordre des vignettes (les deux blocs « Inspection » sont séparés). |

### A8. Choix d'ordre à rendre identiques dans les quatre formations

1. Sécurité : **cadre légal d'abord** (pédagogique), puis **le risque le plus grave de la machine** (camion-grue : électricité ; chariot : stabilité, déjà en 2e), selon les sources de la CNESST.
2. Dans chaque vignette : **l'interdiction absolue ou la mesure qui protège le plus en premier**, l'ÉPI en dernier.
3. Prévention : le cas du risque le plus grave d'abord, puis les cas de la même machine, puis ceux d'autres machines.
4. Pièces : Vue d'ensemble, puis les groupes qui protègent (stabilité, dispositifs de sécurité), la carrosserie en dernier.
5. Signaux : les signaux d'arrêt en tête.
6. Règles d'or et « Suis-je prêt ? » : même critère que la Sécurité (ou ordre des sections, mais le même partout).
7. Exercices du simulateur et parcours après la formation : progression pédagogique, gardée partout.

---

## B. Phrases à corriger ou à retirer

| # | Lieu | Texte actuel | Proposition | Raison |
|---|---|---|---|---|
| B1 | data.js:95 (Vos obligations, d) | « La loi demande **aussi** au travailleur de protéger… » | « La loi demande au travailleur de protéger… » | « aussi » renvoie à l'employeur, présenté **après** cette vignette. |
| B2 | data.js:89 (Pourquoi, p4) | « Gardez le manuel du fabricant dans le camion : il donne les limites exactes… » | Retirer (déjà dans « Règlements et normes », p5, et dans le quiz) | Répétition ; sans lien avec « pourquoi cette formation ». |
| B3 | data.js:87 (Pourquoi, p2) | « Diligence raisonnable : l'employeur prévoit les dangers, vérifie… » | « Diligence raisonnable : l'employeur prévoit les dangers, **forme les travailleurs**, vérifie que les méthodes sont appliquées et intervient au besoin. » | Relie le point au titre (Cahier p. 7 : la formation fait partie du devoir de prévoyance). |
| B4 | data.js:84 (Pourquoi, d) | « le camion peut **basculer** » | « le camion peut **se renverser** » ; nommer d'abord la ligne électrique | Un terme pour une chose (« renversement » partout ailleurs) ; risque le plus grave en premier. |
| B5 | data.js:112 (Employeur, p5) | « … La CCQ précise quelles grues elle couvre. » | Retirer cette phrase (ou donner la règle sourcée, voir C4) | Phrase sans information ni consigne ; 3 phrases dans un point. |
| B6 | data.js:143 (Planifier, d) | « vous décidez à l'avance, sans **improviser sous la charge** » | « Planifiez le levage avant de commencer, sans improviser. Une décision prise à la dernière minute peut mener à une surcharge ou à un renversement. » | « improviser sous la charge » est obscur (Gréage p. 137 : « ne pas improviser »). |
| B7 | data.js:159 (Zone, p3) | « Dirigez toujours la charge à l'écart des personnes (…). Le crochet et la fourche lèvent seulement du matériel, jamais une personne. Pour guider la charge, restez au sol et tenez un câble de guidage. » | Deux points : « Dirigez toujours la charge à l'écart des personnes. Pour la guider, restez au sol et tenez un câble de guidage. » / « Levez seulement du matériel, jamais une personne (CSTC, art. 2.15.1). » | Trois idées sans lien dans un point. |
| B8 | data.js:160 (Zone, p4) | « Placez le crochet à la verticale d'une charge libre au sol. Soulevez-la d'environ 15 cm… » | Déplacer dans « Élingues » ; ajouter la raison du crochet : « Sinon, la charge part de côté au décollage. » | Hors du sujet de la vignette (« Écarter les personnes ») ; la raison du crochet manque. |
| B9 | data.js:170 (Électricité, p2) | « …reste hors de cette distance, même toute déployée. Ainsi, même après une fausse manœuvre, la flèche reste hors de cette distance. » | « …même toute déployée. Ainsi, une fausse manœuvre ne peut pas l'amener trop près. » | Même fin de phrase répétée deux fois. |
| B10 | data.js:173 (Électricité, p5) | « Hors d'un chantier… respectez les mêmes distances. Le risque d'électrisation est le même partout. » | Fondre dans le 1er point : « Sur un chantier comme ailleurs, respectez la distance… » | Point isolé ; la règle de distance est coupée en deux endroits. |
| B11 | data.js:184 (Contact, p2) | « …câbles. Le sol autour du camion-grue reste sous tension. Ne laissez personne… Avec une télécommande, éloignez-vous aussi. » | Retirer « Le sol autour… » (déjà dans le risque) ; déplacer « Avec une télécommande… » au 5e point : « Si vous êtes au sol, avec la télécommande, éloignez-vous à petits pas. » | Répétition ; le cas de la télécommande est perdu au milieu d'un point sur les autres personnes. |
| B12 | data.js:185 vs 174 | « Appelez le 911 et **Hydro-Québec** » / « le **distributeur d'électricité**, par exemple Hydro-Québec » | « Appelez le 911 et le distributeur d'électricité. » | Un terme pour une chose (hors du réseau d'Hydro-Québec, le distributeur diffère). |
| B13 | data.js:196 (Stabilisateurs, p2) | « Restez loin des stabilisateurs pendant leur sortie. Mettez ensuite le camion-grue de niveau : un camion penché est moins stable. » | Séparer : « Restez loin… Un stabilisateur peut coincer un pied. » / mettre « de niveau » avec la sortie (p1). | Deux consignes de risques différents ; la première n'a pas sa raison. |
| B14 | data.js:210 (Capacité, p3) | « Sortez les stabilisateurs comme le tableau l'indique… » | Fondre dans p1 : « Lisez la capacité… à la portée réelle, stabilisateurs sortis comme le tableau l'indique. » | Répète la vignette Stabilisateurs (p1) et la note du tableau. |
| B15 | data.js:211 (Capacité, p4) | Point de 6 phrases (vert, jaune, manuel, rouge, treuil, portée) | Deux points : témoins vert/jaune ; « Au rouge… Descendez alors la charge avec le treuil : ce mouvement garde la même portée. » | Trop long pour une consigne (règle de 20 mots). |
| B16 | data.js:222 (Élingues, p2) | « …poutre d'écartement. Cette poutre empêche les angles trop aigus. À 30°, chaque élingue porte toute la charge. » | « Gardez un angle d'au moins 45°, idéalement 60°. À 30°, chaque élingue porte toute la charge. Sous 45°, prenez des élingues plus longues ou une poutre d'écartement. » | La raison doit suivre la consigne ; « Cette poutre empêche… » répète. |
| B17 | data.js:236 (Position, p4) | « …signaleur qualifié : il voit ce que vous ne voyez pas. Sur un toit, vérifiez la capacité de la structure avant le dépôt. » | Déplacer « Sur un toit… » dans le point des madriers (dépôt) et lui donner sa raison (« un toit trop faible peut céder »). | Phrase sans lien avec le signaleur ; sans raison. |
| B18 | data.js:260 (Inspection, p4) | « …(CSTC, art. 2.15.1). Le registre reste avec la grue. Les fissures de la structure se voient mal à l'inspection quotidienne. » | « …une personne qualifiée inspecte la structure… Ces fissures se voient mal à l'inspection quotidienne. Le registre reste avec la grue. » | La raison est séparée de sa consigne par une autre idée. |
| B19 | data.js:450 (Cabine, d) | « La grue se **commande** du poste de **commande** » | « On utilise la grue au poste de commande, sur le côté du camion. » | Répétition. |
| B20 | data.js:370 (Prévention, balancier, réponse) | « La charge se place sous le crochet : centrez le crochet d'abord » | « Le crochet n'était pas au-dessus du centre de gravité de la barge » | La question est « Pourquoi ? » : les autres choix sont des causes ; celui-ci est une consigne, il se repère trop facilement. |
| B21 | data.js:410 (Lentement) | « …gardez l'autre main immobile devant la première. Par exemple, … faites le signal de montée d'une main et gardez l'autre main immobile. » | « Par exemple, pour monter lentement, faites le signal de montée d'une main au-dessus de l'autre, immobile. » | Même consigne répétée deux fois. |
| B22 | data.js:416 (Arrêt) | « Tendez le bras à l'horizontale… et bougez-le d'avant en arrière, à l'horizontale. » | « …et bougez-le d'avant en arrière. » | « à l'horizontale » deux fois. |
| B23 | data.js:423-427 (Règles des signaux) | 4 règles à la 3e personne, la 5e à l'impératif (« Donnez un arrêt… ») | « Le signaleur donne un arrêt entre deux mouvements… » (ou tout à l'impératif) | Destinataire qui change dans une même liste. |
| B24 | data.js:438 (Radio, exemple) | « rotation vers la droite » | « rotation vers le tas de gravier » (ou « vers votre droite ») | Droite du signaleur ou du grutier ? Ambigu ; le simulateur précise « gauche et droite : vues du poste de commande ». |
| B25 | data.js:560 (quiz Inspection périodique) | « Une personne qualifiée, **à la demande du propriétaire** » | « Une personne qualifiée, aux intervalles du fabricant » | « propriétaire » ne vient d'aucune source ; la fiche et le CSTC 2.15.1 d) parlent des instructions du fabricant. |
| B26 | data.js:726 (Mission 3, ok) | « Mission 3 terminée. … Posez la poutre plus près du camion-grue. » | « Mission 3 terminée. À environ 9 m, la capacité est de 2 350 kg : la poutre de 2 400 kg la dépasse. Elle se pose seulement plus près du camion-grue. » | « Terminée » suivi d'un ordre à faire : contradiction apparente. |
| B27 | data.js:46 (Simulateur, lead) | « …vous appliquez les règles de sécurité… Ce simulateur sert à appliquer les règles. » | Retirer « Ce simulateur sert à appliquer les règles. » | Répète la 1re phrase. |
| B28 | src/pilote.js:41 et 58 (voix, clavier) | « …vers la palette, **flèche gauche**. » / « …DÉPÔT A, **flèche droite**. » | « …touche Flèche gauche » (forme « touche X » des autres phrases) | Dans un cours où « flèche » = flèche de la grue, « flèche gauche » se comprend comme une pièce. |
| B29 | src/libre-ex.js:48-56 (livraison) et 68-76 (piéton) | « Levez les madriers d'environ 50 centimètres au-dessus du plateau » ; « Levez le bac {Y}, puis amenez-le » | Ajouter l'essai : « Levez … d'environ 15 cm, vérifiez, puis montez à 50 cm. » | Contredit la règle enseignée (essai à 15 cm, Zone p4 et quiz) dans deux exercices notés. |
| B30 | index.html:53 (accueil) | « …Elle vous prépare ensuite à la pratique avec votre formateur. La section Simulateur est une mise en situation virtuelle… La manœuvre s'apprend sur un vrai camion-grue. » | Garder une seule des deux idées « la pratique se fait avec le formateur sur un vrai camion-grue ». | Répétition dans le même paragraphe. |

Termes à harmoniser (pas d'urgence, garder le ton) : « opérateur » (liste des termes, démonstration), « grutier » (signaux,
quiz) et « la personne au poste de commande » (légendes) désignent la même personne ; « mât » (EN004130, l. 321) n'est pas
dans la liste (« colonne »), à garder seulement si le rapport le dit et à expliquer.

---

## C. Incohérences texte / image / voix

| # | Lieu | Constat | Proposition |
|---|---|---|---|
| C1 | data.js:36 (voix Prévention) vs l. 368 et 391 | La voix dit « choisissez la mesure qui aurait gardé le travailleur en sécurité », mais deux cas demandent « Pourquoi… ? » (barge, panneaux). | « …puis répondez à la question. » ou reformuler les deux questions en « Quelle mesure… ». |
| C2 | data.js:33 (voix Le camion-grue) vs explore.js:19-21 (écran) | La voix nomme stabilisateurs, rotation, flèche, crochet ; l'écran nomme aussi les rallonges et la flèche secondaire (« cinq mouvements »). | Aligner la voix sur l'écran : « …sortent les stabilisateurs, tournent la grue, lèvent les flèches, sortent les rallonges et descendent le crochet. » |
| C3 | data.js:71 (voix d'accueil) vs index.html:53 (écran d'accueil) | Deux textes différents : l'écran parle de stabilisateurs, capacité, lignes (dans cet ordre) ; la voix parle de personnes et de lignes, puis des sections. | Même message, même ordre ; nommer d'abord les lignes électriques (A1). |
| C4 | data.js:112 et 493 vs index.html:130 | Écran Sources : « Pour une grue de 30 t ou moins, elle accepte… camion-flèche » ; vignette et quiz : « Pour certaines grues… La CCQ précise quelles grues elle couvre ». Aucune des deux valeurs n'est dans docs/sources. | Faire confirmer la règle de la CCQ par le formateur, puis écrire la même chose aux trois endroits (sans source : garder la forme prudente partout). |
| C5 | data.js:382 vs index.html:179-180 | Le cas « Coffrages Synergy » (Prévention) n'est pas dans la page Sources ; le Code criminel, art. 217.1 (data.js:88) non plus. | Ajouter les deux références à la page Sources. |
| C6 | data.js:211 vs src/tour.js:9 et src/pilote.js:53-54 | Fiche : « Le manuel du fabricant donne le seuil de chaque témoin » ; visite guidée et démonstration : « jaune à 90 % ». | Dire « Dans ce simulateur, le témoin passe au jaune à 90 % » (le Cahier du participant, p. 35, cite 90 % de la capacité nominale). |
| C7 | data.js:24 (voix Sécurité) | « Chaque vignette présente d'abord le risque, puis les règles » : vrai pour la sécurité générale, pas pour les 5 fiches de loi (le texte en tête est une règle de droit). | « Chaque vignette présente d'abord l'essentiel, puis les règles à suivre. » |
| C8 | src/illustrations.js (35 scènes `show: N` / `on: [N]`) | Les scènes animées sont liées au **numéro** du point lu (data-pt). Ex. : « Zone de travail et ÉPI » commence par l'ÉPI ; « Stabilisateurs » montre « 1. Sortir · 2. Descendre » et la force au point 4. | Si l'ordre des points change (A2), renuméroter les scènes et vérifier les captures ; renommer la figure « Zone de travail et ÉPI » si l'ÉPI passe en dernier. |
| C9 | Image Stabilisateurs (légende l. 201) vs points l. 195-198 | L'image montre le calage déjà sous le patin quand le vérin descend ; le texte présente le calage après la sortie. | L'ordre proposé (sol, calage, sortie) rejoint l'image. |
| C10 | data.js:24-30 (`cards`) | La voix nomme les vignettes dans l'ordre de la bande (vérifié par `tools/ordre-vignettes.mjs`). | Toute nouvelle disposition (A1) se reporte dans `cards` et la phrase « Les cinq suivantes sont… ». |
| C11 | Narration des fiches (`slideVoice`, main.js:39) | La voix lit titre, risque, points ; la légende de l'image (`img`) est seulement dans « Texte de la narration ». Cohérent ; aucune contradiction relevée entre légendes et points. | Rien à faire. |
