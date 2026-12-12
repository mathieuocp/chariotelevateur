---
name: redaction-formation-fr
description: Rédiger ou réviser le texte d'une formation ou d'un manuel technique en français du Québec : ton neutre et succinct de manuel, langage clair, analyse de style façon Antidote. À appeler à chaque révision de texte de formation.
---

# Rédaction et révision d'un texte de formation (français du Québec)

Cette compétence sert **chaque fois** qu'on écrit ou qu'on révise le texte d'une formation, d'un manuel
technique, d'une fiche de sécurité, d'une narration ou d'un quiz. Elle vise le ton d'un **manuel technique
ou administratif de qualité** : neutre, succinct, précis. Le texte est lu par une machine à un humain : il
reste un langage écrit et lu, sans imitation d'une conversation.

## Ordre des règles

1. Les consignes du projet (CLAUDE.md, guide maison) gagnent toujours. Les valeurs techniques et les
   références légales ne changent jamais pour une raison de style.
2. Les règles de cette compétence (langage clair québécois, style, ton neutre).
3. La terminologie contrôlée du projet (ex. `ste100-writer` : un terme pour une chose).

Si deux règles se contredisent, garder l'exactitude et la clarté, et le signaler.

Dans le dépôt d'une formation, suivre aussi la grille et le processus de `docs/qualite/` (grille.md,
processus.md, references-oqlf.md) et l'outil `tools/qualite/analyse.py` quand ils existent.

## Ouvrages de référence (à consulter en cas de doute, avec WebFetch)

- **Banque de dépannage linguistique de l'OQLF** (Vitrine linguistique) : grammaire, anglicismes,
  typographie, ponctuation, style. https://vitrinelinguistique.oqlf.gouv.qc.ca/banque-de-depannage-linguistique
- **Grand dictionnaire terminologique (GDT)** de l'OQLF : le bon terme technique en français du Québec
  (fiches sous https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/...).
- **Rédaction en langue claire du gouvernement du Québec** : guide « Pour que l'on vous lise
  simplement » (Revenu Québec), https://www.forumcommunicateurs.gouv.qc.ca/ressources/docs-reference/vous-lise-simplement-rq-2003.pdf ;
  politique de Revenu Québec sur la rédaction claire, simple et inclusive.
- **Antidote** (guide d'utilisation, volet Style) : modèle des analyses à faire, voir plus bas.
  https://antidote.info/en/documentation/user-guide/the-corrector/the-correction-prism/style-view

Ne jamais inventer une règle de l'OQLF : si on la cite, on l'a lue.

## 1. Le ton : neutre et succinct, comme un manuel

- **Neutre.** Registre d'une publication gouvernementale ou d'un manuel technique : vouvoiement, phrases
  déclaratives et impératives. Pas d'imitation du langage parlé, pas de connivence (« Vous le savez »,
  « Un coup d'œil suffit »), pas de ton d'animateur (*voici, voyons, bravo, petit quiz*), pas d'émotion.
- **Succinct.** Chaque mot sert. Retirer les mots vides et les reformulations. Une idée par phrase.
- **Présentation d'une formation ou d'une section au futur** : « Vous y verrez… », « Vous y apprendrez… ».
  Une consigne reste à l'impératif ; une description reste au présent.
- **Ton des guides de la CNESST.** Chaque consigne est suivie de sa raison technique : « Gardez l'élingue
  loin des coins vifs. Un coin vif coupe les fibres. » Le risque se nomme avec le mot exact (renversement,
  coincement, rupture, chute de la charge, électrisation), comme un fait, sans dramatiser. Pas de « mort »,
  « décès », « accident mortel », ni de récit à sensation. Pas de reproche (*quand même, encore, pourtant,
  évidemment*), pas de morale.
- **Phrases liées, mais sobrement.** Un texte neutre n'est pas un texte haché. Relier deux phrases quand le
  lien est réel (cause, suite, condition) : *puis, ensuite, alors, sinon, donc*. Un seul mot lien par
  phrase au plus ; jamais un mot lien de remplissage.
- **Éviter les répétitions inutiles.** Jamais deux phrases de suite qui commencent par les mêmes mots
  (« Vous voyez… Vous voyez… »). Regrouper les éléments d'une même série dans une seule phrase ou une
  liste plutôt que de répéter le verbe.

## 2. La construction des phrases (langage clair, gouvernement du Québec et OQLF)

- Écrire pour le lecteur le plus faible : **9 à 14 mots en moyenne** ; au plus **20 mots** pour une
  consigne et **25** pour une description. Au plus deux propositions par phrase. Une phrase complète
  (sujet, verbe conjugué, complément) : pas de phrase sans verbe hors titres et libellés.
- Sujet, verbe et complément proches. Pas d'incise ni de parenthèse pour une seconde idée.
- L'idée importante **au début ou à la fin** de la phrase, jamais au milieu. Le geste à la fin.
- La condition avant l'action : « Si…, … ».
- Voix active. Le sujet est l'objet visible (« la roue arrière décolle »), pas un concept.
- Le verbe plutôt que le nom : « vérifiez » plutôt que « la vérification ». Éviter *effectuer, procéder à,
  s'assurer de, permettre de, il faut, il est important de*.
- Formulation positive d'abord. « Ne… jamais » seulement pour une interdiction absolue (« Ne passez jamais
  sous une charge suspendue. »). « Seulement » plutôt que « ne… que » ; pas de double négation.
- Mots simples et précis, mais **le vocabulaire du métier reste** (mât, tablier, dosseret…).
- Peu d'adverbes en *-ment*, jamais deux dans la même phrase.
- Plus de trois éléments liés : une liste.
- Garder les répétitions **utiles** (le même terme technique pour la même chose) ; supprimer les
  répétitions **inutiles** (mêmes verbes, mêmes débuts, mêmes structures) en regroupant ou en
  réorganisant la phrase. Ne jamais remplacer un terme technique par un synonyme.
- Écrire directement en français du Québec ; vérifier les calques de l'anglais dans la BDL
  (*opérer un chariot* → *conduire* ou *utiliser un chariot* ; *faire du sens, être en charge de,
  adresser un problème*).
- Typographie québécoise (OQLF) : « » avec espaces insécables, espace insécable avant « : », « ; »,
  « ? », « ! » ; virgule décimale ; espace dans les milliers (1 200 kg) ; unités abrégées à l'écran
  seulement, en toutes lettres dans un texte lu à voix haute.

## 3. L'analyse façon Antidote (à faire sur chaque texte révisé)

Antidote examine un texte sous plusieurs angles. Faire les mêmes passes, dans cet ordre :

1. **Correction** : accords, conjugaison, homophones, ponctuation, typographie.
2. **Style, répétitions** : mots identiques ou de la même famille trop proches, débuts de phrase
   répétés, phrases entières répétées, adverbes en *-ment* en série.
3. **Style, tournures** : passif, tournures impersonnelles (*il est…*), négations, phrases sans verbe,
   tournures lourdes (*en vue de, au niveau de*), expressions d'introduction en série, temps composés
   inutiles.
4. **Style, vocabulaire** : verbes ternes ou passe-partout, mots vagues, registre (ni familier ni
   ampoulé), anglicismes.
5. **Lisibilité** : phrases longues, compléments enchâssés, mots longs ou rares, sigles non expliqués,
   **pronoms au référent ambigu** (« il » = le cariste ou le chariot ?).
6. **Logique et cohésion** : chaque phrase suit la précédente ; un mot lien dit le vrai lien ; pas de
   contradiction avec une autre fiche.
7. **Ton** : neutre, succinct, positif ; aucun reproche, aucune alarme, aucune morale, aucune familiarité.
8. **Oreille** : la narration lit le texte. Une phrase doit se comprendre à la première écoute. Pas de
   symbole, d'abréviation ni de parenthèse lue.

Pour les passes 2 à 5, lancer ce script d'appoint (Python 3, texte sur l'entrée standard). Il signale,
il ne décide pas : juger chaque signalement.

```python
import re, sys, statistics, collections
t = sys.stdin.read()
t = re.sub(r'\*\*|\([^)]*art\.[^)]*\)', '', t)
ph = [p.strip() for p in re.split(r'(?<=[.!?])\s+|\n+', t) if len(p.split()) > 1]
mots = lambda s: re.findall(r"[\wÀ-ÿ'-]+", s.lower())
L = [len(mots(p)) for p in ph]
print(f"Phrases : {len(ph)} | moyenne {statistics.mean(L):.1f} mots | écart-type {statistics.pstdev(L):.1f} | min {min(L)} | max {max(L)}")
for p, n in zip(ph, L):
    if n > 20: print(f"  LONGUE ({n}) : {p}")
VIDES = set("le la les l un une des de du d à au aux et ou en y ne pas n se s sa son ses vous votre vos il elle ils elles on que qu qui ce c cet cette ces est sont a ont pour par sur dans avec plus si puis lorsque quand".split())
TECH = set("chariot charge fourches mât remorque quai palette piéton cariste".split())
vus = collections.Counter()
for i in range(len(ph)):
    fen = collections.Counter(w for p in ph[i:i+3] for w in set(mots(p)) if w not in VIDES and len(w) > 3)
    for w, c in fen.items():
        if c >= 3: vus[w] = max(vus[w], c)
if vus: print("Répétitions (3 phrases de suite) :", ", ".join(f"{w}{' (terme du métier)' if w in TECH else ''}" for w in vus))
deb = collections.Counter(' '.join(mots(p)[:2]) for p in ph)
r = [d for d, c in deb.items() if c >= 2]
if r: print("Débuts répétés :", ", ".join(f"« {d} » x{deb[d]}" for d in r))
def cherche(nom, motif):
    h = [m.group(0) for p in ph for m in re.finditer(motif, p, re.I)]
    if h: print(f"{nom} ({len(h)}) :", ", ".join(h[:8]))
    elif nom == "Mots liens": print("Mots liens : aucun (vérifier que le texte n'est pas haché)")
cherche("Verbes ternes", r"\b(effectue\w*|procéd\w*|permet\w*|s'assurer|assurez-vous|il faut|il est \w+ de|faire en sorte)\b")
cherche("Négations", r"\bne\b[^.]{0,30}?\b(pas|jamais|plus|aucun\w*|rien|ni)\b|\bn'\w+ (pas|jamais|plus)\b|\bjamais\b")
cherche("Passifs probables", r"\b(est|sont|été|être)\s+\w+(é|ée|és|ées|ue|ues|is|ise|ite)\b")
cherche("Nominalisations", r"\b(l'|la |le |une |un )\w+(tion|ment|ance|ence|age|ité)\b")
cherche("Adverbes en -ment", r"\b\w{4,}ment\b")
cherche("Mots à sensation", r"\b(mort\w*|décès|accident mortel|écras\w*|catastroph\w*|drame\w*|tragique\w*)\b")
cherche("Petits mots de reproche", r"\b(quand même|encore|pourtant|évidemment|bien sûr|simplement)\b")
cherche("Mots liens", r"\b(donc|alors|ensuite|d'abord|puis|ainsi|sinon|c'est pourquoi|par exemple|en effet|mais|car|pour cela|de cette façon)\b")
```

Repères : un même début de phrase deux fois de suite = à regrouper ou à reformuler ; un mot plein répété
trois fois en trois phrases (hors terme du métier) = à regrouper ; une phrase de plus de 20 mots = à couper.

## 4. Méthode de travail

1. Lire tout le passage et son contexte (la fiche entière, l'image qu'il accompagne, ce qui précède).
2. Se demander : qu'est-ce que la personne voit, et que doit-elle faire ? Quelle est la raison ?
3. Réécrire le passage dans le ton d'un manuel : neutre, succinct, au futur pour une présentation.
4. Lancer l'analyse (section 3) sur l'ancien et le nouveau texte.
5. Relire deux fois (méthode du guide québécois) : d'abord retrancher le superflu et corriger ; ensuite
   vérifier la cohérence et les liens entre les phrases.
6. Relire au rythme de la narration. Corriger tout ce qui accroche.
7. Présenter le résultat en avant / après, avec en une ligne ce qui change et les chiffres de l'analyse
   (moyenne, phrases longues, répétitions).