# Ralenti des films de Prévention : verdict film par film (demande 213)

Demande du propriétaire : « Le ralenti n'est pas toujours nécessaire. Au pont roulant, il n'était absolument pas
nécessaire. Au chariot, pour le centre de gravité qui sort du triangle de stabilité, ça valait la peine : on voit
comment ça se produit. Pas de ralenti systématique sur toute la scène : ralentir seulement certaines parties, pour
cibler l'essentiel. Sinon, on allonge la formation pour rien. Une autre option : revoir à vitesse normale avec des
arrêts sur image. »

Méthode : chaque film a été regardé en captures (Playwright, 1366 × 768) à plusieurs instants de la scène à risque,
puis autour de chaque événement mesuré dans la simulation (rupture, choc, arrêt du pont, personne heurtée). Question
posée : qu'est-ce que la reprise montre qu'on ne voit pas à vitesse réelle ?

Verdicts possibles :
- **(a) aucune reprise** : la scène à risque, avec ses légendes, montre déjà tout ;
- **(b) ralenti ciblé** : fenêtre courte au ralenti (vitesse 0,4) autour du moment essentiel ;
- **(c) vitesse réelle, arrêts sur image** : fenêtre courte autour des moments clés, figée et commentée à chaque moment clé.

Mécanisme (le même dans les lecteurs du chariot et du pont roulant) : champ `reprise` de chaque film dans
`src/demos.js`. `reprise: false` = pas de reprise. `reprise: { de, a }` = la reprise joue seulement la fenêtre de `de` à
`a` (secondes de la scène à risque ; au chariot, depuis le début de l'action), avec 0,4 s de contexte avant `de`.
Arrêts sur image : `stops` au chariot, `reprise.arrets: [{ t, say }]` au pont. `vitesse: 0.4` donnerait un ralenti
ciblé sur la fenêtre : aucun film n'en a besoin, les arrêts sur image montrent mieux la cause. La ligne du temps, les
points des moments clés, la durée affichée, la voix et la description suivent la fenêtre.

Durées : film seul, sans la voix (les arrêts sur image comptent le temps de lecture, 3 s au moins), du lancement
jusqu'à la fin du bon geste (« À retenir » non compris au pont, compris au chariot). Avec la voix, chaque arrêt dure
le temps de sa phrase : le gain reste du même ordre.

## Chariot élévateur (déjà en arrêts sur image, aucun ralenti)

| Film | Verdict | Raison | Reprise avant → après | Film entier avant → après |
|---|---|---|---|---|
| 1. Ralentir avant le virage | (c) fenêtre de 2,3 à 7,0 s | Les arrêts montrent le centre de gravité qui sort du triangle, puis la bascule ; l'accélération en ligne droite n'apprend rien de plus. | 7,4 s → 4,7 s | 64,1 s → 61,4 s |
| 2. Ralentir, klaxonner, regarder | (c) fenêtre de 2,4 à 6,5 s | Le piéton caché, l'intersection sans klaxon et la vitesse se montrent dans les 4 s qui précèdent le choc. | 8,0 s → 4,1 s | 63,0 s → 59,5 s |
| 3. Charge basse, freinage en douceur | (c) fenêtre de 2,4 à 5,4 s | Charge haute et mât vers l'avant se voient à la première image ; l'essentiel est le freinage et la chute. | 7,2 s → 3,0 s | 57,3 s → 53,0 s |
| 4. Respecter la plaque de capacité | (c) fenêtre de 2,0 à 7,2 s | La reprise commence au début de la levée : le centre de gravité atteint l'avant du triangle, les roues arrière décollent. | 9,0 s → 5,2 s | 62,2 s → 58,3 s |
| 5. Regarder dans le sens du déplacement | (c) fenêtre de 2,6 à 5,2 s | Le regard vers l'avant, la vitesse et le piéton derrière le chariot tiennent en 2,6 s. | 7,5 s → 2,6 s | 53,7 s → 50,1 s |
| 6. Remorque retenue, voyant vert | (c) fenêtre de 3,6 à 10,2 s | Voyant rouge et retenue libre se voient au début de la fenêtre ; l'entrée dans la remorque et le départ du camion restent. | 12,0 s → 6,6 s | 75,8 s → 70,3 s |

Gain au chariot : **23,5 s** pour les 6 films (376,1 s → 352,6 s). Les arrêts qui décrivent un état (ceinture, hauteur
de la charge, voyant, regard du cariste) se font dès la première image de la reprise.

## Pont roulant (toute la scène rejouée à 0,4 auparavant)

| Film | Verdict | Raison | Reprise avant → après | Film entier avant → après |
|---|---|---|---|---|
| 1. Contourner les personnes avec la charge | (a) aucune reprise | Le trajet de la charge au-dessus du travailleur se voit à vitesse réelle ; le ralenti n'ajoute rien. | 35,0 s → 0 | 79,0 s → 44,1 s |
| 2. Ralentir tôt avant la dépose | (c) fenêtre de 8,1 à 11,2 s, 2 arrêts | Le pont s'arrête et la charge continue : deux arrêts (9,3 s et 10,8 s) montrent la charge qui quitte la verticale du crochet. | 32,5 s → 3,1 s + 2 arrêts | 69,5 s → 47,6 s |
| 3. Centrer le crochet avant de lever | (c) fenêtre de 2,1 à 4,8 s, 2 arrêts | Au décollage, la caisse bascule et glisse vers le crochet (2,5 s), puis frappe l'élingueur (4,0 s) : deux arrêts suffisent. | 30,0 s → 2,7 s + 2 arrêts | 58,0 s → 39,2 s |
| 4. Garder les élingues à 45° ou plus | (a) aucune reprise | L'angle de 18° se voit dès la première image ; la force dans l'élingue ne se voit pas, même au ralenti. | 30,0 s → 0 | 54,0 s → 24,1 s |
| 5. Essayer la fin de course au début du quart | (a) aucune reprise | La montée est lente et le gros plan montre déjà le choc du bloc-crochet contre le tambour. | 40,0 s → 0 | 72,0 s → 32,1 s |
| 6. Guider la charge avec un câble guide | (a) aucune reprise | Le coincement se voit à vitesse réelle ; une reprise, même figée, ne montre rien de plus avec ce cadrage. | 30,0 s → 0 | 54,0 s → 24,1 s |

Gain au pont roulant : **environ 2 min 55 s** pour les 6 films (386,5 s → 211,2 s), soit 45 % de moins.

## Camion-grue

Aucun film de Prévention (cas CNESST en texte et en dessins) : rien à changer. Les futurs films suivront le champ
`reprise` (guide de la signature, E3).

## Remarques sur les films (hors demande, à voir)

- Pont, film 1 : la légende « Une sangle cède » s'affiche à 9 s, mais la sangle cède à 12,3 s ; la charge heurte
  d'abord la tête du travailleur (9,8 s).
- Pont, film 2 : la légende dit que la charge « frappe la pile » ; dans la simulation, elle s'arrête à environ 0,5 m
  de la pile (vue de face, elle semble la toucher).
- Pont, film 6 : avec le cadrage actuel, la poutre cache le travailleur au moment du coincement.

## Pour le chargeur sur roues

Même méthode : regarder chaque film, puis choisir `reprise: false` ou une fenêtre courte `{ de, a }` avec des arrêts sur
image aux moments où la cause se voit (mécanisme physique : charge qui continue, centre de gravité qui sort, roues qui
décollent). Pas de scène entière au ralenti.
