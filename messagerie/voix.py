"""Messagerie : prépare la lecture enregistrée.

Les messages sont dans index.html, bloc <script type="application/json" id="msgs"> (du plus ancien au plus récent).
Pour chaque message : texte lu = heure + titre + paragraphes, identifiant = empreinte du texte.
Écrit le champ « a » de chaque message et la liste messagerie/voix.json (lue par le flux GitHub
« Voix de la Messagerie », qui enregistre messagerie/audio/<a>.mp3 avec la voix fr-CA-SylvieNeural).
Usage : python3 messagerie/voix.py
"""
import hashlib, json, re, pathlib

here = pathlib.Path(__file__).parent
page = here / 'index.html'
s = page.read_text()
m = re.search(r'(<script type="application/json" id="msgs">)(.*?)(</script>)', s, re.S)
msgs = json.loads(m.group(2))

def clean(t):
    t = re.sub(r'[«»]', '', t)
    # lettres des touches dites par leur nom (« touche M » se lisait « monsieur »)
    L = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'a bé cé dé e èffe jé ache i ji ka èle ème ène o pé ku èrre èsse té u vé double-vé ixe i-grec zède'.split()))
    t = re.sub(r'\b(touches?) ([A-Z](?:(?:, | et | ou )[A-Z])*)\b', lambda x: x.group(1) + ' ' + re.sub(r'[A-Z]', lambda c: L[c.group(0)], x.group(2)), t)
    return re.sub(r'\s+', ' ', t).strip()

out = []
for g in msgs:
    hh, mm = map(int, g['t'].split('T')[1].split(':'))
    # demande 191 : la voix annonce la partie, et la question finit par une invitation
    say = 'Une question vous attend.' if g.get('q') else {'reste': 'Ce qui reste à faire.'}.get(g.get('k'), "Ceci vient d'être fait.")
    fin = ["Avez-vous d'autres demandes, ou d'autres questions?"] if g.get('q') else []
    text = ' '.join([f'{hh} heures {mm or ""}.'.replace(' .', '.'), say, clean(g['h']) + '.'] + [clean(p) for p in g['p']] + fin)
    vid = hashlib.sha1(text.encode()).hexdigest()[:12]
    g['a'] = vid
    out.append({'id': vid, 'text': text})

body = '\n[\n' + ',\n'.join(' ' + json.dumps(g, ensure_ascii=False) for g in msgs) + '\n]\n'
s = s[:m.start(2)] + body + s[m.end(2):]
page.write_text(s)
(here / 'voix.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
print(len(out), 'messages')
