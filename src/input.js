// Entrées : clavier, manette (Gamepad API), pupitre physique et commandes tactiles
import { findGamePad } from './gamepad.js';
import { Pupitre } from './pupitre.js';

const lsStore = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); } catch { /* indisponible */ } },
};

const ACTION_KEYS = {
  Tab: 'controls', KeyQ: 'dock-lock', KeyN: 'dock-level', KeyB: 'belt', KeyE: 'engine', KeyP: 'park', KeyC: 'camera', Escape: 'pause', KeyM: 'mute',
};

export class Input {
  constructor() {
    this.keys = new Set();
    this.hold = {};
    this.mouseAxis = { lift: 0, tilt: 0, spread: 0 }; // leviers actionnés à la souris (cabine)
    this.joy = { x: 0, y: 0, active: false };
    this.handlers = [];
    this.padPrev = [];
    this.enabled = true;
    this.pupitre = new Pupitre(lsStore);
    this.pupPrev = {};
    // Accélérateur au clavier « à crans » : chaque appui sur ↑ ou W ajoute un cran qui RESTE en position
    // (la vitesse est conservée sans tenir la touche). ↓ ou S : en roulant vers l'avant, coupe
    // l'accélérateur et freine tant qu'on tient la touche ; à l'arrêt, un nouvel appui passe en marche
    // arrière (crans négatifs). Symétrique en marche arrière.
    this.kbThr = 0;
    this.kbBrakeKey = null;     // touche qui freine tant qu'elle est tenue
    this.kbLastStep = 0;
    this.vehicle = null;        // () => { v, engineOn, parkBrake } fourni par l'application
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat && ACTION_KEYS[e.code]) this.fire(ACTION_KEYS[e.code]);
      if (this.enabled) {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') this.throttleKey(1, e);
        if (e.code === 'KeyS' || e.code === 'ArrowDown') this.throttleKey(-1, e);
        if (e.code === 'Space') this.kbThr = 0;
      }
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); if (e.code === this.kbBrakeKey) this.kbBrakeKey = null; });
    window.addEventListener('blur', () => { this.keys.clear(); this.hold = {}; this.kbThr = 0; this.kbBrakeKey = null; });
  }

  // Un appui (ou une répétition de touche tenue) sur ↑/W (dir = 1) ou ↓/S (dir = −1)
  throttleKey(dir, e) {
    const now = performance.now();
    if (e.repeat && (this.kbBrakeKey || now - this.kbLastStep < 110)) return;   // touche tenue : un cran toutes les 0,11 s
    const v = this.vehicle ? this.vehicle().v : 0;
    const moving = Math.abs(v) > 0.15 ? Math.sign(v) : 0;
    if (this.kbThr * dir < 0 || (this.kbThr === 0 && moving && moving !== dir)) {
      // sens opposé à la marche : on coupe l'accélérateur et on freine tant que la touche est tenue
      this.kbThr = 0;
      this.kbBrakeKey = e.code;
    } else {
      this.kbThr = Math.max(-1, Math.min(1, Math.round((this.kbThr + dir * 0.1) * 10) / 10));   // crans de 10 %
    }
    this.kbLastStep = now;
  }

  resetThrottle() { this.kbThr = 0; this.kbBrakeKey = null; }

  onAction(fn) { this.handlers.push(fn); }
  fire(a) { for (const h of this.handlers) h(a); }

  bindTouch(root) {
    root.querySelectorAll('[data-hold]').forEach((el) => {
      const name = el.dataset.hold;
      const on = (e) => { e.preventDefault(); this.hold[name] = true; el.classList.add('pressed'); };
      const off = () => { this.hold[name] = false; el.classList.remove('pressed'); };
      el.addEventListener('pointerdown', on);
      el.addEventListener('pointerup', off);
      el.addEventListener('pointercancel', off);
      el.addEventListener('pointerleave', off);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    });
    root.querySelectorAll('[data-tap]').forEach((el) => {
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); this.fire(el.dataset.tap); });
    });
    const joy = root.querySelector('#joy');
    const knob = root.querySelector('#joy-knob');
    if (joy) {
      let id = null;
      const move = (e) => {
        const r = joy.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
        const l = Math.hypot(dx, dy);
        if (l > 1) { dx /= l; dy /= l; }
        this.joy.x = dx; this.joy.y = dy;
        knob.style.transform = `translate(${dx * r.width * 0.32}px, ${dy * r.height * 0.32}px)`;
      };
      joy.addEventListener('pointerdown', (e) => { e.preventDefault(); id = e.pointerId; joy.setPointerCapture(id); this.joy.active = true; move(e); });
      joy.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
      const end = (e) => { if (e.pointerId !== id) return; id = null; this.joy = { x: 0, y: 0, active: false }; knob.style.transform = ''; };
      joy.addEventListener('pointerup', end);
      joy.addEventListener('pointercancel', end);
    }
  }

  // Manette utilisée pour naviguer dans les menus (pupitre traduit au format standard)
  navPad() {
    const pg = this.pupitre.find();
    if (pg) return this.pupitre.virtualPad(pg);
    return findGamePad();
  }

  pollPupitre(gp) {
    const s = this.pupitre.read(gp);
    const prev = this.pupPrev;
    if (s.camera && !prev.camera) this.fire('camera');
    if (s.pause && !prev.pause) this.fire('pause');
    this.pupPrev = s;
    const dir = s.gear === 'AV' ? 1 : s.gear === 'AR' ? -1 : 0;
    const inchBrake = s.inch > 0.85 ? (s.inch - 0.85) / 0.15 : 0;
    return {
      pupitre: true,
      gear: s.gear,
      accel: s.accel,
      steer: s.steer,
      throttle: dir * s.accel * (1 - 0.85 * s.inch),
      brake: Math.max(s.brake, inchBrake),
      lift: s.lift,
      tilt: s.tilt,
      spread: s.spread || 0,
      horn: s.horn,
      lookBack: s.look,
      fine: s.fine,
      abs: { park: s.park, belt: s.belt, engine: s.key },
    };
  }

  pollPad() {
    const pg = this.pupitre.find();
    if (pg) return this.pollPupitre(pg);
    const gp = findGamePad();
    if (!gp) return null;
    {
      const b = gp.buttons.map(x => x.pressed);
      const edge = (i, a) => { if (b[i] && !this.padPrev[i]) this.fire(a); };
      edge(2, 'belt'); edge(3, 'camera'); edge(5, 'park'); edge(8, 'engine'); edge(9, 'pause'); edge(12, 'dock-level'); edge(13, 'dock-lock');
      this.padPrev = b;
      if (!b[0]) this.swallowA = false;
      const dz = (v) => (Math.abs(v) < 0.15 ? 0 : v);
      // direction : courbe progressive (petit mouvement du manche = petit braquage) pour viser sans à-coups
      const prog = (v) => { const a = Math.abs(v); return a < 0.15 ? 0 : Math.sign(v) * ((a - 0.15) / 0.85) ** 1.8; };
      return {
        steer: -prog(gp.axes[0] || 0),
        // gâchettes : courbe progressive (le début de la course donne un départ doux)
        throttle: ((gp.buttons[7]?.value || 0) ** 1.6) - ((gp.buttons[6]?.value || 0) ** 1.6),
        // manche droit, comme le levier d'un vrai chariot : tirer vers soi = lever, pousser = descendre ;
        // à droite = incliner vers l'arrière (fourches qui remontent), à gauche = vers l'avant
        lift: prog(gp.axes[3] || 0),
        tilt: prog(gp.axes[2] || 0) * 0.8,
        spread: (b[15] ? 1 : 0) - (b[14] ? 1 : 0),   // croix : droite = écarter, gauche = rapprocher
        // bouton de frein (tout ou rien) : l'effort monte en ≈ 0,7 s, comme un pied qui appuie progressivement
        horn: b[0] && !this.swallowA, brake: (this.padBrake = b[1] ? Math.min(1, (this.padBrake || 0.3) + 0.02) : 0), lookBack: b[4],
      };
    }
    return null;
  }

  get() {
    const k = this.keys, h = this.hold;
    const any = (...c) => c.some(x => k.has(x));
    // l'accélérateur à crans retombe à zéro si le moteur est arrêté ou le frein de stationnement serré
    const veh = this.vehicle ? this.vehicle() : null;
    if (veh && (!veh.engineOn || veh.parkBrake)) this.kbThr = 0;
    let throttle = h.fwd || h.rev ? (h.fwd ? 1 : 0) - (h.rev ? 1 : 0) : this.kbThr;
    let steer = (any('KeyA', 'ArrowLeft') ? 1 : 0) - (any('KeyD', 'ArrowRight') ? 1 : 0);
    let lift = (any('KeyR', 'PageUp') || h['lift+'] ? 1 : 0) - (any('KeyF', 'PageDown') || h['lift-'] ? 1 : 0);
    let tilt = (any('KeyT') || h['tilt+'] ? 1 : 0) - (any('KeyG') || h['tilt-'] ? 1 : 0);
    if (!lift && this.mouseAxis.lift) lift = this.mouseAxis.lift;
    if (!tilt && this.mouseAxis.tilt) tilt = this.mouseAxis.tilt;
    // positionneur de fourches : Y = écarter, U = rapprocher (souris : levier tiré = rapprocher)
    let spread = (any('KeyY') || h['spread+'] ? 1 : 0) - (any('KeyU') || h['spread-'] ? 1 : 0);
    if (!spread && this.mouseAxis.spread) spread = -this.mouseAxis.spread;
    let brake = any('Space') || h.brake || this.kbBrakeKey ? 1 : 0;
    let horn = any('KeyH') || !!h.horn;
    let lookBack = any('KeyV') || !!h.look;
    const fine = any('ShiftLeft', 'ShiftRight') || !!h.fine;
    let analogSteer = false, analogLift = false;
    if (this.joy.active) {
      steer = -this.joy.x;
      throttle = Math.abs(this.joy.y) > 0.12 ? -this.joy.y : 0;
      analogSteer = true;
    }
    // manettes du casque de RV (si une session est ouverte), sinon manette / pupitre
    const pad = this.xrPad || this.pollPad();
    let abs = null, gear = null, accelPedal = 0, padSteer = false;
    if (pad && pad.pupitre) {
      // Pupitre physique : commandes analogiques qui remplacent le clavier
      steer = pad.steer; analogSteer = true;
      if (Math.abs(throttle) < 0.01 || Math.abs(pad.throttle) > 0.01) throttle = pad.throttle;
      if (!lift && pad.lift) { lift = pad.lift; analogLift = true; }
      if (!tilt) tilt = pad.tilt;
      if (!spread && pad.spread) spread = pad.spread;
      horn = horn || pad.horn;
      brake = Math.max(brake, pad.brake);
      lookBack = lookBack || pad.lookBack;
      abs = pad.abs; gear = pad.gear; accelPedal = pad.accel;
    } else if (pad) {
      if (pad.steer) { steer = pad.steer; analogSteer = true; padSteer = true; }
      if (Math.abs(pad.throttle) > 0.05) throttle = pad.throttle;
      if (pad.lift) { lift = pad.lift; analogLift = true; }
      if (pad.tilt) tilt = pad.tilt;
      if (pad.spread) spread = pad.spread;
      horn = horn || pad.horn;
      brake = Math.max(brake, pad.brake);
      lookBack = lookBack || pad.lookBack;
    }
    if (!this.enabled) { this.kbThr = 0; this.kbBrakeKey = null; }
    if (!this.enabled) return { throttle: 0, steer: 0, lift: 0, tilt: 0, spread: 0, brake: 0, horn: false, lookBack: false, fine: false };
    // clavier et manche de manette : la commande fait TOURNER le volant (vitesse de rotation) ; relâchée, le volant
    // reste où il est, comme sur un vrai chariot. Volant du pupitre et manche tactile : position du volant.
    const rateSteer = !analogSteer || padSteer;
    return { throttle, steer, lift, tilt, spread, brake, horn, lookBack, fine: fine || !!(pad && pad.fine), analogSteer, padSteer, rateSteer, analogLift, abs, gear, accelPedal };
  }
}
