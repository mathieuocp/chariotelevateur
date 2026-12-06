#!/usr/bin/env python3
"""Vérifie que chaque composant acheté trouve sa place dans le contrôleur.

Pour chaque gabarit (encombrement d'un composant) du modèle controleur.scad :
  1. intersection avec les pièces imprimées (bacs, couvercles, colonne, berceau) ;
  2. intersection avec tous les autres gabarits.
Une intersection vide = aucune collision. Vérifie aussi que chaque pièce
imprimée tient sur un plateau d'impression de 220 × 220 × 250 mm.

Usage : python3 verifier.py            (OpenSCAD 2021 ou plus récent requis)
Écrit le rapport dans verification.md.
"""
import os, re, struct, subprocess, sys, tempfile, concurrent.futures as cf

ICI = os.path.dirname(os.path.abspath(__file__))
SCAD = os.path.join(ICI, 'controleur.scad')
PLATEAU = (220, 220, 250)

GABARITS = ['inverseur', 'klaxon', 'cle', 'rj45', 'microrupteur_frein', 'potentiometre',
            'meca_colonne', 'volant'] + [f'nav{k}' for k in range(6)] + [f'tdb{k}' for k in range(4)] + \
           ['del', 'breakout_esp32', 'echelle', 'usb'] + \
           [f'levier{k}_{p}' for k in range(3) for p in ('avant', 'arriere')] + ['hall_leviers']
NOMS = {'nav0': 'navigation haut', 'nav1': 'navigation bas', 'nav2': 'navigation gauche',
        'nav3': 'navigation droite', 'nav4': 'navigation valider', 'nav5': 'navigation retour',
        'tdb0': 'bouton Arrière', 'tdb1': 'bouton Caméra', 'tdb2': 'bouton Précis', 'tdb3': 'bouton Pause'}
# Gabarits qui se touchent volontairement (même pièce dans deux positions, ou montage voulu)
EXCLUS = {frozenset((f'levier{k}_avant', f'levier{k}_arriere')) for k in range(3)} | \
         {frozenset(('potentiometre', 'meca_colonne'))}   # l'axe du pot entre dans l'embrayage
PIECES = ['bac_gauche', 'bac_droit', 'couvercle_gauche', 'couvercle_droit', 'colonne', 'volant',
          'levier', 'berceau_leviers', 'chapeau_colonne', 'entretoise_roulements',
          'embrayage_moyeu_pot', 'embrayage_coupe_tige', 'pedalier_bac', 'pedale', 'eprouvette']


def openscad(code, sortie):
    with tempfile.NamedTemporaryFile('w', suffix='.scad', delete=False, dir=ICI) as f:
        f.write(f'use <controleur.scad>\n$fn = 24;\n{code}\n')
        nom = f.name
    try:
        r = subprocess.run(['openscad', '-o', sortie, nom], capture_output=True, text=True, timeout=900)
        return r.stdout + r.stderr
    finally:
        os.unlink(nom)


def vide(log):
    return 'Current top level object is empty' in log or 'No top level geometry' in log


def bornes_stl(chemin):
    data = open(chemin, 'rb').read()
    pts = []
    if data[:5] == b'solid':
        for m in re.finditer(rb'vertex\s+(\S+)\s+(\S+)\s+(\S+)', data):
            pts.append(tuple(float(v) for v in m.groups()))
    else:
        n = struct.unpack('<I', data[80:84])[0]
        for i in range(n):
            vals = struct.unpack('<12f', data[84 + i * 50: 84 + i * 50 + 48])
            pts += [vals[3:6], vals[6:9], vals[9:12]]
    lo = [min(p[i] for p in pts) for i in range(3)]
    hi = [max(p[i] for p in pts) for i in range(3)]
    return lo, hi


def test_collision(nom, autres):
    stl = os.path.join(tempfile.gettempdir(), f'verif_{nom}.stl')
    structure = 'union() { structure_gauche(); structure_droite(); }'
    log = openscad(f'intersection() {{ gabarit("{nom}"); {structure} }}', stl)
    res_struct = None if vide(log) else (bornes_stl(stl) if os.path.exists(stl) else log[-300:])
    res_comp = None
    if autres:
        union = ' '.join(f'gabarit("{a}");' for a in autres)
        log = openscad(f'intersection() {{ gabarit("{nom}"); union() {{ {union} }} }}', stl)
        res_comp = None if vide(log) else (bornes_stl(stl) if os.path.exists(stl) else log[-300:])
    return nom, res_struct, res_comp


def test_plateau(piece):
    stl = os.path.join(tempfile.gettempdir(), f'piece_{piece}.stl')
    openscad(f'choisir_piece("{piece}");', stl)
    lo, hi = bornes_stl(stl)
    taille = [round(hi[i] - lo[i], 1) for i in range(3)]
    tri = sorted(taille[:2])
    ok = tri[1] <= PLATEAU[0] - 5 and tri[0] <= PLATEAU[1] - 5 and taille[2] <= PLATEAU[2]
    return piece, taille, ok


def main():
    taches = []
    for i, g in enumerate(GABARITS):
        autres = [a for a in GABARITS[i + 1:] if frozenset((g, a)) not in EXCLUS]
        # un levier avant/arrière n'est comparé qu'aux autres composants, pas à son double
        taches.append((g, autres))
    lignes = ['# Vérification des fixations et des collisions', '',
              'Rapport produit par `verifier.py` à partir de `controleur.scad`. '
              'Chaque composant acheté est représenté par son encombrement (gabarit). '
              '« OK » = intersection vide avec les pièces imprimées et avec les autres composants.', '',
              '| Composant | Pièces imprimées | Autres composants |', '|---|---|---|']
    erreurs = 0
    with cf.ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as ex:
        res = list(ex.map(lambda t: test_collision(*t), taches))
        plateaux = list(ex.map(test_plateau, PIECES))
    for nom, rs, rc in res:
        def fmt(r):
            if r is None:
                return 'OK'
            if isinstance(r, tuple):
                lo, hi = r
                return 'COLLISION X %.0f–%.0f, Y %.0f–%.0f, Z %.0f–%.0f' % (lo[0], hi[0], lo[1], hi[1], lo[2], hi[2])
            return 'ERREUR ' + r.replace('\n', ' ')
        if rs is not None or rc is not None:
            erreurs += 1
        lignes.append(f'| {NOMS.get(nom, nom.replace("_", " "))} | {fmt(rs)} | {fmt(rc)} |')
    lignes += ['', f'## Taille des pièces imprimées (plateau {PLATEAU[0]} × {PLATEAU[1]} × {PLATEAU[2]} mm, marge 5 mm)', '',
               '| Pièce | X × Y × Z (mm) | Tient sur le plateau |', '|---|---|---|']
    for piece, t, ok in plateaux:
        if not ok:
            erreurs += 1
        lignes.append(f'| {piece.replace("_", " ")} | {t[0]} × {t[1]} × {t[2]} | {"OK" if ok else "NON"} |')
    lignes += ['', f'**Résultat : {"aucun problème" if erreurs == 0 else f"{erreurs} problème(s)"}.**', '']
    open(os.path.join(ICI, 'verification.md'), 'w', encoding='utf-8').write('\n'.join(lignes))
    print('\n'.join(lignes))
    sys.exit(1 if erreurs else 0)


if __name__ == '__main__':
    main()
