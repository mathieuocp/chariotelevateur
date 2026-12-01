# À faire : régénérer le cahier des charges PDF

> **Note du 1er décembre 2026.** Le fichier `cahier-des-charges-pupitre.pdf` est une **photo** du cahier des charges à cette date (version 1.1 du document, régénérée pour le simulateur v1.13.3 ; la version 1.0 correspondait au simulateur v1.6.0). Il **ne se met pas à jour tout seul**. Il faudra le **régénérer une fois le projet plus avancé**, puis à chaque modification importante.

## Quand le régénérer

- [ ] Après le **prototype sur table** (phase 1) : micrologiciel compilé et essayé sur une vraie carte ESP32-S3, avec les corrections qui en découlent.
- [ ] Après les **relevés sur le chariot de l'école** (phase 0) : dimensions réelles (hauteur du siège, angle et diamètre du volant, nombre de tours de butée à butée, courses des pédales et des leviers).
- [ ] Après la **validation des prix** auprès des fournisseurs : mettre à jour `nomenclature.csv`, puis régénérer **aussi** `liste-des-pieces-pupitre.xlsx`.
- [ ] À la **fin du projet** : version finale avec les plans réels, les photos et le rapport d'essais.

## Avant de régénérer

1. Mettre à jour les fichiers sources. Le PDF et le fichier Excel sont **produits** à partir de ces sources ; il ne faut pas les modifier directement.
   - `pupitre/README.md` : le texte du cahier des charges ;
   - `pupitre/nomenclature.csv` : la liste des pièces ;
   - `pupitre/firmware/pupitre_chariot/pupitre_chariot.ino` : le micrologiciel (annexe B).
2. Dans `outils/generer_html.py`, mettre à jour sur la page de titre :
   - le **numéro de version du document** (actuellement « 1.1 ») ;
   - la **version du simulateur** ;
   - la **date**.
3. Retirer ou adapter l'avertissement « Statut du document » au début de `README.md` lorsque le micrologiciel aura été essayé sur une vraie carte.

## Comment régénérer

Demander à Claude : « Régénère le cahier des charges PDF et la liste des pièces Excel ».

Ou le faire soi-même, avec Python 3, le module `markdown`, `openpyxl`, Node.js et Playwright :

```bash
cd pupitre/outils
```

```bash
python3 generer_html.py "$PWD/cahier.html"
```

```bash
node html_vers_pdf.js "$PWD/cahier.html" ../cahier-des-charges-pupitre.pdf
```

```bash
python3 generer_excel.py ../liste-des-pieces-pupitre.xlsx
```

Le fichier Excel doit ensuite être ouvert une fois dans Excel, puis enregistré, pour que les totaux soient calculés.

Après la génération : vérifier le PDF (pages vides, tableaux coupés), puis faire un commit et un push des fichiers régénérés.
