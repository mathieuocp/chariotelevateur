# Bibliothèque commune des formations (demande 214)

Éléments graphiques créés une fois et réutilisés tels quels dans les quatre formations du SAE
(chariot élévateur, pont roulant, chargeur sur roues, camion-grue) et dans toute nouvelle formation.
On les reconnaît d'une formation à l'autre : même personnage, même casque, mêmes couleurs.

Galerie (toutes les vues) : `partage/galerie.html`, en ligne :
https://mathieuocp.github.io/chariotelevateur/partage/galerie.html

## Fichiers

| Fichier | Rôle |
|---|---|
| `src/personnage.js` | **Source unique** (au chariot). Personnage, tête, buste, casque, visage, matériaux. |
| `partage/personnage.js` | Copie de la source, écrite par `npm run build` (`tools/partage.mjs`). Prendre celle-ci pour une nouvelle formation. |
| `partage/galerie.html`, `partage/galerie.js` | Galerie : chaque rôle, le casque, les poses, sous plusieurs angles. `galerie.js` est généré depuis `galerie-src.js`. |

Règle : on modifie `src/personnage.js` **seulement au chariot**, on vérifie la galerie, puis on recopie le
fichier tel quel dans `src/personnage.js` de chaque formation. La grille de parité (`tools/parite/parite.mjs`,
volet « Graphisme ») vérifie que les copies sont identiques.

## Réutiliser dans une nouvelle formation

1. Copier `partage/personnage.js` dans `src/personnage.js` du nouveau dépôt (three.js 0.170 ou plus récent).
2. Importer ce qu'il faut :

```js
import { Personnage, makeHead, makeTorse, makeHardHat, matPerso, ROLES } from './personnage.js';
```

### Personnage debout (piéton, travailleur, signaleur, opérateur au sol)

```js
const p = new Personnage({ role: 'pieton' });        // ou { gilet: 0xf1c40f, casque: 0xffffff }
scene.add(p.g);                                       // origine aux pieds, regard vers +z
p.g.position.set(x, 0, z); p.g.rotation.y = cap;
// à chaque image, pendant la marche (phase augmente avec la distance parcourue)
const rebond = p.marche(phase, enMouvement ? 1 : 0);
```

- Rôles (`ROLES`) : `pieton`, `travailleur`, `cariste`, `conducteur`, `operateur`, `signaleur`, `superviseur`
  (couleur de la veste et du casque). Options : `gilet`, `casque` (`false` = tête nue), `pantalon`, `chemise`.
- Articulations : `legs` (hanches), `knees`, `arms` (épaules), `elbows`, `hands`, `head` (cou). `legs` et `arms`
  gardent l'interface des anciens personnages (rotation.x = balancement, rotation.z = écartement).
- Poses : `pose('repos' | 'telecommande' | 'signal')` ; `atteindre(main, point)` place une main sur un point
  (repère du personnage), coude vers le bas : leviers, télécommande, câble guide.
- Chute rigide dans le sens de la poussée : `tomber({ x, z })` puis `majChute(dt)` à chaque image ;
  `relever()` remet debout. (Le chariot garde sa chute « poupée de chiffon », `World.knockPedestrian`, qui
  anime les mêmes `legs` et `arms`.)

### Conducteur assis (cabine)

Le buste et la tête viennent du module ; chaque machine pose les bras et les jambes sur ses commandes.

```js
const torse = makeTorse(0xff7a00);            // origine à la taille, hauteur 0,57 m, regard vers +z
const tete = makeHead(0.12);                  // centre de la tête ; casque blanc par défaut
const peau = matPerso('peau');                // aussi 'chemise', 'pantalon', 'botte'
```

### Casque seul

`makeHardHat(r, couleur)` : centré sur le centre d'une tête de rayon `r`, tourné vers +z.

## Le casque de sécurité : comment il est fait

Casque de type casquette, le plus courant au Québec (norme CSA Z94.1, exigée par le RSST, art. 341) :

- **Coquille** : un seul moulage, plus long que large, avec une **nervure** centrale et une **gouttière** au bord ;
  elle descend un peu plus bas derrière qu'à l'avant.
- **Visière courte** : elle prolonge la coquille vers l'avant (même pièce, même couleur), un peu inclinée vers
  le bas, **au-dessus des yeux**. Jamais une plaque séparée devant le visage.
- **Suspension** : la coquille ne touche pas la tête (environ 3 cm d'espace). Le **bandeau** sombre serre le tour
  de la tête ; on le voit sous le bord, sur le front et sur les côtés.
- **Serre-nuque** : à l'arrière, sous la coquille, avec sa **molette à cliquet** qui règle le serrage.
- **Fentes** sur les côtés, pour les protecteurs auditifs ou un écran facial.

Léger : environ 1 500 triangles pour le casque, 5 500 pour le personnage complet ; géométries et matériaux partagés entre tous les personnages.

## Matériaux partagés

Les matériaux du module sont partagés (un par couleur) et marqués `userData.perso = true`. Un traitement qui
modifie les matériaux d'une machine (ex. `industrialize` au chariot) doit les laisser tels quels.
