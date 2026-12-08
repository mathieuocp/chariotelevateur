// Visite guidée de l'écran de conduite, pour les personnes qui n'ont pas l'habitude des jeux ou des manettes.
// Au premier lancement d'une activité de conduite : chaque zone de l'écran s'éclaire à tour de rôle, avec une
// phrase courte (lue par la narration si elle est active). La conduite est en pause pendant la visite.
// Suivant : bouton, Entrée, flèche droite ou bouton du bas (A) de la manette. Passer : Échap ou bouton (B).
// Case « Ne plus afficher » : mémorisée (store 'tourOff'). La visite se revoit depuis l'écran Pause.

// [sélecteur de la zone (null = carte au centre), titre, phrase]
export const TOUR = [
  [null, 'Bienvenue au simulateur', "Voici l'écran en quelques points. Le chariot reste immobile pendant la visite."],
  ['#hud-steps', 'Quoi faire', "Lisez toujours ce cadre. La ligne « À faire maintenant » donne la prochaine action et la touche à utiliser."],
  ['#hud-dash', 'Tableau de bord', "La ceinture, le moteur et le frein. Vous pouvez aussi cliquer sur ces voyants."],
  ['#ctrl-card', 'Les commandes', "La liste des touches du clavier ou de la manette. Vous n'avez pas à l'apprendre : la touche utile est dans « À faire maintenant »."],
  ['#hud-bl', 'État du chariot', "L'équilibre et la charge du chariot. Vert : tout va bien. Jaune ou rouge : ralentissez."],
  ['#map-panel', 'Le plan', "Le plan montre où aller. Suivez la flèche et les points de couleur au sol."],
  // écran tactile (tablette, téléphone) : poste de conduite à l'écran
  ['#tw', 'Le volant', "Posez le doigt sur le volant et tournez-le."],
  ['#tg', 'Avancer ou reculer', "AV : avancer. N : neutre. AR : reculer."],
  ['#tc .tk-pp', 'Les pédales', "Appuyez sur Accél. pour rouler. Appuyez sur Frein pour arrêter."],
  ['#tc .tk-levers', 'Les fourches', "Glissez un levier vers le haut ou vers le bas : levée, inclinaison, écartement."],
  ['#hud-tr', 'Score et pause', "Votre score et le temps. En cas de doute, appuyez sur Pause : le chariot s'arrête."],
  [null, 'À vous de jouer', "Prenez votre temps. Il n'y a aucune limite de temps pour apprendre."],
];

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

  // étapes dont la zone est visible à l'écran (sur téléphone, certains cadres sont cachés)
  steps() {
    return TOUR.filter(([sel]) => {
      if (!sel) return true;
      const t = document.querySelector(sel);
      if (!t || t.offsetParent === null) return false;
      const r = t.getBoundingClientRect();
      return r.width > 20 && r.height > 20;
    });
  }

  // au début d'une activité de conduite : seulement si la personne ne l'a pas désactivée
  maybeStart() {
    if (this.store.get('tourOff', false) || navigator.webdriver || (this.app.vr && this.app.vr.active)) return;
    this.start();
  }

  start() {
    const app = this.app;
    if (app.mode !== 'play' && app.mode !== 'pause') return;
    app.input.resetThrottle();
    app.mode = 'pause';
    this.list = this.steps();
    this.i = 0; this.on = true;
    app.showScreen('#tour');
    this.el.querySelector('#tour-off').checked = !!this.store.get('tourOff', false);
    this.show();
  }

  go(d) {
    const n = this.i + d;
    if (n < 0) return;
    if (n >= this.list.length) { this.close(); return; }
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
    const t = sel && document.querySelector(sel);
    if (!t) {
      spot.style.cssText = `left:${W / 2}px;top:${H / 2}px;width:0;height:0`;
      this.el.classList.add('center');
      return;
    }
    this.el.classList.remove('center');
    const r = t.getBoundingClientRect(), m = 8;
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

  close() {
    if (!this.on) return;
    this.on = false;
    this.app.narrator && this.app.narrator.stop && this.app.narrator.stop();
    this.app.resume();
  }
}

export const tourTexts = () => TOUR.map(([, t, p]) => `${t}. ${p}`);
