// Fabrique arbre.json : famille.json sans les histoires ni les sources, pour que l'arbre s'affiche plus vite.
// Refait aussi les pages d'aperçu du dossier p/ (apercus.mjs).
// Et fichiers.json, la liste de ce qui se lit sans connexion (fichiers.mjs).
// À relancer après chaque changement d'un fichier du site, famille.json ou autre : node alleger.mjs
// En cas d'oubli, la page s'en rend compte et utilise famille.json.
import { readFile, writeFile } from 'node:fs/promises';
import { ecrireApercus } from './apercus.mjs';
import { ecrireFichiers } from './fichiers.mjs';
import { allegerFamille } from './js/preuve.js';

const familles = JSON.parse(await readFile('famille.json', 'utf8'));
const allegees = Object.fromEntries(
  Object.entries(familles).map(([nom, famille]) => [nom, allegerFamille(famille)]),
);
await writeFile('arbre.json', JSON.stringify(allegees));
await ecrireApercus();
await ecrireFichiers();
