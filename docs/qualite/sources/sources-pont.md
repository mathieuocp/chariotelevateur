# Sources de référence — Pont roulant (demande 156)

Dépôt lu : /home/user/pontsroulants (commit a997110, 2026-12-12). Lecture seulement.

## (a) Liste prête à afficher

**Sources de référence**

Les textes de cette formation s'appuient sur les sources suivantes. Consultez toujours la version officielle à jour.
Le contenu a été rédigé avec l'aide de l'intelligence artificielle et vérifié par le formateur.

**Lois et règlements du Québec**

- *Loi sur la santé et la sécurité du travail* (LSST), RLRQ, chapitre S-2.1, art. 186.
  https://www.legisquebec.gouv.qc.ca/fr/document/lc/S-2.1
- *Règlement sur la santé et la sécurité du travail* (RSST), RLRQ, chapitre S-2.1, r. 13, art. 254.1 (formation
  des opérateurs de pont roulant) et art. 188.1 à 188.13 (cadenassage).
  https://www.legisquebec.gouv.qc.ca/fr/document/rc/S-2.1,%20r.%2013

**Normes**

- Groupe CSA, CSA B167, *Ponts roulants, portiques, ponts et monorails : inspection, essais, entretien et
  utilisation* (titre repris du README ; édition en vigueur et titre officiel à confirmer). URL : à confirmer
  (https://www.csagroup.org).
- ASME B30.2, *Overhead and Gantry Cranes* (signaux à bras). Édition et URL : à confirmer.
- ASME B30.9, *Slings* (angle limite de 30° avec l'horizontale). Édition et URL : à confirmer.

**CNESST et organismes de prévention**

- CNESST, *Le pont roulant et ses accessoires* (Carrefour SST). Année : à confirmer.
  https://www.cnesst.gouv.qc.ca/sites/default/files/documents/a4_carrefoursst_mcq.pdf
- CNESST, *Gréage et levage – Guide de sécurité*. Année : à confirmer.
  https://www.cnesst.gouv.qc.ca/sites/default/files/documents/guide-greage-levage.pdf
- Centre canadien d'hygiène et de sécurité au travail (CCHST), *Ponts roulants – signaux à bras* (Réponses SST).
  https://www.cchst.ca/oshanswers/safety_haz/materials_handling/signals.html (adresse française exacte à confirmer)
- IRSST, publications sur les appareils de levage et l'élingage. Titres et URL : à confirmer.

**Rapports d'enquête**

- CNESST, rapports d'enquête sur des événements liés aux ponts roulants et à l'élingage (charge qui tombe, levée en
  biais, balancement, rupture d'élingue). Numéros des rapports : à confirmer (aucun numéro EN… dans le dépôt).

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

- Manuels des fabricants de ponts roulants, de palans et d'élingues (étiquette de capacité des élingues). Fabricants
  précis : à confirmer. (Aucun fabricant nommé dans le dépôt ; à retirer si le formateur n'en a pas consulté.)

## (b) Preuves d'usage

| Source | Où (fichier:ligne) |
|---|---|
| LSST art. 186 | `src/data.js:58` (fiche Cadre légal), quiz `src/data.js:211` |
| RSST art. 254.1 | `src/data.js:59`, `src/illustrations.js:95`, `index.html:289` (note de l'accueil), `README.md:11,302`, `CLAUDE.md:115` |
| RSST art. 188.1 à 188.13 | `src/data.js:152` (cadenassage), `README.md:302` |
| CSA B167 | `src/data.js:61,64,144,213`, `src/illustrations.js:104-105`, `index.html:289`, `README.md:303` |
| ASME B30.2, B30.9 | `/home/user/chariotelevateur/docs/qualite/verifs-valeurs-2026-12-12.md:24,83-87` (angle 30°, signal d'arrêt d'urgence) ; textes : `src/data.js:82-83,216-217` |
| CNESST Carrefour SST, guide Gréage et levage | `verifs-valeurs-2026-12-12.md:22-23` ; décision D1 `docs/qualite/decisions.md:8` ; texte « au moins 45°, visez 60° » `src/data.js:79-83` |
| CCHST signaux à bras | `README.md:305`, `verifs-valeurs-2026-12-12.md:85` ; signaux `src/data.js:163-170` |
| IRSST | `README.md:304` |
| Rapports d'enquête CNESST | `src/demos.js:2-3` |
| OQLF, design.quebec.ca, Éducaloi | `docs/qualite/references-oqlf.md` (copie identique à celle du chariot) |
| ASD-STE100 | `src/data.js:3`, `CLAUDE.md` |

Non retenu : CSA Z94.1 (`index.html:78`, dessin du casque ; distracteur du quiz `src/data.js:213`), CSA Z462 et
CSA B335 (distracteurs du quiz seulement).

**Écart à signaler (hors demande 156)** : la décision D6 (`docs/qualite/decisions.md:13`) dit que l'arrêt d'urgence du
pont roulant se fait **d'un bras** (CCHST, ASME B30.2), mais `src/data.js:169` décrit **les deux bras**.

Phrase IA : pictogramme « Créé avec l'IA » · « Vérifié par le formateur », `index.html:289`. Le README (ligne 13)
dit encore « élaboré avec l'aide de l'intelligence artificielle ».

## (c) Emplacement proposé

- Page : `index.html:319-414`, `<section id="tab-help">`, `<h2 class="tab-title">Réglages</h2>` (ligne 321). Même
  structure que le chariot : `<details class="fold set-sec">` : Séance (322, ouverte), Narration et son (340),
  Affichage (352), Aides au simulateur (364), Commandes (372), Avancé (408, `set-adv` : calculateur d'élingage et version).
- **Nouvelle section** : `<details class="fold set-sec set-src"><summary>Sources de référence</summary><div class="set-body">…</div></details>`
  juste avant « Avancé » (avant `index.html:408`). Même gabarit HTML et même classe que le chariot (`src-refs`).
