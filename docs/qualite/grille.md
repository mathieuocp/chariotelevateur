# Grille de qualité des textes — formations du SAE

Commune aux quatre formations : chariot élévateur, pont roulant, chargeur sur roues, camion-grue.
Copier ce fichier tel quel dans `docs/qualite/` de chaque dépôt. Une seule grille, une seule cible.

**Note sur 100 = partie A (automatique, 40) + partie B (jury, 60).**
**Cible : 85 / 100 pour chaque formation, aucun critère B sous 7 / 10, écart de 5 points au plus entre les quatre.**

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
