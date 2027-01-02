// Bouton « Partager » d'une fiche ou d'un chapitre : menu de partage du téléphone, ou copie du lien.
// Le lien passe par une page d'aperçu (apercus.mjs), pour que WhatsApp affiche un nom et une image.
import { pageDe } from './adresse.js';
import { $ } from './dom.js';
import { etat } from './etat.js';

const DUREE_MESSAGE = 2500;
let attente = 0;

/** Court message à côté du bouton, lu aussi par les lecteurs d'écran. @param {HTMLElement} ou @param {string} message */
function annoncer(ou, message) {
  ou.textContent = message;
  clearTimeout(attente);
  attente = setTimeout(() => {
    ou.textContent = '';
  }, DUREE_MESSAGE);
}

/** @param {string} title @param {string} adresse @param {HTMLElement} message */
export async function envoyer(title, adresse, message) {
  const url = new URL(adresse, location.href).href;
  // Sur ordinateur, le menu du système est moins pratique qu'un lien à coller
  if (navigator.share && matchMedia('(pointer:coarse)').matches) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (erreur) {
      if (/** @type {Error} */ (erreur).name === 'AbortError') return; // menu refermé
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    annoncer(message, 'Lien copié');
  } catch {
    annoncer(message, 'Copiez l’adresse de la page');
  }
}

export const partager = () =>
  envoyer(etat.choisie.nom, pageDe(etat.famille, etat.choisie), $('copie'));

/** @param {{ annee: string, titre: string }} chapitre @param {HTMLElement} message */
export const partagerChapitre = ({ annee, titre }, message) =>
  envoyer(`${annee}, ${titre}`, `p/${etat.famille}/recit-${annee}.html`, message);
