# Les scènes du chapitre 1754, montées calque par calque. Même usage que s1848.py :
# SCENE=dossier python3 s1754.py ../../images/1754 [scène…], puis recopier les listes dans js/scenes-1754.js.
#
# Couleur de peau : le recensement de 1796 inscrit Robin, Devarieux, Poullin et Saint-Auret parmi les « blancs » ;
# les mères de 1802 sont dites « négresses » dans les actes. Lieux, plantes, cases et habits : lieux.md.
import sys

import cv2
import numpy as np
from monter import D, Toile, brut, efface, etal, fondu_bas, ouvre

CHAUD = (1.03, 0.98, 0.9)
PIEDS = (
    [(861, 719), (871, 707), (878, 713), (906, 706), (913, 722), (895, 736), (862, 754)],
    [(985, 735), (1012, 724), (1025, 740), (1024, 750), (1005, 764), (980, 781), (967, 779), (967, 772), (980, 752), (978, 737)],
)
# Une maison au toit bleu, des chaises et une petite croix de trop, peintes par le générateur sur la plage.
TROP = (1002, 398, 34, 16), (936, 411, 14, 9), (1142, 398, 15, 7), (1200, 405, 24, 9), (1105, 414, 12, 8), (1145, 426, 10, 9), (1282, 445, 18, 14), (1080, 513, 10, 12), (733, 30, 75, 55)


def chaussons(a, *polygones):
    """Le générateur chausse le petit enfant de souliers d'aujourd'hui : on en fait des chaussons de toile écrue."""
    a, m = a.copy(), np.zeros(a.shape[:2], np.uint8)
    for p in polygones:
        cv2.fillPoly(m, [np.array(p, np.int32)], 255)
    c = a[..., :3]
    clair = cv2.bilateralFilter(c.mean(axis=2).astype(np.float32), 7, 18, 5)
    toile = np.array([206, 190, 160]) * np.clip(0.5 + clair / 110, 0, 1.08)[..., None]
    k = cv2.GaussianBlur(m, (0, 0), 0.9).astype(np.float32)[..., None] / 255
    a[..., :3] = c * (1 - k) + toile * k
    return a


def ouv():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(143), 1.02), -60, -260, 1.55, d=-1.1, z=1.05)
    t.pose('gens', etal(chaussons(ouvre(254), *PIEDS), 1.0, CHAUD), 640, 250, 0.98, d=0, z=1.15)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.25)
    t.poussiere(1754, 150)
    t.pose('pres', etal(ouvre(97), 0.5, CHAUD), -760, -420, 1.3, d=2.2, z=1.4, flou=8)
    return t


def chef():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(225), 1.02), -60, -260, 1.55, d=-1.1, z=1.05)
    t.pose('robin', etal(ouvre(263), 1.0, CHAUD), 500, 190, 1.02, d=0, z=1.15)
    t.rayons([(1250, 1350, -700, 0.7), (1480, 1530, -700, 0.5)], 0.22)
    t.poussiere(1738, 130)
    return t


def croix():
    t = Toile()
    t.pose('fond', etal(efface(brut(232), *TROP), 1.0), -60, -60, 1.4, d=-0.8, z=1.06)
    t.fumee('brume', 56, (190, 110, 90), 0.28, 0.45, d=0.4)
    t.poussiere(1756, 110, (255, 190, 140), 0.45)
    return t


def commandant():
    t = Toile()
    t.pose('fond', etal(brut(271), 1.02), -60, -60, 1.45, d=-1.1, z=1.05)
    t.pose('robin', etal(ouvre(238), 1.0, CHAUD), 210, 260, 1.05, d=0, z=1.16)
    t.rayons([(1300, 1400, -700, 0.7)], 0.2)
    t.poussiere(1769, 120)
    return t


def exile():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(228), 1.06), -60, -150, 1.55, d=-1.1, z=1.05)
    t.fumee('brume', 64, (150, 158, 164), 0.35, 0.4, d=-0.5, z=1.1)
    t.pose('exiles', etal(ouvre(243, 4), 1.02, (0.98, 1.0, 1.02)), 420, 210, 1.06, d=0, z=1.15)
    t.poussiere(1766, 90, (222, 228, 232), 0.3)
    return t


def chapelle():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(258), 1.02), -265, -430, 1.7, d=-1.1, z=1.05)
    t.pose('cure', etal(ouvre(259), 1.0, CHAUD), 590, 130, 1.05, d=0, z=1.15)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.24)
    t.poussiere(13, 150)
    return t


def soeurs():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(261), 1.0), -60, -330, 1.55, d=-1.1, z=1.05)
    t.pose('noces1834', etal(ouvre(275), 0.97, CHAUD), 0, 330, 0.85, d=-0.25, z=1.12)
    t.pose('noces1837', etal(ouvre(278), 0.97, CHAUD), 1055, 330, 0.85, d=-0.25, z=1.12)
    t.pose('noces1836', etal(ouvre(276), 1.0, CHAUD), 500, 300, 0.92, d=0.1, z=1.16)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.24)
    t.poussiere(1836, 150)
    return t


def coton():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(191), 1.0), -60, -300, 1.55, d=-1.1, z=1.05)
    t.pose('meres', etal(ouvre(221), 1.0, CHAUD), 440, 110, 1.08, d=0, z=1.14)
    t.rayons([(1550, 1680, -800, 0.8), (1800, 1850, -800, 0.6)], 0.24)
    t.poussiere(1802, 150, (255, 244, 220), 0.5)
    t.pose('pres', etal(fondu_bas(ouvre(34), 860, 880), 0.7), -780, 600, 1.15, d=2.0, z=1.4, flou=6)
    return t


SCENES = [ouv, chef, croix, commandant, exile, chapelle, soeurs, coton]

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
