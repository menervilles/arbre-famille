// Données de la carte : lieux.json donne les coordonnées, carte.json les contours.
// Ici, on calcule qui est né ou mort où, et les trajets d'un lieu à l'autre.
import { lignee, personnesAffichees } from './donnees.js';
import { etat } from './etat.js';
import { anneeDe, estATrouver } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {'lieuNaissance' | 'lieuDeces'} Champ */
/** @typedef {'france' | 'guadeloupe' | 'martinique' | 'monde'} Region */
/** @typedef {{ nom: string, court: string, region: Region, commune: string, x: number, y: number }} Lieu */
/** @typedef {Lieu & { personnes: Personne[] }} Point */

/**
 * Trajet d'une personne. `vers` est l'enfant ou le descendant rejoint, ou elle-même côté décès.
 * @typedef {{ depart: Lieu, arrivee: Lieu, personne: Personne, vers: Personne, annee: number }} Trajet
 */

/** @typedef {ReturnType<typeof calculer>} DonneesCarte */

/** Contenu de lieux.json et de carte.json, vide tant qu'ils ne sont pas chargés. */
export const fonds = {
  /** @type {Record<string, { nom: string, court?: string, carte: Region, commune: string, lon?: number, lat?: number }> | null} */
  lieux: null,
  /** @type {any} */
  contours: null,
};

const ATTENTE_AVANT_ESSAI = 1200;

/** Charge les deux fichiers, avec un second essai si la connexion a sauté. @returns {Promise<void>} */
export async function chargerFonds(essaisRestants = 1) {
  const charger = async (/** @type {string} */ adresse) => {
    const reponse = await fetch(adresse, { cache: 'no-cache' });
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    return reponse.json();
  };
  try {
    [fonds.lieux, fonds.contours] = await Promise.all(['lieux.json', 'carte.json'].map(charger));
  } catch (erreur) {
    if (!essaisRestants) throw erreur;
    await new Promise((suite) => setTimeout(suite, ATTENTE_AVANT_ESSAI));
    await chargerFonds(essaisRestants - 1);
  }
}

/**
 * Projection de Mercator, la même que dans carte.json : degrés × 100, vers le bas pour le sud.
 * @param {number} longitude
 * @param {number} latitude
 */
export const projeter = (longitude, latitude) => ({
  x: longitude * 100,
  y: (-Math.log(Math.tan(Math.PI / 4 + (latitude * Math.PI) / 360)) * 18000) / Math.PI,
});

/** Nom actuel d'un lieu écrit dans une fiche. @param {string} [lieu] */
export const nomDuLieu = (lieu) => fonds.lieux[lieu]?.nom || lieu;

/** Lieu d'une fiche sur la carte, ou null sans coordonnées. @param {Personne} p @param {Champ} champ @returns {Lieu | null} */
function situer(p, champ) {
  const lieu = fonds.lieux[p.fiche[champ]];
  if (lieu?.lon == null) return null;
  return {
    nom: lieu.nom,
    court: lieu.court || lieu.nom,
    region: lieu.carte,
    commune: lieu.commune,
    ...projeter(lieu.lon, lieu.lat),
  };
}

/**
 * Année de naissance, ou à défaut une estimation : 30 ans avant son enfant. Sert seulement au curseur d'époque.
 * @param {Personne} p
 * @returns {number}
 */
function anneeNaissance(p) {
  p.annee ??= anneeDe(p.fiche.naissance) || (p.enfant ? anneeNaissance(p.enfant) - 30 : 1980);
  return p.annee;
}

/** @param {Personne} p */
const anneeDeces = (p) => anneeDe(p.fiche.deces) || anneeNaissance(p) + 60;

/** Lieux, trajets et personnes sans lieu, pour les naissances ou les décès. @param {Champ} champ */
export function calculer(champ) {
  const naissances = champ === 'lieuNaissance';
  const uniques = personnesAffichees().filter((p) => !p.doublon);
  const concernees = uniques.filter((p) => !estATrouver(p) && !p.fiche.masque);
  const annee = naissances ? anneeNaissance : anneeDeces;

  /** @type {Map<string, Point>} */
  const points = new Map();
  /** Lieux sans coordonnées, cités seulement dans la liste. @type {Map<string, Personne[]>} */
  const sansPoint = new Map();
  let lieuxInconnus = 0;
  for (const p of concernees) {
    if (!naissances && !p.fiche.deces && !p.fiche.lieuDeces) continue;
    if (!p.fiche[champ]) {
      lieuxInconnus++;
      continue;
    }
    const lieu = situer(p, champ);
    if (lieu) {
      if (!points.has(lieu.nom)) points.set(lieu.nom, { ...lieu, personnes: [] });
      points.get(lieu.nom).personnes.push(p);
    } else {
      const nom = nomDuLieu(p.fiche[champ]);
      sansPoint.set(nom, [...(sansPoint.get(nom) ?? []), p]);
    }
  }

  return {
    naissances,
    annee,
    concernees,
    points: [...points.values()].sort((a, b) => b.personnes.length - a.personnes.length),
    sansPoint,
    lieuxInconnus,
    cachees: uniques.filter((p) => p.fiche.masque).length,
    trajets: concernees.map((p) => trajet(p, naissances)).filter((t) => t !== null),
    tousLesLieux: concernees
      .flatMap((p) => [situer(p, 'lieuNaissance'), situer(p, 'lieuDeces')])
      .filter((lieu) => lieu !== null),
  };
}

/**
 * Du lieu de naissance d'un parent à celui de son enfant ou, côté décès, de la naissance à la mort d'une personne.
 * @param {Personne} p
 * @param {boolean} naissances
 * @returns {Trajet | null}
 */
function trajet(p, naissances) {
  const depart = situer(p, 'lieuNaissance');
  if (!depart) return null;
  let vers = p;
  if (naissances) {
    // Un enfant sans lieu connu est sauté : le trajet va jusqu'au premier descendant situé
    do vers = vers.enfant;
    while (vers && !vers.fiche.masque && !situer(vers, 'lieuNaissance'));
    if (!vers || vers.fiche.masque) return null;
  }
  const arrivee = situer(vers, naissances ? 'lieuNaissance' : 'lieuDeces');
  if (!arrivee || arrivee.nom === depart.nom) return null;
  const annee = naissances ? anneeNaissance(vers) : anneeDeces(p);
  return { depart, arrivee, personne: p, vers, annee };
}

/** La personne choisie est-elle née ou morte ici ? @param {Point} point */
export const estLieuChoisi = (point) =>
  etat.choisie.generation > 0 && point.personnes.includes(etat.choisie);

/** Trajets à allumer : ceux de la lignée, ou de la seule personne choisie côté décès. @param {boolean} naissances @returns {(t: Trajet) => boolean} */
export function trajetsChoisis(naissances) {
  if (!etat.choisie.generation) return () => false;
  const surLignee = naissances ? lignee() : new Set([etat.choisie]);
  return ({ personne }) => surLignee.has(personne);
}
