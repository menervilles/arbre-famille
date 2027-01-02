# Les treize scènes du chapitre 1848, montées calque par calque.
# SCENE=dossier python3 s1848.py ../../images/1848 [scène…] : écrit les .webp et affiche les listes à mettre dans
# js/scenes-1848.js. Avec « - » à la place du dossier de sortie : seulement les vues d'ensemble, dans SCENE.
#
# Les numéros sont ceux des images sorties de Comfy (modèle Z-Image Turbo), détourées par detourer.py (d<n>.png).
# Chaque groupe est peint seul sur un fond gris uni, lumière de droite, avec la même phrase de style :
# « Painterly digital concept art illustration … visible confident brushstrokes, chiaroscuro, warm ochre, umber and
# muted blue palette … isolated on a completely plain flat light grey background, no floor, no furniture, no shadow. »
# Ce qui vient des documents et ce qui est imaginé est écrit dans le chapitre (`vrai`).
import sys

from monter import D, Toile, bouche, brut, etal, fondu_bas, ote, ouvre

CHAUD = (1.03, 0.98, 0.9)


def ouv():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(38), 1.0), -130, -90, 1.45, d=-1.1, z=1.05)
    t.pose('famille', etal(fondu_bas(ouvre(37), 860, 930), 0.9, CHAUD, 0.16, (226, 168, 120)), 250, 400, 0.72, d=-0.4, z=1.1)
    t.pose('pamphile', etal(fondu_bas(ouvre(51), 940, 990), 0.94, CHAUD, 0.1, (226, 168, 120)), 150, 500, 0.54, d=-0.25, z=1.11)
    t.pose('duo', etal(ouvre(36), 1.0, CHAUD), 800, 320, 1.0, d=0, z=1.13)
    t.rayons([(1500, 1600, -900, 0.8), (1680, 1740, -900, 0.6)], 0.28, (255, 214, 150))
    t.poussiere(1848, 160, d=1.3)
    t.pose('pres', etal(ouvre(35), 0.5, (1, 0.92, 0.8)), -260, -140, 1.85, d=2.2, z=1.4, flou=9)
    return t


def nouvelle():
    foulard = [(520, 405), (530, 372), (550, 346), (585, 330), (640, 324), (672, 338), (684, 372), (686, 392), (650, 384), (612, 388), (585, 410)]
    robe = [(700, 560), (780, 548), (828, 544), (848, 575), (842, 625), (830, 645), (750, 645), (715, 630)]
    visages = bouche(ouvre(30), foulard, robe)
    # La même foule sert deux fois : à droite, sans l'enfant sur les épaules, pour qu'il ne se voie pas en double
    droite = ote(ote(ote(ouvre(31), 870, 60, 1045, 222), 870, 222, 928, 322), 996, 222, 1042, 300)
    t = Toile(16 / 9)
    t.pose('fond', etal(brut('39b'), 1.02), -130, -60, 1.45, d=-1.1, z=1.05)
    t.pose('foule', etal(ouvre(31), 0.93, CHAUD, 0.06, (230, 200, 160)), 130, 250, 0.92, d=-0.5, z=1.1, flou=0.6)
    t.pose('foule-droite', etal(droite, 0.9, CHAUD, 0.09, (230, 200, 160)), 1030, 265, 0.86, d=-0.45, z=1.1, flou=0.8, miroir=True)
    t.pose('visages', etal(visages, 1.0, (1.02, 0.98, 0.92)), 560, 190, 1.02, d=0, z=1.14)
    t.rayons([(1500, 1620, -700, 0.8), (1750, 1800, -700, 0.6)], 0.25)
    t.poussiere(27, 200)
    return t


def huit():
    t = Toile()
    t.pose('fond', etal(brut(14), 1.05), -120, -90, 1.43, d=-1.1, z=1.05)
    t.fumee('brume', 2, (196, 140, 120), 0.35, 0.4, d=-0.5, z=1.1)
    t.pose('reine', etal(ouvre(48), 0.95, (1.02, 0.94, 0.9), 0.03, (120, 70, 90)), 330, 290, 1.06, d=0, z=1.16)
    t.poussiere(8, 90, (255, 190, 140), 0.45)
    t.pose('pres', etal(ouvre(35), 0.36, (1, 0.8, 0.85)), -330, -120, 1.75, d=2.1, z=1.4, flou=8)
    return t


def mairie():
    """Reine et sa famille devant l'officier. Jean Baptiste Zénon a signé, mais rien ne dit à quoi il ressemblait :
    on regarde depuis sa place, et il reste flou, de dos."""
    t = Toile()
    t.pose('fond', etal(brut(2), 1.12), -95, -71, 1.392, d=-1, z=1.06, flou=1.5)
    t.pose('freres', etal(ouvre('11b'), 0.84, (1.04, 0.97, 0.87), 0.07), 185, 318, 0.7, d=-0.45, z=1.1)
    t.pose('ambroise', etal(ouvre(9), 0.97, CHAUD, 0.02), 668, 262, 0.8, d=-0.14, z=1.13)
    t.pose('reine', etal(ouvre('8b'), 1.0, CHAUD), 512, 330, 0.86, d=0, z=1.14)
    t.rayons([(1290, 1345, -900, 0.9), (1365, 1400, -900, 0.7), (1420, 1500, -900, 1)], 0.4, haut=310)
    t.pose('garcons', etal(ouvre(10), 1.0, CHAUD), 222, 585, 0.55, d=0.28, z=1.17)
    t.pose('bureau', etal(ouvre(12, 3), 0.93, CHAUD), -140, 320, 1.34, d=0.9, z=1.24)
    t.poussiere(1848, 210, (255, 222, 160))
    officier = ouvre(13)
    officier[:165, ..., 3] = 0
    t.pose('officier', etal(officier, 0.6), 1130, 690, 0.98, d=2.4, z=1.45, flou=10)
    return t


def doyon():
    t = Toile()
    t.pose('fond', etal(brut(15), 0.98), -120, -80, 1.43, d=-1, z=1.05)
    t.pose('reine', etal(fondu_bas(ouvre(22), 930, 1000), 1.0, CHAUD), 250, 330, 0.86, d=0, z=1.14)
    t.rayons([(1250, 1340, -700, 0.8), (1450, 1490, -700, 0.6)], 0.26)
    t.poussiere(41, 150)
    t.pose('pres', etal(ouvre(35), 0.42, (1, 0.95, 0.8)), -420, -60, 1.9, d=2.1, z=1.4, flou=9)
    return t


def mai():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut('40b'), 1.05), -130, -90, 1.45, d=-1, z=1.06)
    t.pose('heloise', etal(ouvre(49), 0.97, (1.06, 0.94, 0.78)), 320, 215, 1.0, d=0, z=1.16)
    t.fumee('fumee', 47, (255, 176, 90), 0.16, 0.2, d=0.6)
    t.poussiere(5, 70, (255, 190, 110), 0.5)
    t.montant('pres', -260, 90)
    return t


def natendal():
    t = Toile()
    t.pose('fond', etal(brut(43), 1.0), -330, -60, 1.56, d=-1.1, z=1.05)
    t.fumee('brume', 7, (240, 214, 170), 0.3, 0.35, d=-0.5, z=1.08)
    t.pose('famille', etal(ouvre(53), 1.0, (1.02, 0.98, 0.92)), 250, 250, 1.06, d=0, z=1.14)
    t.rayons([(1180, 1290, -800, 0.8), (1430, 1490, -800, 0.6)], 0.24)
    t.poussiere(5754, 150)
    t.montant('pres', 1610, 1940, (30, 20, 14))
    return t


def fenetre():
    t = Toile()
    t.pose('fond', etal(brut(17), 1.0), -120, -70, 1.43, d=-0.9, z=1.06)
    t.pose('melanie', etal(ouvre(55), 1.0, (1.0, 0.99, 0.97)), 130, 290, 1.02, d=0, z=1.15)
    t.rayons([(1180, 1330, -700, 0.9), (1420, 1480, -700, 0.6)], 0.34, (255, 246, 222))
    t.poussiere(12, 130, (255, 250, 235), 0.55)
    t.montant('pres', -260, 70, (60, 50, 44))
    return t


def ruines():
    t = Toile()
    t.pose('fond', etal(brut(45), 1.0), -420, -50, 1.57, d=-1.1, z=1.05)
    t.fumee('fumee', 1843, (176, 164, 150), 0.75, 0.25, d=-0.4, z=1.12)
    t.pose('rescapes', etal(ouvre(26), 0.97, (1, 0.96, 0.9), 0.1, (160, 146, 128)), 420, 400, 0.96, d=0, z=1.14)
    t.fumee('brume', 210, (200, 180, 158), 0.5, 0.5, d=0.9, z=1.25)
    t.poussiere(1035, 260, (235, 222, 204), 0.7)
    return t


def habitation():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(46), 1.02), -130, -130, 1.45, d=-1.1, z=1.05)
    t.pose('femmes', etal(ouvre(33), 0.98, (1.01, 0.98, 0.94)), 560, 190, 0.98, d=0, z=1.14)
    t.poussiere(1835, 110, (255, 250, 235), 0.4)
    t.pose('cotonniers', etal(fondu_bas(ouvre(34), 860, 880), 0.92, (1.02, 0.98, 0.9)), -160, 700, 0.95, d=0.9, z=1.24, flou=1.5)
    t.pose('cotonniers-droite', etal(fondu_bas(ouvre(34), 860, 880), 0.88, (1.02, 0.98, 0.9)), 1120, 640, 1.05, d=1.1, z=1.26, flou=2.5, miroir=True)
    t.pose('pres', etal(fondu_bas(ouvre(34), 860, 880), 0.55), -1130, 430, 1.7, d=2.2, z=1.4, flou=10)
    return t


def mornette():
    t = Toile()
    t.pose('fond', etal(brut(44), 1.03), -330, -60, 1.56, d=-1.1, z=1.05)
    t.pose('jeanne', etal(ouvre(27), 1.0, (1.01, 0.98, 0.94)), 30, 260, 1.12, d=0, z=1.15)
    t.fumee('brume', 51, (226, 232, 232), 0.28, 0.45, d=0.8)
    t.poussiere(51, 130, (255, 252, 240), 0.45)
    return t


def monrepos():
    t = Toile()
    t.pose('fond', etal(brut(47), 1.03), -380, -50, 1.57, d=-1, z=1.05)
    t.pose('reine', etal(fondu_bas(ouvre(28), 950, 1000), 1.0, CHAUD), 190, 340, 0.84, d=0, z=1.14)
    t.rayons([(900, 1010, -500, 0.8), (1180, 1250, -500, 0.7), (1420, 1470, -500, 0.5)], 0.34, (255, 214, 130))
    t.poussiere(1853, 170, (255, 220, 140))
    t.fumee('brume', 59, (255, 214, 140), 0.22, 0.45, d=0.9)
    return t


def naissance():
    t = Toile(16 / 9)
    t.pose('fond', etal(brut(52), 1.03), -60, -170, 1.55, d=-1.1, z=1.05)
    t.pose('ambroise', etal(ouvre(29), 1.0, CHAUD), 640, 190, 1.02, d=0, z=1.16)
    t.rayons([(1500, 1620, -800, 0.8), (1750, 1810, -800, 0.6)], 0.3)
    t.poussiere(1858, 190)
    t.fumee('brume', 58, (255, 226, 176), 0.3, 0.5, d=0.9)
    return t


SCENES = [ouv, nouvelle, huit, mairie, doyon, mai, natendal, fenetre, ruines, habitation, mornette, monrepos, naissance]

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
