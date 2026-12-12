# Grille de qualité des textes — formations du SAE

Commune aux quatre formations : chariot élévateur, pont roulant, chargeur sur roues, camion-grue.
Copier ce fichier tel quel dans `docs/qualite/` de chaque dépôt. Une seule grille, une seule cible.

**Note sur 100 = partie A (automatique, 40) + partie B (jury, 60).**
**Cible : 90 / 100 pour chaque formation, aucun critère B sous 8 / 10, écart de 5 points au plus entre les quatre** (demande 154 ; 85 au départ).
Une formation qui atteint la cible est publiée aussitôt, sans attendre les autres.

## Le diagnostic de départ (12 décembre 2026)

Les règles « une idée par phrase, environ 9 mots » ont été appliquées trop à la lettre. Les textes sont
**hachés** : moyenne de 8 mots par phrase, phrases sans verbe (« Aucun klaxon. »), suites de constats
sans lien (« Ici, la caméra, le son et la pause. »). Un manuel technique de qualité n'est pas un
télégramme. La phrase reste courte, mais elle est **complète** (sujet, verbe, complément) et **liée**
à la précédente quand le lien est réel.

**Le bon modèle** : un manuel scolaire ou une publication du gouvernement du Québec en langage clair.
Phrases de 9 à 14 mots en moyenne, jamais plus de 20 pour une consigne, 25 pour une description.

## Partie A — mesure automatique (40 points)

Outil : `python3 tools/qualite/analyse.py <textes.json>` (filtres inspirés du volet Style d'Antidote).

| Critère | Points | Plein | Zéro |
|---|---|---|---|
| A1 Longueur moyenne des phrases | 8 | 9 à 14 mots | 6 mots (haché) ou 19 mots (lourd) |
| A2 Phrases longues (> 20 mots ; > 25 compte double) | 8 | 0 % | 15 % |
| A3 Tournures : verbes ternes, passifs, nominalisations (½) | 8 | ≤ 6 pour 100 phrases | 30 pour 100 |
| A4 Ton : mots alarmistes, reproche, animateur, familier | 8 | 0 | 6 pour 100 |
| A5 Forme : négations (½), anglicismes (×3), typographie, répétitions, symboles | 8 | 0 | 25 pour 100 |

Les filtres signalent ; le rédacteur juge. Un signalement justifié (un « jamais » qui vient d'un article
de loi, un passif de description) se garde et se note dans le suivi.

## Partie B — jury (60 points : 6 critères sur 10)

Noté par l'agent **critique**, qui n'a pas écrit le texte et ne voit pas les raisons de l'auteur.
Chaque note s'appuie sur des exemples cités (id du texte + phrase).

| Critère | 10 / 10 ressemble à | 5 / 10 ressemble à |
|---|---|---|
| **B1 Phrase complète et bien construite** | Sujet, verbe, complément. Le sujet est l'objet visible. Aucune phrase sans verbe hors titres et libellés. | Phrases nominales, télégraphiques ; incises ; sujet abstrait. |
| **B2 Cohésion et fluidité** | Les phrases s'enchaînent ; un mot lien dit le vrai lien (puis, donc, sinon, alors) ; un paragraphe se lit d'un trait, à voix haute, sans heurt. | Suite de constats isolés ; débuts répétés ; même structure en boucle. |
| **B3 Ton de manuel** | Neutre, succinct, vouvoiement, présent ou impératif, futur pour présenter. Doux et positif ; aucun reproche, aucune alarme. | Animateur, publicité, morale, familiarité, ou au contraire sec et froid. |
| **B4 Langue et norme (OQLF)** | Aucune faute ; aucun calque de l'anglais ; typographie québécoise ; terminologie du GDT ; loi 101 pour les touches. | Calques, anglicismes, guillemets anglais, espaces manquantes. |
| **B5 Pédagogie de sécurité** | Structure geste – risque – geste ; titre = le bon geste ; le visible avant le mécanisme ; le geste à la fin, à l'impératif. Le chiffre reste attaché à sa grandeur. | Le risque sans le geste ; titre qui nomme la faute ; mécanisme abstrait. |
| **B6 Écoute et lecture difficile** | Chaque phrase se comprend à la première écoute ; mots courants ; aucun sigle ni symbole dit ; vocabulaire du métier gardé et expliqué une fois. | Il faut relire ; mots rares ; pronom ambigu ; abréviations lues. |

## Barrières (une seule suffit à refuser un texte, quelle que soit la note)

1. Une valeur technique, une référence légale ou une règle de sécurité a changé sans source.
2. Un terme du métier a été remplacé par un synonyme vague (mât, élingue, godet, stabilisateur…).
3. Le texte dit autre chose que l'image ou l'animation qu'il accompagne.
4. Une consigne du propriétaire inscrite dans `CLAUDE.md` ou au registre des demandes n'est pas respectée.

## Exemples de référence (avant → après)

| Haché (avant) | Manuel (après) |
|---|---|
| « Aucun klaxon. Le pont part en vitesse rapide, en ligne droite. » | « Le pont part en vitesse rapide sans avertissement sonore. Klaxonnez avant chaque déplacement. » |
| « Ici, la caméra, le son et la pause. » | « Ces boutons règlent la caméra, le son et la pause. » |
| « Vitesse lente : la poutre ne balance presque pas. » | « En vitesse lente, la charge balance très peu. » |
| « Arrêt d'urgence. Les 2 bras sont tendus, les paumes vers le bas. » | « Arrêt d'urgence : le signaleur tend les deux bras, paumes vers le bas, et les balance vite de gauche à droite. » |

Le titre, le libellé d'un bouton et l'étiquette d'un schéma restent nominaux et courts : la grille B1
ne s'applique pas à eux.

## Gabarits par type de texte (critique initiale du 12 décembre)

| Type | Gabarit |
|---|---|
| Fiche de pièce | « Le/La [pièce] [verbe : sert à, retient, soutient…] [quoi]. » puis, s'il y a lieu, le geste à l'impératif. |
| Fiche de sécurité, vignette, cas | Titre = le bon geste ; sous-titre « Risque : … » ; phrase visible (ce qu'on voit), phrase cause, geste à l'impératif. |
| Film, démonstration, légende | Phrases complètes au présent, sujet visible : « Le cariste lève la charge à 2 m. » La troisième personne seulement dans les scènes ; « vous » pour toute consigne. |
| Transition, message, bilan | Une phrase neutre, ou rien. Mots exclus : voyons, voilà, voici, bravo, c'est parti, à vous de jouer, mission réussie, super. |
| Présentation d'une section | Au futur : « Vous y verrez… ». Une phrase par idée, sans liste de sigles. |

## Sources externes (CNESST, normes, manuels de fabricant)

Garder les faits et les valeurs ; réécrire le ton. « Conséquences fatales », « écrasé », « mort » deviennent la
situation et le geste. Un « Ne… jamais » devient un geste positif, sauf citation légale exacte.

## Contrôles de cohérence avant le jury

- aucune phrase en double mot pour mot dans une même formation (hors refrains voulus) ;
- les chiffres d'une même formation concordent d'une fiche à l'autre (angle, distance, capacité) ;
- aucun pronom ni adjectif ambigu dans une règle de sécurité (« la plus grande » : portée ou capacité ?) ;
- le terme du texte est celui que l'image montre (retenue de remorque ≠ cale) ;
- rien de lu à voix haute n'est un sigle non épelé, un symbole (°, ×, m³, →) ou une référence d'article : la référence va entre parenthèses, que la voix ne lit pas (`forVoice`).

## Consignes de rédaction pédagogique en SST (ajout du propriétaire, 12 décembre)

Ce que ces consignes ajoutent aux règles déjà en place :

1. **Anti-style IA.** Aucune formule d'introduction creuse (« Il est essentiel de comprendre que… », « Dans un
   environnement de travail moderne… », « Explorons ensemble… », « N'oubliez jamais que… ») ; aucun slogan ni cliché
   de clôture (« La sécurité, c'est l'affaire de tous », « En somme, la prudence est de mise ») ; aucun adjectif
   d'emphase (crucial, fondamental, essentiel, incontournable, vital, primordial) : le fait concret remplace l'emphase.
   « Il est crucial de vérifier la charge » devient « Vérifiez la capacité nominale avant de lever la charge. »
2. **Aucune redondance entre le titre et le corps** : le texte n'ouvre pas en répétant le titre.
3. **Deux publics à la fois.** Limpide pour le débutant (aucun terme non expliqué la première fois) ; crédible pour le
   travailleur d'expérience : rappels techniques, nuances réglementaires ou mécaniques, **angles morts dus à l'habitude**.
4. **Structure d'un écran** : titre court (le geste ou la notion) ; **idée maîtresse** en 1 ou 2 phrases, en évidence
   (l'encadré d'introduction des fiches) ; **3 à 5 points** factuels, chacun commençant par un verbe d'action ou un
   mot clé en gras ; au besoin, un **point de vigilance terrain** (erreur fréquente due à la routine, effet technique direct).
5. **Autorité tranquille** : la confiance vient de la précision des faits, jamais d'un ton autoritaire.
6. **Écriture épicène fluide** : formulations neutres (« la personne qui conduit », « le personnel »), jamais de
   doublet abrégé (« opérateur·trice »).

Arbitrages (les consignes du projet gagnent) :
- **Consignes à l'impératif avec vouvoiement** (« Vérifiez… »), pas à l'infinitif : décision constante du propriétaire.
- **« Conséquence concrète »** s'écrit comme un fait visible (« la roue arrière décolle »), sans les mots
  « conséquence » ni « accident » (règle « doux et positif »).
- **« Opération sécuritaire », « opérateur »** : calques selon l'OQLF ; écrire « utilisation sécuritaire »,
  « conduite », et le nom du métier (cariste, pontier, grutier, conducteur de chargeuse).
- **Le texte appuie la parole du formateur**, mais il doit aussi se suffire en mode individuel (narration) :
  chaque écran reste compréhensible sans formateur.

Le critère B3 (ton) inclut l'anti-style IA ; le critère B5 inclut la structure d'écran et le point de vigilance terrain.

## Ton de la CNESST, adressé au participant (demande 157, décision du propriétaire)

Le modèle : les guides de la CNESST (`docs/sources/`, ex. *Gréage et levage*), avec « vous » et l'impératif.
- **Consigne + raison technique**, dans le même point : « Gardez l'angle au-dessus de 45°. Sous cet angle, la force dans chaque élingue augmente vite. »
- **Le risque nommé par son mot exact** (renversement, coincement, rupture, chute de la charge, électrisation), comme un fait ; sans « mort », « décès », ni dramatisation.
- **« Ne… jamais » permis** pour une interdiction absolue ; sinon, la formulation positive.
- **Phrases complètes**, parfois plus longues quand la cause et l'effet vont ensemble (20 mots au plus pour une consigne, 25 pour une description).
- Critères touchés : B3 (ton) juge cette sobriété factuelle ; B5 (pédagogie) exige la raison après chaque consigne importante.
- Remplace, dans la règle « doux et positif », l'interdiction de nommer le risque : on nomme le risque exact, sans alarme.
