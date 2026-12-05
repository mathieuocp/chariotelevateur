---
name: publier
description: Publie la version en cours du simulateur — monte la version, compile, teste, commit, push, crée la pull request vers main, la fusionne et vérifie que GitHub Pages sert la nouvelle version. À utiliser à la fin de chaque série de modifications, ou quand l'utilisateur dit « publie », « pousse », « fusionne », « mets en ligne ».
---

# Publier le simulateur

Dépôt : `mathieuocp/simulateur-chariot-elevateur`. Le site est servi par GitHub Pages depuis `main`.
Arguments possibles : `minor`, `major` ou une version `x.y.z` (par défaut : `patch`).

Faire **toutes** les étapes, dans l'ordre, sans s'arrêter après le push : le site n'est à jour qu'après la fusion.

## 1. Version et vérification ciblée

```bash
git fetch -q origin main && git merge -q --no-edit origin/main
npm run version:bump            # ou : npm run version:bump -- minor
npm run build
```

**Ne pas relancer toute la batterie ici** : la 3D sans carte graphique est lente, et GitHub refait tous les
tests sur la pull request (action « Tests »), avant la fusion. Ici, seulement :
- une vérification à l'écran (Playwright) de ce qui a changé, déjà faite pendant le travail ;
- le ou les tests liés aux pages touchées, en parallèle : `node tools/tests-paralleles.mjs <noms>`

| Partie modifiée | Tests à lancer |
| --- | --- |
| Panneaux de conduite, HUD, menus, mise en page de bureau / iPad / téléviseur | `interface` |
| Mise en page sur téléphone, tactile | `mobile` |
| Textes longs, cartes, modales (inspection, quiz, fiches) | `debordements` |
| Caméras, gauche / droite du modèle 3D | `orientation` |
| Narration, menu de gauche | `narration` |
| Vue 3D des pièces, `src/cadrage.js`, `src/explore.js` | `cadrage` |

Changement de JavaScript seulement dans la logique (physique, manette, textes courts) : aucun test local.
La batterie complète en parallèle (`npm test`, environ 3 min) reste utile après un gros changement de mise en page.

## 2. Commit et push

Branche de travail courante (`git branch --show-current`). Message en français : titre court, puis la liste
des changements vus par l'utilisateur, puis la ligne de version et les lignes d'attribution demandées
par l'environnement.

```bash
git add -A && git commit -m "…" && git push -u origin "$(git branch --show-current)"
```

## 3. Pull request et fusion (gh api seulement)

```bash
R=mathieuocp/simulateur-chariot-elevateur
B=$(git branch --show-current)
n=$(gh api repos/$R/pulls -f title="… (x.y.z)" -f head="$B" -f base=main -F body=@<fichier> --jq .number)
gh api -X PUT repos/$R/pulls/$n/merge -f merge_method=merge --jq .sha
```

Le corps de la PR (dans un fichier) résume les changements et se termine par les lignes d'attribution
demandées par l'environnement. Si une PR est déjà ouverte pour la branche, la réutiliser
(`gh api "repos/$R/pulls?head=mathieuocp:$B&state=open" --jq '.[0].number'`).
**Avant la fusion, attendre le résultat de l'action « Tests »** sur le dernier commit de la branche (5 à
10 min ; continuer un autre travail pendant ce temps, ne pas attendre à vide) :

```bash
S=$(git rev-parse HEAD)
gh api "repos/$R/actions/runs?head_sha=$S&per_page=5" --jq '.workflow_runs[] | select(.name=="Tests") | "\(.status)|\(.conclusion)|\(.id)"'
```

- `completed|success` : fusionner.
- `completed|failure` : lire l'étape en échec
  (`gh api repos/$R/actions/runs/<id>/jobs --jq '.jobs[].steps[] | select(.conclusion=="failure") | .name'`),
  reproduire ce test ici (`node tools/tests-paralleles.mjs <nom>`), corriger, pousser, attendre de nouveau.
  Ne jamais fusionner avec un test rouge.

## 4. Vérifier le déploiement

Attendre que les exécutions sur `main` **pour le commit de fusion** soient terminées (filtrer sur son SHA :
sinon on lit le déploiement précédent, déjà réussi) :

```bash
M=<sha de la fusion>   # renvoyé par l'appel de fusion
gh api "repos/$R/actions/runs?branch=main&head_sha=$M&per_page=4" --jq '.workflow_runs[] | "\(.name)|\(.status)|\(.conclusion)"'
```

- « pages build and deployment » doit être `completed|success` pour le dernier commit de `main`
  (le commit « Narration : enregistrements mis à jour » peut suivre : une exécution Pages annulée parce
  que remplacée par la suivante est normale).
- Confirmer la version publiée : `gh api repos/$R/contents/src/version.js?ref=main --jq .content | base64 -d`.

## 5. Compte rendu

Dire à l'utilisateur : version publiée, lien de la PR, déploiement confirmé (ou ce qui a échoué, avec le message).
