// Vue carte : chargement, cadrage, gestes, encart et curseur d'époque.
// Les calculs sont dans carte-donnees.js, le dessin dans carte-dessin.js, la liste dans carte-liste.js.
import { dessinerCarte, dessinerFond } from './carte-dessin.js';
import { calculer, chargerFonds, estLieuChoisi, fonds, nomDuLieu } from './carte-donnees.js';
import { NOMS_REGIONS, ecrireListeLieux, nomComplet } from './carte-liste.js';
import { etoile, forme } from './composants.js';
import { $, animer, cocher, esc, grandEcran, sansAnimation } from './dom.js';
import { etat } from './etat.js';
import { forceMolette, moletteZoome, suivreGestes } from './gestes.js';
import { actualiserPanneau } from './panneau.js';
import { prenom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {import('./carte-donnees.js').Champ} Champ */
/** @typedef {import('./carte-donnees.js').Lieu} Lieu */
/** @typedef {import('./carte-donnees.js').Point} Point */
/** @typedef {import('./carte-dessin.js').Cadre} Cadre */

/** Boutons de région, selon la famille. @type {Record<string, (keyof typeof NOMS_REGIONS)[]>} */
const REGIONS = {
  stephane: ['tout', 'guadeloupe', 'france'],
  line: ['tout', 'france'],
};
/** Plus petite largeur de carte affichée : environ une commune. */
const LARGEUR_MINI = 13;
/** Largeur montrée autour d'un seul lieu, selon la région. @type {Record<string, number>} */
const LARGEUR_LIEU = { monde: 1500, france: 38, martinique: 60, guadeloupe: 23 };
const HAUTEUR_CURSEUR = 76;
const PAS_EPOQUE = 10;
const DUREE_EPOQUE = 260;

/** Naissances ou décès. @type {Champ} */
let champ = 'lieuNaissance';
/** Partie affichée, gardée quand on quitte la vue. @type {Cadre | null} */
let cadre = null;
/** Famille et proportions pour lesquelles ce cadre a été calculé. */
let cadrePour = '';
/** Dernière personne vers laquelle la carte est allée. @type {Personne | null} */
let personneMontree = null;
/** @type {Promise<void> | null} */
let chargement = null;
let image = 0; // animation du cadre
let lecture = 0; // défilement des époques
/** Carte affichée. null tant qu'elle n'a pas été préparée. @type {ReturnType<typeof mesurer> | null} */
let carte = null;

/** La prochaine ouverture montrera toute la carte. */
export function oublierCadrage() {
  cadre = null;
}

/** Passe des naissances aux décès, ou l'inverse. @param {Champ} nouveau */
export function changerLieux(nouveau) {
  champ = nouveau;
  oublierCadrage();
  afficherCarte();
}

// ---------- Affichage

export async function afficherCarte() {
  arreterLecture();
  $('tj').hidden = true;
  // La liste des lieux doit être rangée avant toute mesure : restée sous la carte, elle lui prendrait
  // toute la hauteur sur grand écran
  actualiserPanneau();
  if (!fonds.contours) {
    chargement ??= charger();
    await chargement;
    // En panne, ou vue quittée pendant le chargement : rien à mesurer
    if (!fonds.contours || etat.vue !== 'carte') return;
  }

  // La liste et les boutons de région changent la place de la carte : les écrire avant de la mesurer
  const donnees = calculer(champ);
  cocher('[data-k]', (bouton) => bouton.dataset.k === champ);
  ecrireListeLieux(donnees);
  $('rg').innerHTML = REGIONS[etat.famille]
    .map((region) => `<button data-r="${region}">${NOMS_REGIONS[region]}</button>`)
    .join('');
  carte = mesurer(donnees);
  dessinerFond(carte.points);
  reglerCurseur();

  const pour = etat.famille + carte.rapport.toFixed(3);
  cancelAnimationFrame(image);
  if (!cadre || cadrePour !== pour) cadre = [...carte.tout];
  cadrePour = pour;
  decrireCurseur();
  dessiner();
  montrerPersonne();
}

async function charger() {
  annoncerChargement();
  try {
    await chargerFonds();
    $('cw').className = '';
  } catch {
    annoncerChargement({ panne: true });
  } finally {
    chargement = null;
  }
}

function annoncerChargement({ panne = false } = {}) {
  $('cw').className = panne ? 'charge panne' : 'charge';
  $('cl').innerHTML = panne ? '' : '<p>Les lieux s’affichent avec la carte.</p>';
  const message = panne
    ? 'La carte n’a pas pu se charger. Vérifiez votre connexion.'
    : 'Chargement de la carte…';
  $('att').innerHTML =
    `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${forme(0)}"/></svg><p>${message}</p>${panne ? '<button>Réessayer</button>' : ''}`;
  if (panne)
    $('att')
      .querySelector('button')
      .addEventListener('click', () => afficherCarte());
}

/** Ajoute aux données la taille de la zone et le cadre de départ. @param {import('./carte-donnees.js').DonneesCarte} donnees */
function mesurer(donnees) {
  const { width: largeur, height: hauteur } = $('map').getBoundingClientRect();
  const boutons = $('cw').querySelector('.ct').offsetHeight + 20;
  const ecran = {
    largeur,
    hauteur,
    rapport: largeur / hauteur,
    /** Hauteur prise par les boutons du haut. */
    boutons,
    /** Proportions de la place laissée libre par les boutons. */
    rapportLibre: largeur / Math.max(120, hauteur - boutons - HAUTEUR_CURSEUR),
  };
  return {
    ...donnees,
    ...ecran,
    /** Cadre qui montre tous les lieux. */
    tout: cadrerLieux(donnees.tousLesLieux, 1.3, 900, ecran),
    /** Trajet détaillé dans l'encart. */
    titreOuvert: '',
    /** @type {ReturnType<typeof dessinerCarte>} */
    dessin: { groupes: [], traits: [] },
  };
}

function dessiner() {
  const curseur = $('epo');
  const epoque = Number(curseur.value) >= Number(curseur.max) ? 9999 : Number(curseur.value);
  carte.dessin = dessinerCarte(carte, cadre, carte.largeur, epoque, carte.titreOuvert);
  const [x, y, largeur] = cadre;
  $('zm').disabled = largeur > carte.tout[2] * 0.99;
  $('zp').disabled = largeur <= LARGEUR_MINI * 1.01;
  cocher('[data-r]', (bouton) => {
    const region = cadrerRegion(bouton.dataset.r);
    const memeTaille = Math.abs(region[2] / largeur - 1) < 0.02;
    return memeTaille && Math.hypot(region[0] - x, region[1] - y) < largeur * 0.02;
  });
}

/** Va au trajet ou au lieu de la personne choisie, une seule fois. */
function montrerPersonne() {
  if (personneMontree !== etat.choisie && etat.choisie.generation) {
    const trajet = carte.trajets.find(({ personne }) => personne === etat.choisie);
    const point = carte.points.find(estLieuChoisi);
    if (trajet) aller(cadrerLieux([trajet.depart, trajet.arrivee], 1.5, 23));
    else if (point) aller(cadrerPoints([point]));
  }
  personneMontree = etat.choisie;
}

// ---------- Cadrage

/**
 * Cadre une zone dans la place laissée libre par les boutons.
 * @param {[x0: number, y0: number, x1: number, y1: number]} zone
 * @param {number} marge 1 : au plus juste
 * @param {number} mini
 * @param {{ largeur: number, rapport: number, rapportLibre: number, boutons: number }} [ecran]
 * @returns {Cadre}
 */
function cadrerZone([x0, y0, x1, y1], marge, mini, ecran = carte) {
  let largeur = Math.max((x1 - x0) * marge, mini);
  let hauteur = Math.max((y1 - y0) * marge, mini / ecran.rapportLibre);
  if (largeur / hauteur < ecran.rapportLibre) largeur = hauteur * ecran.rapportLibre;
  else hauteur = largeur / ecran.rapportLibre;
  return [
    (x0 + x1) / 2 - largeur / 2,
    (y0 + y1) / 2 - hauteur / 2 - (ecran.boutons * largeur) / ecran.largeur,
    largeur,
    largeur / ecran.rapport,
  ];
}

/** @param {Lieu[]} lieux @param {number} marge @param {number} mini @param {Parameters<typeof cadrerZone>[3]} [ecran] */
function cadrerLieux(lieux, marge, mini, ecran) {
  const xs = lieux.map(({ x }) => x);
  const ys = lieux.map(({ y }) => y);
  return cadrerZone(
    [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
    marge,
    mini,
    ecran,
  );
}

/** @param {Point[]} points */
const cadrerPoints = (points) =>
  cadrerLieux(points, 1.7, Math.max(...points.map(({ region }) => LARGEUR_LIEU[region])));

/** @param {string} region @returns {Cadre} */
const cadrerRegion = (region) =>
  region === 'tout' ? [...carte.tout] : cadrerZone(fonds.contours.zones[region], 1.04, 1);

const limiterLargeur = (/** @type {number} */ largeur) =>
  Math.min(carte.tout[2], Math.max(LARGEUR_MINI, largeur));

/** Empêche de sortir de la carte. @param {Cadre} demande @returns {Cadre} */
function borner([x, y, l]) {
  const { tout, rapport } = carte;
  const largeur = limiterLargeur(l);
  const hauteur = largeur / rapport;
  /** @param {number} valeur @param {number} debut @param {number} place @param {number} taille */
  const limiter = (valeur, debut, place, taille) =>
    taille >= place
      ? debut + (place - taille) / 2
      : Math.min(debut + place - taille, Math.max(debut, valeur));
  return [
    limiter(x, tout[0], tout[2], largeur),
    limiter(y, tout[1], tout[3], hauteur),
    largeur,
    hauteur,
  ];
}

/** Zoome en gardant un point à sa place (0 à 1 dans chaque sens). Un facteur sous 1 rapproche. @param {number} facteur */
function zoomer(facteur, { x: px, y: py } = { x: 0.5, y: 0.5 }) {
  const [x, y, l, h] = cadre;
  const largeur = limiterLargeur(l * facteur);
  const hauteur = largeur / carte.rapport;
  return borner([x + (l - largeur) * px, y + (h - hauteur) * py, largeur, hauteur]);
}

/** Change de cadre tout de suite. @param {Cadre} nouveau */
function poserCadre(nouveau) {
  cancelAnimationFrame(image);
  cadre = nouveau;
  dessiner();
}

/** Va en douceur vers un autre cadre. @param {Cadre} arrivee */
function aller(arrivee) {
  cancelAnimationFrame(image);
  if (sansAnimation()) {
    poserCadre(arrivee);
    return;
  }
  const depart = [...cadre];
  const [, , l0] = depart;
  const [, , l1] = arrivee;
  const duree = 700 + Math.min(900, Math.abs(Math.log(l0 / l1)) * 160);
  animer(
    duree,
    (avancee) => {
      // La largeur change par multiplication, pour un zoom régulier ; le reste la suit
      const largeur = l0 * Math.pow(l1 / l0, avancee);
      const part = Math.abs(l1 - l0) < 1e-6 ? avancee : (largeur - l0) / (l1 - l0);
      cadre = /** @type {Cadre} */ (depart.map((v, i) => v + (arrivee[i] - v) * part));
      dessiner();
    },
    (demandee) => (image = demandee),
  );
}

// ---------- Encart : qui a fait ce trajet, ou qui est né (ou mort) à cet endroit

function fermerEncart() {
  $('tj').hidden = true;
  carte.titreOuvert = '';
}

/** @param {string} titre @param {{ p: Personne, texte: string }[]} lignes */
function ouvrirEncart(titre, lignes) {
  const encart = $('tj');
  const boutons = lignes.map(
    ({ p, texte }) =>
      `<button data-id="${p.id}"><span><b>${nomComplet(p)}</b>${esc(texte)}</span>${etoile(p)}</button>`,
  );
  encart.innerHTML = `<header><h3>${esc(titre)}</h3><button aria-label="Fermer">×</button></header><div class="grp">${boutons.join('')}</div>`;
  encart.hidden = false;
  encart.scrollTop = 0;
  encart.querySelector('header button').addEventListener('click', () => {
    fermerEncart();
    dessiner();
  });
}

const ne = (/** @type {Personne} */ { fiche }) => (fiche.sexe === 'F' ? 'née' : 'né');
const mort = (/** @type {Personne} */ { fiche }) => (fiche.sexe === 'F' ? 'morte' : 'mort');

/** Date et lieu. @param {string} [date] @param {string} [lieu] */
const quand = (date, lieu) => [date, nomDuLieu(lieu)].filter(Boolean).join(', ');
const naissance = (/** @type {Personne} */ { fiche }) =>
  quand(fiche.naissance, fiche.lieuNaissance);

/** @param {import('./carte-donnees.js').Trajet} trajet */
function raconter({ personne: p, vers }) {
  const debut = `${ne(p)} ${naissance(p)}`;
  if (!carte.naissances) {
    return `${debut}, ${mort(p)} ${quand(p.fiche.deces, p.fiche.lieuDeces)}`;
  }
  const fille = vers.fiche.sexe === 'F';
  const direct = fille ? 'Sa fille' : 'Son fils';
  const lointain = fille ? 'Sa descendante' : 'Son descendant';
  return `${debut}. ${vers === p.enfant ? direct : lointain} ${prenom(vers)} : ${naissance(vers)}`;
}

/** @param {import('./carte-dessin.js').Trait} trait */
function detaillerTrait({ titre, trajets }) {
  carte.titreOuvert = titre;
  const parDate = trajets.toSorted((a, b) => a.annee - b.annee);
  ouvrirEncart(
    titre,
    parDate.map((trajet) => ({ p: trajet.personne, texte: raconter(trajet) })),
  );
  dessiner();
}

/** @param {Point} point */
function detaillerPoint({ nom, personnes }) {
  carte.titreOuvert = '';
  const inconnue = 'à une date inconnue';
  ouvrirEncart(
    nom,
    personnes.map((p) => ({
      p,
      texte: carte.naissances
        ? `${ne(p)} ${p.fiche.naissance || inconnue}`
        : `${mort(p)} ${p.fiche.deces || inconnue}`,
    })),
  );
}

// ---------- Curseur d'époque

function arreterLecture() {
  clearInterval(lecture);
  lecture = 0;
}

function reglerCurseur() {
  const annees = [...carte.trajets.map(({ annee }) => annee), ...carte.concernees.map(carte.annee)];
  const curseur = $('epo');
  curseur.min = Math.floor(Math.min(...annees) / 10) * 10;
  curseur.max = Math.ceil(Math.max(...annees) / 10) * 10;
  curseur.value = curseur.max;
}

const estAuBout = () => Number($('epo').value) >= Number($('epo').max);

const ICONE_PAUSE = 'M7 5h4v14H7zM13 5h4v14h-4z';
const ICONE_LECTURE =
  'M8 5.500v13a1 1 0 0 0 1.500.9l10-6.500a1 1 0 0 0 0-1.800l-10-6.500A1 1 0 0 0 8 5.500Z';

function decrireCurseur() {
  const texte = estAuBout() ? 'Toutes les époques' : `Jusqu’en ${$('epo').value}`;
  $('epl').textContent = texte;
  $('epo').setAttribute('aria-valuetext', texte);
  $('jeu')
    .querySelector('path')
    .setAttribute('d', lecture ? ICONE_PAUSE : ICONE_LECTURE);
}

function basculerLecture() {
  if (lecture) {
    arreterLecture();
    decrireCurseur();
    return;
  }
  const curseur = $('epo');
  if (estAuBout()) curseur.value = curseur.min;
  fermerEncart();
  lecture = setInterval(() => {
    curseur.value = Number(curseur.value) + PAS_EPOQUE;
    if (estAuBout()) arreterLecture();
    decrireCurseur();
    dessiner();
  }, DUREE_EPOQUE);
  decrireCurseur();
  dessiner();
}

// ---------- Gestes et boutons

export function initialiserCarte() {
  brancherGestes($('map'), $('cw'));
  $('zp').addEventListener('click', () => aller(zoomer(0.4)));
  $('zm').addEventListener('click', () => aller(zoomer(2.5)));
  $('rg').addEventListener('click', (/** @type {any} */ e) => {
    const bouton = e.target.closest('[data-r]');
    if (bouton) aller(cadrerRegion(bouton.dataset.r));
  });
  $('cl').addEventListener('click', (/** @type {any} */ e) => {
    const bouton = e.target.closest('[data-l]');
    if (!bouton) return;
    aller(cadrerPoints([carte.points[bouton.dataset.l]]));
    if (!grandEcran.matches) $('cw').scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  $('jeu').addEventListener('click', basculerLecture);
  $('epo').addEventListener('input', () => {
    arreterLecture();
    decrireCurseur();
    dessiner();
  });
}

/** Ouvre le trajet ou le lieu touché. @param {Element} cible */
function ouvrir(cible) {
  const trait = /** @type {SVGElement} */ (cible.closest('.a'));
  if (trait) {
    detaillerTrait(carte.dessin.traits[Number(trait.dataset.t)]);
    return;
  }
  const groupe = /** @type {SVGElement} */ (cible.closest('.m'));
  if (!groupe) return;
  const { lieux } = carte.dessin.groupes[Number(groupe.dataset.g)];
  if (lieux.length > 1) {
    fermerEncart();
    aller(cadrerPoints(lieux));
  } else detaillerPoint(lieux[0]);
}

/** Navigation libre : molette, pincement, glisser, double-clic. @param {SVGSVGElement} svg @param {HTMLElement} zone */
function brancherGestes(svg, zone) {
  /** Doigts posés, ou souris enfoncée. Positions de 0 à 1. @type {Map<number, { x: number, y: number }>} */
  const pointeurs = new Map();
  let depart = { cadre, points: [...pointeurs.values()] };
  let aBouge = false;

  const position = (/** @type {{ clientX: number, clientY: number }} */ e) => {
    const { left, top, width, height } = svg.getBoundingClientRect();
    return { x: (e.clientX - left) / width, y: (e.clientY - top) / height };
  };
  const estTouteVue = () => cadre[2] >= carte.tout[2] * 0.99;
  const ecart = (
    /** @type {{ x: number, y: number }} */ a,
    /** @type {{ x: number, y: number }} */ b,
  ) => Math.hypot((a.x - b.x) * carte.largeur, (a.y - b.y) * carte.hauteur);

  const commencer = () => {
    depart = { cadre: [...cadre], points: [...pointeurs.values()] };
  };
  const toucher = () => {
    if (!pointeurs.size) aBouge = false;
  };
  const poser = (/** @type {any} */ e) => {
    if (e.button) return;
    toucher();
    pointeurs.set(e.pointerId, position(e));
    commencer();
  };
  const bouger = (/** @type {any} */ e) => {
    if (!pointeurs.has(e.pointerId)) return;
    pointeurs.set(e.pointerId, position(e));
    const [a, b] = pointeurs.values();
    const [a0, b0] = depart.points;
    const [x, y, l, h] = depart.cadre;
    if (pointeurs.size === 1) {
      if ((!aBouge && ecart(a, a0) < 6) || estTouteVue()) return;
      if (!aBouge) {
        aBouge = true;
        svg.setPointerCapture(e.pointerId);
        svg.classList.add('tire');
      }
      poserCadre(borner([x - (a.x - a0.x) * l, y - (a.y - a0.y) * h, l, h]));
    } else if (pointeurs.size === 2 && depart.points.length === 2) {
      aBouge = true;
      const largeur = limiterLargeur((l * (ecart(a0, b0) || 1)) / (ecart(a, b) || 1));
      const hauteur = largeur / carte.rapport;
      // Le point entre les deux doigts reste sous les doigts
      const gauche = x + ((a0.x + b0.x) / 2) * l - ((a.x + b.x) / 2) * largeur;
      const haut = y + ((a0.y + b0.y) / 2) * h - ((a.y + b.y) / 2) * hauteur;
      poserCadre(borner([gauche, haut, largeur, hauteur]));
    }
  };
  const lever = (/** @type {any} */ e) => {
    if (!pointeurs.delete(e.pointerId)) return;
    if (pointeurs.size) commencer();
    else svg.classList.remove('tire');
  };

  suivreGestes(svg, zone, { toucher, poser, bouger, lever }, () => !estTouteVue());
  svg.addEventListener(
    'wheel',
    (e) => {
      if (!moletteZoome(e, zone)) return;
      const facteur = Math.exp(forceMolette(e));
      if (facteur > 1 && estTouteVue()) return;
      poserCadre(zoomer(facteur, position(e)));
    },
    { passive: false },
  );
  svg.addEventListener('dblclick', (e) => {
    const surPoint = /** @type {Element} */ (e.target).closest('.m');
    if (!surPoint) aller(zoomer(0.45, position(e)));
  });
  svg.addEventListener('click', (e) => {
    // Relâcher la souris après un déplacement n'ouvre rien
    if (aBouge) aBouge = false;
    else ouvrir(/** @type {Element} */ (e.target));
  });
  svg.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    ouvrir(/** @type {Element} */ (e.target));
  });
}
