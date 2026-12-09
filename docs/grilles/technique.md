# Grille : 3D et technique (agent `integrateur`)

Référence : `docs/guide-maison.md`, sections 4 et 5.

| # | Vérification | Règle |
|---|---|---|
| TC1 | `npm run build` fait ; `app/simulateur.js` et `app/tactile.js` à jour (jamais modifiés à la main). | T1 |
| TC2 | Version montée ; le même numéro dans les trois fichiers chargés ; ligne au README. | T2, T3 (demande 32) |
| TC3 | Le test lié à la partie touchée passe (`node tools/tests-paralleles.mjs <nom>`). | T5 |
| TC4 | Aucun débordement, même de 3 px, sur les formats T6. | T7 (demande 32) |
| TC5 | Aucune erreur JavaScript dans la console sur les captures. | T5 |
| TC6 | Narration : aucun texte dit sans enregistrement après le commit « Narration : enregistrements mis à jour ». | T8 |
| TC7 | iPhone : la narration n'utilise pas `createMediaElementSource` ; session audio « playback » ; le son démarre après un geste. | T9 (demande 35) |
| TC8 | Rendu 3D plafonné à 1920 × 1080 pixels (`MAX_RENDER_PX`). | T11 |
| TC9 | Capture rapprochée de chaque pièce modifiée : rien ne traverse, aux deux bouts de la course et au milieu. | T12 (demandes 29, 37) |
| TC10 | Pédales et leviers pivotent sur leur charnière. | T13 (demande 29) |
| TC11 | Aucune charge ne se pose, ne tombe ni ne se lève sans un geste du cariste. | T14 (demande 8) |
| TC11 bis | Démonstrations : chaque chute ou renversement bascule sur le bon bord (quai, roue) ; rien ne pénètre un objet ou le sol. | T14 bis (demande 39) |
| TC12 | Aucune nouvelle mise en cache ou préchargement sans accord. | T15 (demande 18) |
| TC13 | Toute nouvelle commande existe au clavier, à la manette, au pupitre, au toucher, en réalité virtuelle, dans la carte Commandes, l'image du clavier, la visite, les Outils et le README. | T16 |
| TC14 | Manette Xbox et PlayStation : marquages convertis, noms français. | G4 (demande 13) |
| TC15 | Droitier ou gaucher : la carte Commandes et les consignes suivent le choix. | G2 (demande 20) |
