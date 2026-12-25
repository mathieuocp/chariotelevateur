// Conduite automatique, commune aux films, aux images et aux essais.
// Repère : le chariot avance vers +z quand h = 0 ; h qui augmente = virage à gauche ; braquage positif = à gauche.
export const borner = (v, a, b) => Math.max(a, Math.min(b, v));
export const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// Vise le point (x, z) à la vitesse v ; v négative : marche arrière.
export function viser(fl, x, z, v, plus) {
  const recule = v < 0, dx = x - fl.x, dz = z - fl.z, d = Math.max(1.2, Math.hypot(dx, dz));
  const e = angle(Math.atan2(dx, dz) - fl.h - (recule ? Math.PI : 0));
  const b = Math.atan(3.2 * Math.sin(e) / d) / 1.25;
  return { throttle: borner((v - fl.v) * 1.5, -1, 1), brake: 0, lift: 0, tilt: 0, rateSteer: false, analogSteer: true, analogLift: true, steer: borner(recule ? -b : b, -1, 1), ...plus };
}
// Reste sur la droite qui passe par (x, z) dans la direction h.
export function droite(fl, x, z, h, v, plus) {
  const s = Math.sign(v) || 1, u = (fl.x - x) * Math.sin(h) + (fl.z - z) * Math.cos(h) + s * 2.4;
  return viser(fl, x + Math.sin(h) * u, z + Math.cos(h) * u, v, plus);
}
export const arret = (plus) => ({ throttle: 0, brake: 1, steer: 0, lift: 0, tilt: 0, analogSteer: true, analogLift: true, ...plus });
export const repos = (plus) => ({ throttle: 0, brake: 0, steer: 0, lift: 0, tilt: 0, analogSteer: true, analogLift: true, ...plus });

// Roues soulevées : elles ne dirigent plus. Le chariot cesse de tourner et glisse sur le côté pendant qu'il tombe.
export function retenirCap(fl) {
  if (fl.roll > 0.03 && fl.capAvant !== undefined) fl.h = fl.capAvant + angle(fl.h - fl.capAvant) * borner(1 - fl.roll / 0.4, 0, 1);
  fl.capAvant = fl.h;
}

// Fait marcher une personne vers (x, z) ; rend vrai à l'arrivée.
export function marcher(p, x, z, vitesse, dt) {
  const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz);
  const pas = (a) => { p.legs[0].rotation.x = a; p.legs[1].rotation.x = -a; p.arms[0].rotation.x = -a * 0.8; p.arms[1].rotation.x = a * 0.8; };
  if (d < 0.05) { pas(0); return true; }
  const s = Math.min(d, vitesse * dt);
  p.x += dx / d * s; p.z += dz / d * s; p.h = Math.atan2(dx, dz);
  p.phase += dt * vitesse * 6;
  pas(Math.sin(p.phase) * 0.5);
  p.mesh.position.set(p.x, 0, p.z); p.mesh.rotation.y = p.h;
  return false;
}

// Rythme réel : au plus 10 km/h, comme le simulateur ; un choc ou un freinage arrête le chariot en une fraction de seconde, pas d'un coup.
const VITESSE_MAX = 10 / 3.6, FREINAGE_MAX = 4;

// Joue la physique d'une phase de src/demos.js (accidents documentés, déjà validés), sans voix ni caméra.
export class Phase {
  constructor(phase, monde, chariot, scene) {
    this.phase = phase;
    const moi = this;
    this.c = { world: monde, fl: chariot, scene, state: {}, time: 0, sfx: null,
      jump: (k) => { moi.i = typeof k === 'string' ? phase.segments.findIndex((s) => s.id === k) : k; moi.t = 0; moi.entrer(); },
      horn: (d) => { moi.klaxon = moi.total + d; } };
    this.total = 0; this.klaxon = 0; this.i = 0; this.t = 0; this.reste = 0;
    phase.setup(this.c);
    chariot.updateCarried(); chariot.syncMesh();
    this.entrer();
  }
  get segment() { return this.phase.segments[this.i]; }
  entrer() { const s = this.segment; this.c.time = 0; s?.at?.(this.c); }
  evenement(type, d) { this.phase.onEvent?.(this.c, type, d); }
  avancer(dt) {
    const s = this.segment, { fl, world } = this.c;
    if (!s) return;
    this.total += dt;
    const I = (typeof s.in === 'function' ? s.in(this.c) : s.in) || {};
    const gaz = I.speed !== undefined ? borner((borner(I.speed, -VITESSE_MAX, VITESSE_MAX) - fl.v) * 1.5, -1, 1) : I.throttle || 0;
    fl.horn = this.total < this.klaxon;
    if (fl.horn) fl.lastHorn = fl.time;
    fl.demoPhys = true;
    this.reste += dt;
    const avant = borner(fl.v, -VITESSE_MAX, VITESSE_MAX);
    while (this.reste >= 1 / 120 - 1e-9) { fl.update(1 / 120, { throttle: gaz, steer: I.steer || 0, brake: I.brake || 0, lift: I.lift || 0, tilt: I.tilt || 0, rateSteer: false, analogSteer: !!I.fastSteer, analogLift: true }, world); this.reste -= 1 / 120; }
    this.c.time += dt;
    s.every?.(this.c, dt);
    this.t += dt;
    if (!fl.tipping && !fl.pitching) fl.v = borner(borner(fl.v, -VITESSE_MAX, VITESSE_MAX), avant - FREINAGE_MAX * dt, avant + FREINAGE_MAX * dt);
    world.update(dt, fl);
    if (this.segment === s && this.t >= s.d) { this.i++; this.t = 0; if (this.segment) this.entrer(); }
  }
}
