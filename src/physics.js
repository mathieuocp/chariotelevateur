import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Physique de la stabilité d'un chariot à contrepoids et de la charge.
//
// Repère local du chariot : x = gauche du cariste, y = haut, z = avant ;
// origine au centre de l'essieu avant, au sol.
//
// Hypothèses (valeurs typiques d'un chariot de 2 t, à valider) :
// - chariot à vide sans mât : 3600 kg, centre de gravité à 0,70 m de haut,
//   0,85 m derrière l'essieu avant ;
// - tablier + fourches : 300 kg, 0,4 m au-dessus des fourches, 0,5 m devant ;
// - essieu arrière articulé (pivot central) : la base d'appui latérale est le
//   TRIANGLE DE STABILITÉ formé par les deux roues avant et le pivot arrière ;
// - l'oscillation de l'essieu arrière est limitée par des butées (≈ 3,5°) : quand le châssis
//   penche jusqu'à la butée, la roue arrière extérieure reprend la charge et la base d'appui
//   devient le QUADRILATÈRE roues avant – roues arrière. Le chariot penche (une roue avant se
//   soulève) avant de se renverser : il faut alors une accélération latérale nettement plus forte ;
// - frottement statique palette bois / fourches acier : μ ≈ 0,30.
// ---------------------------------------------------------------------------

export const PHYS = {
  g: 9.81,
  // Bilan des masses d'un chariot de 2 t (valeurs typiques, à valider) — repère du chariot :
  // x = gauche du cariste, h = hauteur, z = avant ; origine au centre de l'essieu avant, au sol.
  chassis: { m: 1830, h: 0.62, z: -0.40 },        // châssis, moteur, roues, protège-conducteur
  counterweight: { m: 1300, h: 0.84, z: -1.85 },  // contrepoids en fonte, à l'arrière
  driver: { m: 80, h: 1.20, z: -0.95 },           // cariste assis
  mastPivot: { h: 0.22, z: 0.36 },                // articulation du mât (vérins d'inclinaison)
  mastOuter: { m: 250, h: 1.15 },                 // mât extérieur (fixe en hauteur, tourne avec l'inclinaison)
  mastInner: { m: 140, h: 1.15, lift: 1.6 },      // sections intérieures : montent au-delà de 1,6 m de levée
  carriage: { m: 300, dh: 0.40, z: 0.5 },         // tablier + fourches : 0,4 m au-dessus des fourches
  truck: { m: 3600, h: 0.79, z: -0.85 },          // ensemble sans tablier (somme des pièces ci-dessus)
  halfTrack: 0.47,       // demi-voie avant (m)
  rearPivot: 1.6,        // distance essieu avant -> pivot arrière (m)
  rearHalfTrack: 0.45,   // demi-voie arrière (m)
  axleStop: 0.06,        // butée d'oscillation de l'essieu arrière (rad, ≈ 3,5°)
  gyration: 0.6,         // rayon de giration du chariot (m)
  muLoad: 0.30,          // frottement palette / fourches
  muGround: 0.55,        // frottement charge / béton
};

// Centre de gravité combiné, pièce par pièce, et marges de stabilité.
//   forkY : hauteur des fourches ; load : { m, h, z, x } centre de gravité de la charge (repère du chariot) ;
//   opts.tilt : inclinaison du mât (rad, > 0 = vers l'arrière ; flexion comprise) ;
//   opts.cwZ : position du contrepoids (m, négative = derrière l'essieu avant).
// Un point du mât ou du tablier (y vers le haut, z vers l'avant, dans leur repère) est ramené dans le
// repère du chariot par la rotation de l'inclinaison autour de l'articulation du mât.
export function massProps(forkY, load, opts = {}) {
  const P = PHYS, T = opts.tilt || 0, c = Math.cos(T), s = Math.sin(T);
  const piv = P.mastPivot;
  const mast = (y, z) => ({ h: piv.h + y * c + z * s, z: piv.z - y * s + z * c });
  const extra = Math.max(0, forkY - P.mastInner.lift);
  // tablier : même géométrie que le modèle 3D (Forklift.carriagePose)
  const cpY = 0.22 + (forkY - 0.22) * c + 0.14 * s, cpZ = 0.36 - (forkY - 0.22) * s + 0.14 * c;
  const parts = [
    { name: 'Châssis', m: P.chassis.m, h: P.chassis.h, z: P.chassis.z, x: 0 },
    { name: 'Contrepoids', m: P.counterweight.m, h: P.counterweight.h, z: opts.cwZ ?? P.counterweight.z, x: 0 },
    { name: 'Cariste', m: P.driver.m, h: P.driver.h, z: P.driver.z, x: 0 },
    { name: 'Mât', m: P.mastOuter.m, ...mast(P.mastOuter.h - piv.h, 0), x: 0 },
    { name: 'Mât (sections)', m: P.mastInner.m, ...mast(P.mastInner.h - piv.h + 0.75 * extra, 0.03), x: 0 },
    { name: 'Tablier', m: P.carriage.m, h: cpY + P.carriage.dh * c + 0.05 * s, z: cpZ - P.carriage.dh * s + 0.05 * c, x: 0 },
  ];
  if (load) parts.push({ name: 'Charge', m: load.m, h: load.h, z: load.z, x: load.x || 0 });
  let m = 0, hz = 0, zz = 0, xx = 0;
  for (const p of parts) { m += p.m; hz += p.m * p.h; zz += p.m * p.z; xx += p.m * p.x; }
  const hc = hz / m, zc = zz / m, xc = xx / m;
  // triangle de stabilité (vue de dessus) : roues avant (±t, 0) et pivot arrière (0, −L).
  // distance du centre de gravité à chacun des deux côtés (> 0 = à l'intérieur)
  const t = P.halfTrack, L = P.rearPivot, k = Math.hypot(t, L);
  const dPlus = (t * (L + zc) - L * xc) / k;      // côté +x (gauche du cariste)
  const dMinus = (t * (L + zc) + L * xc) / k;     // côté −x (droite du cariste)
  const dLat = Math.max(0.02, Math.min(dPlus, dMinus));
  // accélération latérale (centrifuge) qui fait décoller les roues : a = g · d / h
  const aLatLimit = P.g * dLat / hc;
  const aLatFor = (side) => P.g * Math.max(0.02, side > 0 ? dMinus : dPlus) / hc;   // side > 0 : chute vers −x
  // essieu en butée : distance du centre de gravité aux côtés roue avant – roue arrière (quadrilatère)
  const tr = P.rearHalfTrack, k2 = Math.hypot(tr - t, L);
  const qPlus = (L * (t - xc) - (tr - t) * zc) / k2;
  const qMinus = (L * (t + xc) - (tr - t) * zc) / k2;
  // accélération latérale qui renverse vraiment le chariot (essieu en butée), par côté de chute
  const aTipFor = (side) => P.g * Math.max(0.02, side > 0 ? qMinus : qPlus) / hc;
  // moments autour de l'essieu avant (basculement vers l'avant)
  let mFront = 0, mRear = 0;
  for (const p of parts) { if (p.z > 0) mFront += p.m * p.z; else mRear += p.m * -p.z; }
  return { m, hc, zc, xc, dLat, dPlus, dMinus, aLatLimit, aLatFor, qPlus, qMinus, aTipFor, mFront, mRear, parts };
}

// Rapport de basculement avant (> 1 = le chariot bascule) pour une
// décélération a (m/s², positive quand l'inertie pousse vers l'avant)
export function forwardTipRatio(mp, a) {
  return (PHYS.g * mp.mFront + Math.max(0, a) * mp.m * mp.hc) / Math.max(1, PHYS.g * mp.mRear);
}

// Équation du mouvement d'un corps qui pivote sur une arête au sol.
// d = distance horizontale CdG -> arête (côté intérieur), h = hauteur du CdG,
// a = accélération d'inertie qui pousse vers l'arête. Retourne θ'' (rad/s²).
export function pivotAccel(theta, d, h, a, k = PHYS.gyration) {
  const c = Math.cos(theta), s = Math.sin(theta);
  const overturn = a * (d * s + h * c);
  const restore = PHYS.g * (d * c - h * s);
  return (overturn - restore) / (k * k + d * d + h * h);
}

// ---------------------------------------------------------------------------
// Corps rigide (charge qui tombe) : boîte avec gravité, contact au sol par
// impulsions (rebond + frottement de Coulomb), inertie de rotation.
// ---------------------------------------------------------------------------
const _r = new THREE.Vector3();

export class RigidBox {
  // size = dimensions (x, y, z) ; com = position du centre de masse dans le repère de la boîte
  constructor({ mass, size, com, position, quaternion, velocity, angularVelocity }) {
    this.m = mass;
    this.size = size.clone();
    this.com = com.clone();
    this.pos = position.clone();              // centre de masse (monde)
    this.q = quaternion.clone();
    this.v = velocity.clone();
    this.w = angularVelocity.clone();
    const [x, y, z] = [size.x, size.y, size.z];
    this.Ibody = new THREE.Vector3(mass * (y * y + z * z) / 12, mass * (x * x + z * z) / 12, mass * (x * x + y * y) / 12);
    // coins de la boîte par rapport au centre de masse
    this.corners = [];
    for (const sx of [-0.5, 0.5]) for (const sy of [0, 1]) for (const sz of [-0.5, 0.5]) {
      this.corners.push(new THREE.Vector3(sx * x, sy * y, sz * z).sub(com));
    }
    // points de contact répartis sur toute la surface de la boîte (grille de 5 × 5 par face, 98 points,
    // espacés d'environ 25 cm) : elle peut se poser sur une surface étroite (lisse, bord de quai)
    this.samples = [];
    const g = [-0.5, -0.25, 0, 0.25, 0.5], gy = [0, 0.25, 0.5, 0.75, 1];
    for (const sx of g) for (const sy of gy) for (const sz of g) {
      if (Math.abs(sx) < 0.5 && sy > 0 && sy < 1 && Math.abs(sz) < 0.5) continue;   // intérieur : pas sur la surface
      this.samples.push(new THREE.Vector3(sx * x, sy * y, sz * z).sub(com));
    }
    this.pointObstacles = null;   // () => points fixes du monde (ex. dessus des fourches) qui retiennent la boîte
    this.pocket = 0;              // hauteur des ouvertures de fourches sous le plateau de la palette (m)
    this.asleep = false;
    this.restT = 0;
    this.impacts = [];
  }

  // inverse du tenseur d'inertie appliqué à un vecteur (repère monde) -> nouveau vecteur
  invI(vec) {
    const qi = this.q.clone().invert();
    const b = vec.clone().applyQuaternion(qi);
    b.set(b.x / this.Ibody.x, b.y / this.Ibody.y, b.z / this.Ibody.z);
    return b.applyQuaternion(this.q);
  }

  // masse effective inverse au point r (depuis le CdG) dans la direction dir
  invMass(r, dir) {
    const rxd = r.clone().cross(dir);
    return 1 / this.m + dir.dot(this.invI(rxd).cross(r));
  }

  step(dt) {
    if (this.asleep) return;
    const sub = 8, h = dt / sub;
    for (let s = 0; s < sub; s++) {
      this.v.y -= PHYS.g * h;
      this.pos.addScaledVector(this.v, h);
      const wq = new THREE.Quaternion(this.w.x * h * 0.5, this.w.y * h * 0.5, this.w.z * h * 0.5, 0).multiply(this.q);
      this.q.set(this.q.x + wq.x, this.q.y + wq.y, this.q.z + wq.z, this.q.w + wq.w).normalize();
      this.contacts();
    }
    if (this.v.length() < 0.08 && this.w.length() < 0.15) {
      this.restT += dt;
      if (this.restT > 0.6) { this.asleep = true; this.v.set(0, 0, 0); this.w.set(0, 0, 0); }
    } else this.restT = 0;
  }

  // Résolution des contacts par impulsions cumulées (méthode d'Erin Catto) :
  //  - chaque point en appui accumule son impulsion au fil des passes ; elle peut être réduite si un
  //    autre point en a trop pris, mais jamais devenir négative (un appui pousse, il ne tire pas) ;
  //  - le rebond se calcule une seule fois, à partir de la vitesse d'impact (aucun pour un contact lent) ;
  //  - le frottement de Coulomb est borné par μ × l'impulsion normale cumulée.
  // On obtient la vraie répartition des appuis : une charge posée sur un bord ne tourne que si son
  // centre de gravité est au-delà de ce bord.
  contacts() {
    const E = 0.15, mu = PHYS.muGround, up = new THREE.Vector3(0, 1, 0);
    const list = [];
    let deepest = 0;
    // 1. points de la surface de la boîte sous lesquels se trouve un appui (sol, rampe, lisse, plateau, palette)
    for (const c of this.samples) {
      const r = c.clone().applyQuaternion(this.q);
      const gy = this.groundAt ? this.groundAt(this.pos.x + r.x, this.pos.z + r.z, this.pos.y + r.y) : 0;
      const py = this.pos.y + r.y - gy;
      if (py < 0) { list.push({ r, n: up }); deepest = Math.min(deepest, py); }
    }
    // 2. points fixes qui entrent dans la boîte (arêtes des supports, dessus des fourches)
    let bestPt = null;
    if (this.pointObstacles) {
      const qi = this.q.clone().invert();
      for (const P of this.pointObstacles()) {
        const h = this.pointPenetration(P, qi);
        if (!h) continue;
        list.push({ r: P.clone().sub(this.pos), n: h.n });
        if (!bestPt || h.depth > bestPt.depth) bestPt = h;
      }
    }
    // préparation : masse effective, vitesse d'impact visée (rebond), impulsions cumulées
    for (const k of list) {
      const vn0 = this.w.clone().cross(k.r).add(this.v).dot(k.n);
      k.kn = 1 / this.invMass(k.r, k.n);
      k.target = vn0 < -1 ? -E * vn0 : 0;
      k.jn = 0; k.jt = new THREE.Vector3();
      if (vn0 < -1.5) this.impacts.push(-vn0);
    }
    for (let it = 0; it < 8; it++) {
      for (const k of list) {
        const vc = this.w.clone().cross(k.r).add(this.v);
        const vn = vc.dot(k.n);
        const old = k.jn;
        k.jn = Math.max(0, old + (k.target - vn) * k.kn);
        const dj = k.jn - old;
        if (dj !== 0) this.applyImpulse(k.n.clone().multiplyScalar(dj), k.r);
        // frottement : annule la vitesse de glissement au point, dans la limite μ × impulsion normale
        const vc2 = this.w.clone().cross(k.r).add(this.v);
        const vt = vc2.clone().sub(k.n.clone().multiplyScalar(vc2.dot(k.n)));
        const vtl = vt.length();
        if (vtl > 1e-5) {
          const tdir = vt.clone().multiplyScalar(1 / vtl);
          const want = k.jt.clone().addScaledVector(tdir, -vtl / this.invMass(k.r, tdir));
          const lim = mu * k.jn;
          if (want.length() > lim) want.setLength(lim);
          const djt = want.clone().sub(k.jt);
          k.jt = want;
          this.applyImpulse(djt, k.r);
        }
      }
    }
    // correction de position : une seule fois, selon la pénétration la plus profonde
    if (deepest < 0) this.pos.y -= deepest * 0.8;
    if (bestPt) this.pos.addScaledVector(bestPt.n, bestPt.depth * 0.8);
  }

  // Point fixe à l'intérieur de la boîte : profondeur et normale (la boîte s'en écarte par la face la plus proche)
  pointPenetration(P, qi) {
    const hx = this.size.x / 2, hz = this.size.z / 2, H = this.size.y;
    const L = P.clone().sub(this.pos).applyQuaternion(qi).add(this.com);   // repère de la boîte (origine : centre du dessous)
    const pk = P.pocket || 0;   // fourches : elles touchent le dessous du plateau (ouvertures de fourches)
    if (Math.abs(L.x) >= hx || Math.abs(L.z) >= hz || L.y <= pk || L.y >= H) return null;
    const faces = [[L.y - pk, 0, -1, 0], [H - L.y, 0, 1, 0], [hx - L.x, 1, 0, 0], [hx + L.x, -1, 0, 0], [hz - L.z, 0, 0, 1], [hz + L.z, 0, 0, -1]];
    faces.sort((a, b) => a[0] - b[0]);
    const [depth, fx, fy, fz] = faces[0];
    if (depth > 0.15) return null;                                          // point trop profond : on ne force pas
    return { depth, n: new THREE.Vector3(-fx, -fy, -fz).applyQuaternion(this.q) };
  }

  applyImpulse(J, r) {
    this.v.addScaledVector(J, 1 / this.m);
    this.w.add(this.invI(r.clone().cross(J)));
  }

  // position monde de l'origine de la boîte (milieu du dessous)
  originWorld(out = new THREE.Vector3()) {
    return out.copy(this.com).negate().applyQuaternion(this.q).add(this.pos);
  }

  // empreinte au sol et hauteur (pour les collisions une fois immobile)
  footprint() {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, maxY = 0, minY = Infinity;
    for (const c of this.corners) {
      _r.copy(c).applyQuaternion(this.q).add(this.pos);
      minX = Math.min(minX, _r.x); maxX = Math.max(maxX, _r.x);
      minZ = Math.min(minZ, _r.z); maxZ = Math.max(maxZ, _r.z);
      maxY = Math.max(maxY, _r.y); minY = Math.min(minY, _r.y);
    }
    return { minX, maxX, minZ, maxZ, maxY, minY };
  }
}
