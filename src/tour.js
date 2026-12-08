// Visite guidée de l'écran de conduite, pour les personnes qui n'ont pas l'habitude des jeux ou des manettes.
// Au premier lancement d'une activité de conduite (ou par la carte « Découverte du simulateur ») : chaque zone de l'écran s'éclaire à tour de rôle, avec une
// phrase courte (lue par la narration si elle est active). La conduite est en pause pendant la visite.
// Suivant : bouton, Entrée, flèche droite ou bouton du bas (A) de la manette. Passer : Échap ou bouton (B).
// Case « Ne plus afficher » : mémorisée (store 'tourOff'). La visite se revoit depuis l'écran Pause.

import { PAD_ACTIONS, PAD_BUTTONS, padMap, stickOf } from './padmap.js';

// Étape : [sélecteur (null = carte au centre ; tableau = zone qui englobe ces éléments), titre, phrase].
// Les commandes sont présentées selon le périphérique branché (clavier, manette, écran tactile, pupitre),
// une seule fois : les autres étapes ne les répètent pas.
const WELCOME = [null, 'Découverte du simulateur', "Voici l'écran, zone par zone. Plusieurs aides affichées n'existent pas sur un vrai chariot. Elles montrent ce qui est difficile à observer : l'équilibre, la charge, le chemin à suivre. Le chariot reste immobile pendant la visite."];
const SCREEN = [
  ['#hud-steps', 'Quoi faire', "Lisez toujours ce cadre. La ligne « À faire maintenant » donne la prochaine action."],
  ['#hud-dash', 'Tableau de bord', "La ceinture, le moteur, le frein et la vitesse. Vous pouvez cliquer sur ces voyants."],
  ['#hud-bl', 'État du chariot', "Aide du simulateur. L'équilibre et la charge, qu'on ne voit pas sur un vrai chariot. Vert : tout va bien. Jaune ou rouge : ralentissez."],
  ['#map-panel', 'Le plan', "Aide du simulateur. Le plan montre où aller. Suivez la flèche et les points de couleur au sol."],
];
const END = [
  ['#hud-tr', 'Score et pause', "Votre score et le temps. En cas de doute, appuyez sur Pause : le chariot s'arrête."],
  [null, 'À vous de conduire', "Prenez votre temps. Il n'y a aucune limite de temps pour apprendre."],
];
const KB = [
  ['#ctrl-card', 'Les commandes : clavier', "Cette carte rappelle les touches. Elle reste à l'écran. La touche utile clignote."],
  ['#ctrl-card .crow[data-codes^=\"KeyB\"]', 'Démarrer', "B : ceinture. E : moteur. P : frein de stationnement. Klaxonnez avec H avant de partir."],
  [['#ctrl-card .crow[data-codes^=\"KeyW\"]', '#ctrl-card .crow[data-codes^=\"Space\"]'], 'Rouler', "W ou flèche haut : avancer. S ou flèche bas : ralentir, puis reculer. A et D ou les flèches : diriger. Espace : freiner."],
  [['#ctrl-card .crow[data-codes^=\"KeyR\"]', '#ctrl-card .crow[data-codes^=\"KeyY\"]'], 'Les fourches', "R : lever. F : descendre. T et G : incliner le mât. Y et U : écarter ou rapprocher les fourches."],
  [['#ctrl-card .crow[data-codes^=\"KeyH\"]', '#ctrl-card .crow[data-codes^=\"Escape\"]'], 'Regarder', "V : regarder derrière. C : changer de caméra. Échap : pause."],
];
const TOUCH = [
  ['#tw', 'Le volant', "Posez le doigt sur le volant et tournez-le."],
  ['#tg', 'Avancer ou reculer', "AV : avancer. N : neutre. AR : reculer."],
  ['#tc .tk-pp', 'Les pédales', "Appuyez sur Accél. pour rouler. Appuyez sur Frein pour arrêter."],
  ['#tc .tk-levers', 'Les fourches', "Glissez un levier vers le haut ou vers le bas : levée, inclinaison, écartement."],
];
const PUP = [['#ctrl-card', 'Les commandes : pupitre', "Le pupitre fonctionne comme un vrai chariot. Cette carte rappelle chaque commande."]];

// manette : textes tirés de la disposition choisie dans les Réglages (src/padmap.js)
const SAY = { up: 'Flèche haut', down: 'Flèche bas', view: 'Bouton Affichage', menu: 'Bouton Menu', ls: 'Manche gauche enfoncé', rs: 'Manche droit enfoncé' };
function padSteps() {
  const b = (id) => `.pbtn[data-b="${id}"]`;
  const m = padMap();
  const label = (a) => PAD_ACTIONS[a].label.replace(/ \(.*\)$/, '').replace(/^Cabine : /, '').toLowerCase();
  // [boutons à éclairer, « X : klaxon. A : regarder derrière. »]
  const group = (acts) => { const ids = acts.map((a) => m[a]); return [ids.map(b), acts.map((a) => `${SAY[m[a]] || PAD_BUTTONS[m[a]].mark} : ${label(a)}`).join('. ') + '.']; };
  const steer = stickOf('steer'), forks = stickOf('forks'), sid = (s) => (s === 'gauche' ? 'ls' : 'rs');
  const [startB, startT] = group(['belt', 'engine', 'park']);
  const [lookB, lookT] = group(['horn', 'lookBack', 'lookLeft', 'lookRight', 'camera', 'pause']);
  return [
    ['#ctrl-card .pad-icons', 'Les commandes : manette', "Cette petite manette reste ici, dans la carte Commandes. Chaque bouton montre l'icône de sa fonction. Le bouton à utiliser clignote."],
    [startB, 'Démarrer', startT],
    [[b('rt'), b('lt')], 'Les gâchettes', "Gâchette droite (RT) : avancer. Appuyez doucement pour rouler lentement. Gâchette gauche (LT) : freiner. Une fois arrêté, elle fait reculer."],
    [b(sid(steer)), 'Diriger', `Manche ${steer} : diriger le chariot, comme un volant.`],
    [b(sid(forks)), 'Les fourches', `Manche ${forks} : vers le haut ou le bas, lever ou descendre. Vers les côtés, incliner le mât.`],
    [b('dpad'), 'Écarter les fourches', "Pavé directionnel : flèche gauche pour écarter, flèche droite pour rapprocher."],
    [lookB, 'Les autres boutons', lookT],
  ];
}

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
        <div class="tour-acts">
          <button type="button" id="tour-prev">Précédent</button>
          <button type="button" id="tour-next" class="primary">Suivant</button>
        </div>
        <div class="tour-foot">
          <label class="tour-off"><input type="checkbox" id="tour-off"> Ne plus afficher</label>
          <button type="button" id="tour-skip" class="tour-skip">Passer la visite</button>
        </div>
        <p class="tour-pad">Manette : bouton du bas <b>(A)</b> = Suivant</p>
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

  // étapes dont la zone est visible à l'écran (sur téléphone, certains cadres sont cachés)
  steps() {
    return tourSteps(this.app.inputDevice()).filter(([sel]) => !sel || this.rect(sel));
  }

  // au début d'une activité de conduite : seulement si la personne ne l'a pas désactivée
  // force : carte « Découverte du simulateur »
  maybeStart(force) {
    if (this.app.vr && this.app.vr.active) return;
    if (!force && (this.store.get('tourOff', false) || navigator.webdriver)) return;
    this.start();
  }

  start() {
    const app = this.app;
    if (app.mode !== 'play' && app.mode !== 'pause') return;
    app.input.resetThrottle();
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
    const [, title, text] = this.list[this.i], last = this.i === this.list.length - 1;
    this.el.querySelector('#tour-n').textContent = `${this.i + 1} / ${this.list.length}`;
    this.el.querySelector('#tour-t').textContent = title;
    this.el.querySelector('#tour-p').textContent = text;
    this.el.querySelector('#tour-prev').disabled = this.i === 0;
    this.el.querySelector('#tour-next').textContent = last ? 'Commencer' : 'Suivant';
    this.place();
    const next = this.el.querySelector('#tour-next');
    next.focus({ preventScroll: true });
    const pn = this.app.padnav;
    if (pn && pn.active) pn.setFocus(next);
    this.app.speakPage(`${title}. ${text}`);
  }

  // projecteur sur la zone et carte placée à côté (sans la cacher)
  place() {
    const [sel] = this.list[this.i], spot = this.el.querySelector('.tour-spot'), card = this.el.querySelector('.tour-card');
    const W = innerWidth, H = innerHeight;
    card.style.left = card.style.top = '';
    const r = sel && this.rect(sel);
    if (!r) {
      spot.style.cssText = `left:${W / 2}px;top:${H / 2}px;width:0;height:0`;
      this.el.classList.add('center');
      return;
    }
    this.el.classList.remove('center');
    const m = 8;
    spot.style.cssText = `left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px`;
    const cw = card.offsetWidth, ch = card.offsetHeight, gap = 18;
    // à droite, à gauche, dessous ou dessus de la zone, selon la place
    let x, y;
    if (r.right + gap + cw < W - 8) { x = r.right + gap; y = r.top; }
    else if (r.left - gap - cw > 8) { x = r.left - gap - cw; y = r.top; }
    else if (r.bottom + gap + ch < H - 8) { x = r.left; y = r.bottom + gap; }
    else { x = r.left; y = r.top - gap - ch; }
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

export const tourTexts = () => [...new Set(['kb', 'touch', 'pupitre', 'pad'].flatMap((d) => tourSteps(d).map(([, t, p]) => `${t}. ${p}`)))];
