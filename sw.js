// Lecture sans connexion. Avec une connexion, tout vient du site, comme sans ce fichier : on ne voit jamais une vieille version.
// Sans connexion, ou si la page ne vient pas en 4 secondes, tout vient de ce que js/hors-ligne.js a gardé.
const ATTENTE = 4000;
const SITE = 'site-';
const PEINTURES = 'peintures';
/** Pages ouvertes depuis la copie : le reste de leurs fichiers en vient aussi, pour ne pas mélanger deux versions. */
const horsLigne = new Set();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) =>
  e.waitUntil(self.registration.navigationPreload?.enable()),
);

/** Copie complète la plus récente. version.json y est mis en dernier. */
async function copie() {
  for (const nom of (await caches.keys()).reverse()) {
    if (!nom.startsWith(SITE)) continue;
    const cache = await caches.open(nom);
    if (await cache.match('version.json')) return cache;
  }
}

/** Le fichier gardé, sans tenir compte de l'empreinte mise après « ? ». @param {string} adresse */
async function garde(adresse) {
  const { origin, pathname } = new URL(adresse);
  const sansFichier = { ignoreSearch: true };
  const site = await copie();
  return (
    (await site?.match(origin + pathname, sansFichier)) ??
    (await caches.match(origin + pathname, { ...sansFichier, cacheName: PEINTURES }))
  );
}

/** La page elle-même. Les pages d'aperçu (dossier p/) ne sont pas gardées : 404.html mène au même endroit. */
async function pageGardee(adresse) {
  const { href } = new URL(adresse);
  const accueil = href.replace(/[?#].*/, '') === self.registration.scope;
  const racine = self.registration.scope;
  return (await garde(accueil ? `${racine}index.html` : adresse)) ?? garde(`${racine}404.html`);
}

const patienter = () => new Promise((pret) => setTimeout(pret, ATTENTE));

async function ouvrirPage(e) {
  const enLigne = (async () => (await e.preloadResponse) ?? fetch(e.request))();
  const reponse = await Promise.race([enLigne.catch(() => undefined), patienter()]);
  if (reponse) return reponse;
  const gardee = await pageGardee(e.request.url);
  if (!gardee) return enLigne;
  horsLigne.add(e.resultingClientId);
  return gardee;
}

async function repondre({ request, clientId }) {
  if (horsLigne.has(clientId)) {
    const garde1 = await garde(request.url);
    if (garde1) return garde1;
  }
  try {
    return await fetch(request);
  } catch (erreur) {
    const secours = await garde(request.url);
    if (secours) return secours;
    throw erreur;
  }
}

self.addEventListener('fetch', (e) => {
  const { method, url, mode, headers } = e.request;
  if (method !== 'GET' || !url.startsWith(self.registration.scope) || headers.has('range')) return;
  e.respondWith(mode === 'navigate' ? ouvrirPage(e) : repondre(e));
});
