# Audit narration et doublons : quatre formations (lecture seule, 16 décembre 2026)

Dépôts lus : chariot (`/home/user/mathieuocp/chariotelevateur`, v1.99.67, modèle), pont (`/home/user/pontsroulants`, v0.9.38),
camion-grue (`/home/user/camiongrue`, v0.8.51), chargeur (`/home/user/mathieuocp/chargeursurroues`, v0.9.32).
Aucun fichier des dépôts n'a été modifié. Méthode : lecture de `src/*.js`, `index.html`, `tools/narration-texts.mjs` ;
extraction des phrases dites (narration-texts de chaque dépôt) ; ouverture des pages avec Playwright (1920 × 1080,
mode classe par défaut) pour relever le texte visible et les doublons ; test de la surbrillance du menu avec une voix simulée.

Scripts d'audit (scratchpad, réutilisables) :
- `/tmp/claude-0/s/370295922102/scratchpad/hl.js` : surbrillance du menu pendant la voix d'accueil (4 formations, classe et individuel).
- `/tmp/claude-0/s/370295922102/scratchpad/dup.js` : phrases affichées deux fois dans la même page.
- `/tmp/claude-0/s/370295922102/scratchpad/srcdup.js` : phrases écrites à deux endroits des sources.
- Captures et textes visibles : `/tmp/claude-0/s/370295922102/scratchpad/pages/` (`<formation>-<page>.png/.txt`).

---

## Partie A.2 : surbrillance du menu pendant la voix d'accueil

### Le code du chariot (modèle)

| Élément | Où | Rôle |
|---|---|---|
| `HOME_VOICE` (3 parties) | `src/course.js:19-24` | [0] = titre + texte affiché sur l'accueil, lu d'un trait ; [1] = les deux choix (individuel) ; [2] = phrase du mode classe |
| `HOME_MARKS` | `src/course.js:25` | mot repère → onglet : `lois→theory`, `pièces→discover`, `mises en situation→demo`, `quiz→synth`, `défis de conduite→ex` |
| `homeVoice()` | `src/main.js:5196` | `[HOME_VOICE[0], student ? HOME_VOICE[1] : HOME_VOICE[2]]` |
| `speakPage(text, ...more)` | `src/main.js:5377` | `narrator.prepare(list)`, `narrator.sayAll(list)`, puis `watchNarrHL()` |
| `watchNarrHL()` | `src/main.js:5390-5421` | minuterie 100 ms : si la partie lue (`N.list[N.idx]`) est `HOME_VOICE[0]` et que l'onglet est l'accueil, position = `N.progress() × longueur` ; la section dont le mot repère est passé (et le suivant pas encore) reçoit `narr-hl` ; la dernière reste allumée jusqu'à la fin du texte. Même minuterie : vignettes de Sécurité (`theory.cards`) et règles d'or (`#gold-grid .gold`) |
| `progress()` | `src/narrator.js:158-168` | position réelle : enregistrement MP3 aligné sur son texte (`alignRecording` → `src/voice-align.js`, `alignVoice` / `charAt` : pauses de la voix = ponctuation) ; voix de l'ordinateur : `onboundary` (`webPos`) |
| Style | `app/style.css:4598` (copié dans `app/style-chariot.css:4594` des trois autres) | `#side-nav .tabs button[data-tab].narr-hl { background: rgba(120,185,217,.22); box-shadow: inset 4px 0 0 …, 0 0 0 2px …; transition .3s }` |

### Résultat du test (voix simulée, progression de 0 à 100 %)

| Formation | Ordre des sections allumées | Style `narr-hl` appliqué | Partie lue comparée |
|---|---|---|---|
| Chariot | Sécurité → Le chariot → Prévention → Révision → Simulateur | oui | `HOME_VOICE[0]` |
| Pont | Sécurité → Le pont → Prévention → Révision → Simulateur | oui (même règle CSS) | `welcomeVoice()` (une seule chaîne) |
| Camion | Sécurité → Le camion-grue → Prévention → Signaux → Révision → Simulateur | oui | `WELCOME_VOICE` |
| Chargeur | Sécurité → Le chargeur → Prévention → Révision → Simulateur | oui | `WELCOME_VOICE` (partie 1) |

**Constat principal : la surbrillance existe et fonctionne dans les quatre formations** (code `watchNarrHL()` présent :
pont `src/main.js:658-698`, camion `src/main.js:560-604`, chargeur `src/main.js:347-395`). Ce qui diffère, c'est **ce
que dit la voix d'accueil** et sa relation avec le texte affiché :

| Point | Chariot | Pont | Camion | Chargeur |
|---|---|---|---|---|
| Voix = titre + texte affiché, mot pour mot | oui | **non** : « Bienvenue dans la formation… », « Vous verrez d'abord… », « vous montreront… », « vous aideront… » alors que l'écran dit « Cette formation présente… », « montrent… », « vérifient… » (`src/data.js:52` vs `index.html:276`) | **non** : voix entièrement différente du texte affiché (`src/data.js:71` vs `index.html:128`) ; l'écran ne nomme pas les sections | oui |
| Deuxième partie (choix ou mode classe) | séparée (`HOME_VOICE[1]` / `[2]`) | collée à la même chaîne (`WELCOME_VOICE` / `WELCOME_VOICE_CLASSE`) | **absente** : même voix en classe et en individuel | séparée (`WELCOME_CHOICES` / `_CLASSE`) |
| Mots repères | lois, pièces, mises en situation, quiz, défis de conduite | lois, pièces, mises en situation, quiz, simulateur | de la sécurité, pièces, prévention, signaux, révision, simulateur | lois, pièces, films, quiz, simulateur |
| Dernière section allumée | jusqu'à la fin du texte | jusqu'au point + 1,5 s minimum | jusqu'au point + 1,5 s | jusqu'au point + 1,5 s |
| Téléphone (menu fermé) | allume quand même (invisible) | seulement si le menu est ouvert | idem | idem |

### Plan de portage (harmonisation sur le chariot)

1. **Pont** (`src/data.js:52-58`, `src/main.js:581, 667, 746, 1399, 1421, 1481`, `tools/narration-texts.mjs`) :
   - `WELCOME_VOICE` devient un tableau en deux parties comme le chariot : [0] = « Utilisation sécuritaire du pont roulant. » + le texte de `index.html:276` mot pour mot ; [1] = choix individuels ; [2] = phrase du mode classe.
   - `welcomeVoice()` rend `[W[0], student ? W[1] : W[2]]` ; `speakPage` accepte déjà un tableau.
   - `watchNarrHL()` : `home = cleanVoice(W[0])` (au lieu de la chaîne complète).
   - `narration-texts.mjs` : lister les trois parties (nouveaux MP3 générés après la fusion).
2. **Camion** (`src/data.js:71-76`, `src/main.js:396, 504, 568, 1262`, `index.html:128`, `tools/narration-texts.mjs`) :
   - Choisir un seul texte : soit la voix lit le texte affiché (titre + `index.html:128`), soit le texte affiché reprend la phrase qui nomme les sections. Les mots repères doivent se trouver dans ce texte, dans l'ordre du menu (6 sections).
   - Ajouter la deuxième partie (choix / mode classe) comme le chariot et le chargeur : `WELCOME_CHOICES`, `WELCOME_CHOICES_CLASSE`, et un `welcomeVoice()`.
   - `watchNarrHL()` compare à la partie 1 seulement.
3. **Chargeur** : rien à porter (déjà conforme au chariot).
4. **Chariot (sens inverse, facultatif)** : reprendre des trois autres le maintien de 1,5 s et la garde « téléphone, menu fermé » pour que les quatre aient le même comportement.
5. Vérification : relancer `/tmp/claude-0/s/370295922102/scratchpad/hl.js` (ou l'ajouter aux tests de chaque dépôt) ; attendu : chaque section du menu s'allume dans l'ordre, en classe et en individuel.

---

## Partie A.1 : ce que dit le narrateur, page par page

### Accueil

| | Chariot | Pont | Camion | Chargeur |
|---|---|---|---|---|
| Ouverture | Titre de la formation | « Bienvenue dans la formation sur l'utilisation sécuritaire du pont roulant. » | « Bienvenue dans la formation sur l'utilisation sécuritaire d'un camion-grue. » | Titre de la formation |
| Contenu | texte affiché | paraphrase du texte affiché | texte différent : « Ses cinq sections traitent de… » | texte affiché |
| Fin | choix ou mode classe (partie séparée) | « Choisissez votre parcours : Je découvre, ou J'utilise déjà. » ou mode classe, dans la même chaîne | « La pratique sur un vrai camion-grue se fait avec votre formateur. » (pas de choix, pas de mode classe) | choix ou mode classe (partie séparée) |

### Présentation des sections (voix à l'ouverture de l'onglet)

| Section | Chariot | Pont | Camion | Chargeur |
|---|---|---|---|---|
| Modèle de phrase | « Section 1, Sécurité. Objectif : … » | « La section 1 porte sur la sécurité. Vous y apprendrez à … » | « Section 1 : la sécurité. » | « Section 1 : la sécurité. Objectif : … » |
| Objectif lu | oui, mot pour mot, les 5 sections | paraphrasé (1, 2) ; **absent** (3, 4, Simulateur) | **absent** des 6 sections | oui, les 5 sections |
| Sécurité | 9 vignettes nommées par leur titre | 9 vignettes nommées par le mot court (Loi, Capacité…) + « Regardez d'abord l'image » | 15 vignettes nommées (Formation, Travailleur…) | 9 vignettes (Loi, Charge…) + « Regardez l'image » |
| La machine | mode d'emploi du catalogue (pièces clés, étoile) ; grand écran : présentation longue (`voiceWide`) | choisir une pièce, retenir son rôle | choisir une pièce, boutons de mouvement | boutons Précédente / Suivante, boutons de mouvement ; poste de conduite : `DASH_VOICE` |
| Prévention | « en 3 temps… Choisissez une situation » | « Chaque film reconstitue… » (dit « film », puis « Situation N » dans les films) | cas de la CNESST : « Lisez… puis choisissez la mesure » | « Chaque film se déroule en 3 temps… Choisissez un film » |
| Révision | intro + 2 activités (`synthActs`) + « Suis-je prêt ? » (`synthReady`) ; « Les 10 règles d'or. » à l'ouverture du volet | intro seulement | intro seulement | intro seulement (nomme « Suis-je prêt ? ») |
| Simulateur | démonstration, Découverte, défis, conduite libre | inspection, bilan | consignes de la cour, vue cinéma | inspection, cycle de chargement, tableau Équilibre |

### Fiches, quiz, films, félicitations

| Moment | Chariot | Pont | Camion | Chargeur |
|---|---|---|---|---|
| Fiche lue | titre + risque, chaque point, puis le résumé `r` | **titre `h`** (le bon geste, différent du titre `t` affiché en bas) + risque, chaque point | titre + risque, points | titre + risque, points |
| Fin de fiche | « Appuyez sur Suivant pour continuer. » | idem | idem | « Pour continuer, appuyez sur la flèche de droite, sous la fiche. » |
| Invitation au quiz | « Voulez-vous répondre à un court quiz pour vérifier vos connaissances ? » | « Vous avez vu toutes les vignettes de la section. Faites le quiz… » | idem pont avec « maintenant » ; + quiz des pièces (`QUIZ_INVITE_PARTS`) | idem camion |
| Réponse au quiz | non dite (affichée « Bonne réponse. » ; quiz des pièces : « Bonne réponse ! ») | non dite ; erreur : « Ce n'est pas la bonne réponse. » | non dite ; « Réponse inexacte. » ; Prévention : la question et la leçon du cas sont lues | non dite ; « Réponse inexacte. » |
| Résultat d'un quiz de section | non dit | non dit | non dit | non dit |
| Résultat du test de classement | « Test réussi : X sur Y. Toutes vos réponses sont bonnes. » / « X sur Y. N éléments à revoir. » | « X sur Y. Toutes vos réponses sont bonnes. » / « X sur Y. Notions à revoir : N. » | **sans note** : « Résultat du test : toutes vos réponses sont bonnes. » / « … marquées À revoir… » | comme le pont |
| Ouverture d'un film | « Situation N : titre. » + phrase d'ouverture, puis « Observez la situation. » | « Situation N : titre. » + `predict` (pas de « Observez… ») | sans objet (cas écrits) | « Film N : titre. » + « Observez la situation. » |
| À retenir | « À retenir : » une phrase | « À retenir. » + **toutes** les phrases de la leçon | sans objet | « À retenir : » une phrase |
| Fin | « Démonstration terminée. » | — | — | — |
| Simulateur : consignes dites | visite guidée + démonstration (pilote) | visite + démonstration ; « La démonstration est terminée. Faites maintenant l'exercice vous-même. » | visite + démonstration + **chaque étape d'exercice, les missions, les fautes et la note finale** (« Exercice réussi. N points sur 100. ») | visite + démonstration (messages de conduite affichés, non dits) |
| Phrase d'essai de la voix | « Bienvenue dans cette formation sur la conduite sécuritaire du chariot élévateur. » | « Bienvenue dans cette formation sur l'utilisation… » | « Bienvenue dans la formation… » (sans « cette ») | comme le pont |

### A.3 : mots et ton

| Écart | Détail |
|---|---|
| Titre | « Conduite sécuritaire du… » (chariot, chargeur) / « Utilisation sécuritaire du… » (pont) / « …d'un camion-grue » (camion). Pont : « du pont roulant » dans le menu, mais **« d'un pont roulant »** en titre du Simulateur |
| Nom du test | « test de classement » (textes) mais **« Résultat du test de positionnement »** dans le titre affiché au pont (`src/main.js:1570`) ; le chariot garde aussi « positionnement » dans le code |
| Prévention | situation (chariot), film + situation (pont, dans la même section), cas (camion), film (chargeur) |
| Personnes | « formateur » et « participant » respectés dans les voix des quatre (aucun apprenant, élève, instructeur dans les textes dits). Le camion mêle **« grutier » et « opérateur »** dans les voix de la démonstration (`src/pilote.js`) |
| Quiz de révision (affiché) | « chacun de votre côté » (pont, chargeur) / « seul » (camion) ; « ni nom ni résultat » / « aucun nom ni aucun résultat » / « aucun nom ni résultat ». Au chariot, ce texte est dans la voix (`synthActs`), pas à l'écran |
| Résultat de quiz (affiché) | chariot : indice de la section suivante ; pont : « Félicitations, objectif atteint… » ; camion : « Objectif atteint. Passez… » ; chargeur : rien si tout est bon |
| Longueur des voix de section | pont et camion : courtes, sans objectif ; chariot et chargeur : objectif + mode d'emploi |
| Objectif du Simulateur (menu) | « Appliquer les règles » partout, sauf chargeur : « Inspecter, puis pratiquer le cycle de chargement » ; camion : le `lead` du Simulateur est un paragraphe, pas un objectif |

---

## Partie B : doublons dans chaque formation

Les citations réglementaires (RSST, CSTC, normes) ne sont pas touchées : les suggestions portent sur les phrases de
présentation, les titres répétés et les reprises d'interface.

| # | Formation | Fichier:ligne | Occurrence 1 | Occurrence 2 | Suggestion |
|---|---|---|---|---|---|
| 1 | Pont | `src/main.js:849` | point affiché dans la fiche (`.th-danger` ou `li`) | même phrase dans la barre du bas (`#sec-foot .sf-text`) : `strong(pts[k])` | Faire comme le chariot (`src/main.js:6385`, `sl.s.r \|\| pts[k]`) : ajouter un résumé `r` à chaque fiche (`src/data.js`, THEORY) ; sinon vider la barre du bas et garder seulement la position |
| 2 | Camion | `src/main.js:809` | idem (Sécurité, Théorie) | `s.r \|\| pts[pt]` sans aucun `r` dans les 15 fiches | Ajouter `r` aux fiches (`src/data.js`) |
| 3 | Chargeur | `src/main.js:643` | titre `h3` + risque de la fiche | barre du bas : titre (`.sf-pos b`) + `s.d` ou le point en cours | Ajouter `r` (22 fiches) ou n'afficher que la position |
| 4 | Pont | `src/data.js` (THEORY, champ `h`) | vignette « LOI », titre de fiche « Se former avant d'utiliser le pont » (`h`) | barre du bas « Cadre légal (Québec) » (`t`) : trois noms pour une fiche | Garder un seul titre (le bon geste `h`) dans la fiche ; la barre du bas montre seulement « 1 / 6 » |
| 5 | Pont (même idée dans les 4) | `src/data.js` (fiche 1) | risque : « Le règlement exige une formation avant d'utiliser un pont roulant (RSST, art. 254.1). » | point : « Un formateur vous donne une formation théorique et pratique (RSST, art. 254.1). » | Fusionner en une phrase (le chariot a le même doublon : « La loi exige que les caristes suivent une formation » + art. 256.3) |
| 6 | Pont | `src/main.js:1571-1572` | verdict « ✔ Objectif atteint (100 %). » | « Félicitations, objectif atteint. Vous pouvez passer à la section suivante. » + bouton « Section suivante » | Garder le verdict et le bouton ; enlever la phrase (ou « Félicitations. » seul) |
| 7 | Camion | `src/main.js:1379-1380` | « ✔ Objectif atteint » | « Objectif atteint. Passez à la section suivante. » + bouton | Enlever la phrase (comme le chargeur, `src/main.js:1624`) |
| 8 | Pont, camion | `index.html:237 et 240` (pont) ; même structure au camion | version sous le titre du menu (`brand-ver`) | version en bas du menu (`nav-ver`) | Une seule version, en bas, comme le chariot et le chargeur |
| 9 | Chariot, chargeur | `index.html:300/349` (chariot), `index.html:99/137` (chargeur) | titre de la formation dans le menu | même titre en grand sur l'accueil | Accepté (repère de marque) ; à garder pareil dans les 4 |
| 10 | Pont | `src/main.js` (Prévention) | risque sur la carte du film (`#demo-strip .ds-risk`) | même risque dans le panneau (`#ds-risk`) | Garder le risque seulement dans le panneau du film en cours |
| 11 | Chargeur (chariot pareil) | `src/prevention.js:18` | bandeau du lecteur « Ce qui peut arriver » | même mot dans la légende de la ligne du temps | Accepté si la légende est une image ; sinon garder une seule étiquette |
| 12 | Camion | `src/main.js:941` | étiquette de la vignette « Vue de dessus : la charge vient vers le poste » | même texte en légende de la grande image | Garder l'étiquette, enlever la légende |
| 13 | Camion | `src/illustrations.js:389, 398` | « Pièces bloquées, sangles et coins de protection » | même phrase deux fois dans le même dessin | Garder une fois |
| 14 | Camion | `src/illustrations.js:142` (dessin, vignette + grande image) et `src/data.js` (fiche 1, Théorie) | « Respectez les trois sources en même temps » (image) | légende « Les règles viennent de trois sources… » | Garder l'image ou la légende, pas les deux |
| 15 | Les 4 | légende `img` de chaque fiche | étiquettes dessinées dans l'image (« 1 Formation RSST 254.1… ») | légende qui les redit (« Trois exigences : être formé, vérifier… ») | Le dessin suffit : lire la légende à la voix (ou `aria-label`), ne plus l'afficher |
| 16 | Les 4 (accueil) | avis sous le bouton | « Créé avec l'IA / En attente de révision par un formateur » | « complète la formation théorique et la pratique supervisée » + « doit d'abord être vu en classe, sous la supervision d'un formateur » + « Validez-le… » | Réduire à 2 phrases : la référence légale et « Les consignes du formateur ont priorité. » |
| 17 | Camion (accueil) | `index.html:128` | « Elle vous prépare ensuite à la pratique avec votre formateur. » | « La manœuvre s'apprend sur un vrai camion-grue. » (et l'avis du bas redit « formation pratique ») | Garder une phrase |
| 18 | Chargeur (Simulateur) | `index.html` (#drive) | « Ensuite, vous conduirez un vrai chargeur avec votre formateur » (liste « Avant de prendre les commandes ») | même idée dans la voix de la section, dans Révision et dans `NEXT_PATH` | Retirer de la liste affichée (la liste de 8 points est déjà longue) |
| 19 | Pont (Simulateur) | `src/main.js` (page ex) | « Commencez au niveau Initiation… », seuil 75, règles d'arrêt en entier | mêmes règles dans « Les écarts qui retirent des points » et dans le bilan | Replier les règles d'arrêt dans le volet (comme le chariot : cartes courtes 1 · 2 · 3) |
| 20 | Chargeur | `src/data.js:18-31` | `lead` « Objectif : … » | `voice` qui recommence par la même phrase | Normal (la voix lit l'écran) ; pour éviter la double saisie, construire la voix à partir du `lead` comme le chariot (`stepVoice`) |
| 21 | Pont, camion | `src/data.js` | même phrase de règle à plusieurs endroits (« Klaxonnez avant de déplacer le pont » : fiche, règle d'or, film, pilote, règle notée) | — | Pas un doublon d'écran (pages différentes) : cohérence voulue, à garder |

### Narration qui répète le texte affiché

Par principe (chariot, `src/course.js:7-8`), la voix lit l'écran ; c'est utile pour les participants qui lisent
difficilement. Ce n'est pas un doublon à enlever. Deux exceptions à corriger :
- Pont : la voix d'accueil **paraphrase** l'écran (deux versions d'un même texte à maintenir) : lire le texte affiché.
- Camion : la voix d'accueil et l'écran sont **deux textes différents** : en garder un.
