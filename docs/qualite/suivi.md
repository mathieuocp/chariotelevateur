# Suivi de la qualité des textes — chariot élévateur

> **Pour reprendre : lire ce fichier, puis le lot marqué ▶.** Avant : `CLAUDE.md`, `docs/qualite/processus.md`,
> `docs/qualite/grille.md`, `messagerie/demandes.md`. Ne pas refaire un lot coché.
> Branche de travail : `claude/festive-tesla-cv6iaq` (pas de pull request, pas de fusion, pas de changement de version).

## Mesure

```
npm run -s qualite:textes > /tmp/textes.json        # phrases vues ou entendues (sans les libellés courts)
python3 tools/qualite/analyse.py /tmp/textes.json   # note A sur 40 (--details : chaque phrase signalée, avec son id)
npm run -s qualite:textes -- --libelles             # les libellés (titres, boutons) à relire à part
npm run -s qualite:textes -- --tout                 # tout
```

L'id dit où corriger : `data.js:THEORY[Stabilité].p.b` = fiche Stabilité, point b ; `main.js:L1234` = ligne de `src/main.js`
au moment de l'extraction ; `index.html:L228` = ligne de `index.html`.

## Lots (une section de la formation par lot)

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

| # | Lot | Fichiers et clés | État |
|---|---|---|---|
| 1 | Accueil et parcours | `course.js` : HOME_VOICE, LEVELS, STEPS (lead, voice, voiceWide), slideVoice (rules, calc), VOICE_LINES, QUIZ_INVITE, READY, NEXT_PATH, GOLDEN_LIST | à faire |
| 2 | Fiches de sécurité (dictées, demandes 147 à 151) | `data.js` : THEORY (t, d, p, r, img) | à faire |
| 3 | Le chariot : pièces et inspection | `parts.js` : INTRO, CATALOG_HINT, PARTS (desc, safety) ; `data.js` : CHECKLIST (label, ok, bad) | à faire |
| 4 | Prévention : démonstrations | `demos.js` : DEMOS (title, risk, summary, cap, stops.say, lesson, retenir) ; `course.js` : DEMO_VOICE ; `data.js` : DEMO_QUIZ | à faire |
| 5 | Quiz de révision et test de classement | `data.js` : QUIZ (q, a, e) | à faire |
| 6 | Simulateur : défis | `exercises.js` : brief, goals, consignes d'étapes (`text`), aides (`hint`) | à faire |
| 7 | Règles notées et messages de conduite | `rules.js` : RULES (label, why) et messages ; `main.js` : bilan, messages de conduite | à faire |
| 8 | Visite guidée | `tour.js` : étapes (`say`, titres) | à faire |
| 9 | Démonstration d'une mission (pilote) | `pilote.js` : DEMO_PLANS (`say`, `kb`…) | à faire |
| 10 | Interface et aides | `index.html` (pages, aide-mémoire, réglages) ; `main.js` (pages construites, test de classement, réglages) ; `explore.js`, `illustrations.js`, `vr.js`, `guide.js` | à faire |

## Notes

| Tour | Date | Portée | Phrases | Moy. mots | > 20 mots | A1 | A2 | A3 | A4 | A5 | **A /40** | B /60 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 (départ) | 2026-12-12 | tout | 1611 | 9,6 | 3 % | 8,0 | 5,8 | 3,6 | 5,7 | 5,9 | **29,0** | — | — |

## Décisions

- **Mesure sans les libellés** : `extraire.mjs` retire par défaut les textes sans ponctuation finale de 8 mots au plus
  (titres, boutons, étiquettes) ; la grille B1 ne s'applique pas à eux et ils faisaient tomber la moyenne à 8,2 mots.
  Ils se relisent à part (`--libelles`).
- **« angle mort »** (signalé « mort ») : terme du métier (GDT), gardé.
- Les fiches dictées par le formateur (demandes 147 à 151) gardent toutes leurs idées : seules la langue, la
  construction et les liens changent.

## Points ouverts pour le propriétaire

- (aucun pour l'instant)
