"""Lance tous les contrôles : python3 tests/tout.py [nom…]   (ex. : python3 tests/tout.py donnees carte)"""
import subprocess, sys
from pathlib import Path

ICI = Path(__file__).parent
noms = sys.argv[1:] or ['donnees', 'apercus', 'hors_ligne', 'fiches', 'adresse', 'fratries', 'carte', 'survol', 'zoom', 'mobile', 'appareils', 'reprises', 'liens', 'gedcom', 'recit', 'planches', 'epoque', 'livret']
rate = []
for n in noms:
    r = subprocess.run([sys.executable, str(ICI / f'{n}.py')], capture_output=True, text=True)
    print(f"{'ok ' if not r.returncode else 'KO '} {n}")
    if r.returncode:
        rate.append(n)
        print('\n'.join(l for l in r.stdout.splitlines() if not l.startswith('ok ')), r.stderr[-800:])
print('TOUT EST BON' if not rate else 'À CORRIGER : ' + ', '.join(rate))
sys.exit(bool(rate))
