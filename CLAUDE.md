# Simulateur de chariot élévateur — consignes pour les agents

Formation interactive (Pavillon de l'Avenir) : théorie de sécurité, vue 3D du chariot, démonstrations
filmées, quiz, conduite au simulateur, procédures guidées. Site statique publié par GitHub Pages depuis `main`.
Le propriétaire dicte souvent ses retours à la voix (fautes de transcription possibles) : interpréter le sens.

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
- **Personnages** (demande 214) : `src/personnage.js`, source unique du personnage commun (piéton, cariste, travailleurs : corps articulé, visage, veste haute visibilité, casque CSA Z94.1 avec visière, bandeau et serre-nuque). Copié tel quel dans les trois autres formations et dans `partage/` (`npm run build`) ; galerie et mode d'emploi : `partage/galerie.html`, `partage/README.md`. Ne jamais créer un autre bonhomme : réutiliser ce module.
  vue de chaque pièce dans `SHOW` (`src/explore.js`). Test : `npm run test:cadrage`.
- Caméras de conduite (`src/camera.js`, touche C) :
  - Ordre du bouton Vue (C) : Poursuite → Cabine → Fourches → Cinéma (`CAMS`, `src/main.js` ; choix mémorisé sous `camera4`).
  - **Vue poursuite** (par défaut, `pursuit()`) : derrière le chariot (4,8 m) et en hauteur (2,9 m), décalée de 1 m à gauche (épaule du cariste) pour voir à côté du mât ; suit le cap avec un lissage doux, aucun plan automatique. **Plan « Objectif »** (demande 277, remplace la rotation de la 273) : une seule fois, au départ du défi (ou au retour de la visite guidée), à l'arrêt, un plan d'environ 4 s cadre le chariot, la charge et la destination dans la zone libre (`objZone()`, rectangles réels des éléments affichés), puis la caméra revient derrière le chariot ; toute commande l'interrompt ; jamais de rotation automatique pendant la conduite. **Nouvelle destination** (demande 281, les quatre formations) : la caméra ne bouge pas ; `cueDest()` (`src/main.js`) affiche un message court avec le pictogramme de la cible (`toast(texte, 'info', undefined, 'target')`, « Prochaine destination : … »), fait pulser la cible du plan plus fort pendant 3 s (`destCue`, `drawMinimap()`) et allume une fois la consigne en cours (`.comm-now.dest-new`, `.dest-still` sans mouvement si les animations sont réduites ou figées : `motionStill()`). Flèche 3D et chevrons au sol inchangés.
  - **Vue cabine** : yeux du cariste, tête bornée au poste de conduite (`cabClamp`) ; au pas, s'avance et se décale près d'une palette au sol, se penche sous la traverse avant quand les fourches sont au-dessus des yeux (`cabPosture`) ; Z/X, V inchangés.
  - **Vue fourches** (`forkView()`) : de côté, presque de profil, caméra à la hauteur du dessous des fourches (ou de la palette portée), regard à l'horizontale : l'horizon = hauteur des fourches (ligne rouge « Hauteur des fourches ») ; fourches au sol : caméra à 22 cm. Cadre fixe du talon des fourches à la cible ; côté choisi à l'entrée. Pas de place sur le côté (remorque) : passe devant la charge, de trois quarts.
  - **Vue cinéma** (`operator()`, l'ancienne vue extérieure) : plans qui bougent autour du chariot, se rapproche au pas près d'une palette ou d'un palettier. Réglages qui ne dépendent jamais de la place obtenue (sinon : oscillation, demande 83).
- Plein écran et application web (demande 284, les quatre) : `app/plein-ecran.js` = **module commun**, copie exacte dans les
  quatre (le modifier dans une formation, puis le recopier dans les quatre ; il ne lit que le document : titre, icône, variables des thèmes).
  Ordinateur, Android, iPad : API plein écran ; iPhone : le bouton plein écran (`.fs-btn`) ouvre l'aide en images « Sur l'écran
  d'accueil » (téléphone : aussi la ligne « Plein écran » de la feuille Options, `.pe-row`, ajoutée par le module) ; lancée depuis l'icône (`app.webmanifest`, `display: fullscreen`), le bouton est caché. Icônes `assets/app/`
  (`npm run icones`, `tools/icones-app.js`, rendu de l'accueil 3D). Test : `npm run test:plein-ecran` (`tests/plein-ecran.js`).
- Thème par défaut : classe `theme-cahier` sur `body` (surcharge beaucoup de styles).
- Identité **SAE** (Service aux entreprises du Centre de services scolaire de Kamouraska–Rivière-du-Loup, qui offre la formation
  et détient les droits ; jamais « CSS KamLoup » ni « scolaires » au pluriel) : marine `#1E516D`
  (encre, boutons, menu actif), bleu SAE `#2B7399`, bleu moyen `#4590B7`, bleu clair `#78B9D9` (ancien jaune
  d'accent), rouge `#DA3A42` (numéros, repères), gris `#BABBBD` ; variables `--sae-*` en fin de `app/style.css`.
  Logos : Pavillon de l'Avenir et SAE (`assets/logo-sae.png`). Le jaune reste pour le chariot 3D et pour les
  niveaux de risque (jauges, légendes). Le pont roulant, le chargeur sur roues et le camion-grue copient ce style.
- Classes d'état sur `body` : `mobile` (navigateur de téléphone détecté), `touch`, `demo`, `in-play`,
  `with-nav`, `nav-open`, `compact`.

## Après chaque modification

1. `npm run build` (sinon le site garde l'ancien JavaScript).
2. Vérifier visuellement avec Playwright (Chromium préinstallé) ce qui a changé.
3. Lancer seulement le test lié à la page touchée, en parallèle : `node tools/tests-paralleles.mjs <nom>`
   (interface, mobile, debordements, orientation, narration, cadrage, demo ; tableau dans `/publier`).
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
  prononciation (« plus » comparatif → « plu »). Ajouter là toute nouvelle correction de prononciation. **CNESST** se dit lettre par lettre avec un E muet : « cé-ène-euh-esse-esse-té », jamais « é » (demande 235, les quatre formations).

- **La narration se termine toujours** (demande 282, les quatre formations) : aucune étape automatique, fin de démonstration,
  bilan ni nouvelle phrase ne coupe une phrase en cours ; la suite attend la fin de la voix (garde-fou en temps si l'audio
  bloque). Seule une action du participant (Continuer, Arrêter, Terminer, changement de page) coupe la voix. Démonstration
  d'une mission : `autoEndCheck()`. La phrase dite s'écrit dans « À faire maintenant » (`#hud-steps.auto-say`, `autoCaption()`
  et `autoPanel()`), partout (téléphone, tablette, ordinateur), comme au pont roulant et au camion-grue : le panneau prend le titre
  « Démonstration », la phrase remplace la consigne, petits boutons Continuer (pendant une phrase) et Arrêter (pictogramme,
  infobulle) ; aucune carte sur la scène ; commandes tactiles effacées. Test : `node tools/tests-paralleles.mjs demo`
  (`tests/demo-narration.js`, voix lente simulée ; captures `tests/captures/demo-voix/`).

## Apparences : Nuit (par défaut), Classique et Claire

- **Nuit** est l'apparence par défaut (décision du propriétaire, demande 90). **Classique** et **Claire** se choisissent
  dans les réglages (⚙, « Apparence »), mémorisées sur le poste. Un choix fait dans les réglages est gardé
  (`settings.lookChosen`) ; un ancien « classique » enregistré sans choix (ancienne valeur par défaut) passe à Nuit.
- Claire = `app/theme-clair.css` (chargé après `app/style.css`, actif seulement avec `body.theme-clair`) :
  texte plus gros et aéré, couleurs SAE, cartes blanches à filet fin, coins presque carrés, barres de défilement
  fines ; les pages défilent au lieu de rapetisser (`fitSlideText`, `fitHome`, `fitInsp` sortent tôt).
- Nuit = `app/theme-nuit.css` (chargé après `theme-clair.css`, actif seulement avec `body.theme-nuit`) : fond foncé
  (#12161c), cartes #1d242e, texte #e3e8ee, accents bleu clair SAE, mêmes tailles que Classique. Première partie
  **générée** par `node tools/theme-nuit.js` à partir de `app/style.css` (relancer après un changement de couleurs) ;
  retouches à la main en fin de fichier. Illustrations : fond papier adouci (`brightness`). La conduite (HUD) ne change pas.
- Toute modification de style se vérifie dans les trois apparences.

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
- **Menu escamotable** (demande 91, bureau, iPad, téléviseur ; pas le téléphone) : le bouton du coin haut gauche
  (`#nav-fold`, « Rentrer le menu » / « Ouvrir le menu », `aria-expanded`) le rentre en **rail étroit** (`body.nav-rail`,
  `--nav-w` = 64 px × `--nav-scale`) : dessins des sections, section active marquée, infobulle = nom ; outils en colonne
  (narration, plein écran, A+, A−, réglages) ; la narration va au coin supérieur droit (`#narr-dock`). Choix mémorisé
  (`navRail`), `setNavRail()` (`src/main.js`). Aucun raccourci clavier. La conduite cache le menu comme avant.
- Ici : `applyLook()` (`src/main.js`) fixe `--ui-scale` (contenu) et `--nav-scale` (menu, `NAV_BIG` = 1,15) ;
  `#side-nav` prend `--ui-scale: var(--nav-scale)` ; `navTextPx()` donne le plancher de `fitHome()` et `fitSlideText()`.

## Écriture des textes (consigne du propriétaire)

Réunit les consignes du propriétaire et les deux relectures (Gemini, Perplexity), sans contradiction.

- **Priorité : la qualité des textes, égale dans les quatre formations** (demande 200). Le propriétaire est satisfait du ton actuel : on le garde, sans changer le vocabulaire pour rien. Le but : un texte facile à comprendre, qui a du sens, cohérent avec les images et la narration, et branché sur le marché du travail. L'**intention** est bienveillante, pas le ton : les consignes restent directes. La conversation « Qualité rédactionnelle » veille à cette qualité dans les quatre formations. On ne passe plus par Copilot ni par les fichiers Excel de textes.
- **Mandat** : l'utilisation sécuritaire, pas l'apprentissage de la conduite. Trois choses : comment la machine fonctionne, ses limites, les conditions qui rendent son usage risqué et le geste qui l'évite.
- **Public** : des travailleurs adultes, souvent expérimentés, dont certains lisent difficilement. Le texte est une voix qui accompagne des images : chaque phrase se comprend à la première écoute.
- **Registre** : langage clair, comme une publication gouvernementale de qualité ; vouvoiement ; français du Québec. On dit « formateur » et « participant » (pas « enseignant », « élève »).
- **Respectueux** : des professionnels d'expérience, pas des enfants. Pas de morale, pas d'explication de l'évident.
- **Ton de la CNESST, adressé au participant** (demande 157) : le ton des guides de la CNESST (`docs/sources/`), neutre, factuel,
  précis, mais avec « vous » et l'impératif (« Vérifiez l'angle… »), jamais l'infinitif. **Chaque consigne est suivie de sa raison
  technique** : « Gardez l'élingue loin des coins vifs. Un coin vif coupe les fibres. » Le risque se nomme avec le mot exact
  (renversement, coincement, rupture, chute de la charge, électrisation), comme un fait, sans dramatiser ; pas de « mort », « décès »,
  « accident mortel », ni de récit à sensation.
- **Formulation positive d'abord** (demandes 96, 157) : dire quoi faire. « Ne… jamais » est permis pour une **interdiction
  absolue** (« Ne passez jamais sous une charge suspendue. »), comme dans les guides de la CNESST ; pas de double négation.
  Une phrase peut réunir la cause et l'effet (jusqu'à 20 mots pour une consigne, 25 pour une description).
- **Aucun ton de reproche** : pas de petits mots qui jugent la personne (« quand même », « encore », « pourtant »). On décrit ce qui se passe : « La ceinture n'est pas attachée », pas « Le cariste conduit sans ceinture ».
- **Pas de nominalisation** : un verbe plutôt qu'un nom abstrait (« La plaque n'est pas consultée », pas « Le non-respect de la plaque »).
- **Titres = le bon geste** : le titre d'une situation, d'une fiche ou d'une règle nomme ce qu'il faut faire (« Charge basse, freinage en douceur ») ; le risque passe en sous-titre (« Risque : chute de la charge »). Jamais un titre qui nomme l'accident ou la faute (« Surcharge », « Marche arrière sans regarder »).
- **Structure geste – risque – geste** : ouvrir sur le bon geste, montrer le risque (la scène peut aller jusqu'à l'incident, sans s'y attarder), conclure sur le geste à l'impératif.
- **Écrire directement en français du Québec**, jamais en traduisant de l'anglais : la traduction laisse des calques (« faire du sens », « être en charge de », « opérer un chariot »).
- **Une idée par phrase, et une phrase complète** (demande 152) : sujet, verbe conjugué, complément ; 9 à 14 mots en moyenne,
  20 au plus pour une consigne. Pas de phrase sans verbe hors titres, libellés et étiquettes : un texte haché n'est pas un manuel.
  Les phrases se lient quand le lien est réel (puis, donc, sinon, alors). Grille, gabarits et processus : `docs/qualite/`.
- **Le sujet est l'objet visible**, pas le concept : « la roue arrière décolle », pas « la marge de stabilité diminue ».
- **Le visible avant le mécanisme**, et le mécanisme seulement s'il aide le geste.
- **Le geste à la fin, à l'impératif, en une phrase** : « Ralentissez avant le virage. »
- **Chaque fait vient d'une source consultée** (demande 187, les quatre formations) : une exigence, une valeur, une fréquence ou un article
  se vérifie dans `docs/sources/` (titre et page) ou dans le texte officiel. Sans source, on ne l'écrit pas comme une exigence : on dit qui
  décide (l'employeur, le fabricant) ou on le retire. Les textes suivent aussi les consignes du formateur, transmises par le propriétaire. **La réglementation en vigueur l'emporte sur les documents de formation** (décision du propriétaire, 12 déc.) : ces documents peuvent suivre une ancienne réglementation ; on écrit l'information la plus à jour, et ce que le règlement permet sous conditions se dit comme permis, avec ses conditions.
- **Le chiffre reste attaché à la grandeur qu'il mesure** : à vitesse double, la poussée vers l'extérieur est 4 fois plus forte (jamais « le chariot penche 4 fois plus »). Les valeurs et les références légales ne changent pas sans vérification.
- **Pas d'abréviation ni de symbole dans une phrase dite** (« Accélérateur », « Avant », « flèche haut »). À l'écran, les unités restent abrégées (kg, m, km/h) et « art. » pour les articles de loi.
- **Le vocabulaire du métier reste** : mât, tablier, dosseret, contrepoids, vérin, niveleur, retenue. Simplifier ne veut pas dire appauvrir.
- **À l'écran, seulement l'essentiel** : les images démontrent, le texte reste court. La question à se poser : qu'est-ce que la personne voit, et que doit-elle faire ?

Les textes sont dans `src/` (data.js, demos.js, parts.js, course.js, tour.js, rules.js, pilote.js) et `index.html`.
`npm run textes` régénère `docs/textes-formation.md` (tous les textes en un document, avec ces règles en tête, pour relecture).
Relancer après tout changement de texte.

## Licence et crédits (demandes 141, 162 et 241, les quatre formations)

- Le propriétaire, **Mathieu Ouellet**, est **conseiller pédagogique du numérique** (pas « formateur »). Il a conçu la formation ; les **droits
  appartiennent au Service aux entreprises du Centre de services scolaire de Kamouraska–Rivière-du-Loup**.
- Mention à afficher dans chaque formation (Réglages et README ; plus au bas de l'accueil depuis la demande 233 : l'accueil garde seulement le lien « Sources et licence »), pour ceux qui veulent la réutiliser :
  « Conçu par Mathieu Ouellet, conseiller pédagogique du numérique, en collaboration avec Gilbert Michaud, formateur. © Service aux entreprises du Centre de services scolaire de
  Kamouraska–Rivière-du-Loup. Licence CC BY-NC-SA 4.0 : réutilisation gratuite, en nommant l'auteur et l'établissement,
  sans usage commercial, sous la même licence. » Lien vers la licence.

## Pas d'éditeur de textes en ligne (demande 111)

La page d'édition des textes (demande 97) a été retirée à la demande du propriétaire : aucune page publiée ne doit
permettre de modifier le contenu. Les corrections de textes passent par la conversation avec Claude.

**Éditeur du formateur (demande 128)** : page privée sur claude.ai, jamais sur le site : artéfact « Corrections des textes »
`2ab6a4a5-c409-4e2a-8183-d616d9d1fd2e` (https://claude.ai/artifact/6GvDKW5sPqgsNT5mHHtLj7). Le propriétaire la partage avec
le formateur (droit de contribuer). Source : `tools/editeur-formateur/page.html.txt` (extension .txt : GitHub Pages ne la sert pas
comme page). Textes : `npm run textes:formateur -- <dossier hors du dépôt>` écrit `textes.json` (section → carte → paragraphe),
à republier avec la page (publish_files) après un changement de textes. Corrections : collection `corrections` de la base
(db_list) ; chaque document donne `id` (chemin dans les données, ex. `THEORY.1.p.0`), `original`, `texte`. Pour les intégrer :
remplacer le texte dans `src/`, puis mettre `etat: 'intégrée'` sur le document (db_write).

## Images d'abord (consigne du propriétaire, prioritaire)

Une image claire vaut mille mots, et c'est un langage universel. Les participants ne lisent pas tous bien
le français ; certains ont des difficultés en lecture. La formation est utilisée dans une école : elle
enseigne (enseignement explicite), ce n'est pas un simple mode d'emploi.

- **L'image remplace le texte** partout où elle peut le faire : interface, fiches, consignes, commandes,
  bilans. Le texte reste pour ce qui ne se dessine pas (articles de loi, normes, définitions).
- **Une image qui démontre** quelque chose : la situation, le geste, la pièce, le bon et le mauvais
  exemple. Jamais un logo générique ni une icône décorative.
- **Commandes** : montrer le dessin de la commande (manette, clavier, pupitre) avec la fonction dessinée
  sur chaque bouton. Au clavier, la voix nomme aussi la touche (« Le moteur, touche M. ») : un repère
  pour la mémoriser (décision du propriétaire, demande 70).
- **À l'écran, seulement l'essentiel** : pas de remplissage, pas de mots superflus (« Aide du
  simulateur », « Voici… »), pas de notes de programmeur ni de reprise des consignes du propriétaire.
  Le titre d'une fiche = le titre de ce qu'elle montre.
- Avant de publier, relire chaque texte affiché : peut-il devenir une image ? peut-il perdre la moitié
  de ses mots ?

## Compétences communes aux quatre formations (compte claude.ai)

Les règles d'écriture et de création communes au chariot élévateur, au pont roulant, au chargeur sur roues
et au camion-grue sont dans un seul module, `redaction-formation-fr`, enregistré dans les compétences du
compte claude.ai (une seule source, mise à jour une fois pour les quatre dépôts) :
- **`/redaction-formation-fr`** : à appeler pour tout texte de formation (fiche, narration, quiz, bilan,
  consigne, légende, accueil), qu'on le crée ou qu'on le révise ;
- **`/formation-ecran`** (du même module) : pour concevoir ou mettre en page une section, une démonstration,
  un modèle 3D ou une nouvelle formation.

Ce dépôt garde seulement ce qui lui est propre : la terminologie de la machine (`/ste100-writer`,
`references/francais-quebec.md`), `/publier`, `docs/qualite/suivi.md` et `tools/qualite/extraire.mjs`.
En cas de différence, ce CLAUDE.md l'emporte.

## Ton et rédaction (français du Québec)

Pour tout texte destiné au participant, appliquer la commande `/ste100-writer` (`.claude/skills/ste100-writer/`,
ASD-STE100 transposé au français : `references/francais-quebec.md`).


- Professionnel, bref, objectif ; s'adresse directement au participant (« Inclinez le mât… », « vous »).
- Expliquer le **pourquoi** puis l'**action**. Mettre en gras (`**…**`) les mots clés des fiches.
- Pas de ton publicitaire, pas de « étape par étape ». La formation prépare à la conduite d'un vrai chariot.
- Les légendes d'images expliquent ce que l'image montre.
- **Loi 101** : noms de touches et de commandes en français (Maj, Échap, Entrée, tabulation ; manche,
  pavé directionnel, gâchette, bouton Affichage ⧉ / Menu ☰, bouton supérieur gauche / droit). Le marquage
  imprimé sur la manette (LB, RB, L1…) seulement entre parenthèses, après le nom français.

## Interface

- Téléphone (≤ 800 px ou `body.mobile`) : menu déroulant des sections (bouton jaune), pas de plein écran,
  zone sûre iPhone (`env(safe-area-inset-bottom)`), conduite seulement à l'horizontale.
- Après un changement de mise en page, vérifier portrait **et** paysage (`npm run test:mobile`).
- Commandes hydrauliques : levier rouge = levée (R/F), bleu = inclinaison (T/G), vert = positionneur de
  fourches (Y/U, pavé directionnel ← élargir / → rapprocher). Toute nouvelle commande : clavier, manette, pupitre, souris en
  cabine, tactile, RV (`src/vr.js`), aide-mémoire (`renderControls`), Outils et README.
- **Conduite sur ordinateur : deux colonnes de même largeur et le tableau de bord** (`layoutDesk()`, `src/main.js`),
  jamais l'un sur l'autre (demande 82). Largeur : 342 px au plus, 27 % de l'écran (`COL_MAX`, `COL_PCT`, demande 121) ;
  canevas de la Stabilité plus étroits sur ordinateur (`stabCanvases`) : le dessin rétrécit, jamais le texte. Gauche : « À faire maintenant » en haut (`#hud-steps`, hauteur fixe : une liste qui
  défile à la molette, barre fine aux couleurs SAE ; l'objectif en première ligne, puis les actions faites et les messages
  passés, du plus ancien au plus récent ; en bas, en évidence, l'action en cours ; pas de bouton Historique), les Commandes
  juste dessous (`#ctrl-card`, seulement les commandes de l'exercice : `exUses()`), la Stabilité ancrée en bas (`#hud-bl`,
  toujours visible : triangle coloré **sans mot d'état**, vue de côté du mât, seule plaque de capacité). S'il manque de
  place (911 × 512 = portable 1366 × 768 à 150 %) : la liste rapetisse, puis la liste des Commandes défile (texte jamais
  réduit), puis les vues de la Stabilité se réduisent, puis les Commandes se replient d'elles-mêmes (`auto-fold`, bouton +) ; en dernier
  recours la Stabilité se replie. Le panneau que la personne déplie reste ouvert, l'autre se replie (`deskPref`,
  `deskFocus()`). Droite : barre Vue et son en haut (`#hud-tr`, sans chronomètre ni score : demande 271, aucun point affiché nulle part, évaluation formative, demande 275 : le bilan n'a pas de verdict, il donne la liste « À améliorer » ; étoiles et notes seulement en mode Individuel, demande 276 ; bouton Vue = vue suivante à chaque clic, il
  montre la vue active), le plan dessous (`#map-panel`, il garde sa taille), l'aide à l'approche ancrée en bas (`#approach`,
  près d'une palette ; sinon la place reste vide ; s'il manque de place, son image se réduit puis le plan se retire le temps
  de l'aide). Bas centre : tableau de bord (`#hud-dash` : Ceinture, Moteur, Gyrophare, Frein P, Klaxon, Retenue et Niveleur
  au quai ; vitesse, inverseur AV / N / AR ; deux lignes si l'écran est étroit).
- **Visite guidée** (`src/tour.js`, demande 81) : six étapes au plus, dans l'ordre de l'écran (À faire maintenant,
  Commandes, Stabilité, tableau de bord et démarrage, plan et vue, aide à l'approche montrée avec un exemple :
  `approachDemo()`). Carte : titre + image ou une ligne ; la voix porte le reste, une phrase courte par élément.
- **Son** : un seul bouton de son par écran. Formation et Prévention : la narration (porte-voix du menu, `#voice-btn`,
  ou `.ab-voice` sur téléphone). Conduite : le bouton Son (`#mute-btn`, touche J ; le même sur la carte de la visite)
  coupe les bruits et la voix. La voix de la conduite (visite, démonstration d'une mission) parle toujours, même si
  la narration des pages est coupée (`setSound`, `src/main.js`). Le klaxon a son dessin (un cornet), jamais un haut-parleur.
- Démos : pas fixe 1/120 s (`demoStep`), le ralenti s'applique aussi à la physique des charges.
- **Gros plans des films de Prévention** (demande 283, les quatre formations) : chaque élément nommé a son plan. `stop.shot`
  (pendant l'arrêt sur image : l'élément manqué) et `segment.shot` (bonne version : chaque bon geste ; fenêtre `de` / `a`) ;
  plan = `{ pos, look, fov }` (tableaux ou fonctions du contexte : `PLAN`, `SIDE`, `MAST` dans `src/demos.js`), `'large'` = le plan
  large suffit, `cab: true` = vue des yeux du cariste. Fondu de 0,9 s (`applyDemoShot`, `src/main.js`), centre optique dans la zone
  libre du film. Gestes visibles : main qui boucle la ceinture (`fl.beltReach`), main sur le klaxon, tête tournée (`driverLook`,
  `headYaw`). Piétons : un trajet de travail crédible. Reprise ≤ 5 s, arrêt ≤ 1 s après la phrase. Test : `tests/demo-narration.js` (f).

## Messagerie et registre des demandes (dossier `messagerie/`)

Le propriétaire préfère écouter que lire. Réponses de chat très courtes ; une seule question à la fois.

**Liste « Vos questions » (demande 248)** : en haut de la Messagerie, liste fixe et numérotée de toutes les questions d'une série (`<script type="application/json" id="questions">` : n, t, etat `ok` / `now` / vide, r = réponse en une ligne). On ne la vide jamais pendant la série : on coche (`etat: 'ok'`) et on note la réponse ; la question en cours a `etat: 'now'`. Le propriétaire s'y retrouve même quand les messages changent.
**Questions au propriétaire (demande 167, règle permanente)** : toute question passe par la Messagerie. Elle y reste tant
qu'il n'a pas répondu, et la réponse de chat la rappelle. Dès qu'il répond (dans n'importe quelle conversation), la retirer et
republier. Mettre la Messagerie à jour à chaque échange qui change une question ou l'état d'une demande.
**Heure d'un message** : toujours lue avec `TZ=America/Toronto date '+%Y-%m-%dT%H:%M'` (heure du Québec), jamais devinée.

- **Travail en cours** (demande 207) : panneau en haut de la Messagerie, lu en direct dans la base de l'artéfact (collection `travaux`,
  db_write sur `d10c4b3b-…`). Chaque conversation y écrit son travail au début (`etat: 'cours'`), à chaque étape et à la fin (`etat: 'fini'`) :
  un document par travail, champs `quoi`, `etape`, `formation`, `qui` (nom de la conversation), `etat` (cours, attente, fini),
  `maj` (heure du Québec, « 18 h 30 ») et `majMs` (Date.now()). Aucune republication nécessaire.
- **Grille de parité** (demande 206) : `node tools/parite/parite.mjs /home/user docs/qualite/parite.html` (les quatre dépôts à jour sur origin/main) ;
  republier la page privée `4110e80b-1795-46da-b96a-0361fb9c40de` après chaque série. Toute décision « les quatre » y devient un critère.
- **Registre** : `messagerie/demandes.md`. Chaque demande du propriétaire y est notée **dès réception** (une ligne : état, version).
  Une demande n'est jamais retirée : on change son état.
- **Passation** entre conversations : `messagerie/passation.md` (à lire en entier au début d'une nouvelle conversation).
  **Nouvelle conversation** (demande 208) : après un résumé automatique du contexte, ou à un changement de grand sujet, mettre la passation
  à jour puis suggérer au propriétaire (Messagerie) d'ouvrir une nouvelle conversation.
- **Messagerie** : `messagerie/index.html`, republiée sur l'artéfact `d10c4b3b-7e7f-4930-a836-c909f2764a56`
  (https://claude.ai/artifact/SpDmhSD4DC6nD2GuDGex4u). Modèle de la Visite 360 (demande 140) : les messages sont une liste
  JSON (`<script type="application/json" id="msgs">`, du plus ancien au plus récent), chacun avec sa date et son heure du
  Québec (`t`), un titre (`h`), des paragraphes courts (`p`) ; `q: 1` = question en attente ; une question **répondue est retirée** (avec son enregistrement), jamais gardée (demande 166). **Ordre de lecture (demande 205)** : du plus ancien au plus
  récent, le nouveau arrive **en bas** (il attend la fin de l'écoute en cours), les questions ouvertes à la fin ; si la page se
  recharge, la lecture reprend au message interrompu (position mémorisée) ; après chaque question, la lecture s'arrête (« Continuer »).
  Plusieurs questions peuvent attendre : le propriétaire répond quand il veut, puis on lui redonne la liste de celles qui restent ; « Jouer » lit seulement les messages pas encore écoutés (mémorisés sur l'appareil) ; les écoutés vont dans
  « Messages précédents ». Pour écrire : **ajouter** des messages à la fin (ne pas réécrire les anciens), retirer chaque question
  répondue (vérifier d'abord la version en ligne de l'artéfact : une autre conversation a pu y écrire), finir par UNE question ; dire ce qui est **prêt mais pas en ligne**. Garder une vingtaine de messages au plus.
  **Trois parties** (demande 169) : chaque message porte sa partie, `k: 'fait'` (ce qui est fait), `k: 'reste'` (ce qui reste à faire
  ou ce qui est suggéré) ou `q: 1` (question) ; la page les regroupe dans cet ordre sous un titre, la voix dit « Fait. », « À faire. », « Question. ». **Chaque fois** qu'il y a un résultat ou une question pour le propriétaire (demande 191) : mettre la Messagerie à jour et la republier **avant** de répondre dans le chat, puis lui dire de la faire jouer. La voix annonce « Ceci vient d'être fait. », « Ce qui reste à faire. », « Une question vous attend. » et finit la question par « Avez-vous d'autres demandes, ou d'autres questions? ». Questions à la fin, chacune suivie d'un arrêt ; heure réelle du Québec. Plusieurs conversations écrivent dans la Messagerie : lire la version en ligne avant de publier, garder ses messages et prendre un numéro plus grand que tous ceux en ligne.
  Journal du projet (`#journal`, version + heure + changement) : replié, jamais lu.
- **Voix** : `python3 messagerie/voix.py`, pousser, attendre le flux « Voix de la Messagerie »
  (`.github/workflows/voix-messagerie.yml`, enregistre `messagerie/audio/*.mp3`), `git pull --no-rebase`,
  puis republier en mode replace avec `index.html` et les MP3 référencés.
- `messagerie/export/` est ignoré par git : les exports pour analyse ne vont jamais sur GitHub.
- Avant de demander une publication : un contrôleur indépendant (sonnet) vérifie chaque demande « prête » sur captures
  fraîches (1366×768 à 150 %, 1920×1080, iPhone 13 paysage). Corriger ce qu'il trouve avant de poser la question.
- Le dépôt `agora` est un projet personnel sans rapport : ne jamais l'ajouter à une session.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Le vérificateur de sécurité bloque parfois des heredocs contenant `.remove(` ou `$$` : écrire le script
  d'édition dans un fichier (outil Write) puis l'exécuter.

## Corrections de texte des formateurs (demande 274, les quatre formations)

`app/correcteur.js` : **copie exacte** du module du chariot (le modifier au chariot, puis le recopier dans les quatre). Réglages › Avancé
(camion : Réglages) › « Corriger les textes » : le formateur touche un texte, le corrige, puis exporte un fichier
`corrections-<dépôt>-<version>-<date>.md` (formation, version, endroit, Avant, Après ; mêmes données en JSON à la fin).
Pour appliquer un fichier reçu : chercher chaque texte « Avant » dans `src/` (ou `index.html`) ; s'il a changé depuis la version
indiquée, ajuster la correction au texte actuel (garder l'intention du formateur) ; respecter les règles de rédaction ; puis
`npm run build`, tests, textes et narration, et publier. Signaler au propriétaire toute correction non appliquée et pourquoi.
