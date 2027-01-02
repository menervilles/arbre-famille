// Version à imprimer : un livret par famille, écrit dans la page et visible seulement sur le papier.
// Le navigateur en fait un PDF avec « Enregistrer au format PDF ». Chargé à la demande (differe.js).
import { esc, pluriel } from './dom.js';
import { histoires, notes, personnes, personnesAffichees, profondeur, racine } from './donnees.js';
import { etat } from './etat.js';
import { eventailImprime } from './livret-eventail.js';
import {
  anneeDe,
  de,
  estATrouver,
  estFemme,
  majuscule,
  nomGeneration,
  prenom,
  role,
} from './personnes.js';
import { articleHistoire, listeSources } from './sources.js';
import { jour, version } from './version.js';

/** @typedef {import('./donnees.js').Personne} Personne */

const ADRESSE = 'https://menervilles.github.io/arbre-famille/';

/** Ancêtres affichés, une seule fois chacun, sans la personne de départ. */
const ancetres = () => personnesAffichees().filter((p) => !p.doublon && p.generation);

/** Toutes les places d'un ancêtre : plusieurs quand des branches se rejoignent. @param {Personne} p */
const places = (p) => personnesAffichees().filter((autre) => autre.fiche === p.fiche);

/** « Mère de Jeanne ROBERT et de Paul ROBERT ». @param {Personne} p */
function lien(p) {
  const enfants = new Set(
    places(p).map(({ enfant }) => (estATrouver(enfant) ? `de « ${enfant.nom} »` : de(enfant.nom))),
  );
  const noms = [...enfants];
  const fin = noms.pop();
  return majuscule(`${role(p)} ${noms.length ? `${noms.join(', ')} et ` : ''}${fin}`);
}

/** Première piste entre la personne et le départ. @param {Personne} p */
function pisteSous(p) {
  let d = p.enfant;
  while (d && !d.fiche.hypothese) d = d.enfant;
  return d;
}

/** Avertit quand tous les chemins jusqu'à la personne passent par une piste. @param {Personne} p */
function reserve(p) {
  const pistes = places(p).map(pisteSous);
  return p.fiche.hypothese || estATrouver(p) || pistes.includes(null)
    ? ''
    : `<p class="reserve">Lien avec la famille à prouver : ${esc(pistes[0].nom)} est une piste.</p>`;
}

/** @param {Personne} p */
function mariages(p) {
  return (p.fiche.mariages ?? []).map(({ date, lieu, avec }) =>
    [`Marié${estFemme(p) ? 'e' : ''} avec ${avec}`, date, lieu].filter(Boolean).join(', '),
  );
}

// ---------- Pages

function couverture() {
  const liste = ancetres();
  const connus = liste.filter((p) => !estATrouver(p)).length;
  const pistes = liste.filter((p) => p.fiche.hypothese).length;
  const recits = liste.reduce((somme, p) => somme + p.histoires, 0);
  const panne = histoires.enPanne
    ? '<p><b>Les histoires et les sources n’ont pas pu se charger.</b> Rechargez la page du site, puis imprimez de nouveau.</p>'
    : '';
  return `<section class="couv">
    <h1>La famille de ${esc(prenom(racine()))}</h1>
    <p class="chiffres">${connus} ancêtres, ${profondeur()} générations, ${recits} histoires</p>
    ${panne}
    <h2>Comment lire ce livret</h2>
    <ul>
      <li>D’abord l’éventail, puis tous les ancêtres par génération, puis leurs histoires.</li>
      <li><em>Piste</em> : la personne, son lien avec la famille ou l’histoire n’est pas prouvé. Il y a ${pistes} ancêtre${pluriel(pistes)} dans ce cas, en pointillés dans l’éventail.</li>
      <li>Les personnes vivantes n’ont que leur prénom et une initiale.</li>
      <li>Dans le PDF, les sources soulignées mènent au document en ligne.</li>
    </ul>
    <p>${esc(notes[etat.famille])}</p>
    <p class="date">${version.texte && `${version.texte}.<br>`}Imprimé le ${jour(new Date())}. Le site est complété régulièrement :<br><a href="${ADRESSE}#${etat.famille}">${ADRESSE}</a></p>
  </section>`;
}

/** Photo à droite du texte, avec la mention demandée par les archives. @param {Personne} p */
function portrait({ nom, fiche }) {
  if (!fiche.portrait) return '';
  const { image, legende, credit } = fiche.portrait;
  return `<figure><img src="${esc(image)}" width="360" height="480" alt="Portrait de ${esc(nom)}"><figcaption>${esc(legende)}. ${esc(credit)}</figcaption></figure>`;
}

/** @param {Personne} p */
function entree(p) {
  if (p.fiche.masque) {
    return `<li class="vivant"><h4>${esc(p.nom)}</h4><p>${esc(lien(p))}</p></li>`;
  }
  const { hypothese } = p.fiche;
  const usage = p.usage ? [`Prénom d’usage : ${p.usage}`] : [];
  const connues = p.lignes.filter((ligne) => !/^Née? : lieu/.test(ligne));
  const lignes = [...usage, ...connues, ...mariages(p)].map((ligne) => esc(majuscule(ligne)));
  return `<li${hypothese ? ' class="piste"' : ''}>${portrait(p)}${hypothese ? '<em>Piste</em>' : ''}<h4>${esc(p.nom)}</h4><p class="lien">${esc(lien(p))}</p><p>${lignes.join('<br>')}</p>${reserve(p)}${listeSources(p.fiche.sources)}</li>`;
}

function parGeneration() {
  const liste = ancetres();
  const groupes = [];
  for (let n = 1; n <= profondeur(); n++) {
    const groupe = liste.filter((p) => p.generation === n);
    if (!groupe.length) continue;
    groupes.push(`<h3>${nomGeneration(n)}</h3><ul>${groupe.map(entree).join('')}</ul>`);
  }
  return `<section><h2>Les ancêtres, génération par génération</h2><div class="gens"><ul><li class="vivant"><h4>${esc(racine().nom)}</h4><p>Point de départ</p></li></ul>${groupes.join('')}</div></section>`;
}

/** « 1803 – 1868 », « né en 1803 »… @param {Personne} p */
function annees(p) {
  const naissance = anneeDe(p.fiche.naissance);
  const deces = anneeDe(p.fiche.deces);
  const e = estFemme(p) ? 'e' : '';
  if (naissance && deces) return `${naissance} – ${deces}`;
  if (naissance) return `né${e} en ${naissance}`;
  return deces ? `mort${e} en ${deces}` : '';
}

function lesHistoires() {
  const liste = ancetres()
    .filter((p) => !p.fiche.masque && p.fiche.histoire?.length)
    .sort((a, b) => a.generation - b.generation || a.id - b.id);
  if (!liste.length) return '';
  const blocs = liste.map((p) => {
    const sousTitre = [annees(p), lien(p)].filter(Boolean).join(', ');
    return `<div class="recits"><h3>${esc(p.nom)}${p.fiche.hypothese ? ' <em>Piste</em>' : ''}</h3><p class="lien">${esc(sousTitre)}</p>${p.fiche.histoire.map(articleHistoire).join('')}</div>`;
  });
  return `<section><h2>Leurs histoires</h2>${blocs.join('')}</section>`;
}

// ---------- Impression

let ecrit = '';
let titre = '';

/** Écrit le livret de la famille affichée, s'il n'est pas déjà dans la page. */
function preparer() {
  const voulu = `${etat.famille} ${histoires.enAttente} ${histoires.enPanne}`;
  if (voulu === ecrit) return;
  document.getElementById('livret')?.remove();
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div id="livret">${couverture()}<section class="large"><h2>L’éventail des ancêtres</h2>${eventailImprime()}</section>${parGeneration()}${lesHistoires()}</div>`,
  );
  ecrit = voulu;
}

/** Une image qui manque n'empêche pas d'imprimer. */
const portraitsPrets = () =>
  Promise.allSettled(
    [...document.querySelectorAll('#livret img')].map((img) =>
      /** @type {HTMLImageElement} */ (img).decode(),
    ),
  );

export async function imprimer() {
  preparer();
  await portraitsPrets();
  print();
}

/** Le livret sert aussi quand on imprime depuis le menu du navigateur. */
export function initialiserLivret() {
  // Déjà chargés si l'on imprime depuis le menu : rien ne peut alors attendre une image
  for (const { fiche } of Object.values(personnes).flat())
    if (fiche.portrait) new Image().src = fiche.portrait.image;
  addEventListener('beforeprint', () => {
    preparer();
    titre ||= document.title;
    document.title = `Famille de ${prenom(racine())}, arbre généalogique`; // nom proposé pour le PDF
  });
  addEventListener('afterprint', () => {
    document.title = titre;
  });
}
