# Relecture du code : simulateur de chariot élévateur, version en ligne 1.99.4 (main, cf0866d)

Relecteur : agent `relecteur-code`. Copie en lecture seule (worktree détaché), rien n'a été modifié, commité ni poussé.
Portée : `src/*.js` (51 fichiers, environ 20 000 lignes), `app/style.css` (4 345 lignes, 383 Ko), `app/theme-clair.css`, `index.html`, plus les fichiers que GitHub Pages publie.

## Synthèse

1. **État général : bon sur le plan du fonctionnement, lourd sur le plan de la structure.** Aucune erreur dans la console. Tous les onglets ont été parcourus : 1920×1080, 911×512 à 150 % (Claire), iPhone en portrait et en paysage, avec quiz, procédure, conduite, pause et bilan. Aucun `undefined` ni `NaN` affiché. Aucune fuite mesurée : les écouteurs attachés à la page restent à 293 après 4 allers-retours dans les 7 onglets et 2 × 6 démonstrations. Aucune minuterie ne reste en attente. Pas de fuite 3D : 679 géométries, 64 textures et 85 programmes restent stables d'un tour d'exercices au suivant. Les pages opaques du menu ne dessinent plus la 3D (0,1 ms par image).
2. **Priorité 1 (élevée) : fichiers publiés.** GitHub Pages publie toute la racine de `main` : `CLAUDE.md` (notes pour une IA), `docs/`, `pupitre/` (PDF, XLSX, micrologiciel), `controleur/` (CAO), `tests/`, `tools/`, `package*.json` et un README de 148 Ko. S'y ajoutent 12 images que rien n'utilise (environ 0,7 Mo). Solution : publier par un flux Pages qui n'envoie que `index.html`, `formations.html`, `telecommande.html`, `app/` et `assets/`.
3. **Priorité 2 (élevée) : la 3D de l'accueil tourne sans fin et relit la carte graphique.** `home3d.js:329` copie le canevas WebGL 30 fois par seconde (`drawImage`), ce qui produit l'avertissement « GPU stall due to ReadPixels ». C'est de loin l'état le plus coûteux du menu : 156 ms de script par image en rendu logiciel, contre 0,1 ms sur les autres pages. Il dure tant que l'accueil reste ouvert en classe.
4. **Priorité 3 (moyenne) : mise en page recalculée en boucle pendant la conduite et les démonstrations.** `updateHud` appelle `fitControls`, `layoutDesk`, `placeToasts` et `layoutLeft` (`layoutLeft` jusqu'à 3 fois par passage), environ 11 fois par seconde. `layoutDemo`, `histState` et `navWidth` lisent la géométrie à chaque image. Mesure : 2 mises en page forcées par image en conduite, 1,4 en démonstration, 0 en pause.
5. **Priorité 4 (moyenne) : CSS sédimentée.** Une couche est ajoutée par version (1.84, 1.86, 1.91, 1.96, 1.98…) :
   - **614 propriétés** sont redéfinies plus bas, pour le même sélecteur, avec une autre valeur ;
   - **149 `!important`** ;
   - `body.theme-cahier` revient **426 fois**, alors que `applyLook` pose toujours cette classe : c'est une surenchère de spécificité ;
   - le thème sombre est mort ;
   - **40 lignes** sont collées (commentaire puis règle sur une même ligne) ;
   - environ 40 classes et 6 identifiants ne servent plus.
6. **Priorité 5 (moyenne) : découpage.** `src/main.js` est une seule classe `App` de 5 850 lignes et 227 méthodes. `Forklift.buildMesh` fait 810 lignes. 4 autres fonctions dépassent 150 lignes. Répétitions : `store` ×4, `$`/`esc` ×5, retour au menu ×10, activation d'onglet ×3.
7. Code mort : la classe `Records` entière (`records.js`, environ 165 lignes), 9 exportations inutilisées, 5 sélecteurs JS qui ne trouvent plus rien (protégés par `if`).
8. Petits risques de comportement :
   - une minuterie de fin d'exercice n'est pas annulée (`main.js:2214`) ;
   - un intervalle de surlignement continue pendant que la narration est en pause ;
   - 5 écouteurs d'Échap sont séparés ;
   - le zoom est bloqué sur téléphone (`user-scalable=no`) ;
   - les listes de voix ne portent pas de version.
9. z-index raisonnables (pas de 9999). Aucun élément invisible n'intercepte les clics. Les animations infinies sont sur des éléments visibles.
10. Aucun défaut ne bloque la mise en ligne de la 1.99.4. Corriger les priorités 1 et 2 à la prochaine publication. Planifier 3 à 5 comme chantier.

**Limite des mesures :** Chromium sans carte graphique (SwiftShader), donc 3 à 20 images par seconde. Les nombres « par image » de la partie HUD sont surévalués, car elle est cadencée à 90 ms. Les comptes de mises en page par image restent valables. À confirmer sur le portable de l'école.

---

## Mesures

| Écran (1366×768) | Mises en page forcées / image | Recalculs de style / image | Script / image (SwiftShader) | `querySelector` / image | `getComputedStyle` / image |
|---|---|---|---|---|---|
| Accueil (3D qui tourne) | 0,37 | 0,95 | **156 ms** | 0,5 | 2,5 |
| Sécurité, Révision, Outils | 0,32 | 1,0 | 0,1 ms | 0,1 à 2 | 0,1 |
| Le chariot (3D) | 0,81 | 2,5 | 8,6 ms | 9 | 2,8 |
| Prévention (démonstration) | **1,42** | 2,2 | 6 ms | **70** | 0,3 |
| Conduite | **2,00** | 2,9 | 9,4 ms | **92** | **20** |
| Pause, quiz | 0 | 1,0 | 0,1 ms | 0 | 0 |

- Écouteurs sur des éléments de la page : 293 au tour 1, puis 293 au tour 4 (7 onglets). Après 3 démonstrations lancées puis quittées : 293. Après 3 conduites : 294. Les écouteurs posés sur des boutons reconstruits par `innerHTML` sont libérés avec eux.
- Minuteries : aucune en attente au repos. Aucun `setInterval` actif au repos.
- Mémoire 3D : 563 géométries, 42 textures et 23 programmes après 2 × 6 démonstrations, sans changement. Puis 679, 64 et 85 au tour d'exercices 2, sans changement aux tours 3 et 4.
- Console : 0 erreur, 0 avertissement JavaScript sur les 3 formats. Seul message : « GPU stall due to ReadPixels » (pilote GL), causé par l'accueil.
- Narration : 323 clés et 323 MP3, aucun orphelin, aucun manquant.

---

## Tableau des défauts

### Élevée

| Fichier:ligne | Défaut | Gravité | Correction proposée |
|---|---|---|---|
| racine du dépôt (Pages publie `main` tel quel, pas de `.nojekyll` ni de flux Pages) | Fichiers publiés qui ne servent pas au site : `CLAUDE.md` (notes pour une IA), `docs/` (176 Ko, dont `textes-formation.md`), `pupitre/` (492 Ko : PDF, XLSX, `.ino`, scripts Python), `controleur/` (424 Ko : CAO `.scad`, `plan.py`, `verifier.py`), `tests/`, `tools/`, `package.json`, `package-lock.json`, `README.md` (148 Ko). `.claude/` et `.github/` sont normalement exclus par Jekyll (noms en point). Je n'ai pas pu vérifier en ligne : le réseau est fermé dans cette session. | élevée (règle « fichiers publiés » de la grille) | Flux GitHub Actions `deploy-pages` avec un dossier d'artefact limité à `index.html`, `formations.html`, `telecommande.html`, `app/` et `assets/`. Le dépôt reste tel quel ; seul ce qui est servi change. |
| `assets/accueil-1..4.jpg`, `assets/chariot.png`, `assets/logo-pavillon-avenir.png/.webp`, `assets/logo-pavillon-avenir-fonce.png`, `assets/logo-css-kamouraska-riviere-du-loup.png`, `src/decal-pavillon-blanc.png`, `src/decal-pavillon-fonce.png` | Images que ni le HTML, ni le JS, ni le CSS ne référencent (environ 650 Ko). Les `.webp` équivalents sont utilisés. `assets/logo-sae.png` n'est cité que dans `CLAUDE.md` : inutilisé lui aussi (12 images, environ 0,7 Mo). | élevée (même règle) / poids faible pour l'élève | Supprimer, ou les exclure de l'artefact Pages. |
| `src/home3d.js:329` (avec `:283-330`) et `src/main.js:1132` | Accueil : `g.drawImage(r.domElement, …)` relit le canevas WebGL 30 fois par seconde. Chaque relecture bloque la carte graphique (avertissement « GPU stall due to ReadPixels » dans la console). Il faut en plus un rendu complet et une carte d'ombre, et cela dure **indéfiniment** tant que l'accueil est affiché. Mesure : 156 ms de script par image en rendu logiciel, contre 0,1 ms sur les autres pages du menu. | élevée (coût permanent sur la page d'arrivée, laissée ouverte en classe) | (1) Après 1 ou 2 tours sans action, figer l'image : la visite reprend au survol, au toucher ou à la molette. (2) Baisser à 15 images par seconde : la rotation est lente (40 s par tour). (3) À terme, éviter la relecture : rendre dans le canevas principal, sous une fenêtre transparente du cadre de l'accueil, avec le même ciseau que `renderFramed`. |

### Moyenne

| Fichier:ligne | Défaut | Gravité | Correction proposée |
|---|---|---|---|
| `src/main.js:3331-3362` (`updateHud`), `:2066` (`fitControls`), `:2091-2177` (`layoutDesk`), `:2056` (`placeToasts`), `:3575-3617` (`layoutLeft`) | Conduite : environ 11 fois par seconde, `updateHud` refait toute la mise en page des panneaux. `layoutLeft` passe jusqu'à 3 fois par passage : par `layoutDesk`, par `placeToasts`, puis par la minuterie de 0,2 s (ligne 3334). Lectures et écritures alternées : `classList.toggle('wrap')` puis `offsetWidth`, `style.top` puis `getBoundingClientRect`. Résultat : 2 mises en page forcées par image, environ 20 `getComputedStyle` et 92 `querySelector` par image. | moyenne (perf. sur portable faible) | Mettre à jour la mise en page sur événement seulement : `ResizeObserver` sur `#hud-steps`, `#ctrl-card` et `#hud-bl`, `resize`, repli d'un panneau, changement de mode ou d'étape. Utiliser un drapeau `layoutDirty`, traité une fois en tête d'image. Lire toutes les géométries d'abord, puis écrire tous les styles. Mettre les éléments en cache (`this.el.x`) au lieu de `$('#…')` à chaque image. |
| `src/main.js:2506` → `:2699-2708` (`layoutDemo`), `:2989` (`syncTimeline`) | Démonstration : la clé de `layoutDemo` est calculée à **chaque image**. Elle lit 3 `offsetHeight` et 2 `getBoundingClientRect` juste après les écritures de `syncTimeline` (texte du temps, curseur), d'où 1,4 mise en page forcée par image. `updateHud` y appelle aussi `fitControls` et `placeToasts` (branche « demo »). | moyenne | Calculer la clé sur événement (`ResizeObserver` sur `#demo-cap` et `#demo-side`, `resize`, changement de démonstration), ou la lire avant toute écriture de l'image. Dans `updateHud`, sauter `fitControls` et `placeToasts` en mode démo, sauf si la mise en page est marquée à refaire. |
| `src/main.js:1061` (`frame` → `histSync`) → `:272` (`histState`) → `:2373` (`demoPageOn`) → `:4479` (`navWidth`) | À chaque image, dans tous les modes, `histSync` appelle `histState`, puis `demoPageOn`, puis `getBoundingClientRect` sur `#side-nav`. C'est une lecture de géométrie inutile à chaque image. | moyenne | Mettre `navWidth()` en cache, invalidé au `resize`, à l'ouverture ou la fermeture du menu et au changement de `--nav-scale`. Ou appeler `histSync` seulement au changement de mode, d'onglet ou de fenêtre (pas dans la boucle). |
| `app/style.css` (toute la feuille) | Règles qui s'écrasent : **614 propriétés** redéfinies avec une autre valeur pour le même sélecteur, dans le même contexte. Exemples : `body.theme-cahier` à 704, 861, 968 et 2171 (20 propriétés) ; `.vcard-play` à 619, 1701 et 3218 ; `body #hud .panel` à 1819, 1836, 1857, 2030, 2038 et 4022 ; `#hud #warn` à 1207, 1270, 2064, 4024 et 4131 ; `#nc-inline button` à 1431, 1637 et 2415. Les couches portent un numéro de version (« 1.84.1 », « v1.86 », « 1.91 », « 1.96.16 », « 1.98 »). | moyenne | Fusionner chaque composant en un seul bloc : garder la dernière valeur, supprimer les précédentes. Faire un composant à la fois, avec les captures R8. Petit script de contrôle possible dans les tests : sélecteur répété avec une valeur différente = avertissement. |
| `app/style.css` (426 occurrences) et `src/main.js:5423` | `theme-cahier` est **toujours** posé par `applyLook`. Le préfixe `body.theme-cahier` ne sert qu'à gagner en spécificité, et les règles sans ce préfixe qu'il écrase sont mortes. | moyenne | Fusionner les valeurs « cahier » dans les règles de base, retirer le préfixe et la classe. |
| `app/style.css` (149 `!important`, par exemple 92, 146, 183, 237, 243, 255, 3000, 3006-3012) ; `app/theme-clair.css:130-138` | `!important` utilisés pour gagner des combats de spécificité entre couches (en dehors de `.hidden`, qui est légitime). | moyenne | À traiter avec la fusion ci-dessus. Garder `!important` seulement pour `.hidden` et les classes utilitaires d'état. |
| `app/style.css` (40 lignes, par exemple 53, 106, 171, 183, 187, 206, 225, 236, 241, 253, 261, 264) | Commentaire et règle collés sur une même ligne (`*/#hud {`, `*//* --- … --- */.padfocus`). Ce sont des traces d'éditions automatiques. Les règles sont difficiles à trouver, et un `/*` mal fermé avalerait la règle suivante. | moyenne | Remettre une ligne par règle (formatage automatique de la feuille, sans changer le rendu). |
| `src/main.js` (5 963 lignes, une classe `App` de 227 méthodes) | Classe « à tout faire » : menu, historique, démos, lecteur, quiz, inspection, conduite, HUD, mise en page, narration, réglages, manette, procédures. Beaucoup d'état global caché dans `this` (`this.llT`, `this.faT`, `this.dashKey`, `this.ctrlFitKey`, `this.forkDock`…). | moyenne (chantier) | Extraire par responsabilité, dans des modules sur le modèle de `explore.js` et `tour.js` : `DemoPlayer` (2316-3100), `HudLayout` (`layoutDesk`, `layoutLeft`, `placeToasts`, `fitControls`, `placeApproach`, `freeArea`), `Quiz` (3193-3330), `History` (272-360), `Settings` (bindUI, applyLook). |
| `src/forklift.js:328` (`buildMesh`, 810 lignes) ; `:1850` (`update`, 256 l.) ; `src/main.js:5119` (`bindUI`, 225 l.) ; `:476` (`updateCamera`, 173 l.) ; `src/tour.js:30` (`tourSteps`, 152 l.) | Fonctions de plus de 150 lignes (grille : à découper). | moyenne | `buildMesh` : une méthode par sous-ensemble (châssis, mât, fourches, cabine, roues, décalques). `bindUI` : une table `{ sélecteur, événement, action }`. |
| `src/explore.js:869-899` (`update`) | « Le chariot » : à chaque image, `objectPoints` (sommets de la pièce choisie), `new THREE.Box3().setFromPoints`, `layoutCatalog()` (lit `navWidth`), `updateMatrixWorld(true)` de tout le chariot, `area()` (2 `getComputedStyle` et un `getBoundingClientRect`), même quand rien ne bouge. | moyenne | Recalculer `objectPoints` seulement quand la pièce, la pose du chariot ou l'animation changent (clé comme dans `home3d.measure`). `layoutCatalog` sur `resize` ou changement de pièce. |
| `src/main.js:2214` | `setTimeout(() => this.mode === 'play' && this.finish(), 900)` n'est ni gardé ni annulé. Si l'on quitte puis relance une conduite dans les 900 ms, c'est le **nouvel** exercice qui se termine. | moyenne (rare) | Conserver l'identifiant (`this.finishT`), l'annuler dans `startExercise`, `pause` et `quit`, ou vérifier `this.ex === ex` dans le rappel. |
| `index.html:5` | `maximum-scale=1, user-scalable=no` empêche d'agrandir au doigt. Une partie du public lit difficilement, et WCAG 1.4.4 le demande. | moyenne | Retirer ces deux valeurs. Si le pincement gêne pendant la conduite, le bloquer seulement sur `#touch` et le canevas (`touch-action: none`, déjà en usage). |
| `src/main.js:5164`, `:5199`, `:5203`, `:5205` et `src/input.js:40`, `src/main.js:465` | Échap est traité par 5 écouteurs `document` séparés (dont 3 en capture qui stoppent la propagation), plus 2 `keydown` sur `window`. Le résultat dépend de l'ordre d'enregistrement. | moyenne | Un seul gestionnaire d'Échap avec une pile de fenêtres ouvertes (narration, feuille, menu, aide manette, visite, conduite). |

### Faible

| Fichier:ligne | Défaut | Gravité | Correction proposée |
|---|---|---|---|
| `src/main.js:3337-3338`, `:3394-3395` | `$('#g-stab')` lu 2 fois de suite. `$('#dd-tilt').textContent = $('#g-tilt').textContent` et `$('#dd-load').innerHTML = $('#g-load').innerHTML` relisent le DOM pour copier une valeur déjà calculée. | faible | Garder la valeur dans une variable. Mettre les éléments en cache une fois. |
| `src/main.js:3727` (`drawMinimap`), `:4095` (`drawGMeter`, `getBoundingClientRect` par image), `:4235` (`drawMast`), `:4360` (`drawBalance`), `:3318` | 4 canevas redessinés à chaque image même si le chariot est immobile (animation qui tourne pour rien). | faible | Clé d'état (position, cap, fourches, inclinaison, stabilité arrondies) : ne redessiner que si elle change. |
| `src/main.js:1230-1243` (`menuCovers`) et `src/home3d.js:154-160` (`active`) | `getComputedStyle` à chaque image (`active`) ou 4 fois par seconde (`menuCovers`). | faible | Mettre en cache, invalidé au changement d'onglet, de mode ou de taille. |
| `src/home3d.js:309`, `src/main.js:1182` (`renderFramed`), `:2858` | `new THREE.Color()` à chaque rendu (allocation par image). `overPose` et `tourPose` créent aussi des `Vector3` par image. | faible | Objets temporaires réutilisés (`const _c = new THREE.Color()` au niveau du module). |
| `src/main.js:4842-4856` (`watchNarrHL`) | Intervalle de 100 ms arrêté seulement quand la narration finit (`!N.current && !N.paused`). Narration en pause : il tourne sans fin, 10 fois par seconde. | faible | Arrêter aussi en pause et le relancer à la reprise, ou se brancher sur l'événement « changed » du narrateur. |
| `src/remote-host.js:33` | `setInterval(() => this.pushState(), 700)` jamais annulé, même sans téléphone appairé (mode téléviseur seulement). | faible | Démarrer à l'appairage, arrêter à la déconnexion. |
| `src/narrator.js:171-178` (`alignRecording`) | Le MP3 en cours est téléchargé une deuxième fois et décodé (`OfflineAudioContext`) sur le fil principal, pour le surlignement. | faible | Acceptable (cache HTTP). Sinon, aligner hors ligne dans `gen-voices.py` et publier les repères. |
| `index.html:706-708` | `assets/voix/index.js`, `homme/index.js` et `neutre/index.js` sont chargés sans `?v=` : liste de voix périmée en cache après une mise à jour de la narration (voix de l'appareil en secours, muette sur iPhone). | faible | Ajouter `?v=1.99.4` (monté par `tools/version.js` avec les autres). |
| `src/main.js:57`, `src/input.js:6`, `src/padmap.js:5`, `src/records.js:15` | Objet `store` (localStorage `chariot.`) recopié 4 fois. | faible | Un module `src/store.js` importé partout. |
| `src/main.js:51-53`, `src/explore.js:18-19`, `src/pupitre-ui.js:9-10`, `src/remote-host.js:14,21`, `src/remote-phone.js:5` ; `src/main.js:4508` | `$` et `esc` recopiés 5 fois. Un sixième `esc` local, moins complet (sans `"` ni `'`), dans `loadChangelog`. | faible | Module `src/dom.js` (`$`, `$$`, `esc`). |
| `src/main.js` (9 × `try { store.set(...) } catch`) | `store.set` attrape déjà l'erreur : les `try/catch` autour sont inutiles. | faible | Les retirer. |
| `src/main.js` (10 × `this.mode = 'menu'; this.showScreen('#menu');` ; 3 × activation des onglets dans `selectTab` 4521-4580 ; 5 × `parseFloat(getComputedStyle(e).zoom) \|\| 1` ; 2 × `set`, 4 × `vis`/`shown`) | Blocs répétés. | faible | `backToMenu(tab)`, `markTab(t)`, et des aides `zoomOf`, `setStyle` et `isShown` partagées par les fonctions de mise en page. |
| `src/main.js:4547` | `this.syncNavToggle();` mal indenté dans la branche `discover`, ce qui laisse croire qu'il est hors du `if`. Il est aussi rappelé dans les 2 autres branches. | faible | Réindenter. Factoriser dans `markTab`. |
| `src/records.js:11-171, 190-200` | Code mort : la classe `Records` (dossiers d'élèves, import de classe, poste, CSV), `normName`, `FILE_FORMAT`, `POSTE_FORMAT`, `slug` et `csvLine` ne sont importés nulle part. Seuls `download` et `readFiles` servent (`pupitre-ui.js:3`). Retirés du paquet par esbuild, mais à maintenir. | faible | Supprimer, ou déplacer `download` et `readFiles` dans `src/dom.js` et supprimer `records.js`. |
| `src/cadrage.js:320` `applyOrbit`, `src/course.js:9` `COURSE_TITLE`, `:70` `nextStep`, `src/geom.js:65` `obbCorners`, `src/manette.js:156` `padFacesHTML`, `:166` `padStartHTML`, `src/padmap.js:115` `padText`, `src/narrator.js:73` `hasRecording`, `:77` `hasPrev`, `src/main.js:650` `camList` | Exportations ou méthodes jamais utilisées. `cadrage.js` est copié tel quel dans les autres formations : y garder `applyOrbit` si elles l'utilisent. | faible | Supprimer, après vérification dans les autres formations pour `cadrage.js`. |
| `src/main.js:3886` `#eng-btn`, `:5379` `#narr-btn`, `src/explore.js:239` `#xt-prog-txt` et `#xt-bar`, `src/main.js:4593-4594,4786,4798` `#course-path` | Sélecteurs qui ne trouvent plus rien (éléments retirés de `index.html`). Protégés par `if`, donc sans erreur. | faible | Supprimer les branches mortes. |
| `app/style.css:53-60, 705-708` | Thème sombre (`body.theme-dark`) : `applyLook` retire toujours la classe (`main.js:5422`). Règles mortes. | faible | Supprimer les règles et la ligne `classList.remove('theme-dark')`. |
| `app/style.css:440, 2381-2382, 2638, 2653-2660` | Identifiants absents de la page et du JS : `#demo-phase`, `#demo-predict`, `#demo-slowmo`, `#demo-watch`, `#msg-body`, `#msg-box`. `#msg-box` est encore cherché dans `main.js:662` (`freeArea`) sans exister. | faible | Supprimer les règles et l'entrée dans `freeArea`. |
| `app/style.css` (environ 40 classes) | Classes sans usage dans le HTML ni le JS (contrôle par recherche, quelques faux positifs possibles pour les noms construits) : `ex-card`, `free-card`, `msg-empty`, `replay-eq`, `replay-watch`, `dw-speed`, `gm-bar`, `gm-bars`, `gm-track`, `hud-logo`, `hud-d`, `hud-m`, `top-tools`, `tour-item`, `collapse`, `collapse-btn`, `disc-intro`, `ctrl-mouse`, `ctrl-padbtn`, `eng-ico`, `ex-luck`, `g-forks`, `g-look`, `g-roll`, `logo-css-wrap`, `logo-sae-wrap`, `on-dark`, `on-light`, `path-title`, `pup-btns`, `sec-actions`, `step-quiz`, `vcard-sub`, `xp-learn`, `cl-bad`, `cl-critical`, `cl-done`, `cl-warn`. | faible | Supprimer après une vérification rapide (recherche dans `src/` des noms construits par gabarit). |
| `app/style.css:494, 527` (`.th-road`, `th-phase-down`) | Révision : 24 animations infinies en même temps sur la grille des règles d'or. Une tourne sur un tracé de taille nulle (`path.th-road`), d'autres sur des groupes à opacité 0 (phases voulues des dessins). | faible | Suspendre les animations hors de l'écran (`IntersectionObserver` qui pose `animation-play-state: paused`). |
| `src/main.js:1117` (`frame`, mode menu) | `this.world.update(dt, null)` (piétons, décor) tourne avant le test `menuCovers`, même quand la 3D est cachée. Coût mesuré négligeable. | faible | Passer `world.update` après le test, ou le geler quand la scène est couverte. |

---

## Ce qui va bien (à garder)

- Écouteurs : tous liés une fois. Ceux des listes reconstruites (`innerHTML`) disparaissent avec les éléments. Aucune croissance après des allers-retours.
- Minuteries : `autoTimer`, `flashT`, `qiTimer` et `gearHintT` sont annulées avant d'être relancées. `step3D` et `need3D` sont retirés une fois la 3D prête.
- Boucle : rien n'est dessiné quand une page opaque couvre la scène (`menuCovers`), ni quand une fenêtre fige la vue (`FROZEN_MODES`), ni en pause de démonstration après environ 1 s. Démonstration en pause quand l'onglet est caché.
- 3D : aucune fuite de géométrie, de texture ou de programme d'une démonstration ou d'un exercice à l'autre. Rendu plafonné à 1920×1080 (`MAX_RENDER_PX`).
- Promesses : `audio.play()`, `fetch` et `requestFullscreen` ont toutes un `.catch`.
- Narration : 323 textes et 323 enregistrements, ni orphelin ni manquant. Version (`?v=`) sur les 3 paquets JS et les 2 feuilles CSS.
- z-index : échelle courte (au plus 2100, pour la télécommande). Pas de surenchère du type 9999.

## Méthode

- Lecture : `CLAUDE.md`, `docs/guide-maison.md` §4-5 et `docs/grilles/technique.md` (depuis `chariot-guide`), puis lecture ciblée de `main.js` (boucle, HUD, démos, historique, onglets), `home3d.js`, `explore.js`, `tour.js`, `narrator.js`, `records.js` et `remote-host.js`.
- Contrôles par script :
  - fonctions de plus de 150 lignes ;
  - méthodes et exportations jamais appelées ;
  - identifiants cherchés en JS mais absents ;
  - identifiants et classes CSS sans usage ;
  - propriétés CSS redéfinies (analyseur maison, même sélecteur dans le même contexte `@media`) ;
  - `!important` et z-index ;
  - images non référencées ;
  - clés de narration et MP3.
- Mesures avec Playwright (Chromium et SwiftShader) sur `python3 -m http.server`, avec un paquet non minifié construit dans le dossier temporaire pour avoir des piles d'appels lisibles :
  - compteurs d'écouteurs et de minuteries injectés ;
  - métriques CDP `LayoutCount` et `RecalcStyleCount` ;
  - comptes de `querySelector`, `getComputedStyle` et `getBoundingClientRect` par image ;
  - `renderer.info` ;
  - `document.getAnimations()` ;
  - balayage `elementFromPoint` pour chercher les éléments invisibles qui reçoivent les clics.
