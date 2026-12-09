# Guide maison des formations du SAE

Source unique des règles de production des simulateurs du **Service aux entreprises (SAE) Kamouraska–Rivière-du-Loup** :
chariot élévateur (ouvrage pilote), puis camion-grue, chargeur sur roues, pont roulant et un cinquième.
Approuvé par le propriétaire (demande 38). Appliqué d'abord au chariot élévateur.

- **Qui l'applique** : la direction de production (Claude, agent principal) et les agents de `.claude/agents/`.
- **Comment le lire** : chaque règle porte un code (P1, R1, S1, T1, G1, C1). Une règle se vérifie : on peut répondre
  OK ou PROBLÈME en regardant un texte, une capture ou un résultat de test.
- **« (demande n) »** : la règle vient de la demande n du registre (`agora/messages/demandes.md`).
- **Ordre de priorité en cas de conflit** : 1. l'exactitude technique et légale ; 2. ce guide ;
  3. `docs/regles-presentation.md` (R1 à R11) ; 4. les compétences `.claude/skills/` ; 5. les anciens documents
  (`docs/plan-pedagogique.md`, `docs/contenu-formation.md`, qui datent de la version 1.42 : historiques seulement).
- **Grilles de vérification** : `docs/grilles/` (une par rôle). Le contrôleur les passe toutes avant chaque mise en ligne.

---

## 1. Charte pédagogique

- **P1. Mandat.** La formation enseigne l'**utilisation sécuritaire**, pas l'apprentissage de la conduite. Elle couvre trois choses :
  le fonctionnement de la machine, ses limites, les conditions qui rendent son usage risqué et le geste qui l'évite.
- **P2. Public.** Des travailleurs adultes, souvent expérimentés, pas des joueurs. Certains lisent difficilement ou
  maîtrisent moins bien le français. Aucune notion ne suppose l'habitude des jeux vidéo (demande 19).
- **P3. Contexte.** En classe, projetée sur un téléviseur et lue de loin, avec un formateur ; ou seul, à l'ordinateur,
  à la tablette ou au téléphone. Elle complète la pratique supervisée sur une vraie machine, elle ne la remplace pas (RSST, art. 256.3).
- **P4. Objectif observable.** Chaque section commence par son objectif (« nommer », « reconnaître », « appliquer ») et finit
  par une vérification (quiz, bilan, coche).
- **P5. Enseignement explicite.** Modelage (fiche, démonstration), pratique guidée (Découverte, défis), pratique autonome
  (conduite libre). On montre **où regarder** ; on ne fait pas deviner (pas de « Que va-t-il se passer ? »).
- **P6. Progression de la conduite.** D'abord la **Découverte du simulateur**, puis les **défis du plus simple au plus
  complexe**, puis la **conduite libre** (pratique sans objectif précis). La narration et le menu suivent cet ordre (demande 2).
- **P7. Une notion par écran.** Une fiche = un concept, 5 à 7 alinéas au plus ; texte et image côte à côte.
- **P8. Démonstrations tirées d'exemples vécus.** Trois temps : « Mise en situation » (vitesse réelle, sans commentaire),
  « Moments charnières » (arrêts sur image dans l'ordre de la chaîne des causes, repère visuel sur l'élément à regarder),
  « Bonnes pratiques » (la même scène, bien faite). On finit toujours sur le bon geste (« À retenir »). Jamais le mot « ralenti ».
- **P9. Rétroaction.** Quiz court avec explication de la bonne réponse ; bilan de conduite qui renvoie à la fiche liée à la faute.
  Aucune donnée nominative enregistrée.
- **P10. Conception universelle.** Texte + image + narration ; plusieurs moyens d'agir (souris, toucher, clavier, manette, pupitre).
- **P11. Tout ce qui se voit s'explique.** Chaque pièce, commande ou pédale visible dans le modèle 3D est nommée et expliquée
  quelque part dans la formation (demande 30).
- **P12. Une seule version des faits.** Une règle de sécurité a la même formulation partout (fiche, pièce, démonstration,
  quiz, règle d'or, consigne de défi, bilan). Exemple : stationnement, fourches « au sol, à plat ou légèrement inclinées
  vers l'avant », frein de stationnement serré, moteur arrêté, clé retirée (demande 11).
- **P13. Exactitude.** Valeurs, articles de loi et normes (RSST, LSST, CSTC, CSA B335, CNESST) ne changent pas sans
  vérification. Ce qui n'est pas vérifié est marqué « à confirmer ». L'expert du métier (le propriétaire) valide le contenu.
- **P14. Conseil du formateur.** L'encadré rouge des pièces s'appelle **« Bonne pratique »** (pas « Sécurité ») (demande 36).

## 2. Charte de rédaction

Détail des règles d'écriture contrôlée : `.claude/skills/ste100-writer/references/francais-quebec.md`.

### Registre et ton
- **R1. Français du Québec**, vouvoiement, langage clair (publication gouvernementale de qualité).
- **R2. On dit « formateur » et « participant »** (jamais « enseignant », « élève », « instructeur », « apprenant » à l'écran).
- **R3. Respect.** Des professionnels d'expérience : pas de morale, pas d'explication de l'évident, pas de ton d'animateur
  (« vous allez voir », « on va », « bravo », « petit quiz »).
- **R4. Doux et positif.** Aucun mot alarmiste : accident, mort, décès, écraser, blessure grave, conséquence.
  On dit situation à risque, limite, ce qui arrive.
- **R5. Vocabulaire du jugement.** On parle de **jugement, d'observation, de bonnes habitudes de travail** ; pas de
  « bons réflexes » (demande 1).

### Phrases
- **R6. Une idée par phrase** (environ 9 mots en moyenne ; consigne : 20 mots au plus ; description : 25 au plus).
- **R7. Le sujet est l'objet visible** (« la roue arrière décolle »), pas le concept.
- **R8. Le visible avant le mécanisme**, et le mécanisme seulement s'il aide le geste.
- **R9. Le geste à la fin, à l'impératif, en une phrase** : « Ralentissez avant le virage. »
- **R10. Le chiffre reste attaché à la grandeur qu'il mesure**, toujours avec son unité (« 1 200 kg », « 10 km/h »).
- **R11. Pas de répétition** entre un titre et le texte qui le suit (demande 34).

### Oral (narration)
- **R12. Pas d'abréviation ni de symbole dans une phrase dite** (« Accélérateur », « Avant », pas « AV », « ↑ », « · »).
  À l'écran seulement : kg, m, km/h, « art. ».
- **R13. Pas de nom de touche dans une phrase** : le dessin de la commande la montre (voir G2, G3). La consigne suit
  l'appareil actif et le choix droitier ou gaucher (demande 20).
- **R14. Références légales entre parenthèses** : la voix ne les lit pas.
- **R15. Prononciation** : toute correction va dans `forVoice` (`src/voice-text.js`), nulle part ailleurs.

### Loi 101
- **R16. Aucun mot anglais à l'écran ni dans la voix**, y compris dans les noms de fichiers montrés, les infobulles et les messages d'erreur.
- **R17. Noms des touches en français** : Maj, Échap, Entrée, Espace, flèche ; manche, pavé directionnel, gâchette,
  bouton supérieur gauche. Le marquage imprimé (LB, RB, L1, A, ✕) seulement entre parenthèses, après le nom français.
- **R18. Aucune touche choisie pour un mnémonique anglais** (H pour *horn*, E pour *engine*) : la lettre vient du mot
  français (K klaxon, M moteur, B ceinture bouclée, P frein de stationnement) ou de la position sur le clavier (demande 12).

### Vocabulaire officiel (un terme pour une chose, partout)
- **R19. Vues** : **Vue extérieure**, **Vue cabine**, **Vue fourches**, dans cet ordre (jamais « caméra des fourches », « vue 3e personne »).
- **R20. Stabilité** : **triangle de stabilité**, **centre de gravité**, panneau **Stabilité** avec un seul mot d'état :
  **Stable**, **Limite proche**, **Risque de basculement** (plus de « jauge d'équilibre », « indicateur d'équilibre »,
  « triangle d'équilibre », « panneau État du chariot ») (demande 3).
- **R21. Machine** : chariot, cariste, mât, tablier, dosseret, fourches, contrepoids, protège-conducteur, poste de conduite,
  plaque de capacité, frein de stationnement, inverseur, positionneur de fourches, palette, palettier, lisse, quai,
  remorque, retenue de remorque, niveleur de quai, allée, piéton. Le vocabulaire du métier reste : simplifier n'est pas appauvrir.
- **R22. Sections de conduite** : Découverte du simulateur, défis, conduite libre ; bouton **Terminer**.
- **R23. Encadrés** : « Bonne pratique » (pièces), « À retenir » (démonstrations), « À faire maintenant » (consigne de conduite).

## 3. Standard de présentation

Le standard complet est `docs/regles-presentation.md` (règles **R1 à R11**, validées par Gemini, demandes 14, 15, 16, 26).
On ne le recopie pas ici. Pour éviter la confusion avec la charte de rédaction, on le cite « standard R1 » à « standard R11 ».

Résumé :
- **Coins** 4 px (pilule seulement pour les pastilles) ; **grille** 12 px ; colonnes de même largeur, 280 px et 22 % de l'écran au plus ;
  **bordure** 1 px gris ; **un seul fond** de panneau foncé ; **boutons** de 44 px, dessin et mot dessous ; **Terminer** à place fixe ;
  **typographie** 13 / 16 / 22 / 28 px, 12 px réels au minimum ; **fenêtres** de la même famille ; pages du cours centrées, 1240 px au plus ;
  **3D** plafonnée à 1920 × 1080 ; aucun indicateur en double.

Règles maison qui s'ajoutent au standard :
- **S1. Images d'abord** (consigne prioritaire). Une image qui démontre (situation, geste, pièce, bon et mauvais exemple)
  remplace le texte partout où c'est possible. Jamais de logo générique ni d'icône décorative.
- **S2. À l'écran, seulement l'essentiel.** Pas de remplissage (« Voici… », « Aide du simulateur »), pas de note de programmeur,
  pas de reprise des consignes du propriétaire. Le titre d'une fiche est le titre de ce qu'elle montre.
- **S3. Classique par défaut.** L'apparence Claire est un choix des réglages. Toute modification se vérifie dans les deux.
- **S4. Taille du texte (A− / A+).** Le menu de gauche a deux tailles (100 % jusqu'à 115 %, puis 115 % fixe). Le texte courant
  grossit d'environ 2 points par palier, les titres d'environ 1 ; le contenu n'est jamais plus petit que le menu et ne rapetisse
  jamais : la page défile. Une seule règle dans la feuille de style pour tout le contenu (demande 27).
- **S5. Menu** simple, carré, clair, sans effet à la mode.
- **S6. Couleurs du SAE** : marine `#1e516d`, bleu `#2b7399`, bleu moyen `#4590b7`, bleu clair `#78b9d9`, rouge `#da3a42`, gris `#babbbd`.
  Le jaune reste pour le chariot 3D et les niveaux de risque. Couleurs d'état : vert, jaune, rouge (seuils 60 % et 85 %).
- **S7. Couleurs des tâches**, les mêmes dans l'image du clavier, la carte Commandes et la visite : Démarrer orange,
  Rouler vert, Fourches bleu, Regarder violet, Quai turquoise.
- **S8. Rien ne cache l'essentiel.** Aucun panneau par-dessus le chariot ou la cible, aucun bouton par-dessus un autre,
  aucune carte coupée (boutons visibles), sur ordinateur comme sur iPhone en paysage (demandes 25, 33).
- **S9. Pas de bouton superflu.** Un bouton qui ne sert pas l'objectif de la page est retiré (« Revoir l'animation »,
  bloc « Commandes du simulateur » dans les pièces) (demande 28).
- **S10. Images en série, toutes pareilles.** Une série d'images (cartes Nos formations, vignettes) a le même cadrage,
  le même angle, la même taille de sujet et montre la version actuelle (demande 24).
- **S11. Une information, une seule fois.** Dans un même contrôle ou une même zone, aucune indication n'est montrée deux fois
  (une étiquette qui répète la ligne du temps, un mot « Pause » qui répète le bouton Jouer). Le réviseur et le graphiste
  le cherchent d'eux-mêmes (demandes 40, 41, 43).
- **S12. Pas de réglage inutile.** Un réglage n'apparaît que s'il sert au participant ; le son d'une démonstration
  joue au bon moment et s'arrête avec elle, sans curseur à part (demande 42).
- **S13. Images à jour.** Toute image qui montre le simulateur (vignettes des défis, cartes, images de la visite, Nos formations, captures des documents) représente la version actuelle. Après un changement du modèle 3D, de la scène ou de l'écran, refaites les images touchées (outil `tools/vignettes-defis.mjs` pour les défis) ; le réviseur et le graphiste vérifient qu'aucune image ne montre un ancien chariot ou un ancien écran.

## 4. Standard technique

### Construction et versions
- **T1. Site statique** publié par GitHub Pages depuis `main`. `app/simulateur.js` et `app/tactile.js` sont **générés**
  (`npm run build`) : on ne les modifie jamais à la main.
- **T2. Numéro de version à chaque publication** (`npm run version:bump`) : il force les navigateurs à recharger le CSS et
  le JavaScript. Il doit être le même dans les trois fichiers chargés ; le test GitHub le vérifie (demande 32).
- **T3. Une ligne au README** (historique des versions) pour chaque changement visible, écrite pour le participant.
- **T4. Regrouper** les demandes dans une même publication (commande `/publier`).

### Tests
- **T5. Après chaque modification** : `npm run build`, capture Playwright de ce qui a changé, puis le test lié
  (`node tools/tests-paralleles.mjs <nom>` : interface, mobile, debordements, orientation, narration, cadrage).
  La batterie complète tourne sur GitHub ; on ne fusionne jamais en rouge.
- **T6. Captures de contrôle** (standard R8) : 1920 × 1080 à 100 % ; portable 1366 × 768 à 150 % (911 × 512) ;
  iPhone à l'horizontale (874 × 330, tactile) et à la verticale (390 × 844) ; Classique et Claire.
- **T7. Zéro débordement**, même de 3 px (demande 32).

### Narration et son
- **T8. Enregistrements MP3** dans `assets/voix/`, générés par l'action `narration.yml` après la fusion. Clé = empreinte de
  `forVoice(clean(texte))` : changer un texte crée un nouvel enregistrement. Après une fusion qui touche un texte dit,
  attendre le commit « Narration : enregistrements mis à jour » avant de déclarer la publication terminée.
- **T9. iPhone et iPad (Safari).** La voix doit s'entendre, aussi en mode silencieux (demande 35) :
  - la narration passe par un élément audio simple, **jamais** par Web Audio (`createMediaElementSource`) ;
  - session audio « playback » ; le volume se règle par les boutons de l'appareil ;
  - le premier son démarre à la suite d'un geste de la personne (toucher, clic).
- **T10. Voix de l'appareil** seulement en secours (texte sans enregistrement) ; l'application Claude sur iPhone ne la fait pas parler.

### 3D, physique et performance
- **T11. Rendu 3D plafonné** à 1920 × 1080 pixels (`MAX_RENDER_PX`) ; le régulateur de qualité peut réduire encore.
- **T12. Aucune pièce ne traverse une autre**, sur toute la course de son mouvement (pédales, leviers, mât incliné au maximum,
  fourches en haut). Capture rapprochée après chaque modification du modèle (demandes 29, 37).
- **T13. Mouvements réalistes** : une pédale pivote sur sa charnière comme une vraie pédale ; un levier bascule ;
  rien ne glisse en ligne droite si la vraie pièce pivote (demande 29).
- **T14. Rien n'arrive sans le geste du cariste** : une charge ne se pose, ne tombe ni ne se lève toute seule (demande 8).
- **T14 bis. Chutes et renversements crédibles**, aussi dans les démonstrations : le chariot bascule sur le bord réel
  (bord du quai, roue qui décolle) et ne pénètre jamais un objet ou le sol (demande 39).
- **T15. Performance** : pas de nouvelle mise en cache ou de préchargement sans l'accord du propriétaire (demande 18).
- **T16. Nouvelle commande** : clavier, manette, pupitre, souris en cabine, tactile, réalité virtuelle (`src/vr.js`),
  carte Commandes (`renderControls`), image du clavier, visite guidée, Outils et README.

## 5. Gabarits réutilisables

Chaque nouveau simulateur copie ces gabarits du chariot élévateur, sans les réinventer.

- **G1. Visite guidée** (`src/tour.js`). Une carte par panneau, dans l'ordre : présentation, À faire maintenant, tableau de bord,
  Stabilité, Plan, Commandes, Le clavier, Évaluation, Trois vues, À vous de conduire. Chaque carte dit **à quoi sert** le panneau
  et **comment l'utiliser** (demande 10). Le panneau montré est visible et éclairé, jamais un cadre vide (demande 4).
  La carte ne cache jamais la zone montrée (standard R7). Ligne « Manette : … = Suivant » seulement si une manette est branchée.
- **G2. Image du clavier** (carte « Le clavier » de la visite) : le clavier **complet**, pour repérer où sont les touches
  (demande 6) ; les touches utilisées colorées par tâche (S7) ; sur chaque touche, la lettre et un petit dessin de la fonction,
  en alternance (demande 21). Les flèches sont la commande de déplacement par défaut ; W A S D ne sont pas montrées actives,
  sauf si la personne choisit « gaucher » dans les réglages (demandes 19, 20).
- **G3. Carte Commandes** (`renderControls`, `src/main.js`) : seulement les commandes de l'exercice, groupées par tâche, une ligne
  de la couleur de la tâche entre les groupes (demande 7) ; deux lignes au plus par commande ; la commande à utiliser clignote ;
  repliable (`—` / `+`).
- **G4. Manette** (`src/padmap.js`, `src/manette.js`) : schéma dessiné, la fonction sur chaque bouton ; noms français et marquage
  entre parenthèses (R17) ; Xbox et PlayStation reconnues, marquages convertis (A ↔ ✕, B ↔ ○, X ↔ □, Y ↔ △, LB ↔ L1…) (demande 13).
- **G5. Nos formations** (`formations.html`) : la page commune des formations du SAE ; le logo du SAE de chaque formation y ramène
  (demande 9). Une carte par formation, images toutes pareilles (S10).
- **G6. Messagerie** (dépôt `agora`, `messages/index.html`) : la voix du projet auprès du propriétaire, qui préfère écouter.
  Page nettoyée à chaque fois ; point bref ; **une seule question** (carte `.msg.question`), lue et répétée jusqu'à Pause ;
  journal des dernières heures affiché, jamais lu (numéro de version, heure, changement ; liste `#journal` déroulante ouverte sur
  les 4 ou 5 dernières, la plus récente en bas) (demande 5). Voix en MP3 (`messages/voix.py`, flux « Voix de la Messagerie »)
  (demande 22). Republier avec `index.html`, `img/` et `audio/`.
- **G7. Standard de présentation** : bloc CSS « STANDARD DE PRÉSENTATION » à la fin de `app/style.css`, copié tel quel ;
  cadrage commun des vues 3D `src/cadrage.js`.

## 6. Processus de production

### Les rôles
| Rôle | Agent | Grille |
|---|---|---|
| Direction de production : plan, registre, une question à la fois, coordination | Claude (principal) | ce guide |
| Expert du métier : exactitude des règles de sécurité, gestes, normes | le propriétaire (validation seulement) | — |
| Conception pédagogique | `pedagogue` (plus Gemini en relecture) | `docs/grilles/pedagogie.md` |
| Rédaction et révision | `reviseur` | `docs/grilles/redaction.md` |
| Direction artistique | `graphiste` | `docs/grilles/presentation.md` |
| Intégration 3D et technique | `integrateur` | `docs/grilles/technique.md` |
| Contrôle de qualité | `controleur` (économique, indépendant) | toutes |
| Essai par un participant | `essayeur` | `docs/grilles/essai.md` |

### La chaîne (pour chaque simulateur, et pour chaque série de demandes)
- **C1. Devis** : objectifs, sections, évaluation, liste des pièces et des défis. Le propriétaire le valide **une fois**.
- **C2. Scénario** : tous les textes et la narration, passés par le réviseur, puis validés par l'expert du métier.
- **C3. Production** : 3D, écrans, activités, en appliquant les gabarits (section 5).
- **C4. Contrôle** : chaque grille, essai par un participant, captures (T6). Ce qui est trouvé est corrigé **avant** la question au propriétaire.
- **C5. Validation** : une seule question au propriétaire, avec images, dans la Messagerie. Puis mise en ligne (`/publier`).
- **C6. Retour d'expérience** : ce qu'on a appris entre dans ce guide (règle d'or).

### Le propriétaire
- **C7. Il intervient à trois moments seulement** : le devis, la validation du contenu, la mise en ligne.
- **C8. Une question à la fois.** On ne pose la suivante qu'une fois la première répondue. Réponses de chat très courtes ;
  ce qui est important va dans la Messagerie (G6).
- **C9. Il dicte souvent à la voix** : interpréter le sens, pas la lettre (fautes de transcription).

### Le registre des demandes
- **C10. Chaque demande est notée dès réception** dans `agora/messages/demandes.md` : une ligne, son état
  (à faire, en cours, prête, en ligne, vérifiée, en attente), la version. Une demande n'est jamais retirée.
- **C11. Avant de demander une publication**, le contrôleur reprend chaque demande « prête », point par point, sur des captures fraîches.
  Une demande passe à « vérifiée » seulement après son accord.

## 7. Règle d'or

- **O1. Chaque nouvelle remarque du propriétaire devient une règle de ce guide**, avec son numéro de demande,
  dans la section qui convient, et une ligne dans la grille du rôle concerné.
- **O2. Puis on l'applique partout** : à tout l'ouvrage en cours (pas seulement à l'endroit signalé) et aux autres simulateurs.
  Exemple : « fourches à plat ou légèrement inclinées vers l'avant » se corrige dans les fiches, les pièces, les démonstrations,
  le quiz, les règles d'or, les défis, la visite et le pilote automatique.
- **O3. On ne redécouvre plus la même chose.** Avant de produire, l'agent relit ce guide et sa grille. Une remarque du propriétaire
  qui correspond déjà à une règle est un défaut du contrôle : on ajoute à la grille la vérification qui l'aurait trouvée.
