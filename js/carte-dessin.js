// Dessin de la carte : contours, trajets, points et noms, selon le cadre et l'époque.
// Une seule carte, du monde à la commune. Tout est dessiné à taille constante à l'écran.
import { estLieuChoisi, fonds, projeter, trajetsChoisis } from './carte-donnees.js';
import { NOMS_REGIONS } from './carte-liste.js';
import { forme } from './composants.js';
import { $, esc, pluriel } from './dom.js';
import { de } from './personnes.js';

/** @typedef {import('./carte-donnees.js').DonneesCarte} DonneesCarte */
/** @typedef {import('./carte-donnees.js').Lieu} Lieu */
/** @typedef {import('./carte-donnees.js').Point} Point */
/** @typedef {import('./carte-donnees.js').Trajet} Trajet */
/** @typedef {[x: number, y: number, largeur: number, hauteur: number]} Cadre partie de la carte affichée (viewBox) */
/** @typedef {[gauche: number, haut: number, droite: number, bas: number]} Boite */
/** @typedef {{ x: number, y: number, lieux: Point[], nombre: number, rayon: number }} Groupe lieux trop proches pour être séparés */
/** @typedef {{ x: number, y: number, cle: string, nom: string, isole: boolean }} Bout un bout de trait */
/** @typedef {{ depart: Bout, arrivee: Bout, trajets: Trajet[], titre: string }} Trait trajets qui relient les deux mêmes points */

// Largeurs de carte où le niveau de détail change
const SANS_DETAIL_FRANCE = 3800;
const SANS_DETAIL_ANTILLES = 1200;
const AVEC_COMMUNES = 700;
const AVEC_ROUTES = 260;

/** Contours, qui ne changent pas quand on zoome. @param {Point[]} points */
export function dessinerFond(points) {
  const { contours } = fonds;
  const communes = points
    .filter(({ commune }) => contours.communes[commune])
    .map(
      (point) =>
        `<path class="z${estLieuChoisi(point) ? ' s' : ''}" d="${contours.communes[point.commune]}"/>`,
    );
  $('map').innerHTML =
    `<path class="t mo" d="${contours.monde}"/><path class="t f0" d="${contours.fr0}"/><path class="t a0" d="${contours.an0}"/><path class="t f1" d="${contours.france}"/><path class="t a1" d="${contours.antilles}"/><path class="d" d="${contours.detail}"/><g id="zc">${communes.join('')}</g><g id="mk"></g>`;
}

/**
 * Dessine tout ce qui dépend du cadre et de l'époque.
 * @param {DonneesCarte} donnees
 * @param {Cadre} cadre
 * @param {number} largeurEcran
 * @param {number} epoque dernière année montrée
 * @param {string} titreOuvert trajet détaillé dans l'encart
 */
export function dessinerCarte(donnees, cadre, largeurEcran, epoque, titreOuvert) {
  const pixel = cadre[2] / largeurEcran;
  reglerFond(cadre, pixel);
  const groupes = grouper(donnees, pixel, epoque);
  const poser = placeurDeNoms(groupes, cadre, pixel);
  const traits = tracer(donnees, groupes, cadre[2], pixel, epoque);

  const estChoisi = trajetsChoisis(donnees.naissances);
  const dessinTraits = traits.map((trait, i) => {
    const classes = `a${trait.trajets.some(estChoisi) ? ' s' : ''}${titreOuvert === trait.titre ? ' o' : ''}`;
    return dessinerTrait(trait, i, classes, pixel);
  });
  // L'ordre compte : les noms des groupes se placent avant ceux des grandes villes
  const dessinGroupes = groupes.map((groupe, i) =>
    dessinerGroupe(groupe, i, nommerGroupe(groupe.lieux, cadre[2], donnees.points), poser, pixel),
  );
  const reperes = dessinerReperes(cadre[2], poser, pixel);
  $('mk').innerHTML =
    `<g class="r">${reperes}</g>${dessinTraits.join('')}${dessinGroupes.join('')}`;
  return { groupes, traits };
}

/** Choisit les contours à montrer, et l'épaisseur de leurs traits. @param {Cadre} cadre @param {number} pixel */
function reglerFond(cadre, pixel) {
  const carte = $('map');
  const largeur = cadre[2];
  const trouver = (/** @type {string} */ selecteur) => carte.querySelector(selecteur);
  const montrer = (/** @type {string} */ selecteur, /** @type {boolean} */ visible) => {
    trouver(selecteur).style.display = visible ? '' : 'none';
  };
  carte.setAttribute('viewBox', cadre.join(' '));
  const franceDetaillee = largeur < SANS_DETAIL_FRANCE;
  montrer('.f1', franceDetaillee);
  montrer('.f0', !franceDetaillee);
  montrer('.a1', largeur < SANS_DETAIL_ANTILLES);
  montrer('.a0', largeur >= SANS_DETAIL_ANTILLES);
  montrer('.d', largeur < AVEC_ROUTES);
  montrer('#zc', largeur < AVEC_COMMUNES);

  const monde = trouver('.mo');
  monde.classList.toggle('pr', franceDetaillee);
  monde.style.strokeWidth = franceDetaillee ? Math.max(5, pixel) : 0.7 * pixel;
  for (const selecteur of ['.f0', '.a0', '.f1', '.a1']) {
    trouver(selecteur).style.strokeWidth = (franceDetaillee ? 1.1 : 0.7) * pixel;
  }
  trouver('.d').style.strokeWidth = 0.9 * pixel;
  for (const commune of carte.querySelectorAll('.z')) commune.style.strokeWidth = 1.5 * pixel;
}

/** Deux points sont-ils trop proches à l'écran ? @param {{ x: number, y: number }} a @param {{ x: number, y: number }} b @param {number} pixel */
const seTouchent = (a, b, pixel) => Math.hypot(a.x - b.x, a.y - b.y) < 44 * pixel;

/** @param {DonneesCarte} donnees @param {number} pixel @param {number} epoque @returns {Groupe[]} */
function grouper({ points, annee }, pixel, epoque) {
  /** @type {Groupe[]} */
  const groupes = [];
  for (const point of points) {
    const nombre = point.personnes.filter((p) => annee(p) <= epoque).length;
    if (!nombre) continue;
    const proche = groupes.find((groupe) => seTouchent(groupe, point, pixel));
    if (proche) {
      proche.lieux.push(point);
      proche.nombre += nombre;
    } else groupes.push({ x: point.x, y: point.y, lieux: [point], nombre, rayon: 0 });
  }
  for (const groupe of groupes) {
    groupe.rayon = (17 + Math.min(11, groupe.nombre * 0.8)) * pixel;
  }
  return groupes;
}

/**
 * Place les noms autour des points, sans qu'ils se chevauchent ni sortent du cadre.
 * @param {Groupe[]} groupes
 * @param {Cadre} cadre
 * @param {number} pixel
 */
function placeurDeNoms(groupes, [x, y, largeur, hauteur], pixel) {
  /** @type {Boite[]} */
  const prises = groupes.map((g) => [g.x - g.rayon, g.y - g.rayon, g.x + g.rayon, g.y + g.rayon]);
  /** @param {Boite} b */
  const estLibre = (b) =>
    !prises.some((p) => b[0] < p[2] && b[2] > p[0] && b[1] < p[3] && b[3] > p[1]) &&
    b[0] > x &&
    b[2] < x + largeur &&
    b[1] > y &&
    b[3] < y + hauteur;

  /**
   * Essaie à droite, à gauche, en dessous, puis au-dessus.
   * @param {number} px
   * @param {number} py
   * @param {number} rayon
   * @param {string} nom
   * @param {number} taille
   * @returns {{ x: number, y: number } | null}
   */
  const poser = (px, py, rayon, nom, taille) => {
    const l = nom.length * taille * 0.58 * pixel;
    const h = taille * 1.25 * pixel;
    const ecart = rayon + 6 * pixel;
    const places = [
      [px + ecart, py - h / 2],
      [px - ecart - l, py - h / 2],
      [px - l / 2, py + ecart - 2 * pixel],
      [px - l / 2, py - ecart - h + 2 * pixel],
    ];
    for (const [gauche, haut] of places) {
      /** @type {Boite} */
      const boite = [gauche, haut, gauche + l, haut + h];
      if (!estLibre(boite)) continue;
      prises.push(boite);
      return { x: gauche, y: haut + h * 0.78 };
    }
    return null;
  };
  return { estLibre, poser };
}

// Cadre de l'Europe, pour nommer un groupe qui mêle la France et un pays voisin
const COIN_SUD_OUEST = projeter(-12, 35);
const estEnEurope = (/** @type {Lieu} */ { x, y }) =>
  x > COIN_SUD_OUEST.x && x < 4000 && y < COIN_SUD_OUEST.y;

/** Nom d'un groupe de lieux, selon le zoom. @param {Point[]} lieux @param {number} largeur @param {Point[]} tous */
function nommerGroupe(lieux, largeur, tous) {
  if (lieux.length === 1) return lieux[0].court;
  const regions = new Set(lieux.map(({ region }) => region));
  const auxAntilles = !regions.has('france') && !regions.has('monde');
  if (largeur > 900 && auxAntilles) {
    return regions.size > 1 ? 'Antilles' : NOMS_REGIONS[lieux[0].region];
  }
  // Un grand nom seulement si le groupe réunit presque tout le monde, sinon le village principal est plus parlant
  const reunit = (/** @type {(lieu: Point) => boolean} */ dedans) => {
    const compter = (/** @type {Point[]} */ liste) =>
      liste.reduce((somme, { personnes }) => somme + personnes.length, 0);
    return lieux.every(dedans) && compter(lieux) >= 0.8 * compter(tous.filter(dedans));
  };
  if (largeur > 4500 && reunit(({ region }) => region === 'france')) return 'France';
  if (largeur > 4500 && reunit(estEnEurope)) return 'Europe';
  return `Autour ${de(lieux[0].court)}`;
}

/**
 * Regroupe les trajets qui relient les deux mêmes points de la carte.
 * @param {DonneesCarte} donnees
 * @param {Groupe[]} groupes
 * @param {number} largeur
 * @param {number} pixel
 * @param {number} epoque
 * @returns {Trait[]} du plus fréquent au plus rare
 */
function tracer({ trajets, points }, groupes, largeur, pixel, epoque) {
  /** @param {Lieu} lieu @returns {Bout} */
  const bout = (lieu) => {
    const groupe =
      groupes.find((g) => g.lieux.some(({ nom }) => nom === lieu.nom)) ??
      groupes.find((g) => seTouchent(g, lieu, pixel));
    if (!groupe) {
      return { x: lieu.x, y: lieu.y, cle: lieu.nom, nom: lieu.court, isole: true };
    }
    const nom = nommerGroupe(groupe.lieux, largeur, points);
    return { x: groupe.x, y: groupe.y, cle: `g${groupes.indexOf(groupe)}`, nom, isole: false };
  };
  /** @type {Map<string, Trait>} */
  const traits = new Map();
  for (const trajet of trajets) {
    if (trajet.annee > epoque) continue;
    const depart = bout(trajet.depart);
    const arrivee = bout(trajet.arrivee);
    if (depart.cle === arrivee.cle) continue;
    const cle = `${depart.cle}|${arrivee.cle}`;
    if (!traits.has(cle)) {
      const titre = `${depart.nom} → ${arrivee.nom}`;
      traits.set(cle, { depart, arrivee, trajets: [], titre });
    }
    traits.get(cle).trajets.push(trajet);
  }
  return [...traits.values()].sort((a, b) => b.trajets.length - a.trajets.length);
}

/** Courbe entre deux points, avec une flèche au milieu si elle est assez longue. @param {Trait} trait @param {number} numero @param {string} classes @param {number} pixel */
function dessinerTrait({ depart: a, arrivee: b, trajets, titre }, numero, classes, pixel) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const cx = (a.x + b.x) / 2 - dy * 0.2;
  const cy = (a.y + b.y) / 2 + dx * 0.2;
  const epaisseur = (1.5 + Math.min(4, Math.sqrt(trajets.length) * 0.9)) * pixel;
  const trace = `d="M${a.x} ${a.y}Q${cx} ${cy} ${b.x} ${b.y}"`;

  const origine = a.isole ? `<circle class="o0" cx="${a.x}" cy="${a.y}" r="${4 * pixel}"/>` : '';
  let fleche = '';
  if (Math.hypot(dx, dy) > 70 * pixel) {
    const mx = (a.x + b.x) / 4 + cx / 2;
    const my = (a.y + b.y) / 4 + cy / 2;
    const t = Math.max(5 * pixel, epaisseur * 2);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    fleche = `<path class="v" transform="translate(${mx} ${my}) rotate(${angle})" d="M${t} 0L${-t * 0.8} ${t * 0.9}L${-t * 0.3} 0L${-t * 0.8} ${-t * 0.9}Z"/>`;
  }
  const nombre = trajets.length;
  return `<g class="${classes}" role="button" tabindex="0" data-t="${numero}" aria-label="${esc(titre)} : ${nombre} personne${pluriel(nombre)}">${origine}<path class="f" ${trace} stroke-width="${epaisseur}"/><path class="g" ${trace} stroke-width="${Math.min(epaisseur, 2.5 * pixel)}" stroke-dasharray="${2 * pixel} ${12 * pixel}"/>${fleche}<path class="h" ${trace} stroke-width="${22 * pixel}"/></g>`;
}

/** @param {Groupe} groupe @param {number} numero @param {string} nom @param {ReturnType<typeof placeurDeNoms>} noms @param {number} pixel */
function dessinerGroupe({ x, y, rayon, lieux, nombre }, numero, nom, { poser }, pixel) {
  const place = poser(x, y, rayon, nom, 15);
  const etiquette = place
    ? `<text font-size="${15 * pixel}" x="${place.x}" y="${place.y}" style="stroke-width:${4 * pixel}px">${esc(nom)}</text>`
    : '';
  const choisi = lieux.some(estLieuChoisi) ? ' s' : '';
  return `<g class="m${choisi}" role="button" tabindex="0" data-g="${numero}" aria-label="${esc(nom)} : ${nombre} personne${pluriel(nombre)}"><path transform="translate(${x - rayon} ${y - rayon}) scale(${rayon / 50})" d="${forme(lieux.length > 1 ? 0 : 4)}"/><text class="n" font-size="${15 * pixel}" x="${x}" y="${y + 5.3 * pixel}">${nombre}</text>${etiquette}</g>`;
}

/** Grandes villes, pour se repérer. @param {number} largeur @param {ReturnType<typeof placeurDeNoms>} noms @param {number} pixel */
function dessinerReperes(largeur, { estLibre, poser }, pixel) {
  let dessin = '';
  const r = 3 * pixel;
  for (const [nom, longitude, latitude, largeurMaxi] of fonds.contours.reperes) {
    const { x, y } = projeter(longitude, latitude);
    if (largeur > largeurMaxi || !estLibre([x - r, y - r, x + r, y + r])) continue;
    const place = poser(x, y, r, nom, 13);
    if (!place) continue;
    dessin += `<circle cx="${x}" cy="${y}" r="${r}"/><text font-size="${13 * pixel}" x="${place.x}" y="${place.y}" style="stroke-width:${r}px">${esc(nom)}</text>`;
  }
  return dessin;
}
