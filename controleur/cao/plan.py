#!/usr/bin/env python3
"""Génère le plan coté du contrôleur (feuille A3 paysage, SVG) à partir des
cotes de controleur.scad. Usage : python3 plan.py ../plans/plan-controleur.svg
"""
import math, os, re, sys

ICI = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(ICI, 'controleur.scad'), encoding='utf-8').read()


def val(nom):
    m = re.search(r'(?<![\w.])' + re.escape(nom) + r'\s*=\s*([^;]+);', src)
    return eval(m.group(1).replace('[', '(').replace(']', ')').replace('tf', '3'))


L, D, H0, H1, tc, tw = val('L'), val('D'), val('H0'), val('H1'), val('tc'), val('tw')
A = math.degrees(math.atan((H1 - H0) / D))
POS = {k: val(k) for k in ['POS_INV', 'POS_KLAX', 'POS_CLE', 'POS_DEL', 'POS_BKO', 'POS_ECH']}
NAV, TDB, LEV_X = val('POS_NAV'), val('POS_TDB'), val('LEV_X')
LEV_Y, LEV_Z, LEV_ANG = val('LEV_Y'), val('LEV_Z'), val('LEV_ANG')
USB_X, RJ_X = val('POS_USB_X'), val('POS_RJ45_X')
COL_O, INCL, COL_D, VOL_D, VOL_S = val('COL_O'), val('COL_INCL'), val('COL_D'), val('VOL_D'), val('VOL_S')
S_PLAQ, S_EMB, S_R1, S_R2, S_HAUT = (val(k) for k in ['S_PLAQ', 'S_EMB', 'S_R1', 'S_R2', 'S_HAUT'])

si, co = math.sin(math.radians(INCL)), math.cos(math.radians(INCL))
def axe(s):  # point de l'axe de la colonne (Y, Z)
    return COL_O[1] - s * si, COL_O[2] + s * co
def P(y):
    return H0 + y * (H1 - H0) / D

out = []
def w(x): out.append(x)
def ligne(x1, y1, x2, y2, c='trait'): w(f'<line class="{c}" x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}"/>')
def rect(x, y, lx, ly, c='trait'): w(f'<rect class="{c}" x="{x:.2f}" y="{y:.2f}" width="{lx:.2f}" height="{ly:.2f}"/>')
def cercle(x, y, r, c='trait'): w(f'<circle class="{c}" cx="{x:.2f}" cy="{y:.2f}" r="{r:.2f}"/>')
def texte(x, y, t, c='txt', ancre='start', rot=0):
    tr = f' transform="rotate({rot} {x:.2f} {y:.2f})"' if rot else ''
    w(f'<text class="{c}" x="{x:.2f}" y="{y:.2f}" text-anchor="{ancre}"{tr}>{t}</text>')
def poly(pts, c='trait'): w(f'<polygon class="{c}" points="{" ".join(f"{a:.2f},{b:.2f}" for a, b in pts)}"/>')
def cote(x1, y1, x2, y2, t, dec=6, vertical=False):
    """Cote entre deux points (déjà à l'échelle de la feuille), décalée de dec."""
    if vertical:
        xa = x1 + dec
        ligne(x1, y1, xa + 1, y1, 'aux'); ligne(x2, y2, xa + 1, y2, 'aux')
        ligne(xa, y1, xa, y2, 'cote'); texte(xa - 1.2, (y1 + y2) / 2, t, 'cotetxt', 'middle', -90)
    else:
        ya = y1 + dec
        ligne(x1, y1, x1, ya + 1, 'aux'); ligne(x2, y2, x2, ya + 1, 'aux')
        ligne(x1, ya, x2, ya, 'cote'); texte((x1 + x2) / 2, ya - 1.2, t, 'cotetxt', 'middle')

K = 0.5  # échelle 1:2

# ---------------------------------------------------------------- vue de dessus
ox, oy = 20, 130          # coin avant gauche de la console sur la feuille
def T(x, y): return ox + x * K, oy - y * K
texte(ox, 22, 'VUE DE DESSUS — console (élève en bas) — échelle 1:2', 'titre')
rect(*T(0, D), L * K, D * K, 'fort')
ligne(*T(200, 0), *T(200, D), 'axe'); texte(*T(201, D - 4), 'jonction', 'petit')
# couvercle : vis
for x0, x1 in ((0, 200), (200, L)):
    for x in (x0 + tw + 4, x1 - tw - 4):
        for y in (tw + 4, D - tw - 4):
            cercle(*T(x, y), 1.7 * K * 2 / 2, 'trait')
# volant (projection elliptique) et colonne
yc, zc = axe(VOL_S)
w(f'<ellipse class="mince" cx="{T(COL_O[0], yc)[0]:.2f}" cy="{T(COL_O[0], yc)[1]:.2f}" rx="{VOL_D / 2 * K:.2f}" ry="{VOL_D / 2 * co * K:.2f}"/>')
yt, zt = axe(66)
w(f'<ellipse class="trait" cx="{T(COL_O[0], yt)[0]:.2f}" cy="{T(COL_O[0], yt)[1]:.2f}" rx="{(COL_D / 2 + 2) * K:.2f}" ry="{(COL_D / 2 + 2) / co * K * 0.85:.2f}"/>')
texte(*T(COL_O[0] + 32, yc - 44), 'volant Ø120', 'petit')
# perçages
trous = [('A', POS['POS_KLAX'], 22.3, 'klaxon 22 mm'), ('B', POS['POS_INV'], 6.2, 'inverseur AV/N/AR'),
         ('C', POS['POS_CLE'], 19.2, 'clé de contact')]
noms_nav = ['haut', 'bas', 'gauche', 'droite', 'valider', 'retour']
for i, p in enumerate(NAV):
    trous.append((f'N{i + 1}', p, 16.2, f'navigation {noms_nav[i]}'))
for i, (p, n) in enumerate(zip(TDB, ['Arrière', 'Caméra', 'Précis', 'Pause'])):
    trous.append((f'T{i + 1}', p, 16.2, f'bouton {n}'))
trous.append(('D', POS['POS_DEL'], 8.0, 'témoin DEL'))
for rep, p, d, _ in trous:
    x, y = T(*p)
    cercle(x, y, d / 2 * K, 'trait')
    ligne(x - d / 2 * K - 1, y, x + d / 2 * K + 1, y, 'axe'); ligne(x, y - d / 2 * K - 1, x, y + d / 2 * K + 1, 'axe')
    texte(x + d / 2 * K + 0.6, y - d / 2 * K, rep, 'rep')
# lumières des leviers
for i, x in enumerate(LEV_X):
    a, b = T(x - 7.5, LEV_Y + 3 + 31)
    rect(a, b, 15 * K, 62 * K)
    texte(a + 7.5 * K, b - 1.5, ['L1 rouge', 'L2 bleu', 'L3 vert'][i], 'petit', 'middle')
# électronique (pointillés)
bx, by = POS['POS_BKO']
a, b = T(bx, by + 72); rect(a, b, 56 * K, 72 * K, 'cache'); texte(a + 1, b + 24, 'ESP32-S3 sur', 'petit'); texte(a + 1, b + 27, 'carte à borniers', 'petit')
ex, ey = POS['POS_ECH']
a, b = T(ex, ey + 20); rect(a, b, 70 * K, 20 * K, 'cache'); texte(a + 1, b + 4, 'échelle de navigation', 'petit')
a, b = T(LEV_X[0] - 13, LEV_Y + 24); rect(a, b, (LEV_X[2] - LEV_X[0] + 26) * K, 48 * K, 'cache')
a, b = T(COL_O[0] - 35, COL_O[1] + 38); rect(a, b, 70 * K, 64 * K, 'cache'); texte(a + 1, b + 30, 'bride de la colonne', 'petit')
# parois : USB, RJ45, frein, ceinture
x, y = T(USB_X, D); rect(x - 6 * K, y - 2.5, 12 * K, 2.5, 'fort'); texte(x, y - 4, 'USB-B', 'petit', 'middle')
x, y = T(RJ_X, D); rect(x - 10.5 * K, y - 2.5, 21 * K, 2.5, 'fort'); texte(x, y - 4, 'RJ45 pédalier', 'petit', 'middle')
x, y = T(0, 110); rect(x - 4, y - 10 * K, 4, 20 * K, 'fort'); texte(x - 5, y, 'frein à main', 'petit', 'middle', -90)
x, y = T(L, 50); rect(x, y - 20 * K, 3, 40 * K, 'fort'); texte(x + 5, y, 'boucle de ceinture', 'petit', 'middle', -90)
for xx in (100, 300):
    x, y = T(xx - 15, 0); rect(x, y - 20 * K, 30 * K, 20 * K, 'cache')
texte(*T(100, -6), 'fente de serre-joint (dessous)', 'petit', 'middle')
cote(*T(0, 0), *T(L, 0), '400', 14)
cote(*T(L, 0), *T(L, D), '190', 14, vertical=True)

# tableau des perçages
tx, ty = 248, 30
texte(tx, ty - 6, 'TABLEAU DES PERÇAGES — couvercles (épaisseur 3,0 mm)', 'titre2')
texte(tx, ty, 'Rep.', 'th'); texte(tx + 12, ty, 'X', 'th'); texte(tx + 26, ty, 'Y', 'th'); texte(tx + 40, ty, 'Ø', 'th'); texte(tx + 54, ty, 'Composant', 'th')
for i, (rep, p, d, n) in enumerate(trous):
    yy = ty + 4.6 * (i + 1)
    texte(tx, yy, rep, 'td'); texte(tx + 12, yy, f'{p[0]:g}', 'td'); texte(tx + 26, yy, f'{p[1]:g}', 'td')
    texte(tx + 40, yy, f'{d:g}'.replace('.', ','), 'td'); texte(tx + 54, yy, n, 'td')
yy += 4.6
for i, x in enumerate(LEV_X):
    yy += 4.6
    texte(tx, yy, f'L{i + 1}', 'td'); texte(tx + 12, yy, f'{x:g}', 'td'); texte(tx + 26, yy, f'{LEV_Y + 3:g}', 'td')
    texte(tx + 40, yy, '15×62', 'td'); texte(tx + 54, yy, ['levier de levée (rouge)', "levier d'inclinaison (bleu)", 'positionneur (vert)'][i], 'td')
yy += 6
for t in ['X, Y : centre, en vue de dessus, depuis le coin avant gauche.',
          'Les couvercles sont imprimés à plat ; Y mesuré à plat = Y ÷ cos 11,9°.',
          'Inverseur B : trou d\'ergot Ø2,2 à 6 mm vers l\'arrière.',
          'Ø = Ø de perçage nominal : valider avec l\'éprouvette (§ 7.4).']:
    texte(tx, yy, t, 'petit'); yy += 4

# ---------------------------------------------------------------- coupe A-A (colonne)
ox2, oy2 = 25, 268
def U(y, z): return ox2 + y * K, oy2 - z * K
texte(ox2 - 5, 175, f'COUPE A-A — colonne de direction (X = {COL_O[0]:g}) — 1:2', 'titre')
poly([U(0, 0), U(D, 0), U(D, H1 + tc), U(0, H0 + tc)], 'fort')
poly([U(tw, 3), U(D - tw, 3), U(D - tw, H1), U(tw, H0)], 'mince')
# colonne (découpée au-dessus du fond)
w(f'<clipPath id="fond"><rect x="{ox2 - 60}" y="{oy2 - 200}" width="250" height="{200 - 3 * K:.2f}"/></clipPath><g clip-path="url(#fond)">')
for s0, s1, r in ((-14, S_HAUT, COL_D / 2),):
    pts = []
    for s, rr in ((s0, -r), (s1, -r), (s1, r), (s0, r)):
        y, z = axe(s); pts.append(U(y + rr * co, z + rr * si))
    poly(pts, 'piece')
def bloc(s0, s1, r, c):
    pts = []
    for s, rr in ((s0, -r), (s1, -r), (s1, r), (s0, r)):
        y, z = axe(s); pts.append(U(y + rr * co, z + rr * si))
    poly(pts, c)
bloc(0, 20.6, 11.15, 'compo'); w('</g>')
bloc(20.6, 28.5, 4.75, 'compo'); bloc(S_EMB, S_EMB + 24, 8, 'compo2')
bloc(S_R1, S_R1 + 7, 11, 'compo'); bloc(S_R2, S_R2 + 7, 11, 'compo'); bloc(S_R1 - 10, VOL_S + 16, 4, 'compo3')
# volant
yv, zv = axe(VOL_S)
for sg in (-1, 1):
    y, z = yv + sg * VOL_D / 2 * co, zv + sg * VOL_D / 2 * si
    cercle(*U(y, z), 7 * K, 'piece')
ligne(*U(yv - VOL_D / 2 * co, zv - VOL_D / 2 * si), *U(yv + VOL_D / 2 * co, zv + VOL_D / 2 * si), 'piece')
ya, za = axe(-30); yb, zb = axe(VOL_S + 30); ligne(*U(ya, za), *U(yb, zb), 'axe')
for s, t in ((10, 'potentiomètre 10 tours'), (S_EMB + 12, 'embrayage à joint torique'), (S_R1 + 3, 'roulement 608'),
             (S_R2 + 3, 'roulement 608'), (VOL_S + 8, 'volant + pommeau')):
    y, z = axe(s); x0, y0 = U(y + 22 * co, z + 22 * si)
    ligne(x0 - 6, y0, x0 + 4, y0 - 4, 'mince'); texte(x0 + 5, y0 - 4, t, 'petit')
y, z = axe(S_R2 + 60); texte(*U(y, z - 4), '', 'petit')
xa, ya_ = U(COL_O[1], COL_O[2]); texte(xa + 14, ya_ - 22, f'{INCL}° / verticale', 'petit')
cote(*U(0, 0), *U(0, H0 + tc), f'{H0 + tc:g}', -8, vertical=True)
cote(*U(D, 0), *U(D, H1 + tc), f'{H1 + tc:g}', 8, vertical=True)
cote(*U(0, 0), *U(D, 0), f'{D:g}', 7)
ztop = zv + VOL_D / 2 * si + 7
cote(*U(D, 0), *U(D, ztop), f'≈ {ztop:.0f}', 18, vertical=True)
ligne(*U(yv + VOL_D / 2 * co, ztop), *U(D + 18, ztop), 'aux')
texte(*U(D / 2 + 25, H1 + 8), f'pente {A:.1f}°', 'petit')

# ---------------------------------------------------------------- coupe B-B (leviers)
ox3, oy3 = 160, 268
def V(y, z): return ox3 + (y - 40) * K, oy3 - z * K
texte(ox3 - 5, 175, f'COUPE B-B — levier (X = {LEV_X[0]:g}) — 1:2', 'titre')
poly([V(40, 0), V(160, 0), V(160, P(160) + tc), V(40, P(40) + tc)], 'fort')
for ang, c in ((0, 'piece'), (LEV_ANG, 'fantome'), (-LEV_ANG, 'fantome')):
    a = math.radians(ang)
    def R(dy, dz): return V(LEV_Y + dy * math.cos(a) - dz * math.sin(a), LEV_Z + dy * math.sin(a) + dz * math.cos(a))
    poly([R(-6, -20), R(6, -20), R(6, 75), R(-6, 75)], c)
    x, y = R(0, 105); cercle(x, y, 15 * K, c)
cercle(*V(LEV_Y, LEV_Z), 8 * K, 'piece'); cercle(*V(LEV_Y, LEV_Z), 2.65 * K, 'trait')
rect(*V(LEV_Y - 24, 9), 48 * K, 6 * K, 'compo2')
for sg in (-1, 1):
    rect(*V(LEV_Y + sg * 21 - 3, 19), 6 * K, 16 * K, 'compo2')
x, y = V(LEV_Y, LEV_Z - 10); cercle(x, y, 5 * K, 'compo')
texte(x + 8, y + 9, 'aimant 10×3 + SS49E (ailette)', 'petit')
texte(*V(LEV_Y + 26, LEV_Z + 2), 'axe M5', 'petit')
texte(*V(LEV_Y + 24, 18), 'ressorts Ø6×15', 'petit')
texte(*V(LEV_Y - 45, 112), f'± {LEV_ANG}°', 'petit')
cote(*V(LEV_Y, 0), *V(LEV_Y, LEV_Z), f'{LEV_Z:g}', -24, vertical=True)

# ---------------------------------------------------------------- pédalier
ox4, oy4 = 300, 268
def Q(y, z): return ox4 + y * K, oy4 - z * K
texte(ox4 - 5, 175, 'PÉDALIER — vue de côté (module séparé) — 1:2', 'titre')
rect(*Q(0, 30), 190 * K, 30 * K, 'fort')
for ang, c in ((20, 'piece'), (5, 'fantome')):
    a = math.radians(ang)
    def R(dy, dz): return Q(20 + dy * math.cos(a) - dz * math.sin(a), 15 + dy * math.sin(a) + dz * math.cos(a))
    poly([R(0, -4), R(155, -4), R(155, 2), R(0, 2)], c)
cercle(*Q(20, 15), 7 * K, 'piece'); cercle(*Q(20, 15), 3.2 * K, 'trait')
rect(*Q(48, 12), 8 * K, 12 * K, 'compo2'); texte(*Q(60, 6), 'SS49E', 'petit')
texte(*Q(95, 75), 'pédale au repos 20°', 'petit'); texte(*Q(120, 40), 'enfoncée 5°', 'petit')
texte(*Q(10, -10), 'axe M6 commun', 'petit')
cote(*Q(0, 0), *Q(190, 0), '190', 8)
texte(ox4, 282, 'Vue de dessus : 3 pédales de 55 mm, entraxe 65 mm.', 'petit')
texte(ox4, 286, 'Gauche → droite : approche lente, frein, accélérateur.', 'petit')

# ---------------------------------------------------------------- cartouche
w('<rect class="fort" x="5" y="5" width="410" height="287"/>')
cx, cy = 300, 142
rect(cx - 15, cy - 8, 125, 36, 'fort')
texte(cx - 12, cy - 2, 'Contrôleur de table imprimé en 3D', 'titre2')
texte(cx - 12, cy + 4 * 0.85, 'Simulateur de chariot élévateur — Pavillon de l\'Avenir', 'petit')
texte(cx - 12, cy + 10 * 0.85, 'Plan d\'ensemble, version 0.1 (avant-projet) — 3 décembre 2026', 'petit')
texte(cx - 12, cy + 16 * 0.85, 'Cotes en mm. Échelle 1:2 sur une feuille A3.', 'petit')
texte(cx - 12, cy + 22 * 0.85, 'Source : cao/controleur.scad (modèle paramétrique).', 'petit')
texte(cx - 12, cy + 28 * 0.85, '⚠ Cotes des composants achetés à confirmer sur les pièces reçues.', 'petit')

css = '''
.trait{fill:none;stroke:#111;stroke-width:.3}.fort{fill:none;stroke:#111;stroke-width:.55}
.mince{fill:none;stroke:#555;stroke-width:.2}.axe{stroke:#c0392b;stroke-width:.15;stroke-dasharray:3 1 .6 1}
.cache{fill:none;stroke:#2c6fbb;stroke-width:.25;stroke-dasharray:1.2 .8}.aux{stroke:#666;stroke-width:.12}
.cote{stroke:#666;stroke-width:.15;marker-start:url(#f);marker-end:url(#f)}
.piece{fill:#f6d65a;stroke:#111;stroke-width:.3}.fantome{fill:none;stroke:#888;stroke-width:.2;stroke-dasharray:1 .7}
.compo{fill:#e86a5a;stroke:#111;stroke-width:.2}.compo2{fill:#bbb;stroke:#111;stroke-width:.2}.compo3{fill:#777;stroke:#111;stroke-width:.15}
text{font-family:Arial,Helvetica,sans-serif;fill:#111}.titre{font-size:3.6px;font-weight:bold}.titre2{font-size:3.4px;font-weight:bold}
.petit{font-size:2.4px}.rep{font-size:2.4px;fill:#c0392b;font-weight:bold}.cotetxt{font-size:2.6px;fill:#333}
.th{font-size:2.6px;font-weight:bold}.td{font-size:2.5px}'''
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="297mm" viewBox="0 0 420 297">
<defs><marker id="f" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6 z" fill="#555"/></marker></defs>
<style>{css}</style><rect x="0" y="0" width="420" height="297" fill="#fff"/>
{chr(10).join(out)}
</svg>'''
open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ICI, '..', 'plans', 'plan-controleur.svg'), 'w', encoding='utf-8').write(svg)
print('plan écrit')
