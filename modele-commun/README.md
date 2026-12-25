# Modèle commun : formation chariot élévateur (brouillon)

Nouvelle version complète, construite d'après le cahier des charges du modèle commun. Elle sert de formation modèle pour
les autres. Elle ne change rien à la formation en ligne : tout se trouve dans ce dossier.

Trois parties. **Comprendre** : les pièces du chariot, puis son équilibre (le poids se déplace dans le triangle, en 3D).
**Faire** : huit modules, un geste par module : une à trois fiches, une question, une démonstration, puis une seule pratique,
« À votre tour ». L'aide paraît après 10 s sans action, après une erreur ou au toucher du bouton « ? ». « Continuer » mène
toujours à la suite. **Vérifier** : sept situations à résoudre, puis le bilan (à revoir, pratiqué, à faire). Aucune note.

| Dossier | Contenu |
|---|---|
| `socle/` | Interface commune : gabarits, narration, réglages, style. Aucun texte ni mot propre à une machine. |
| `formations/chariot/fr-CA/` | Contenu, un fichier par module. Une autre langue = un autre dossier. |
| `formations/chariot/machine/` | Scène 3D, démonstrations et pratiques (réutilise `src/world.js` et `src/forklift.js`). |
| `formations/chariot/sources.json` | Sources citées par les fiches et les questions. |
| `formations/chariot/images/`, `voix/` | Fichiers générés : ne pas les modifier à la main. |
| `outils/` | Construction, contrôles du texte, rendu des images et des films, voix, révision. |
| `tests/` | Essais dans un vrai navigateur. |
| `revision/` | Grille, regard indépendant, rapport et journal des tours. |
| `site/` | Résultat de la construction (non versionné). |

## Commandes (à la racine du dépôt)

- `node modele-commun/outils/reviser.mjs` : **révision complète**, à faire avant de montrer le travail.
- `node modele-commun/outils/batir.mjs` : contrôle le contenu, puis construit (`--brouillon` accepte la voix de l'appareil).
- `node modele-commun/outils/rendre.mjs` : refait les images et les films après un changement de la scène.

Les voix s'enregistrent d'elles-mêmes sur la branche (`.github/workflows/modele-commun-voix.yml`).

## Mécanisme de révision

`revision/grille.json` contient toutes les règles, avec leur origine : critère du cahier, demande du propriétaire ou remarque
dictée. Une nouvelle remarque du propriétaire devient une nouvelle règle de la grille : elle est ensuite vérifiée à chaque tour.

1. **Texte** (`outils/controles.mjs`) : longueur, ton, vocabulaire, répétitions, sources, structure, voix manquantes.
2. **Essais** (`tests/`) : vitesse, clavier, toucher, narration, formats, contrastes, pratiques conduites au complet
   (bien faites et avec chaque erreur prévue), rythme réel des démonstrations.
3. **Regard** (`revision/regard.json`) : un relecteur qui n'a pas fait le travail juge les captures et les films. Son avis
   porte une empreinte : dès qu'une image, un film ou un texte change, la règle repasse « à regarder ». Les dix questions
   « ouvrage » (O-A à O-J) jugent la formation entière et reçoivent une cote sur 10 : il en faut 8 partout.
4. **Personne** : formateur, participants, vrais téléphones. Ces règles ne se cochent jamais toutes seules.

Résultat : `revision/rapport.md` (règle par règle, avec la preuve) et `revision/journal.md` (une ligne par tour).

## À valider par le formateur

- L'arrêt du moteur au stationnement, l'ordre du démarrage et l'ordre des étapes au quai.
- L'étiquette « Ne pas utiliser » posée sur le chariot défectueux, dans la démonstration de l'inspection.
- Les explications des réponses et les phrases du bilan.
- Les seuils internes qui déclenchent un conseil (`machine/pratiques.js`). Aucune vitesse ni aucune note ne s'affiche.

## Appliquer le modèle à une autre formation

Créer `formations/<machine>/` avec les mêmes fichiers. Le `socle/` ne change pas ; la grille non plus, sauf les règles
propres à la machine.
