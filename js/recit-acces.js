// Entrée de la vue récit. Son code et son style ne sont chargés qu'au besoin, ou quand la page est au calme (voir differe.js).
import { $, differer } from './dom.js';
import { recitDe } from './donnees.js';
import { etat } from './etat.js';

/** Ajoute un style qui ne sert pas au départ. @param {string} fichier */
export const chargerStyle = (fichier) =>
  new Promise((pret, echec) => {
    const lien = document.createElement('link');
    lien.rel = 'stylesheet';
    lien.href = fichier;
    lien.onload = pret;
    lien.onerror = () => {
      lien.remove();
      echec(new Error(fichier));
    };
    document.head.append(lien);
  });

const recit = differer(async () => {
  const [module] = await Promise.all([import('./recit.js'), chargerStyle('recit.css')]);
  module.initialiserRecit();
  recitDe.chapitres = module.chapitresDe;
  document.dispatchEvent(new Event('recit-pret')); // la fiche peut maintenant y renvoyer
  return module;
});

export const prechargerRecit = () => recit.charger();

export async function afficherRecit() {
  if (!recit.module) {
    $('v-recit').innerHTML = '<p class="attente" role="status">Chargement du récit…</p>';
    try {
      await recit.charger();
    } catch {
      $('v-recit').innerHTML =
        '<p class="attente" role="status">Le récit n’a pas pu se charger. Vérifiez votre connexion, puis rechargez la page.</p>';
      return;
    }
    if (etat.vue !== 'recit') return; // vue quittée pendant le chargement
  }
  recit.module.afficherRecit();
}

/** Ouvre un chapitre, la vue récit étant affichée. @param {string} annee @param {import('./donnees.js').Personne} [p] */
export async function allerAuChapitre(annee, p) {
  await recit.charger();
  if (etat.vue === 'recit') recit.module.allerAuChapitre(annee, p);
}

/** Arrivée par un lien ou après un rechargement : reprend la lecture à un chapitre. @param {string} annee */
export async function rejoindreChapitre(annee) {
  try {
    await recit.charger();
  } catch {
    return; // déjà dit dans la page
  }
  if (etat.vue === 'recit') recit.module.rejoindreChapitre(annee);
}

/** À appeler quand la famille ou les données changent : le récit sera réécrit. */
export const oublierRecit = () => recit.module?.oublierRecit();
