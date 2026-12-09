# Grille : rédaction et révision (agent `reviseur`)

Référence : `docs/guide-maison.md`, section 2, et `.claude/skills/ste100-writer/references/francais-quebec.md`.
Source à relire : `docs/textes-formation.md` (régénéré par `npm run textes`), puis les fichiers `src/` cités dans ce document.

| # | Vérification | Règle |
|---|---|---|
| RD1 | Aucun « enseignant », « élève », « instructeur », « apprenant » dans un texte affiché ou dit. | R2 |
| RD2 | Aucun ton d'animateur : « vous allez », « voici », « on va », « voyons », « bravo », « petit quiz ». | R3 |
| RD3 | Aucun mot alarmiste : accident, mort, décès, écraser, blessure grave, conséquence. | R4 |
| RD4 | Aucun « bons réflexes » ; on dit jugement, observation, bonnes habitudes de travail. | R5 (demande 1) |
| RD5 | Consigne de 20 mots au plus, description de 25 au plus ; une idée par phrase. | R6 |
| RD6 | Le geste est à la fin, à l'impératif, en une phrase. | R9 |
| RD7 | Chaque chiffre a son unité et reste attaché à la grandeur qu'il mesure. | R10 |
| RD8 | Un titre n'est pas répété dans le texte qui le suit. | R11 (demande 34) |
| RD9 | Aucune abréviation ni symbole dans une phrase dite (AV, AR, ↑, ·, « 3e », « Q1 » lu comme tel). | R12 |
| RD10 | Aucun nom de touche dans une consigne affichée ou dite (« touche V », « (R) ») : le dessin de la commande le montre. | R13 (demande 20) |
| RD11 | Toute phrase dite commence par une majuscule et finit par un point. | R6 |
| RD12 | Aucun mot anglais affiché ou dit (y compris marquages de manette seuls : « Share », « Create »). | R16 |
| RD13 | Noms de touches en français, marquage imprimé seulement entre parenthèses après le nom français. | R17 |
| RD14 | Aucune touche à mnémonique anglais. | R18 (demande 12) |
| RD15 | Vues : « Vue extérieure », « Vue cabine », « Vue fourches », jamais « caméra des fourches ». | R19 |
| RD16 | Stabilité : « triangle de stabilité », « centre de gravité », mots d'état Stable, Limite proche, Risque de basculement ; aucun « jauge », « indicateur d'équilibre », « triangle d'équilibre », « État du chariot ». | R20 (demande 3) |
| RD17 | Un terme pour une chose (liste R21) ; pas de synonyme (« engin », « semi-remorque », « lift »). | R21 |
| RD18 | Encadré des pièces : « Bonne pratique ». | R23 (demande 36) |
| RD19 | Typographie française : « » avec espaces, espace avant « : » et « ; », espace insécable dans « 1 200 kg », virgule décimale. | R1 |
| RD20 | Les valeurs techniques et les références légales sont identiques à la source ; tout changement est signalé. | P13 |
