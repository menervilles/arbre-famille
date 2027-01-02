// Fabrique fichiers.json, lancée par alleger.mjs : la liste des fichiers à garder pour lire le site sans connexion.
// Chacun a son empreinte : seuls ceux qui ont changé sont téléchargés de nouveau (js/hors-ligne.js).
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

/** Gardés d'office. version.json n'y est pas : il est ajouté en dernier, et dit que tout est là. */
const SITE =
  /^(index\.html|404\.html|site\.webmanifest|(arbre|carte|evenements|famille|fratries|lieux)\.json|[^/]+\.(css|png|svg|woff2)|js\/[^/]+\.js|images\/(portraits\/)?[^/]+\.webp)$/;
/** Gardées à la demande : les peintures du récit. */
const PEINTURES = /^images\/\d{4}\/[^/]+\.webp$/;

const empreinte = (/** @type {import('node:crypto').BinaryLike} */ contenu) =>
  createHash('sha256').update(contenu).digest('hex').slice(0, 16);

/** @param {RegExp} motif */
async function lister(motif) {
  const noms = [];
  for (const dossier of ['', 'js/', 'images/'])
    for (const nom of await readdir(`./${dossier}`, { recursive: dossier === 'images/' }))
      noms.push(dossier + nom.replaceAll('\\', '/'));
  /** @type {Record<string, string>} */
  const liste = {};
  let poids = 0;
  for (const nom of noms.filter((n) => motif.test(n)).sort()) {
    const contenu = await readFile(nom);
    liste[nom] = empreinte(contenu);
    poids += contenu.length;
  }
  return { liste, poids };
}

export async function ecrireFichiers() {
  const site = (await lister(SITE)).liste;
  const { liste: peintures, poids } = await lister(PEINTURES);
  await writeFile(
    'fichiers.json',
    JSON.stringify({ empreinte: empreinte(JSON.stringify(site)), poids, site, peintures }),
  );
}
