# Application à la formation (français du Québec)

Les textes de ce projet sont en français. ASD-STE100 est défini pour l'anglais : on applique ici ses
**règles d'écriture** (rules.md, checklist.md) au français. Le dictionnaire et `word-choices.md` sont
anglais ; ils servent seulement d'indication sur l'esprit (mot simple et concret, un seul sens).

## Règles STE transposées au français

- **Phrases courtes.** Consigne (procédure) : 20 mots au plus. Description : 25 mots au plus.
- **Une consigne par phrase**, à l'impératif, verbe en tête : « Abaissez les fourches au sol. »
- **Voix active.** Passif seulement dans une description, quand l'agent est inconnu.
- **Un terme pour une chose, dans tout le cours.** Pas de synonymes. Termes retenus :
  *chariot* (pas « engin », « lift »), *cariste*, *mât*, *tablier*, *fourches*, *contrepoids*,
  *protège-conducteur*, *poste de conduite*, *charge*, *palette*, *palettier*, *quai*, *remorque*,
  *retenue de remorque*, *niveleur de quai*, *frein de stationnement*, *centre de gravité*,
  *triangle de stabilité*, *plaque de capacité*, *piéton*, *allée*.
- **Un mot, un sens.** Exemple : « charge » = l'objet transporté, jamais l'action de charger.
- **Mots simples et concrets** : *faire*, *vérifier*, *utiliser*, *arrêter*, *commencer*, *avant*,
  *après*, *si*, *environ* ; éviter *effectuer*, *procéder à*, *s'assurer de bien*, *afin de*,
  *préalablement*, *subséquemment*, *dans l'éventualité où*.
- **Pas de participe présent ni de gérondif** comme nom ou adjectif quand une proposition est
  possible : « Avant de démarrer, vérifiez… » plutôt que « En démarrant… ».
- **Groupes de noms courts** : trois noms au plus ; sinon, des prépositions.
- **Condition avant l'action** : « Si le voyant est rouge, n'entrez pas dans la remorque. »
- **Mise en garde avant la consigne** qu'elle concerne, commencée par une condition ou un ordre, avec
  la conséquence si elle n'est pas évidente. Danger pour une personne : *Avertissement*. Risque de
  dommage : *Attention*.
- **Ponctuation** : pas de barre oblique (sauf « et/ou »), pas de tiret long (—). Pas de parenthèses
  pour ajouter une seconde idée : écrire une autre phrase. Exception permise : la touche ou le bouton
  de la commande, entre parenthèses, après la consigne : « Serrez le frein de stationnement (P). »
- **Paragraphe descriptif** : six phrases au plus, un seul sujet, la phrase-sujet en premier. Plus de
  trois éléments liés : une liste ou un tableau.
- **Ne pas retrancher les articles ni les mots utiles** pour raccourcir.
- **Chiffres en chiffres** pour les quantités et les mesures : « 3 m », « 1 200 kg », « 10 km/h ».
- **Ne jamais modifier une valeur technique, une référence réglementaire ni une donnée de sécurité**
  pour obéir à une règle. En cas de conflit, garder l'exactitude et le signaler.

## Contraintes propres au cours (toujours en vigueur)

- **Ton** : neutre, informatif, orienté prévention (*prévention*, *bonne pratique*, *pratique à
  risque*, plutôt que *accident*, *faute*). Pas de ton d'animateur : pas de « vous allez voir »,
  « voici », « on va », « voyons », « vient maintenant », « petit quiz », « bravo ».
- **Le pourquoi, puis l'action** : une phrase descriptive (la cause), puis la consigne.
- **Français du Québec** : *quart de travail*, *stationnement*, *klaxon*, *palettier*, *courriel*.
  Typographie française : « » avec espaces, espace avant « : » et « ; », espace insécable dans
  « 1 200 kg », virgule décimale.
- **Loi 101** : noms de touches et de commandes en français (Maj, Échap, Entrée ; manche, gâchette,
  bouton supérieur gauche). Le marquage imprimé (LB, RB, L1…) seulement entre parenthèses, après.
- **Mots clés en gras** (`**…**`) dans les fiches de sécurité : deux ou trois par paragraphe.
- **Narration** : la voix lit les mêmes phrases. Écrire pour l'oreille sans tournure orale ; références
  légales entre parenthèses (la voix ne les lit pas). Toute correction de prononciation va dans
  `forVoice` (`src/voice-text.js`). Changer un texte crée un nouvel enregistrement à la fusion.
- **Libellés d'interface** (boutons, étiquettes, titres de l'affichage de conduite) : courts, sans
  phrase ; leur longueur ne doit pas augmenter.

## Exemples

| Texte initial | Texte STE (français) |
| --- | --- |
| « Vous allez observer des situations réelles, rejouées. » | « Cette étape montre des situations de travail réelles. Chaque situation est reconstituée en trois temps. » |
| « Avant de procéder à l'engagement des fourches, assurez-vous de bien vérifier l'alignement. » | « Alignez le chariot avec la palette. Ensuite, engagez les fourches à fond. » |
| « Une charge haute, combinée à un virage rapide, peut entraîner le renversement de l'engin. » | « Une charge haute élève le centre de gravité. Dans un virage rapide, le chariot peut se renverser. Ralentissez avant le virage. » |

## Où sont les textes

`src/data.js` (fiches, inspection, questionnaires), `src/course.js` (narration, étapes, règles d'or),
`src/parts.js`, `src/demos.js`, `src/rules.js`, `src/procedures.js`, `src/exercises.js`, `src/floors.js`,
`src/manette.js`, chaînes affichées de `src/main.js`, contenu visible de `index.html`.
