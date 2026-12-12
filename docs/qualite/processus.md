# Processus d'amélioration des textes — formations du SAE

Demande 152 du propriétaire (12 décembre 2026) : des phrases simples, bien construites, de la qualité
d'un manuel technique ; les quatre formations au même niveau ; un processus répété jusqu'à l'atteinte
de la cible ; rien d'échappé.

Commun aux quatre dépôts. Copier `docs/qualite/` (grille, processus, références) et `tools/qualite/analyse.py`
tels quels ; seuls `docs/qualite/suivi.md` et `tools/qualite/extraire.mjs` sont propres à chaque dépôt.

## Les rôles

| Rôle | Qui | Ce qu'il fait |
|---|---|---|
| Direction | Claude principal | Découpe en lots, lance les agents, tient le registre, pose UNE question au propriétaire. |
| **Rédacteur** | un agent par formation | Réécrit lot par lot, mesure avant / après, tient `suivi.md`. |
| **Critique** | un agent neuf à chaque tour, qui n'a rien écrit | Note la partie B de la grille à l'aveugle, cite les phrases, donne la liste des corrections. |
| **Gardien du métier** | fait par le critique, puis par un script | Compare avant / après : valeurs, références légales, termes du métier, sens de l'image. |
| Expert du métier | le propriétaire (formateur) | Valide un échantillon avant / après, puis la publication. |

## Le cycle (répété jusqu'à la cible)

1. **Extraire** tous les textes vus ou entendus par le participant : `node tools/qualite/extraire.mjs > /tmp/textes.json`
   (format `[{ "id": "fichier:clé", "texte": "…" }]`, id stable qui dit où corriger).
   **Balayage** (rien ne doit échapper) : `python3 tools/qualite/balayage.py /tmp/textes.json .` liste chaque texte visible
   de `src/*.js` et d'`index.html` absent de l'extraction. Compléter l'extracteur jusqu'à zéro ; un texte exclu (code,
   réglage de développement) est noté au suivi avec sa raison.
2. **Mesurer** : `python3 tools/qualite/analyse.py /tmp/textes.json` → note A sur 40. Inscrire au suivi.
3. **Réécrire** un lot (une section de la formation) selon `grille.md`, `references-oqlf.md`, `CLAUDE.md`
   et la compétence `redaction-formation-fr`. Relire deux fois : d'abord retrancher et corriger,
   ensuite vérifier les liens entre les phrases. Lire chaque paragraphe à voix haute (au rythme de la narration).
4. **Compiler et tester** (`npm run build`, test de narration ou d'interface lié), puis **commit + push**
   après chaque lot, avec la ligne du lot cochée dans `suivi.md`.
5. **Critiquer** : un agent critique neuf note la partie B sur 60, applique les barrières, et liste les
   corrections par id. Ses notes et sa liste sont copiées dans `suivi.md`.
   **Un angle par tour** (un regard neuf trouve d'autres défauts qu'une relecture répétée) :
   tour 1 = phrase et norme (OQLF, construction, cohésion) ; tour 2 = l'oreille (texte lu à voix haute,
   compris du premier coup) ; tour 3 = deux lecteurs simulés (un participant qui lit difficilement doit tout
   comprendre ; un travailleur de 20 ans d'expérience doit trouver le texte crédible). Chaque tour note
   toute la grille, mais cherche d'abord par son angle. Après trois tours, les gains rapetissent et le texte
   risque de glisser (idée perdue, texte fade) : la direction tranche.
6. **Corriger** chaque point de la liste ; un point refusé est noté avec sa raison (jamais ignoré en silence).
7. **Recommencer** 5 et 6 jusqu'à : note ≥ 90, aucun critère B < 8, aucune barrière. Trois tours au plus par
   lot ; au-delà, la direction tranche et note la décision.
8. **Harmoniser** : quand les quatre formations ont atteint la cible, un critique unique note les quatre
   ensemble (mêmes yeux, même jour) ; écart de 5 points au plus.
9. **Publier** (`/publier` dans le dépôt) dès que la formation atteint la cible (décision du propriétaire, demande 154), puis
   échantillon avant / après (10 phrases) dans la Messagerie.

## Ne pas perdre le fil (consigne du propriétaire)

Un agent peut être interrompu ou relancé. Tout l'état du travail vit dans **`docs/qualite/suivi.md`** du
dépôt, jamais seulement dans la conversation :

- en tête, la **reprise** : « Pour reprendre : lire ce fichier, puis le lot marqué ▶ ».
- la **liste des lots** (une section de la formation par lot, avec les fichiers et les clés) et l'état de chacun :
  `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.
- le **tableau des notes** par tour (A, B1 à B6, total, date).
- les **décisions** prises (signalement gardé et pourquoi, terme retenu, point de la critique refusé et pourquoi).
- les **points ouverts** pour le propriétaire.

Règle : le suivi est mis à jour, commité et poussé **à la fin de chaque lot**. Un agent relancé lit
`CLAUDE.md`, ce processus, `grille.md`, puis `suivi.md`, et reprend au lot ▶ sans refaire ce qui est coché.

## Ce qui ne change jamais pour une raison de style

Valeurs techniques, articles de loi, normes, règles de sécurité, noms de touches, vocabulaire du métier,
consignes du propriétaire inscrites au registre. En cas de conflit, garder l'exactitude et le noter au suivi.
