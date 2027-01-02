// Fabrique le dossier p/ : une petite page par ancêtre et par chapitre du récit, lancée par alleger.mjs.
// WhatsApp, les SMS et Facebook y lisent un titre, un résumé et une image. Une personne, elle, est
// aussitôt menée au site. Aucune page pour les personnes vivantes, ni pour celles à trouver.
// Les images viennent de images/apercus/, faites par outils/apercus.py.
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

/** WhatsApp veut des adresses complètes. */
const SITE = 'https://menervilles.github.io/arbre-famille/';
const LONGUEUR = 200;

// Les modules du site servent ici sans navigateur
globalThis.matchMedia ??= /** @type {any} */ (() => ({ matches: false, addEventListener() {} }));
globalThis.IntersectionObserver ??= /** @type {any} */ (class {});
const { TITRE, nomsDe } = await import('./js/adresse.js');
const { fratries, personnes, remplacer } = await import('./js/donnees.js');
const { esc, pluriel } = await import('./js/dom.js');
const { etat } = await import('./js/etat.js');
const { estATrouver, lienAvecDepart, majuscule } = await import('./js/personnes.js');
const { CHAPITRES } = await import('./js/recit.js');

/** @typedef {import('./js/donnees.js').Personne} Personne */
/** @typedef {{ titre: string, resume: string, image: string, vers: string }} Apercu vers : l'adresse sur le site, en JavaScript */

/** Coupe un texte trop long à la fin d'un mot. @param {string} texte */
const couper = (texte) =>
  texte.length <= LONGUEUR ? texte : `${texte.slice(0, LONGUEUR).replace(/\s+\S*$/, '')}…`;

/** @param {string} html */
const sansBalises = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&amp;', '&')
    .replace(/\s+/g, ' ')
    .trim();

/** @param {Personne} p */
function resumer({ fiche, lignes, histoires }, /** @type {string} */ lien) {
  const [naissance, ...suite] = lignes;
  const morceaux = [
    naissance.includes(': lieu ?') ? '' : naissance.replace(', lieu ?', ''),
    suite.find((ligne) => ligne.startsWith('†')),
    fiche.hypothese && 'Piste, à confirmer',
    fiche.metier && majuscule(fiche.metier),
    majuscule(lien),
    histoires && `${histoires} histoire${pluriel(histoires)} à lire`,
  ];
  return morceaux.filter(Boolean).join(' · ');
}

/** Le portrait s'il y en a un, sinon l'image de la famille : jamais un visage imaginé du récit. @param {string} famille @param {Personne} p */
const imageDe = (famille, { fiche }) =>
  fiche.portrait ? path.basename(fiche.portrait.image, '.webp') : famille;

/** @param {string} fichier @param {Apercu} apercu */
const ecrirePage = (fichier, { titre, resume, image, vers }) => `<!doctype html>
<html lang="fr">
<meta charset="utf-8">
<meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${esc(titre)}</title>
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(resume)}">
<meta property="og:site_name" content="${TITRE}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:url" content="${SITE}${fichier}">
<meta property="og:image" content="${SITE}images/apercus/${image}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('../../' + ${vers})</script>
<noscript><a href="../../">${TITRE}</a></noscript>
</html>
`;

/** Toutes les pages : nom du fichier, puis contenu. @returns {Promise<Map<string, string>>} */
async function preparer() {
  const lire = async (/** @type {string} */ f) => JSON.parse(await readFile(f, 'utf8'));
  remplacer(await lire('famille.json'));
  Object.assign(fratries, await lire('fratries.json'));
  /** @type {Map<string, string>} */
  const pages = new Map();
  const ajouter = (/** @type {string} */ fichier, /** @type {Apercu} */ apercu) => {
    if (!existsSync(`images/apercus/${apercu.image}.jpg`))
      throw new Error(
        `Image d'aperçu absente : lancer « python3 outils/apercus.py ${apercu.image} »`,
      );
    pages.set(fichier, ecrirePage(fichier, apercu));
  };
  for (const famille of Object.keys(personnes)) {
    etat.famille = famille;
    for (const [nom, p] of nomsDe(famille)) {
      if (p.fiche.masque || !p.generation || estATrouver(p)) continue;
      ajouter(`p/${famille}/${nom}.html`, {
        titre: p.nom,
        resume: couper(resumer(p, lienAvecDepart(p))),
        image: imageDe(famille, p),
        vers: `'#${famille}/${nom}'`,
      });
    }
    for (const { annee, titre, ecrire } of CHAPITRES[famille]) {
      const debut = /<\/h2>\s*<p>(.*?)<\/p>/s.exec(ecrire());
      ajouter(`p/${famille}/recit-${annee}.html`, {
        titre: `${annee} : ${titre}`,
        resume: couper(sansBalises(debut[1])),
        image: annee,
        vers: `'#${famille}-recit/${annee}'`,
      });
    }
    ajouter(`p/${famille}/lien.html`, {
      titre: 'Quel lien entre ces deux personnes ?',
      resume: 'Leurs ancêtres communs, et le chemin de l’une à l’autre dans l’arbre.',
      image: famille,
      vers: `'#${famille}-lien/' + location.hash.slice(1)`,
    });
  }
  return pages;
}

export async function ecrireApercus() {
  const pages = await preparer();
  await rm('p', { recursive: true, force: true });
  for (const [fichier, contenu] of pages) {
    await mkdir(path.dirname(fichier), { recursive: true });
    await writeFile(fichier, contenu);
  }
}
