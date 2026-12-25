"""Enregistre les phrases nouvelles de la formation modèle (voix Sylvie, fr-CA, comme la formation actuelle).

Usage : node modele-commun/outils/phrases.mjs > phrases.json ; python modele-commun/outils/voix.py phrases.json <dossier>
"""
import asyncio, json, os, sys

import edge_tts

VOIX, VITESSE = 'fr-CA-SylvieNeural', '+10%'


async def une(limite, p, dossier):
    chemin = os.path.join(dossier, p['cle'] + '.mp3')
    async with limite:
        for essai in range(4):
            try:
                await edge_tts.Communicate(p['dit'], VOIX, rate=VITESSE).save(chemin + '.tmp')
                os.replace(chemin + '.tmp', chemin)
                return True
            except Exception as e:  # réseau, limite de débit : on réessaie
                print(f"essai {essai + 1} : {p['cle']} : {e}", file=sys.stderr)
                await asyncio.sleep(2 * (essai + 1))
    if os.path.exists(chemin + '.tmp'):
        os.remove(chemin + '.tmp')
    return False


async def principal(liste, dossier):
    with open(liste, encoding='utf-8') as f:
        phrases = json.load(f)
    os.makedirs(dossier, exist_ok=True)
    a_faire = [p for p in phrases if not os.path.exists(os.path.join(dossier, p['cle'] + '.mp3'))]
    limite = asyncio.Semaphore(4)
    faits = await asyncio.gather(*(une(limite, p, dossier) for p in a_faire))
    cles = {p['cle'] for p in phrases}
    for f in os.listdir(dossier):
        if f.endswith('.mp3') and f[:-4] not in cles:
            os.remove(os.path.join(dossier, f))
    print(f'{len(phrases)} phrases, {sum(faits)} enregistrées, {len(faits) - sum(faits)} en échec')
    return all(faits)


if __name__ == '__main__':
    sys.exit(0 if asyncio.run(principal(sys.argv[1], sys.argv[2])) else 1)
