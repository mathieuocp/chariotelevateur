# Mise à jour du 12 décembre 2026, 18 h 30 (à lire d'abord)

Corrections à la partie ancienne ci-dessous : le propriétaire est **conseiller pédagogique du numérique** (pas formateur) ;
il veut que **tout soit publié** (fusion sans attendre son « oui ») ; plusieurs questions peuvent attendre dans la Messagerie,
chacune suivie d'un arrêt de lecture (demande 205).

- **Chariot en ligne : 1.99.54** (inspection en 9 points, valeurs sourcées, accessibilité, note de l'auteur). Branche de travail
  `claude/funny-dirac-1oaquo` ; registre `messagerie/demandes.md` jusqu'à la demande 207.
- **Messagerie** (`d10c4b3b-…`) : ordre chronologique (nouveau en bas), reprise de lecture, arrêt après chaque question ;
  panneau **Travail en cours** lu en direct dans la base `travaux` (db_write, voir CLAUDE.md). Numéros : la conversation
  « Qualité rédactionnelle » (session_01Ex1Y164vbojwvqGHrVMnHv) prend m80+ ; la conversation du chariot a pris jusqu'à m91 :
  m100 = conversation des heures de travail ; le chariot a pris m110–m112 : prendre m120+ et toujours lire la version en ligne avant de publier.
- **Pause du 12 déc., 20 h (limite d'utilisation, reprise vers 21 h 10)** : tous les agents arrêtés ; leur travail est sur disque.
  Chargeur Prévention : PR 58 ouverte (claude/prevention-chargeur, 3 commits, dans /home/user/chargeursurroues) : vérifier les
  tests, les captures, puis fusionner ; il lui restait 221, 222 et le ralenti ciblé (213). Vue cabine 223 + neutre 225 + dents 226 :
  /home/user/wt-vision/chargeursurroues (4 fichiers modifiés, rien de commité). Vue du godet 227-230 : /home/user/wt-godet/chargeursurroues
  (9 fichiers). Manette 224 : /home/user/wt-manette/{pontsroulants,camiongrue} (5 fichiers chacun ; le test d'interface du pont passait).
  Personnage 214 : chariot fusionné (1.99.55) ; /home/user/perso/{chargeursurroues,pontsroulants} 1 commit chacun non publié,
  perso/camiongrue 6 fichiers modifiés. Relancer un agent par chantier en lui donnant son dossier (`git diff` pour voir où il en était).
  Décision du propriétaire : **signaux à bras nord-américains** partout (décision 1 du rapport des sources) ; retirer la question m136.
- **Heures de travail (déclaration du propriétaire, samedi 12 déc., 19 h 30)** : le travail se fait surtout hors de ses heures
  d'emploi, le soir de 18 h à 2, 3 ou 4 h du matin et la fin de semaine. Quelques heures au bureau : lancer une commande entre deux
  tâches, peut-être une journée de requêtes à un moment. Les rencontres avec le formateur font partie du projet et ne sont pas dans
  les statistiques. Mesure faite (horodatage des 1265 commits des quatre dépôts depuis le 29 nov., heure du Québec) : 494 la fin de
  semaine, 404 le soir ou la nuit en semaine (18 h – 5 h), 272 en semaine de 8 h à 16 h (21 %, dont une part automatique :
  narration, agents qui travaillent seuls). À reprendre dans la page privée « Analyse des heures » (conversation m100).
- **Mise à jour du 12 déc., 19 h 10** (demandes 209 à 216) : Messagerie = projets à gauche (jauges), Kanban du projet choisi
  (À venir / En cours / Fait), grille de parité en couleurs (formations × volets, bloc JSON `parite` = sortie `.json` de
  `tools/parite/parite.mjs`). Bases : `projets`, `afaire`, `travaux`, `faits` ; champ `p` = chariot, chargeur, pont, camion,
  commun ou « tous ». Boutons Recommencer / Précédent / Suivant (215). Les quatre dépôts sont dans la session
  (/home/user/<dépôt>). Agents lancés : Prévention du chargeur (211, branche claude/prevention-chargeur), ralenti ciblé (213,
  claude/ralenti-cible), personnage commun et casque CSA (214, claude/personnage-commun, bibliothèque `partage/`).
  Pont roulant 0.9.21 (PR 47) : chute crédible (212). Le camion-grue a 5 sections (Signaux en 4) : la grille lit le menu.
- **Tableau de bord de la Messagerie** (demande 209) : en haut, fixe. Tuiles des formations (version, parité, note des textes) :
  JSON `projets` de la page, remplacé document par document par la base `projets` (db_write, même id : chariot, chargeur, pont,
  camion). Liste « À venir » : JSON `afaire`, remplacée par la base `afaire` (`fait: true` ou `retire: true` la retire ;
  `suivant: 1` = prochaine tâche ; `plustard: 1` = en bas). « En cours » : base `travaux`. Mettre ces bases à jour à chaque
  changement : pas besoin de republier la page pour ça.
- **Trois autres formations** : la conversation « Qualité rédactionnelle » les mène (pont 0.9.18, chargeur 0.9.4, camion-grue 0.8.28).
  Série 2 en cours : 10 m après contact au camion-grue (data.js:340), licence + Sources et licence + note de l'auteur, règle 200,
  inspection, zoom. Puis : ton CNESST « raison technique » dans leurs CLAUDE.md, commandes communes (175).
- **Grille de parité** (demande 206) : `node tools/parite/parite.mjs /home/user docs/qualite/parite.html`, page privée
  `4110e80b-1795-46da-b96a-0361fb9c40de`. Le 12 déc. : chariot 100 %, chargeur 67 %, pont 65 %, camion-grue 60 %. La relancer
  et la republier après chaque série ; vérifier soi-même, ne pas se fier au compte rendu de l'autre conversation.
- **Suggestions acceptées en principe, pas commencées** (m74, m75) : note de qualité élargie (exactitude, cohérence voix-image,
  interface), code commun aux quatre formations, essai avec de vrais participants, compétence « Nouvelle formation » + modèle de départ.
- **Décisions du jour** : durée actuelle (≈ 1 h de contenu) retenue, preuve de concept ; Excel et Copilot abandonnés ;
  images simples gardées telles quelles ; contrôleur imprimé en 3D reporté (bas de la liste).

# Passation : simulateur du chariot élévateur et Messagerie (9 décembre 2026)

À lire en entier au début de la nouvelle conversation, avec `CLAUDE.md`, `messagerie/demandes.md`
et `docs/guide-maison.md` (branche `claude/guide-maison`).

**Depuis le 9 décembre, tout est dans le dépôt du chariot** (dossier `messagerie/`). Le dépôt `agora` est un projet
personnel du propriétaire, sans rapport avec les simulateurs : ne pas l'ajouter à une session.

## 1. Le propriétaire
- Formateur au SAE Kamouraska–Rivière-du-Loup. Dicte souvent à la voix : interpréter le sens.
- Préfère écouter : les messages importants vont dans la **Messagerie** (voir 4). Réponses de chat très courtes.
- Une seule question à la fois. Français du Québec, loi 101 (aucun mot ni touche à mnémonique anglaise),
  registre formateur/participant (jamais « élève », « apprenant », « instructeur »).
- Images d'abord, rien de superflu à l'écran, une information une seule fois.
- Il veut une qualité professionnelle : rien ne doit lui échapper. Il ne doit pas avoir à redemander une chose.

## 2. Les dépôts
| Dépôt | Rôle |
|---|---|
| `mathieuocp/chariotelevateur` | Simulateur principal (site statique three.js + esbuild, GitHub Pages). |
| `mathieuocp/camiongrue`, `chargeursurroues`, `pontsroulants` | Trois autres simulateurs (même famille, même style). |

### Chariot : commandes utiles
- `npm run build` → `app/simulateur.js` ; `npm run textes` → `docs/textes-formation.md` ; `npm run version:bump`.
- README : une ligne `- **x.y.z** : …` (phrases pour le formateur) avant la version précédente ; `app/nouveautes.json` est généré.
- Tests : `NODE_PATH=$(npm root -g) node tools/tests-paralleles.mjs [interface mobile debordements orientation narration cadrage]`.
- Playwright : `window.app` ; `navigator.webdriver` saute l'intro et la visite ; ouvrir la visite :
  `window.app.selectTab('ex'); document.querySelector('[data-discover]').click()`.
- Vignettes des défis : `npm run build && NODE_PATH=$(npm root -g) node tools/vignettes-defis.mjs [id…]`.
- Fusion d'une PR (seulement après le « oui » du propriétaire pour cette version) :
  `gh api -X PUT repos/mathieuocp/chariotelevateur/pulls/N/merge -f merge_method=squash`.
- Flux GitHub : « Tests », « Narration (enregistrements) » (MP3 de la narration sur main), déploiement Pages.
  Si deux enregistrements de narration se croisent, le second échoue : relancer avec
  `gh api -X POST repos/mathieuocp/chariotelevateur/actions/workflows/narration.yml/dispatches -f ref=main`.
  (À corriger : ajouter un groupe `concurrency` au flux.)

## 3. Façon de travailler (organisation de production)
1. Chaque demande du propriétaire est notée **dès réception** dans `messagerie/demandes.md` (une ligne : état, version).
2. Équipe d'agents (définitions dans `chariot/.claude/agents/`, branche `claude/guide-maison`) :
   pédagogue, réviseur, graphiste, intégrateur, **relecteur-code** (nouveau), contrôleur, essayeur.
   Règles : `docs/guide-maison.md` (P, R, S1–S13, T, G, C, O) et `docs/grilles/`.
3. Une branche par lot ; agents en parallèle dans des worktrees séparés.
4. **Fusion de branches : jamais `git checkout --ours/--theirs` sur un fichier source** (erreur du 9 déc. : le style de
   la page Conduire a été perdu). Résoudre bloc par bloc ; seuls les fichiers générés (`app/simulateur.js`,
   `app/nouveautes.json`, `docs/textes-formation.md`) se reprennent puis se reconstruisent. Après une fusion, vérifier
   que chaque ligne ajoutée par chaque branche est présente (le relecteur de code le fait).
5. Avant de demander une publication : un **contrôleur** indépendant (sonnet) sur captures fraîches (1366×768 à 150 %,
   1920×1080, iPhone 13 paysage), demande par demande ; corriger ce qu'il trouve.
6. Le propriétaire n'intervient que pour le devis, la validation du contenu et la publication.
7. **Toujours dire clairement ce qui est prêt mais pas en ligne** (liste dans la Messagerie, avec les numéros de demandes).

## 4. Messagerie
- Fichier `messagerie/index.html`, artéfact `d10c4b3b-7e7f-4930-a836-c909f2764a56`
  (https://claude.ai/artifact/SpDmhSD4DC6nD2GuDGex4u).
- À chaque fois : nettoyer (pas d'archives), faire le point brièvement, UNE question (carte `.msg.question`).
  Journal des dernières heures affiché, jamais lu.
- Voix : `python3 messagerie/voix.py`, pousser, attendre le flux « Voix de la Messagerie » (il enregistre
  `messagerie/audio/*.mp3`), `git pull --no-rebase`, puis republier en mode replace avec `index.html` et les MP3 référencés.
- `messagerie/export/` est ignoré par git : les exports pour analyse (fichier HTML autonome avec notes pour une IA) ne vont
  jamais sur GitHub. Script : `build-autonome.py` (à recréer au besoin : intègre CSS, JS, images et polices ; retire
  `assets/voix` ; note cachée en commentaire HTML ; textes de la formation dans un `<script type="text/plain">`).

## 5. État au 9 décembre, fin de journée
- **En ligne : 1.99.5** (PR 169, publiée le 9 déc. après contrôle de qualité).
- Contenu de la 1.99.5 (demandes 51–60, 62–66, 69) :
  disposition de conduite (gauche : À faire maintenant, aide à l'approche, Stabilité ; droite : score, Plan, Commandes),
  **Stabilité identique à Prévention avec la vue de côté du mât (demande 62, essentielle pour le propriétaire)**,
  ligne de Commandes dans « À faire maintenant », contrôles du narrateur dans « À faire maintenant », AV/N/AR cliquables,
  tête du cariste immobile au neutre (coups d'œil motivés), touches Z/X regarder gauche/droite, E retiré (M seulement),
  fin de visite → « Commencer le défi » (Première palette), liste des défis réorganisée (4 par niveau ; Prise en main,
  Slalom, Manutention au sol masqués), vignettes refaites, Prévention sans bouton ☰ ni fiche, « Moments clés »,
  narrations alignées sur le texte affiché, narration d'accueil dictée par le propriétaire, CNESST dite lettre par lettre.
- Écarts connus de la 1.99.5 (contrôle) : en Prévention le tableau de bord garde le Volant (repère des films) ; sur téléphone en Conduire, la Stabilité n'a pas la plaque ni « au repos / avec l'inertie » ; téléphone : carte 10 de la visite coupée à droite, en-tête « À faire maintenant / Étape 1/6 » coupé ; « Aligné : avancez lentement » affiché avant la ceinture (Première palette) ; titre « Reculer et tourner avec la charge » sur 2 lignes dans la liste.

## 6. À faire ensuite (sans nouvelle consigne, pas avant que le propriétaire en donne)
- Décisions à poser au propriétaire, une à la fois (audit de l'équipe, `docs/audit-pilote.md`) :
  n° 10 et 11 (lire ou non les lettres des touches dans la visite et les consignes), n° 12 (formulation du positionneur
  de fourches), n° 16 (raccourcir les narrations d'accueil et de Conduire), n° 23 (place de la navigation des pièces),
  touche H (alias anglais du klaxon : retirer ?), taille des cartes de défis (demande 61, « plus tard »).
- Petits défauts connus : sur iPhone à la verticale, l'avis « Tournez votre appareil » couvre la visite ; point rouge
  coupé dans l'image du triangle (téléphone) ; à 1366 à 150 %, l'aide à l'approche sort de la colonne de gauche
  (au-dessus du tableau de bord) ; briefing coupé à 911×512.
- Rapport du relecteur de code (audit complet de la 1.99.4) : `messagerie/relecture-code-1.99.4.md`. Priorités : (1) GitHub Pages publie toute la racine (CLAUDE.md, docs, tools…) : flux de déploiement limité à index.html, formations.html, telecommande.html, app/, assets/ ; (2) 3D de l'accueil qui tourne sans fin (src/home3d.js:329) ; (3) mise en page recalculée à chaque image ; (4) style.css empilé (614 redéfinitions, 149 !important) ; (5) main.js d'une seule classe de 5 963 lignes ; code mort (records.js).
- Fusionner la branche `claude/guide-maison` (guide, grilles, agents, scénario de la visite) dans main avec l'accord
  du propriétaire : c'est la mémoire de l'équipe.
- Ajouter un groupe `concurrency` au flux de narration.

## 7. État au 13 décembre (demandes 232 à 242)
- Demande 237 terminée : grille de parité à 100 % dans les quatre formations (chariot 1.99.64, pont 0.9.30,
  camion 0.8.43, chargeur 0.9.23). Revues du tableau de bord notées dans `tools/parite/revues.json`.
- Question ouverte (Messagerie m176) : ajouter dix critères de narration à la grille?
- Petits points relevés (m182) : chronomètre encore affiché au pont ; au chargeur, Commandes cachées à 911×512 au lieu
  de défiler ; messages de règles à l'infinitif au pont ; démonstration du chargeur seulement aux exercices 1 et 3.

## 8. Série de questions du 13 décembre (demandes 243 à 252) : terminée
- Toutes répondues et faites : narration (243, 100 % partout), chronomètre retiré (244), limiteur de portée (245),
  étude Coffrages Synergy (246), six films au plus au chargeur (247), « Vos questions » dans la Messagerie (248),
  « environ 40 cm » + manuel du fabricant (249), levage d'essai environ 15 cm au camion-grue (250), trois consignes au
  chargeur (251), sujets hors sécurité laissés de côté (252).
- À faire valider par le formateur : Synergy = grue à tour ; fenêtre du chargeur comme issue « (À vérifier) » p. 30.
- Restes : au chargeur, Commandes cachées à 911×512 au lieu de défiler ; messages de règles à l'infinitif au pont ;
  démonstration du chargeur seulement aux exercices 1 et 3 ; une seule voix enregistrée hors chariot.
