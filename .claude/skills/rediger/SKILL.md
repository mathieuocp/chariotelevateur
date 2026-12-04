---
name: rediger
description: Rédige ou révise les textes de la formation (fiches de sécurité, narration, légendes, explications de quiz, consignes de défis, règles d'or, messages de conduite) dans un français du Québec neutre, clair, riche et précis, digne d'un ouvrage professionnel sur la conduite sécuritaire du chariot élévateur. À utiliser chaque fois qu'on écrit ou modifie un texte destiné à l'apprenant, ou quand l'utilisateur dit « reformule », « réécris », « le texte sonne mal », « trop robotique », « trop négatif ».
---

# Rédiger les textes de la formation

Les textes de la formation se lisent comme un bon manuel de référence : un spécialiste qui explique à un
collègue en formation. Ils sont exacts, sobres et agréables à lire ou à entendre (la narration lit les
mêmes phrases).

## 1. Le registre

- **Neutre et informatif.** On décrit des faits, des causes et des gestes. Pas d'alarmisme, pas de
  reproche, pas de ton publicitaire ni d'enthousiasme forcé (« super », « génial », points d'exclamation
  en série).
- **Orienté vers la prévention.** On parle de *prévention*, de *bonne pratique*, de *pratique à risque*, de
  *situation dangereuse*, plutôt que d'*accident* ou de *faute*. On présente ce que fait le cariste
  compétent : « Un cariste formé reconnaît… », « Le cariste vérifie… ».
- **Bienveillant et responsabilisant.** On s'adresse à l'apprenant au « vous », comme à un professionnel
  capable de juger ; on explique pour qu'il comprenne, pas pour lui faire peur.
- **Le pourquoi, puis l'action.** D'abord le phénomène physique ou le risque (en une phrase), ensuite le
  geste attendu, à l'impératif : « Une charge haute déplace le centre de gravité vers le haut et réduit
  la stabilité latérale. Circulez fourches basses, mât incliné vers l'arrière. »

## 2. Le registre écrit d'un manuel technique

La narration lit le texte, mais le texte reste celui d'un **manuel technique** : on ne « parle » pas à
l'apprenant comme un animateur. À proscrire, à l'écrit comme dans la narration :

- les tournures de l'oral et d'animation : « vous allez voir », « vous allez apprendre », « on va »,
  « voyons », « revoyons », « voici », « vient maintenant », « c'est parti », « allons-y », « petit »
  (« un petit quiz »), « super », « bravo » ;
- les annonces au futur de ce que l'apprenant fera : décrire plutôt ce que **contient** la section
  (« Cette étape présente… », « Cette séquence montre… », « Le tableau résume… ») ;
- les verbes d'interface vagues : « cliquez ici pour… » → « La vignette ouvre… », « Sélectionnez… » ;
- « Objectif : … » lu à voix haute : préférer une phrase (« Cette étape vise à… »).

Préférer les tournures du manuel : présent de description, sujets précis (« le cariste », « le
chariot », « cette étape »), impératif seulement pour les consignes de sécurité et de manœuvre.

Exemples :
- « Vous allez observer des situations réelles, rejouées. » → « Cette étape analyse des situations de
  travail réelles, reconstituées en trois temps. »
- « Revoyons-la au ralenti. » → « La même séquence, au ralenti. »
- « Vient maintenant la pratique. » → « Pratique : la conduite. Les activités de conduite mettent en
  application les règles étudiées en théorie. »

## 3. La langue

- **Phrases complètes et naturelles**, avec sujet, verbe et articles. Jamais de style télégraphique
  (« Charge basse, mât arrière ») dans le contenu destiné à l'apprenant, sauf dans les libellés très
  courts d'interface (boutons, étiquettes).
- **Vocabulaire précis et varié.** Employer le terme technique juste (*mât*, *tablier porte-fourches*,
  *contrepoids*, *triangle de stabilité*, *centre de gravité combiné*, *capacité nominale*, *plaque de
  capacité*, *essieu directeur*, *frein de stationnement*, *niveleur de quai*, *cale de roue*, *retenue de
  remorque*) et le définir à sa première apparition. Éviter les répétitions par des synonymes exacts
  (*chariot*, *chariot élévateur*, *engin*), jamais approximatifs.
- **Verbes concrets** plutôt que tournures vagues : *incliner, abaisser, engager, dégager, ralentir,
  immobiliser, vérifier, signaler* — pas *faire attention à*, *gérer*, *s'assurer de bien*.
- **Une idée par phrase**, 25 mots au plus en général. Paragraphes de deux à quatre phrases.
- **Français du Québec** : *quart de travail*, *cariste*, *stationnement*, *courriel*, *palettier*,
  *quai de chargement*, *ceinture de sécurité*, *klaxon*. Unités du SI avec espace insécable
  (« 1,5 m », « 10 km/h », « 1 200 kg »), virgule décimale.
- **Typographie** : guillemets « » avec espaces, deux-points et point-virgule précédés d'une espace,
  majuscules accentuées (« À », « É »), apostrophe typographique ou droite selon le fichier (rester
  cohérent avec le texte voisin).
- **Loi 101** : noms de touches et de commandes en français (Maj, Échap, Entrée ; manche, gâchette,
  bouton supérieur gauche…). Le marquage imprimé (LB, RB, L1…) seulement entre parenthèses, après.

## 4. Le fond

- **Exactitude réglementaire.** S'appuyer sur le RSST (art. 256 et suivants), la norme CSA B335 et les
  publications de la CNESST. Ne pas inventer de chiffres : si une valeur n'est pas certaine, formuler sans
  chiffre ou vérifier. Les références légales vont entre parenthèses (la narration ne les lit pas).
- **Expliquer la physique simplement** : centre de gravité, transfert de masse au freinage et en virage,
  moment de la charge par rapport à l'essieu avant, effet de la hauteur et de l'inclinaison du mât,
  adhérence selon le sol. Une image concrète vaut mieux qu'une formule.
- **Nuancer juste** : distinguer ce qui est obligatoire (« doit »), recommandé (« il est préférable »)
  et simplement utile.
- **Mots clés en gras** (`**…**`) dans les fiches : le concept ou le geste à retenir, deux ou trois par
  paragraphe au plus.

## 5. Les formats

| Texte | Forme attendue |
| --- | --- |
| Fiche de sécurité (`src/data.js`) | Titre nominal ; deux à quatre phrases : constat, raison, geste. |
| Narration (`src/course.js`) | Phrases parlées, fluides, sans abréviation ni symbole ; chiffres écrits pour être bien prononcés. |
| Consigne d'étape ou de défi | Une phrase à l'impératif, avec la touche entre parenthèses : « Inclinez le mât vers l'arrière (T). » |
| Explication de quiz | Pourquoi la bonne réponse est bonne, en une ou deux phrases, sans juger l'erreur. |
| Légende d'image | Ce que l'image montre, puis ce qu'il faut y remarquer. |
| Message de conduite (alerte) | Bref, factuel, avec le geste correctif : « Vitesse élevée en virage : ralentissez avant de tourner. » |

## 6. Relecture avant de livrer

1. Lire le texte à voix haute (mentalement) : sonne-t-il comme un formateur expérimenté ?
2. Chercher et remplacer les tournures orales de la section 2 (« vous allez », « voici », « on va »,
   « maintenant »…) ; *accident* → *prévention / situation dangereuse* ; tournures négatives ou
   culpabilisantes → formulation de la bonne pratique ; style télégraphique → phrase complète.
3. Vérifier les termes techniques, les unités, la typographie et la Loi 101.
4. Après une modification de narration, rien d'autre à faire : l'enregistrement est régénéré
   automatiquement à la fusion (`narration.yml`). Ajouter dans `forVoice` (`src/voice-text.js`) toute
   correction de prononciation nécessaire.

## Exemples

- Télégraphique : « Inspecter avant chaque quart. » → **Professionnel** : « Inspectez le chariot avant
  chaque quart de travail : une fuite, un pneu endommagé ou un frein faible se repèrent en quelques
  minutes. »
- Négatif : « Si vous roulez charge haute, vous allez renverser. » → **Neutre** : « Une charge transportée
  en hauteur élève le centre de gravité et réduit la stabilité ; circulez fourches à 10 à 15 cm du sol. »
- Vague : « Faites attention au sol. » → **Précis** : « Sur un sol lisse ou poussiéreux, l'adhérence
  diminue : freinez plus tôt et plus progressivement. »
