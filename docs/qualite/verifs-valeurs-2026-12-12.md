# Valeurs de sécurité à vérifier (2026-12-12)

## État des sources

- **LégisQuébec (RSST, S-2.1, r. 13)** : refus CloudFront (HTTP 403 « Request blocked ») pour la page HTML et le PDF,
  malgré l'hôte autorisé. Texte officiel des articles **non lu en entier**.
- **CNESST (www.cnesst.gouv.qc.ca)** : page de contrôle anti-robot (« Just a moment… », HTTP 403) pour les PDF et les pages.
- Ce qui suit vient donc des **extraits de recherche** (moteur de recherche) des pages CNESST et LégisQuébec, et de la
  connaissance des normes ASME/CSA. Chaque point dit d'où il vient. À confirmer en ouvrant les pages dans un navigateur.

---

## a) Élingues : angle entre la branche et l'horizontale

**Réponse courte : le critique a raison sur la valeur recommandée (60°), le texte de formation a raison sur la limite
absolue (30°) ; mais la CNESST demande de rester au-dessus de 45°.** La formule « Sous 30°, prenez des élingues plus
longues » est trop permissive pour le Québec.

| Valeur | Mesure | Source |
|---|---|---|
| **60° = angle idéal** | entre la branche et l'**horizontale** | CNESST, « Le pont roulant et ses accessoires » (carrefour SST) : « Des élingues attachées avec des angles inférieurs à 45°, (l'angle idéal étant 60°), par rapport à l'horizontale ne devraient pas être utilisées. » https://www.cnesst.gouv.qc.ca/sites/default/files/documents/a4_carrefoursst_mcq.pdf (extrait de recherche) |
| **45° = minimum recommandé au Québec** | par rapport à l'horizontale | même document ; et CNESST, *Gréage et levage – Guide de sécurité* : « Maintenir les élingues à un angle supérieur à 45°. Un angle plus aigu peut augmenter considérablement la charge sur chaque élingue. » https://www.cnesst.gouv.qc.ca/sites/default/files/documents/guide-greage-levage.pdf (extrait de recherche) |
| Repère pratique | — | même guide : si la distance horizontale entre les points d'attache est inférieure à la longueur de l'élingue la plus courte, « l'angle formé par l'élingue est alors supérieur à 60° et ne présente généralement pas de danger » (extrait de recherche) |
| **30° = limite absolue** (norme, pas la CNESST) | 30° de l'horizontale = 60° de la verticale | ASME B30.9 (élingues) : les angles de moins de 30° avec l'horizontale ne doivent pas être utilisés sauf approbation d'une personne qualifiée (connaissance de la norme, non relue ici). Fabricants européens : « l'angle A (verticale) ne doit jamais dépasser 60° », donc 30° minimum avec l'horizontale. |

**Façon de mesurer** : la CNESST mesure l'angle **entre la branche d'élingue et l'horizontale**. Plus l'angle est petit,
plus la tension dans chaque branche augmente (à 30°, chaque branche porte la charge entière ; à 60°, environ 58 % ;
facteur = 1 / sin(angle avec l'horizontale) / nombre de branches). Attention : certaines sources européennes mesurent
depuis la **verticale** (60° de la verticale = 30° de l'horizontale) ; c'est l'origine de la confusion 30° / 60°.

**Proposition de texte** (registre du projet) : « Gardez un angle d'au moins 45° avec l'horizontale. L'idéal : 60°. Angle
trop petit : prenez des élingues plus longues. »

---

## b) Chariot élévateur : âge, formation, ceinture (RSST)

Texte officiel non ouvert (LégisQuébec bloqué). Contenu tel que rapporté par la CNESST et LégisQuébec dans les extraits :

- **Âge minimal : 16 ans** — RSST, **art. 256.2**. La CNESST : l'âge minimal pour être cariste est 16 ans selon
  l'article 256.2 du RSST ; même renvoi pour le transpalette motorisé à main : « l'âge légal requis (16 ans) […] (art. 256.2
  du RSST) » (https://www.cnesst.gouv.qc.ca/fr/prevention-securite/identifier-corriger-risques/liste-informations-prevention/transpalette-motorise-main).
  Version LégisQuébec de l'article : http://legisquebec.gouv.qc.ca/fr/showversion/cr/S-2.1,%20r.%2013?code=se:256_2&pointInTime=20191004
- **Chantier de construction : 18 ans** — Code de sécurité pour les travaux de construction (S-2.1, r. 4), selon la
  brochure CNESST « Pour ne rien oublier concernant la sécurité des chariots élévateurs »
  (https://www.cnesst.gouv.qc.ca/sites/default/files/publications/securite-des-chariots-elevateurs.pdf). Numéro d'article
  du Code non relevé.
- **Formation : art. 256.2 et 256.3.** Le cariste doit avoir reçu une formation **théorique et pratique**. Selon les
  reprises du texte (CNESST, ASFETM) : partie théorique sur les notions de base, le milieu de travail et ses incidences sur
  la conduite, la conduite et les règles de sécurité ; partie pratique **sous la supervision d'un instructeur**
  (démarrage, déplacement, arrêt, manutention de charges), d'abord hors de la zone de travail habituelle si possible,
  puis dans cette zone ; directives propres au milieu de travail et au type de chariot.
- **Dispositif de retenue (ceinture) : art. 256.1.** Le chariot élévateur à grande levée, mât en porte-à-faux, poste de
  conduite central non élevable, cariste assis, doit être muni d'un **dispositif de retenue** qui empêche que le cariste
  soit coincé sous la structure en cas de renversement (ceinture de sécurité, portes grillagées, cabine fermée, siège
  enveloppant). Le dispositif doit être maintenu en bon état et **utilisé** par le cariste ; l'employeur y veille. Sources :
  CNESST (« Le chariot élévateur », dc600_202_144web.pdf) et IRSST, dans les extraits de recherche. Le texte cité par
  l'IRSST date de 2008.
- **À confirmer** sur LégisQuébec : libellé exact des art. 256.1 à 256.3 (numérotation de 256.1 pour la retenue rapportée
  par des sources secondaires concordantes, pas lue dans le texte officiel).

---

## c) Signal à bras « arrêt d'urgence »

| Appareil | Norme | Geste | Statut |
|---|---|---|---|
| **Grue mobile, camion-grue** | CSA Z150 (citée au Québec par la CCQ pour les grutiers) ; ASME B30.5 | **Les deux bras tendus à l'horizontale, paumes vers le bas, mouvement horizontal rapide de va-et-vient** | CCQ (fiche grutier, citant CAN/CSA-Z150) : « Arrêt d'urgence (deux bras tendus horizontalement, paumes vers le bas, mouvement horizontal rapide) » (extrait de recherche) ; conforme à ASME B30.5 |
| **Pont roulant** | ASME B30.2 ; CCHST | **Un bras tendu, paume vers le bas, déplacer la main rapidement de gauche à droite** | CCHST : « Arrêt d'urgence : Bras allongé, paume vers le bas, déplacer la main rapidement de gauche à droite. » https://www.cchst.ca/oshanswers/safety_haz/materials_handling/signals.html (extrait de recherche) |
| Arrêt (normal), pour comparaison | CCHST (pont roulant) | Un bras tendu, paume vers le bas, position tenue (CCHST) ; ASME B30.5 (grue mobile) : un bras tendu, paume vers le bas, va-et-vient horizontal | extrait de recherche / connaissance de la norme |

- Règle rapportée par la CCQ : un seul signaleur désigné à la fois, **sauf l'arrêt d'urgence, que toute personne peut
  donner**, et le conducteur doit y obéir.
- Pour le camion-grue : utiliser le geste à **deux bras** (CSA Z150). Pour le pont roulant : le geste à **un bras** des
  normes de ponts roulants est courant ; le deux-bras est aussi compris. Texte de la norme CSA non lu (norme payante).

---

## d) Valeurs anciennes de la formation à sourcer (critique tour 3, T3-21)

Valeurs présentes depuis le tour 1, gardées telles quelles. Recherche faite dans `docs/sources/` le 12 décembre :

| Valeur | Où | Ce que disent les sources | État |
|---|---|---|---|
| **Charge entre 10 et 15 cm du sol** en déplacement | fiches, quiz 14, démonstration, règle `forks_high`, défis (harmonisé partout au tour 3, T3-14) | CNESST, *Le chariot élévateur* (`dc600_202_144web.txt` l. 918-920) : « transporter la charge le plus près du sol possible » ; *Pour ne rien oublier…* (`securite-des-chariots-elevateurs.txt` l. 963) : « Les fourches sont-elles abaissées ? ». Aucune valeur chiffrée dans les sources locales. | Principe sourcé ; plage de 10 à 15 cm = pratique courante des fabricants et des formateurs, à confirmer par le formateur. Le simulateur pénalise au-dessus de 0,35 m (`rules.js`). |
| **4 km/h près d'un piéton** | règle `ped_speed` | Aucune valeur dans les sources locales (la seule vitesse citée est 5,6 km/h pour un transpalette, `securite-des-chariots-elevateurs.txt` l. 635). | **Réglage du simulateur** (seuil 4,2 km/h, `rules.js`), pas une exigence légale. À confirmer par le formateur. |
| **3 longueurs de chariot** derrière un autre chariot | quiz (suivre un chariot) | Aucune valeur dans les sources locales. | Pratique courante (règle d'entreprise répandue), pas une exigence légale. À confirmer par le formateur. |
