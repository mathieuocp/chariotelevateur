# Simulateur de chariot élévateur — consignes pour les agents

Formation interactive (Pavillon de l'Avenir) : théorie de sécurité, vue 3D du chariot, démonstrations
filmées, quiz, conduite au simulateur, procédures guidées. Site statique publié par GitHub Pages depuis `main`.
Le propriétaire dicte souvent ses retours à la voix (fautes de transcription possibles) : interpréter le sens.

## Organisation de production (à lire en premier)

- **`docs/guide-maison.md`** : le guide maison, source unique des règles (pédagogie, rédaction, présentation,
  technique, gabarits, processus). Il l'emporte sur les autres consignes, sauf l'exactitude technique et légale.
- **`.claude/agents/`** : l'équipe (`pedagogue`, `reviseur`, `graphiste`, `integrateur`, `relecteur-code`, `controleur`, `essayeur`) ;
  **`docs/grilles/`** : la grille de chaque rôle. Le `relecteur-code` relit le code après chaque fusion et avant chaque mise en ligne ; le `controleur` passe toutes les grilles avant chaque mise en ligne.
- **Chaîne** : devis → scénario → production → contrôle → validation (une seule question au propriétaire) → retour d'expérience.
- **Règle d'or** : chaque nouvelle remarque du propriétaire devient une règle du guide (avec son numéro de demande),
  puis on l'applique partout. Registre des demandes : `agora/messages/demandes.md`.

## Structure

- `index.html` : toute la structure de la page. `app/style.css` : styles. `app/simulateur.js` : paquet
  **généré** par `npm run build` à partir de `src/*.js` (ne jamais le modifier à la main, mais le valider).
  `app/tactile.js` : second paquet généré (`src/tactile.js`, poste de conduite tactile), chargé seulement
  sur écran tactile ; il écrit dans `app.input.touch`.
- `src/main.js` (application, menus, démos, narration), `src/data.js` (fiches de sécurité, inspection),
  `src/course.js` (étapes, phrases de la narration), `src/demos.js`, `src/tour.js` (visite de l'écran et des commandes), `src/pilote.js` (Démonstration d'une mission : pilote automatique, plans par mission dans DEMO_PLANS), `src/explore.js` (vue 3D des pièces),
  `src/forklift.js`, `src/world.js`, `src/rules.js` (règles notées), `src/vr.js` (WebXR), `src/audio.js`,
  `src/narrator.js`, `src/voice-text.js` (`clean`, `forVoice`, `voiceKey`).
- `src/cadrage.js` : cadrage commun des vues 3D (pièces, accueil), copié tel quel dans les autres formations ;
  vue de chaque pièce dans `SHOW` (`src/explore.js`). Test : `npm run test:cadrage`.
- Caméras de conduite (`src/camera.js`, touche C) :
  - **Vue extérieure** (par défaut) : suit le chariot, plan large en roulant, se rapproche au pas près d'une palette ou d'un palettier ; bras à ressort (ne traverse ni mur, ni palettier, ni remorque) ; décor entre la caméra et le chariot percé en trame (shader `FADE`, aucun lancer de rayon).
  - **Vue cabine** : yeux du cariste, tête bornée au poste de conduite (`cabClamp`) ; au pas, s'avance et se décale près d'une palette au sol, se penche sous la traverse avant quand les fourches sont au-dessus des yeux (`cabPosture`) ; Z/X, V inchangés.
  - **Vue fourches** : gros plan de côté, suit la hauteur des fourches avec lissage, cadre la palette et la lisse (jusqu'au 3e niveau).
- Thème par défaut : classe `theme-cahier` sur `body` (surcharge beaucoup de styles).
- Identité **SAE** (Service aux entreprises Kamouraska–Rivière-du-Loup, qui offre la formation) : marine `#1E516D`
  (encre, boutons, menu actif), bleu SAE `#2B7399`, bleu moyen `#4590B7`, bleu clair `#78B9D9` (ancien jaune
  d'accent), rouge `#C4313A` (numéros, repères), gris `#BABBBD` ; variables `--sae-*` en fin de `app/style.css`.
  Logos : Pavillon de l'Avenir et SAE (`assets/logo-sae.png`). Le jaune reste pour le chariot 3D et pour les
  niveaux de risque (jauges, légendes). Le pont roulant, le chargeur sur roues et le camion-grue copient ce style.
- Classes d'état sur `body` : `mobile` (navigateur de téléphone détecté), `touch`, `demo`, `in-play`,
  `with-nav`, `nav-open`, `compact`.

## Après chaque modification

1. `npm run build` (sinon le site garde l'ancien JavaScript).
2. Vérifier visuellement avec Playwright (Chromium préinstallé) ce qui a changé.
3. Lancer seulement le test lié à la page touchée, en parallèle : `node tools/tests-paralleles.mjs <nom>`
   (interface, mobile, debordements, orientation, narration, cadrage ; tableau dans `/publier`).
   La batterie complète (`npm test`, en parallèle) tourne sur GitHub à chaque pull request : la fusion attend
   son résultat. Ne pas la relancer ici à chaque publication. Après un changement de mise en page, regarder
   les captures de `tests/captures/` (portrait **et** paysage).
4. Regrouper les demandes du propriétaire dans une même publication quand c'est possible.

## Publier (le propriétaire veut toujours que ce soit publié)

Utiliser la commande `/publier` (`.claude/skills/publier/SKILL.md`) : version, tests, commit, push,
pull request vers `main`, **fusion**, puis vérification du déploiement GitHub Pages. Ne pas oublier la
fusion : c'est elle qui met le site à jour. Toujours monter la version (`npm run version:bump`) : le
numéro sert aussi à forcer les navigateurs à recharger le CSS et le JavaScript.

## Narration

- Enregistrements MP3 dans `assets/voix/`, générés par l'action `narration.yml` après chaque fusion dans
  `main` (commit « Narration : enregistrements mis à jour »). Clé = empreinte de `forVoice(clean(texte))` :
  changer un texte crée un nouvel enregistrement automatiquement.
- `forVoice` : ne lit pas les articles de loi entre parenthèses (RSST, CSA…), retire les `**`, corrige la
  prononciation (« plus » comparatif → « plu »). Ajouter là toute nouvelle correction de prononciation.
- iPhone et iPad : la voix passe par un élément audio simple, jamais par Web Audio (`createMediaElementSource`),
  sinon elle est muette en mode silencieux (guide maison, T9).

## Apparences : Classique (par défaut) et Claire

- **Classique** reste l'apparence par défaut : les personnes qui révisent le contenu ne doivent pas voir
  l'apparence changer sans prévenir. **Claire** se choisit dans les réglages (⚙, « Apparence »), mémorisée sur le poste.
- Claire = `app/theme-clair.css` (chargé après `app/style.css`, actif seulement avec `body.theme-clair`) :
  texte plus gros et aéré, couleurs SAE, cartes blanches à filet fin, coins presque carrés, barres de défilement
  fines ; les pages défilent au lieu de rapetisser (`fitSlideText`, `fitHome`, `fitInsp` sortent tôt).
- Toute modification de style se vérifie dans les deux apparences.

## Taille du texte (A− / A+) : le menu ne grossit pas avec le contenu (consigne du propriétaire)

Les boutons A− / A+ agrandissent le **contenu** des pages, pas le menu de gauche.

- **Menu de gauche, deux paliers seulement** : taille normale (100 %) jusqu'au palier suivant inclus (115 %) ;
  plus petit seulement si l'écran l'exige (taille automatique sous 100 %). À 130 % et à 150 %, le menu a
  **une seule et même taille**, un peu plus grande (115 %). Il ne suit jamais le pourcentage au-delà.
- **Le contenu grossit à chaque palier** (titres, paragraphes, fiches, cartes, images).
- **Le texte du contenu n'est jamais plus petit que celui du menu.** Une page qui se réduit pour tenir dans
  l'écran (accueil, fiches) s'arrête à la taille du menu ; s'il manque de place, la page défile.
- Vérifier à 100 % et à 150 %, sur un grand écran (1920 × 1080) et un petit portable (1366 × 768) :
  mesurer la taille réelle du texte (taille de police × zoom) du menu et des pages.
- Style du menu : simple, carré, clair, sans effet à la mode (l'instructeur le veut ainsi).
- Ici : `applyLook()` (`src/main.js`) fixe `--ui-scale` (contenu) et `--nav-scale` (menu, `NAV_BIG` = 1,15) ;
  `#side-nav` prend `--ui-scale: var(--nav-scale)` ; `navTextPx()` donne le plancher de `fitHome()` et `fitSlideText()`.

## Textes, images et ton

Règles complètes : `docs/guide-maison.md` (sections 1 à 3 : charte pédagogique, charte de rédaction, images d'abord)
et `/ste100-writer` (`.claude/skills/ste100-writer/references/francais-quebec.md`). Rappels techniques :

- Les textes sont dans `src/` (data.js, demos.js, parts.js, course.js, tour.js, rules.js, pilote.js, exercises.js) et `index.html`.
  `npm run textes` régénère `docs/textes-formation.md` (tous les textes en un document, pour relecture).
- Vocabulaire officiel : **Vue extérieure**, **Vue cabine**, **Vue fourches** ; « Bonne pratique » ; stationnement,
  fourches au sol « à plat ou légèrement inclinées vers l'avant ». On dit « formateur » et « participant ».
- **Loi 101** : noms de touches et de commandes en français (Maj, Échap, Entrée, tabulation ; manche,
  pavé directionnel, gâchette, bouton Affichage ⧉ / Menu ☰, bouton supérieur gauche / droit). Le marquage
  imprimé sur la manette (LB, RB, L1…) seulement entre parenthèses, après le nom français. Aucune touche à mnémonique anglais.
- Images d'abord : une image qui démontre remplace le texte partout où c'est possible ; à l'écran, seulement l'essentiel.
- Règles générales de création (projets futurs) : `/formation-ecran` (`.claude/skills/formation-ecran/SKILL.md`).

## Interface

- Téléphone (≤ 800 px ou `body.mobile`) : menu déroulant des sections (bouton jaune), pas de plein écran,
  zone sûre iPhone (`env(safe-area-inset-bottom)`), conduite seulement à l'horizontale.
- Après un changement de mise en page, vérifier portrait **et** paysage (`npm run test:mobile`).
- Commandes hydrauliques : levier rouge = levée (R/F), bleu = inclinaison (T/G), vert = positionneur de
  fourches (Y/U, pavé directionnel ← élargir / → rapprocher). Toute nouvelle commande : clavier, manette, pupitre, souris en
  cabine, tactile, RV (`src/vr.js`), aide-mémoire (`renderControls`), Outils et README.
- **Conduite sur ordinateur : trois zones fixes** (`layoutDesk()`, `src/main.js`), jamais l'une sur l'autre :
  haut gauche = consigne « À faire maintenant » (`#hud-steps` ; objectif et historique dans le volet `#comm-more`,
  fermé au départ), l'aide aux commandes dessous (`#ctrl-card`, seulement les commandes de l'exercice : `exUses()`) ;
  bas centre = tableau de bord (`#hud-dash` : boutons Ceinture, Moteur, Frein P, Klaxon, Retenue et Niveleur au quai ;
  vitesse, inverseur AV / N / AR, fourches, inclinaison ; deux lignes si l'écran est étroit) ;
  bas droite = Stabilité (`#hud-bl`, toujours visible, triangle coloré et un mot : Stable, Limite proche, Risque de basculement, seule plaque de capacité). Haut droite :
  évaluation sur une ligne (`#hud-tr`, sans chronomètre), puis le plan (`#map-panel`, réduit ou retiré s'il manque de place).
- Démos : pas fixe 1/120 s (`demoStep`), le ralenti s'applique aussi à la physique des charges.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Le vérificateur de sécurité bloque parfois des heredocs contenant `.remove(` ou `$$` : écrire le script
  d'édition dans un fichier (outil Write) puis l'exécuter.
