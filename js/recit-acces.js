// Entrée de la vue récit. Son code et son style ne sont chargés qu'au besoin, ou quand la page est au calme (voir differe.js).
import { $, differer } from './dom.js';
import { etat } from './etat.js';

/** Le style du récit ne sert à aucune autre vue. */
const chargerStyle = () =>
  new Promise((pret, echec) => {
    const lien = document.createElement('link');
    lien.rel = 'stylesheet';
    lien.href = 'recit.css';
    lien.onload = pret;
    lien.onerror = () => {
      lien.remove();
      echec(new Error('recit.css'));
    };
    document.head.append(lien);
  });

const recit = differer(async () => {
  const [module] = await Promise.all([import('./recit.js'), chargerStyle()]);
  module.initialiserRecit();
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

/** À appeler quand la famille ou les données changent : le récit sera réécrit. */
export const oublierRecit = () => recit.module?.oublierRecit();
