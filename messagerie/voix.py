"""Messagerie : prépare la lecture enregistrée.

Pour chaque carte lue (data-say) : texte = titre + paragraphes .t, identifiant = empreinte du texte.
Écrit l'attribut data-audio dans index.html et la liste messagerie/voix.json (lue par le flux GitHub
« Voix de la Messagerie », qui enregistre messagerie/audio/<id>.mp3 avec la voix fr-CA-SylvieNeural).
Usage : python3 messagerie/voix.py
"""
import hashlib, html, json, re, pathlib

here = pathlib.Path(__file__).parent
page = here / 'index.html'
s = page.read_text()
out = []

def clean(t):
    t = re.sub(r'<[^>]+>', '', t)
    t = html.unescape(t)
    t = re.sub(r'[«»]', '', t)
    # lettres des touches dites par leur nom (« touche M » se lisait « monsieur »)
    L = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'a bé cé dé e èffe jé ache i ji ka èle ème ène o pé ku èrre èsse té u vé double-vé ixe i-grec zède'.split()))
    t = re.sub(r'\b(touches?) ([A-Z](?:(?:, | et | ou )[A-Z])*)\b', lambda m: m.group(1) + ' ' + re.sub(r'[A-Z]', lambda c: L[c.group(0)], m.group(2)), t)
    return re.sub(r'\s+', ' ', t).strip()

def fix(m):
    art = m.group(0)
    h2 = re.search(r'<h2>(.*?)</h2>', art, re.S)
    ps = re.findall(r'<p class="t[^"]*">(.*?)</p>', art, re.S)
    text = ' '.join([clean(h2.group(1)) + '.'] + [clean(p) for p in ps])
    vid = hashlib.sha1(text.encode()).hexdigest()[:12]
    out.append({'id': vid, 'text': text})
    head = re.sub(r' data-audio="[^"]*"', '', art.split('>', 1)[0])
    return head + f' data-audio="{vid}">' + art.split('>', 1)[1]

s = re.sub(r'<article class="msg[^"]*"[^>]*data-say[^>]*>.*?</article>', fix, s, flags=re.S)
page.write_text(s)
(here / 'voix.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
print(len(out), 'cartes')
