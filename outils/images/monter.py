# Monte une scène en profondeur : des calques découpés, placés sur une toile plus large que la case.
# Ce qui dépasse de la toile est gardé (marges), pour que rien ne manque quand les calques glissent.
import json, os, sys
import cv2
import numpy as np
from PIL import Image

D = os.environ.get('SCENE', '.') + '/'  # dossier des images sorties de Comfy et des images détourées
MG, MD, MH, MB = 260, 260, 160, 460  # marges autour de la toile


def brut(n):
    """Un décor entier, en RGBA."""
    a = np.asarray(Image.open(f'{D}{n}.png').convert('RGB')).astype(np.float32)
    return np.dstack([a, np.full(a.shape[:2], 255, np.float32)])


def ouvre(n, rogne=2):
    """Un personnage détouré (d<n>.png), bord rogné pour ôter le liseré gris."""
    a = np.asarray(Image.open(f'{D}d{n}.png')).astype(np.float32)
    al = cv2.erode(a[..., 3] / 255, np.ones((3, 3)), iterations=rogne)
    return np.dstack([a[..., :3], cv2.GaussianBlur(al, (0, 0), 0.8) * 255])


def etal(a, expo=1.0, teinte=(1, 1, 1), brume=0.0, cb=(150, 112, 72)):
    c = a[..., :3] * expo * np.array(teinte)
    return np.dstack([np.clip(c * (1 - brume) + np.array(cb) * brume, 0, 255), a[..., 3]])


def efface(a, *ellipses):
    """Ôte un détail que rien ne prouve : boucles d'oreilles, objet moderne. Ellipses (x, y, rx, ry)."""
    im, m = a[..., :3].astype(np.uint8), np.zeros(a.shape[:2], np.uint8)
    for x, y, rx, ry in ellipses:
        cv2.ellipse(m, (x, y), (rx, ry), 0, 0, 360, 255, -1)
    return np.dstack([cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA).astype(np.float32), a[..., 3]])


def bouche(a, *polygones):
    """Rend opaque un tissu blanc que le détourage a pris pour le fond gris. Le tracé reste juste dans le contour."""
    a, m = a.copy(), np.zeros(a.shape[:2], np.uint8)
    for p in polygones:
        cv2.fillPoly(m, [np.array(p, np.int32)], 255)
    a[..., 3] = np.maximum(a[..., 3], cv2.GaussianBlur(m, (0, 0), 1.5))
    return a


def ote(a, x0, y0, x1, y1):
    """Retire un rectangle du calque."""
    a = a.copy()
    a[y0:y1, x0:x1, 3] = 0
    return a


def referme(a, x0, y0, x1, y1, taille=41):
    """Bouche les trous d'un tissu blanc ou du coton dans ce rectangle, sans déborder du contour."""
    a = a.copy()
    forme = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (taille, taille))
    zone = a[y0:y1, x0:x1, 3]
    a[y0:y1, x0:x1, 3] = np.maximum(zone, cv2.morphologyEx(zone, cv2.MORPH_CLOSE, forme))
    return a


def coupe(a, *polygones):
    """Retire une ombre ou une tache peinte à côté du sujet."""
    a, m = a.copy(), np.zeros(a.shape[:2], np.uint8)
    for p in polygones:
        cv2.fillPoly(m, [np.array(p, np.int32)], 255)
    reste = 255 - cv2.GaussianBlur(m, (0, 0), 1)
    a[..., 3] = np.minimum(a[..., 3], reste)
    return a


def fondu_bas(a, y0, y1):
    """Le bas du calque s'efface, pour un sol peint sous les pieds."""
    a = a.copy()
    a[..., 3] *= np.clip((y1 - np.arange(a.shape[0])) / (y1 - y0), 0, 1)[:, None]
    return a


class Toile:
    def __init__(self, format=4 / 3):
        self.W, self.H = (1680, 1260) if format < 1.5 else (1960, 1103)
        self.T = (self.H + MH + MB, self.W + MG + MD)
        self.calques = []

    def pose(self, nom, a, x, y, ech, d=0, z=1.14, flou=0, miroir=False):
        """x, y : coin haut gauche sur la toile ; d : distance à la personne regardée ; z : grossissement."""
        if miroir:
            a = a[:, ::-1]
        im = Image.fromarray(a.astype(np.uint8), 'RGBA')
        im = im.resize((round(im.width * ech), round(im.height * ech)), Image.LANCZOS)
        t = Image.new('RGBA', self.T[::-1])
        t.paste(im, (round(x) + MG, round(y) + MH))
        if flou:
            p = np.asarray(t).astype(np.float32)
            p[..., :3] *= p[..., 3:] / 255
            p = cv2.GaussianBlur(p, (0, 0), flou)
            p[..., :3] /= np.maximum(p[..., 3:] / 255, 1e-3)
            t = Image.fromarray(np.clip(p, 0, 255).astype(np.uint8), 'RGBA')
        self.calques.append((nom, t, d, z))

    def lueur(self, nom, alpha, couleur, d, z):
        im = np.dstack([np.full(self.T, v, np.float32) for v in couleur] + [np.clip(alpha, 0, 1) * 255])
        self.calques.append((nom, Image.fromarray(im.astype(np.uint8), 'RGBA'), d, z))

    def rayons(self, faisceaux, force=0.35, couleur=(255, 222, 160), d=0.1, z=1.15, haut=-100):
        """Faisceaux de lumière : (x0, x1 en haut, décalage en bas, force). `haut` : d'où part la lumière."""
        r = np.zeros(self.T, np.float32)
        for x0, x1, dx, f in faisceaux:
            m = np.zeros(self.T, np.float32)
            p = np.array([[x0, haut], [x1, haut], [x1 + dx * 1.15, self.H + 100], [x0 + dx, self.H + 100]])
            cv2.fillPoly(m, [(p + [MG, MH]).astype(np.int32)], float(f))
            r = np.maximum(r, m)
        y = (np.mgrid[0 : self.T[0], 0 : self.T[1]][0] - MH) / self.H
        self.lueur('rayons', cv2.GaussianBlur(r, (0, 0), 20) * np.clip(1.15 - y, 0, 1) * force, couleur, d, z)

    def poussiere(self, graine, n=200, couleur=(255, 226, 170), force=0.6, d=1.4, z=1.34):
        g, p = np.random.default_rng(graine), np.zeros(self.T, np.float32)
        for _ in range(n):
            c = (int(g.integers(120, self.W - 120)) + MG, int(g.integers(self.H * 0.15, self.H * 0.95)) + MH)
            cv2.circle(p, c, int(g.choice([1, 1, 2, 3])), float(g.uniform(0.25, 1)), -1)
        self.lueur('poussiere', cv2.GaussianBlur(p, (0, 0), 1.1) * force, couleur, d, z)

    def fumee(self, nom, graine, couleur, force=0.5, bas=0.35, d=0.5, z=1.2):
        """Nappe de fumée ou de brume, plus dense vers le bas à partir de `bas`."""
        g, t = np.random.default_rng(graine), np.zeros(self.T, np.float32)
        for k, w in ((5, 0.5), (10, 0.3), (22, 0.2)):
            t += w * cv2.resize(g.random((k, int(k * 1.6))).astype(np.float32), self.T[::-1], interpolation=cv2.INTER_CUBIC)
        y = (np.mgrid[0 : self.T[0], 0 : self.T[1]][0] - MH) / self.H
        self.lueur(nom, np.clip((t - 0.38) * 2.2, 0, 1) * np.clip((y - bas) * 2, 0, 1) * force, couleur, d, z)

    def montant(self, nom, x0, x1, couleur=(18, 11, 7), flou=16, d=2.2, z=1.4):
        """Montant de porte ou mur très proche, flou, pour regarder depuis un abri."""
        m = np.zeros(self.T, np.float32)
        m[:, max(0, x0 + MG) : x1 + MG] = 1
        self.lueur(nom, cv2.GaussianBlur(m, (0, 0), flou), couleur, d, z)

    def vue(self, fichier):
        f = Image.new('RGBA', self.T[::-1])
        for _, t, *_ in self.calques:
            f.alpha_composite(t)
        f.crop((MG, MH, MG + self.W, MH + self.H)).convert('RGB').save(fichier)

    def ecrire(self, dossier, scene):
        """Écrit les .webp et rend les lignes à coller dans le chapitre."""
        lignes, poids = [], 0
        for nom, t, d, z in self.calques:
            b = t.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox()
            flou = nom in ('rayons', 'fumee', 'brume', 'officier') or nom.startswith('pres')
            ech = (0.34 if flou else 0.72) * 1680 / self.W
            c = t.crop(b)
            c = c.resize((max(1, round(c.width * ech)), max(1, round(c.height * ech))), Image.LANCZOS)
            f = f'{dossier}/{scene}-{nom}.webp'
            if c.getchannel('A').getextrema()[0] == 255:
                c = c.convert('RGB')
            c.save(f, quality=70 if flou else 76, method=6, alpha_quality=80)
            poids += os.path.getsize(f)
            w, h = self.W / 100, self.H / 100
            boite = [(b[0] - MG) / w, (b[1] - MH) / h, (b[2] - b[0]) / w, (b[3] - b[1]) / h]
            boite = ', '.join(f'{round(v, 2):g}' for v in boite)
            lignes.append(f"  {{ img: '{scene}-{nom}', boite: [{boite}], d: {d:g}, z: {z:g} }},")
        print(f'// {scene} : {poids // 1024} Ko', file=sys.stderr)
        return lignes
