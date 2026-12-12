# Sources de référence — Chargeur sur roues (demande 156)

Dépôt lu : /home/user/chargeursurroues (commit 68028b9, 2026-12-12). Lecture seulement.

## (a) Liste prête à afficher

**Sources de référence**

Les textes de cette formation s'appuient sur les sources suivantes. Consultez toujours la version officielle à jour.
Le contenu a été rédigé avec l'aide de l'intelligence artificielle et vérifié par le formateur.

**Lois et règlements du Québec**

- *Loi sur la santé et la sécurité du travail* (LSST), RLRQ, chapitre S-2.1, art. 49, 51 et 186.
  https://www.legisquebec.gouv.qc.ca/fr/document/lc/S-2.1
- *Règlement sur la santé et la sécurité du travail* (RSST), RLRQ, chapitre S-2.1, r. 13, art. 188.1 à 188.13
  (cadenassage). https://www.legisquebec.gouv.qc.ca/fr/document/rc/S-2.1,%20r.%2013
- *Code de sécurité pour les travaux de construction* (CSTC), RLRQ, chapitre S-2.1, r. 4, art. 5.2.1 (distances des
  lignes électriques). https://www.legisquebec.gouv.qc.ca/fr/document/rc/S-2.1,%20r.%204

**Normes**

- ISO 3471, *Engins de terrassement — Structures de protection au retournement (ROPS)*. Édition et titre officiel : à confirmer.
- ISO 3449, *Engins de terrassement — Structures de protection contre les chutes d'objets (FOPS)*. Édition et titre officiel : à confirmer.
- ISO 14397-1, *Engins de terrassement — Chargeuses et chargeuses-pelleteuses — Partie 1 : calcul de la charge
  nominale et méthode d'essai pour vérifier la charge de basculement calculée*. Édition : à confirmer.
- EN 474-3, *Engins de terrassement — Sécurité — Partie 3 : prescriptions applicables aux chargeuses*. Édition : à confirmer.
- ISO 6405, *Engins de terrassement — Symboles pour les commandes de l'opérateur et autres indications*. Édition et parties : à confirmer.
- ISO 3864-2, *Symboles graphiques — Couleurs de sécurité et signaux de sécurité — Partie 2 : principes de conception
  pour l'étiquetage de sécurité des produits*, et ANSI Z535.4, *Product Safety Signs and Labels* (mots-indicateurs).
  Éditions : à confirmer.
- (Facultatif) ISO 7546 et SAE J742 (capacité des godets). Éditions : à confirmer.
- URL des normes : à confirmer (catalogues https://www.iso.org, https://www.ansi.org, https://www.sae.org).

**CNESST et organismes de prévention**

- Hydro-Québec, consignes de sécurité près du réseau électrique (conduite à tenir après un contact avec une ligne).
  Titre et URL exacts : à confirmer (https://www.hydroquebec.com).
- Info-Excavation, localisation des réseaux souterrains avant de creuser. URL : à confirmer (https://www.info-ex.com).
- Aucune publication de la CNESST n'est citée dans le dépôt (seulement la CNESST comme organisme) : à confirmer avec le formateur.

**Rapports d'enquête**

- Aucun rapport d'enquête cité dans le dépôt. Groupe à omettre à l'écran, sauf ajout par le formateur.

**Langue française et rédaction**

- OQLF, *Banque de dépannage linguistique* et *Grand dictionnaire terminologique*, Vitrine linguistique. Consultés le
  12 décembre 2026. https://vitrinelinguistique.oqlf.gouv.qc.ca
- Gouvernement du Québec, Système de design gouvernemental, *Langage clair et simple*. Consulté le 12 décembre 2026.
  https://design.quebec.ca/contenu/principes-redaction/langage-clair-simple
- Éducaloi, *La communication claire* (aide-mémoire), 2024.
  https://educaloi.qc.ca/wp-content/uploads/aide-memoire_cdd_fr_interactif_final.pdf
- ASD, *ASD-STE100 Simplified Technical English* (règles transposées au français). Édition : à confirmer.
  https://asd-ste100.org
- (Facultatif) *Charte de la langue française*, RLRQ, chapitre C-11. https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-11
- (Facultatif) Druide informatique, *Antidote*, guide d'utilisation. https://www.antidote.info

**Autres (fabricants)**

- Manuels d'opérateur et fiches techniques types de chargeurs sur roues de 15 à 20 t (charge de basculement,
  symboles, support de bras, accessoires homologués). Fabricants précis : à confirmer.
- Plan des sujets : présentation PowerPoint du formateur (plan seulement, pas une source de contenu : `src/data.js:4`).

## (b) Preuves d'usage

| Source | Où (fichier:ligne) |
|---|---|
| LSST art. 186, 51, 49 | `src/data.js:72,73,76`, quiz `src/data.js:451-452`, `index.html:140`, `README.md:13,132` |
| RSST art. 188.1 à 188.13 | `src/data.js:215`, `README.md:133` |
| CSTC art. 5.2.1 | `src/data.js:164,459`, `README.md:134`, `CLAUDE.md:61-63` |
| ISO 3471, ISO 3449 | `src/data.js:130-131,457`, `README.md:135-136` |
| ISO 14397-1, EN 474-3 | `src/data.js:421-423,482`, `src/sim-balance.js:7`, `src/sim-physics.js:39`, `README.md:23,137` |
| ISO 6405 | `src/main.js:674` (note des symboles), `README.md:137-138` |
| ISO 3864-2, ANSI Z535.4 | `src/data.js:82`, `README.md:139` |
| ISO 7546, SAE J742 | `src/loader.js:464` (commentaire de code seulement) |
| Hydro-Québec | `src/data.js:167,169,460`, `README.md:140` |
| Info-Excavation | `src/data.js:166`, `README.md:142` |
| Fabricants | `src/data.js:5-6,216,219,288,298,363,413`, `src/main.js:674,728`, `README.md:141` |
| OQLF, design.quebec.ca, Éducaloi | `docs/qualite/references-oqlf.md` (version propre au dépôt ; source commune : celle du chariot) |
| ASD-STE100 | `src/data.js:3` |

Non retenu : CSA Z94.1 (`src/hardhat.js:3`, modèle 3D).

Phrase IA : la note de l'accueil (`index.html:140`) dit « Ce document de formation a été rédigé avec l'aide de
l'intelligence artificielle. » Le pictogramme « Créé avec l'IA · Vérifié par le formateur » du chariot n'y est pas encore.

## (c) Emplacement proposé

- Ici, pas de page « Réglages » en sections : `index.html:177-232`, `<section id="tab-help">`, titre
  `<h2 class="tab-title">Outils du formateur</h2>` (ligne 179). Contenu : `.tools-top` (Mode d'utilisation, Narration),
  `<details class="fold">Guide de séance</details>` (191-203), puis `.help-grid` (commandes à gauche ; `<h3>Réglages</h3>`
  à droite, ligne 217 environ : taille, vitesse, qualité, inspection).
- **Proposition** : `<details class="fold src-fold"><summary>Sources de référence</summary>…</details>` juste après le
  Guide de séance (après `index.html:203`, avant `<div class="help-grid">`), comme la section « Références » du
  camion-grue. Si le chargeur passe plus tard aux sections repliables du chariot (demande 135), la déplacer avant « Avancé ».
