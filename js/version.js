// Numéro de version et date de mise à jour du site (version.json, fabriqué par version.mjs).

/** Rempli par chargerVersion(). Vide si le fichier manque. */
export const version = { texte: '' };

/** « 1er janvier 2027 ». @param {Date} date */
export const jour = (date) =>
  date
    .toLocaleDateString('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' })
    .replace(/^1 /, '1er ');

/** Lit la version et l'écrit partout où la page l'attend. */
export async function chargerVersion() {
  try {
    const reponse = await fetch('version.json', { cache: 'no-cache' });
    const { version: numero, date } = await reponse.json();
    version.texte = `v${numero}, mise à jour le ${jour(new Date(date))}`;
  } catch {
    return; // sans elle, le reste marche
  }
  for (const element of document.querySelectorAll('.version')) element.textContent = version.texte;
}
