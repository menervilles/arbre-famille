// Bouton « Remonter le temps » : les générations apparaissent une à une, avec leurs années de naissance.
import { $ } from './dom.js';
import { personnesAffichees, profondeur, racine } from './donnees.js';
import { etat } from './etat.js';
import { dessinerEventail, dezoomer, revenirAuDepart } from './eventail.js';
import { afficherFiche } from './fiche.js';
import { nomGeneration } from './personnes.js';

const DUREE_GENERATION = 1300;
const PAUSE_FINALE = 3200;

/** Étapes à venir. Vide : rien n'est en cours. @type {number[]} */
let etapes = [];

const nommerBouton = (/** @type {string} */ nom) => {
  $('play').querySelector('span').textContent = nom;
};

export function arreterLecture() {
  etapes.forEach(clearTimeout);
  etapes = [];
  $('cap').innerHTML = '';
  $('wave').classList.remove('go');
  nommerBouton('Remonter le temps');
}

function lire() {
  const enCours = etapes.length > 0;
  arreterLecture();
  etat.choisie = racine();
  dezoomer();
  dessinerEventail(enCours ? 'lit' : 'play');
  afficherFiche();
  if (enCours) return;

  nommerBouton('Arrêter');
  const generations = profondeur();
  const vague = $('wave');
  vague.style.setProperty('--t', `${generations * 1.3 + 1}s`);
  void vague.getBoundingClientRect(); // pour que l'animation reparte du début
  vague.classList.add('go');
  for (let n = 0; n <= generations; n++) {
    etapes.push(setTimeout(() => annoncer(n), n * DUREE_GENERATION));
  }
  etapes.push(
    setTimeout(
      () => {
        arreterLecture();
        revenirAuDepart();
      },
      generations * DUREE_GENERATION + PAUSE_FINALE,
    ),
  );
}

/** Écrit le nom d'une génération et ses années de naissance. @param {number} generation */
function annoncer(generation) {
  const annees = personnesAffichees()
    .filter((p) => p.generation === generation)
    .map((p) => /^(?:Née? .*?|)(1[789]\d\d)/.exec(p.lignes[0] || ''))
    .filter(Boolean)
    .map((trouve) => Number(trouve[1]));
  const premiere = Math.min(...annees);
  const derniere = Math.max(...annees);
  let titre = generation ? nomGeneration(generation) : 'Aujourd’hui';
  if (generation && annees.length) {
    titre +=
      premiere === derniere ? `, vers ${premiere}` : `, nés entre ${premiere} et ${derniere}`;
  }
  $('cap').innerHTML = `<span>${titre}</span>`;
}

export function initialiserLecture() {
  $('play').addEventListener('click', lire);
}
