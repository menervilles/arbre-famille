// État de l'affichage, partagé par toutes les vues. Aucun autre module ne garde ces informations.

/** @typedef {'arbre' | 'fan' | 'carte' | 'recit' | 'liste'} Vue */

/** @typedef {'' | 'peek' | 'plein'} Feuille */

export const etat = {
  /** Famille affichée : `line` ou `stephane`. */
  famille: '',
  /** Personne choisie. Sans choix, c'est la personne de départ. @type {import('./donnees.js').Personne} */
  choisie: null,
  /** Vue ouverte. @type {Vue} */
  vue: 'fan',
  /** Chapitre du récit qu'on lit, '' pour le premier. */
  chapitre: '',
  /** Fiche sur petit écran : '' fermée, 'peek' aperçu, 'plein' ouverte. @type {Feuille} */
  feuille: '',
  /** Personnes dont les parents sont repliés dans la vue arbre. @type {Set<import('./donnees.js').Personne>} */
  repliees: new Set(),
  /** Éventail coloré par lieu de naissance, plutôt que par branche. */
  parLieu: false,
};
