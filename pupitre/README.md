# Cahier des charges : pupitre de commande physique

**Projet :** poste de conduite réel (volant, pédales, leviers, clé, ceinture) qui remplace la manette Xbox pour piloter le simulateur de chariot élévateur.
**Microcontrôleur retenu :** ESP32-S3, carte Espressif **ESP32-S3-DevKitC-1-N8** (ou -N8R8).
**Version du document :** 1.1, pour le simulateur v1.13.3.
**Destinataire :** la personne responsable de la conception et de la fabrication du pupitre, ainsi que les enseignants et élèves des programmes concernés (soudage, électromécanique, programmation).

> 📌 **À régénérer.** Le PDF `cahier-des-charges-pupitre.pdf` est une photo du document (version 1.1, régénérée le 1er décembre 2026 pour le simulateur v1.13.3). Il faudra le régénérer de nouveau une fois le projet plus avancé : voir [`A_FAIRE.md`](A_FAIRE.md).

> ⚠ **Statut du document.** C'est un document de départ : les dimensions sont indicatives, les prix sont des estimations, et le micrologiciel n'a **pas encore été compilé ni essayé sur une carte réelle**. La première étape du projet est un prototype sur table (§ 10, phase 1) pour tout valider avant la fabrication.

---

## Table des matières
1. [Contexte et objectifs](#1-contexte-et-objectifs)
2. [Livrables](#2-livrables)
3. [Exigences fonctionnelles : les commandes](#3-exigences-fonctionnelles--les-commandes)
4. [Exigences non fonctionnelles](#4-exigences-non-fonctionnelles)
5. [Architecture générale](#5-architecture-générale)
6. [Électronique](#6-électronique)
7. [Mécanique et structure](#7-mécanique-et-structure)
8. [Logiciel : micrologiciel et simulateur](#8-logiciel--micrologiciel-et-simulateur)
9. [Liste des pièces (nomenclature)](#9-liste-des-pièces-nomenclature)
10. [Plan de réalisation et répartition par programme](#10-plan-de-réalisation-et-répartition-par-programme)
11. [Essais et critères d'acceptation](#11-essais-et-critères-dacceptation)
12. [Santé et sécurité](#12-santé-et-sécurité)
13. [Entretien et dépannage](#13-entretien-et-dépannage)

---

## 1. Contexte et objectifs

Le simulateur de chariot élévateur (page web) se conduit actuellement au clavier, à la manette Xbox ou à l'écran tactile. Pour que la formation soit plus réaliste, on veut un **poste de conduite physique** qui reproduit les commandes d'un chariot à contrepoids à cariste assis :

- **Réalisme des gestes :** pied droit sur l'accélérateur et le frein, inverseur de marche, volant avec pommeau, leviers hydrauliques à droite, boucle de ceinture, clé, frein à main.
- **Transfert vers le vrai chariot :** les automatismes appris (boucler la ceinture, serrer le frein, inverseur au neutre…) doivent être **les mêmes** que sur le chariot de l'école.
- **Projet pédagogique multi-programmes :** soudage (châssis), électromécanique (capteurs, câblage), programmation (micrologiciel).

**Principe technique :** l'ESP32-S3 lit les capteurs et se présente à l'ordinateur comme une **manette USB** (HID). Il n'y a aucun pilote à installer. Le simulateur, dans Chrome ou Edge, la reconnaît automatiquement et propose un écran de **calibration** et d'**assignation** des commandes.

## 2. Livrables

| # | Livrable | Responsable suggéré |
|---|----------|---------------------|
| L1 | Plans de fabrication (châssis, colonne de direction, pédalier, leviers, tableau de bord) | Soudage / dessin |
| L2 | Pupitre fabriqué, peint, assemblé | Soudage |
| L3 | Capteurs installés, faisceau de câbles, boîtier électronique | Électromécanique |
| L4 | Micrologiciel ESP32-S3 adapté et documenté (point de départ fourni : `firmware/pupitre_chariot/`) | Programmation |
| L5 | Rapport d'essais (§ 11) et fiche de calibration | Tous |
| L6 | Fiche d'entretien et d'utilisation affichée sur le pupitre | Tous |

Fichiers fournis dans ce dossier :
- `README.md` : ce cahier des charges ;
- `cahier-des-charges-pupitre.pdf` : le même cahier des charges en PDF, prêt à imprimer (avec la liste des pièces et le micrologiciel en annexes) ;
- `liste-des-pieces-pupitre.xlsx` : liste des pièces en **Excel**, avec sous-totaux calculés, résumé du budget (imprévus, TPS, TVQ) et colonnes de suivi d'achat (fournisseur retenu, prix réel, commandé, reçu) ;
- `nomenclature.csv` : la même liste au format texte CSV ;
- `firmware/pupitre_chariot/pupitre_chariot.ino` : **micrologiciel ESP32-S3** (principal) ;
- `firmware/alternative_arduino_leonardo/` : variante pour Arduino Leonardo, si l'école préfère cette carte (non requise).

## 3. Exigences fonctionnelles : les commandes

Disposition calquée sur un chariot à contrepoids à cariste assis. **Mesurer le chariot de l'école** pour ajuster positions et courses.

| Commande | Organe physique | Type de signal | Comportement attendu dans le simulateur |
|---|---|---|---|
| Volant | Volant Ø 33 à 38 cm + pommeau, plusieurs tours de butée à butée | Analogique (potentiomètre 10 tours) | Direction proportionnelle des roues arrière |
| Pédale d'accélérateur | Pédale de **droite**, rappel par ressort | Analogique (capteur Hall) | Vitesse proportionnelle, dans le sens choisi par l'inverseur |
| Pédale de frein | Pédale du **centre**, rappel par ressort | Analogique (capteur Hall) | Freinage proportionnel |
| Pédale d'approche lente | Pédale de **gauche** | Analogique (capteur Hall) | Réduit la traction ; enfoncée à fond = freine |
| Inverseur de marche | Interrupteur 3 positions AV / N / AR (levier sur la colonne) | 2 contacts | AV = marche avant, N = aucune traction, AR = marche arrière |
| Levier de levée | Levier à rappel au centre, pommeau **rouge** | Analogique (capteur Hall) | Tiré = monter, poussé = descendre, vitesse proportionnelle |
| Levier d'inclinaison | Levier à rappel au centre, pommeau **bleu** | Analogique (capteur Hall) | Tiré = inclinaison arrière, poussé = avant |
| Levier auxiliaire (facultatif) | Pommeau vert | — | Non utilisé (prévu pour plus tard) |
| Clé de contact | Interrupteur à clé OFF / ON | Contact maintenu | ON = moteur en marche, OFF = arrêt |
| Ceinture | Boucle avec contact | Contact maintenu | Bouclée = ceinture attachée (contrôlée par le simulateur) |
| Frein de stationnement | Levier à main + microrupteur | Contact maintenu | Levier tiré = frein serré |
| Klaxon | Bouton au centre du volant (ou sur la colonne) | Contact momentané | Klaxon |
| Regarder derrière | Bouton | Momentané | Vue vers l'arrière tant qu'on appuie |
| Caméra | Bouton | Momentané | Change de vue |
| Mode précis | Bouton | Momentané | Mouvements hydrauliques lents |
| Pause / menu | Bouton | Momentané | Pause |
| Navigation | 6 boutons : haut, bas, gauche, droite, valider, retour | Échelle de résistances (1 entrée) | Navigation dans les menus sans souris |

Les contacts maintenus (clé, ceinture, frein à main) sont lus **en état absolu** : le simulateur recopie leur position réelle. Par exemple, l'exercice demande de boucler la ceinture, et l'élève doit vraiment la boucler.

**Commandes qui ne sont pas sur le pupitre.** La retenue de remorque (touche **Q**) et le niveleur de quai (touche **N**) de l'exercice 7 sont des commandes du **poste de quai fixé au mur**, pas du chariot : elles restent au **clavier** (l'enseignant ou l'élève les actionne, comme le cariste qui descend au poste de commande). Les réglages d'affichage (plein écran, taille de l'interface) se font aussi au clavier ou à la souris.

## 4. Exigences non fonctionnelles

| Exigence | Valeur cible |
|---|---|
| Alimentation | Uniquement par le câble USB de l'ordinateur (5 V, < 300 mA). **Aucune tension secteur dans le pupitre.** |
| Logique | 3,3 V (ESP32-S3). Tous les capteurs alimentés en **3,3 V**. |
| Raccordement | Un seul câble USB vers l'ordinateur, sur une prise USB de panneau fixée au boîtier |
| Compatibilité | Windows 10/11, Chrome ou Edge récents ; reconnu comme manette sans pilote |
| Temps de réponse | < 20 ms entre le geste et la réaction à l'écran (lecture à 250 Hz) |
| Stabilité des mesures | Au repos, variation < 1 % de la course (aucun tremblement à l'écran) |
| Robustesse | Usage par des élèves : 10 000 cycles de pédale et de levier sans jeu ni casse ; pédales supportant 100 kg d'appui |
| Stabilité du pupitre | Ne bascule pas quand on monte sur le marchepied ; centre de gravité bas |
| Démontage | Chaque commande se débranche par connecteur (pas de fils soudés directement sur la carte) |
| Ergonomie | Siège réglable ; positions proches du chariot de l'école ; arêtes ébavurées |
| Budget visé | Environ 1 000 à 1 200 $ CA en pièces neuves (nettement moins avec récupération), voir `nomenclature.csv` |
| Encombrement indicatif | ≈ 120 cm (L) × 75 cm (l) × 130 cm (H) |

## 5. Architecture générale

```mermaid
flowchart LR
  subgraph Pupitre
    V[Volant<br/>potentiomètre 10 tours] --> MCU
    P[3 pédales<br/>capteurs Hall] --> MCU
    L[2 leviers<br/>capteurs Hall] --> MCU
    S[Clé · ceinture · frein à main<br/>inverseur · boutons] --> MCU
    N[6 boutons de navigation<br/>échelle de résistances] --> MCU
    MCU[ESP32-S3-DevKitC-1<br/>dans le boîtier]
  end
  MCU -- USB : manette HID --> PC[Ordinateur<br/>navigateur Chrome / Edge]
  PC --> SIM[Simulateur web<br/>API Gamepad]
```

Chaîne de traitement :

1. **Capteur.** Il produit une tension de 0 à 3,3 V, ou bien c'est un contact fermé vers GND.
2. **ESP32-S3.** Il convertit la tension en nombre (ADC 12 bits), puis il filtre et anti-rebondit les signaux.
3. **USB HID.** La carte envoie 6 axes et 16 boutons, 250 fois par seconde au maximum.
4. **Navigateur.** Le simulateur lit la manette. La section **Réglages** du menu (Commandes et réglages → Pupitre de commande physique) sert à vérifier, assigner et étalonner chaque commande.

## 6. Électronique

### 6.1 Choix du microcontrôleur

**ESP32-S3**, carte **Espressif ESP32-S3-DevKitC-1-N8** (ou N8R8). Raisons du choix :

- **USB natif.** La carte se présente comme une manette USB, sans pilote ni logiciel intermédiaire.
- **Assez d'entrées.** Les 10 entrées analogiques de l'ADC1 couvrent les 6 axes et la navigation, et il reste de nombreuses entrées numériques.
- **Coût et disponibilité.** La carte coûte environ 20 $ et se programme dans l'IDE Arduino.
- **Évolution possible :** Wi-Fi et Bluetooth intégrés.

> ⚠ **Ne pas acheter un ESP32 « classique »** (ESP32-WROOM-32, « ESP32 DevKit V1 ») : il n'a **pas d'USB natif** et ne peut pas être une manette USB. Il faut un **ESP32-S3** (ou S2).
> ⚠ **Logique 3,3 V :** ne jamais appliquer 5 V sur une entrée.

La carte DevKitC-1 a **deux prises USB-C** :

- **« UART » :** pour téléverser le micrologiciel.
- **« USB » :** le port natif. C'est **celui-ci** qui est relié à l'ordinateur en utilisation.

### 6.2 Brochage

| Fonction | GPIO | Type | Remarque |
|---|---|---|---|
| Volant | 1 | Analogique | Curseur du potentiomètre 10 tours |
| Accélérateur | 2 | Analogique | Sortie SS49E |
| Frein | 4 | Analogique | Sortie SS49E |
| Approche lente | 5 | Analogique | Sortie SS49E |
| Levier de levée | 6 | Analogique | Sortie SS49E |
| Levier d'inclinaison | 7 | Analogique | Sortie SS49E |
| Navigation (6 boutons) | 8 | Analogique | Échelle de résistances (§ 6.4) |
| Inverseur AV | 11 | Numérique | Contact vers GND |
| Inverseur AR | 12 | Numérique | Contact vers GND |
| Klaxon | 13 | Numérique | Contact vers GND (passe par la bague collectrice si au volant) |
| Frein de stationnement | 14 | Numérique | Microrupteur fermé quand le levier est tiré |
| Ceinture | 15 | Numérique | Contact de boucle fermé quand bouclée |
| Clé de contact | 16 | Numérique | Fermé en position ON |
| Regarder derrière | 17 | Numérique | |
| Caméra | 18 | Numérique | |
| Mode précis | 21 | Numérique | |
| Pause | 39 | Numérique | |
| DEL témoin (facultative) | 40 | Sortie | 220 Ω en série |
| Alimentation des capteurs | 3V3 / GND | — | Une seule paire de bornes, distribuée en étoile |
| **À ne pas utiliser** | 0, 3, 45, 46, 19, 20, 26 à 37, 38, 48 | — | Démarrage, USB, mémoire flash / PSRAM, DEL RGB |
| Libres pour évolutions | 9, 10 (analogiques), 41, 42, 47 | — | Levier auxiliaire, contact de siège… |

### 6.3 Raccordement des capteurs et des contacts

**Capteur à effet Hall SS49E (pédales, leviers).** Il a 3 pattes ; face imprimée vers soi, de gauche à droite : **VCC – GND – sortie**.
```
3V3 ──────────── VCC (SS49E)
GND ──────────── GND (SS49E)
GPIO ──┬──────── SORTIE (SS49E)
       └─┤100 nF├─ GND      (condensateur au plus près de l'ESP32)
```
- Le SS49E accepte 2,7 à 6,5 V. En 3,3 V, sa sortie est d'environ **1,65 V sans champ magnétique**, puis monte ou descend selon le pôle de l'aimant.
- **Pédales :** l'aimant, collé sur le bras de la pédale, s'approche du capteur quand on enfonce. Viser un écart d'environ 3 mm (enfoncée) à 15 mm (relâchée). La tension varie de façon régulière.
- **Leviers à rappel au centre :** l'aimant est fixé au levier, **ses pôles alignés dans le sens du déplacement**, et passe devant le capteur. Au centre, la sortie est d'environ 1,65 V ; elle monte d'un côté et descend de l'autre.
- **Sens et plage :** la courbe n'a pas besoin d'être parfaite. Le sens (inversé ou non) et la plage se règlent par la **calibration** dans le simulateur.

**Potentiomètre 10 tours (volant).** Le potentiomètre Bourns 3590S a 3 cosses, repérées 1 – 2 (curseur) – 3 :
```
3V3 ── cosse 1     cosse 2 (curseur) ──┬── GPIO 1
GND ── cosse 3                         └─┤100 nF├─ GND
```
Si le volant agit à l'envers, inverser les cosses 1 et 3, ou cliquer sur « ⇄ » dans le simulateur.

**Contacts (boutons, clé, boucle, microrupteurs).** Chaque contact se branche entre son GPIO et GND. La résistance de rappel interne est activée par le code : il n'y a aucune résistance à ajouter.
```
GPIO ──── contact (NO) ──── GND
```
**Inverseur 3 positions (ON-OFF-ON).** La borne commune (centre) va à GND, une extrémité au GPIO 11 (AV) et l'autre au GPIO 12 (AR). En position centrale, aucun des deux n'est fermé : c'est le neutre.

### 6.4 Échelle de résistances de navigation (6 boutons sur une entrée)

Cette technique fait lire 6 boutons par une seule entrée analogique. Chaque bouton tire l'entrée vers GND à travers une résistance différente : la tension mesurée identifie le bouton.
```
3V3 ──┤10 kΩ├──┬───────────────────────────────► GPIO 8
               ├── [VALIDER] ───────────── GND        0 V
               ├── [HAUT]    ──┤1 kΩ ├──── GND     ≈ 0,30 V
               ├── [BAS]     ──┤2,2 kΩ├─── GND     ≈ 0,60 V
               ├── [GAUCHE]  ──┤3,9 kΩ├─── GND     ≈ 0,93 V
               ├── [DROITE]  ──┤6,8 kΩ├─── GND     ≈ 1,34 V
               └── [RETOUR]  ──┤15 kΩ├──── GND     ≈ 1,98 V
                                         (aucun)   3,3 V
```
- Utiliser des résistances à **1 %**.
- Monter l'échelle sur une petite plaque à pastilles, près des boutons.
- Si deux boutons sont enfoncés en même temps, c'est celui de plus faible résistance qui l'emporte (comportement normal).

### 6.5 Câblage, connecteurs, boîtier

- **Câbles des capteurs :** câble blindé à 3 conducteurs 22 AWG. Le blindage est relié à GND **uniquement côté ESP32**.
- **Couleurs imposées :**

  | Couleur | Rôle |
  |---|---|
  | Rouge | 3,3 V |
  | Noir | GND |
  | Jaune | Signal analogique |
  | Vert | Contact |
  | Blanc | Navigation |

- **Connecteurs débrochables** (JST-XH 3 broches ou bornier enfichable) à chaque commande. L'ESP32 est monté sur une carte d'extension à borniers à vis : **aucun fil soudé directement sur la carte**.
- **Boîtier électronique** en ABS, d'environ 150 × 100 × 60 mm, fixé sous le tableau de bord :
  - l'ESP32 sur entretoises M3 ;
  - les câbles entrent par presse-étoupes ;
  - un serre-câble sur chaque câble.
- **Prise USB :** USB-B de panneau sur le boîtier, avec une rallonge courte vers le port « USB » natif de la carte. Le câble de l'ordinateur ne tire jamais sur la carte.
- **Klaxon au centre du volant :** le volant fait plusieurs tours, il faut donc une **bague collectrice** (slip ring à 6 fils, Adafruit 736) dans la colonne. Solution plus simple : mettre le klaxon sur la colonne ou au tableau de bord.
- **Repérage :** gaines thermorétractables et embouts (ferrules) ; chaque fil est identifié aux deux bouts (ex. : « A2-ACCÉL »).

## 7. Mécanique et structure

Toutes les dimensions sont **indicatives** : les relever sur le chariot de l'école, puis prévoir des **trous oblongs** pour pouvoir ajuster.

### 7.1 Châssis (soudage)
- **Cadre :** tube carré 1 po × 1 po, calibre 14, soudé (MIG). Base d'environ 120 × 75 cm sur 4 patins de nivellement ou 4 roulettes à frein.
- **Plancher :** contreplaqué de 19 mm ou tôle à motif, avec antidérapant. **Marchepied** à gauche, avec poignée sur le montant avant (règle des 3 points d'appui).
- **Siège :** rehausse soudée portant un siège de tracteur ou de chariot avec glissière. Hauteur d'assise d'environ 45 cm au-dessus du plancher, à ajuster.
- **Protections :** angles arrondis, ébavurage complet, peinture antirouille puis jaune sécurité.
- **Facultatif :** montants et toit simulant le protège-conducteur. Les garder **légers** (tube mince) et solidement contreventés. Ce n'est **pas** une structure de protection réelle.

### 7.2 Pédalier (soudage et usinage)
- **Trois pédales**, de gauche à droite : approche lente, frein, accélérateur. Leurs plaques sont en tôle pliée.
- **Pivots :** boulons à épaulement de 3/8 po dans des **bagues en bronze** (aucun jeu latéral).
- **Rappel :** ressort de traction, avec une butée haute et une butée basse en acier. Course d'environ 25 à 30° ; l'accélérateur est plus souple que le frein.
- **Capteur :** aimant collé (époxy) sur le bras, capteur SS49E sur une plaquette fixée au bâti. Le capteur est protégé des chocs et de la poussière (cache).

### 7.3 Colonne de direction
- **Guidage :** arbre de 20 mm dans **deux paliers à semelle UCFL204** fixés dans un tube-gaine. Inclinaison d'environ 30 à 40° par rapport à l'horizontale, à relever sur le chariot réel.
- **Capteur :** le volant (avec pommeau) entraîne directement le **potentiomètre 10 tours** par un accouplement à mâchoires (alésages 20 mm et 1/4 po).
- **Butée mécanique obligatoire.** Un écrou se déplace sur une tige filetée entraînée par l'arbre et bute aux deux extrémités : le volant s'arrête **avant** la butée interne du potentiomètre, qui casserait sinon. Régler le nombre de tours de butée à butée comme sur le chariot réel (souvent 3 à 5 tours), en restant sous 10 tours, et centrer la plage au milieu de la course du potentiomètre.
- **Friction réglable** (rondelle de feutre et ressort) : le volant ne revient pas seul au centre, comme sur un vrai chariot.
- **Inverseur de marche :** fixé à gauche sous le volant.

### 7.4 Leviers hydrauliques (à droite du siège)
- **Deux leviers**, plus un troisième facultatif, sur un pivot commun ou sur des pivots séparés. Ils sont **ramenés au centre** par deux ressorts de compression opposés, avec un léger cran au neutre si possible.
- Course d'environ ±20°. Pommeaux rouge (levée) et bleu (inclinaison).
- **Capteur :** aimant sur le levier, capteur SS49E fixe (§ 6.3).

### 7.5 Tableau de bord
- Tôle pliée ou aluminium de 3 mm, avec perçages de 22 mm et 16 mm pour les boutons, et de 19 mm pour la clé.
- On y trouve : clé, DEL témoin, boutons « Arrière », « Caméra », « Précis », « Pause », et le pavé de navigation.
- **Étiquettes gravées** pour chaque commande. Le boîtier électronique est fixé en dessous, accessible par une trappe.

### 7.6 Ceinture et frein de stationnement
- **Ceinture ventrale :** fixée au siège ou au châssis. Prendre une boucle à contact intégré, ou une boucle ordinaire avec un microrupteur actionné par la languette.
- **Frein de stationnement :** levier à main (à cliquet si possible), avec un microrupteur fermé quand le levier est tiré.

### 7.7 Visserie
- Sous-ensembles **boulonnés** au châssis (boulons 1/4-20 et 5/16-18, écrous nylock), pour pouvoir les démonter et réparer.
- Vis M3 et M4 inox pour les plaquettes de capteurs et les microrupteurs.
- Rivets aveugles ou vis à tôle pour les caches.

## 8. Logiciel : micrologiciel et simulateur

### 8.1 Micrologiciel ESP32-S3

Le fichier est `firmware/pupitre_chariot/pupitre_chariot.ino`. Il est entièrement commenté en français et ne demande **aucune bibliothèque externe**.

**Installation :**
1. Installer l'IDE Arduino 2.x.
2. Dans **Préférences**, ajouter l'URL du gestionnaire de cartes : `https://espressif.github.io/arduino-esp32/package_esp32_index.json`.
3. Dans le **Gestionnaire de cartes**, installer « esp32 » d'Espressif, version 3.0 ou plus récente.
4. Choisir la carte **ESP32S3 Dev Module**.
5. Régler **USB Mode** sur **USB-OTG (TinyUSB)**. C'est obligatoire : le code refuse de compiler sinon.
6. Régler **USB CDC On Boot** sur **Enabled**.
7. Brancher sur le port **UART** de la carte et téléverser.
   - Si ça échoue : maintenir **BOOT**, appuyer sur **RST**, relâcher **BOOT**, puis téléverser de nouveau.
8. Brancher l'ordinateur sur le port **USB** (natif). Windows affiche un nouveau périphérique « Pupitre chariot CFP ».

**Ce que fait le code :**
- **Lecture :** 250 lectures par seconde.
- **Axes :** moyenne de 8 mesures puis filtre, pour supprimer le bruit de l'ADC.
- **Contacts :** anti-rebond de 10 ms.
- **Navigation :** décodage de l'échelle de résistances en millivolts.
- **Envoi :** 6 axes (-127 à 127) et 16 boutons. L'état est envoyé à chaque changement et au moins toutes les 50 ms.
- **DEL témoin :** clignote lentement quand tout fonctionne.

**Mise au point :** mettre `#define DEBUG 1`. Le Moniteur série (115 200 bauds) affiche alors les valeurs de tous les axes, la tension de navigation et l'état des boutons.

### 8.2 Configuration dans le simulateur

Menu principal, section **Réglages** (barre de gauche), rubrique **Pupitre de commande physique** :
1. **Détection.** Brancher le pupitre puis appuyer sur un de ses boutons ; le navigateur l'exige avant de signaler une manette. Le message « ✔ Pupitre détecté : Pupitre chariot CFP… » s'affiche.
2. **Moniteur en direct.** Chaque fonction affiche sa valeur (barre et pourcentage) et l'état de chaque bouton.
3. **Assignation.** Si une commande ne correspond pas, cliquer sur « Assigner » puis bouger la commande : l'axe ou le bouton est détecté automatiquement.
   - L'ordre des axes peut varier selon le système d'exploitation. **Vérifier chaque axe au moniteur** avant la première utilisation.
4. **Étalonnage.**
   - Commandes au repos (pédales relâchées, leviers au centre, volant droit), cliquer sur « Étalonner les axes ».
   - Bouger chaque commande à fond dans tous les sens, puis cliquer sur « Terminer ».
   - Le sens des pédales est détecté automatiquement ; « ⇄ » inverse un axe à la main.
5. **Sauvegarde.** « Exporter la configuration » produit un fichier `.json`. Il sert à réinstaller le pupitre sur un autre poste avec « Importer ».

**Comportement pendant la conduite :**

| Commande | Effet dans le simulateur |
|---|---|
| Inverseur et accélérateur | Traction (en neutre, aucune traction ; un message le rappelle) |
| Clé, ceinture, frein à main | Recopiés tels quels |
| Commandes du tableau de bord | Toujours actives |
| Pavé de navigation | Remplace la souris dans les menus : les flèches déplacent la sélection vers le bouton voisin (sections de la barre de gauche, cartes, réponses des quiz), valider l'active, retour revient en arrière |

Le HUD affiche la position de l'inverseur (AV / N / AR). Le clavier reste utilisable en parallèle, par exemple pour l'instructeur.

## 9. Liste des pièces (nomenclature)

La liste détaillée est dans [`liste-des-pieces-pupitre.xlsx`](liste-des-pieces-pupitre.xlsx) (Excel, avec budget taxes incluses et suivi des achats) et dans [`nomenclature.csv`](nomenclature.csv). Elle donne pour chaque pièce : référence, quantité, numéro de pièce, prix estimé et fournisseurs. Principales pièces :

| Réf | Pièce | Qté |
|---|---|---|
| E1 | **ESP32-S3-DevKitC-1-N8** (1 + 1 de rechange) | 2 |
| E2 | Carte d'extension à borniers à vis pour DevKitC-1 | 1 |
| E3 | Potentiomètre 10 tours 10 kΩ **Bourns 3590S-2-103L** | 1 |
| E4 / E5 | Capteurs Hall **SS49E** et aimants néodyme 10 × 3 mm | 8 / 10 |
| E6 / E7 | Résistances 1 % (échelle de navigation) et condensateurs 100 nF | 1 lot |
| E9 | Bague collectrice 6 fils (si klaxon au volant) | 1 |
| C1 – C10 | Volant, pommeau, inverseur 3 positions, interrupteur à clé, ceinture avec contact, microrupteurs, boutons 22 mm et 16 mm, siège, pommeaux | — |
| M1 – M11 | Tube carré 1 po calibre 14, arbre de 20 mm, paliers UCFL204, accouplement, tôle, pivots, ressorts, plancher, patins | — |
| B1 – B5 | Boîtier ABS, prise USB de panneau, câble USB 3 m, presse-étoupes, entretoises | — |
| W1 – W5 | Câble blindé 3 × 22 AWG, fils de couleur, connecteurs JST-XH, gaines, embouts | — |
| F1 – F3 | Boulons, écrous nylock, rondelles, vis M3 / M4, rivets | — |

**Budget estimé : environ 1 000 à 1 200 $ CA** en pièces neuves (somme des lignes de `nomenclature.csv`). Le coût baisse beaucoup si l'on récupère un volant et un siège de chariot ou de tracteur. Les prix sont indicatifs et doivent être vérifiés auprès des fournisseurs.

**Outillage nécessaire (atelier) :**
- soudeuse MIG, scie à ruban, perceuse à colonne, emporte-pièces de 16 et 22 mm ;
- plieuse, taraudage ;
- fer à souder, multimètre, pince à sertir JST, pistolet thermique ;
- ordinateur avec l'IDE Arduino.

## 10. Plan de réalisation et répartition par programme

| Phase | Contenu | Programme | Durée indicative |
|---|---|---|---|
| 0 | Relevés sur le chariot de l'école (positions, courses, tours de volant) et esquisses | Tous | 1 semaine |
| 1 | **Prototype sur table** : ESP32-S3, 1 potentiomètre, 1 capteur Hall avec aimant, 3 boutons et l'échelle de navigation sur plaque d'essai. Téléverser, vérifier la détection et le moniteur du simulateur. | Programmation, électromécanique | 1 semaine |
| 2 | Plans de fabrication et liste de débit | Soudage / dessin | 1 à 2 semaines |
| 3 | Châssis, colonne de direction, pédalier, leviers, tableau de bord | Soudage | 3 à 4 semaines |
| 4 | Pose des capteurs, faisceau de câbles, boîtier | Électromécanique | 2 semaines |
| 5 | Intégration, calibration, réglage des ressorts et de la friction | Tous | 1 semaine |
| 6 | Essais d'acceptation (§ 11), finition, étiquetage, fiche d'entretien | Tous | 1 semaine |

Ce projet peut servir de **projet intégrateur** : chaque programme évalue ses propres compétences, par exemple lecture de plans, soudage, câblage selon un schéma, programmation d'un microcontrôleur et essais.

## 11. Essais et critères d'acceptation

| # | Essai | Critère |
|---|---|---|
| T1 | Branchement sur un poste Windows neuf | Reconnu comme manette « Pupitre chariot CFP » sans installer de pilote |
| T2 | Moniteur du simulateur, commandes au repos | Pédales à 0 % ; volant et leviers à 0,00 ± 0,02 ; aucune valeur qui tremble |
| T3 | Course complète de chaque pédale | 0 % → 100 %, progression continue sans saut |
| T4 | Volant de butée à butée | -1 → +1, sans atteindre la butée interne du potentiomètre |
| T5 | Leviers | Retour au centre seuls ; ±1 aux extrémités |
| T6 | Chaque bouton et interrupteur (16) | Témoin allumé dans le moniteur, sans rebond ni bouton fantôme |
| T7 | Navigation | Les 6 boutons reconnus ; parcours complet du menu jusqu'au lancement d'un exercice sans souris |
| T8 | Exercice 1 complet au pupitre | Démarrage (ceinture, clé, klaxon, frein), circulation et stationnement réussis |
| T9 | Endurance | 1 000 appuis sur chaque pédale et 1 000 cycles de chaque levier, sans jeu ni dérive de la calibration |
| T10 | Mécanique | Pédale chargée à 100 kg sans déformation ; pupitre stable quand on monte et descend |
| T11 | Sécurité | Aucune arête vive, aucun point de pincement accessible, câbles protégés et attachés |

## 12. Santé et sécurité

**Fabrication :**
- Procédures d'atelier pour le soudage : ÉPI, ventilation, permis de travail à chaud.
- Prudence au meulage et au pliage, et ébavurage de toutes les pièces.

**Électricité :**
- Très basse tension (5 V USB), sans danger électrique pour l'utilisateur.
- **Aucun branchement au secteur dans le pupitre.**
- Respecter la limite de 3,3 V sur les entrées de l'ESP32.

**Aimants néodyme :**
- Risque de pincement entre deux aimants.
- Tenir loin des stimulateurs cardiaques, et hors de portée des enfants (danger en cas d'ingestion).

**Utilisation :**
- Monter et descendre par le marchepied, en gardant 3 points d'appui.
- Le pupitre est stable et freiné : roulettes bloquées ou patins.
- Aucune pièce mobile accessible (ressorts, butée du volant) : prévoir des caches.

**Hygiène :** désinfecter régulièrement le volant et les pommeaux.

## 13. Entretien et dépannage

| Problème | Vérification |
|---|---|
| Pupitre non détecté | Câble branché sur le port **USB natif** (pas « UART ») ; appuyer sur un bouton du pupitre ; essayer Chrome ou Edge ; DEL témoin clignote-t-elle ? |
| Le code ne compile pas | « USB Mode » doit être « USB-OTG (TinyUSB) » ; paquet esp32 version 3.x ; carte « ESP32S3 Dev Module » |
| Un axe est inversé ou décalé | Refaire la calibration ; bouton « ⇄ » ; vérifier que l'aimant n'a pas bougé |
| Une commande agit sur la mauvaise fonction | « Assigner » dans le moniteur |
| Valeur qui tremble | Condensateur de 100 nF au pied du GPIO ; blindage relié à GND d'un seul côté ; câble éloigné des moteurs et néons |
| Bouton de navigation erroné | Mesurer la tension au GPIO 8 (`DEBUG 1`) ; vérifier les résistances à 1 % |
| Volant qui force en butée | Régler l'écrou de butée ; recentrer le potentiomètre |

**Entretien mensuel :**
- serrage des pivots, graissage léger des pivots (pas des capteurs) ;
- état des ressorts et des câbles ;
- contrôle de la calibration avec le moniteur.

**Une fois par année :** vérifier l'usure des bagues et des ressorts, et reprendre la calibration.
