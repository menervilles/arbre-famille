// Noms et étoiles de l'éventail. Ils sont recalculés à chaque zoom, pour rester lisibles et dans leur case.
//
// Un nom s'écrit de deux façons : « en rayon », du centre vers le bord, ou « en courbe », le long de l'anneau.
// Sur ordinateur, la largeur des textes est estimée. Sur téléphone, où la place manque, elle est mesurée.
import { $, esc } from './dom.js';
import { lignee, personnesAffichees } from './donnees.js';
import { etat } from './etat.js';
import {
  angleVisible,
  cadreVisible,
  degres,
  dessin,
  estTelephone,
  point,
  pointZoome,
  radians,
  zoom,
} from './eventail-repere.js';
import { anneeDe, estATrouver, initiales, premierPrenom, separerNom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {ReturnType<typeof cadreVisible>} Cadre */

const POLICE = '"Roboto Flex",Roboto,system-ui,sans-serif';
const TAILLE_MAXI = 15;
const TAILLE_MAXI_TELEPHONE = 13;
const INTERLIGNE = 1.1;

/** Écrit tous les noms, et place toutes les étoiles. */
export function ecrireTextes() {
  const cadre = cadreVisible();
  const ecrire = estTelephone()
    ? preparerTelephone(cadre)
    : (/** @type {Personne} */ p) => ecrireOrdinateur(p, cadre);
  const courbes = personnesAffichees().flatMap((p) => (p.texte && ecrire(p)) || []);
  $('arcs').innerHTML = courbes.join('');
}

// ---------- Outils communs

/** Dimensions d'une case à l'écran, et milieu de la case. @param {Personne} p */
function mesurer({ secteur, generation }) {
  const { r0, r1, t0, t1 } = secteur;
  const rayon = generation ? (r0 + r1) / 2 : r1 * 0.42;
  return {
    rayon,
    longueur: radians(t0 - t1) * rayon * zoom.k,
    epaisseur: (r1 - r0) * zoom.k,
    angle: radians((t0 + t1) / 2),
  };
}

/** La case est-elle entièrement hors de la scène ? @param {ReturnType<typeof mesurer>} mesures @param {Cadre} cadre */
function estHorsCadre({ rayon, longueur, epaisseur, angle }, cadre) {
  const { x, y } = pointZoome(rayon, angle);
  const marge = Math.max(longueur, epaisseur) / 2 + 12;
  return (
    x + marge < cadre.gauche ||
    x - marge > cadre.droite ||
    y + marge < cadre.haut - 10 ||
    y - marge > dessin.cy + 4
  );
}

/** @param {Personne} p */
function effacerNom({ texte }) {
  if (texte.firstChild) texte.textContent = '';
}

/** @param {Personne} p @param {boolean} visible */
function montrerEtoile({ etoile }, visible) {
  if (etoile) etoile.style.display = visible ? '' : 'none';
}

/** @param {Personne} p @param {number} rayon @param {number} angle @param {number} taille à l'écran */
function placerEtoile({ etoile }, rayon, angle, taille) {
  const { x, y } = point(rayon, angle);
  etoile.setAttribute(
    'transform',
    `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(taille / 20 / zoom.k).toFixed(4)})`,
  );
}

/**
 * Ligne invisible sur laquelle un texte courbe est posé.
 * @param {string} id
 * @param {number} rayon
 * @param {number} angle milieu, en radians
 * @param {number} ouverture de chaque côté, en radians
 * @param {number} decimales
 */
function courbe(id, rayon, angle, ouverture, decimales) {
  const bout = (/** @type {number} */ a) => {
    const { x, y } = point(rayon, a);
    return `${x.toFixed(decimales)} ${y.toFixed(decimales)}`;
  };
  const r = rayon.toFixed(decimales);
  return `<path id="${id}" d="M${bout(angle + ouverture)}A${r} ${r} 0 0 1 ${bout(angle - ouverture)}"/>`;
}

/** @param {string} id @param {string} texte @param {string} [style] */
const texteCourbe = (id, texte, style = '') =>
  `<textPath href="#${id}" startOffset="50%"${style}>${esc(texte)}</textPath>`;

// ---------- Ordinateur

/** Largeur estimée d'un texte : les majuscules sont plus larges. @param {string} texte @param {number} taille */
const largeurEstimee = (texte, taille) =>
  texte.length * taille * (texte === texte.toUpperCase() ? 0.72 : 0.58);

/** @param {string[]} lignes @param {number} taille */
const largeurMaxi = (lignes, taille) =>
  Math.max(...lignes.map((ligne) => largeurEstimee(ligne, taille)));

/** Plus grande taille qui tient dans la place donnée. @param {string[]} lignes @param {number} largeur @param {number} hauteur */
function tailleQuiTient(lignes, largeur, hauteur) {
  const taille = Math.min(TAILLE_MAXI, (hauteur - 3) / (lignes.length * 1.12));
  const occupee = largeurMaxi(lignes, taille);
  return occupee > largeur ? taille * (largeur / occupee) : taille;
}

/**
 * Nom choisi pour une case, et sa place.
 * @typedef {object} Nom
 * @property {string[]} lignes
 * @property {number} taille à l'écran
 * @property {number} angle en degrés
 * @property {number} descente vers le centre, pour passer sous l'étoile
 * @property {number} tailleEtoile
 * @property {number} placeEtoile longueur gardée pour l'étoile, au bout du nom
 */

/** @param {Personne} p @param {Cadre} cadre @returns {string[] | undefined} courbes à ajouter au dessin */
function ecrireOrdinateur(p, cadre) {
  const mesures = mesurer(p);
  if (p.generation && estHorsCadre(mesures, cadre)) {
    effacerNom(p);
    montrerEtoile(p, false);
    return undefined;
  }
  const enRayon = mesures.longueur <= mesures.epaisseur * 1.05;
  // Dans une case assez large, l'étoile va dans le coin et laisse toute la longueur au nom
  const etoileAuCoin = enRayon && p.generation > 0 && p.histoires > 0 && mesures.longueur >= 30;
  const nom = choisirNom(p, mesures, cadre, enRayon, etoileAuCoin);
  if (p.histoires) placerEtoileOrdinateur(p, mesures, cadre, enRayon, etoileAuCoin, nom);

  const k = zoom.k;
  const taille = nom.taille / k;
  const centre = (nom.lignes.length - 1) / 2;
  p.texte.setAttribute('font-size', taille.toFixed(2));
  // Le nom du centre, et « ? », restent droits
  const estCourbe = !enRayon && p.generation > 0 && !estATrouver(p);
  if (estCourbe) {
    p.texte.removeAttribute('transform');
    const courbes = nom.lignes.map((ligne, i) => {
      const rayon =
        mesures.rayon - nom.descente + (centre - i) * taille * INTERLIGNE - taille * 0.35;
      const ouverture = ((largeurEstimee(ligne, nom.taille) / k) * 0.8) / rayon;
      return courbe(`c${p.id}-${i}`, rayon, radians(nom.angle), ouverture, 2);
    });
    p.texte.innerHTML = nom.lignes.map((ligne, i) => texteCourbe(`c${p.id}-${i}`, ligne)).join('');
    return courbes;
  }
  const { x, y } = point(mesures.rayon - nom.placeEtoile / 2 / k, radians(nom.angle));
  const rotation =
    !p.generation || estATrouver(p) ? 0 : nom.angle <= 90 ? -nom.angle : 180 - nom.angle;
  p.texte.setAttribute(
    'transform',
    `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotation.toFixed(1)})`,
  );
  p.texte.innerHTML = nom.lignes
    .map((ligne, i) => {
      const dy = (i - centre) * taille * INTERLIGNE + taille * 0.35;
      return `<tspan x="0" y="${dy.toFixed(2)}">${esc(ligne)}</tspan>`;
    })
    .join('');
  return undefined;
}

/**
 * Cherche la façon la plus complète d'écrire le nom, du nom entier aux initiales.
 * @param {Personne} p
 * @param {ReturnType<typeof mesurer>} mesures
 * @param {Cadre} cadre
 * @param {boolean} enRayon
 * @param {boolean} etoileAuCoin
 * @returns {Nom}
 */
function choisirNom(p, { rayon, longueur, epaisseur }, cadre, enRayon, etoileAuCoin) {
  const { secteur } = p;
  const petitCote = Math.min(longueur, epaisseur);
  const tailleEtoile = p.histoires
    ? Math.min(17, longueur - 3, epaisseur * 0.42, etoileAuCoin ? longueur * 0.36 : 99)
    : 0;
  /** @type {Nom} */
  const nom = {
    lignes: [],
    taille: TAILLE_MAXI,
    angle: (secteur.t0 + secteur.t1) / 2,
    descente: 0,
    tailleEtoile,
    placeEtoile: tailleEtoile > 5 && enRayon && !etoileAuCoin ? tailleEtoile + 3 : 0,
  };
  if (estATrouver(p)) {
    if (petitCote >= 15) nom.lignes = ['?'];
    return nom;
  }
  const [tousPrenoms, famille] = separerNom(p);
  if (!p.generation) {
    const place = secteur.r1 * zoom.k * 1.7;
    const entier = largeurEstimee(p.nom, TAILLE_MAXI) <= place;
    nom.lignes = [entier ? p.nom : tousPrenoms.split(' ')[0]];
    nom.taille = Math.min(
      TAILLE_MAXI,
      (TAILLE_MAXI * place) / largeurEstimee(nom.lignes[0], TAILLE_MAXI),
    );
    return nom;
  }

  const hauteur = enRayon ? longueur : epaisseur;
  const [v0, v1] = enRayon ? [secteur.t0, secteur.t1] : angleVisible(secteur, rayon, cadre);
  const arcVisible = radians(v0 - v1) * rayon * zoom.k;
  /** Décalage en degrés, pour une distance à l'écran. @param {number} distance */
  const enDegres = (distance) => degres(distance / (rayon * zoom.k));
  let largeur = enRayon ? epaisseur - 8 - nom.placeEtoile : arcVisible * 0.94 - 10;
  if (!enRayon) {
    nom.angle = (v0 + v1) / 2;
    if (tailleEtoile) largeur -= tailleEtoile + 6;
  }
  const tropLong = largeurEstimee(tousPrenoms, TAILLE_MAXI) > largeur;
  const prenoms = tropLong ? tousPrenoms.split(' ')[0] : tousPrenoms;
  const court = prenoms || famille;
  nom.lignes = hauteur > 34 && famille ? [prenoms, famille] : [court];
  nom.taille = tailleQuiTient(nom.lignes, largeur, hauteur);
  if (nom.taille < 8.5 && nom.lignes.length > 1) {
    nom.lignes = [court];
    nom.taille = tailleQuiTient(nom.lignes, largeur, hauteur);
  }
  // Nom trop long : prénom simple, puis étoile plus petite, pour garder un nom lisible
  if (nom.taille < 8.5 && enRayon) {
    nom.lignes = [premierPrenom(court)];
    if (nom.placeEtoile > 12) {
      nom.tailleEtoile = 9;
      largeur += nom.placeEtoile - 11;
      nom.placeEtoile = 11;
    }
    nom.taille = tailleQuiTient(nom.lignes, largeur, hauteur);
  }
  // Dernier recours dans une case assez grande : le prénom sous l'étoile, sinon abrégé, sinon les initiales
  if (nom.taille < 8) {
    const place = enRayon ? epaisseur - (8 + nom.placeEtoile) : arcVisible * 0.94 - 10;
    nom.lignes = [];
    if (petitCote >= 18 && place >= 15) {
      abreger(nom, p, premierPrenom(court) || '', place, hauteur);
      if (!enRayon && nom.tailleEtoile && nom.lignes.length) {
        nom.angle = (v0 + v1) / 2;
        nom.descente = (epaisseur * 0.14) / zoom.k;
      }
    }
  }
  // Le nom s'écarte un peu pour laisser la place à l'étoile
  if (nom.lignes.length && nom.tailleEtoile) {
    const demi = (largeurMaxi(nom.lignes, nom.taille) * 0.9) / 2;
    if (!enRayon && !nom.descente && demi + nom.tailleEtoile + 10 > arcVisible / 2) {
      nom.angle -= enDegres((nom.tailleEtoile + 6) / 2);
    }
    if (etoileAuCoin) nom.angle -= enDegres(nom.tailleEtoile * 0.45);
  }
  return nom;
}

/** @param {Nom} nom à compléter @param {Personne} p @param {string} prenom @param {number} place @param {number} hauteur */
function abreger(nom, p, prenom, place, hauteur) {
  const maxi = Math.min(TAILLE_MAXI, hauteur * 0.42);
  nom.taille = Math.min(maxi, place / (prenom.length * 0.58));
  if (nom.taille >= 8) {
    nom.lignes = [prenom];
    return;
  }
  nom.taille = Math.min(maxi, 8.5);
  if (nom.taille < 7.5) return;
  const lettres = Math.floor(place / (nom.taille * 0.58)) - 1;
  nom.lignes = [lettres >= 4 ? `${prenom.slice(0, lettres)}.` : initiales(p)];
}

/**
 * L'étoile se pose au bord extérieur : dans le coin pour un nom courbe, au bout du nom pour un nom en rayon.
 * @param {Personne} p
 * @param {ReturnType<typeof mesurer>} mesures
 * @param {Cadre} cadre
 * @param {boolean} enRayon
 * @param {boolean} auCoin
 * @param {Nom} nom
 */
function placerEtoileOrdinateur(p, { longueur }, cadre, enRayon, auCoin, nom) {
  const { secteur } = p;
  const taille = Math.max(3.5, nom.tailleEtoile);
  montrerEtoile(p, longueur >= 4);
  if (!p.generation) {
    placerEtoile(p, secteur.r1 * 0.8, radians(90), taille);
    return;
  }
  const auBord = !enRayon || auCoin;
  const rayon = secteur.r1 - (taille / 2 + (auBord ? 6 : 5)) / zoom.k;
  let angle = (secteur.t0 + secteur.t1) / 2;
  if (auBord) {
    const debut = auCoin ? secteur.t0 : angleVisible(secteur, rayon, cadre)[0];
    angle = debut - degres((taille / 2 + (auCoin ? 5 : 8)) / (rayon * zoom.k));
  }
  placerEtoile(p, rayon, radians(angle), taille);
}

// ---------- Téléphone
// Chaque case s'adapte à sa taille : prénom, puis nom, puis années quand on zoome.
// Un nom n'est jamais coupé ni écrit trop petit : s'il ne tient pas, la case reste vide jusqu'au prochain zoom.

const regle = document.createElement('canvas').getContext('2d');
/** Largeurs déjà mesurées, pour une taille de 1. @type {Map<string, number>} */
const largeurs = new Map();

/** À appeler quand la police arrive : les largeurs d'avant étaient celles d'une autre police. */
export const oublierLargeurs = () => largeurs.clear();

/** @param {string} texte */
function largeurMesuree(texte) {
  if (!largeurs.has(texte)) {
    regle.font = `650 100px ${POLICE}`;
    largeurs.set(texte, regle.measureText(texte).width / 100);
  }
  return largeurs.get(texte);
}

/** La troisième ligne, celle des années, est un peu plus petite. @param {number} i */
const proportion = (i) => (i === 2 ? 0.86 : 1);

/** @param {string[]} lignes */
const hauteurLignes = (lignes) =>
  lignes.reduce((somme, _, i) => somme + INTERLIGNE * proportion(i), 0);

/** @param {Personne} p */
function annees(p) {
  if (p.fiche.masque || estATrouver(p)) return '';
  const naissance = anneeDe(p.fiche.naissance);
  const deces = anneeDe(p.fiche.deces);
  if (naissance && deces) return `${naissance} – ${deces}`;
  if (naissance) return (p.fiche.sexe === 'F' ? 'née ' : 'né ') + naissance;
  return deces ? `† ${deces}` : '';
}

/** Textes possibles, du plus complet au plus court. @param {Personne} p @returns {string[][]} */
function textesPossibles(p) {
  if (estATrouver(p)) return [['?']];
  const [prenoms, famille] = separerNom(p);
  const simple = premierPrenom(prenoms) || prenoms;
  if (!p.generation) return [[p.nom], [simple]];
  const dates = annees(p);
  const choix = [];
  if (famille && dates) choix.push([prenoms, famille, dates], [simple, famille, dates]);
  if (famille) choix.push([prenoms, famille], [simple, famille]);
  choix.push([prenoms || famille], [simple || famille]);
  return choix;
}

/** Mesures d'une case de téléphone, une fois enlevés les bords. @param {Personne} p @param {Cadre} cadre */
function mesurerCase(p, cadre) {
  const mesures = mesurer(p);
  const { longueur, epaisseur, rayon } = mesures;
  const k = zoom.k;
  // Mêmes calculs que dans dessinerEventail() : espace entre deux cases, et rayon des coins
  const vide = Math.min(2, (longueur / k) * 0.09) * k;
  const coin = Math.min(9, dessin.anneau * 0.13, (longueur / k) * 0.26) * k;
  const [v0, v1] = p.generation
    ? angleVisible(p.secteur, rayon, cadre)
    : [p.secteur.t0, p.secteur.t1];
  return {
    ...mesures,
    vide,
    coin,
    v0,
    v1,
    longueurUtile: longueur - 2 * vide,
    epaisseurUtile: epaisseur - 2 * vide,
    longueurVisible: radians(v0 - v1) * rayon * k - 2 * vide,
  };
}

/** @typedef {ReturnType<typeof mesurerCase>} Case */
/** @typedef {{ taille: number, recul: number }} Essai recul : ce que le nom cède à l'étoile */

/**
 * Taille d'un texte dans une case, avec une étoile de cette taille dans le coin.
 * @param {Personne} p
 * @param {Case} c
 * @param {string[]} lignes
 * @param {boolean} enRayon
 * @param {number} tailleEtoile
 * @param {number} [bords] place laissée aux deux bouts du nom
 * @returns {Essai}
 */
function essayer(p, c, lignes, enRayon, tailleEtoile, bords = 6) {
  const hauteur = hauteurLignes(lignes);
  const largeur = Math.max(...lignes.map((l, i) => largeurMesuree(l) * proportion(i)));
  const k = zoom.k;
  if (!p.generation) {
    const taille = Math.min(TAILLE_MAXI_TELEPHONE, (p.secteur.r1 * k * 1.4) / largeur);
    return { taille, recul: 0 };
  }
  const rayon = c.rayon * k;
  const placeHauteur = enRayon ? c.longueurUtile : c.epaisseurUtile;
  const placeLargeur = (enRayon ? c.epaisseurUtile : c.longueurVisible) - bords;
  let taille = Math.min(
    TAILLE_MAXI_TELEPHONE,
    (placeHauteur - (estATrouver(p) ? 1 : 4)) / hauteur,
    placeLargeur / largeur,
  );
  // En rayon, la case se resserre vers le centre ; en courbe, la ligne du bas est plus courte
  if (enRayon) {
    const resserre = ((rayon - (largeur * taille) / 2) / rayon) * c.longueur;
    taille = Math.min(taille, (resserre - 2 * c.vide - 2) / hauteur);
  } else {
    taille = Math.min(taille, (placeLargeur * (1 - (hauteur * taille) / 3 / rayon)) / largeur);
  }
  if (!tailleEtoile) return { taille, recul: 0 };
  const coin = tailleEtoile + 3.5 + c.coin * 0.3;
  // En rayon, l'étoile suit le bord visible de la case, mais le nom reste au milieu de la case entière
  const coupe = enRayon ? radians(p.secteur.t0 - c.v0) * rayon : 0;
  const auDessus = placeHauteur / 2 - coupe - (hauteur * taille) / 2;
  const auBout = (placeLargeur + bords - largeur * taille) / 2;
  if (auDessus >= coin || auBout >= coin + 1) return { taille, recul: 0 };
  taille = Math.min(taille, (placeLargeur - coin) / largeur);
  const recul = Math.max(0, coin + 1 - (placeLargeur + bords - largeur * taille) / 2);
  return { taille, recul };
}

/** Sens d'écriture à essayer, le meilleur d'abord. true : en rayon. @param {Personne} p @param {Case} c */
function sensPossibles(p, { longueurUtile, epaisseurUtile }) {
  if (!p.generation || longueurUtile < epaisseurUtile * 0.75) return [true];
  if (longueurUtile > epaisseurUtile * 1.5) return [false];
  return longueurUtile > epaisseurUtile ? [false, true] : [true, false];
}

/**
 * Premier texte assez grand pour être lu. L'étoile rapetisse, puis disparaît, si elle prend trop de place.
 * @param {Personne} p
 * @param {Case} c
 * @param {boolean} indispensable un nom dans tous les cas, quitte à l'écrire un peu plus petit
 */
function choisirTexte(p, c, indispensable) {
  const tailleMini = estATrouver(p) || !p.generation ? 7 : 9;
  const choix = textesPossibles(p);
  const sens = sensPossibles(p, c);
  let etoile = p.histoires ? Math.min(9, c.longueurUtile * 0.6, c.epaisseurUtile * 0.34) : 0;
  if (etoile < 4) etoile = 0;
  for (const tailleEtoile of etoile ? [etoile, Math.min(etoile, 6), 0] : [0]) {
    for (const lignes of choix) {
      for (const enRayon of sens) {
        const essai = essayer(p, c, lignes, enRayon, tailleEtoile);
        if (essai.taille >= tailleMini) {
          return { nom: { lignes, enRayon, ...essai }, tailleEtoile };
        }
      }
    }
  }
  if (indispensable && p.generation && !estATrouver(p)) {
    const lignes = choix.at(-1);
    const rayon = essayer(p, c, lignes, true, 0, 4);
    const arc = essayer(p, c, lignes, false, 0, 4);
    const enRayon = rayon.taille >= arc.taille;
    const essai = enRayon ? rayon : arc;
    if (essai.taille >= 7) return { nom: { lignes, enRayon, ...essai }, tailleEtoile: 0 };
  }
  return { nom: null, tailleEtoile: etoile };
}

/** @param {Cadre} cadre @returns {(p: Personne) => string[] | undefined} */
function preparerTelephone(cadre) {
  // Personne choisie et ses parents, et les parents du centre : toujours un nom
  const choisis = etat.choisie.generation ? lignee() : new Set();
  if (etat.choisie.generation) etat.choisie.parents.forEach((parent) => choisis.add(parent));

  return (p) => {
    if (p.generation && estHorsCadre(mesurer(p), cadre)) {
      effacerNom(p);
      montrerEtoile(p, false);
      return undefined;
    }
    const c = mesurerCase(p, cadre);
    const { nom, tailleEtoile } = choisirTexte(p, c, choisis.has(p) || p.generation === 1);
    if (p.etoile) placerEtoileTelephone(p, c, nom, tailleEtoile);
    if (!nom) {
      effacerNom(p);
      return undefined;
    }
    return ecrireTelephone(p, c, nom);
  };
}

/** @param {Personne} p @param {Case} c @param {{ enRayon: boolean } | null} nom @param {number} taille */
function placerEtoileTelephone(p, c, nom, taille) {
  const { secteur, generation } = p;
  const k = zoom.k;
  const marge = c.vide + taille / 2 + 2 + c.coin * 0.3;
  const enRayon = nom ? nom.enRayon : c.longueurUtile < c.epaisseurUtile;
  const mince = enRayon && c.longueurUtile < 2 * (taille + 3 + c.coin * 0.3);
  const assezGrande = nom || Math.min(c.longueurUtile, c.epaisseurUtile) > 12;
  const tientDeCote = radians(c.v0 - secteur.t1) * secteur.r1 * k > 2 * marge;
  const visible = taille >= 4 && assezGrande && (mince || !generation || tientDeCote);
  montrerEtoile(p, visible);
  if (!visible) return;
  const rayon = generation ? secteur.r1 - marge / k : secteur.r1 * 0.8;
  const angle = !generation ? Math.PI / 2 : mince ? c.angle : radians(c.v0) - marge / (rayon * k);
  placerEtoile(p, rayon, angle, taille);
}

/**
 * @param {Personne} p
 * @param {Case} c
 * @param {{ lignes: string[], enRayon: boolean } & Essai} nom
 * @returns {string[] | undefined}
 */
function ecrireTelephone(p, c, { lignes, enRayon, ...essai }) {
  const k = zoom.k;
  const taille = essai.taille / k;
  let haut = (-hauteurLignes(lignes) * taille) / 2;
  const hauteurs = lignes.map((_, i) => {
    const ligne = INTERLIGNE * proportion(i) * taille;
    const y = haut + ligne / 2 + taille * proportion(i) * 0.35;
    haut += ligne;
    return y;
  });
  const style = (/** @type {number} */ i) =>
    i === 2 ? ` font-size="${(taille * 0.86).toFixed(3)}" font-weight="450"` : '';
  p.texte.setAttribute('font-size', taille.toFixed(3));

  if (!enRayon) {
    const angle = radians((c.v0 + c.v1) / 2) - essai.recul / (c.rayon * k);
    p.texte.removeAttribute('transform');
    p.texte.innerHTML = lignes
      .map((ligne, i) => texteCourbe(`c${p.id}-${i}`, ligne, style(i)))
      .join('');
    return lignes.map((ligne, i) => {
      const rayon = c.rayon - hauteurs[i];
      const ouverture = (largeurMesuree(ligne) * proportion(i) * taille * 0.7) / rayon;
      return courbe(`c${p.id}-${i}`, rayon, angle, ouverture, 3);
    });
  }
  const angle = p.generation ? c.angle : Math.PI / 2;
  const { x, y } = point(c.rayon - essai.recul / k, angle);
  const d = degres(angle);
  const rotation = !p.generation ? 0 : d <= 90 ? -d : 180 - d;
  p.texte.setAttribute(
    'transform',
    `translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${rotation.toFixed(2)})`,
  );
  p.texte.innerHTML = lignes
    .map((l, i) => `<tspan x="0" y="${hauteurs[i].toFixed(3)}"${style(i)}>${esc(l)}</tspan>`)
    .join('');
  return undefined;
}
