# Audit pilote : formation du chariot élévateur (version 1.99.0)

Premier passage de la chaîne de production (étape C4, contrôle), fait le 9 décembre 2026 avec les grilles
`pedagogie`, `redaction` et `essai` de `docs/grilles/`. Lecture seule de `docs/textes-formation.md` et du code `src/`
(branche `main`, 1.99.0). Les corrections de la 1.99.1 en cours (demandes 27 à 37 et 39) ne sont pas reprises ici ;
les constats ci-dessous restent vrais dans la 1.99.1.

- **Rôle** : pédagogue, réviseur, essayeur (lecture des textes, sans capture), graphiste ou intégrateur quand le constat le touche.
- **Gravité** : **Élevée** (le participant est induit en erreur ou bloque), **Moyenne** (règle du guide non respectée, visible),
  **Faible** (finition).
- **Propriétaire** : **Oui** si la correction demande une décision de contenu ou de devis (étape C1 ou C2) ; sinon l'équipe corrige seule.

## Constats, par priorité

| # | Constat | Endroit | Règle | Rôle | Gravité | Propriétaire |
|---|---|---|---|---|---|---|
| 1 | Des consignes de défis renvoient à des éléments retirés ou renommés : « panneau État du chariot » (la plaque est dans Stabilité), « jauge d'équilibre », « triangle d'équilibre ». Le participant cherche un panneau qui n'existe pas. | `src/exercises.js` : Charge lourde, Types de plancher, Terrain d'essai | R20, PG15 (demande 3) | pédagogue, réviseur | Élevée | Non |
| 2 | La visite guidée, carte Stabilité, dit : « À droite, la vue de côté montre la hauteur des fourches et l'inclinaison du mât ». Cette vue est retirée sur ordinateur depuis la 1.99.0 (standard R11). | `src/tour.js:23` | G1, PG15 | pédagogue, réviseur | Élevée | Non |
| 3 | Ordre des défis : la liste montre le Parcours de base, puis « Activités avancées », qui commence par le niveau Débutant (Prise en main, Slalom, Manutention au sol, Terrain d'essai). « Avancées » et « Débutant » se contredisent, et la Prise en main et le Terrain d'essai (sans retrait de points) arrivent après des défis plus exigeants. | `src/main.js` `buildExerciseCards` | P6, PG3 (demande 2) | pédagogue, essayeur | Élevée | **Oui** : quel ordre et quels noms pour les groupes de défis (devis) |
| 4 | « Caméra des fourches (touche C) » au lieu de « Vue fourches » dans deux consignes. | `src/exercises.js` : Gerbage, Premier palettier ; niveau Initiation des réglages (« caméra des fourches automatique », `src/main.js:1726`) | R19 | réviseur | Moyenne | Non |
| 5 | La démonstration Surcharge dit « l'indicateur d'équilibre monte vers l'avant » : les barres d'équilibre n'existent plus (un mot d'état et le triangle). | `src/demos.js`, situation 4, moment 2 | R20 (demande 3) | réviseur, intégrateur | Moyenne | Non |
| 6 | Le mot « Arrière » nomme deux commandes : la marche arrière de l'inverseur (« Arrière : reculer ») et le regard vers l'arrière (Slalom : « la commande « Arrière » (touche V) »). Le clavier dit « V : derrière ». | `src/exercises.js` Slalom, `src/tour.js` | R17, R21 | réviseur, essayeur | Moyenne | Non |
| 7 | « Bons réflexes » reste dans l'encadré du Cadre légal et dans la narration de Conduire ; la règle d'écriture elle-même le recommande encore. La demande 1 l'a remplacé par jugement, observation, bonnes habitudes de travail. | `src/data.js` (Loi), `src/course.js` (Conduire), `tools/textes-formation.mjs` | R5, O2 (demande 1) | réviseur | Moyenne | Non |
| 8 | Ton d'animateur : « Voici des démonstrations… », « Voici maintenant les bonnes pratiques de conduite », « Voici toutes les touches du clavier ». | `src/course.js`, `src/tour.js` | R3 | réviseur | Moyenne | Non |
| 9 | Registre : « avec l'instructeur » (narration de la Révision) et « Un élève de 17 ans » (quiz 26). | `src/course.js`, `src/data.js` | R2 | réviseur | Moyenne | Non |
| 10 | La visite lit les lettres des touches (« B : ceinture. M : moteur. P : frein de stationnement ») et des symboles (« lever · descendre ») ; phrases sans majuscule (« flèche haut : avancer », « Volant. tourner avec le doigt. ») ; « Neutre : neutre ». | `src/tour.js` (`SAY_KEY`, cartes Démarrer à Leviers) | R12, R13, RD11 | réviseur, essayeur | Moyenne | **Oui** : garder la lecture des lettres pour mémoriser (demande 21) ou laisser l'image seule (règle « pas de nom de touche dans une phrase ») |
| 11 | Les consignes des défis citent les touches dans la phrase (« (touche R) », « (touche T) », « touche V », « touche Q », « touche N », « touche K ») sur ordinateur ; seul l'écran tactile les retire (`keyless`). | `src/exercises.js`, `src/main.js:1486` | R13, S1 | réviseur, graphiste | Moyenne | Non (suit la décision du n° 10) |
| 12 | Contradiction de contenu sur le positionneur : la pièce dit « Écartez les fourches au maximum », la fiche Charges dit « fourches centrées sous la charge », le défi Palettes hors standard demande de les rapprocher pour une palette étroite. | `src/parts.js` (Positionneur), `src/data.js` (Charges d), `src/exercises.js` | P12, P13 | pédagogue | Moyenne | **Oui** : formulation exacte (expert du métier) |
| 13 | Trois mots pour la même chose : défi, activité, parcours (« Parcours de base », « fait échouer le parcours », « met fin à l'activité ») ; et deux pour la même faute : « faute éliminatoire » et « faute « Échec » ». | `src/main.js:5607`, `src/main.js:5760`, `src/course.js:125` | R21, RD17 | réviseur, pédagogue | Moyenne | Non |
| 14 | « Section Conduite » reste après le renommage en « Conduire » (1.97.12). | `src/course.js:114` (NEXT_PATH), `src/main.js:5607` | R22 | réviseur | Faible | Non |
| 15 | Stationnement formulé de trois façons : « Fourches au sol, à plat ou légèrement vers l'avant. Frein serré, moteur arrêté. » (pilote, sans « inclinées » ni clé), « Fourches au sol, frein de stationnement serré. », et la formule complète de la règle d'or 10. Même chose pour « fourches à l'horizontale » et « Mât vertical. » (Premier palettier). | `src/pilote.js`, `src/exercises.js` | P12, PG5 (demande 11) | pédagogue | Moyenne | Non |
| 16 | Narration d'accueil d'environ 150 mots et narration de Conduire d'environ 120 mots avant la première action : le participant attend près d'une minute avant de savoir quoi toucher. | `src/course.js` (HOME_VOICE, Conduite) | P7, ES1 | essayeur, pédagogue | Moyenne | **Oui** si on retire du contenu (accueil validé par le propriétaire) |
| 17 | La compétence `/formation-ecran`, qui doit servir aux quatre autres simulateurs, contredit le guide : « apprenant », « Voici des démonstrations… », étape « Conséquence », style « manuel technique » avec rouge `#a3201a` et tailles de téléviseur (texte ≥ 24 px) différentes du standard R6. | `.claude/skills/formation-ecran/SKILL.md` | guide, en-tête ; O3 | direction de production | Élevée (pour les prochains simulateurs) | Non |
| 18 | Deux rouges SAE coexistent : `#c4313a` (accent, démonstrations, `CLAUDE.md`) et `#da3a42` (standard, `--sae-rouge`). | `app/style.css` | S6, PR15 | graphiste | Faible | Non |
| 19 | Documents historiques présentés comme actuels : `docs/plan-pedagogique.md` (6 étapes, Quiz en étape 4, Synthèse, « Prédiction avant chaque film ») et `docs/contenu-formation.md` (1.42.1, « l'accident le plus mortel », « élèves »). Un agent qui les lit applique d'anciennes règles. | `docs/` | PG17 | pédagogue | Moyenne | Non |
| 20 | La fiche Pédale de frein n'explique pas ce que fait la pédale (seulement sa place) ; la 1.99.1 ajoute les trois pédales, mais pas la fonction du frein lui-même. | `src/parts.js` | P11 (demande 30) | pédagogue | Faible | Non |
| 21 | Manette PlayStation : le schéma affiche « Share », « Create » ou « Options » seuls ; le nom français (bouton Partage, bouton Créer) n'apparaît que dans les phrases. | `src/padmap.js` | R17 | réviseur, graphiste | Faible | Non |
| 22 | L'en-tête de `docs/textes-formation.md` (section 2) recopie les règles d'écriture, dont « bons réflexes » ; il devrait renvoyer au guide maison. | `tools/textes-formation.mjs` | guide, en-tête | intégrateur | Faible | Non |
| 23 | Outil de navigation des pièces en bas à droite : on ne sait pas si le participant pense à y aller (demande 31, restée « à voir »). À vérifier par l'essayeur sur captures. | page Le chariot | ES11 (demande 31) | essayeur, graphiste | Moyenne | **Oui** après l'essai : déplacer ou non |

## Suite proposée

1. Corriger sans attendre les constats 1, 2, 4 à 9, 13 à 15, 18 et 22 (aucune décision du propriétaire) ; aligner la compétence `/formation-ecran` sur le guide (17) et marquer les documents historiques (19).
2. Faire passer l'`essayeur` avec captures sur ordinateur et iPhone (constats 16 et 23).
3. Poser au propriétaire, **une question à la fois**, dans la Messagerie : d'abord l'ordre des défis (3), puis le positionneur (12), puis la lecture des lettres des touches (10).
