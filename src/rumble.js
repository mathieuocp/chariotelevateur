// Vibration de la manette (retour haptique) pendant la conduite :
// - petit coup sec quand une roue franchit un joint de dalle du béton (dalles de 5 m × 4,25 m) ;
// - vibration continue sur un plancher à relief (joints de carrelage, béton usé) ;
// - choc fort lors d'une collision.
// L'intensité augmente avec la vitesse. Sans manette compatible (vibrationActuator), le vibreur du téléphone
// (Android) donne les coups brefs en conduite tactile ; sinon, rien ne se passe.
import { localToWorld } from './geom.js';

const SLAB = { x0: -30, dx: 5, z0: -20, dz: 4.25 };    // joints peints dans la texture du béton
const WHEELS = [[0.46, 0], [-0.46, 0], [0, -1.6]];      // roues avant gauche / droite, essieu arrière

export class Rumble {
  constructor() { this.cells = []; this.bumps = []; this.busy = 0; this.lastImpact = 0; this.contT = 0; }

  actuator() {
    const pads = [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter((g) => g && g.connected && !/pupitre/i.test(g.id));
    for (const g of pads) if (g.vibrationActuator && g.vibrationActuator.playEffect) return g.vibrationActuator;
    return null;
  }

  // téléphone ou tablette Android en conduite tactile : vibreur de l'appareil (Safari sur iPhone ne le permet pas)
  buzz() { return document.body.classList.contains('touch') && typeof navigator.vibrate === 'function'; }

  pulse(strong, weak, ms, cont) {
    const a = this.actuator();
    if (!a) {
      // le vibreur est tout ou rien : seulement les coups brefs (joints, contacts, chocs), pas la vibration continue
      if (!cont && this.buzz() && performance.now() > this.busy) { this.busy = performance.now() + ms; navigator.vibrate(Math.round(ms * Math.min(1, 0.4 + strong))); }
      return;
    }
    const now = performance.now();
    if (now < this.busy && strong < this.level) return;   // un effet plus fort est déjà en cours
    this.busy = now + ms; this.level = strong;
    a.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: Math.min(1, strong), weakMagnitude: Math.min(1, weak) }).catch(() => {});
  }

  reset() { this.cells = []; this.bumps = []; this.lastImpact = 0; }

  update(dt, fl, world) {
    if (!this.actuator() && !this.buzz()) return;
    const speed = Math.abs(fl.v);
    // collision
    if (fl.impact > this.lastImpact + 0.15) this.pulse(0.4 + fl.impact * 0.6, 0.8, 260);
    this.lastImpact = fl.impact;
    // contact des fourches ou du chariot avec un objet (même lent) : coup amorti
    if (fl.contactT && fl.contactT !== this.lastContact) { this.lastContact = fl.contactT; this.pulse(0.25 + Math.min(0.6, fl.contactV * 0.4), 0.5, 160); }
    let rough = 0, joint = false;
    WHEELS.forEach(([lx, lz], i) => {
      const p = localToWorld(fl.x, fl.z, fl.h, lx, lz);
      const F = world.floorAt ? world.floorAt(p.x, p.z) : null;
      const flat = world.groundAt ? world.groundAt(p.x, p.z) === 0 : true;
      const cell = F && F.id === 'beton' && flat ? `${Math.floor((p.x - SLAB.x0) / SLAB.dx)}|${Math.floor((p.z - SLAB.z0) / SLAB.dz)}` : null;
      if (cell && this.cells[i] && cell !== this.cells[i] && speed > 0.25) joint = true;
      this.cells[i] = cell;
      const b = world.bumpAt ? world.bumpAt(p.x, p.z) : 0;
      if (this.bumps[i] != null && dt > 0) rough += Math.abs(b - this.bumps[i]) / dt;
      this.bumps[i] = b;
    });
    if (joint) this.pulse(0.18 + Math.min(0.4, speed * 0.12), 0.35 + Math.min(0.4, speed * 0.1), 55);
    // plancher à relief : vibration entretenue, renouvelée toutes les 100 ms
    this.contT -= dt;
    if (rough > 0.01 && this.contT <= 0) {
      const k = Math.min(0.7, rough * 4);
      if (k > 0.04) this.pulse(k * 0.6, k, 120, true);
      this.contT = 0.1;
    }
  }
}
