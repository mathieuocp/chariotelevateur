/* Plein écran (demande 284) — module commun aux quatre formations.
 * Copie exacte dans chaque formation (modèle : camion-grue, app/plein-ecran.js). Ne dépend d'aucun autre fichier :
 * titre lu dans <meta name="apple-mobile-web-app-title"> (ou <title>), icône dans <link rel="apple-touch-icon">,
 * couleurs prises dans les variables des thèmes communs (--panel-solid, --text, --line, --accent-line…).
 * Balise : <script src="app/plein-ecran.js" defer></script>
 *
 * - Ordinateur, Android, iPad : l'API plein écran (requestFullscreen ou webkitRequestFullscreen).
 * - iPhone (aucune API pour une page) : le bouton plein écran ouvre une aide en images pour ajouter la formation
 *   à l'écran d'accueil ; ouverte depuis son icône, elle s'affiche sans barres du navigateur (app.webmanifest).
 * - Téléphone : la feuille « Options » (#m-sheet) reçoit une ligne « Plein écran » (.pe-row), car .fs-btn y est caché.
 * - Déjà ouverte depuis l'écran d'accueil : le bouton plein écran (.fs-btn) et la ligne sont cachés.
 * Aucune fenêtre ne s'ouvre toute seule.
 * API : window.pleinEcran = { possible, actif, app, aideSeulement, basculer(), aide(), fermer() } ;
 * l'événement « pleinecran » (document) annonce tout changement (pour mettre le bouton à jour).
 */
(() => {
  'use strict';
  const doc = document, root = doc.documentElement, nav = navigator;
  const ua = nav.userAgent || '';
  const ios = /iPhone|iPod|iPad/.test(ua) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
  const api = !!(root.requestFullscreen || root.webkitRequestFullscreen) && doc.fullscreenEnabled !== false && doc.webkitFullscreenEnabled !== false;
  const mq = (q) => (window.matchMedia ? window.matchMedia(q) : { matches: false });
  const app = () => nav.standalone === true || ['fullscreen', 'standalone', 'minimal-ui'].some((m) => mq(`(display-mode: ${m})`).matches);
  const fsEl = () => doc.fullscreenElement || doc.webkitFullscreenElement || null;

  const css = doc.createElement('style');
  css.textContent = `
  html.pe-app .fs-btn, html.pe-aucun .fs-btn, html.pe-app .pe-row, html.pe-aucun .pe-row { display: none !important; }
  #pe-aide { position: fixed; inset: 0; z-index: 2147482000; display: flex; align-items: center; justify-content: center;
    padding: max(10px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
    background: rgba(8, 12, 18, .62); }
  #pe-aide[hidden] { display: none; }
  #pe-aide .pe-box { box-sizing: border-box; width: min(760px, 100%); max-height: 100%; overflow: auto; border-radius: 14px;
    background: var(--panel-solid, #1d242e); color: var(--text, #e3e8ee); border: 1px solid var(--line, #34404e);
    box-shadow: 0 20px 60px rgba(0, 0, 0, .45); padding: 16px 18px 14px; font: 16px/1.35 var(--font, system-ui, sans-serif); }
  #pe-aide h2 { margin: 0 0 12px; font-size: 19px; line-height: 1.2; display: flex; align-items: center; gap: 8px; }
  #pe-aide h2 svg { width: 22px; height: 22px; flex: none; color: var(--accent-line, #78b9d9); }
  #pe-aide ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; counter-reset: pe; }
  #pe-aide li { counter-increment: pe; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; min-width: 0; }
  #pe-aide li svg { width: 100%; max-width: 200px; height: auto; display: block; border-radius: 10px; }
  #pe-aide li p { margin: 0; font-size: 15px; }
  #pe-aide li p::before { content: counter(pe); display: inline-flex; align-items: center; justify-content: center; width: 1.45em; height: 1.45em;
    margin-right: .35em; border-radius: 50%; background: var(--accent-line, #78b9d9); color: var(--panel-solid, #12161c); font-weight: 700; font-size: .85em; vertical-align: .08em; }
  #pe-aide .pe-act { display: flex; justify-content: flex-end; margin-top: 12px; }
  #pe-aide .pe-act button { font: inherit; font-weight: 700; min-height: 44px; min-width: 110px; padding: 8px 18px; border-radius: 10px; cursor: pointer;
    border: 2px solid var(--accent-line, #78b9d9); background: transparent; color: inherit; }
  #pe-aide .pe-act button:focus-visible { outline: 3px solid var(--accent-line, #78b9d9); outline-offset: 2px; }
  @media (max-width: 560px) and (orientation: portrait) {
    #pe-aide ol { grid-template-columns: 1fr; gap: 10px; }
    #pe-aide li { flex-direction: row; text-align: left; gap: 12px; }
    #pe-aide li svg { width: 46%; max-width: 170px; flex: none; }
  }
  @media (max-height: 430px) {
    #pe-aide .pe-box { padding: 10px 14px; }
    #pe-aide h2 { font-size: 17px; margin-bottom: 8px; }
    #pe-aide li svg { max-height: 34vh; width: auto; max-width: 100%; }
    #pe-aide li p { font-size: 14px; }
    #pe-aide .pe-act { margin-top: 8px; }
    #pe-aide .pe-act button { min-height: 40px; }
  }`;
  doc.head.appendChild(css);

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const titre = () => {
    const m = doc.querySelector('meta[name="apple-mobile-web-app-title"]');
    return (m && m.content) || doc.title || 'Formation';
  };
  const icone = () => { const l = doc.querySelector('link[rel="apple-touch-icon"]'); return l ? l.href : ''; };

  // ---------- dessins (images d'abord) ----------
  const FOND = '#2a3440', TRAIT = '#e3e8ee', ACC = 'var(--accent-line, #78b9d9)';
  const partage = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-7 -2h-3v16h20v-16h-3"/><path d="M0 -14v17"/><path d="M-5 -9l5 -5 5 5"/></g>`;
  const dessin1 = () => `<svg viewBox="0 0 200 130" role="img" aria-label="Barre de Safari : bouton Partager">
    <rect width="200" height="130" fill="${FOND}"/>
    <rect x="34" y="-10" width="132" height="150" rx="16" fill="#12161c" stroke="#56677a" stroke-width="2"/>
    <rect x="44" y="12" width="112" height="56" rx="4" fill="#1d242e"/>
    <path d="M54 26h70M54 36h86M54 46h60" stroke="#56677a" stroke-width="4" stroke-linecap="round"/>
    <rect x="44" y="78" width="112" height="16" rx="8" fill="#34404e"/>
    <path d="M58 112l-5-5 5-5M74 102l5 5-5 5" fill="none" stroke="#8b9aab" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M124 103h10v9h-10zM140 103h10v9h-10z" fill="none" stroke="#8b9aab" stroke-width="2"/>
    <circle cx="100" cy="109" r="15" fill="none" stroke="${ACC}" stroke-width="3"/>
    ${partage(100, 109, 0.62, TRAIT)}
    <path d="M150 64l-24 30" stroke="${ACC}" stroke-width="3" stroke-linecap="round"/><path d="M124 84l1 11 10-4" fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  const dessin2 = () => `<svg viewBox="0 0 200 130" role="img" aria-label="Menu Partager : Sur l'écran d'accueil">
    <rect width="200" height="130" fill="${FOND}"/>
    <rect x="22" y="10" width="156" height="112" rx="12" fill="#1d242e" stroke="#56677a" stroke-width="2"/>
    <rect x="32" y="20" width="136" height="24" rx="6" fill="#232b37"/><path d="M44 32h60" stroke="#56677a" stroke-width="4" stroke-linecap="round"/>
    <rect x="32" y="50" width="136" height="28" rx="6" fill="#1b3445" stroke="${ACC}" stroke-width="3"/>
    <text x="40" y="68" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="${TRAIT}">Sur l'écran d'accueil</text>
    <rect x="149" y="57" width="13" height="13" rx="3" fill="none" stroke="${TRAIT}" stroke-width="1.8"/><path d="M155.5 60v7M152 63.5h7" stroke="${TRAIT}" stroke-width="1.8" stroke-linecap="round"/>
    <rect x="32" y="84" width="136" height="24" rx="6" fill="#232b37"/><path d="M44 96h48" stroke="#56677a" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  const dessin3 = () => {
    const ic = icone(), nom = esc(titre());
    const app = (x, y, c) => `<rect x="${x}" y="${y}" width="30" height="30" rx="8" fill="${c}"/>`;
    return `<svg viewBox="0 0 200 130" role="img" aria-label="Écran d'accueil : icône de la formation">
    <rect width="200" height="130" fill="${FOND}"/>
    <rect x="34" y="-10" width="132" height="150" rx="16" fill="#1b3445" stroke="#56677a" stroke-width="2"/>
    ${app(48, 12, '#3d6b52')}${app(85, 12, '#6b5a3d')}${app(122, 12, '#4a4f7a')}${app(48, 62, '#7a4a4a')}${app(122, 62, '#3d5f6b')}
    <rect x="81" y="58" width="38" height="38" rx="10" fill="none" stroke="${ACC}" stroke-width="3"/>
    ${ic ? `<clipPath id="pe-clip"><rect x="85" y="62" width="30" height="30" rx="8"/></clipPath><image href="${esc(ic)}" x="85" y="62" width="30" height="30" clip-path="url(#pe-clip)" preserveAspectRatio="xMidYMid slice"/>` : app(85, 62, '#12161c')}
    <text x="100" y="110" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="${TRAIT}">${nom}</text>
  </svg>`;
  };

  // ---------- fenêtre d'aide ----------
  let box = null, avant = null;
  const clavier = (e) => {
    if (!box || box.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fermer(); }
    else if (e.key === 'Tab') { e.preventDefault(); box.querySelector('button').focus(); }
  };
  function aide() {
    if (!box) {
      box = doc.createElement('div');
      box.id = 'pe-aide';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-labelledby', 'pe-titre');
      box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-pe-fermer]')) fermer(); });
      doc.body.appendChild(box);
    }
    box.innerHTML = `<div class="pe-box">
      <h2 id="pe-titre"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>Plein écran sur iPhone</h2>
      <ol>
        <li>${dessin1()}<p>Dans Safari, touchez <b>Partager</b>.</p></li>
        <li>${dessin2()}<p>Touchez <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.</p></li>
        <li>${dessin3()}<p>Ouvrez la formation par son icône : elle occupe tout l'écran.</p></li>
      </ol>
      <div class="pe-act"><button type="button" data-pe-fermer>Fermer</button></div>
    </div>`;
    box.hidden = false;
    avant = doc.activeElement;
    doc.addEventListener('keydown', clavier, true);
    box.querySelector('button').focus();
  }
  function fermer() {
    if (!box || box.hidden) return;
    box.hidden = true;
    doc.removeEventListener('keydown', clavier, true);
    if (avant && avant.focus) try { avant.focus(); } catch (e) { /* */ }
  }

  // ---------- plein écran ----------
  function basculer() {
    if (app()) return Promise.resolve(false);
    if (api) {
      try {
        if (fsEl()) return Promise.resolve(doc.exitFullscreen ? doc.exitFullscreen() : doc.webkitExitFullscreen()).catch(() => {});
        const r = root.requestFullscreen ? root.requestFullscreen({ navigationUI: 'hide' }) : root.webkitRequestFullscreen();
        return Promise.resolve(r).catch(() => {});
      } catch (e) { return Promise.resolve(false); }
    }
    if (ios) aide();
    return Promise.resolve(false);
  }

  // ---------- ligne de la feuille « Options » (téléphone) ----------
  const ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" style="width:22px;height:22px"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
  let row = null;
  const majLigne = () => {
    if (!row) return;
    const on = !!fsEl();
    row.querySelector('.pe-lab').firstChild.textContent = on ? 'Quitter le plein écran' : 'Plein écran';
    row.querySelector('small').textContent = pe.aideSeulement ? "Ajoutez la formation à l'écran d'accueil." : 'Sans les barres du navigateur.';
  };
  const ligne = () => {
    if (row && row.isConnected) return true;
    const sh = doc.getElementById('m-sheet');
    if (!sh) return false;
    const font = sh.querySelector('.ms-font');
    const grp = font ? font.parentNode : sh.querySelector('.ms-group');
    if (!grp) return false;
    row = doc.createElement('button');
    row.type = 'button';
    row.className = 'ms-row pe-row';
    row.innerHTML = `<span class="ms-ico">${ICO}</span><span class="ms-lab pe-lab">Plein écran<small></small></span>`;
    row.addEventListener('click', () => {
      const ok = sh.querySelector('.ms-close');
      if (ok) ok.click();
      basculer();
    });
    if (font) font.after(row); else grp.appendChild(row);
    majLigne();
    return true;
  };

  const etat = () => {
    majLigne();
    root.classList.toggle('pe-app', app());
    root.classList.toggle('pe-aucun', !app() && !api && !ios);
    doc.dispatchEvent(new CustomEvent('pleinecran', { detail: { actif: pe.actif, app: app() } }));
  };
  const pe = {
    get possible() { return !app() && (api || ios); },
    get actif() { return app() || !!fsEl(); },
    get app() { return app(); },
    get aideSeulement() { return !app() && !api && ios; },
    basculer, aide, fermer,
  };
  window.pleinEcran = pe;
  if (!ligne()) {
    const obs = new MutationObserver(() => { if (ligne()) obs.disconnect(); });
    const go = () => { if (!ligne()) obs.observe(doc.body, { childList: true, subtree: true }); };
    if (doc.body) go(); else doc.addEventListener('DOMContentLoaded', go);
  }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach((ev) => doc.addEventListener(ev, etat));
  ['fullscreen', 'standalone'].forEach((m) => { const q = mq(`(display-mode: ${m})`); if (q.addEventListener) q.addEventListener('change', etat); });
  etat();
  window.addEventListener('load', etat);
})();
