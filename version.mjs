// Fabrique version.json : numéro de version et date de mise à jour, affichés sur le site et dans le livret.
// À lancer juste avant chaque publication, après « git fetch » :
//   node version.mjs            correction, recherches, textes : v0.9.0 → v0.9.1
//   node version.mjs mineure    nouveauté sur le site : v0.9.1 → v0.10.0
//   node version.mjs majeure    seulement si Stéphane le demande : v0.10.0 → v1.0.0
// Le numéro suit celui du site en ligne : on peut donc relancer sans risque, ou après un conflit.
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';

const PREMIERE = '0.9.0';

/** Version en ligne, ou rien avant la première publication de version.json. */
function versionEnLigne() {
  try {
    const texte = execFileSync('git', ['show', 'origin/main:version.json'], { stdio: 'pipe' });
    return JSON.parse(texte.toString()).version;
  } catch {
    return null;
  }
}

/** @param {string} version @param {string} [niveau] */
function suivante(version, niveau = 'correctif') {
  const [majeure, mineure, correctif] = version.split('.').map(Number);
  if (niveau === 'majeure') return `${majeure + 1}.0.0`;
  if (niveau === 'mineure') return `${majeure}.${mineure + 1}.0`;
  if (niveau === 'correctif') return `${majeure}.${mineure}.${correctif + 1}`;
  throw new Error(`Niveau inconnu : ${niveau}`);
}

const enLigne = versionEnLigne();
const version = enLigne ? suivante(enLigne, process.argv[2]) : PREMIERE;
await writeFile('version.json', `${JSON.stringify({ version, date: new Date().toISOString() })}\n`);
console.log(`v${version}`);
