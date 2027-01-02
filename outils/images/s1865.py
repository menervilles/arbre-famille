# Les scènes du chapitre 1865, montées calque par calque. Même usage que s1848.py :
# SCENE=dossier python3 s1865.py ../../images/1865 [scène…], puis recopier les listes dans js/scenes-1865.js.
#
# Couleur de peau : aucun acte lu ne la dit. Les familles Robin, Poullin, Tuder, Lezeau et Saint-Auret sont peintes
# blanches et hâlées d'après leur lignée, qui remonte surtout à la France ; les inconnus (marins, habitants) sont variés.
import sys

from monter import D, Toile, brut, etal, fondu_bas, ote, ouvre

CHAUD = (1.03, 0.98, 0.9)


def ouv():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(70), 1.05), -110, -230, 1.62, d=-1.1, z=1.05)
    t.fumee('brume', 17, (214, 170, 170), 0.35, 0.3, d=-0.6, z=1.08)
    t.pose('barque', etal(ouvre(84), 0.92, (1.05, 0.95, 0.92)), 720, 215, 0.9, d=0, z=1.13)
    t.poussiere(1117, 120, (255, 214, 190), 0.4, d=1.3)
    t.pose('pres', etal(ote(ouvre(97), 0, 0, 640, 1008), 0.42, (1, 0.9, 0.95)), 360, -260, 1.5, d=2.2, z=1.4, flou=8)
    return t


def souffleur():
    t = Toile()
    t.pose('fond', etal(brut(71), 1.12), -120, -90, 1.43, d=-1.1, z=1.05)
    t.fumee('brume', 18, (70, 96, 130), 0.4, 0.4, d=-0.5, z=1.1)
    t.pose('voisin', etal(fondu_bas(ouvre(98), 930, 990), 0.95, (1, 0.96, 0.92)), 330, 235, 1.0, d=0, z=1.16)
    t.poussiere(5, 90, (255, 200, 130), 0.5)
    t.pose('pres', etal(ouvre(97), 0.16, (0.8, 0.95, 1.3)), -540, -420, 2.05, d=2.2, z=1.4, flou=9)
    return t


def famille():
    t = Toile()
    t.pose('fond', etal(brut(95), 1.02), -200, -60, 1.5, d=-1.1, z=1.05)
    t.pose('trois', etal(ouvre(58), 1.0, CHAUD), 260, 275, 1.0, d=0, z=1.14)
    t.rayons([(1250, 1340, -700, 0.8), (1450, 1490, -700, 0.6)], 0.26)
    t.poussiere(20, 150)
    t.pose('pres', etal(ouvre(97), 0.55, CHAUD), -540, -470, 2.05, d=2.1, z=1.4, flou=8)
    return t


def fuite():
    t = Toile()
    t.pose('fond', etal(brut('73b'), 0.98), -120, -60, 1.43, d=-1.1, z=1.05)
    t.pose('gens', etal(fondu_bas(ouvre(59), 960, 1000), 0.9, (0.98, 0.97, 0.98), 0.04, (120, 120, 124)), 240, 385, 0.88, d=0, z=1.15)
    t.fumee('brume', 24, (150, 146, 140), 0.45, 0.55, d=0.9)
    t.poussiere(24, 220, (214, 200, 176), 0.5)
    return t


def elise():
    t = Toile()
    t.pose('fond', etal(brut('74b'), 1.08), -130, -400, 1.9, d=-1.1, z=1.05)
    t.fumee('fumee', 4, (150, 92, 60), 0.5, 0.2, d=-0.5, z=1.1)
    t.pose('deux', etal(ouvre(99), 0.86, (1.1, 0.94, 0.82), 0.05, (90, 60, 60)), 215, 275, 1.0, d=0, z=1.15)
    t.poussiere(15, 160, (255, 170, 90), 0.8)
    t.fumee('brume', 41, (110, 80, 84), 0.4, 0.6, d=1)
    return t


def osone():
    t = Toile()
    t.pose('fond', etal(brut(75), 1.0), -60, -90, 1.43, d=-1, z=1.05)
    t.pose('osone', etal(ouvre(61), 1.02, CHAUD), 290, 265, 1.02, d=0, z=1.16)
    t.fumee('brume', 14, (214, 184, 150), 0.25, 0.5, d=0.8)
    t.poussiere(14, 130, (255, 214, 160), 0.45)
    return t


def fayette():
    t = Toile()
    t.pose('fond', etal(brut('76b'), 1.0), -200, -70, 1.48, d=-1, z=1.05)
    t.pose('marie-joseph', etal(fondu_bas(ouvre(62), 960, 1000), 0.98, CHAUD), 440, 330, 0.93, d=0, z=1.15)
    t.rayons([(1300, 1400, -800, 0.8), (1520, 1580, -800, 0.6)], 0.28, (255, 200, 130))
    t.poussiere(18, 140, (255, 214, 150))
    return t


def soulange():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut('77b'), 1.0), -110, -230, 1.62, d=-1.1, z=1.05)
    t.pose('famille', etal(fondu_bas(ouvre(105), 955, 985), 0.97, (1.01, 0.98, 0.94)), 600, 160, 0.95, d=0, z=1.13)
    t.fumee('brume', 30, (226, 224, 214), 0.3, 0.55, d=0.9)
    t.poussiere(30, 130, (255, 250, 235), 0.4)
    return t


def orpheline():
    t = Toile()
    t.pose('fond', etal(brut(78), 1.05), -120, -90, 1.43, d=-0.9, z=1.06)
    t.pose('stephanie', etal(fondu_bas(ouvre(101), 950, 985), 0.98, (1.0, 0.98, 0.95)), 260, 270, 0.97, d=0, z=1.16)
    t.rayons([(1260, 1340, -800, 0.9), (1400, 1470, -800, 0.7)], 0.3, (240, 240, 230), haut=200)
    t.poussiere(9, 130, (255, 250, 235), 0.5)
    return t


def juge():
    t = Toile()
    t.pose('fond', etal(brut('79b'), 1.0), -200, -90, 1.48, d=-1, z=1.05)
    conseil = ote(ote(ouvre(69), 1130, 0, 1344, 345), 1205, 345, 1344, 490)
    t.pose('conseil', etal(conseil, 0.93, CHAUD, 0.05, (200, 180, 150)), -10, 400, 0.84, d=-0.45, z=1.1)
    t.pose('stephanie', etal(ouvre(102), 1.0, CHAUD), 430, 245, 1.06, d=0.15, z=1.17)
    t.rayons([(1250, 1340, -800, 0.8), (1450, 1500, -800, 0.6)], 0.26)
    t.poussiere(1876, 140)
    return t


def marin():
    t = Toile()
    t.pose('fond', etal(brut(80), 1.0), -60, -90, 1.43, d=-1.1, z=1.05)
    t.pose('francois', etal(fondu_bas(ouvre(66), 950, 990), 1.0, CHAUD), 360, 215, 1.06, d=0, z=1.15)
    t.rayons([(1300, 1400, -700, 0.7)], 0.2)
    t.poussiere(1884, 130)
    t.pose('pres', etal(ote(ouvre(97), 0, 0, 640, 1008), 0.6, CHAUD), 230, -330, 1.4, d=2.1, z=1.4, flou=7)
    return t


def willeb():
    t = Toile()
    t.pose('fond', etal(brut('96b'), 1.0), -200, -60, 1.5, d=-1.1, z=1.05)
    t.pose('willeb', etal(ouvre(108), 1.0, CHAUD), 250, 265, 1.02, d=0, z=1.16)
    t.rayons([(1250, 1350, -700, 0.7), (1480, 1530, -700, 0.5)], 0.22)
    t.poussiere(1893, 140)
    return t


def vieille():
    t = Toile()
    t.pose('fond', etal(brut(82), 1.02), -120, -60, 1.43, d=-1, z=1.05)
    t.pose('soulange', etal(fondu_bas(ouvre(68), 960, 1000), 1.0, (1.05, 0.97, 0.86)), 250, 290, 0.97, d=0, z=1.15)
    t.rayons([(300, 420, 500, 0.6), (560, 620, 500, 0.5)], 0.24, (255, 220, 140))
    t.poussiere(1903, 160, (255, 224, 150))
    t.fumee('brume', 3, (255, 214, 140), 0.22, 0.5, d=0.9)
    return t


SCENES = [ouv, souffleur, famille, fuite, elise, osone, fayette, soulange, orpheline, juge, marin, willeb, vieille]

if __name__ == '__main__':
    sortie, choix = sys.argv[1], sys.argv[2:]
    for f in SCENES:
        if choix and f.__name__ not in choix:
            continue
        t = f()
        t.vue(f'{D}vue-{f.__name__}.png')
        if sortie != '-':
            print(f"/** @type {{import('./recit-peintures.js').Calque[]}} */\nexport const {f.__name__.upper()} = [")
            print('\n'.join(t.ecrire(sortie, f.__name__)) + '\n];')
