// Figures du chapitre « 1739 » : d'où viennent ceux qui ont traversé l'océan, et entre quelles dates.
// Aucune traversée n'est datée : on montre seulement la dernière trace avant, et la première trace après.
import { projeter } from './carte-donnees.js';
import { nom } from './recit-outils.js';

/** Fonds réduits, tirés de carte.json. 100 unités par degré de longitude, comme carte-donnees.js. */
const MONDE =
  'M-7995-3460l110-125 90-25 55-100 95-10-50-25 45-30-55-30 90 20 40-60-35 20 5-35-70 0 0-30 95 15-15-70 40 105-45-135-50 0-75-55 95 35-45-55 30 30 15-40-25-10-55-65 60 60 25-25-100-60 0-30 90 65-20-150 60-40-40 110 70 95-30 105 90-165-55-155 20-25 35-20-45 65 70 65 70-105 15-190-5 65 110-70 140-15 10-55 25 40 120-25-5-35-10-15 10 30-45 10-60-75 100-205 90-30 40-75 20 45 10-35 125-25 10-70 120-5 125-105 35 15-55 70 150 0-80 45-30-45-165 120-5 95 40 35 90-40 55-95 70 10 255-115-90-85-80 35-180-85-30-120-45-10 60-90-200-45 145 0 90-60 10-75-115-50-285 95-225 235-75 45-85 30-145 160-145 70 500-405 25-55-125-55 135 40 135-150 95-25 85-135 640-5 160-165 150-25 105-90-2280 0-15 130-40-70-40 45 35 95-65-75zM-7390-4445l70-10 130-55-165 20zM-7845-2540l70-10-40-55zM-8000-2235l275 125-45 85 260-5 95-45-585-280zM-7235-1895l-210 25 55 35 185-20 60 65 70-75 210 10 30-30-260-150-245 15 70 40zM-7835-1860l215 40-105-60zM-8000-850l90-55 70 65 30-15 35 40-40-25-25 30 105 150-15 240 40 30-195 230 55 40-35-25-115 60 0 285 1045 0 15-80-15 80 1915 0-50-105-105 65-70-5 65-20 210-250-80-100-50-195-270-170-20 40-35 40 40-80-30-10-270-5-15 35-80-120-40-5-25 45 15-95-30-40-120-85-160-5 80-75-195-70-15-50 100-20-240 10 55 15-140 45-110-60-190 15-25-70-125-30-35-70-30 30 50 40-165 50 35 165-60 30-40-75 50-85-35-95 80-50-55-35-160 115-85-5-25 55-45-35-60 55-20 115-125 90 10 65-130-135-100-30-90 25zM-4465 175l-280-110-65 10-35 85-80 40zM-6280-5665l110 5-115-85-165-30zM-5670-6000l-110 290-40 15 20 60-40-15-30 75-45 5 80 5-95 120 255 25 90-40-30 50 55 5 80-30-100 115 130-75 30-70 35 60-30 90 55-45 0 75 50-5 45-115-15-45-30 45 20-100-70 70-25-55 80-95-105 40 50-140-90-35-85 70 10-65-90-15 65-60-70-20-60 80 100-225-25-45 45-10 10-35zM-6365-5225l65-10 45 45 55-65-180-5-20-85-40 60zM-6145-5150l80 15 80-50-45-55-75 90 65-190-100 125zM-6565-1870l-150-15-10 15 5 40 105 5zM-6105-1075l-60-5 15 50-40 20 90-10zM-1705-2140l85 75-30 90 45 155-50 205-100 125 120 145 20-10 70-5-95 20-25-20-10 90 30 0-25 25 75 60 85-20-40 20 45 15-35 40 35 30 35-60-35 70 135 90 120 260 335 235 160 70 345-95 210 55 380-155 190-30-20 20 95 5 100 75 15 95 50 35 75-10-10-35 15 35 20-30 120 15-5-35 75 80 70 5 10 210-45 140 65 35-65-15-5 70-60 25 80 95-45-25 30 70 765 0 0-3480-130-35-50-110-290-55-215-120-5-55 100-115-60-115 55-110-65 40-70-75-180 60-140-30-120 55-235-15-170 30-315 180-105-40-170 25-65-85-60 15-100 220-235 165-55 135 15 155-55 85-135 120-140 45-65 135-85 65-45 160-100 95-105 210zM-5050 180l165-40 45-105-225-10-10 100zM-565-5810l55 15 90-55 50 20 70-75 395-30 45-70-85-20 85-85-650 0 0 50 155 45 110-50-70 85-105 0zM-1040-6085l80-5-50 45 60-10-25 30 210-85zM415-6110l15 85-85-10 35 20 20-5 35 15-90-5-25 5-65 40 30 65 120 60 15 55 65-25 0 50 65 45 265 80-60 210 90 0-150 20-100 190 80-40 40 80-35 20 30 70-45 25 25 105 75 20-15 60 125-95 130 55 110 225 455 320 50 135-55 100 40 30 95-130-50-105 50-170-110-60 25-50-100-5-115-105-45-120-115-90-20-145 145-75 20 135 70-65 145 245 100 30 0-1295zM-5-4730l-175-100-590-45-150 80 35 170 60-30-65 50 20 135-80 255 70-35-45 55 60 25-35 180 215-35 120 160 130-90 225-5 45-75 95-30 20-90 70-55-55-100 105-170 255-150 5-45-175-45-10 25-75-55zM820-4490l45 260 90-35 25-170-55-100zM345-4330l-30-35-80 45 80 35zM1380-4110l-125-10 0 50 255 120 55-200z';
const FRANCE =
  'M-112-5692l-18-27 7-11-7-14-12-1-20 9-32-12-1 8 9 4-3 16 8 26 20 27 3 68 18 15-5 4-32 3-7-2-5-12-14 10 7 13-11-14-13 9-12-15-40 22-37-51-13 0-18 10-12-4-6 24-8 2-7-8-22 8-8-8-20 9-12-4-21 8-20 14-4 18 3 13 31-8 2 8 12-1 1 5-24 1-4 6 4 7 9-4 15 6 0 15-41 5 2 5 24 7 10 28 18-1 2-7 22-5 9 13 32 2 8 13 16-1 19 20 25-8 13 4-4 8-12 0 3 6 33-4 7 14-9 7 2 14 22 8 11-7 2 16-6 6 18 6 7 9-18 20 2 11 28 30 4 17 61 33 1-7 7 1 2 7-12 14 10 5 6 26-7 20-11 4 1 11 23 13 25 30 17 51-9-5-12-38-26-31-10 13-9 108 9-9 14 17-17-1-27 145-14 26-16 8 3 11 6-3 6 9 11-6 11 6-8 22 3 6 9 3 4-6 36 16 20-2 16 22 20 1 8-7 30 22 19-7 11 9 7-7 31 5-2-13 6-11 36 11 9 10 16-2 12 16 11-7 18 6 5 5-5 11 19 7 6 11 28-10 22 13 19 0-1-6 18-10 34 3-13-16-1-17 1-38 9-23 21-20 16 0 50-38 9-1 7 12 35 2 6 3 0 10 8 2 17 2 10-14 11 14 28-4 2 20 33 5 14 10 2 8 7-9 47 3 0-6 19-7 6 3 4-14-7-2 15-17 15-3 5-13 18-9 4-9 37-19-3-10 20-25-3-16-31 5-35-17-12-17 5-10-8-13 21-27-6-17-26-10 0-15-8-1-4-12 14-7 12 3 8-10 10 0 7-7-2-10 7-12-19-14 0-19-19-12 1-16 12-1 11-12-15-28-10-6 7-17-8-8 0-8-28-2-12 9-11-1-1 19-14 11-17 1 2-12 15-5 4-17-10-7 9-18-4-5 34-31-2-20 20-10 32-37-1-6 10-6 0-5-16-2 10-17 14-2 11 12 14-1 21-22-7-19 10-40-4-22 17-32 9-46 26-26 10-22-26-16-30 1-19-20-15 10-24 0-2-11-10-5-11 11-9-2-18-39-30-14-27 9-22-17-30 10-4-15-16-16-14-3-17-13-10 1 3-18-10-8 11-27-7-4-13 10-3 15-16 8-37-5 8-12-6-16 5-18-24-12-22 0-4 7-10-30-11 0-3-6-9 7-9-5-3-24-11-17-13 2-12 12-9-4-9-15-8 0 0-20-9-23-64 16-33 21-3 72 9 7-9 0-1 11 14 15-13-5-35 38-63 19-38 23-12 31 5 7 21 3-56 24-18-8-53-10zM-322-5394l-4 4 4 9 16-3zM-129-5220l-27-7 29 13zM-123-5164l4-12-6-15-12-6-2 11z';
const VOISINS =
  'M256-5963l7 38 19 20 34-10 11 17 3 24 32 4 8 28 27-5 25 13-3 47 33 2 31-32 8 5-10 26 9 9-2 17 39 15 23 29 27-8 23 15 26-7 30 14 19 38 19-8 22 15 29-9 19 20 30-1 27 16-40 58-5 37-14 27-5 76 3 6 83 2-81 0-23 25-15 1-10-11-18 9-3 7 13 2 0 7-42 48-18 9 1 22-32 28-7 24 10 9-5 17-14 11 21-3 3-21 20-14 37 5 8 17-7 17 32 41-9-5-22 26 19 12 0 19 19 15-12 29-42 15 11 27 25 9 7 23-10 1-12 21 8 13-5 9 39 30 39-1 5 11-22 31 4 11 45-14 60-68 0-1018-578-1zM-452-4829l-108-25 1 191 876 0 0-8 13-5-9-18-26-3-28 16-44-11-25 8-28-20 3-10-16-8-15 12 3 15-10-35-64-21-3 23-39 2-35-3-24-19-30 4-19-20-66-13 4-28-33-6-6-17-54 11-53-17-17 11-57-20zM-560-5802l17-5 31 10 39-39 53-16 41 26 11-2 28-62 40-13 57 18 39 0 8-5-7-14 51-4 18-11-8-13 63 21 59-8 50 7 47-25 19 1 9-20 35-23-558 1-12 26-22 8-6 31-31 39-45 45-26 14zM-149-5897l24 14 18-16-24-13zM-202-5671l-19-7-3 13 22 0z';

const GUADELOUPE = { lon: -61.4, lat: 16.2 };
const DEBUT = 1700;
const FIN = 1850;

/**
 * @typedef {object} Village
 * @property {string} lieu
 * @property {number} lon
 * @property {number} lat
 * @property {number} dx place du nom, en largeur de lettre
 * @property {number} dy place du nom, en hauteur de lettre
 * @property {'start' | 'middle' | 'end'} cote
 */

/** @type {Village[]} */
const VILLAGES = [
  { lieu: 'Mesquer', lon: -2.471, lat: 47.3961, dx: 0, dy: -0.8, cote: 'middle' },
  { lieu: 'Grand’Landes', lon: -1.6443, lat: 46.8483, dx: 0.6, dy: 0.3, cote: 'start' },
  { lieu: 'Laleu', lon: -1.207, lat: 46.171, dx: 0.6, dy: 0.4, cote: 'start' },
  { lieu: 'Angers', lon: -0.5562, lat: 47.4766, dx: 0.6, dy: 0.1, cote: 'start' },
  { lieu: 'Montmorency', lon: 2.3208, lat: 48.9917, dx: 0, dy: -0.8, cote: 'middle' },
  { lieu: 'Courpière', lon: 3.5416, lat: 45.7582, dx: 0, dy: -0.8, cote: 'middle' },
  { lieu: 'Bordeaux', lon: -0.5734, lat: 44.8576, dx: 0.6, dy: -0.1, cote: 'start' },
  { lieu: 'Beautiran', lon: -0.4594, lat: 44.7035, dx: 0.6, dy: 0.9, cote: 'start' },
];

/** @param {number} lon @param {number} lat */
const xy = (lon, lat) => {
  const { x, y } = projeter(lon, lat);
  return [Math.round(x), Math.round(y)];
};

/** Trajet courbe jusqu'à la Guadeloupe : la route exacte n'est pas connue. @param {number} lon @param {number} lat @param {number} creux */
function trajet(lon, lat, creux) {
  const [x, y] = xy(lon, lat);
  const [gx, gy] = xy(GUADELOUPE.lon, GUADELOUPE.lat);
  return `M${x} ${y}Q${Math.round((x + gx) / 2)} ${Math.round((y + gy) / 2 + creux)} ${gx} ${gy}`;
}

export function cartesDesTraversees() {
  const [gx, gy] = xy(GUADELOUPE.lon, GUADELOUPE.lat);
  const [nx, ny] = xy(-72.1, 41.355);
  const [vx, vy] = xy(12.335, 45.438);
  const [ax, ay] = xy(3, 13);
  const villages = VILLAGES.map(({ lieu, lon, lat, dx, dy, cote }) => {
    const [x, y] = xy(lon, lat);
    return `<circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y}" dx="${dx}em" dy="${dy}em" text-anchor="${cote}">${lieu}</text>`;
  }).join('');
  return `<figure class="oce">
  <svg class="atl" viewBox="-8000 -6108 9700 6308" role="img" aria-label="Carte de l’Atlantique : des trajets vers la Guadeloupe depuis la France, Venise, New London et l’Afrique">
    <path class="fr" d="${MONDE}"/>
    <path class="tr" d="${trajet(-1.2, 46, 900)}"/><path class="tr" d="${trajet(-72.1, 41.355, -500)}"/>
    <path class="tr" d="M${vx} ${vy}C1000 -4700 400 -4400 -100 -4330S-2900 -2500 ${gx} ${gy}"/>
    <path class="tr for" d="${trajet(-13, 11, 500)}"/>
    <circle cx="${nx}" cy="${ny}" r="80"/><text x="${nx}" y="${ny}" dx=".5em" dy="-.2em">New London</text>
    <circle cx="${vx}" cy="${vy}" r="80"/><text x="${vx}" y="${vy}" dx=".3em" dy="1.5em" text-anchor="end">Venise</text>
    <text x="-120" y="-5190" dx="-.7em" dy="-.2em" text-anchor="end">France</text>
    <text x="${ax}" y="${ay}" text-anchor="middle">Afrique<tspan x="${ax}" dy="1.1em">où ?</tspan></text>
    <circle class="gd" cx="${gx}" cy="${gy}" r="130"/><text class="gd" x="${gx}" y="${gy}" dx="-.1em" dy="1.5em" text-anchor="middle">Guadeloupe</text>
  </svg>
  <svg class="vil" preserveAspectRatio="xMidYMid slice" viewBox="-560 -5980 1420 1317" role="img" aria-label="Carte de France : ${VILLAGES.map((v) => v.lieu).join(', ')}">
    <path class="es" d="${VOISINS}"/><path class="fr" d="${FRANCE}"/>${villages}
  </svg>
</figure>`;
}

/** Dernière trace avant, première trace en Guadeloupe. Sans naissance connue, la barre s'efface à gauche. */
const voyageurs = () =>
  /** @type {[string, string, number | undefined, number, string][]} */ ([
    [nom('Louis DUVAL', 'Louis Duval'), 'Montmorency', undefined, 1700, 'mariage, juin 1700'],
    [
      nom('robertJB05', 'Jean Baptiste Robert'),
      'Bordeaux',
      1705,
      1727,
      'une fille naît, mars 1727',
    ],
    [
      nom('desamisR', 'René Joachim Desamis'),
      'Grand’Landes',
      undefined,
      1727,
      'un fils naît, juin 1727',
    ],
    [nom('martineauP', 'Pierre Martineau'), 'Bordeaux', undefined, 1738, 'mariage, octobre 1738'],
    [nom('pouL02', 'Louis Poullin'), 'Mesquer', 1702, 1739, 'mariage, novembre 1739'],
    [nom('bernardSA', 'Bernard Saint-Auret'), 'Beautiran', 1725, 1757, 'mariage, février 1757'],
    [nom('bernP', 'Pierre Bernard'), 'Beautiran', 1728, 1757, 'mariage, juin 1757'],
    [nom('siminiatyF', 'François Siminiaty'), 'Venise', 1730, 1769, 'mariage, janvier 1769'],
    [nom('ricou41', 'André François Ricou'), 'Angers', 1741, 1771, 'mariage, janvier 1771'],
    [nom('fayetteG', 'Guillaume Fayette'), 'Courpière', 1765, 1795, 'mariage, entre 1792 et 1795'],
    [nom('lezeauC', 'Charles Lezeau'), 'Laleu', 1775, 1801, 'mariage, septembre 1801'],
    [
      nom('john-ouen-tuder-1762', 'John Ouen Tuder'),
      'New London',
      1762,
      1805,
      'mariage, octobre 1805',
    ],
    [nom('Fanchon IGNAN', 'Fanchon'), 'Afrique', 1817, 1842, 'un fils naît, août 1842'],
    [nom('Jean IGNAN', 'Jean'), 'Afrique', 1800, 1848, 'un nom, octobre 1848'],
  ]);

/** Une barre par personne : la traversée est quelque part dedans. */
export function quelquePartDansLaBarre() {
  const place = (/** @type {number} */ an) => ((an - DEBUT) / (FIN - DEBUT)) * 100;
  const rangs = voyageurs()
    .map(([qui, lieu, ne, vu, trace]) => {
      const de = ne === undefined ? Math.max(0, place(vu - 20)) : place(ne);
      const force = lieu === 'Afrique';
      const barre =
        vu === DEBUT
          ? ''
          : `<i class="${[ne === undefined && 'fl', force && 'for'].filter(Boolean).join(' ')}" style="left:${de.toFixed(1)}%;width:${(place(vu) - de).toFixed(1)}%"></i>`;
      const dit = ne === undefined ? `Avant ${vu}` : `Entre ${ne} et ${vu}`;
      return `<li><p>${qui} <span>${lieu}</span></p><div class="fe" aria-hidden="true">${barre}<b${force ? ' class="for"' : ''} style="left:${place(vu).toFixed(1)}%"></b></div><small><span class="lu">${dit}. Première trace : </span>${trace}</small></li>`;
    })
    .join('');
  const ans = [1700, 1750, 1800, 1850]
    .map((an) => `<span style="left:${place(an).toFixed(1)}%">${an}</span>`)
    .join('');
  return `<figure class="fen"><p class="ans" aria-hidden="true">${ans}</p><ol>${rangs}</ol></figure>`;
}
