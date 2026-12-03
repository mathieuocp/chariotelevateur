// ---------------------------------------------------------------------------
// Pupitre de commande physique (fabriqué à l'école) : microcontrôleur USB vu
// par l'ordinateur comme une manette générique (HID). Le simulateur le lit
// avec l'API Gamepad du navigateur, sans pilote.
// Le pupitre est reconnu par son nom : le micrologiciel fourni s'annonce « Pupitre chariot CFP ».
// Pour un autre appareil, on inscrit une partie de son nom dans Outils. Toute autre manette
// (Xbox, PlayStation…, même en disposition « non standard ») est lue comme une manette de jeu.
// Chaque fonction est associée à un axe ou à un bouton (configurable et
// calibrable dans « Commandes et réglages »).
// ---------------------------------------------------------------------------

export const P_AXES = [
  { id: 'steer', label: 'Volant (direction)', centered: true },
  { id: 'accel', label: 'Pédale d\'accélérateur' },
  { id: 'brake', label: 'Pédale de frein' },
  { id: 'inch', label: 'Pédale d\'approche lente' },
  { id: 'lift', label: 'Levier de levée', centered: true },
  { id: 'tilt', label: 'Levier d\'inclinaison', centered: true },
  { id: 'spread', label: 'Levier du positionneur de fourches (facultatif)', centered: true },
];

export const P_BUTTONS = [
  { id: 'fwd', label: 'Inverseur : marche AVANT' },
  { id: 'rev', label: 'Inverseur : marche ARRIÈRE' },
  { id: 'horn', label: 'Klaxon' },
  { id: 'park', label: 'Frein de stationnement (serré)' },
  { id: 'belt', label: 'Ceinture (bouclée)' },
  { id: 'key', label: 'Clé de contact (moteur en marche)' },
  { id: 'look', label: 'Regarder derrière' },
  { id: 'camera', label: 'Changer de caméra' },
  { id: 'fine', label: 'Mode précis (hydraulique)' },
  { id: 'pause', label: 'Pause / menu' },
  { id: 'up', label: 'Navigation : haut' },
  { id: 'down', label: 'Navigation : bas' },
  { id: 'left', label: 'Navigation : gauche' },
  { id: 'right', label: 'Navigation : droite' },
  { id: 'ok', label: 'Navigation : valider' },
  { id: 'back', label: 'Navigation : retour' },
];

// Préréglage correspondant au micrologiciel fourni (pupitre/firmware)
export function defaultConfig() {
  const axes = {};
  P_AXES.forEach((a, i) => { axes[a.id] = { i, min: -1, max: 1, center: 0, inv: false }; });
  // Sens par défaut : volant tourné à gauche = valeur basse -> on inverse pour « gauche = positif »
  axes.steer.inv = true;
  axes.spread.i = null;   // positionneur : pas d'axe dans le micrologiciel fourni (à assigner au besoin)
  const buttons = {};
  P_BUTTONS.forEach((b, i) => { buttons[b.id] = i; });
  return { enabled: true, match: '', axes, buttons };
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Pupitre {
  constructor(store) {
    this.store = store;
    this.cfg = Object.assign(defaultConfig(), store.get('pupitre', {}));
    this.prev = {};
  }

  save() { this.store.set('pupitre', this.cfg); }
  reset() { this.cfg = defaultConfig(); this.save(); }

  find() {
    if (!this.cfg.enabled) return null;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp || !gp.connected) continue;
      if (this.cfg.match ? gp.id.toLowerCase().includes(this.cfg.match.toLowerCase()) : /pupitre/i.test(gp.id)) return gp;
    }
    return null;
  }

  axis(gp, id) {
    const a = this.cfg.axes[id];
    const def = P_AXES.find((x) => x.id === id);
    if (!a || a.i == null || gp.axes[a.i] == null) return 0;
    const v = gp.axes[a.i];
    let out;
    if (def.centered) {
      out = v >= a.center ? (v - a.center) / Math.max(1e-3, a.max - a.center) : (v - a.center) / Math.max(1e-3, a.center - a.min);
      out = clamp(out, -1, 1);
      if (Math.abs(out) < 0.06) out = 0;
      if (a.inv) out = -out;
    } else {
      out = clamp((v - a.min) / Math.max(1e-3, a.max - a.min), 0, 1);
      if (a.inv) out = 1 - out;
      out = out < 0.04 ? 0 : (out - 0.04) / 0.96;
    }
    return out;
  }

  btn(gp, id) {
    const i = this.cfg.buttons[id];
    return i != null && !!(gp.buttons[i] && gp.buttons[i].pressed);
  }

  read(gp) {
    const r = { gp };
    for (const a of P_AXES) r[a.id] = this.axis(gp, a.id);
    for (const b of P_BUTTONS) r[b.id] = this.btn(gp, b.id);
    r.gear = r.fwd && !r.rev ? 'AV' : r.rev && !r.fwd ? 'AR' : 'N';
    return r;
  }

  // Manette « virtuelle » au format standard pour la navigation dans les menus
  virtualPad(gp) {
    const s = this.read(gp);
    const map = { 0: s.ok, 1: s.back, 3: s.camera, 9: s.pause, 12: s.up, 13: s.down, 14: s.left, 15: s.right };
    const buttons = [];
    for (let i = 0; i < 17; i++) buttons.push({ pressed: !!map[i], value: map[i] ? 1 : 0 });
    return { id: gp.id, connected: true, mapping: 'pupitre', axes: [0, 0, 0, 0], buttons };
  }
}
