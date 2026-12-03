---
name: publier
description: Publie la version en cours du simulateur — monte la version, compile, teste, commit, push, crée la pull request vers main, la fusionne et vérifie que GitHub Pages sert la nouvelle version. À utiliser à la fin de chaque série de modifications, ou quand l'utilisateur dit « publie », « pousse », « fusionne », « mets en ligne ».
---

# Publier le simulateur

Dépôt : `mathieuocp/simulateur-chariot-elevateur`. Le site est servi par GitHub Pages depuis `main`.
Arguments possibles : `minor`, `major` ou une version `x.y.z` (par défaut : `patch`).

Faire **toutes** les étapes, dans l'ordre, sans s'arrêter après le push : le site n'est à jour qu'après la fusion.

## 1. Version et tests

```bash
git fetch -q origin main && git merge -q --no-edit origin/main
npm run version:bump            # ou : npm run version:bump -- minor
npm test                        # build + chevauchements + audit mobile
```

Si un test échoue : corriger, relancer `npm test`. Ne pas publier avec un test rouge.
Regarder les captures `tests/captures/*.png` des pages modifiées.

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
Si la fusion est refusée parce que les tests de la PR ne sont pas encore terminés, attendre la fin de
l'action « Tests » puis réessayer.

## 4. Vérifier le déploiement

Attendre que les exécutions sur `main` pour le commit de fusion soient terminées :

```bash
gh api "repos/$R/actions/runs?branch=main&per_page=4" --jq '.workflow_runs[] | "\(.name)|\(.head_sha[0:7])|\(.status)|\(.conclusion)"'
```

- « pages build and deployment » doit être `completed|success` pour le dernier commit de `main`
  (le commit « Narration : enregistrements mis à jour » peut suivre : une exécution Pages annulée parce
  que remplacée par la suivante est normale).
- Confirmer la version publiée : `gh api repos/$R/contents/src/version.js?ref=main --jq .content | base64 -d`.

## 5. Compte rendu

Dire à l'utilisateur : version publiée, lien de la PR, déploiement confirmé (ou ce qui a échoué, avec le message).
