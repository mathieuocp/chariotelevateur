// Entrées : clavier, manette (Gamepad API), pupitre physique et commandes tactiles
import { findGamePad } from './gamepad.js';
import { Pupitre } from './pupitre.js';
import { padMap, PAD_BUTTONS, PAD_ACTIONS } from './padmap.js';

const lsStore = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); } catch { /* indisponible */ } },
};

const ACTION_KEYS = {
  Tab: 'controls', KeyQ: 'dock-lock', KeyN: 'dock-level', KeyB: 'belt', KeyM: 'engine', KeyE: 'engine', KeyP: 'park', KeyC: 'camera', KeyO: 'overview', KeyL: 'tour', Escape: 'pause', KeyJ: 'mute',
};

// vitesses visées par les crans de l'accélérateur au clavier (km/h)
export const KB_SPEEDS = [0.5, 1.5, 3, 5, 7];

export class Input {
  constructor() {
    this.keys = new Set();
    this.hold = {};
    this.mouseAxis = { lift: 0, tilt: 0, spread: 0 }; // leviers actionnés à la souris (cabine)
    this.touch = null;          // commandes tactiles (app/tactile.js), si chargées
    this.handlers = [];
    this.padPrev = [];
    this.enabled = true;
    this.pupitre = new Pupitre(lsStore);
    this.pupPrev = {};
    // Accélérateur au clavier « à crans » : chaque appui sur ↑ ou W ajoute un cran qui RESTE en position.
    // Un cran = une vitesse visée (KB_SPEEDS, km/h), tenue par un régulateur. ↓ ou S retire UN cran ;
    // sans cran, en roulant, ↓ freine tant qu'on tient la touche ; à l'arrêt, ↓ passe en marche arrière
    // (crans négatifs, 3 au plus). Symétrique en marche arrière. Espace : freinage progressif (≈ 0,7 s).
    this.kbThr = 0;             // affichage : cran ÷ nombre de crans (−1 à 1)
    this.kbNotch = 0;
    this.easy = false;          // niveau Initiation (fourni par l'application)
    this.kbBrakeKey = null;     // touche qui freine tant qu'elle est tenue
    this.kbLastStep = 0;
    this.vehicle = null;        // () => { v, engineOn, parkBrake } fourni par l'application
    this.driving = null;        // () => vrai pendant la conduite (fourni par l'application)
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      // bouton qui a le focus du clavier : Espace et Entrée l'activent, sans freiner. Un bouton cliqué à la
      // souris ou au doigt ne garde pas ce rôle : Espace reste le frein.
      const btn = (e.code === 'Space' || e.code === 'Enter') && e.target && e.target.closest && e.target.closest('button, [role="button"]');
      if (btn && btn !== this.pointerBtn) return;
      // hors de la conduite (menus, fiches, quiz…), le clavier garde son rôle normal : Tab déplace le focus,
      // Espace appuie sur le bouton, les flèches et PageUp/PageDown font défiler la page
      const driving = this.driving ? this.driving() : true;
      if (driving && ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat && ACTION_KEYS[e.code] && (driving || e.code === 'Escape')) this.fire(ACTION_KEYS[e.code]);
      if (this.enabled) {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') this.throttleKey(1, e);
        if (e.code === 'KeyS' || e.code === 'ArrowDown') this.throttleKey(-1, e);
        if (e.code === 'Space') { this.kbNotch = 0; this.kbThr = 0; }
      }
      this.keys.add(e.code);
    });
    // dernier bouton touché à la souris ou au doigt (voir ci-dessus)
    window.addEventListener('pointerdown', (e) => { this.pointerBtn = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null; }, true);
    window.addEventListener('focusin', (e) => { if (e.target !== this.pointerBtn) this.pointerBtn = null; }, true);
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); if (e.code === this.kbBrakeKey) this.kbBrakeKey = null; });
    window.addEventListener('blur', () => { this.keys.clear(); this.hold = {}; this.resetThrottle(); });
  }

  // Un appui (ou une répétition de touche tenue) sur ↑/W (dir = 1) ou ↓/S (dir = −1)
  throttleKey(dir, e) {
    const now = performance.now();
    if (e.repeat && (this.kbBrakeKey || now - this.kbLastStep < 110)) return;   // touche tenue : un cran toutes les 0,11 s
    const v = this.vehicle ? this.vehicle().v : 0;
    const moving = Math.abs(v) > 0.15 ? Math.sign(v) : 0;
    const n = this.kbNotch;
    if (n * dir < 0) {
      // sens opposé au cran engagé : on retire un cran (on ralentit d'un cran)
      this.kbNotch = n + dir;
    } else if (n === 0 && moving && moving !== dir) {
      // plus de cran, le chariot roule encore : la touche freine tant qu'elle est tenue
      this.kbBrakeKey = e.code;
    } else {
      const max = dir > 0 ? this.kbMaxFwd() : 3;
      this.kbNotch = Math.max(-3, Math.min(max, n + dir));
    }
    this.kbThr = this.kbNotch / KB_SPEEDS.length;
    this.kbLastStep = now;
  }

  kbMaxFwd() { return this.easy ? 4 : KB_SPEEDS.length; }   // Initiation : 5 km/h au plus

  // vitesse visée par le cran du clavier (m/s, signée), ou 0
  kbTarget() { const n = this.kbNotch; return n ? Math.sign(n) * KB_SPEEDS[Math.abs(n) - 1] / 3.6 : 0; }

  resetThrottle() { this.kbThr = 0; this.kbNotch = 0; this.kbBrakeKey = null; this.spaceT = 0; }

  onAction(fn) { this.handlers.push(fn); }
  fire(a) { for (const h of this.handlers) h(a); }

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
    return {
      pupitre: true,
      gear: s.gear,
      accel: s.accel,
      steer: s.steer,
      throttle: dir * s.accel,
      brake: s.brake,
      inch: s.inch,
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
      // Disposition choisie dans les Réglages (src/padmap.js). Un appui sur A ou B qui vient de fermer un
      // menu (swallowA) ne déclenche pas la fonction de ce bouton en arrivant en conduite.
      const M = padMap(), idx = (a) => PAD_BUTTONS[M[a]].idx;
      const free = (i) => !(this.swallowA && (i === 0 || i === 1));
      for (const a of Object.keys(PAD_ACTIONS)) {
        if (PAD_ACTIONS[a].hold) continue;
        const i = idx(a);
        // croix ↑ ↓ : l'application décide (poste du quai : niveleur et retenue ; ailleurs : la fonction attribuée)
        if (b[i] && !this.padPrev[i] && free(i)) this.fire(i === 12 ? 'dpad-up' : i === 13 ? 'dpad-down' : a);
      }
      for (const [i, a] of [[12, 'dpad-up'], [13, 'dpad-down']]) if (b[i] && !this.padPrev[i] && !Object.keys(PAD_ACTIONS).some((k) => !PAD_ACTIONS[k].hold && idx(k) === i)) this.fire(a);
      this.padPrev = b;
      if (!b[0] && !b[1]) this.swallowA = false;
      // manches : volant et fourches (inversables dans les Réglages)
      const sw = M.swapSticks, sx = sw ? 2 : 0, fx = sw ? 0 : 2, fy = sw ? 1 : 3;
      const dz = (v) => (Math.abs(v) < 0.15 ? 0 : v);
      // direction : courbe progressive (petit mouvement du manche = petit braquage) pour viser sans à-coups
      const prog = (v) => { const a = Math.abs(v); return a < 0.15 ? 0 : Math.sign(v) * ((a - 0.15) / 0.85) ** (this.steerExp || 1.8); };   // sensibilité : Réglages
      return {
        steer: -prog(gp.axes[sx] || 0),
        // gâchettes : courbe progressive (le début de la course donne un départ doux)
        throttle: ((gp.buttons[7]?.value || 0) ** 1.6) - ((gp.buttons[6]?.value || 0) ** 1.6),
        lt: (gp.buttons[6]?.value || 0) ** 1.6,
        // manche des fourches, comme le levier d'un vrai chariot : tirer vers soi = lever, pousser = descendre ;
        // à droite = incliner vers l'arrière (fourches qui remontent), à gauche = vers l'avant
        lift: prog(gp.axes[fy] || 0),
        tilt: prog(gp.axes[fx] || 0) * 0.8,
        spread: (b[14] ? 1 : 0) - (b[15] ? 1 : 0),   // croix : gauche = écarter, droite = rapprocher
        // klaxon et regarder derrière : tant que le bouton est maintenu. Freiner : gâchette gauche (LT).
        horn: b[idx('horn')], brake: 0, lookBack: b[idx('lookBack')] && free(idx('lookBack')),
        look: (b[idx('lookLeft')] ? 1 : 0) - (b[idx('lookRight')] ? 1 : 0),   // + = tête à gauche
      };
    }
    return null;
  }

  get() {
    const k = this.keys, h = this.hold;
    const any = (...c) => c.some(x => k.has(x));
    // l'accélérateur à crans retombe à zéro si le moteur est arrêté ou le frein de stationnement serré
    const veh = this.vehicle ? this.vehicle() : null;
    if (veh && (!veh.engineOn || veh.parkBrake)) { this.kbThr = 0; this.kbNotch = 0; }
    // régulateur des crans : effort selon l'écart à la vitesse visée (pas d'effort au-dessus de la vitesse)
    let kbThrottle = 0, kbBrake = 0;
    const vT = this.kbTarget();
    if (vT) {
      const v = veh ? veh.v : 0, err = Math.abs(vT) - v * Math.sign(vT);
      kbThrottle = Math.sign(vT) * Math.max(0, Math.min(1, 0.18 + err * 1.6));
      if (err < -0.35) { kbThrottle = 0; kbBrake = Math.min(0.5, (-err - 0.35) * 0.8); }   // pente : retient
    }
    let throttle = h.fwd || h.rev ? (h.fwd ? 1 : 0) - (h.rev ? 1 : 0) : kbThrottle;
    let steer = (any('KeyA', 'ArrowLeft') ? 1 : 0) - (any('KeyD', 'ArrowRight') ? 1 : 0);
    let lift = (any('KeyR', 'PageUp') || h['lift+'] ? 1 : 0) - (any('KeyF', 'PageDown') || h['lift-'] ? 1 : 0);
    let tilt = (any('KeyT') || h['tilt+'] ? 1 : 0) - (any('KeyG') || h['tilt-'] ? 1 : 0);
    if (!lift && this.mouseAxis.lift) lift = this.mouseAxis.lift;
    if (!tilt && this.mouseAxis.tilt) tilt = this.mouseAxis.tilt;
    // positionneur de fourches : Y = écarter, U = rapprocher (souris : levier tiré = rapprocher)
    let spread = (any('KeyY') || h['spread+'] ? 1 : 0) - (any('KeyU') || h['spread-'] ? 1 : 0);
    if (!spread && this.mouseAxis.spread) spread = -this.mouseAxis.spread;
    // Espace (ou touche de sens opposé tenue) : l'effort de freinage monte en ≈ 0,7 s (pied qui appuie)
    const nowT = performance.now();
    const kbBraking = any('Space') || this.kbBrakeKey;
    this.spaceT = kbBraking ? (this.spaceT || 0) + Math.min(0.1, (nowT - (this.lastGetT || nowT)) / 1000) : 0;
    this.lastGetT = nowT;
    let brake = h.brake ? 1 : kbBraking ? Math.min(1, 0.3 + this.spaceT) : kbBrake;
    // pédale d'approche lente : pupitre (pédale analogique) ou souris en cabine (clic maintenu sur la pédale)
    let inch = h.inch ? 1 : 0;
    let horn = any('KeyK') || any('KeyH') || !!h.horn;
    let lookBack = any('KeyV') || !!h.look;
    // cabine : tourner la tête à gauche (Z) ou à droite (X), touche maintenue
    let look = (any('KeyZ') ? 1 : 0) - (any('KeyX') ? 1 : 0);
    const fine = any('ShiftLeft', 'ShiftRight') || !!h.fine;
    let analogSteer = false, analogLift = false;
    // commandes tactiles : volant en position, inverseur × accélérateur, pédale de frein, leviers analogiques
    const T = this.touch;
    let tGear = null, tAccel = 0;
    if (T && T.on && document.body.classList.contains('touch')) {
      steer = T.steer; analogSteer = true;
      if (T.accel > 0) throttle = T.dir * T.accel ** 1.4;
      brake = Math.max(brake, T.brake ** 1.2);
      if (!lift && T.lift) { lift = T.lift; analogLift = true; }
      if (!tilt && T.tilt) tilt = T.tilt;
      if (!spread && T.spread) spread = T.spread;
      tGear = T.gearName; tAccel = T.accel;
    }
    // manettes du casque de RV (si une session est ouverte), sinon manette / pupitre
    const pad = this.xrPad || this.pollPad();
    let abs = null, gear = tGear, accelPedal = tAccel, padSteer = false, vCap = null;
    if (pad && pad.pupitre) {
      // Pupitre physique : commandes analogiques qui remplacent le clavier
      steer = pad.steer; analogSteer = true;
      if (Math.abs(throttle) < 0.01 || Math.abs(pad.throttle) > 0.01) throttle = pad.throttle;
      if (!lift && pad.lift) { lift = pad.lift; analogLift = true; }
      if (!tilt) tilt = pad.tilt;
      if (!spread && pad.spread) spread = pad.spread;
      horn = horn || pad.horn;
      brake = Math.max(brake, pad.brake);
      inch = Math.max(inch, pad.inch || 0);
      lookBack = lookBack || pad.lookBack;
      abs = pad.abs; gear = pad.gear; accelPedal = pad.accel;
    } else if (pad) {
      // Initiation : le manche donne la POSITION du volant (manche relâché = roues droites)
      if (pad.steer || this.easy) { steer = pad.steer; analogSteer = true; padSteer = !this.easy; }
      // gâchette gauche : d'abord le frein ; la marche arrière seulement après 0,5 s à l'arrêt
      const v = veh ? veh.v : 0;
      let padThr = pad.throttle;
      if (pad.lt > 0.05 && padThr < 0) {
        if (v > 0.15) { this.ltStop = 0; brake = Math.max(brake, pad.lt); padThr = 0; }
        else { this.ltStop = (this.ltStop || 0) + 1 / 60; if (this.ltStop < 0.5 && v >= -0.05) padThr = 0; }
      } else this.ltStop = 0;
      if (Math.abs(padThr) > 0.05) { throttle = padThr; vCap = (this.easy ? 5 : 8) / 3.6; }
      if (pad.lift) { lift = pad.lift; analogLift = true; }
      if (pad.tilt) tilt = pad.tilt;
      if (pad.spread) spread = pad.spread;
      horn = horn || pad.horn;
      brake = Math.max(brake, pad.brake);
      lookBack = lookBack || pad.lookBack;
      if (pad.look) look = pad.look;
    }
    if (!this.enabled) { this.kbThr = 0; this.kbBrakeKey = null; }
    if (!this.enabled) return { throttle: 0, steer: 0, lift: 0, tilt: 0, spread: 0, brake: 0, horn: false, lookBack: false, fine: false };
    // clavier et manche de manette : la commande fait TOURNER le volant (vitesse de rotation) ; relâchée, le volant
    // reste où il est, comme sur un vrai chariot. Volant du pupitre et manche tactile : position du volant.
    const rateSteer = !analogSteer || padSteer;
    return { throttle, steer, lift, tilt, spread, brake, inch, horn, lookBack, look, fine: fine || !!(pad && pad.fine), analogSteer, padSteer, rateSteer, analogLift, abs, gear, accelPedal, vCap, easy: this.easy, pad: !!pad && !pad.pupitre };
  }
}
