// Carte du chapitre « 1944 » : le trajet du Train fantôme, de Bordeaux à Dachau, puis Gusen.
// Étapes et dates : Amicale des déportés du Train fantôme et Amicale de Mauthausen.
import { projeter } from './carte-donnees.js';
import { nom } from './recit-outils.js';

/** Fond réduit, tiré de carte.json. 100 unités par degré de longitude, comme carte-donnees.js. */
const CADRE = '-235 -5775 1765 1092';
const FRANCE =
  'M-112-5692l-18-27 7-11-7-14-12-1-20 9-32-12-1 8 9 4-3 16 8 26 20 27 3 68 18 15-37 7-10-6 2-8-12 2-6 8 7 13-11-14-13 9-15-13 0 210 5 4 11-7 2 16-6 6 18 6 7 9-18 20 2 11 28 30 4 17 61 33 1-7 7 1 2 7-12 14 10 5 6 26-7 20-11 4 1 11 23 13 25 30 17 51-9-5-12-38-26-31-10 13-9 108 9-9 14 17-17-1-27 145-14 26-16 8 3 11 6-3 6 9 11-6 11 6-8 22 3 6 9 3 4-6 36 16 20-2 16 22 20 1 8-7 30 22 19-7 11 9 7-7 31 5-2-13 6-11 36 11 9 10 16-2 12 16 11-7 18 6 5 5-5 11 19 7 6 11 28-10 21 12 20 0-1-5 18-10 34 3-13-16-1-17 1-38 9-23 21-20 16 0 50-38 9-1 7 12 35 2 6 3 0 10 8 2 17 2 10-14 11 14 28-4 2 20 33 5 14 10 2 8 7-9 47 3 0-6 19-7 6 3 4-14-7-2 15-17 15-3 5-13 18-9 4-9 37-19-3-10 20-25-3-16-31 5-35-17-12-17 5-10-8-13 21-27-6-17-26-10 0-15-8-1-4-12 14-7 12 3 8-10 10 0 7-7-2-10 7-12-19-14 0-19-19-12 1-16 12-1 11-12-15-28-10-6 7-17-8-8 0-8-28-2-12 9-11-1-1 19-14 11-17 1 2-12 15-5 4-17-10-7 9-18-4-5 34-31-2-20 20-10 32-37-1-6 10-6 0-5-16-2 10-17 14-2 11 12 14-1 21-22-7-19 10-40-4-22 17-32 9-46 26-26 10-22-26-16-30 1-19-20-15 10-24 0-2-11-10-5-11 11-9-2-18-39-30-14-27 9-22-17-30 10-4-15-16-16-14-3-17-13-10 1 2-16-400 0-31 7-38 23-12 31 5 7 21 3-43 21-13 3-71-18zM-129-5220l-27-7 29 13zM-123-5164l4-12-6-15-12-6-2 11zM954-4683l-1-30-8-14 2-43-6-3-7 2 0 35-5 8-7-8-10 1-11 12-29 11-7 19-8 5 2 5z';
const AUTRES =
  'M1513-4945l17 19-1-20zM491-5775l-3 15 8-1 32 16 23 29 27-8 22 15 26-7 22 7 12 13 15 32 19-8 10 5 2 9 10 1 29-9 19 20 30-1 27 17-10 23-30 34-5 37-14 27-5 76 3 6 83 2-81 0-23 25-15 1-10-11-18 9-3 7 13 2 0 7-42 48-18 9 1 22-32 28-7 24 10 9-5 17-14 11 21-3 3-21 20-14 33 2 12 19-7 18 10 5 22 36-9-5-22 26 19 12 0 19 19 15-7 12 2 10-7 7-8 0-10 11-24 4 3 10 6 1 2 15 25 10 6 18 1 6-10 0-12 21 8 13-5 9 39 30 39-1 5 11-22 31 4 10 45-13 55-65 21-10 53 14 76 41 20 24 7 47 20 42-1 32 20 5 46 55-2 18 15-3 18 10 291-1-38-45-45-121-87-59-29-32-15-70 3-15 11 4 13-23-30-39 5-29 22-15-5 11 6 2 53-25 18-20 26 9 16-9-5-8 30 31-36 20 11 52 23 38 11-1 34-70 24 6 31 31 12 67 32 27 0-808zM1468-5044l12-4-23-33-12 17zM1436-5068l-5 32 16 29 0-39zM1040-4733l-1-19-26 7 1 8zM295-4697l-23 14 54-2-5-9zM223-4692l-11 9 32-2zM-234-4817l0 134 431-1-27-20 3-11-17-6-14 11 3 15-10-35-19-1-5-7-40-13-4 23-68 0-29-20-25 6-24-22-16 0-28-14-22 1-3-8 7-20-33-6-6-17zM-220-5677l-3 13 22-2-2-6z';

/** Villes traversées, dans l'ordre : longitude et latitude. @type {[number, number][]} */
const RAIL = [
  [-0.5565, 44.8256],
  [0.618, 44.203],
  [1.355, 44.018],
  [1.2737, 43.865],
  [1.444, 43.604],
  [2.354, 43.212],
  [3.877, 43.611],
  [4.36, 43.838],
  [4.56, 43.938],
  [4.779, 44.052],
  [4.872, 44.008],
  [4.75, 44.556],
  [4.892, 44.933],
  [4.835, 45.764],
  [5.041, 47.322],
  [5.59, 48.03],
  [6.184, 48.692],
  [6.176, 49.119],
  [6.997, 49.234],
];

/**
 * @typedef {object} Etape
 * @property {string} date
 * @property {string} lieu
 * @property {number} lon
 * @property {number} lat
 * @property {number} dx place du nom, en largeur de lettre
 * @property {number} dy place du nom, en hauteur de lettre
 * @property {'start' | 'middle' | 'end'} cote
 * @property {boolean} [camp]
 * @property {string} texte
 */

/** @type {() => Etape[]} */
const etapes = () => [
  {
    date: '9 août',
    lieu: 'Bordeaux',
    lon: -0.5565,
    lat: 44.8256,
    dx: 0.5,
    dy: -0.7,
    cote: 'middle',
    texte: 'Henri et d’autres prisonniers du fort du Hâ montent dans des wagons à bestiaux.',
  },
  {
    date: '10 août',
    lieu: 'Dieupentale',
    lon: 1.2737,
    lat: 43.865,
    dx: 0,
    dy: 1.5,
    cote: 'end',
    texte: `Plus de dix hommes s’évadent. C’est à côté de Bessens, le village où ${nom('pierre-castera-1840', 'Pierre Castera')} s’est marié en 1864.`,
  },
  {
    date: '13 août',
    lieu: 'Remoulins',
    lon: 4.56,
    lat: 43.938,
    dx: -0.6,
    dy: -0.5,
    cote: 'end',
    texte: 'Le train reste arrêté plusieurs jours, en pleine chaleur.',
  },
  {
    date: '18 août',
    lieu: 'Sorgues',
    lon: 4.872,
    lat: 44.008,
    dx: 0.7,
    dy: 0.6,
    cote: 'start',
    texte:
      'Les ponts sur le Rhône sont coupés. Les prisonniers marchent 17 kilomètres, de Roquemaure à Sorgues, jusqu’à un autre train. Des habitants leur donnent à boire.',
  },
  {
    date: '19 août',
    lieu: 'Montélimar',
    lon: 4.75,
    lat: 44.556,
    dx: 0.7,
    dy: 0,
    cote: 'start',
    texte: 'Le train est mitraillé. Au moins quatre prisonniers meurent.',
  },
  {
    date: '25 août',
    lieu: 'Lécourt',
    lon: 5.59,
    lat: 48.03,
    dx: -0.7,
    dy: 0.1,
    cote: 'end',
    texte: 'Près de Merrey, en Haute-Marne, environ 70 prisonniers s’évadent.',
  },
  {
    date: '28 août',
    lieu: 'Dachau',
    lon: 11.434,
    lat: 48.26,
    dx: 0,
    dy: 1.6,
    cote: 'middle',
    camp: true,
    texte: 'Arrivée dans la nuit. Henri reçoit le numéro 93975.',
  },
  {
    date: '16 sept.',
    lieu: 'Mauthausen',
    lon: 14.517,
    lat: 48.241,
    dx: 0.9,
    dy: -0.8,
    cote: 'end',
    camp: true,
    texte: 'Nouveau camp, nouveau numéro : 98995.',
  },
  {
    date: '29 sept.',
    lieu: 'Gusen',
    lon: 14.465,
    lat: 48.259,
    dx: 0.6,
    dy: 1.5,
    cote: 'end',
    camp: true,
    texte: 'Camp annexe, à quelques kilomètres. C’est là qu’il meurt.',
  },
];

/** @param {number} lon @param {number} lat */
const xy = (lon, lat) => {
  const { x, y } = projeter(lon, lat);
  return `${x.toFixed()} ${y.toFixed()}`;
};

export function carteDuTrain() {
  const liste = etapes();
  const points = liste
    .map(({ lieu, lon, lat, dx, dy, cote, camp }) => {
      const [x, y] = xy(lon, lat).split(' ');
      return `<circle${camp ? ' class="cp"' : ''} cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y}" dx="${dx}em" dy="${dy}em" text-anchor="${cote}">${lieu}</text>`;
    })
    .join('');
  const suite = [RAIL[RAIL.length - 1], [11.434, 48.26], [14.517, 48.241]]
    .map(([lon, lat]) => xy(lon, lat))
    .join('L');
  return `<figure class="tra">
  <svg viewBox="${CADRE}" role="img" aria-label="Carte : de Bordeaux à Toulouse, la vallée du Rhône, Dijon, la Lorraine, puis Dachau et Mauthausen">
    <path class="es" d="${AUTRES}"/><path class="fr" d="${FRANCE}"/>
    <path class="tr" d="M${RAIL.map(([lon, lat]) => xy(lon, lat)).join('L')}"/><path class="tr ar" d="M${suite}"/>
    ${points}
  </svg>
  <ol>${liste.map(({ date, lieu, texte, camp }) => `<li${camp ? ' class="cp"' : ''}><b>${date}</b><span><strong>${lieu}.</strong> ${texte}</span></li>`).join('')}</ol>
</figure>`;
}
