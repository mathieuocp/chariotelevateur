# Révision : chariot, version 1.0.0-brouillon.2

25 décembre 2026 à 09 h 27. 45 règles respectées, 2 à corriger, 10 à regarder, 3 à valider par une personne.

| Règle | Ce qui est vérifié | Origine | Résultat | Preuve |
|---|---|---|---|---|
| C1 | Le premier écran s'affiche en 2,5 s au plus, en 4G lente. | Cahier, critère 1 | **réussi** | affichage principal : 0,89 s (cible 2,5) |
| C2 | La page réagit en 200 ms au plus et ne se déplace pas pendant la lecture. | Cahier, critère 2 | **réussi** | réaction au toucher la plus lente, simulateur prêt : 160 ms (cible 200) ; déplacements de la mise en page : 0,00  (cible 0,1) |
| C3 | Au plus 300 Ko avant le premier écran. | Cahier, critère 3 | **réussi** | poids avant le premier écran : 80 Ko (cible 300) |
| C4 | Le simulateur est prêt en 12 s au plus, en 4G lente. | Cahier, critère 4 | **réussi** | simulateur téléchargé après l'entrée dans le module : 7,55 s (cible 12) ; réaction au toucher la plus lente, simulateur prêt : 160 ms (cible 200) |
| C5 | Le simulateur affiche au moins 30 images par seconde sur les deux téléphones de référence. | Cahier, critère 5 | **à valider** | par Mathieu, sur l'iPhone et l'Android de référence |
| C6 | La narration commence en 1 s au plus. | Cahier, critère 6 | **à corriger** | 1 cas |
| C7 | Rien ne se chevauche, n'est coupé ni ne défile de côté, sur six formats, à 100 % et à 200 %. | Cahier, critère 7 | **réussi** | 16 vérifications |
| C8 | Le texte contraste avec son fond (4,5 ; 3 pour un gros texte), dans les trois apparences. | Cahier, critère 8 | **réussi** | 16 vérifications |
| C9 | Chaque zone à toucher mesure au moins 48 px. | Cahier, critère 9 | **réussi** | 16 vérifications |
| C10 | Tout se fait au clavier et l'élément choisi se voit. | Cahier, critère 10 | **réussi** | 8 vérifications |
| C11 | Tout se comprend sans le son. | Cahier, critère 11 | **réussi** | sans son ni mouvement, la démonstration va au bout avec ses légendes |
| C12 | Animations réduites : l'image finale reste fixe. | Cahier, critère 12 | **réussi** | animations réduites : l'image finale du plan reste fixe (4.5 s) |
| C13 | Chaque écran respecte son nombre de mots. | Cahier, critère 13 | **réussi** | contrôle du texte |
| C14 | Aucune consigne de plus de 20 mots ; 14 mots en moyenne au plus. | Cahier, critère 14 | **réussi** | contrôle du texte |
| C15 | Chaque titre nomme le bon geste. | Cahier, critère 15 ; demande 96 | **réussi** | contrôle du texte |
| C15b | Les gestes, leur ordre et les explications sont justes. | Cahier, critère 15 ; demande 261 | **à valider** | par un formateur |
| C16 | Chaque écran a sa source, avec la page ou l'article. | Cahier, critère 16 ; demande 187 | **réussi** | contrôle du texte |
| C17 | Aucune phrase de la narration n'est coupée par la formation. | Cahier, critère 17 ; demandes 269 et 282 | **à corriger** | 1 cas |
| C18 | Aucun point, aucune note, aucune étoile, aucun verdict. | Cahier, critère 18 ; demandes 271, 275 et 276 | **réussi** | contrôle du texte |
| C19 | Le socle ne contient aucun mot propre à une machine : une correction vaut pour toutes les formations. | Cahier, critère 19 ; demande 199 | **réussi** | contrôle du texte |
| C20 | Aucune page publiée ne permet de modifier le contenu. | Cahier, critère 20 ; demande 111 | **réussi** | contrôle du texte |
| C21 | De l'accueil au bilan avec le bouton principal seulement : tout s'enchaîne, même après une erreur. | Mathieu, 25 décembre 2026 ; cahier, critère 21 | **réussi** | 11 vérifications |
| C22 | Un seul passage obligatoire par exercice ; « Refaire » reste un choix. | Mathieu, 25 décembre 2026 ; cahier, critère 22 | **réussi** | de l'accueil au bilan avec le bouton principal : 56 écrans sur 56, chacun une seule fois ; le geste à améliorer attend dans le bilan |
| C23 | Aucune aide sans hésitation (10 s), erreur ni demande ; elle se retire quand le bon geste est fait. | Mathieu, 25 décembre 2026 ; cahier, critère 23 | **réussi** | 6 vérifications |
| C24 | L'accueil et les savoirs viennent avant le premier geste. | Mathieu, 25 décembre 2026 ; cahier, critère 24 | **réussi** | les savoirs viennent avant le premier geste |
| S1 | D'abord comprendre (2 modules au plus), puis faire (6 à 8 gestes) ; pour un geste : au plus 3 fiches, une question, une démonstration, puis « À votre tour ». | Cahier, structure ; Mathieu, 25 décembre 2026 | **réussi** | contrôle du texte |
| S2 | L'accueil et le bilan rappellent la pratique supervisée par un instructeur. | Cahier ; RSST, article 256.3 | **réussi** | contrôle du texte |
| S3 | Sur un téléphone à la verticale, l'image prend au plus 40 % de l'écran. | Cahier, dispositions | **réussi** | 16 vérifications |
| S4 | Le texte mesure au moins 18 px (16 px pour un lien) et 28 px au téléviseur. | Cahier, visuel ; demande 299 | **réussi** | 16 vérifications |
| S5 | L'accueil propose de reprendre là où le participant s'est arrêté. | Cahier, participant | **réussi** | clavier : avancer, tourner à droite, freiner ; au retour, l'accueil propose de reprendre |
| S6 | Mode classe : narration coupée, une touche par écran, image figée d'une touche. | Cahier, formateur ; demande 263 | **réussi** | 6 vérifications |
| S7 | Le formateur corrige un texte, puis exporte un fichier. | Cahier, formateur ; demande 274 | **réussi** | correction exportée dans un fichier (corrections-chariotelevateur-1.0.0-brouillon.2-2026-12-25.md) |
| S8 | La formation s'ouvre sans réseau après une première visite. | Cahier, téléphone | **réussi** | hors ligne : la formation s'ouvre après une première visite |
| F1 | Les films ont le rythme de la vraie vie : au plus 10 km/h, un volant tourné à la vitesse d'une main, aucun arrêt net. | Mathieu, 25 décembre 2026 | **réussi** | 48 vérifications |
| F2 | La cause de l'accident vient d'une tâche normale, et la réaction est crédible. | Demandes 212, 283 et 295 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| F3 | Chaque plan montre l'élément nommé par la légende, sans rien qui le cache. | Demandes 190, 262, 267 et 283 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| F4 | Aucun ralenti, aucune vitesse chiffrée dans la scène du virage. | Demande 213 ; décision du 23 décembre | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| P1 | Chaque pratique se réussit du premier coup, dans l'ordre des étapes. | Demandes 17 et 180 | **réussi** | 20 vérifications |
| P2 | Chaque erreur donne le geste à améliorer. | Cahier, pratique | **réussi** | 20 vérifications |
| P3 | Pédales : le frein à gauche, avancer à droite ; un toucher suffit pour chaque commande. | Cahier, dispositions | **réussi** | 6 vérifications |
| P4 | Sans 3D, la vidéo du geste remplace chaque pratique. | Cahier, secours | **réussi** | 11 vérifications |
| P5 | La caméra montre l'endroit où aller et la tâche, sans obstacle devant. | Demandes 84, 273 et 277 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| P6 | Aucun panneau ne cache le chariot, la charge ou la destination. | Demandes 25, 33 et 282 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| T1 | Ton de la CNESST : ni sensation, ni reproche, ni remplissage. | Demandes 157 et 200 | **réussi** | contrôle du texte |
| T2 | Vocabulaire : formateur, participant, conduire ; aucun calque. | Demandes 99 et 152 | **réussi** | contrôle du texte |
| T3 | La voix suit le texte affiché, sans symbole ni abréviation. | Demandes 65 et 142 | **réussi** | contrôle du texte |
| T4 | La voix ne commence pas deux phrases de suite par les mêmes mots. | Demande 152 | **réussi** | contrôle du texte |
| T5 | Aucune touche nommée dans le texte des modules ; la voix nomme la touche. | Demandes 53 et 70 | **réussi** | contrôle du texte |
| T6 | CNESST se dit lettre par lettre. | Demandes 66 et 235 | **réussi** | contrôle du texte |
| T7 | Toutes les phrases ont leur enregistrement, avec la voix d'homme. | Demandes 35 et 259 | **réussi** | contrôle du texte |
| T8 | Chaque réponse a son explication ; la bonne réponse change de place. | Cahier, question | **réussi** | contrôle du texte |
| T9 | La mention de l'auteur et du formateur est complète. | Demandes 174 et 241 | **réussi** | contrôle du texte |
| T10 | Le texte, l'image et la voix d'un écran disent la même chose. | Demande 264 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| I1 | Chaque écran a une image qui démontre, avec sa description et des repères bien visibles. | Consigne « Images d'abord » | **réussi** | contrôle du texte |
| I2 | Les images montrent la scène actuelle, sont nettes et bien cadrées. | Demandes 60 et 286 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| I3 | Le même personnage partout, avec un casque réaliste. | Demande 214 | **réussi** | contrôle du texte |
| I4 | Les cartes sont alignées, de même taille ; un seul bouton principal par écran. | Demandes 15, 266, 268 et 278 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| I5 | Aucune information montrée deux fois sur un même écran. | Demandes 43 et 230 | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| I6 | La présentation reste simple et facile à consulter, sur ordinateur et sur mobile. | Mathieu, 25 décembre 2026 (site MCN) | **à regarder** | modifié depuis le regard du 25 décembre 2026 |
| E1 | Un participant qui lit difficilement termine un module seul. | Cahier, essai | **à valider** | par trois à cinq participants |

## À corriger

### C6. La narration commence en 1 s au plus.

- voix : page.click: Timeout 30000ms exceeded.

### C17. Aucune phrase de la narration n'est coupée par la formation.

- voix : page.click: Timeout 30000ms exceeded.
