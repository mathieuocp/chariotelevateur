// Visite guidée de l'écran de conduite, pour les personnes qui n'ont pas l'habitude des jeux ou des manettes.
// Au premier lancement d'une activité de conduite (ou par la carte « Découverte du simulateur ») : chaque zone de l'écran s'éclaire à tour de rôle, avec une
// phrase courte (lue par la narration si elle est active). La conduite est en pause pendant la visite.
// Suivant : bouton, Entrée, flèche droite ou bouton du bas (A) de la manette. Passer : Échap ou bouton (B).
// Case « Ne plus afficher » : mémorisée (store 'tourOff'). La visite se revoit depuis l'écran Pause.

import { padMap, stickOf, padLabels } from './padmap.js';
import { fnIcon, padIconsSVG, getKbHand, setKbHand } from './manette.js';

// Étape : [sélecteur (null = carte au centre ; tableau = zone qui englobe ces éléments), titre, phrase, commandes].
// Le titre affiché est celui du panneau éclairé (son en-tête à l'écran), sinon le titre donné ici.
// Commandes : [[touches], icône (src/manette.js), fonction] : une image par fonction, sans phrase.
// Les commandes suivent le périphérique branché (clavier, manette, écran tactile, pupitre), une seule fois.
// 5e élément { voice } : ce que la narration dit (plus complet que la phrase affichée). Sans voice : titre + phrase.
const WELCOME = [null, 'Découverte du simulateur', "Certaines aides à l'écran n'existent pas sur un vrai chariot.", null, { voice:
  "Bienvenue dans le simulateur. Cette visite présente chaque partie de l'écran, une à la fois. Certaines aides à l'écran n'existent pas sur un vrai chariot. Pour continuer, choisissez Suivant." }];
const SCREEN = [
  ['#hud-steps', 'À faire maintenant', "La prochaine action.", null, { voice:
    "Consultez d'abord ce panneau. Il affiche la prochaine action à faire. Ici, il vous demande d'attacher votre ceinture. La touche ou le bouton à utiliser est indiqué à côté. Chaque action suivante s'affichera au même endroit, une à la fois. Pour revoir les actions déjà faites, ouvrez l'historique." }],
  ['#hud-dash', 'Tableau de bord', "Touchez un bouton, ou utilisez sa touche.", null, { voice:
    "Le tableau de bord montre ce qui est actif : la ceinture, le moteur, le frein de stationnement et le klaxon. Il montre aussi la vitesse, le sens de marche et la hauteur des fourches. Un bouton allumé indique une fonction active. Vous pouvez aussi commander chaque fonction ici : cliquez sur son bouton, ou appuyez sur sa touche." }],
  ['#hud-bl', 'Stabilité', "Vert : stable. Jaune ou rouge : ralentissez.", null, { voice:
    "Ce panneau montre la stabilité du chariot, vu de dessus. Le triangle relie les 2 roues avant et le pivot de l'essieu arrière. Le point montre le centre de gravité du chariot et de sa charge. Il doit rester à l'intérieur du triangle. Les nombres donnent la part du poids sur chaque roue. Si le point approche du bord, le triangle passe au jaune, puis au rouge. Sous le triangle, la plaque de capacité donne la charge permise selon la hauteur. Faites l'essai : roulez, freinez et tournez, puis observez le point." }],
  ['#map-panel', 'Plan', "Suivez la flèche.", null, { voice:
    "Le plan montre le chariot vu de haut. Pendant un défi, une ligne trace le chemin jusqu'au prochain objectif : suivez-la. En conduite libre, le plan n'affiche pas de ligne." }],
];
const END = [
  ['#hud-tr', 'Évaluation', "Votre score.", null, { voice:
    "Ici, votre score. Le simulateur vérifie les règles de sécurité pendant toute la conduite. Le bilan s'affiche à la fin." }],
  ['#hud-tr [data-act="camera"]', 'Trois vues', "Vue extérieure, Vue cabine, Vue fourches.", null, { voice:
    "Ce bouton change la vue : Vue extérieure, Vue cabine, puis Vue fourches. La vue fourches aide à aligner les fourches avec la palette." }],
  [null, 'À vous de conduire', "Aucune limite de temps.", null, { voice:
    "À vous de conduire. Il n'y a aucune limite de temps. À la fin d'une manœuvre, posez les fourches au sol, à plat ou légèrement inclinées vers l'avant." }],
];
const row = (code) => `#ctrl-card .crow[data-codes^="${code}"]`;
const KB = [
  ['#ctrl-card', 'Commandes', "La touche à utiliser clignote.", null, { voice:
    "Le panneau des commandes s'adapte à l'appareil utilisé : clavier, manette ou écran tactile. La commande à utiliser maintenant clignote." }],
  [null, 'Le clavier', "Une couleur par tâche.", null, { kb: true, voice:
    "Le clavier complet. Chaque couleur regroupe une tâche. Orange : démarrer. Vert : rouler. Bleu : les fourches. Violet : regarder et klaxonner. Turquoise : le quai." }],
  [row('KeyB'), 'Démarrer', '', [[['B'], 'belt', 'Ceinture'], [['M'], 'key', 'Moteur'], [['P'], 'park', 'Frein de stationnement']]],
  [[row('KeyW'), row('Space')], 'Rouler', '', [[['↑'], 'fwd', 'Avancer'], [['↓'], 'rev', 'Ralentir, reculer'], [['←', '→'], 'wheel', 'Diriger'], [['Espace'], 'brake', 'Freiner']]],
  [[row('KeyR'), row('KeyY')], 'Fourches', '', [[['R', 'F'], 'lift', 'Lever · descendre'], [['T', 'G'], 'tilt', 'Incliner'], [['Y', 'U'], 'spread', 'Écarter · rapprocher']]],
  [[row('KeyK'), row('Escape')], 'Regarder', '', [[['K'], 'horn', 'Klaxon'], [['V'], 'eye', 'Derrière'], [['C'], 'cam', 'Changer de vue'], [['Échap'], 'pause', 'Pause']]],
];
const TOUCH = [
  ['#tw', 'Volant', '', [[[], 'wheel', 'Tourner avec le doigt']]],
  ['#tg', 'Inverseur', '', [[['AV'], 'fwd', 'Avancer'], [['N'], 'neutral', 'Neutre'], [['AR'], 'rev', 'Reculer']]],
  ['#tc .tk-pp', 'Pédales', '', [[['Accélérateur'], 'fwd', 'Rouler'], [['Frein'], 'brake', 'Arrêter']]],
  ['#tc .tk-levers', 'Leviers', '', [[['Levée'], 'lift', 'Lever · descendre'], [['Inclinaison'], 'tilt', 'Incliner'], [['Écartement'], 'spread', 'Écarter']]],
];
const PUP = [['#ctrl-card', 'Commandes', "Le pupitre fonctionne comme un vrai chariot."]];

// manette : le grand dessin de la manette (celui de la carte Commandes), au centre de l'écran. Les boutons de
// l'étape clignotent, les autres s'estompent. Aucun nom de bouton : l'image sur chaque bouton dit sa fonction.
// 5e élément de l'étape : { pad: [boutons à éclairer] } (selon la disposition choisie dans les Réglages).
function padSteps() {
  const m = padMap(), sid = (s) => (s === 'gauche' ? 'ls' : 'rs');
  const steer = sid(stickOf('steer')), forks = sid(stickOf('forks'));
  return [
    ['#ctrl-card .pad-icons', 'Commandes', "Le bouton à utiliser clignote."],
    [null, 'La manette', "Chaque bouton montre ce qu'il fait.", null, { pad: 'all' }],
    [null, 'Démarrer', '', null, { pad: [m.belt, m.engine, m.park] }],
    [null, 'Rouler', '', null, { pad: ['rt', 'lt', steer] }],
    [null, 'Fourches', '', null, { pad: [forks, 'dpad'] }],
    [null, 'Regarder et klaxonner', '', null, { pad: [m.horn, m.lookBack, m.lookLeft, m.lookRight, m.camera, m.pause] }],
  ];
}

// image du clavier : toutes les touches utilisées, une couleur par tâche (mêmes groupes que la carte Commandes).
// Rouler : flèches (main droite, par défaut) ou W A S D (main gauche) ; l'autre jeu reste gris (il fonctionne aussi).
const DRIVE = { droite: ['↑', '↓', '←', '→'], gauche: ['W', 'S', 'A', 'D'] };
const KB_GROUPS = (hand) => [
  ['start', 'Démarrer', ['B', 'M', 'P']],
  ['roll', 'Rouler', [...DRIVE[hand], 'Espace']],
  ['forks', 'Fourches', ['R', 'F', 'T', 'G', 'Y', 'U']],
  ['look', 'Regarder, klaxon', ['K', 'V', 'C', 'Z', 'X', 'Échap']],
  ['dock', 'Quai', ['Q', 'N']],
];
// dessin de la fonction, en alternance avec la lettre sur chaque touche utilisée (pour la mémoriser)
const KEY_IC = { B: 'belt', M: 'key', P: 'park', K: 'horn', '↑': 'fwd', '↓': 'rev', '←': 'left', '→': 'right', W: 'fwd', S: 'rev', A: 'left', D: 'right',
  Espace: 'brake', R: 'lift', F: 'lift', T: 'tilt', G: 'tilt', Y: 'spread', U: 'spread', V: 'eye', C: 'cam', Z: 'eye', X: 'eye', 'Échap': 'pause', Q: 'dock', N: 'dock' };
export function keyboardHTML(hand = getKbHand()) {
  const groups = KB_GROUPS(hand);
  const grp = (k) => { const g = groups.find((x) => x[2].includes(k)); return g ? g[0] : ''; };
  // clavier complet (disposition canadienne-française / QWERTY) : les touches inutilisées restent grises, avec
  // leur nom, pour qu'on repère où sont les touches utilisées
  const key = (k, w = 1) => {
    const g = grp(k), ic = g && KEY_IC[k];
    const face = ic ? `<b class="kf kl-t">${k}</b><b class="kf kl-i">${fnIcon(ic)}</b>` : k;
    return `<span class="kk ${g ? 'g-' + g + (ic ? ' alt' : '') : 'off'}${k.length > 2 ? ' wide' : ''}" style="--w:${w}">${face}</span>`;
  };
  const gap = (w) => `<span class="kk gap" style="--w:${w}"></span>`;
  const row = (keys) => `<div class="kr">${keys.map((k) => (k === null ? gap(0.5) : Array.isArray(k) ? (k[0] === null ? gap(k[1]) : key(...k)) : key(k))).join('')}</div>`;
  const main = [
    row([['Échap', 1.5], [null, 13.5]]),
    row(['#', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', ['Retour', 2]]),
    row([['Tab', 1.5], 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '^', '¸', ['<', 1.5]]),
    row([['Verr. maj', 1.75], 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', 'È', ['Entrée', 2.25]]),
    row([['Maj', 2.25], 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', 'É', ['Maj', 2.75]]),
    row([['Ctrl', 1.5], ['Alt', 1.5], ['Espace', 9], ['Alt', 1.5], ['Ctrl', 1.5]]),
  ].join('');
  const arrows = `<div class="kb-arrows">${row([[null, 1], '↑', [null, 1]])}${row(['←', '↓', '→'])}</div>`;
  const legend = groups.map(([id, l]) => `<span class="kl"><i class="g-${id}"></i>${l}</span>`).join('');
  const hb = (h, l) => `<button type="button" data-hand="${h}" aria-pressed="${hand === h}">${l}</button>`;
  const sw = `<div class="kb-hand"><span>Configuration optionnelle : main pour rouler</span>${hb('droite', 'Droite · flèches')}${hb('gauche', 'Gauche · W A S D')}</div>`;
  return `<div class="kb-map"><div class="kb-keys" role="img" aria-label="Clavier : ${groups.map(([, l, k]) => `${l} : ${k.join(', ')}`).join('. ')}"><div class="kb-main">${main}</div>${arrows}</div><div class="kb-legend">${legend}</div>${sw}</div>`;
}

// grille des commandes : touches · image · fonction
export function itemsHTML(items, dev) {
  const lh = { '↑': 'W', '↓': 'S', '←': 'A', '→': 'D' };
  const key = (k) => (dev === 'kb' ? `<kbd>${getKbHand() === 'gauche' && lh[k] ? lh[k] : k}</kbd>` : `<span class="tk-chip">${k}</span>`);
  return `<div class="tour-items">${items.map(([keys, ic, label]) => `<div class="tour-item"><span class="ti-keys">${keys.map(key).join('')}</span>${fnIcon(ic)}<span class="ti-l">${label}</span></div>`).join('')}</div>`;
}
// texte lu : « B : ceinture. M : moteur. »
// à voix haute : symboles et abréviations en mots (la voix de synthèse lit « AV » comme un mot)
const SAY_KEY = { '↑': 'flèche haut', '↓': 'flèche bas', '←': 'flèche gauche', '→': 'flèche droite', AV: 'Avant', AR: 'Arrière', N: 'Neutre' };
const sayOf = ([, t, p, it, ex]) => (ex && ex.voice ? `${t}. ${ex.voice}` : `${t}. ${p}${it ? ' ' + itemsSay(it) : ''}`);
const itemsSay = (items) => items.map(([keys, , l]) => `${keys.length ? keys.map((k) => SAY_KEY[k] || k).join(' ou ') + ' : ' : ''}${l.toLowerCase()}.`).join(' ');

export function tourSteps(dev) {
  const ctrl = dev === 'pad' ? padSteps() : dev === 'touch' ? TOUCH : dev === 'pupitre' ? PUP : KB;
  return [WELCOME, ...SCREEN, ...ctrl, ...END];
}

export class GuidedTour {
  constructor(app, store) {
    this.app = app; this.store = store; this.i = 0; this.on = false;
    const el = this.el = document.createElement('div');
    el.id = 'tour'; el.className = 'screen hidden'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tour-t');
    el.innerHTML = `<div class="tour-spot" aria-hidden="true"></div>
      <div class="tour-card">
        <div class="tour-n" id="tour-n"></div>
        <h3 id="tour-t"></h3>
        <p id="tour-p"></p>
        <div id="tour-items"></div>
        <div class="tour-acts">
          <button type="button" id="tour-prev">Précédent</button>
          <button type="button" id="tour-next" class="primary">Suivant</button>
        </div>
        <div class="tour-foot">
          <label class="tour-off"><input type="checkbox" id="tour-off"> Ne plus afficher</label>
          <button type="button" id="tour-skip" class="tour-skip">Passer la visite</button>
        </div>
        <p class="tour-pad"></p>
      </div>`;
    document.body.appendChild(el);
    el.querySelector('#tour-next').addEventListener('click', () => this.go(1));
    el.querySelector('#tour-prev').addEventListener('click', () => this.go(-1));
    el.querySelector('#tour-skip').addEventListener('click', () => this.close());
    el.querySelector('#tour-off').addEventListener('change', (e) => this.store.set('tourOff', e.target.checked));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); this.go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); this.go(-1); }
    });
    window.addEventListener('resize', () => { if (this.on) this.place(); });
  }

  // zone d'une étape : union des éléments visibles (null si aucun)
  rect(sel) {
    const sels = Array.isArray(sel) ? sel : [sel];
    let r = null;
    for (const q of sels) {
      const t = document.querySelector(q);
      if (!t || (t.offsetParent === null && !(t instanceof SVGElement))) continue;
      const b = t.getBoundingClientRect();
      if (b.width < 6 || b.height < 6) continue;
      r = r ? { left: Math.min(r.left, b.left), top: Math.min(r.top, b.top), right: Math.max(r.right, b.right), bottom: Math.max(r.bottom, b.bottom) } : { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
    }
    if (r) { r.width = r.right - r.left; r.height = r.bottom - r.top; }
    return r && r.width > 12 && r.height > 12 ? r : null;
  }

  // étapes dont la zone est visible à l'écran (sur téléphone, certains cadres sont cachés) ; seulement les
  // commandes dont l'exercice a besoin (le positionneur de fourches n'est montré que s'il sert)
  steps() {
    const spread = !this.app.exUses || this.app.exUses('spread');
    return tourSteps(this.app.inputDevice()).filter(([sel]) => !sel || this.rect(sel))
      .map((st) => (st[3] && !spread ? [st[0], st[1], st[2], st[3].filter((it) => it[1] !== 'spread'), ...st.slice(4)] : st));
  }

  // au début d'une activité de conduite : seulement si la personne ne l'a pas désactivée
  // force : carte « Découverte du simulateur »
  maybeStart(force) {
    if (this.app.vr && this.app.vr.active) return;
    if (!force && (this.store.get('tourOff', false) || navigator.webdriver)) return;
    // la présentation d'entrée (≈ 3 s) cache le HUD : la visite commence quand elle est finie
    if (this.app.intro) { requestAnimationFrame(() => this.maybeStart(force)); return; }
    this.start();
  }

  start() {
    const app = this.app;
    if (app.mode !== 'play' && app.mode !== 'pause') return;
    app.input.resetThrottle();
    // la présentation d'entrée cache le HUD et se fige pendant la pause : on la termine pour que la visite montre les panneaux
    if (app.intro) { app.intro = null; document.body.classList.remove('intro'); app.camSnap = true; if (app.updateHud) app.updateHud(); }
    // panneau Stabilité dessiné même si le chariot n'a pas encore roulé (après la présentation d'entrée)
    if (app.fl && !app.fl.mp && app.fl.updateStability) { try { app.fl.updateStability(0, app.world); app.updateHud(); } catch { /* le prochain pas le dessinera */ } }
    app.mode = 'pause';
    // carte des commandes repliée : ouverte pendant la visite, puis repliée de nouveau
    this.refold = !app.ctrlVisible && app.inputDevice() !== 'touch';
    if (this.refold) app.toggleControls();
    this.list = this.steps();
    this.i = 0; this.on = true;
    app.showScreen('#tour');
    this.el.querySelector('#tour-off').checked = !!this.store.get('tourOff', false);
    this.show();
  }

  go(d) {
    const n = this.i + d;
    if (n < 0) return;
    if (n >= this.list.length) { this.seen(); this.close(); return; }
    this.i = n; this.show();
  }

  show() {
    const [sel, title0, text, items] = this.list[this.i], last = this.i === this.list.length - 1;
    const title = this.panelTitle(sel) || title0, dev = this.app.inputDevice();
    this.el.querySelector('#tour-n').textContent = `${this.i + 1} / ${this.list.length}`;
    // ligne de la manette : seulement si une manette est branchée
    const tp = this.el.querySelector('.tour-pad');
    tp.textContent = `Manette : ${padLabels().next} = Suivant`;
    tp.style.display = this.app.padConnected && this.app.padConnected() ? '' : 'none';
    this.el.querySelector('#tour-t').textContent = title;
    this.el.querySelector('#tour-p').textContent = text;
    this.el.querySelector('#tour-p').hidden = !text;
    const extra = this.list[this.i][4], box = this.el.querySelector('#tour-items');
    box.innerHTML = items ? itemsHTML(items, dev) : extra && extra.pad ? `<div class="tour-pad-big">${padIconsSVG()}</div>` : extra && extra.kb ? keyboardHTML() : '';
    if (extra && extra.pad && extra.pad !== 'all') box.querySelectorAll('.pbtn').forEach((g) => g.classList.toggle('hl', extra.pad.includes(g.dataset.b)));
    if (extra && extra.pad === 'all') box.firstElementChild.classList.add('all');
    // choix de la main qui conduit : enregistré ; la carte Commandes et les consignes suivent
    if (extra && extra.kb) box.onclick = (e) => {
      const b = e.target.closest('[data-hand]'); if (!b) return;
      const app = this.app; app.settings.hand = b.dataset.hand; setKbHand(app.settings.hand);
      if (app.saveSettings) app.saveSettings();
      box.innerHTML = keyboardHTML(); if (app.renderControls) app.renderControls();
      this.el.querySelector('#tour-next').focus();   // Entrée continue la visite
    };
    else box.onclick = null;
    this.el.classList.toggle('wide', !!(extra && (extra.pad || extra.kb)));
    this.el.classList.toggle('items', !!items);
    this.el.querySelector('#tour-prev').disabled = this.i === 0;
    this.el.querySelector('#tour-next').textContent = last ? 'Commencer' : 'Suivant';
    this.say = sayOf(this.list[this.i]);
    this.place();
    const next = this.el.querySelector('#tour-next');
    next.focus({ preventScroll: true });
    const pn = this.app.padnav;
    if (pn && pn.active) pn.setFocus(next);
    this.app.speakPage(this.say);
  }

  // titre du panneau éclairé, tel qu'il s'affiche (en-tête visible du panneau)
  panelTitle(sel) {
    if (!sel || Array.isArray(sel)) return '';
    const t = document.querySelector(sel), h = t && t.querySelector(':scope > .ptitle');
    if (!h) return '';
    const parts = [...h.children].filter((c) => c.offsetParent !== null && c.tagName === 'SPAN' && !c.id && c.textContent.trim());
    return (parts.length ? parts[0].textContent : h.childElementCount ? '' : h.textContent).trim();
  }

  // projecteur sur la zone et carte placée à côté (sans la cacher)
  place() {
    const [sel] = this.list[this.i], spot = this.el.querySelector('.tour-spot'), card = this.el.querySelector('.tour-card');
    const W = innerWidth, H = innerHeight;
    card.style.left = card.style.top = card.style.width = '';
    const r = sel && this.rect(sel);
    if (!r) {
      spot.style.cssText = `left:${W / 2}px;top:${H / 2}px;width:0;height:0`;
      this.el.classList.add('center');
      return;
    }
    this.el.classList.remove('center');
    const m = 8;
    spot.style.cssText = `left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px`;
    let cw = card.offsetWidth, ch = card.offsetHeight;
    const gap = 18;
    // à droite, à gauche, dessous ou dessus de la zone, selon la place
    let x, y;
    if (r.right + gap + cw < W - 8) { x = r.right + gap; y = r.top; }
    else if (r.left - gap - cw > 8) { x = r.left - gap - cw; y = r.top; }
    else if (r.bottom + gap + ch < H - 8) { x = r.left; y = r.bottom + gap; }
    else if (r.top - gap - ch > 8) { x = r.left; y = r.top - gap - ch; }
    else {
      // aucune place pour la carte entière (téléphone à l'horizontale) : elle se rétrécit dans la plus grande
      // bande libre, à gauche ou à droite de la zone, pour ne jamais la cacher
      const left = r.left - gap - 8, right = W - r.right - gap - 8, w = Math.max(left, right);
      if (w >= 240) {
        card.style.width = `${Math.floor(w)}px`;
        cw = card.offsetWidth; ch = card.offsetHeight;
        x = left >= right ? r.left - gap - cw : r.right + gap; y = r.top + r.height / 2 - ch / 2;
      } else { x = r.left; y = r.top - gap - ch; }
    }
    x = Math.max(8, Math.min(W - cw - 8, x)); y = Math.max(8, Math.min(H - ch - 8, y));
    card.style.left = `${x}px`; card.style.top = `${y}px`;
  }

  // visite écoutée jusqu'au bout : crochet vert sur la carte Découverte
  seen() {
    this.store.set('tourSeen', true);
    document.querySelectorAll('.discover-card').forEach((c) => c.classList.add('seen'));
  }

  close() {
    if (!this.on) return;
    this.on = false;
    if (this.refold && this.app.ctrlVisible) this.app.toggleControls();
    this.app.narrator && this.app.narrator.stop && this.app.narrator.stop();
    this.app.resume();
  }
}

export const tourTexts = () => [...new Set(['kb', 'touch', 'pupitre', 'pad'].flatMap((d) => tourSteps(d).map(sayOf)))];
