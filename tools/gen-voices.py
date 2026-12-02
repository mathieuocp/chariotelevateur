"""Génère les enregistrements de la narration (MP3) à partir de la liste produite par
tools/narration-texts.mjs, avec une voix neuronale gratuite (Microsoft Edge, fr-CA Sylvie, vitesse 1,1).

- ne génère que les phrases nouvelles ou modifiées (une phrase = une clé = un fichier) ;
- supprime les enregistrements qui ne servent plus ;
- écrit assets/voix/index.js (liste des clés disponibles, lue par l'application).

Usage : python tools/gen-voices.py textes.json assets/voix
"""
import asyncio, json, os, sys

import edge_tts

VOICE = os.environ.get('VOIX', 'fr-CA-SylvieNeural')
RATE = os.environ.get('VITESSE', '+10%')


async def one(sem, item, out):
    path = os.path.join(out, item['key'] + '.mp3')
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(item['text'], VOICE, rate=RATE).save(path + '.tmp')
                os.replace(path + '.tmp', path)
                return True
            except Exception as e:  # réseau, limite de débit : on réessaie
                print(f'  essai {attempt + 1} : {item["key"]} : {e}', file=sys.stderr)
                await asyncio.sleep(2 * (attempt + 1))
    if os.path.exists(path + '.tmp'):
        os.remove(path + '.tmp')
    return False


async def main(src, out):
    items = json.load(open(src, encoding='utf-8'))
    os.makedirs(out, exist_ok=True)
    keys = {i['key'] for i in items}
    todo = [i for i in items if not os.path.exists(os.path.join(out, i['key'] + '.mp3'))]
    print(f'{len(items)} phrases, {len(todo)} à générer')
    sem = asyncio.Semaphore(4)
    ok = await asyncio.gather(*(one(sem, i, out) for i in todo))
    print(f'{sum(ok)} générées, {len(ok) - sum(ok)} en échec (voix de l\'ordinateur en attendant)')
    # enregistrements devenus inutiles
    for f in os.listdir(out):
        if f.endswith('.mp3') and f[:-4] not in keys:
            os.remove(os.path.join(out, f))
            print('supprimé', f)
    have = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
    with open(os.path.join(out, 'index.js'), 'w', encoding='utf-8') as fh:
        fh.write('// Généré automatiquement par tools/gen-voices.py : ne pas modifier.\n')
        fh.write(f'// Voix : {VOICE}, vitesse {RATE}.\n')
        fh.write('window.VOIX = {' + ','.join(f'"{k}":1' for k in have) + '};\n')


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1], sys.argv[2]))
