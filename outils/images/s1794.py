# Les scènes du chapitre 1794, montées calque par calque. Même usage que s1848.py :
# SCENE=dossier python3 s1794.py ../../images/1794 [scène…], puis recopier les listes dans js/scenes-1794.js.
#
# Couleur de peau : le recensement de La Désirade de 1796 a des colonnes « blancs », « rouges » et « noirs »
# (recherches/desirade.md). Luce, Marianne et Victoire sont noires ; les Robin, Favreau et Saint-Auret sont blancs.
# Lieux, plantes et cases : lieux.md.
import sys

from monter import D, Toile, brut, coupe, etal, fondu_bas, ote, ouvre, referme

CHAUD = (1.03, 0.98, 0.9)


def ouv():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(191), 1.02), -60, -300, 1.55, d=-1.1, z=1.05)
    t.pose('luce', etal(referme(ouvre(112), 480, 560, 900, 960), 1.0, CHAUD), 720, 190, 1.02, d=0, z=1.15)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.25)
    t.poussiere(1802, 150)
    t.pose('pres', etal(ote(ouvre(97), 0, 0, 640, 1008), 0.5, CHAUD), 560, -300, 1.4, d=2.2, z=1.4, flou=8)
    return t


def flotte():
    t = Toile()
    t.pose('fond', etal(brut(133), 1.05), -60, -60, 1.43, d=-1.1, z=1.05)
    t.fumee('brume', 94, (120, 130, 140), 0.35, 0.5, d=-0.5, z=1.1)
    t.pose('habitants', etal(ouvre(126), 0.92, (0.97, 0.98, 1.02)), 250, 335, 0.95, d=0, z=1.15)
    t.poussiere(1794, 110, (220, 226, 230), 0.35)
    return t


def joie():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(198), 1.03), -60, -230, 1.55, d=-1.1, z=1.05)
    t.pose('foule', etal(ouvre(195), 1.0, CHAUD), 290, 90, 1.08, d=0, z=1.14)
    t.rayons([(1450, 1560, -800, 0.8), (1700, 1760, -800, 0.6)], 0.26)
    t.poussiere(607, 190, (255, 228, 180), 0.6)
    return t


def garde():
    t = Toile()
    t.pose('fond', etal(brut(142), 1.0), -60, -40, 1.48, d=-1.1, z=1.05)
    t.pose('gardes', etal(ouvre(148), 1.0, (1.01, 0.98, 0.95)), 150, 300, 1.03, d=0, z=1.16)
    t.rayons([(1300, 1400, -700, 0.7)], 0.2)
    t.poussiere(1796, 120)
    return t


def filles():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(145), 1.0), -60, -330, 1.55, d=-1.1, z=1.05)
    trois = referme(referme(ouvre(156), 190, 360, 410, 470), 620, 590, 770, 700)
    t.pose('filles', etal(trois, 1.0, CHAUD), 240, 110, 1.08, d=0, z=1.14)
    t.rayons([(1550, 1680, -800, 0.8), (1800, 1850, -800, 0.6)], 0.24)
    t.poussiere(15, 150, (255, 244, 220), 0.5)
    t.pose('pres', etal(fondu_bas(ouvre(34), 860, 880), 0.7), -780, 600, 1.15, d=2.0, z=1.4, flou=6)
    return t


def registre():
    t = Toile()
    t.pose('fond', etal(brut('79b'), 0.3, (1.05, 0.9, 0.78)), -200, -90, 1.48, d=-0.9, z=1.06, flou=3)
    taches = [(215, 690), (345, 690), (330, 738), (215, 738)], [(1140, 730), (1290, 730), (1290, 930), (1268, 908)]
    t.pose('plume', etal(coupe(ouvre(128), *taches), 1.0, (1.05, 0.97, 0.88)), 130, 285, 1.02, d=0, z=1.15)
    t.fumee('brume', 9, (120, 84, 52), 0.3, 0.3, d=-0.4, z=1.1)
    t.poussiere(90, 120, (255, 200, 130), 0.55)
    return t


def soldats():
    t = Toile()
    t.pose('fond', etal(brut(181), 1.05), -270, -90, 1.5, d=-1.1, z=1.05)
    t.pose('soldats', etal(coupe(ouvre(119), [(1110, 262), (1245, 262), (1245, 350), (1195, 350), (1160, 338), (1118, 320)]), 0.95, (1.08, 0.95, 0.9)), 180, 300, 1.02, d=0, z=1.16)
    t.fumee('brume', 2, (150, 84, 80), 0.3, 0.55, d=0.9)
    t.poussiere(1803, 110, (255, 180, 140), 0.4)
    return t


def bapteme():
    t = Toile()
    t.pose('fond', etal(brut(174), 1.02), -60, -60, 1.45, d=-1.1, z=1.05)
    t.pose('bapteme', etal(referme(ouvre(159), 440, 290, 940, 800), 1.0, CHAUD), 150, 405, 0.87, d=0, z=1.15)
    t.rayons([(1250, 1350, -700, 0.7), (1480, 1530, -700, 0.5)], 0.22)
    t.poussiere(902, 140)
    return t


def enfants():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(183), 1.25), -60, -260, 1.55, d=-1.1, z=1.05)
    t.fumee('brume', 46, (70, 84, 130), 0.4, 0.4, d=-0.5, z=1.1)
    nuit = (0.9, 0.95, 1.04)
    ombre_r = [(770, 820), (1344, 780), (1344, 1008), (812, 1008), (812, 968), (775, 905)]
    ombre_f = [(765, 840), (1344, 800), (1344, 1008), (822, 1008), (820, 965), (770, 918)]
    reine = coupe(ouvre(122), ombre_r, [(658, 930), (722, 912), (728, 945), (668, 962)])
    fanchon = coupe(ouvre(124), ombre_f, [(650, 940), (708, 922), (712, 950), (656, 985)])
    t.pose('reine', etal(reine, 0.88, nuit), 190, 120, 1.05, d=0, z=1.15)
    t.pose('fanchon', etal(fanchon, 0.88, nuit), 650, 240, 0.93, d=-0.15, z=1.12)
    t.poussiere(46, 90, (190, 205, 255), 0.35)
    return t


SCENES = [ouv, flotte, joie, garde, filles, registre, soldats, bapteme, enfants]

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
