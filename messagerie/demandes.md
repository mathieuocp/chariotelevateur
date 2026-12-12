# Registre des demandes du propriétaire

Chaque demande y est notée dès qu'elle arrive, dans les mots du propriétaire résumés. Une demande n'est jamais retirée : on change son état.

États :
- **à faire** ;
- **en cours** ;
- **prête** : faite et testée, pas en ligne ;
- **en ligne** ;
- **vérifiée** : le contrôleur de qualité l'a confirmée sur des captures ;
- **en attente** : on attend une réponse du propriétaire ou d'une autre personne.

Avant chaque demande de publication, un contrôleur de qualité indépendant reprend les demandes « prêtes » une par une. Il compare la demande à des captures fraîches et signale ce qui manque.

Le simulateur de chariot élévateur porte des numéros de version (1.98.x). Les autres travaux n'ont pas de numéro.

| # | Reçue | Demande | Où | État | Version |
|---|---|---|---|---|---|
| 1 | 9 déc. | Narration du début : pas « bons réflexes », plutôt jugement, observation, bonnes habitudes de travail | chariot | en ligne | 1.98.2 |
| 2 | 9 déc. | Narration de Conduire : d'abord la Découverte, puis les défis du plus simple au plus complexe, puis la conduite libre | chariot | en ligne | 1.98.3 |
| 3 | 9 déc. | Enlever les barres d'équilibre latéral et avant, qui répètent le triangle | chariot | en ligne | 1.98.4 |
| 4 | 9 déc. | Visite guidée : les panneaux ne s'affichent pas (cadre vide) | chariot | en ligne | 1.98.4 |
| 5 | 9 déc. | Journal de la Messagerie : numéros de version, 4 ou 5 dernières lignes, liste déroulante, pas lu à voix haute | Messagerie | en ligne | — |
| 6 | 9 déc. (demandée plusieurs fois) | Image du clavier complet : on repère où sont les touches, groupées par fonction (déplacement, fourches, démarrage…) | chariot | en ligne | 1.98.5 |
| 7 | 9 déc. | Carte Commandes : une petite ligne entre les catégories | chariot | en ligne | 1.98.5 |
| 8 | 9 déc. | Palette de barils posée seule au sol sous un palettier, sans que le cariste la dépose | chariot | en ligne | 1.98.5 |
| 9 | 9 déc. | Logo du SAE : un clic ramène aux autres formations | 4 formations | en ligne | 1.98.5 |
| 10 | 9 déc. | Narration de la visite guidée qui guide vraiment : à quoi sert chaque panneau, comment l'utiliser (consigne, tableau de bord, stabilité, plan, commandes) | chariot | en ligne | 1.98.5 |
| 11 | 9 déc. | Fin de mission et stationnement : fourches à plat ou légèrement inclinées vers l'avant, partout dans la formation | chariot | en ligne | 1.98.5 |
| 12 | 9 déc. | Loi 101 : pas de touches à mnémonique anglaise (H pour horn, E pour engine) | chariot | en ligne | 1.98.5 |
| 13 | 9 déc. | Manettes PlayStation : conversion des boutons | chariot | en ligne (non testable sans vraie manette) | 1.98.5 |
| 14 | 9 déc. | Barre du haut (score, son, pause, Terminer, vues) : design professionnel ; le bouton Terminer n'est pas centré et n'a pas la même forme | chariot | en attente (avis de Gemini) | — |
| 15 | 9 déc. | Panneaux de largeurs différentes, coins ronds et carrés mélangés : des règles de présentation cohérentes | chariot | en attente (avis de Gemini) | — |
| 16 | 9 déc. | Document des règles de présentation, à faire vérifier par Gemini | chariot | envoyé | — |
| 17 | 9 déc. | Contrôle de qualité : s'assurer que toutes les demandes sont bien faites, et trouver les problèmes | méthode | en cours | — |
| 18 | 8 déc. | Mise en cache en arrière-plan, pour un chargement plus rapide | chariot | à faire (pas encore approuvée) | — |
| 19 | 9 déc. | Clavier : les flèches par défaut pour rouler ; W A S D pas montrées comme actives (ne pas inquiéter les non-joueurs) | chariot | en ligne | 1.98.5 |
| 20 | 9 déc. | Clavier : petit choix optionnel droitier ou gaucher (flèches ou W A S D) ; la carte Commandes et les consignes suivent | chariot | en ligne | 1.98.5 |
| 21 | 9 déc. | Clavier : sur chaque touche utilisée, la lettre et un beau petit dessin de la fonction en alternance, pour mémoriser | chariot | en ligne | 1.98.5 |
| 22 | 9 déc. | Messagerie sans son sur iPhone : me guider dans les réglages | Messagerie | réglé : voix enregistrée en MP3, confirmé par le propriétaire | — |
| 23 | 9 déc. | Qualité plus régulière : trouver des stratégies pour un produit professionnel, sans rien échapper | méthode | en cours | — |
| 24 | 9 déc. | Nos formations : refaire les 4 images, toutes pareilles (vue de l'avant à 45°, un peu en hauteur, même taille de machine, versions actuelles) ; le chariot est trop gros et de dos, les autres trop loin | 4 formations | en ligne | 1.98.5 |
| 25 | 9 déc. | Capture iPhone (Safari, paysage) : visite guidée, carte Inverseur coupée en bas (boutons cachés), bouton Klaxon par-dessus le panneau du score | chariot | en cours | 1.98.6 |
| 26 | 9 déc. | Avis de Gemini sur les règles de présentation : R1 à R8 validées ; R2 colonnes plafonnées + Plan et Stabilité repliables ; R5 icône + mot partout, Terminer à place fixe ; variables CSS ; R9 pages 1240 px ; R10 3D plafonnée 1080p ; R11 pas de doublon, aide touche C | chariot (standard des 4) | prête (contrôle fait, 11 défauts corrigés) | 1.99.0 |
| 27 | 9 déc. | Taille du texte (A− / A+) : agrandir surtout le texte courant (environ +2 points), les titres à peine (+1) ; le contenu ne doit pas descendre. Page Sécurité fautive, page Révision correcte. Une règle dans la feuille de style pour tout le contenu | chariot | publiée | 1.99.1 |
| 28 | 9 déc. | Pièces du chariot : retirer « Commandes du simulateur » de cette catégorie, et retirer le bouton « Revoir l'animation » | chariot | publiée | 1.99.1 |
| 29 | 9 déc. | Pédale de frein : elle bouge de haut en bas ; elle doit s'enfoncer en profondeur, pivotée comme une vraie pédale (l'accélérateur pivote à sa base), sans entrer dans le modèle | chariot | publiée | 1.99.1 |
| 30 | 9 déc. | Une troisième pédale, jamais expliquée dans la formation : à quoi sert-elle? | chariot | publiée | 1.99.1 |
| 31 | 9 déc. | Pièces du chariot : l'outil de navigation en bas à droite, est-ce qu'on va penser à y aller? (question) | chariot | à voir | — |
| 32 | 9 déc. | Tests GitHub : la vérification du numéro de version échouait (3 fichiers au lieu de 2) ; tableau de bord qui dépasse de 3 px en démonstration, téléphone vertical | chariot | publiée | 1.99.1 |
| 33 | 9 déc. | Capture iPhone : le panneau « Fourches / Hauteur OK » flotte au milieu, par-dessus le chariot | chariot | publiée | 1.99.1 |
| 34 | 9 déc. | Conduite libre : « Conduite libre » répété dans le titre et le texte de la consigne | chariot | publiée | 1.99.1 |
| 35 | 9 déc. | Narrateur muet sur iPhone (Safari), alors qu'on l'entendait avant ; utiliser au besoin les voix intégrées de l'iPhone | chariot | publiée | 1.99.1 |
| 36 | 9 déc. | Pièces du chariot : l'encadré rouge « Sécurité » devient « Bonne pratique » (conseil du formateur), même encadré | chariot | publiée | 1.99.1 |
| 37 | 9 déc. | Modèle 3D : le levier du frein de stationnement entre dans le montant du poste de commande pendant son mouvement | chariot | publiée | 1.99.1 |
| 38 | 9 déc. | Organisation de production (guide maison, équipe d'agents, chaîne en étapes) : approuvée, appliquée d'abord au chariot élévateur | chariot | en cours | — |
| 39 | 9 déc. | Situation « remorque non retenue » : le chariot tombe du quai mais ne bascule pas sur le bord du quai ; il bascule sur une autre surface et pénètre dans l'objet | chariot | publiée | 1.99.1 |
| 40 | 9 déc. | Lecteur des démonstrations (Prévention) : retirer la bulle verte « Bonnes pratiques » (la ligne du temps montre déjà les parties) | chariot | publiée (1.99.2) | — |
| 41 | 9 déc. | Lecteur des démonstrations : retirer « PAUSE » à droite (le bouton Jouer change déjà d'allure) ; garder le temps au besoin | chariot | publiée (1.99.2) | — |
| 42 | 9 déc. | Lecteur des démonstrations : retirer le réglage du son du moteur ; le son joue au bon moment et s'arrête quand la démonstration est en pause ou finie, même en arrière-plan | chariot | publiée (1.99.2) | — |
| 43 | 9 déc. | Règle pour l'équipe : les réviseurs doivent repérer d'eux-mêmes les doublons d'information (une même indication montrée deux fois dans un même contrôle) | méthode | à faire (guide maison) | — |
| 44 | 9 déc. | Visite guidée : pas de narrateur ; la narration doit guider (enchaîner directives et fonctions), pas lire la carte. Texte de départ dicté par le propriétaire (fonctions propres au simulateur, panneau À faire maintenant, tableau de bord avec chaque élément mis en évidence, Stabilité, Plan avec priorité aux piétons, Commandes en surbrillance). Prendre le temps, sans surcharge. Guider surtout au début | chariot | publiée (1.99.2) | — |
| 45 | 9 déc. | Scénario de la visite : validé ; étape 8 reformulée (100 points au départ, retraits indicatifs pour attirer l'attention sur les gestes à améliorer) ; étape 5 « Gardez le point à l'intérieur du triangle » (pas au centre) | chariot | publiée (1.99.2) | après 1.99.1 |
| 46 | 9 déc. | Ordre des défis : groupe « Pour commencer » (Découverte, Prise en main, Terrain d'essai), puis Débutant, Intermédiaire, Avancé : approuvé | chariot | publiée (1.99.2) | 1.99.2 |
| 47 | 9 déc. | Page Conduire : sous les trois cartes, retirer « Défis / Comment les défis sont notés / Fautes graves » et placer cette information avec la liste des défis ; les trois boutons de même taille ; « Faire la visite » en surbrillance clignotante tant que la visite n'a pas été faite une fois | chariot | publiée (1.99.2) | 1.99.2 |

| 48 | 9 déc. | Équipe de production : appliquer les constats de l'audit qui ne demandent pas de décision du propriétaire (16 sur 23) | chariot | publiée (1.99.2) | 1.99.3 |
| 49 | 9 déc. | Sécurité (et autres étapes) : « Vous avez tout consulté… quiz » doit s'afficher à la fin de la narration, pas dès l'affichage de la dernière carte | chariot | publiée | 1.99.4 |
| 50 | 9 déc. | Impossible de sélectionner le texte des pages | chariot | publiée | 1.99.4 |
| 51 | 9 déc. | Visite, carte Évaluation : les contrôles du narrateur (précédent, pause, suivant, arrêt) cachent le score ; les mettre dans le panneau « À faire maintenant », à côté d'Historique | chariot | publiée (1.99.5) | 1.99.5 |
| 52 | 9 déc. | Disposition : aide à l'approche et Stabilité dans la colonne de gauche, Commandes à droite (l'aide à l'approche est en haut, mal placée) | chariot | publiée (1.99.5) | 1.99.5 |
| 53 | 9 déc. | « À faire maintenant » : au lieu de « Appuyez sur B », reprendre la ligne du panneau Commandes à exécuter, mise en évidence | chariot | publiée (1.99.5) | 1.99.5 |
| 54 | 9 déc. | Cariste : il bouge la tête sans raison au neutre ; il doit se pencher environ 1 s seulement quand une charge est levée haut ou qu'on passe près d'un objet, pendant qu'on avance | chariot | publiée (1.99.5) | 1.99.5 |
| 55 | 9 déc. | Clavier : aucune touche pour regarder à gauche et à droite | chariot | publiée (1.99.5) | 1.99.5 |
| 56 | 9 déc. | Retirer la touche E (ancien « Engine ») : seulement M pour le moteur | chariot | publiée (1.99.5) | 1.99.5 |
| 57 | 9 déc. | Tableau de bord du bas : marche avant et marche arrière cliquables | chariot | publiée (1.99.5) | 1.99.5 |
| 58 | 9 déc. | Fin de la visite guidée : lancer directement le premier défi (Prise en main) | chariot | publiée (1.99.5) | 1.99.5 |
| 59 | 9 déc. | Liste des défis : retirer la carte Découverte (doublon) ; Pour commencer = Terrain d'essai ; Prise en main retirée ; Débutant = Première palette, Premier palettier, Reculer et tourner avec la charge, Ranger dans l'entrepôt ; Slalom et Manutention au sol retirés ; 4 par niveau ; premier défi = Première palette | chariot | publiée (1.99.5) | 1.99.5 |
| 60 | 9 déc. | Images des défis (et autres) : vieilles captures, à refaire avec le chariot actuel ; consigne à l'équipe : mettre à jour les images après chaque changement graphique | chariot, méthode | publiée (1.99.5) | 1.99.5 |
| 61 | 9 déc. | Cartes de défis un peu grosses : à revoir plus tard (rien pour l'instant) | chariot | plus tard | — |
| 62 | 9 déc. | Conduire : rétablir la vue de côté des fourches (hauteur vs tablette) dans Stabilité, identique à Prévention (retirée en 1.99.0 sans demande) ; même tableau de bord en Prévention et Conduire ; chiffres du tableau de bord remplacés par le panneau | chariot | publiée (1.99.5) | 1.99.5 |
| 63 | 9 déc. | Prévention : retirer le bouton ☰ en bas à droite et la fiche qui décrit la situation (aucun intérêt) | chariot | publiée (1.99.5) | 1.99.5 |
| 64 | 9 déc. | Visite, carte 3 : le tableau de bord est celui des démonstrations de Prévention (pas « comme celui du chariot ») | chariot | publiée (1.99.5) | 1.99.5 |
| 65 | 9 déc. | Narration : s'en tenir au texte affiché (ex. accueil, qui s'en éloigne) | chariot | publiée (1.99.5) | 1.99.5 |
| 66 | 9 déc. | Narration : CNESST dite lettre par lettre, rapidement (la voix disait « CNES ») | chariot | publiée (1.99.5) | 1.99.5 |
| 67 | 9 déc. | Export autonome pour analyse : ne pas le mettre sur GitHub ; notes pour l'IA seulement dans ce fichier | méthode | fait (retiré du dépôt) | — |
| 68 | 9 déc. | Équipe : un responsable du code (répétition, lourdeur, classes, erreurs, comportements de la page) | méthode | rôle relecteur-code créé ; audit en cours | — |
| 69 | 9 déc. | Accueil : narration = texte dicté par le propriétaire (paragraphe affiché + les 4 sections + choix du niveau) ; page inchangée | chariot | publiée (1.99.5) | 1.99.5 |
| 70 | 9 déc. | Décisions 10 et 11 de l'audit : lire le nom des touches (« touche B ») dans la visite et garder les touches dans les consignes, pour aider à les repérer | chariot | en ligne | 1.99.6 |
| 71 | 9 déc. | Visite, Stabilité : retirer « Le mot d'état suit le point » ; retirer le mot d'état (Stable, Limite proche…) du panneau, information de trop | chariot | en ligne | 1.99.7 |
| 72 | 9 déc. | Visite, tableau de bord : retirer « cliquez sur avant, neutre ou arrière » (évident) | chariot | en ligne | 1.99.7 |
| 73 | 9 déc. | Visite : quand la voix parle du panneau « À faire maintenant » (action suivante), le rallumer, puis l'éteindre à la fin | chariot | en ligne | 1.99.7 |
| 74 | 9 déc. | « À faire maintenant » : retirer Historique ; le panneau devient une liste des actions et messages qu'on fait défiler à la molette, avec une barre de défilement fine aux couleurs du thème (pas celle de Windows) | chariot | en ligne | 1.99.7 |
| 75 | 9 déc. | Conduite, cohérence de la disposition : colonnes gauche et droite de même largeur ; panneau Commandes en bas à droite (comme Stabilité en bas à gauche), pas d'espace vide en bas à droite ; plan et score restent à droite | chariot | en ligne | 1.99.7 |
| 76 | 9 déc. | Bouton Vue : chaque clic passe à la vue suivante (pas de menu à choisir) | chariot | en ligne | 1.99.7 |
| 77 | 9 déc. | Son : trop de boutons de haut-parleur (score, plan, formation, Prévention) ; réorganiser en un seul endroit cohérent | chariot | en ligne | 1.99.7 |
| 78 | 9 déc. | Simulateur : la narration démarre toujours en conduite (consignes non écrites), même si elle était coupée dans la formation | chariot | en ligne | 1.99.7 |
| 79 | 9 déc. | Trois façons de suivre la formation, choisies au départ : observation seulement (aucune carte, aucune voix), lecture (bulle de texte aux arrêts sur image), narration (voix). Aussi en Prévention, pour le formateur qui montre une séquence sans commentaire | chariot | abandonnée (le propriétaire, 10 déc. : support visuel du formateur en classe) | — |
| 80 | 10 déc. | Apparence Nuit (fond foncé, repose les yeux) dans la formation du chariot, en plus de Classique et Claire | chariot | en ligne | 1.99.8 |
| 81 | 10 déc. | Visite guidée beaucoup trop longue et trop explicite : la refaire en peu d'étapes, à partir du texte dicté (À faire maintenant en haut à gauche ; Commandes dessous ; Stabilité en bas à gauche, aide de formation à consulter en levant et en tournant ; tableau de bord du bas : ceinture, moteur, frein, klaxon, puis les flèches pour avancer ; à droite le score et le plan ; l'aide à l'approche en bas à droite) | chariot | en ligne | 1.99.9 |
| 82 | 10 déc. | Disposition : Commandes sous « À faire maintenant » (gauche), Stabilité en bas à gauche ; l'aide à l'approche de la palette en bas à droite, à la place de Commandes | chariot | en ligne | 1.99.9 |
| 83 | 10 déc. | Vue extérieure : la caméra oscille sans arrêt gauche-droite (chariot arrêté entre deux palettiers) ; elle doit rester stable | chariot | en ligne | 1.99.10 |
| 84 | 10 déc. | Nouvelle vue de poursuite, simple et stable : derrière et en hauteur, un peu décalée sur le côté pour voir devant le chariot (palette, charge) malgré le mât | chariot | en ligne | 1.99.10 |
| 85 | 10 déc. | Garder l'actuelle vue extérieure comme vue « cinéma », réparée | chariot | en ligne | 1.99.10 |
| 86 | 10 déc. | Vue fourches à revoir : voir le bout des fourches se poser, la hauteur, et juger la distance entre deux objets pour passer la palette au bon endroit (proposer un meilleur angle) | chariot | en ligne | 1.99.10 |
| 87 | 10 déc. | Bogue de contact : en conduite libre, allée large, la boîte L1 traverse les lisses orange du palettier | chariot | en ligne | 1.99.10 |
| 88 | 10 déc. | Conduire : retirer « Pour commencer / Terrain d'essai » sous les trois cartes ; la liste des défis commence par Débutant ; le bouton Défis mène au premier défi Débutant | chariot | en ligne | 1.99.10 |
| 89 | 10 déc. | Défis : nouveau défi Débutant pour apprendre à tourner (avant « Reculer et tourner avec la charge ») ; « Ranger dans l'entrepôt » passe en Intermédiaire (plus difficile au besoin) ; « Palettes hors standard » retiré | chariot | en ligne | 1.99.10 |
| 90 | 10 déc. | L'apparence Nuit devient l'apparence par défaut | chariot | en ligne | 1.99.10 |
| 91 | 10 déc. | Menu de gauche escamotable : le rentrer et le ressortir facilement, toujours au même endroit (rassurant) | chariot | en ligne | 1.99.10 |
| 92 | 10 déc. | Retirer le choix droitier / gaucher et toute mention de W A S D (visite, réglages, Commandes, clavier) : seulement les flèches | chariot | en ligne | 1.99.10 |
| 93 | 10 déc. | Visite, tableau de bord : ne plus nommer chaque touche ; une phrase : cliquez sur ses boutons pour démarrer le chariot | chariot | en ligne | 1.99.10 |
| 94 | 10 déc. | Prévention : un bruit d'impact du chariot se fait entendre en ouvrant la section | chariot | en ligne | 1.99.11 |
| 95 | 10 déc. | Fin d'une situation de Prévention : le bouton « Démonstration suivante » devient jaune éblouissant au survol ; le remplacer par une couleur sobre | chariot | en ligne | 1.99.12 |
| 96 | 10 déc. | Textes trop complexes ; titres des situations de Prévention à revoir (« Freinage, charge haute » : dire le bon geste, ex. freiner avec la charge basse) ; revoir le choix de présentation | chariot | en ligne | 1.99.13 |
| 97 | 10 déc. | Permettre au formateur de modifier lui-même les textes de la formation ; version pour les participants, sans modification, pour réviser avant la formation (demande de la direction) | chariot | retirée (demande 111) | 1.99.15 |
| 98 | 10 déc. | Accueil de Conduire : nouvelle narration (appliquer les règles apprises, commencer par la Découverte du simulateur puis les défis, conduite libre avec trace, suivre la progression) | chariot | en ligne | 1.99.14 |
| 99 | 10 déc. | « Score » en haut de l'écran de conduite et dans la visite : mettre le terme français (« Pointage ») | chariot | en ligne | 1.99.14 |
| 100 | 10 déc. | Évaluation et bilan : harmoniser « Fautes éliminatoires / graves » avec « écarts » (écart majeur, écart important) | chariot | en ligne | 1.99.15 |
| 101 | 10 déc. | Fin d'un défi : la consigne « fourches au sol, à plat (1-2° d'inclinaison) » garde les commandes en évidence même une fois faite ; le frein P termine le défi | chariot | en ligne (arrêt en deux étapes, tolérance 1°, aide si les fourches penchent vers l'arrière) | 1.99.16 |
| 102 | 10 déc. | Arrivée dans un défi : remplacer la plongée du haut vers le chariot par une prise de contact douce et courte (1 à 2 s), mouvements coordonnés dans le même sens | chariot | en ligne (un seul mouvement : trois quarts arrière en hauteur, puis rotation et descente jusqu'à la vue poursuite, 3 s) | 1.99.16 |
| 103 | 10 déc. | Schéma de la manette : la croix verte (positionneur) ne ressemble pas à la croix de la manette ; icônes « regarder à gauche / droite » illisibles (un œil ou un personnage) ; gâchettes accélérateur / frein : flèches vers le haut et vers le bas (avancer, reculer) au lieu du chariot de côté | chariot | en ligne (croix à quatre bras égaux, œil qui regarde à gauche / droite, flèches haut / bas sur les gâchettes) | 1.99.17 |
| 104 | 10 déc. | Bouton B de la manette : y mettre les vues cinéma, poursuite, fourches? Risque de confusion avec le bouton Vue ; bouton libre pour une fonction utile, à proposer plus tard | chariot | réglée : B reste libre en conduite (retour dans les menus) ; le gyrophare s'allume avec le moteur | |
| 105 | 10 déc. | Conduire : cases cochées sur les défis réussis | chariot | en ligne (coche verte sur l image du défi réussi, compte ✓ n / total par niveau) | 1.99.18 |
| 106 | 10 déc. | Déterminants : article défini au lieu de l'indéfini dans des phrases générales (« transporter la charge basse » → « une charge basse ») ; relire tous les textes | chariot | en ligne (10 phrases corrigées : « avec une charge basse », « transporter une charge ») | 1.99.18 |
| 107 | 10 déc. | Ludification de la conduite : étoiles ou récompense par défi et par niveau (12 défis, 4 par niveau ; progression 1 / 4…), barème indulgent (petits contacts non pénalisés ; seuls les écarts majeurs arrêtent) | chariot | à discuter (proposition de barème) | |
| 108 | 10 déc. | Déplacer « Replacer les étapes dans l'ordre » (procédures guidées) de Conduire vers Révision ; page Révision : les deux activités en haut (étapes en ordre ; quiz de révision), puis un accordéon (Suis-je prêt?, 10 règles d'or, etc.) | chariot | prête | 1.99.20 |
| 109 | 10 déc. | Bouton de narration : l'icône affichée quand la narration joue n'a aucun rapport avec les autres ; la retravailler | chariot | prête (lecture / pause au trait, fond léger comme le porte-voix) | 1.99.19 |
| 110 | 10 déc. | Menu rentré (rail) : outils (narration, plein écran, lecture / pause, A+ A−, réglages) mal alignés ; les aligner | chariot | prête (tous les outils centrés sur le rail) | 1.99.19 |
| 111 | 10 déc. | Retirer la page d'édition des textes (crainte de modifications volontaires du contenu) | chariot | prête (page retirée du site ; branche de corrections supprimée) | 1.99.19 |
| 112 | 10 déc. | Accueil : « Ma première formation / Je n'ai jamais conduit » trop négatif ; dire « Je découvre » | chariot | prête (« Je découvre » : « Je découvre le chariot élévateur, une section à la fois. ») | 1.99.20 |
| 113 | 10 déc. | Accueil : réécrire le mot de bienvenue et la narration (attention constante, stabilité, lois et règlements, pièces du chariot, bonnes et moins bonnes pratiques, quiz, mise en pratique en défis de conduite au bas du menu) | chariot | prête | 1.99.21 |
| 114 | 10 déc. | Accueil : pendant la narration, la présentation s'anime (chaque section du menu mise en évidence quand la voix en parle) ; jamais sans narration | chariot | prête | 1.99.21 |
| 115 | 11 déc. | iPhone portrait, Sécurité : vignettes des fiches trop petites, sans texte ; les agrandir et afficher leur titre | chariot | prête (vignettes de 148 px avec leur titre) | 1.99.22 |
| 116 | 11 déc. | Téléphone, Sécurité : réduire l'espace vide entre les vignettes et la fiche | chariot | prête (≈ 30 px de moins) | 1.99.23 |
| 117 | 11 déc. | Sécurité : refaire la page sur le modèle de la page Le chariot (cartes en haut plus grandes, toujours titrées, même à 150 % et sur téléphone ; texte à gauche 2/3, dessin à droite 1/3 ; en bas, zone descriptive avec navigation gauche-droite qui fait défiler chaque point de chaque carte) ; revoir le rôle de l'encadré mis en évidence (introduction ou conclusion des points) | chariot | prête (encadré = introduction, sans ⚠ ; navigation ‹ › point par point) | 1.99.24 |
| 118 | 11 déc. | Démonstration d'une mission : trop de temps entre les étapes (surtout entre la 1re et la 2e du premier défi) ; rendre plus fluide ; vérifier le rôle de la narration | chariot | en ligne | 1.99.25 |
| 119 | 11 déc. | Pendant la démonstration : griser les éléments cliquables (commandes bloquées) pour montrer qu'on ne peut pas intervenir | chariot | en ligne | 1.99.25 |
| 120 | 11 déc. | Approche du palettier : deux compteurs de distance successifs (le premier arrive à 0, un second apparaît) ; n'en garder qu'un | chariot | en ligne | 1.99.25 |
| 121 | 11 déc. | Conduite : réduire de 10 % la largeur des colonnes gauche et droite, sans réduire la taille des caractères | chariot | en ligne | 1.99.25 |
| 122 | 11 déc. | Stabilité, vue de côté des fourches : dessiner la palette (et la charge) portée, toujours, pour juger la profondeur sur le palettier | chariot | en ligne | 1.99.25 |
| 123 | 10 déc. | Défis : 3 étoiles par défi (réussi, 85, 95 points), 12 par niveau, récompense au niveau terminé | en ligne | 1.99.26 |
| 124 | 10 déc. | Démonstration : narration qui nomme les touches et commente les bons gestes (forme positive, rappel) | en ligne | 1.99.26 |
| 125 | 11 déc. | Sécurité : encadré du bas = synthèse encourageante par fiche, sans répétition ; retirer la tuile Quiz ; cartes plus étroites, toutes sur une ligne | en ligne | 1.99.27 |
| 126 | 11 déc. | Menu : progression (ressources consultées, crochets) en haut à la place de la version ; version en bas ; seulement en mode individuel | en ligne | 1.99.27 |
| 127 | 11 déc. | Retirer les cartes Quiz (quiz proposé quand tout est vu) ; compteur : documentation seulement, quiz = 10 points ; Révision : carte Quiz de même taille, retirer la note du bas | en ligne | 1.99.28 |
| 128 | 11 déc. | Éditeur de textes pour le formateur, sur téléphone (section → carte → paragraphe, dictée, Enregistrer), accès réservé ; réexpliquer l'accès | prête | artéfact |
| 129 | 11 déc. | Éditeur : formateur autonome (accès par courriel, ses corrections vont en ligne sans le propriétaire) | en attente (réponse) | — |
| 130 | 11 déc. | Sécurité : lecture guidée (paragraphe choisi en évidence, autres pâlis ; défilement = tout égal), option dans les réglages, points plus espacés | en ligne | 1.99.29 |
| 131 | 11 déc. | Mode individuel : quiz refusé = section suivante ouverte quand même ; le quiz est reproposé à chaque retour dans la section (Non = rester sur la page) ; idem pour toutes les sections | en ligne | 1.99.30 |
| 132 | 11 déc. | Test de classement (J'utilise déjà) : couvrir toute la matière (chaque fiche, chaque film, les pièces) | en ligne | 1.99.31 |
| 133 | 11 déc. | Accueil : « présente les lois, les règlements, les pièces du chariot, ainsi que des mises en situation (situations à risque et bonnes pratiques) » au lieu de « bonnes et moins bonnes pratiques » | en ligne | 1.99.32 |
| 134 | 11 déc. | Téléphone : barre du bas épurée (Accueil = menu des sections, Chariot retiré, Pratique gardée, narrateur et options courantes en bas, options avancées en bas à droite) ; retirer le menu du haut à droite | en ligne | 1.99.32 |
| 135 | 11 déc. | Réglages (animateur) : retirer les options de développement ou sensibles, regrouper en sections, présentation plus standard | en ligne | 1.99.32 |
| 136 | 11 déc. | Narration de l'accueil : suivre le texte affiché ; présenter les sections brièvement ; la plateforme s'adapte (Je découvre / J'utilise déjà = test de classement, nombre de questions) | en ligne | 1.99.33 |
| 137 | 11 déc. | Pictogramme « créé avec l'IA » dans l'avertissement du bas de l'accueil ; rapport dans la Messagerie : quel niveau et quelle icône | en ligne | 1.99.33 |
| 138 | 11 déc. | Pictogramme : « Créé avec l'IA · Certifié par le formateur » ; question sur les droits et la rémunération | en ligne | 1.99.34 |
| 139 | 11 déc. | Avertissement de l'accueil plus élégant à 150 % (lien GitHub seul sur sa ligne) ; « Vérifié par le formateur » avec un sceau de qualité | en ligne | 1.99.35 |
| 140 | 11 déc. | Messagerie : s'inspirer de la nouvelle messagerie du projet Visite 360 (plus efficace) | en ligne | messagerie |
| 141 | 11 déc. | Licence Creative Commons BY-NC-SA 4.0 (réutilisation gratuite, obligation de nommer l'auteur, sans usage commercial) | en attente (nom à inscrire) | — |
| 142 | 11 déc. | Accueil : narration = le texte affiché, sans couper ; les sections clignotent pendant la lecture sans arrêter ; « Conduire » renommé « Simulateur » (simulateur de conduite sécuritaire) ; pictogrammes IA tout en bas de la page, comme une note de bas de page | en ligne | 1.99.36 |
| 143 | 11 déc. | Reporter les modifications (ton, textes, interface) sur les autres formations ; livraison prochaine du chariot | guide rédigé (`docs/signature-formation.md`) ; transpositions à venir : pont roulant, chargeur sur roues, camion-grue | — |
| 144 | 11 déc. | Sécurité : la présentation nomme les cartes par leur titre affiché, la carte nommée s'éclaire au même moment ; ensuite lecture du texte, puis « appuyez sur Suivant » | en ligne | 1.99.37 |
| 145 | 11 déc. | Stabilité : triangle (2 roues avant, essieu arrière) mis en évidence quand la voix le nomme, et présenté même sans voix ; puis centre de gravité ; petit volant qui tourne avec les roues arrière, le centre de gravité se déplace | en ligne | 1.99.37 |
| 146 | 11 déc. | Sécurité : le cadre bleu du point en évidence perd son côté droit (caché par la zone de défilement) | en ligne | 1.99.37 |
| 147 | 11 déc. | Fiche Charges spéciales : réécrire a), b), d) selon la dictée (charge longue en virage, pile sans retenue, positionneur) ; c) inchangé | en ligne | 1.99.38 |
| 148 | 11 déc. | Fiches Cadre légal, Stabilité, Centre de gravité : réécrire selon la dictée du formateur (formation + pratique supervisée, CNESST, âge, ceinture, responsabilité partagée, vigilance, conduite par l'arrière, pivot, charge basse) | en ligne | 1.99.38 |
| 149 | 11 déc. | Fiches Centre de gravité (suite), Quai et remorque, Pentes et rampes : réécrire selon la dictée | en ligne | 1.99.39 |
| 150 | 11 déc. | Centre de gravité : l'image anime chaque point lu (a, b, c, d), sobrement (ex. vitesse affichée en km/h, en français) | reçue | — |
| 151 | 11 déc. | Fiches Propane et batteries, Circulation et piétons, Levage de personnes : réécrire selon la dictée | en ligne | 1.99.40 |
| 152 | 12 déc. | Qualité des phrases (manuel technique, OQLF, BDL, langage clair, analyse façon Antidote) : processus de révision répété, note par formation, liste de corrections, même niveau pour les quatre formations ; faire avancer pont roulant, chargeur sur roues, camion-grue | toutes | fait : 4 formations ≥ 90 (`docs/qualite/`) | — |
| 153 | 12 déc. | Les agents ne perdent jamais le fil (état écrit dans `docs/qualite/suivi.md`, reprise après relance) ; ajouter un agent critique indépendant | toutes | en cours | — |
| 154 | 12 déc. | Cible de qualité des textes : 90/100 (aucun critère du jury sous 8) ; publier chaque formation dès qu'elle atteint ce niveau | toutes | fait : chariot 91,6 (1.99.42), pont 90,3 (0.9.14), chargeur 90,3 (0.8.37), camion-grue 90,2 (0.8.24) | — |
| 155 | 12 déc. | Commandes communes aux simulateurs : la manette et le clavier du chariot servent de modèle (gâchettes = avancer / freiner ou reculer) ; mêmes principes pour chaque appareil, avec les adaptations nécessaires ; à proposer au propriétaire | toutes | audit en cours | — |
| 156 | 12 déc. | Réglages de chaque formation : une section « Sources de référence » qui liste les sources utilisées pour rédiger les textes (lois, règlements, normes, guides de la CNESST, OQLF) | toutes | inventaire en cours ; intégration après la révision des textes | — |
| 157 | 12 déc. | Ton des formations : celui des guides de la CNESST (consigne + raison technique, risque nommé par son mot exact, « ne… jamais » pour une interdiction absolue), en gardant « vous » et l'impératif | toutes | appliquée (tours 2 et 3 des quatre formations) | — |
| 158 | 12 déc. | Compétence d'écriture en français (`redaction-formation-fr`) : enregistrée au compte, mise dans le dépôt du simulateur, partagée avec les autres formations ; appelée à chaque révision de texte | toutes | prête (dépôt du chariot) | — |
| 159 | 12 déc. | Coup d'œil de côté (Réglages) : regarder du côté de l'objet proche, pas du côté opposé ; la vue montre la distance entre la pointe des fourches et l'objet, pour placer la charge avec précision | chariot | publiée | 1.99.44 |
| 160 | 12 déc. | Fiche Stabilité : remettre de l'animation, synchronisée avec la voix (3 appuis qui s'allument, centre de gravité, volant gauche-droite et centre de gravité qui se déplace vers l'extérieur du virage) | chariot | publiée | 1.99.45 |
| 161 | 12 déc. | Fiche Quai et remorque : bout du niveleur en biseau (passage en douceur) ; béquille : on laisse faire | chariot | publiée | 1.99.45 |
| 162 | 12 déc. | Animations des illustrations : jouer une fois au moment où la voix en parle, sans boucle qui dérange ; rejouer en touchant l'image | chariot (puis les autres) | publiée | 1.99.47 |
| 163 | 12 déc. | Dessins du chariot vu de côté (Circulation et piétons, et les autres) : le volant penchait vers l'avant ; il doit être perpendiculaire à la colonne, qui penche vers le cariste | chariot | publiée | 1.99.45 |
| 164 | 12 déc. | Le chariot → Pédales et commandes : levier de levée, d'inclinaison et du positionneur vus avec leur effet (le levier bouge, le mât monte ou s'incline, les fourches s'écartent) ; à la présentation du mât, le levier bouge aussi | chariot (puis les autres) | publiée | 1.99.46 |
| 165 | 12 déc. | Prévention, lecteur : une seule ligne du temps (barre rouge, points des moments clés, barre verte, libellés au-dessus) ; reporter toutes les corrections aux autres formations | chariot (puis les autres) | publiée | 1.99.46 |
| 166 | 12 déc. | Messagerie : retirer les questions déjà répondues (règle permanente) | messagerie | faite (niveau IA, licence, poste latéral, 10 mètres, sections du chargeur retirées) | — |
| 167 | 12 déc. | Questions au propriétaire : toujours dans la Messagerie ; elles restent et sont rappelées tant qu'il ne répond pas ; retirées dès la réponse ; Messagerie mise à jour à chaque échange | messagerie | appliquée (consigne dans CLAUDE.md) | — |
| 168 | 12 déc. | Illustrations de la Sécurité : dessin immobile quelques secondes, puis une animation qui montre ce que dit chaque point (une fois, au plus deux), allongée au besoin ; garder le dessin de côté, sans 3D ; même chose pour les autres formations | toutes | chariot publié (1.99.47 : délai, Pentes ; 1.99.48 : toutes les fiches de Sécurité) ; autres formations à suivre | 1.99.48 |
| 169 | 12 déc. | Chargeur : regrouper les 26 fiches de Sécurité en environ 9 thèmes (points a, b, c, rien de retiré) ; reporter aux 3 autres formations les demandes 162, 164, 165, 168 | chargeur, pont, camion | en cours | — |
| 170 | 12 déc. | Sceau de l'accueil : « Révisé et approuvé par un formateur » (au lieu de « Vérifié par le formateur ») | toutes | chariot publié ; autres formations avec le report | 1.99.50 |
| 171 | 12 déc. | Chargeur sur roues : rattraper le chariot (parité 36 %) ; d'abord la structure (accueil à deux choix, test de classement, quiz non bloquant, trois apparences, menu escamotable, « Simulateur », téléphone, Réglages en sections, note du bas), ensuite Prévention (films) | chargeur | en cours | — |
| 172 | 12 déc. | Contact avec une ligne électrique : pas de distance chiffrée (la CNESST n'en donne pas) ; écrire « loin de la machine, de la charge et des câbles » (camion-grue, chargeur et toute formation concernée) | toutes | camion-grue fait : aucune distance après un contact ; la distance d'approche de 3 m reste (CSTC 5.2.1, CNESST Tolérance zéro) | camion 0.8.26 |
| 173 | 12 déc. | Valeurs non prescrites : charge « le plus bas possible, environ 10 à 15 cm » (repère, pas une exigence) ; près d'un piéton, pas de 4 km/h : circuler lentement et avec précaution (formulation claire, brève, qui explique) ; 3 longueurs : même traitement si aucune source | toutes | chariot fait : sans 4 km/h ni 3 longueurs (7 à 8 m à 12 km/h, DC600) ; charge le plus bas possible, environ 10 à 15 cm | 1.99.53 |
| 174 | 12 déc. | Licence CC BY-NC-SA 4.0 dans toutes les formations : « Conçu par Mathieu Ouellet, conseiller pédagogique du numérique » ; droits au Service aux entreprises du Centre de services scolaire de Kamouraska–Rivière-du-Loup (nom écrit au long) ; mention visible pour qui veut réutiliser | toutes | chariot fait (accueil, Réglages, README) ; 3 autres à faire | 1.99.51 |
| 175 | 12 déc. | Commandes communes aux 4 simulateurs (suite de 155) : vérifier, puis placer chaque fonction sur la manette, dans toutes les situations, sur le modèle du chariot | toutes | décidée ; à faire après le lot 1 du chargeur | — |
| 176 | 12 déc. | Sources de référence dans les Réglages de chaque formation (suite de 156) : prioritaire, la qualité sera jugée par les pairs | toutes | chariot fait (Réglages, « Sources et licence ») ; 3 autres à faire | 1.99.51 |
| 177 | 12 déc. | Page d'accueil GitHub (mathieuocp.github.io) : le propriétaire y voit « mis à jour le 7 décembre » | site | à vérifier | — |
| 178 | 12 déc. | Chargeur sur roues : regrouper comme le chariot (Stabilité → fiches de Sécurité ; Le poste → section Le chargeur ; Techniques → fiches de Sécurité, puis films de Prévention) ; continuer jusqu'à une formation semblable au chariot | chargeur | regroupement en ligne ; suite en cours | chargeur 0.9.0 |
| 179 | 12 déc. | Pont roulant : à 150 %, le menu change de taille en arrivant sur Prévention ; vérifier la taille du menu sur toutes les pages (consigne A− / A+) | pont | en ligne | pont 0.9.15 |
| 180 | 12 déc. | Avant de dire qu'une formation ressemble au chariot : la parcourir comme le propriétaire (chaque section, 100 % et 150 %, trois apparences) et corriger ce qui ne marche pas | toutes | consigne | — |
| 181 | 12 déc. | Messagerie en trois parties : ce qui est fait, ce qui reste à faire ou est suggéré, les questions ; elle sert d'abord aux questions du propriétaire | messagerie | en ligne | messagerie |
| 182 | 12 déc. | Chariot (trouvé au contrôle du chargeur) : accueil à 1366×768 à 150 %, le texte d'état est écrasé à côté du bouton « Débuter la section 1 », qui le chevauche ; et à 911 px, le panneau des pièces couvre la vue 3D, menu ouvert | chariot | à faire | — |
| 183 | 12 déc. | Inventaire, dans la Messagerie, des questions restées sans réponse dans toutes les conversations des formations ; les traiter une à la fois | messagerie | en cours | — |
| 184 | 12 déc. | Extincteur : pas ajouté à la liste d'inspection (pas d'exigence trouvée) ; la fiche de la pièce dit de vérifier l'aiguille, et que l'examen complet se fait à l'entretien périodique de l'employeur (date sur l'étiquette) | chariot (puis les autres) | publiée | 1.99.52 |
| 185 | 12 déc. | Nom du chargeur : garder « chargeur sur roues » et dire avec délicatesse que les textes officiels l'appellent aussi « chargeuse » ou « chargeuse frontale » (fiche de la machine) | chargeur | publiée | chargeur 0.9.2 |
| 186 | 12 déc. | Inspection avant utilisation : trop longue? Analyser ce que la formation montre et ce que les documents officiels exigent ; raccourcir si possible (jamais plus longue), en couvrant la formation et la vraie vie | chariot (puis les autres) | en ligne | — |
| 187 | 12 déc. | Rigueur des faits, dans les quatre formations : toute information vérifiée dans les documents officiels consultés, jamais inventée ; les textes portent déjà les consignes du formateur (révision finale à venir) | toutes | consigne (CLAUDE.md) | — |
| 188 | 12 déc. | Chargeur : passer de 11 à 9 thèmes de Sécurité (réduire l'information quand c'est possible, rien de perdu) | chargeur | transmise à la conversation « Qualité rédactionnelle » | — |
| 189 | 12 déc. | Camion-grue : plan plus serré sur les leviers dans la vue 3D | camion-grue | transmise à la conversation « Qualité rédactionnelle » | — |
| 190 | 12 déc. | Caméraman des films de Prévention (les quatre formations) : chaque plan montre l'essentiel (quoi faire, quoi ne pas faire, où regarder) ; ex. gros plan du rapprochement flèche–ligne électrique au camion-grue ; plusieurs prises de vue permises, sans trop en mettre ; style simple, « un peu bonhomme », à doser | toutes | transmise ; à vérifier film par film | — |
| 191 | 12 déc. | Messagerie à jour à chaque résultat ou question, avant de répondre ; la voix annonce les parties (fait, reste à faire, question) et finit par « Avez-vous d'autres demandes ou d'autres questions? » | messagerie | appliquée | — |
| 192 | 12 déc. | Contrôleur imprimé en 3D : gardé pour plus tard, en bas de la liste | chariot | reportée | — |
| 193 | 12 déc. | Pont roulant : continuer à montrer le risque d'abord, puis la bonne pratique, comme au chariot | pont | transmise à la conversation « Qualité rédactionnelle » | — |
| 194 | 12 déc. | Noms exacts des 5 vieilles branches du chariot à supprimer (le propriétaire les supprime) | chariot | faite : supprimées par le propriétaire, vérifié | — |
| 195 | 12 déc. | Fichier Excel du camion-grue (onglet Contexte et consignes) : question expliquée | camion-grue | abandonnée (demande 200) | — |
| 196 | 12 déc. | Accessibilité (WCAG, SGQRI 008) : audit du chariot fait (aucune erreur AA), proposer des améliorations sans changer la mise en page : zoom aux doigts hors conduite, repères main/nav | les quatre | chariot en ligne ; autres à suivre | 1.99.53 |
| 197 | 12 déc. | Étoiles aux défis du chariot : oui (déjà en ligne depuis 1.99.26, demande 123 ; question périmée) | chariot | en ligne | 1.99.26 |
| 198 | 12 déc. | Pont roulant : oui, regrouper les petites corrections et publier une fois par série | pont | transmise à « Qualité rédactionnelle » | — |
| 199 | 12 déc. | Homogénéité des quatre formations : tour systématique des demandes « les quatre » à la fin de chaque série | les quatre | transmise à « Qualité rédactionnelle » | — |
| 200 | 12 déc. | Fichier Excel du camion-grue et relecture par Copilot : abandonnés. Qualité des textes = priorité, égale dans les quatre formations ; ton actuel gardé (intention bienveillante, pas le ton) ; facile à comprendre, cohérent avec images et narration | les quatre | notée (CLAUDE.md) ; transmise à « Qualité rédactionnelle » | — |
| 201 | 12 déc. | Vérifier que les trois autres formations suivent vraiment les décisions du chariot | les quatre | audit fait : suivent pour l'apparence, le menu, le sceau, les thèmes, le ton ; écarts transmis (10 m après contact au chargeur et au camion-grue, licence et sources, règles CLAUDE.md, inspection, zoom, extincteur, commandes communes) ; à revérifier après publication | — |
| 202 | 12 déc. | Note de l'auteur, courte (partage du savoir, gratuité, IA avec soin humain, satisfaction de la mission en éducation) | les quatre | chariot en ligne (Réglages, repliée) ; 3 autres transmises | 1.99.54 |
| 203 | 12 déc. | Durée des formations : narration mesurée (chariot 48 min, camion-grue 41, chargeur 34, pont 25 ; avec films et pauses ≈ 1 h 15, 1 h, 50 min, 45 min) ; comparer aux cours du SAE ; une ou plusieurs versions? | les quatre | mesurée ; durée actuelle retenue (preuve de concept), pas de fiche du SAE | — |
| 204 | 12 déc. | Suggestions pour augmenter la qualité (images gardées simples) ; comment créer de nouvelles formations au même niveau à partir de quelques demandes | les quatre | suggestions données (m74, m75) : note élargie (exactitude, cohérence, interface), tableau de parité automatique, code commun, essai avec participants, compétence « Nouvelle formation » + modèle | — |
| 205 | 12 déc. | Messagerie : nouveaux messages en bas (ne pas couper l'écoute en cours), reprise au message interrompu, arrêt après chaque question (Continuer), questions répondues à son rythme avec synthèse de celles qui restent | messagerie | en ligne | — |
| 206 | 12 déc. | Grille de parité (matrice, références croisées) des quatre formations, pour créer des formations de qualité égale plus efficacement | les quatre | faite : `tools/parite/parite.mjs`, page privée « Grille de parité des formations » (4110e80b-1795-46da-b96a-0361fb9c40de) | — |
| 207 | 12 déc. | Messagerie : montrer le travail en cours des agents | messagerie | en ligne : panneau « Travail en cours » (base `travaux`, en direct) | — |
| 208 | 12 déc. | Tableau de bord du contexte? Quand lancer une nouvelle conversation? | messagerie | réponse : pas de compteur fiable ; nouvelle conversation après un résumé ou à un grand sujet, passation à jour, suggérée par Claude (CLAUDE.md) | — |
| 209 | 12 déc. | Messagerie en tableau de bord : en haut, fixe pendant que les messages défilent, deux colonnes (en cours, à venir = liste de tâches) et l'avancement de chaque projet avec des jauges (parité, qualité des textes) | messagerie | en ligne : tableau de bord (jauges, en cours, à venir ; bases `projets`, `afaire`, `travaux`) | — |
| 210 | 12 déc. | Visite 360 pour une collègue : projet séparé ; faut-il une autre conversation? | autre projet | réponse : oui, nouvelle conversation avec son propre dépôt (m101) | — |
| 211 | 12 déc. | Chargeur sur roues en ligne : seulement 3 sections dans le menu ; le mettre au niveau du chariot (se servir de la grille de parité et de la démarche des nouvelles formations) | chargeur | en cours | — |
| 212 | 12 déc. | Films de Prévention : réactions physiquement crédibles (pont roulant, « Contourner les personnes » : le travailleur tombait de côté ; il doit tomber dans le sens de la poussée) ; se servir des modèles de physique dans les quatre formations | les quatre | pont corrigé (chute dans le sens de la vitesse de la charge, charge qui garde sa lancée) ; règle donnée à l'agent du chargeur ; audit des autres à faire | pont 0.9.20 |
| 213 | 12 déc. | Ralenti seulement quand il montre quelque chose (ex. centre de gravité qui sort du triangle) et seulement sur le moment essentiel ; sinon vitesse réelle avec arrêts sur image ; ne pas allonger la formation pour rien : un agent juge chaque film des quatre formations | les quatre | en cours (agent) | — |
| 214 | 12 déc. | Personnages homogènes dans les quatre formations (un seul modèle, réutilisé partout) ; casque de sécurité réaliste (coquille, suspension intérieure, serre-nuque à l'arrière ; pas de palette blanche bizarre devant les yeux) ; bibliothèque commune des éléments graphiques ; critère ajouté à la grille des nouvelles formations | les quatre | en cours (agent) | — |
| 215 | 12 déc. | Messagerie : pouvoir réécouter depuis le début ce qui a été lu en son absence ; boutons précédent / suivant | messagerie | en ligne : boutons Recommencer, Précédent, Suivant | — |
