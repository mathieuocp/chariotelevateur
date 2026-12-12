#!/usr/bin/env python3
"""Index des sources officielles (docs/sources/*.txt, issus de pdftotext -layout : une page par saut de page).

Usage : python3 tools/qualite/index-sources.py > docs/sources/INDEX.md
Chercher ensuite : grep -n "mot" docs/sources/<document>.txt, ou lire la page indiquée
(la page N commence après le (N-1)e caractère \\f).
"""
import glob, os, re, collections

SUJETS = {
    'Élingues, angle': r'élingu|angle d.élingage|élingage',
    'Centre de gravité': r'centre de gravité',
    'Capacité, charge nominale': r'capacité nominale|charge nominale|charge maximale d.utilisation|CMU',
    'Signaux, signaleur': r'signaleur|signaux|signal',
    'Arrêt d\'urgence': r'arrêt d.urgence',
    'Lignes électriques': r'ligne(s)? électrique|électrisation|tension|kV',
    'Stabilisateurs, calage': r'stabilisateur|calage|patin',
    'Ceinture, retenue': r'ceinture|dispositif de retenue',
    'Formation, âge': r'formation|16 ans|18 ans|âge',
    'Inspection': r'inspection|vérification avant',
    'Piétons, circulation': r'piéton|circulation|allée',
    'Quai, remorque': r'quai|remorque|niveleur',
    'Pente, rampe': r'pente|rampe|inclinaison',
    'Renversement, stabilité': r'renvers|basculement|stabilité',
    'Propane, batterie': r'propane|batterie|recharge',
    'Visibilité, angle mort': r'visibilité|angle(s)? mort',
    'Levage de personnes': r'levage de personnes|nacelle|plate-forme',
    'Cadenassage, énergies': r'cadenass|énergie',
    'Pont roulant, palan': r'pont roulant|palan|crochet',
    'Godet, chargeuse': r'godet|chargeuse',
    'Grue, flèche': r'grue|flèche|grutier',
    'Chariot élévateur': r'chariot élévateur|cariste|fourche|mât',
    'Règlement (RSST, LSST, CSTC)': r'RSST|LSST|Code de sécurité pour les travaux de construction|S-2\.1',
    'Normes (CSA, ASME, ISO)': r'CSA|ASME|ISO \d|ANSI',
}

def pages(txt):
    return open(txt, encoding='utf-8', errors='replace').read().split('\f')

def resume(p):
    lignes = [l.strip() for l in p.splitlines() if len(l.strip()) > 25]
    return (lignes[0][:110] if lignes else '').replace('|', '/')

out = ['# Index des sources officielles', '',
       'Généré par `tools/qualite/index-sources.py`. Pour chaque document : nombre de pages, puis les pages où chaque sujet',
       'apparaît (au moins 2 mentions sur la page). Lire la page dans le .txt (une page = un bloc séparé par un saut de page).',
       'Citer la source avec son titre et sa page.', '']
for txt in sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'sources', '*.txt'))):
    nom = os.path.basename(txt)
    P = pages(txt)
    if len(P) < 2:
        continue
    titre = resume(P[0]) or nom
    out += [f'## {nom}', '', f'- Pages : {len(P) - (1 if not P[-1].strip() else 0)} ; début : « {titre} »']
    for sujet, motif in SUJETS.items():
        hits = [i + 1 for i, p in enumerate(P) if len(re.findall(motif, p, re.I)) >= 2]
        if hits:
            s = ', '.join(map(str, hits[:40])) + (' …' if len(hits) > 40 else '')
            out.append(f'- **{sujet}** : p. {s}')
    out.append('')
print('\n'.join(out))
