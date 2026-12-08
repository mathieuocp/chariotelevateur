// Navigation dans les menus à la manette (croix directionnelle / stick gauche,
// A = valider, B = retour, LB / RB = onglets, Start = reprendre).
// Navigation spatiale : on se déplace vers l'élément le plus proche dans la direction choisie.

const SEL = 'button, input, select, [data-tab]';
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export class PadNav {
  constructor(app) {
    this.app = app;
    this.prev = [];
    this.dirHeld = null;
    this.dirT = 0;
    this.current = null;
    this.active = false;
    window.addEventListener('mousedown', () => this.clearFocus(), true);
    window.addEventListener('gamepadconnected', (e) => this.app.onPadChange && this.app.onPadChange(e));
    window.addEventListener('gamepaddisconnected', (e) => this.app.onPadChange && this.app.onPadChange(e));
  }

  container() {
    const screens = [...document.querySelectorAll('.screen')].filter((s) => !s.classList.contains('hidden'));
    if (screens.length) return screens[screens.length - 1];
    if (this.app.mode === 'demo') return document.querySelector('#demo-cap');
    if (this.app.mode === 'explore') return document.querySelector('#explore');
    return null;
  }

  candidates(root) {
    return [...root.querySelectorAll(SEL)].filter((el) => {
      if (el.disabled || el.classList.contains('hidden')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && el.offsetParent !== null;
    });
  }

  setFocus(el) {
    if (this.current) this.current.classList.remove('padfocus');
    this.current = el;
    if (!el) return;
    el.classList.add('padfocus');
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  clearFocus() {
    if (this.current) this.current.classList.remove('padfocus');
    this.current = null;
    this.active = false;
  }

  move(dir) {
    const root = this.container();
    if (!root) return;
    const list = this.candidates(root);
    if (!list.length) return;
    if (!this.current || !list.includes(this.current)) { this.setFocus(this.defaultFocus(root, list)); return; }
    const [dx, dy] = DIRS[dir];
    const a = this.current.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of list) {
      if (el === this.current) continue;
      const b = el.getBoundingClientRect();
      const bx = b.left + b.width / 2, by = b.top + b.height / 2;
      const along = (bx - ax) * dx + (by - ay) * dy;
      if (along <= 4) continue;
      const across = Math.abs((bx - ax) * dy) + Math.abs((by - ay) * dx);
      const score = along + across * 2.5;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (best) this.setFocus(best);
  }

  defaultFocus(root, list) {
    if (root.id === 'inspection') { const f = root.querySelector('.ic .choice button, .insp-row button'); if (f && !root.querySelector('#insp-result:not(.hidden)')) return f; }
    // onglet Conduite : la première activité (carte recommandée) plutôt que le premier bouton de la page
    const ex = list.find((el) => el.closest('#tab-ex') && el.matches('[data-ex]'));
    if (ex) return ex;
    return list.find((el) => el.classList.contains('primary')) || list[0];
  }

  activate() {
    const root = this.container();
    if (!root) return;
    if (!this.current || !root.contains(this.current) || this.current.offsetParent === null) {
      this.setFocus(this.defaultFocus(root, this.candidates(root)));
      return;
    }
    const el = this.current;
    if (el.tagName === 'SELECT') {
      el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
      el.dispatchEvent(new Event('change', { bubbles: true }));
    } else if (el.tagName === 'INPUT' && el.type === 'checkbox') {
      el.click();
    } else if (el.tagName === 'INPUT') {
      el.focus();
    } else {
      el.click();
      // si l'élément a disparu (changement d'écran), on repartira du bouton par défaut
      requestAnimationFrame(() => { if (this.current && this.current.offsetParent === null) { this.current.classList.remove('padfocus'); this.current = null; } });
    }
  }

  back() {
    const app = this.app;
    const click = (sel) => { const el = document.querySelector(sel); if (el && el.offsetParent !== null) el.click(); };
    if (app.tour && app.tour.on) { click('#tour-skip'); if (this.current) this.current.classList.remove('padfocus'); this.current = null; return; }
    switch (app.mode) {
      case 'inspection': click('#insp-cancel'); break;
      case 'brief': click('#brief-back'); break;
      case 'pause': click('#pause [data-act="resume"]'); break;
      case 'report': click('#report [data-act="menu"]'); break;
      case 'quiz': click('#qz-quit') ; click('#qz-close'); break;
      case 'demo-end': click('#demo-end [data-act="demo-menu"]'); break;
      case 'demo': click('#demo-cap [data-act="demo-quit"]'); break;
      case 'explore': click('#explore [data-act="xp-back"]'); break;
      case 'proc': app.closeProcedure(); app.selectTab(app.currentTab || 'ex'); break;
    }
    if (this.current) this.current.classList.remove('padfocus');
    this.current = null;
  }

  tab(step) {
    // onglets : au menu, et aussi depuis « Le chariot » (vue 3D des pièces) : on en sort d'abord
    const xp = this.app.mode === 'explore';
    if (this.app.mode !== 'menu' && !xp) return;
    const tabs = [...document.querySelectorAll('.tabs button[data-tab]')];
    const i = xp ? tabs.findIndex((t) => t.dataset.tab === 'discover') : tabs.findIndex((t) => t.classList.contains('active'));
    const n = tabs[(i + step + tabs.length) % tabs.length];
    n.click();
    this.setFocus(n);
  }

  // Appelée à chaque image, AVANT la mise à jour de la conduite
  poll(dt) {
    const gp = this.app.input.navPad();
    if (!gp) { this.prev = []; return; }
    const b = gp.buttons.map((x) => x.pressed);
    const edge = (i) => b[i] && !this.prev[i];
    const mode = this.app.mode;
    const navigable = mode !== 'play';
    // direction (croix ou stick gauche) avec répétition
    const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
    let dir = null;
    if (b[12] || ay < -0.6) dir = 'up';
    else if (b[13] || ay > 0.6) dir = 'down';
    else if (b[14] || ax < -0.6) dir = 'left';
    else if (b[15] || ax > 0.6) dir = 'right';
    if (b.some(Boolean)) this.active = true;
    if (navigable && this.active) {
      const root = this.container();
      if (root && (!this.current || !root.contains(this.current) || this.current.offsetParent === null)) {
        const list = this.candidates(root);
        if (list.length) this.setFocus(this.defaultFocus(root, list));
      }
    }
    if (navigable) {
      if (dir && dir !== this.dirHeld) { this.move(dir); this.dirT = 0.4; this.active = true; }
      else if (dir) { this.dirT -= dt; if (this.dirT <= 0) { this.move(dir); this.dirT = 0.14; } }
      if (edge(0)) { this.active = true; this.activate(); }
      if (edge(1)) this.back();
      if (edge(4)) this.tab(-1);
      if (edge(5)) this.tab(1);
      if (edge(9) && mode === 'pause') this.app.resume();
      // A ne doit pas déclencher le klaxon en entrant dans l'exercice
      if (this.app.mode === 'play') this.app.input.swallowA = true;
    } else if (this.current) {
      this.clearFocus();
    }
    this.dirHeld = dir;
    this.prev = b;
  }
}
