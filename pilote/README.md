# Module pilote : « Ralentissez avant le virage »

Premier module du modèle commun aux formations du Service aux entreprises. Il ne change rien à la formation en ligne.

| Dossier | Contenu |
|---|---|
| `socle/` | Interface commune : gabarits, narration, réglages, style. Aucun texte de formation. |
| `formations/chariot/fr-CA/` | Contenu, un fichier par module. |
| `formations/chariot/machine/` | Scène 3D, film et pratique (réutilise `src/world.js` et `src/forklift.js`). |
| `formations/chariot/images/`, `voix/` | Fichiers générés : ne pas les modifier à la main. |
| `outils/` | Construction et contrôles, rendu du film, enregistrement des voix. |
| `site/` | Résultat de la construction (non versionné). |

## Commandes (à la racine du dépôt)

- `node pilote/outils/batir.mjs` : contrôle le contenu, puis construit. S'arrête si un écran dépasse son maximum de mots,
  ou s'il manque une source, une image ou un enregistrement (`--brouillon` accepte la voix de l'appareil).
- `node pilote/outils/rendre.mjs` : refait les images et le film après un changement de la scène (environ 2 min).
- `node pilote/tests/ecrans.mjs` : six formats, à 100 % et à 200 %.
- `node pilote/tests/parcours.mjs` : narration, clavier, écran tactile, bilan, appareil sans 3D.
- `node pilote/tests/vitesse.mjs` : cibles de vitesse sur une connexion lente.

Les voix s'enregistrent d'elles-mêmes sur la branche du pilote (`.github/workflows/pilote-voix.yml`).

## À valider par le formateur

- Les explications des réponses et les phrases du bilan.
- Le seuil interne qui déclenche « Ralentissez avant le virage » : la force latérale atteint la moitié de celle qui
  soulève une roue (`CHARGE_MAX`, `machine/pratique.js`). Aucune vitesse ni aucune note ne s'affiche.

## Pas encore fait

Mode classe, éditeur de corrections, manette, essai sur un iPhone et un Android réels.
