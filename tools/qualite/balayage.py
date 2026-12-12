#!/usr/bin/env python3
"""Balayage : trouve les textes visibles qui échappent à l'extracteur (rien ne doit échapper à la révision).

Lit toutes les chaînes de src/*.js et le texte de index.html, garde celles qui ressemblent à du français
rédigé (au moins 4 mots, une lettre minuscule, pas de code), et liste celles qui ne figurent dans aucun texte
de l'extraction (tools/qualite/extraire.mjs).

Usage : python3 tools/qualite/balayage.py <textes.json> [dossier du dépôt]
Sortie : fichier:ligne « chaîne » pour chaque texte non couvert. Zéro ligne = extraction complète.
"""
import json, re, sys, os, glob, html

def norm(s):
    s = html.unescape(re.sub(r'<[^>]+>|\*\*|\$\{[^}]*\}|\{[A-Za-z0-9_]+\}', ' ', s))
    return re.sub(r'\s+', ' ', re.sub(r"[^\wÀ-ÿ' ]", ' ', s.lower())).strip()

CODE = re.compile(r'^[\w.#\[\]=:>~ -]*$|function|=>|\bvar\b|\bconst\b|px\b|rgba?\(|querySelector|\.js\b|https?://|^[a-z-]+( [a-z-]+)*$')

def chaines(chemin):
    src = open(chemin, encoding='utf-8', errors='replace').read()
    # Lecture dans l'ordre de toutes les chaînes (même courtes) et des commentaires : une apostrophe dans une
    # chaîne entre guillemets n'ouvre plus une fausse chaîne ; les commentaires (jamais affichés) sont sautés.
    for m in re.finditer(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`((?:[^`\\]|\\.)*)`|(//[^\n]*|/\*[\s\S]*?\*/)', src):
        if m.group(4) is not None:
            continue
        s = next(g for g in m.groups() if g is not None)
        if len(s) < 12:
            continue
        s = re.sub(r"\\(['\"`])", r'\1', s).replace('\\n', ' ')  # \' → ' ; \n → espace
        ligne = src.count('\n', 0, m.start()) + 1
        for morceau in re.split(r'<[^>]+>|\$\{[^}]*\}', s):
            yield ligne, morceau

def html_textes(chemin):
    src = open(chemin, encoding='utf-8', errors='replace').read()
    src = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<!--[\s\S]*?-->', lambda m: '\n' * m.group(0).count('\n'), src)
    for m in re.finditer(r'>([^<>]{12,})<|(?:title|aria-label|placeholder|alt)="([^"]{12,})"', src):
        s = m.group(1) or m.group(2)
        yield src.count('\n', 0, m.start()) + 1, s

def main():
    extr, racine = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else '.')
    data = json.load(open(extr, encoding='utf-8'))
    corpus = ' | '.join(norm(d.get('texte') or d.get('text') or '') for d in data)
    fichiers = sorted(glob.glob(os.path.join(racine, 'src', '**', '*.js'), recursive=True))
    manques = 0
    sources = [(f, chaines(f)) for f in fichiers]
    if os.path.exists(os.path.join(racine, 'index.html')):
        sources.append((os.path.join(racine, 'index.html'), html_textes(os.path.join(racine, 'index.html'))))
    for f, gen in sources:
        for ligne, s in gen:
            s = s.strip()
            n = norm(s)
            if len(n.split()) < 4 or not re.search(r'[a-zà-ÿ]', s) or CODE.search(s.strip()):
                continue
            if not re.search(r'\b(le|la|les|un|une|des|de|du|vous|est|et|à|au|en|pour|sur|avec)\b', n):
                continue
            if n in corpus:
                continue
            manques += 1
            print(f'{os.path.relpath(f, racine)}:{ligne} « {s[:140]} »')
    print(f'\n{manques} texte(s) visible(s) hors de l\'extraction.', file=sys.stderr)

if __name__ == '__main__':
    main()
