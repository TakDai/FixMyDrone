/* Installer le site comme une appli. Android et ordinateur : le bouton ouvre la demande du navigateur.
   iPhone et iPad : il montre les deux gestes, Safari n'a pas de demande automatique.
   Le bouton se pose dans chaque [data-installer] ; une page qui en ajoute après coup envoie « installer:places ».
   Rien ne s'affiche si le navigateur ne sait pas installer, ou si l'appli est déjà ouverte comme une appli. */
(() => {
  const script = document.currentScript;
  const pret = (f) => (document.readyState === 'complete' ? f() : addEventListener('load', f));
  if (script?.dataset.sw && 'serviceWorker' in navigator && location.protocol === 'https:') pret(() => navigator.serviceWorker.register(script.dataset.sw).catch(() => {}));
  if (matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone) return;
  const style = document.createElement('style');
  style.textContent = `.installer{min-height:44px;padding:8px 18px;border:2px dashed currentColor;border-radius:15px;background:none;color:inherit;font:inherit;font-weight:700;cursor:pointer}.installer:hover{border-style:solid}.installer:focus-visible,.installer-aide button:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.installer-aide{box-sizing:border-box;width:min(92vw,400px);margin:auto;padding:26px 24px;border:2px solid #000;border-radius:12px;background:#fff;color:#000;font-family:inherit;font-size:18px;line-height:1.45}.installer-aide::backdrop{background:rgb(0 0 0/.45)}.installer-aide h2{margin:0 0 14px;font-size:24px;line-height:1.15;font-weight:700}.installer-aide ol{margin:0 0 20px;padding-left:24px;list-style:decimal}.installer-aide li{margin:0 0 8px}.installer-aide svg{display:inline;width:22px;height:22px;vertical-align:-4px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.installer-aide button{min-height:48px;padding:8px 24px;border:0;border-radius:15px;background:#000;color:#fff;font:inherit;font-weight:700;cursor:pointer}`;
  let demande = null, action = null;
  function poser() {
    if (!action) return;
    if (!style.isConnected) document.head.append(style);
    document.querySelectorAll('[data-installer]').forEach((place) => {
      if (place.querySelector('.installer')) return;
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'installer', textContent: 'Installer l’appli' });
      b.addEventListener('click', () => action(b));
      place.append(b);
    });
  }
  function retirer() { action = null; document.querySelectorAll('.installer').forEach((b) => b.remove()); }
  addEventListener('installer:places', poser);
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    demande = e;
    action = async () => { if (!demande) return; demande.prompt(); await demande.userChoice; demande = null; retirer(); };
    poser();
  });
  addEventListener('appinstalled', retirer);
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (iphone) pret(() => {
   action = (bouton) => {
    const d = document.createElement('dialog');
    d.className = 'installer-aide';
    d.setAttribute('aria-labelledby', 'installer-titre');
    d.innerHTML = '<h2 id="installer-titre">Installer l’appli</h2><ol><li>Touche le bouton Partager <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg></li><li>Choisis « Sur l’écran d’accueil »</li></ol><button type="button">Compris</button>';
    d.querySelector('button').addEventListener('click', () => d.close());
    d.addEventListener('close', () => { d.remove(); bouton.focus(); });
    document.body.append(d);
    d.showModal();
   };
   poser();
  });
})();
