# Sources de référence — Chariot élévateur (demande 156)

Dépôt lu : /home/user/chariotelevateur (commit 55095f1, 2026-12-12). Lecture seulement.

## (a) Liste prête à afficher

**Sources de référence**

Les textes de cette formation s'appuient sur les sources suivantes. Consultez toujours la version officielle à jour.
Le contenu a été rédigé avec l'aide de l'intelligence artificielle et vérifié par le formateur.

**Lois et règlements du Québec**

- *Loi sur la santé et la sécurité du travail* (LSST), RLRQ, chapitre S-2.1, art. 49, 51 et 186.
  https://www.legisquebec.gouv.qc.ca/fr/document/lc/S-2.1
- *Règlement sur la santé et la sécurité du travail* (RSST), RLRQ, chapitre S-2.1, r. 13, art. 256 à 256.3
  (chariots élévateurs : retenue, âge, formation). https://www.legisquebec.gouv.qc.ca/fr/document/rc/S-2.1,%20r.%2013
- *Code de sécurité pour les travaux de construction* (CSTC), RLRQ, chapitre S-2.1, r. 4, art. 2.15.10 (âge sur un
  chantier ; numéro d'article à confirmer). https://www.legisquebec.gouv.qc.ca/fr/document/rc/S-2.1,%20r.%204

**Normes**

- Groupe CSA, CSA B335-15, *Norme de sécurité pour les chariots élévateurs*, 2015 (titre français et édition en
  vigueur à confirmer). URL : à confirmer (boutique du Groupe CSA, https://www.csagroup.org).
- Groupe CSA, CSA B149.2, *Code sur le stockage et la manipulation du propane*, et NFPA 58, *Liquefied Petroleum Gas
  Code* (propane). Éditions et URL : à confirmer.
- ANSI/ITSDF B56.1, *Safety Standard for Low Lift and High Lift Trucks* (rallonges de fourches). Édition et URL :
  à confirmer.

**CNESST et organismes de prévention**

- CNESST, *Pour ne rien oublier concernant la sécurité des chariots élévateurs* (brochure).
  https://www.cnesst.gouv.qc.ca/sites/default/files/publications/securite-des-chariots-elevateurs.pdf
  (année à confirmer ; le code DC200-16148 cité dans le code source est peut-être cette brochure : à confirmer).
- CNESST, *Le chariot élévateur* (dépliant, DC600-202-144). URL et année : à confirmer.
- CNESST, *Transpalette motorisé à main* (fiche de prévention).
  https://www.cnesst.gouv.qc.ca/fr/prevention-securite/identifier-corriger-risques/liste-informations-prevention/transpalette-motorise-main
- IRSST, publication sur le dispositif de retenue des chariots élévateurs (2008). Titre et URL : à confirmer.
- Associations sectorielles paritaires (ASP) du Québec : grilles d'évaluation pratique des caristes. Titres : à confirmer.

**Rapports d'enquête**

- CNESST, rapports d'enquête sur des événements liés aux chariots élévateurs (source des six situations de la
  section Prévention). Numéros des rapports : à confirmer (aucun numéro EN… n'est inscrit dans le dépôt du chariot).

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

**Autres**

- Fiches techniques et guides des fabricants de chariots élévateurs (vitesse, accessoires, rallonges : 150 % / 60 %).
  Fabricants précis : à confirmer.
- (Facultatif, référentiels étrangers consultés pour l'ordre des manœuvres) CACES R489 (France, INRS/Assurance
  Maladie) et RTITB (Royaume-Uni). Titres exacts et URL : à confirmer.

## (b) Preuves d'usage

| Source | Où (fichier:ligne) |
|---|---|
| LSST art. 186 | `src/data.js:86` (quiz), `src/data.js:189` (fiche Cadre légal) |
| LSST art. 49 et 51 | `src/data.js:193` ; à confirmer selon `src/data.js:6-7` |
| RSST art. 256 à 256.3 (S-2.1, r. 13) | `src/data.js:2` ; 256.1 : `src/data.js:92,192`, `src/parts.js:80`, `src/rules.js:7`, `src/illustrations.js:125` ; 256.2 : `src/data.js:140,191` ; 256.3 : `src/data.js:89,190`, `index.html:363`, `README.md:6` |
| CSTC art. 2.15.10 | `src/data.js:140,191` ; « à confirmer » écrit dans `src/data.js:7` et `docs/qualite/verifs-valeurs-2026-12-12.md:41-44` (numéro d'article non relevé) |
| CSA B335(-15) | `src/data.js:2,195,198`, `src/main.js:1642`, `src/illustrations.js:137-143`, `index.html:363`, `README.md:6` |
| CSA B149.2 / NFPA 58 | `src/procedures.js:5` (propane : `src/data.js:29,69-77,252-261`) |
| ANSI B56.1 | `docs/contenu-formation.md:935` (règle 150 % / 60 % des rallonges, `src/procedures.js:105`) |
| CNESST « Sécurité des chariots élévateurs » (DC200-16148) | `src/data.js:3` |
| CNESST brochure, dépliant DC600, fiche transpalette, IRSST 2008 | `docs/qualite/verifs-valeurs-2026-12-12.md:34-58` (vérification de l'âge, de la formation, de la retenue) |
| Rapports d'enquête CNESST | `src/demos.js:5`, `index.html:370` (« situations documentées par la CNESST »), `README.md:139` |
| ASP, CACES R489, RTITB | `src/exercises.js:432`, `README.md:54` |
| Fabricants | `src/forklift.js:64`, `src/procedures.js:5-6,105`, `README.md:97` |
| OQLF, design.quebec.ca, Éducaloi, Antidote | `docs/qualite/references-oqlf.md:7-86` ; typographie OQLF : `src/typo.js:1`, `src/course.js:142` |
| ASD-STE100 | `src/data.js:8`, `.claude/skills/ste100-writer/SKILL.md` |
| Charte (Loi 101) | `CLAUDE.md`, section « Ton et rédaction » |

Non retenu dans la liste (pas une source de texte) : CSA Z94.1 (`src/hardhat.js:3`, modèle 3D du casque) ;
Gagné et Merrill (`README.md:39`, pédagogie) ; relectures Gemini et Perplexity (`docs/relectures`).

Phrase IA : pictogramme « Créé avec l'IA » · « Vérifié par le formateur », `index.html:363` (demandes 137 à 142).

## (c) Emplacement proposé

- Page : `index.html:401-529`, `<section id="tab-help">`, titre `<h2 class="tab-title">Réglages</h2>` (ligne 403).
  Ouverte par le bouton ⚙ `data-goto="help"` (ligne 327) et, sur téléphone, « Réglages et aide » (ligne 710).
- Structure actuelle (demande 135) : six `<details class="fold set-sec">` repliables avec `<div class="set-body">` :
  Séance (404, ouverte), Narration et son (428), Affichage (442), Aides à la conduite (456), Commandes (468), Avancé
  (517, classe `set-adv`, contient aussi les Nouveautés de la version). Styles : `app/style.css:4746-4759`.
- **Nouvelle section** : un septième `<details class="fold set-sec set-src"><summary>Sources de référence</summary><div class="set-body">…</div></details>`
  entre « Commandes » et « Avancé » (juste avant `index.html:517`), pour garder « Avancé » en dernier.
  Contenu : phrase d'en-tête, phrase IA, puis un `<h3>` par groupe et une `<ul class="src-refs">` (liens `target="_blank" rel="noopener"`).
- Narration : rien à lire (section de référence) ; les sigles entre parenthèses sont déjà ignorés par `forVoice`.
- Après l'intégration : `npm run textes`, test `debordements` (liens longs à 1366 × 768 à 150 %), trois apparences.
