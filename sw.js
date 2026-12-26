/* Appli installée : le site est toujours lu en direct, rien n'est gardé sur l'appareil.
   Sans réseau, une page simple le dit au lieu de l'erreur du navigateur. */
const HORS_LIGNE = `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pas de réseau</title><style>:root{color-scheme:light dark}body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:18px;padding:24px;text-align:center;font:400 19px/1.45 "Glacial Indifference",system-ui,sans-serif;background:light-dark(#ffffff,#0e0e10);color:light-dark(#000,#fff)}h1{margin:0;font-size:36px;line-height:1.1}p{margin:0}button{min-height:48px;padding:8px 24px;border:2px dashed currentColor;border-radius:15px;background:none;color:inherit;font:inherit;font-weight:700;cursor:pointer}</style><h1>Pas de réseau</h1><p>FixMyDrone a besoin d’Internet.</p><button onclick="location.reload()">Réessayer</button></html>`;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(HORS_LIGNE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
