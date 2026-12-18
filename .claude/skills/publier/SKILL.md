---
name: publier
description: Publie la version en cours du simulateur — monte la version, compile, commit, push, crée la pull request vers main, attend les tests de GitHub, fusionne et vérifie que GitHub Pages sert la nouvelle version. À utiliser à la fin de chaque série de modifications, ou quand l'utilisateur dit « publie », « pousse », « fusionne », « mets en ligne ».
---

# Publier le simulateur

Dépôt `mathieuocp/chariotelevateur`, site servi par GitHub Pages depuis `main`.
Argument : `minor`, `major` ou `x.y.z` (par défaut `patch`). Faire toutes les étapes : le site change
seulement après la fusion.

**Durée visée : ≈ 6 min** du push au site à jour (tests GitHub ≈ 3 min, déploiement ≈ 2 min).
Regrouper les demandes du propriétaire : une publication par série, pas une par petite correction.

## 1. Préparer (≈ 1 min)

```bash
git fetch -q origin main && git merge -q --no-edit origin/main
npm run version:bump            # ou : npm run version:bump -- minor
npm run build
```

Pas de batterie complète ici (GitHub la fait). Seulement, pendant le travail : capture Playwright de ce qui
a changé, et le test lié à la partie touchée, s'il y en a un :

| Partie modifiée | Test (`node tools/tests-paralleles.mjs <noms>`) |
| --- | --- |
| HUD de conduite, menus, mise en page bureau / iPad / téléviseur | `interface` |
| Téléphone, tactile | `mobile` |
| Textes longs, cartes, fenêtres (inspection, quiz, fiches) | `debordements` |
| Caméras, gauche / droite, manette | `orientation` |
| Narration, menu de gauche | `narration` |
| Vue 3D des pièces (`cadrage.js`, `explore.js`) | `cadrage` |
| Démonstration d'une mission, films de Prévention, voix (`pilote.js`, `narrator.js`) | `demo` |

Ajouter une ligne au README (historique des versions) pour chaque changement visible.

## 2. Commit, push, pull request

Message en français : titre court, liste des changements visibles, ligne de version, lignes d'attribution
de l'environnement. Corps de la PR (fichier) : même résumé, puis les lignes d'attribution.

```bash
git add -A && git commit -F <message> && git push -u origin "$(git branch --show-current)"
R=mathieuocp/chariotelevateur; B=$(git branch --show-current)
n=$(gh api "repos/$R/pulls?head=mathieuocp:$B&state=open" --jq '.[0].number // empty')
[ -z "$n" ] && n=$(gh api repos/$R/pulls -f title="… (x.y.z)" -f head="$B" -f base=main -F body=@<corps> --jq .number)
```

## 3. Attendre les tests, fusionner, vérifier le site

Une seule commande en arrière-plan (`run_in_background`), pour rester disponible :

```bash
R=mathieuocp/chariotelevateur; S=$(git rev-parse HEAD); n=<numéro de la PR>
until r=$(gh api "repos/$R/actions/runs?head_sha=$S" --jq '.workflow_runs[]|select(.name=="Tests")|"\(.status)|\(.conclusion)|\(.id)"' | head -1); [ "${r%%|*}" = completed ]; do sleep 20; done; echo "Tests : $r"
case "$r" in *success*) ;; *) exit 1;; esac
M=$(gh api -X PUT repos/$R/pulls/$n/merge -f merge_method=merge --jq .sha); echo "Fusion : $M"
until p=$(gh api "repos/$R/actions/runs?head_sha=$M" --jq '.workflow_runs[]|select(.name=="pages build and deployment")|"\(.status)|\(.conclusion)"' | head -1); [ "${p%%|*}" = completed ]; do sleep 20; done; echo "Pages : $p"
gh api "repos/$R/contents/src/version.js?ref=main" --jq .content | base64 -d | tail -1
```

- Tests en échec : trouver l'étape (`gh api repos/$R/actions/runs/<id>/jobs --jq '.jobs[].steps[]|select(.conclusion=="failure").name'`),
  lire le journal du travail (`gh api repos/$R/actions/jobs/<job>/logs`), reproduire ici avec
  `node tools/tests-paralleles.mjs <nom>`, corriger, pousser, relancer l'étape 3. Ne jamais fusionner en rouge.
- Pages `cancelled` : normal si le commit « Narration : enregistrements mis à jour » a suivi ; vérifier alors
  le déploiement de ce commit.

## 4. Compte rendu

Version publiée, lien de la PR, site à jour (ou ce qui a échoué, avec le message).
