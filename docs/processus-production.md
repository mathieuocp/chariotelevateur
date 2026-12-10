# Proposition : une petite maison d'édition pour les simulateurs du SAE

## Le constat

On a inventé les règles en cours de route, sur le chariot élévateur. Chaque remarque du propriétaire amène une correction, puis une autre. C'était normal pour un premier ouvrage, mais c'est coûteux. Il reste au moins quatre simulateurs à faire : camion-grue, chargeur sur roues, pont roulant, puis un cinquième.

Les maisons d'édition règlent ce problème avec trois choses :

1. un **guide maison**, écrit une fois et appliqué partout ;
2. des **rôles** distincts, chacun avec sa grille de vérification ;
3. une **chaîne de production** en étapes, avec une validation à la fin de chaque étape.

## 1. Le guide maison (une seule source de vérité)

Un seul document, commun aux cinq simulateurs. Il regroupe ce qui est aujourd'hui dispersé :

- **Charte pédagogique** : public (adultes, pas des joueurs), registre formateur/participant, une idée par phrase, le geste à la fin. On apprend en faisant : découverte, puis défis du plus simple au plus complexe, puis conduite libre.
- **Charte de rédaction** : français du Québec, loi 101 (aucune touche ni aucun mot anglais), pas d'abréviation à l'oral, vocabulaire officiel (Vue poursuite, Vue cabine, Vue fourches, Vue cinéma ; « Bonne pratique »).
- **Standard de présentation** : les règles R1 à R11 validées par Gemini, images d'abord, tailles de texte, Classique par défaut.
- **Standard technique** : 3D plafonnée à 1080p, son qui fonctionne sur iPhone, tests automatiques, numéros de version.
- **Gabarits** : la visite guidée, le clavier, la carte Commandes, la manette, la Messagerie, la page Nos formations.

Règle d'or : **chaque nouvelle remarque du propriétaire devient une règle du guide**, puis on l'applique aux cinq simulateurs. On ne redécouvre plus la même chose.

## 2. L'équipe (des agents, chacun avec un rôle et une grille)

| Rôle | Ce qu'il fait | Qui |
|---|---|---|
| Direction de production | Plan, registre des demandes, une question à la fois au propriétaire, coordination | Claude (principal) |
| Expert du métier | Exactitude des règles de sécurité, gestes, normes | **Le propriétaire** (formateur), validation seulement |
| Conception pédagogique | Objectifs, modules, activités, évaluation, progression | Agent pédagogue, plus Gemini en relecture |
| Rédaction et révision | Textes, narration, ton, loi 101 | Agent réviseur |
| Direction artistique | Standard de présentation, images, cohérence visuelle | Agent graphiste |
| Intégration 3D et technique | Modèles, physique, code, performance, son | Agent intégrateur |
| Contrôle de qualité | Vérifie chaque demande et chaque grille sur des captures | Agent contrôleur (économique, indépendant) |
| Essai par un participant | Joue un adulte non joueur, sur ordinateur et iPhone, et note où il bloque | Agent essayeur |

Chaque rôle a sa **grille de vérification écrite**. Le contrôleur passe toutes les grilles avant chaque mise en ligne.

## 3. La chaîne de production (pour chaque simulateur)

1. **Devis** : objectifs, modules, évaluation, liste des pièces et des défis. Le propriétaire le valide **une fois**.
2. **Scénario** : tous les textes et la narration, révisés, puis validés par l'expert du métier.
3. **Production** : 3D, écrans, activités, en appliquant les gabarits du guide.
4. **Contrôle** : grilles de chaque rôle, essai par un participant, captures (ordinateur, portable à 150 %, iPhone).
5. **Validation** : une seule question au propriétaire, avec images. Puis mise en ligne.
6. **Retour d'expérience** : ce qu'on a appris entre dans le guide.

Le propriétaire n'intervient qu'à trois moments : le devis, la validation du contenu, la mise en ligne. Le reste est vérifié avant de lui arriver.

## 4. Mise en place proposée

1. Écrire le guide maison à partir de ce qui existe (CLAUDE.md, règles de présentation, registre).
2. Définir les agents et leurs grilles dans les dépôts.
3. Faire une trousse commune (visite, clavier, Messagerie, standard de présentation) pour les quatre autres simulateurs.
4. Essai pilote sur le camion-grue : appliquer le guide, mesurer le nombre d'allers-retours, ajuster.
