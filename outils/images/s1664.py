# Les scènes du chapitre 1664, montées calque par calque. Même usage que s1848.py :
# SCENE=dossier python3 s1664.py ../../images/1664 [scène…], puis recopier les listes dans js/scenes-1664.js.
#
# Lieux, cases, moulin et habits : lieux.md, « Trois-Rivières et Les Saintes ». Grasse est peinte noire, car la liste
# la compte parmi les esclaves ; les Jousseaume et les Millard sont inscrits comme habitants libres, venus de France.
import sys

import cv2
import numpy as np
from monter import D, MG, MH, Toile, brut, efface, etal, fondu_bas, ouvre

CHAUD = (1.03, 0.98, 0.9)
# Sous les cases, le générateur a peint un vide, comme des pilotis : on remonte la terre jusqu'aux murs.
PIEDS = (
    [(86, 795), (190, 800), (296, 794), (300, 806), (190, 816), (86, 808)],
    [(374, 810), (430, 818), (510, 826), (632, 810), (636, 824), (512, 842), (428, 836), (372, 826)],
    [(734, 802), (868, 810), (955, 796), (958, 808), (868, 824), (734, 816)],
    [(1006, 826), (1180, 838), (1266, 818), (1270, 834), (1180, 860), (1004, 846)],
)


def cases():
    """La rangée de cases (343), posées à même le sol."""
    a = brut(343)
    terre = cv2.resize(a[880:960, 300:900, :3], (1344, 1008), interpolation=cv2.INTER_AREA)
    m = np.zeros(a.shape[:2], np.uint8)
    for p in PIEDS:
        cv2.fillPoly(m, [np.array(p, np.int32)], 255)
    k = cv2.GaussianBlur(m, (0, 0), 2).astype(np.float32)[..., None] / 255
    a[..., :3] = a[..., :3] * (1 - k) + terre * 0.82 * k
    return a


def moulin_debout():
    """Le moulin (345) : le tambour couché, faux pour l'époque, devient trois rouleaux de bois debout."""
    a = brut(345)
    im, avant = a[..., :3], a[..., :3].copy()
    x0, y0 = 280, 500  # coin de la partie retouchée
    fond = avant[y0 + 150 : y0 + 302, x0 + 134 : x0 + 230]
    for x in (236, 332, 428, 500):
        l = min(96, 596 - x)
        im[y0 + 150 : y0 + 302, x0 + x : x0 + x + l] = fond[:, :l] if x in (236, 428) else fond[:, ::-1][:, :l]
    bande = im[y0 + 145 : y0 + 306, x0 + 230 : x0 + 600]
    im[y0 + 145 : y0 + 306, x0 + 230 : x0 + 600] = cv2.GaussianBlur(bande, (0, 0), 1.6) * 0.72
    g = np.random.default_rng(1671)
    # Le long bras que tirent les bêtes, du haut du rouleau central vers la piste
    bras = np.zeros(a.shape[:2], np.uint8)
    cv2.line(bras, (x0 + 410, y0 + 158), (x0 + 40, y0 + 246), 255, 13, cv2.LINE_AA)
    k = cv2.GaussianBlur(bras, (0, 0), 0.8).astype(np.float32)[..., None] / 255
    im[:] = im * (1 - k) + np.array([66, 41, 30]) * k
    # Le socle, puis les trois rouleaux, éclairés à droite par le feu de la sucrerie
    for xa, xb, ya, yb, ton in ((322, 498, 282, 304, 46), (336, 484, 150, 162, 40)):
        im[y0 + ya : y0 + yb, x0 + xa : x0 + xb] = np.array([ton, ton * 0.66, ton * 0.5]) * g.uniform(0.85, 1.1, (yb - ya, 1, 1))
    for x in (338, 388, 438):
        u = np.linspace(-1, 1, 46)
        relief = np.sqrt(np.clip(1 - u**2, 0.05, 1)) * (0.62 + 0.38 * np.clip(u + 0.2, 0, 1))
        veines = cv2.GaussianBlur(g.uniform(0.78, 1.16, (124, 46)).astype(np.float32), (0, 0), sigmaX=1.1, sigmaY=14)
        veines = 1 + (veines - veines.mean()) * 2.4
        c = (relief * veines)[..., None] * np.array([118, 70, 44]) + (np.clip(u - 0.45, 0, 1) ** 1.3)[None, :, None] * np.array([150, 62, 10])
        c[[20, 21, 22, 100, 101, 102]] *= 0.55  # cercles de fer
        im[y0 + 160 : y0 + 284, x0 + x : x0 + x + 46] = c
    zone = im[y0 + 140 : y0 + 310, x0 + 320 : x0 + 500]
    im[y0 + 140 : y0 + 310, x0 + 320 : x0 + 500] = cv2.GaussianBlur(zone, (0, 0), 0.9)
    # Les poteaux de devant repassent par-dessus
    for poly in ([(286, 138), (312, 138), (314, 322), (286, 322)], [(590, 130), (614, 130), (618, 300), (590, 300)]):
        m = np.zeros(a.shape[:2], np.uint8)
        cv2.fillPoly(m, [(np.array(poly) + [x0, y0]).astype(np.int32)], 255)
        k = cv2.GaussianBlur(m, (0, 0), 1).astype(np.float32)[..., None] / 255
        im[:] = im * (1 - k) + avant * k
    a[..., :3] = np.clip(im, 0, 255)
    return a


def allonge(a, bas=320):
    """Prolonge le sol vers le bas, sous le texte."""
    return np.vstack([a, cv2.GaussianBlur(a[-bas:][::-1], (0, 0), 6) * np.concatenate([np.linspace(1, 0.55, bas)[:, None, None].repeat(3, 2), np.ones((bas, 1, 1))], 2)])


def vache():
    """Sans les boucles d'oreilles jaunes d'aujourd'hui."""
    return efface(ouvre(288), (222, 242, 21, 20), (472, 243, 21, 21))


def couple():
    return efface(ouvre(294), (686, 583, 11, 10), (672, 512, 9, 9), (745, 507, 12, 11), (722, 443, 9, 9))


def petite():
    """Grasse, sans l'éclat blanc peint sur sa robe."""
    return efface(ouvre(312), (834, 580, 9, 14))


def ombre(t, *pieds, force=0.6, d=-0.05):
    """Ombre au sol, sous les pieds : (x, y, demi-largeur)."""
    m = np.zeros(t.T, np.float32)
    for x, y, l in pieds:
        cv2.ellipse(m, (int(x) + MG, int(y) + MH), (int(l), int(l * 0.17)), 0, 0, 360, 1, -1)
        cv2.ellipse(m, (int(x - l * 0.9) + MG, int(y + l * 0.05) + MH), (int(l * 1.3), int(l * 0.13)), 0, 0, 360, 0.7, -1)
    t.lueur('ombre', cv2.GaussianBlur(m, (0, 0), 7) * force, (18, 10, 6), d, 1.11)


def ouv():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(327), 1.06), -60, -300, 1.55, d=-1.1, z=1.05)
    # Sur téléphone, on ne voit que le milieu droit de la toile : tout ce qui compte y est
    t.pose('cecile', etal(ouvre(282), 1.0, CHAUD), 465, 325, 0.87, d=0, z=1.14)
    t.pose('grasse', etal(petite(), 1.06, CHAUD), 795, 290, 0.9, d=0, z=1.14)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.24)
    t.poussiere(1664, 150)
    return t


def plume():
    t = Toile()
    t.pose('fond', etal(brut(349), 1.04), -75, -70, 1.42, d=-0.5, z=1.1)
    t.poussiere(4, 90, (255, 214, 150), 0.5)
    return t


def famille():
    t = Toile()
    t.pose('fond', etal(efface(brut(330), (96, 1000, 62, 14)), 1.05), -120, -90, 1.43, d=-1.1, z=1.05)
    t.pose('famille', etal(fondu_bas(ouvre(314), 920, 1004), 1.02, CHAUD), 377, 225, 0.88, d=0, z=1.14)
    t.rayons([(1300, 1400, -700, 0.7), (1480, 1530, -700, 0.5)], 0.22)
    t.poussiere(14, 130)
    return t


def grasse():
    t = Toile(16 / 9)
    t.pose('fond', etal(cases(), 1.0), -60, -400, 1.55, d=-1.1, z=1.05)
    t.pose('grasse', etal(petite(), 1.08, CHAUD), 190, 105, 1.1, d=0, z=1.16)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.24)
    t.poussiere(5, 140)
    return t


def douze():
    t = Toile()
    t.pose('fond', etal(allonge(cases()), 1.0), -300, -520, 1.5, d=-1.1, z=1.05, miroir=True)
    ombre(t, (764, 922, 78), (1136, 920, 78))
    t.pose('enfants', etal(ouvre(317), 1.04, CHAUD), 440, 154, 0.78, d=0, z=1.12)
    t.rayons([(1300, 1400, -700, 0.7)], 0.2)
    t.poussiere(12, 120)
    return t


def terre():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(335), 1.12), -60, -300, 1.55, d=-1.1, z=1.05)
    ombre(t, (1120, 683, 70), force=0.45, d=-0.92)
    t.pose('vache', etal(vache(), 0.9, CHAUD), 890, 440, 0.25, d=-0.9, z=1.06)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.26)
    t.poussiere(400, 160)
    return t


def femme():
    t = Toile()
    t.pose('fond', etal(brut(329), 0.98), -120, -60, 1.43, d=-1.1, z=1.05, flou=1.2, miroir=True)
    t.pose('femme', etal(ouvre(318), 0.86, CHAUD), 625, 230, 0.92, d=-0.6, z=1.09, flou=7)
    t.pose('cecile', etal(ouvre(290), 1.0, CHAUD), 180, 345, 0.94, d=0, z=1.17)
    t.rayons([(1300, 1400, -700, 0.7), (1480, 1530, -700, 0.5)], 0.2)
    t.poussiere(1671, 110)
    return t


def moulin():
    t = Toile(16 / 9)
    t.pose('fond', etal(moulin_debout(), 1.14), -12, -285, 1.48, d=-1.0, z=1.07)
    t.fumee('fumee', 21, (150, 120, 140), 0.3, 0.3, d=0.3)
    t.poussiere(25, 120, (255, 150, 70), 0.6)
    return t


def sans_balisier(n):
    """Ôte les balisiers à fleurs pendantes : ils viennent d'Amérique du Sud, ceux de l'île sont dressés."""
    return efface(brut(n), (458, 358, 30, 48), (425, 388, 20, 14), (458, 290, 20, 30), (551, 568, 27, 56), (1114, 360, 15, 30))


def scieur():
    t = Toile()
    t.pose('fond', etal(sans_balisier(307), 1.02), -120, -90, 1.43, d=-1.1, z=1.05)
    t.pose('jean', etal(ouvre(319), 1.02, CHAUD), 60, 215, 1.06, d=0, z=1.15)
    t.rayons([(1150, 1260, -700, 0.8), (1400, 1460, -700, 0.6)], 0.3)
    t.poussiere(1650, 200, (255, 226, 170), 0.7)
    return t


def saintes():
    t = Toile()
    t.pose('fond', etal(brut(341), 1.0), -120, -90, 1.43, d=-1.1, z=1.05)
    t.pose('couple', etal(fondu_bas(couple(), 930, 1004), 1.0, CHAUD), 380, 205, 1.02, d=0, z=1.14)
    t.rayons([(1300, 1400, -700, 0.7)], 0.16)
    t.poussiere(1684, 110)
    return t


def reste():
    """Le même visage que dans la scène de Grasse, qui s'efface peu à peu dans la brume du soir."""
    a = fondu_bas(etal(petite(), 0.84, (1.0, 0.93, 0.95)), 330, 560)
    x = np.arange(a.shape[1], dtype=np.float32)
    a[..., 3] *= (0.55 + 0.45 * np.clip((850 - x) / 190, 0, 1))[None, :]
    t = Toile(16 / 9)
    t.pose('fond', etal(cases(), 0.5, (0.9, 0.92, 1.2)), -60, -400, 1.55, d=-1.1, z=1.05, flou=5)
    t.fumee('brume', 9, (120, 118, 140), 0.5, 0.15, d=-0.4, z=1.1)
    t.pose('grasse', a, -440, 40, 1.98, d=0, z=1.12)
    t.fumee('fumee', 5, (110, 108, 132), 0.45, 0.35, d=0.6)
    t.poussiere(1, 90, (230, 220, 240), 0.35)
    return t


SCENES = [ouv, plume, famille, grasse, douze, terre, femme, moulin, scieur, saintes, reste]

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
