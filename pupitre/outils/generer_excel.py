"""Génère la liste des pièces Excel à partir de nomenclature.csv. Usage : python3 generer_excel.py ../liste-des-pieces-pupitre.xlsx"""
import csv, os, re, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.comments import Comment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'nomenclature.csv')
OUT = sys.argv[1]

rows = list(csv.reader(open(SRC, encoding='utf-8'), delimiter=';'))[1:]

def num(s):
    m = re.match(r'\s*([\d]+(?:[,\.]\d+)?)', s)
    return float(m.group(1).replace(',', '.')) if m else None

def unit_of(s):
    m = re.match(r'\s*[\d]+(?:[,\.]\d+)?\s*(.*)', s)
    u = (m.group(1) if m else '').strip()
    return u or 'pce'

F = 'Arial'
font = Font(name=F, size=10)
bold = Font(name=F, size=10, bold=True)
white_bold = Font(name=F, size=10, bold=True, color='FFFFFF')
blue = Font(name=F, size=10, color='0000FF')
title_font = Font(name=F, size=14, bold=True, color='12202E')
head_fill = PatternFill('solid', fgColor='24415E')
cat_fill = PatternFill('solid', fgColor='FFF1C2')
input_fill = PatternFill('solid', fgColor='FFFF00')
total_fill = PatternFill('solid', fgColor='E8EEF4')
thin = Side(style='thin', color='C9D1DA')
border = Border(left=thin, right=thin, top=thin, bottom=thin)
wrap = Alignment(wrap_text=True, vertical='top')
money = '#,##0.00 $;-#,##0.00 $;"-"'

wb = Workbook()
ws = wb.active
ws.title = 'Pièces'

ws['A1'] = 'Liste des pièces — Pupitre de commande physique (ESP32-S3)'
ws['A1'].font = title_font
ws['A2'] = ('Simulateur de chariot élévateur v1.6.0 · Source : pupitre/nomenclature.csv · '
            'Prix unitaires = ESTIMATIONS en dollars canadiens, avant taxes et livraison, à vérifier auprès des fournisseurs.')
ws['A2'].font = Font(name=F, size=9, italic=True, color='4A5563')
ws['A3'] = ('Légende : texte bleu = valeurs saisies (modifiables) · cellules jaunes = à remplir pendant l\'achat '
            '(fournisseur retenu, prix réel, commandé, reçu) · colonnes « Sous-total » = formules, ne pas écraser.')
ws['A3'].font = Font(name=F, size=9, color='4A5563')

headers = ['Réf', 'Catégorie', 'Description', 'Spécification / numéro de pièce', 'Qté', 'Unité',
           'Prix unitaire estimé ($ CA)', 'Sous-total estimé ($ CA)', 'Fournisseurs suggérés', 'Remarques',
           'Fournisseur retenu', 'Prix unitaire réel ($ CA)', 'Sous-total réel ($ CA)', 'Commandé (O/N)', 'Reçu (O/N)']
HR = 5
for c, h in enumerate(headers, 1):
    cell = ws.cell(row=HR, column=c, value=h)
    cell.font = white_bold
    cell.fill = head_fill
    cell.alignment = Alignment(wrap_text=True, vertical='center')
    cell.border = border

r = HR + 1
first = r
cats = []
for ref, cat, desc, spec, qty, pu, four, rem in rows:
    q = num(qty)
    p = num(pu)
    vals = [ref, cat, desc, spec, q, unit_of(qty), p, None, four, rem, None, None, None, None, None]
    for c, v in enumerate(vals, 1):
        cell = ws.cell(row=r, column=c, value=v)
        cell.font = font
        cell.alignment = wrap
        cell.border = border
    ws.cell(row=r, column=5).font = blue
    ws.cell(row=r, column=7).font = blue
    ws.cell(row=r, column=7).number_format = money
    ws.cell(row=r, column=5).number_format = '0.##'
    ws.cell(row=r, column=8, value=f'=IF(OR(E{r}="",G{r}=""),0,E{r}*G{r})').number_format = money
    ws.cell(row=r, column=13, value=f'=IF(OR(E{r}="",L{r}=""),0,E{r}*L{r})').number_format = money
    ws.cell(row=r, column=12).number_format = money
    for c in (11, 12, 14, 15):
        ws.cell(row=r, column=c).fill = input_fill
        ws.cell(row=r, column=c).font = blue
    if '/m' in pu:
        ws.cell(row=r, column=7).comment = Comment('Prix au mètre linéaire (unité de la colonne F).', 'Simulateur')
    if cat not in cats:
        cats.append(cat)
    r += 1
last = r - 1

# Ligne de total
ws.cell(row=r, column=7, value='TOTAL').font = bold
ws.cell(row=r, column=8, value=f'=SUM(H{first}:H{last})')
ws.cell(row=r, column=13, value=f'=SUM(M{first}:M{last})')
for c in range(1, 16):
    ws.cell(row=r, column=c).fill = total_fill
    ws.cell(row=r, column=c).border = border
for c in (8, 13):
    ws.cell(row=r, column=c).number_format = money
    ws.cell(row=r, column=c).font = bold
TOTAL_ROW = r

dv = DataValidation(type='list', formula1='"O,N"', allow_blank=True)
ws.add_data_validation(dv)
dv.add(f'N{first}:O{last}')

widths = [6, 13, 34, 34, 7, 10, 13, 14, 28, 40, 18, 13, 14, 10, 9]
for i, w in enumerate(widths, 1):
    ws.column_dimensions[get_column_letter(i)].width = w
ws.row_dimensions[HR].height = 42
ws.freeze_panes = f'D{HR + 1}'
ws.auto_filter.ref = f'A{HR}:O{last}'
ws.page_setup.orientation = 'landscape'
ws.page_setup.fitToWidth = 1
ws.page_setup.fitToHeight = 0
ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.print_title_rows = f'{HR}:{HR}'

# ---------------------------------------------------------------- Résumé
rs = wb.create_sheet('Résumé')
rs['A1'] = 'Résumé du budget — Pupitre de commande'
rs['A1'].font = title_font
rs['A2'] = 'Toutes les valeurs sont calculées à partir de la feuille « Pièces ». Les hypothèses (texte bleu) se modifient ici.'
rs['A2'].font = Font(name=F, size=9, italic=True, color='4A5563')

rs['A4'] = 'Hypothèses'; rs['A4'].font = bold
assump = [
    ('Imprévus (marge sur le total estimé)', 0.10, 'Hypothèse : 10 % pour pièces oubliées, casse, livraison. À ajuster.'),
    ('TPS', 0.05, 'Taxe fédérale sur les produits et services : 5 %.'),
    ('TVQ', 0.09975, 'Taxe de vente du Québec : 9,975 %.'),
]
for i, (lab, v, note) in enumerate(assump):
    rr = 5 + i
    rs.cell(row=rr, column=1, value=lab).font = font
    c = rs.cell(row=rr, column=2, value=v)
    c.font = blue
    c.number_format = '0.000%' if v == 0.09975 else '0.0%'
    c.fill = input_fill
    rs.cell(row=rr, column=3, value=note).font = Font(name=F, size=9, color='4A5563')

rs['A9'] = 'Par catégorie'; rs['A9'].font = bold
hdr = ['Catégorie', 'Nb de lignes', 'Estimé ($ CA)', 'Réel ($ CA)']
for c, h in enumerate(hdr, 1):
    cell = rs.cell(row=10, column=c, value=h)
    cell.font = white_bold; cell.fill = head_fill; cell.border = border
rr = 11
cat_first = rr
P = "'Pièces'"
for cat in cats:
    rs.cell(row=rr, column=1, value=cat).font = font
    rs.cell(row=rr, column=2, value=f'=COUNTIF({P}!$B${first}:$B${last},A{rr})').font = font
    rs.cell(row=rr, column=3, value=f'=SUMIF({P}!$B${first}:$B${last},A{rr},{P}!$H${first}:$H${last})').number_format = money
    rs.cell(row=rr, column=4, value=f'=SUMIF({P}!$B${first}:$B${last},A{rr},{P}!$M${first}:$M${last})').number_format = money
    for c in range(1, 5):
        rs.cell(row=rr, column=c).border = border
        if c > 2: rs.cell(row=rr, column=c).font = font
    rr += 1
cat_last = rr - 1
lines = [
    ('Sous-total pièces', f'=SUM(C{cat_first}:C{cat_last})', f'=SUM(D{cat_first}:D{cat_last})'),
    ('Imprévus', f'=C{rr}*$B$5', None),
    ('Total avant taxes', f'=C{rr}+C{rr+1}', f'=D{rr}'),
    ('TPS', f'=C{rr+2}*$B$6', f'=D{rr+2}*$B$6'),
    ('TVQ', f'=C{rr+2}*$B$7', f'=D{rr+2}*$B$7'),
    ('TOTAL TAXES INCLUSES', f'=C{rr+2}+C{rr+3}+C{rr+4}', f'=D{rr+2}+D{rr+3}+D{rr+4}'),
]
for i, (lab, fe, fr) in enumerate(lines):
    row = rr + i
    rs.cell(row=row, column=1, value=lab).font = bold
    rs.cell(row=row, column=3, value=fe).number_format = money
    if fr: rs.cell(row=row, column=4, value=fr).number_format = money
    for c in range(1, 5):
        rs.cell(row=row, column=c).fill = total_fill
        rs.cell(row=row, column=c).border = border
        if c > 2: rs.cell(row=row, column=c).font = bold
check_row = rr + len(lines) + 1
rs.cell(row=check_row, column=1, value='Contrôle : sous-total = total de la feuille Pièces').font = Font(name=F, size=9, color='4A5563')
rs.cell(row=check_row, column=3, value=f'=IF(ABS(C{rr}-{P}!H{TOTAL_ROW})<0.01,"OK","ÉCART")').font = Font(name=F, size=9, color='4A5563')
rs.cell(row=check_row + 1, column=1, value='La colonne « Réel » se remplit au fur et à mesure des achats (feuille Pièces, cellules jaunes).').font = Font(name=F, size=9, italic=True, color='4A5563')
for col, w in zip('ABCD', [44, 13, 16, 16]):
    rs.column_dimensions[col].width = w

wb.move_sheet('Résumé', offset=-1)
wb.active = 0
wb.save(OUT)
print('saved', OUT, 'rows', last - first + 1, 'cats', len(cats))
