#!/usr/bin/env python3
"""Analyse de style à la manière d'Antidote, pour les textes des formations du SAE.

Commun aux quatre formations (chariot élévateur, pont roulant, chargeur sur roues, camion-grue) :
copier ce fichier tel quel dans tools/qualite/ de chaque dépôt.

Entrée : un fichier JSON [{"id": "...", "texte": "..."}] produit par tools/qualite/extraire.mjs,
ou un fichier Markdown (lignes « - ... » et paragraphes ; les titres # sont ignorés).

Usage :
  python3 tools/qualite/analyse.py textes.json              # résumé + note automatique /40
  python3 tools/qualite/analyse.py textes.json --details    # + chaque phrase signalée, avec son id
  python3 tools/qualite/analyse.py textes.json --json       # résultat machine (pour comparer deux tours)

Le script SIGNALE, il ne décide pas. Un rédacteur juge chaque signalement (un passif peut être juste,
un « jamais » peut être une règle légale). La note automatique (sur 40) mesure la tendance générale ;
la note du jury (sur 60, docs/qualite/grille.md) mesure le reste.
"""
import json, re, sys, statistics, collections, signal as _sig
_sig.signal(_sig.SIGPIPE, _sig.SIG_DFL)

# ---------------------------------------------------------------- lecture
def lire(chemin):
    brut = open(chemin, encoding='utf-8').read()
    if chemin.endswith('.json'):
        data = json.loads(brut)
        return [(str(d.get('id', i)), d.get('texte') or d.get('text') or '') for i, d in enumerate(data)]
    items = []
    for i, ligne in enumerate(brut.splitlines()):
        s = ligne.strip()
        if not s or s.startswith('#') or s.startswith('|') or s.startswith('```'):
            continue
        items.append((f'l{i + 1}', re.sub(r'^[-*]\s+', '', s)))
    return items

def nettoyer(t):
    t = re.sub(r'\*\*', '', t)
    t = re.sub(r'\([^)]*\b(art\.|RSST|LSST|CSTC|CSA|ASME|chap\.|r\.)[^)]*\)', '', t)  # références lues à l'écran seulement
    t = re.sub(r'<[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()

def phrases(t):
    return [p.strip() for p in re.split(r'(?<=[.!?…])\s+(?=[«A-ZÀ-ÖØ-Þ0-9])|\n+', t) if len(p.split()) > 1]

MOT = re.compile(r"[0-9A-Za-zÀ-ÖØ-öø-ÿŒœ'’-]+")
def mots(s):
    return MOT.findall(s.lower())

# ---------------------------------------------------------------- détecteurs (motif, catégorie)
# Chaque détecteur renvoie les extraits trouvés dans une phrase.
DETECTEURS = {
    'verbes_ternes': r"\b(effectu\w*|procéd\w*|permet\w*|permettr\w*|s'assurer|assurez-vous|il faut|il est \w+ (de|d')|faire en sorte|au niveau d\w*|afin d\w*|en vue d\w*|préalablement|subséquemment)\b",
    'negations': r"\bne\b[^.!?]{0,30}?\b(pas|jamais|plus|aucun\w*|rien|ni|personne)\b|\bn['’]\w+ (pas|jamais|plus|aucun\w*|rien)\b|\bjamais\b|\baucun\w*\b",
    'passifs': r"\b(est|sont|été|être|soit|sera|seront)\s+(\w+ )?(\w+(é|ée|és|ées|u|ue|us|ues|is|ise|ises|it|ite|ites|t|te))\b(?! (de|à) \w+er\b)",
    'nominalisations': r"\b(l['’]|la |le |les |une |un |des |du |de la )\w{3,}(tion|tions|ment|ments|ance|ances|ence|ences|age|ages|ité|ités|ure|ures)\b",
    'adverbes_ment': r"\b(?!(?:moment|comment|seulement|élément|équipement|vêtement|bâtiment|déplacement|chargement|déchargement|serrement|segment|ment|dément|aliment|argument|document|instrument|monument|régiment|sentiment|supplément|tablement|stationnement|fonctionnement|mouvement|renversement|basculement|levage|contrepoids|gréement|écartement|freinage|aplomb|emplacement|recouvrement|logement|bâtiments|éléments|équipements|mouvements|moments|vêtements)\b)\w{4,}ment\b",
    'alarmistes': r"(?<!point )(?<!angle )(?<!angles )\b(accident(?!é)\w*|mort(?!aise)\w*|décès|décéd\w*|écras\w*|blessure\w* grave\w*|grièvement|catastroph\w*|collision\w*|conséquence\w*|tragique\w*|fatal\w*|tué\w*|meurtri\w*)\b",
    'reproche': r"\b(quand même|encore|pourtant|évidemment|bien sûr|simplement|tout simplement|bien entendu|n'oubliez pas)\b",
    'animateur': r"\b(voici|voilà|voyons|bravo|petit quiz|vous allez voir|on va|allons-y|c'est parti|super|génial|attention !)\b",
    'familier': r"\b(on (doit|peut|voit|met|fait)|ça|ok|okay|chose\w*|truc\w*|genre|faque|pis)\b",
    'style_ia': r"\b(crucial\w*|fondamenta\w*|incontournable\w*|vita(l|ux|le|les)|primordia\w*|essentiel\w*|indispensable\w*|il est (essentiel|important|crucial|primordial) de|explorons|découvrons ensemble|n'oubliez jamais|la sécurité,? c'est l'affaire de tous|en somme|en conclusion|dans un environnement de travail|la prudence est de mise|tout au long de|véritable\w*|optimal\w*|opérat(eur|rice|ion) sécuritaire\w*|\w+·\w+)\b",
    'anglicismes': r"\b(opér\w+ (le|la|un|une|l['’])\s*(chariot|grue|pont|chargeur|machine|engin)\w*|en charge de|faire du sens|au niveau d\w*|adresser (un|le|ce) problème|définitivement|éventuellement|supporter (la|une|le) charge|céduler|canceller|focuss?er|checker|switch\w*|cédule|break|lift\b|forklift|reach|feedback|briefing|check-?list|clutch|bumper|pad\b|joystick|full\b|bypass)\b",
    'abreviations_dites': r"\b(env\.|p\. ?ex\.|max\.|min\.|etc\.|AV\b|AR\b|N\b(?=\s*[,.]))",
    'symboles': r"[→←↑↓/&=+]|\s—\s|\(\s*\w[^)]{30,}\)",
}
CAT_NOMS = {
    'verbes_ternes': 'Verbes ternes, tournures lourdes', 'negations': 'Négations',
    'passifs': 'Passifs probables', 'nominalisations': 'Nominalisations probables',
    'adverbes_ment': 'Adverbes en -ment', 'alarmistes': 'Mots alarmistes',
    'reproche': 'Petits mots de reproche', 'animateur': "Ton d'animateur", 'familier': 'Registre familier',
    'anglicismes': 'Anglicismes, calques', 'abreviations_dites': 'Abréviations (texte lu)',
    'style_ia': 'Style IA : emphase, formules creuses, slogans, doublets abrégés',
    'symboles': 'Symboles, parenthèses longues, tirets',
}

def typo(t):
    """Erreurs de typographie québécoise (OQLF) sur le texte brut affiché."""
    e = []
    # OQLF : espace insécable avant le deux-points seulement ; aucune espace exigée avant ; ? ! (références-oqlf.md, § 5)
    for m in re.finditer(r'\S:(?=\s|$)', t):
        if not re.search(r'https?$|\d$', t[max(0, m.start() - 6):m.start() + 1]):
            e.append('espace manquante avant « : »')
    for m in re.finditer(r'"[^"]+"', t):
        e.append('guillemets anglais " "')
    for m in re.finditer(r'«(?![\s  ])|(?<![\s  ])»', t):
        e.append('espace manquante dans « »')
    for m in re.finditer(r'\b\d+\.\d+\s?(m|kg|km|t|cm|mm)\b', t):
        e.append(f'point décimal : {m.group(0)}')
    for m in re.finditer(r'\b\d{4,}\s?(kg|lb|m|mm|t)\b', t):
        if not re.match(r'\b(19|20)\d\d\b', m.group(0)):
            e.append(f'milliers sans espace : {m.group(0)}')
    for m in re.finditer(r'\d(kg|km/h|m|mm|cm|t|lb|°)\b', t):
        e.append(f'unité collée au nombre : {m.group(0)}')
    if re.search(r'\.\.\.', t):
        e.append('trois points au lieu de « … »')
    return e

# ---------------------------------------------------------------- analyse
def analyser(items):
    toutes, signal = [], collections.defaultdict(list)
    debuts_consec, typos = [], []
    for ident, brut in items:
        for err in typo(brut):
            typos.append((ident, err, brut[:90]))
        t = nettoyer(brut)
        ph = phrases(t)
        prec = None
        for p in ph:
            m = mots(p)
            toutes.append((ident, p, len(m)))
            for cat, motif in DETECTEURS.items():
                for x in re.finditer(motif, p, re.I):
                    signal[cat].append((ident, x.group(0), p))
            deb = ' '.join(m[:2])
            if prec and deb == prec and len(m) > 3:
                debuts_consec.append((ident, deb, p))
            prec = deb
    # répétitions : mot plein vu dans 3 phrases de suite d'un même texte
    VIDES = set("le la les l un une des de du d à au aux et ou en y ne pas n se s sa son ses vous votre vos il elle ils elles on que qu qui ce c cet cette ces est sont a ont pour par sur dans avec plus si puis lorsque quand leur leurs tout tous toute toutes être avoir fait faire peut".split())
    repet = []
    par_id = collections.defaultdict(list)
    for ident, p, _ in toutes:
        par_id[ident].append(p)
    for ident, ph in par_id.items():
        for i in range(len(ph) - 2):
            c = collections.Counter(w for p in ph[i:i + 3] for w in set(mots(p)) if w not in VIDES and len(w) > 3)
            for w, n in c.items():
                if n >= 3:
                    repet.append((ident, w, ph[i]))
    return toutes, signal, debuts_consec, repet, typos

def note(toutes, signal, debuts, repet, typos):
    """Note automatique sur 40. Barème expliqué dans docs/qualite/grille.md (partie A)."""
    n = max(1, len(toutes))
    L = [x[2] for x in toutes] or [0]
    moy = statistics.mean(L)
    longues = sum(1 for x in L if x > 20) / n
    tres_longues = sum(1 for x in L if x > 25) / n
    per100 = lambda k: 100 * len(signal.get(k, [])) / n
    detail = collections.OrderedDict()
    # A1 longueur moyenne (8) : 8 pts entre 9 et 14 mots ; 0 pt à 6 (texte haché) ou à 19 (texte lourd)
    a1 = 1 if 9 <= moy <= 14 else (max(0, (moy - 6) / 3) if moy < 9 else max(0, (19 - moy) / 5))
    detail['A1 Longueur moyenne'] = (8 * a1, 8)
    # A2 phrases longues (8) : 0 % > 20 mots = 8 ; 15 % = 0 ; chaque phrase > 25 mots pèse double
    detail['A2 Phrases longues'] = (8 * max(0, 1 - (longues + tres_longues) / 0.15), 8)
    # A3 tournures (8) : verbes ternes + passifs (½) + nominalisations (½), cible ≤ 6 pour 100 phrases, 0 à 30
    t = per100('verbes_ternes') + 0.5 * per100('passifs') + 0.5 * per100('nominalisations')  # D15 : « être + état » visible compte à moitié
    detail['A3 Tournures'] = (8 * max(0, min(1, (30 - t) / 24)), 8)
    # A4 ton (8) : alarmistes, reproche, animateur, familier ; cible 0, 0 pt à 6 pour 100
    t = per100('alarmistes') + per100('reproche') + per100('animateur') + per100('familier') + per100('style_ia')
    detail['A4 Ton'] = (8 * max(0, 1 - t / 6), 8)
    # A5 forme (8) : négations, anglicismes (x3), typographie, répétitions, débuts répétés, symboles
    t = 0.5 * per100('negations') + 3 * per100('anglicismes') + 100 * len(typos) / n \
        + 100 * (len(debuts) + 0.5 * len(repet)) / n + per100('symboles') + per100('abreviations_dites')
    detail['A5 Forme'] = (8 * max(0, 1 - t / 25), 8)
    total = sum(v for v, _ in detail.values())
    return total, detail, moy, longues

def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        sys.exit(1)
    items = lire(args[0])
    toutes, signal, debuts, repet, typos = analyser(items)
    total, detail, moy, longues = note(toutes, signal, debuts, repet, typos)
    if '--json' in args:
        print(json.dumps({
            'textes': len(items), 'phrases': len(toutes), 'moyenne_mots': round(moy, 1),
            'pct_longues': round(100 * longues, 1), 'note_auto_40': round(total, 1),
            'detail': {k: round(v, 1) for k, (v, _) in detail.items()},
            'compte': {k: len(v) for k, v in signal.items()},
            'typo': len(typos), 'debuts_repetes': len(debuts), 'repetitions': len(repet),
        }, ensure_ascii=False, indent=1))
        return
    L = [x[2] for x in toutes] or [0]
    print(f'Textes : {len(items)} | phrases : {len(toutes)} | moyenne {moy:.1f} mots '
          f'| écart-type {statistics.pstdev(L):.1f} | > 20 mots : {100 * longues:.0f} %')
    print(f'NOTE AUTOMATIQUE : {total:.1f} / 40')
    for k, (v, mx) in detail.items():
        print(f'  {k} : {v:.1f} / {mx}')
    print('Signalements :')
    for cat in DETECTEURS:
        if signal.get(cat):
            ex = collections.Counter(x[1].lower() for x in signal[cat]).most_common(6)
            print(f'  {CAT_NOMS[cat]} ({len(signal[cat])}) : ' + ', '.join(f'{w} ×{c}' for w, c in ex))
    print(f'  Typographie ({len(typos)}) ; débuts répétés ({len(debuts)}) ; répétitions proches ({len(repet)})')
    if '--details' in args:
        print('\n## Phrases de plus de 20 mots')
        for ident, p, n in sorted(toutes, key=lambda x: -x[2]):
            if n > 20:
                print(f'- [{ident}] ({n}) {p}')
        for cat in DETECTEURS:
            if signal.get(cat):
                print(f'\n## {CAT_NOMS[cat]}')
                for ident, w, p in signal[cat]:
                    print(f'- [{ident}] « {w} » : {p}')
        if typos:
            print('\n## Typographie')
            for ident, e, p in typos:
                print(f'- [{ident}] {e} : {p}')
        if debuts:
            print('\n## Débuts de phrase répétés')
            for ident, d, p in debuts:
                print(f'- [{ident}] « {d} » : {p}')
        if repet:
            print('\n## Répétitions proches (3 phrases de suite)')
            for ident, w, p in repet:
                print(f'- [{ident}] « {w} » : {p}')

if __name__ == '__main__':
    main()
