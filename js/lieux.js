// Lieux écrits dans les fiches : leur nom complet, leur commune et leur département (lieux.json).

/** @typedef {{ nom: string, court?: string, carte: 'france' | 'guadeloupe' | 'martinique' | 'monde', commune?: string, lon?: number, lat?: number }} LieuConnu */

/** Contenu de lieux.json, vide tant qu'il n'est pas chargé. */
export const lieux = { table: /** @type {Record<string, LieuConnu> | null} */ (null) };

/** Départements des lieux de l'arbre, par leur numéro. @type {Record<string, string>} */
const DEPARTEMENTS = {
  11: 'Aude',
  15: 'Cantal',
  23: 'Creuse',
  29: 'Finistère',
  31: 'Haute-Garonne',
  32: 'Gers',
  33: 'Gironde',
  37: 'Indre-et-Loire',
  44: 'Loire-Atlantique',
  46: 'Lot',
  47: 'Lot-et-Garonne',
  49: 'Maine-et-Loire',
  56: 'Morbihan',
  63: 'Puy-de-Dôme',
  68: 'Haut-Rhin',
  81: 'Tarn',
  82: 'Tarn-et-Garonne',
  85: 'Vendée',
  86: 'Vienne',
  95: 'Val-d’Oise',
};

/** Villes que tout le monde situe. */
const GRANDES_VILLES = ['Angers', 'Bordeaux', 'Brest', 'Paris', 'Toulouse', 'Tours'];

/** @param {string} [commune] code Insee */
export const nomDuDepartement = (commune) => DEPARTEMENTS[commune?.slice(0, 2)] ?? '';

export async function chargerLieux() {
  const reponse = await fetch('lieux.json', { cache: 'no-cache' });
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  lieux.table = await reponse.json();
}

/** « Cravant (Indre-et-Loire) ». Le lieu seul s'il est connu de tous, hors de métropole ou déjà précisé. @param {string} lieu */
export function situerEnFrance(lieu) {
  const departement = nomDuDepartement(lieux.table?.[lieu]?.commune);
  const precis = GRANDES_VILLES.includes(lieu) || /[(,]/.test(lieu);
  return departement && !precis ? `${lieu} (${departement})` : lieu;
}
