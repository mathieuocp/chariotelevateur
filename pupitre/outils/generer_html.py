"""Génère le HTML du cahier des charges (étape 1 de 2). Usage : python3 generer_html.py sortie.html"""
import csv, html, os, re, sys
import markdown

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..') + os.sep
OUT = sys.argv[1]

md = open(ROOT + 'README.md', encoding='utf-8').read()

# --- retirer l'en-tête (remplacé par la page de titre) jusqu'au premier '---'
head, rest = md.split('\n---\n', 1)
warn = head[head.index('> ⚠'):].strip() + '\n'
md = warn + '\n' + rest

# --- schéma mermaid -> schéma HTML
diagram = '''<div class="diagram">
  <div class="dg-group"><div class="dg-title">Pupitre</div>
    <div class="dg-inputs">
      <div class="dg-box">Volant<br><small>potentiomètre 10 tours</small></div>
      <div class="dg-box">3 pédales<br><small>capteurs Hall SS49E</small></div>
      <div class="dg-box">2 leviers<br><small>capteurs Hall SS49E</small></div>
      <div class="dg-box">Clé · ceinture · frein à main<br><small>inverseur · boutons</small></div>
      <div class="dg-box">6 boutons de navigation<br><small>échelle de résistances</small></div>
    </div>
    <div class="dg-arrow">→</div>
    <div class="dg-box dg-mcu">ESP32-S3-DevKitC-1<br><small>dans le boîtier</small></div>
  </div>
  <div class="dg-arrow">→<br><small>USB<br>manette HID</small></div>
  <div class="dg-box dg-pc">Ordinateur<br><small>Chrome / Edge</small></div>
  <div class="dg-arrow">→</div>
  <div class="dg-box dg-pc">Simulateur web<br><small>API Gamepad</small></div>
</div>'''
md = re.sub(r'```mermaid.*?```', 'DIAGRAMPLACEHOLDER', md, flags=re.S)

# --- liens vers les fichiers -> renvoi aux annexes
md = md.replace('[`nomenclature.csv`](nomenclature.csv)', '`nomenclature.csv` (reproduite à l\'annexe A)')
md = md.replace('`nomenclature.csv` : liste des pièces', '`nomenclature.csv` (annexe A) : liste des pièces')
md = md.replace('`firmware/pupitre_chariot/pupitre_chariot.ino` : **micrologiciel ESP32-S3** (principal) ;',
                '`firmware/pupitre_chariot/pupitre_chariot.ino` : **micrologiciel ESP32-S3** (principal, reproduit à l\'annexe B) ;')

body = markdown.markdown(md, extensions=['tables', 'fenced_code', 'toc', 'sane_lists'])
body = body.replace('<p>DIAGRAMPLACEHOLDER</p>', diagram)
# table des matières : liens internes conservés (ancres générées par toc) — on corrige les ancres
body = re.sub(r'<h2 id="[^"]*">(\d+)\.', lambda m: f'<h2 id="s{m.group(1)}">{m.group(1)}.', body)
body = re.sub(r'href="#(\d+)-[^"]*"', r'href="#s\1"', body)

# --- annexe A : nomenclature
rows = list(csv.reader(open(ROOT + 'nomenclature.csv', encoding='utf-8'), delimiter=';'))
hdr, data = rows[0], rows[1:]
def cell(s):
    return html.escape(s)
total = 0.0
for r in data:
    try:
        q = float(re.match(r'[\d,\.]+', r[4]).group(0).replace(',', '.'))
        pu = float(re.match(r'[\d,\.]+', r[5]).group(0).replace(',', '.'))
        total += q * pu
    except Exception:
        pass
bom = '<table class="bom"><thead><tr>' + ''.join(f'<th>{cell(h)}</th>' for h in hdr) + '</tr></thead><tbody>'
cat = None
for r in data:
    if r[1] != cat:
        cat = r[1]
        bom += f'<tr class="cat"><td colspan="{len(hdr)}">{cell(cat)}</td></tr>'
    bom += '<tr>' + ''.join(f'<td>{cell(c)}</td>' for c in r) + '</tr>'
bom += '</tbody></table>'
bom += f'<p class="note">Total indicatif (quantité × prix estimé, lots comptés une fois) : <b>≈ {total:,.0f} $ CA</b>'.replace(',', ' ') + ' avant taxes et livraison. Prix à vérifier auprès des fournisseurs.</p>'

# --- annexe B : micrologiciel
code = open(ROOT + 'firmware/pupitre_chariot/pupitre_chariot.ino', encoding='utf-8').read()

css = open(os.path.join(HERE, 'style-pdf.css'), encoding='utf-8').read()
doc = f'''<!doctype html><html lang="fr-CA"><head><meta charset="utf-8"><title>Cahier des charges — Pupitre de commande</title><style>{css}</style></head><body>
<section class="cover">
  <div class="cover-band"></div>
  <div class="cover-kicker">Simulateur de chariot élévateur · Formation professionnelle</div>
  <h1 class="cover-title">Cahier des charges</h1>
  <div class="cover-sub">Pupitre de commande physique<br>pour le simulateur de chariot élévateur</div>
  <table class="cover-meta">
    <tr><th>Microcontrôleur</th><td>ESP32-S3 — carte Espressif ESP32-S3-DevKitC-1-N8</td></tr>
    <tr><th>Version du document</th><td>1.1 — pour le simulateur v1.13.3</td></tr>
    <tr><th>Date</th><td>1<sup>er</sup> décembre 2026</td></tr>
    <tr><th>Programmes concernés</th><td>Soudage · Électromécanique · Programmation</td></tr>
    <tr><th>Responsable du projet</th><td class="blank"></td></tr>
    <tr><th>Établissement</th><td class="blank"></td></tr>
  </table>
  <div class="cover-note">Contenu : exigences, architecture, électronique, mécanique, logiciel, plan de réalisation, essais d'acceptation, santé et sécurité, entretien.<br>
  Annexe A : liste des pièces · Annexe B : micrologiciel ESP32-S3.</div>
</section>
<main>
{body}
<h2 id="annexeA" class="annex">Annexe A — Liste des pièces (nomenclature)</h2>
{bom}
<h2 id="annexeB" class="annex">Annexe B — Micrologiciel ESP32-S3 (pupitre_chariot.ino)</h2>
<p class="note">Fichier source : <code>pupitre/firmware/pupitre_chariot/pupitre_chariot.ino</code> dans le dépôt GitHub du simulateur (à copier depuis le dépôt plutôt que depuis ce PDF).</p>
<pre class="code">{html.escape(code)}</pre>
</main></body></html>'''
open(OUT, 'w', encoding='utf-8').write(doc)
print('ok', len(doc), 'total', round(total))
