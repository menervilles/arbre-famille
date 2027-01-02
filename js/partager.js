// Bouton « Partager » d'une fiche : menu de partage du téléphone, ou copie du lien.
import { adresseDe } from './adresse.js';
import { $ } from './dom.js';
import { etat } from './etat.js';

const DUREE_MESSAGE = 2500;
let attente = 0;

/** Court message à côté du bouton, lu aussi par les lecteurs d'écran. @param {string} message */
function annoncer(message) {
  $('copie').textContent = message;
  clearTimeout(attente);
  attente = setTimeout(() => {
    $('copie').textContent = '';
  }, DUREE_MESSAGE);
}

export async function partager() {
  const { choisie, famille } = etat;
  const url = new URL(adresseDe(famille, 'fan', choisie), location.href).href;
  // Sur ordinateur, le menu du système est moins pratique qu'un lien à coller
  if (navigator.share && matchMedia('(pointer:coarse)').matches) {
    try {
      await navigator.share({ title: choisie.nom, url });
      return;
    } catch (erreur) {
      if (/** @type {Error} */ (erreur).name === 'AbortError') return; // menu refermé
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    annoncer('Lien copié');
  } catch {
    annoncer('Copiez l’adresse de la page');
  }
}
