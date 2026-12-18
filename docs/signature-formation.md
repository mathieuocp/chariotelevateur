# Signature de la formation du chariot élévateur — liste de transposition

Demande 143. Cette liste sert à transposer, dans l'ordre, la signature du chariot élévateur dans :
1. le pont roulant ;
2. le chargeur sur roues ;
3. le camion-grue.

Chaque point se coche quand il est fait **et vérifié** dans la formation cible. Un point qui ne s'applique pas
(par exemple le simulateur de conduite) se coche « sans objet », avec la raison.

Référence en ligne : https://mathieuocp.github.io/chariotelevateur/ (ouvrir à côté pour comparer).
Documents à lire avant de commencer, dans ce dépôt :
- `CLAUDE.md` (consignes complètes du propriétaire) ;
- `docs/regles-presentation.md` (standard de présentation R1 à R11, variables CSS communes) ;
- la compétence `/formation-ecran` du module `redaction-formation-fr`, dans les compétences du compte claude.ai (rédaction, principes d'apprentissage, méthode de travail) ;
- `.claude/skills/ste100-writer/references/francais-quebec.md` (phrases simples) ;
- `messagerie/demandes.md` (historique des décisions, avec numéros de demande).

Méthode : une section à la fois, publier après chaque section, ne jamais copier un texte du chariot dans une
autre machine sans le réécrire pour cette machine.

---

## A. Fonctionnement (parcours de la personne)

- [ ] **A1. Accueil** : titre, une phrase qui dit ce que la formation présente (« Cette formation présente les lois et
  les règlements, les pièces…, ainsi que des mises en situation : des situations à risque et les bonnes pratiques à
  adopter… »), puis deux choix : **Je découvre** et **J'utilise déjà** (demandes 133, 136).
- [ ] **A2. Je découvre** : parcours complet dans l'ordre du menu ; chaque section se débloque après la précédente.
- [ ] **A3. J'utilise déjà** : un **test de classement** sur toute la matière (2 questions par fiche de sécurité,
  3 pour Cadre légal et Circulation, 1 par film), puis le quiz des **pièces clés** en 3D. Ensuite, seulement les
  notions à revoir (« à faire ») (demande 132).
- [ ] **A4. Un quiz ne bloque jamais** la progression : une mauvaise réponse ajoute la notion à revoir, sans
  empêcher d'avancer (demande 131).
- [ ] **A5. Menu des sections numérotées** (icône dessinée + numéro + nom) : Accueil, 1 Sécurité (fiches),
  2 la machine (vue 3D des pièces), 3 Prévention (mises en situation filmées), 4 Révision (quiz et synthèse),
  Simulateur (si la machine en a un), Réglages.
- [ ] **A6. Progression mémorisée** sur le poste (localStorage), avec reprise là où la personne s'est arrêtée.
- [ ] **A7. Section Simulateur** renommée « Simulateur » ; titre « Simulateur de conduite sécuritaire » pour le
  chargeur sur roues et le camion-grue ; **« Simulateur d'opération sécuritaire » pour le pont roulant**
  (décision du propriétaire).
- [ ] **A8. Visite guidée** de l'écran du simulateur : six étapes au plus, dans l'ordre de l'écran, une image ou une
  ligne par carte, la voix porte le reste (demande 81).

## B. Présentation

- [ ] **B1. Identité SAE** : couleurs (variables `--sae-*`), polices Barlow / Barlow Condensed, logos Pavillon de
  l'Avenir et SAE (`docs/regles-presentation.md`, section 3).
- [ ] **B2. Trois apparences** : **Nuit** par défaut, Classique, Claire ; choix dans Réglages, mémorisé
  (`settings.lookChosen`). Fichiers `theme-clair.css` et `theme-nuit.css` chargés après `style.css`.
  Toute modification de style se vérifie dans les trois.
- [ ] **B3. Menu de gauche simple et carré**, sans effet à la mode ; **escamotable en rail étroit** (bouton du coin
  haut gauche, dessins des sections, infobulles) sur bureau, iPad et téléviseur (demande 91).
- [ ] **B4. Téléphone** : pas de barre du haut ; **barre d'onglets en bas** : Cours (tiroir des sections),
  Pratique / Simulateur, Narration, Options (demande 134). Zone sûre iPhone. Pas de plein écran.
- [ ] **B5. Réglages** en 6 sections repliables : Séance, Narration et son, Affichage, Aides, Commandes, Avancé
  (options du développeur, détection de manette, calculateur, versions précédentes) (demande 135).
- [ ] **B6. Note au bas de l'accueil**, comme une note de bas de page : pictogrammes **« Créé avec l'IA »** et
  sceau **« Vérifié par le formateur »** (crochet, qualité assurée) à gauche, texte à droite, lien « Code source »
  (demandes 137 à 139, 142). Aucune orpheline à 150 %.
- [ ] **B7. Fiches** : titre = le bon geste ; image qui démontre ; points lettrés a, b, c… ; mots clés en gras.
- [ ] **B8. Aucune page d'édition publiée** sur le site (demande 111).
- [ ] **B9. Illustrations animées qui suivent la voix** (demandes 160, 162, 168) : dessin immobile 3 s à l'ouverture, puis
  chaque point lu a sa petite scène (`.th-fig[data-pt]`), jouée une fois (au plus deux), sans boucle ; toucher l'image la
  rejoue (`runIllus`). Garder le dessin de côté, sans 3D. Volant des dessins de côté perpendiculaire à la colonne, qui penche vers l'opérateur (demande 163).
- [ ] **B10. Vue 3D d'une commande avec son effet** (demande 164) : la commande bouge et la pièce qu'elle actionne
  est dans le même cadre (`with` dans `SHOW`).

## C. Structure d'aide

- [ ] **C1. Réglages** contient un **Guide de séance** pour le formateur (déroulement, durée, conseils).
- [ ] **C2. Aide-mémoire des commandes** dessiné : clavier, manette, pupitre, tactile, chaque bouton avec sa
  fonction dessinée. Noms de touches en français (loi 101), marquage de la manette entre parenthèses.
- [ ] **C3. Pendant la pratique** : colonne gauche « À faire maintenant » (objectif, actions faites, action en
  cours en évidence), Commandes de l'exercice seulement, indicateur de stabilité ; colonne droite évaluation,
  plan, aide à l'approche. Deux colonnes de même largeur (demandes 82, 121).
- [ ] **C4. Révision** : « Comment les défis sont notés », « Suis-je prêt ? », « Les 10 règles d'or »,
  « Et après ? ».
- [ ] **C5. Démonstration d'une mission** par pilote automatique, voix qui explique chaque geste.

## D. Fonctions qui favorisent la lecture (équivalent d'un lecteur immersif)

- [ ] **D1. Narration de chaque page** (bouton porte-voix du menu ; Narration sur téléphone) avec voix
  enregistrée en MP3 (action `narration.yml`, clé = empreinte de `forVoice(clean(texte))`) et repli sur la
  synthèse vocale du navigateur.
- [ ] **D2. Surbrillance synchronisée** : le point lu (a, b, c…) est encadré pendant la lecture ; sur
  l'accueil, la section nommée clignote dans le menu **sans couper la voix** (demandes 142, 144).
- [ ] **D3. L'illustration suit la voix** : la partie du dessin qui correspond au point lu s'anime ou se met
  en évidence (Stabilité : triangle, puis centre de gravité, puis volant et roues arrière) (demande 145).
  L'animation joue aussi sans narration.
- [ ] **D4. Fin de page dite** : « Appuyez sur Suivant pour continuer. »
- [ ] **D5. Vitesse et voix du narrateur** réglables ; narration mémorisée ; un seul bouton de son par écran.
- [ ] **D6. Taille du texte A− / A+** : le contenu grossit à chaque palier, le menu reste à deux paliers
  (100 % puis 115 %) ; le texte du contenu n'est jamais plus petit que celui du menu ; s'il manque de place,
  la page défile (`applyLook`, `--ui-scale`, `--nav-scale`, `navTextPx`).
- [ ] **D7. Apparence Claire** : texte plus gros et aéré pour qui lit difficilement.
- [ ] **D8. Prononciation corrigée** dans `forVoice` : articles de loi entre parenthèses non lus, `**` retirés,
  « plus » comparatif → « plu », sigles épelés au besoin.
- [ ] **D9. Commandes dites avec la touche** au clavier (« Le moteur, touche M. ») (demande 70).
- [ ] **D10. Images d'abord** : chaque consigne qui peut devenir une image le devient.

## E. Mises en situation (Prévention)

- [ ] **E1. Films 3D** d'exemples vécus : chaque mise en situation montre le bon geste, puis la situation à risque
  (jusqu'à l'incident sans s'y attarder), puis conclut sur le geste.
- [ ] **E2. Titre = le bon geste** ; sous-titre « Risque : … ».
- [ ] **E3. Reprise ciblée** (demande 213) et pas fixe de 1/120 s : jamais toute la scène rejouée au ralenti. Champ
  `reprise` par film : `false` (aucune reprise), ou `{ de, a }` = fenêtre courte autour du moment clé (0,4 s de contexte
  avant), à vitesse réelle avec des arrêts sur image commentés ; `vitesse: 0.4` seulement si le ralenti montre un
  mécanisme invisible à vitesse réelle (le ralenti s'applique aussi à la physique). Verdict de chaque film :
  `docs/qualite/ralenti-films.md`.
- [ ] **E4. Une question par film** dans le test de classement.
- [ ] **E5. Démos tirées d'exemples vécus** (guide maison P8 dans `formation-ecran`).
- [ ] **E6. Lecteur : une seule ligne du temps** (demande 165) : barre rouge « Ce qui peut arriver », points rouges
  des moments clés sur un trait fin, barre verte « Le bon geste » ; libellés au-dessus ; le curseur glisse sur cette ligne.

## F. Tournure des phrases et ton (vérifier chaque texte affiché ou dit)

- [ ] **F1. Mandat** : utilisation sécuritaire (fonctionnement, limites, conditions à risque et geste qui les
  évite), pas l'apprentissage de la conduite.
- [ ] **F2. Vouvoiement, français du Québec**, écrit directement en français (aucun calque de l'anglais).
- [ ] **F3. « Formateur » et « participant »**.
- [ ] **F4. Doux et positif** : aucun mot alarmiste (accident, mort, décès, écraser, blessure grave,
  conséquence).
- [ ] **F5. Formulation positive** : dire quoi faire (« Circulez toujours seul »), éviter « jamais », « ne… pas »
  quand une consigne d'action dit la même chose (demande 96). « Jamais une flamme » reste admis comme
  mise en garde.
- [ ] **F6. Aucun ton de reproche** (« quand même », « encore », « pourtant ») ; pas de nominalisation.
- [ ] **F7. Une idée par phrase**, environ 9 mots ; le sujet est l'objet visible ; le visible avant le mécanisme.
- [ ] **F8. Structure geste – risque – geste** ; le geste à la fin, à l'impératif, en une phrase.
- [ ] **F9. Le chiffre reste attaché à sa grandeur** ; valeurs et références légales inchangées sans
  vérification (aucune « accréditation » inventée).
- [ ] **F10. Vocabulaire du métier conservé** (propre à chaque machine : pour le pont roulant, crochet, palan,
  élingue… ; à valider avec le formateur).
- [ ] **F11. Pas d'abréviation dans une phrase dite** ; à l'écran, unités abrégées (kg, m, km/h).
- [ ] **F12. Relecture finale** : chaque texte peut-il devenir une image ? perdre la moitié de ses mots ?
  `npm run textes` (ou l'équivalent) produit un document de tous les textes pour relecture.

## G. Vérifications avant de publier chaque section

- [ ] **G1.** Captures 1366 × 768 à 150 %, 1920 × 1080, iPhone 13 portrait et paysage, dans les trois apparences.
- [ ] **G2.** Tests de la formation cible (interface, mobile, débordements, narration) passés.
- [ ] **G3.** Version montée (sert aussi à forcer le rechargement du CSS et du JavaScript), registre des demandes
  et passation à jour, publication fusionnée et GitHub Pages vérifié.

## Licence et crédits (commun aux quatre formations, demandes 141 et 162)

- Conçu par **Mathieu Ouellet, conseiller pédagogique du numérique** ; droits : **Service aux entreprises du Centre de services
  scolaire de Kamouraska–Rivière-du-Loup** (écrire le nom au long, jamais « CSS KamLoup »).
- Licence **CC BY-NC-SA 4.0**, écrite au bas de l'accueil, dans les Réglages et dans le README de chaque formation, avec le lien
  vers la licence. Texte : voir `CLAUDE.md` du chariot, section « Licence et crédits ».
