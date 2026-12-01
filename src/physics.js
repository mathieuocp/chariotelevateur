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
// - frottement statique palette bois / fourches acier : μ ≈ 0,30.
// ---------------------------------------------------------------------------

export const PHYS = {
  g: 9.81,
  truck: { m: 3600, h: 0.70, z: -0.85 },
  carriage: { m: 300, dh: 0.40, z: 0.5 },
  halfTrack: 0.47,       // demi-voie avant (m)
  rearPivot: 1.6,        // distance essieu avant -> pivot arrière (m)
  gyration: 0.6,         // rayon de giration du chariot (m)
  muLoad: 0.30,          // frottement palette / fourches
  muGround: 0.55,        // frottement charge / béton
};

// Masse totale, centre de gravité combiné et marges de stabilité
export function massProps(forkY, load) {
  const P = PHYS;
  const parts = [
    { m: P.truck.m, h: P.truck.h, z: P.truck.z },
    { m: P.carriage.m, h: forkY + P.carriage.dh, z: P.carriage.z },
  ];
  if (load) parts.push({ m: load.m, h: load.h, z: load.z });
  let m = 0, hz = 0, zz = 0;
  for (const p of parts) { m += p.m; hz += p.m * p.h; zz += p.m * p.z; }
  const hc = hz / m, zc = zz / m;
  // distance (vue de dessus) du centre de gravité au côté du triangle de stabilité
  const t = P.halfTrack, L = P.rearPivot;
  const dLat = Math.max(0.02, (t * (L + zc)) / Math.hypot(t, L));
  // accélération latérale (centrifuge) qui fait décoller les roues : a = g · d / h
  const aLatLimit = P.g * dLat / hc;
  // moments autour de l'essieu avant (basculement vers l'avant)
  let mFront = 0, mRear = 0;
  for (const p of parts) { if (p.z > 0) mFront += p.m * p.z; else mRear += p.m * -p.z; }
  return { m, hc, zc, dLat, aLatLimit, mFront, mRear, parts };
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

  contacts() {
    const e = 0.15, mu = PHYS.muGround, up = new THREE.Vector3(0, 1, 0);
    let deepest = 0;
    for (let it = 0; it < 2; it++) {
      for (const c of this.corners) {
        const r = c.clone().applyQuaternion(this.q);
        const gy = this.groundAt ? this.groundAt(this.pos.x + r.x, this.pos.z + r.z) : 0;
        const py = this.pos.y + r.y - gy;
        if (py >= 0) continue;
        deepest = Math.min(deepest, py);
        const vc = this.w.clone().cross(r).add(this.v);  // vitesse du coin = v + ω × r
        if (vc.y >= 0) continue;
        const jn = -(1 + e) * vc.y / this.invMass(r, up);
        if (-vc.y > 1.5 && it === 0) this.impacts.push(-vc.y);
        this.applyImpulse(up.clone().multiplyScalar(jn), r);
        // frottement de Coulomb : |Jt| ≤ μ·Jn
        const vc2 = this.w.clone().cross(r).add(this.v);
        const vt = new THREE.Vector3(vc2.x, 0, vc2.z);
        const vtl = vt.length();
        if (vtl > 1e-4) {
          const tdir = vt.multiplyScalar(1 / vtl);
          const jt = Math.min(vtl / this.invMass(r, tdir), mu * jn);
          this.applyImpulse(tdir.multiplyScalar(-jt), r);
        }
      }
    }
    if (deepest < 0) this.pos.y -= deepest * 0.8; // correction de pénétration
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
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, maxY = 0;
    for (const c of this.corners) {
      _r.copy(c).applyQuaternion(this.q).add(this.pos);
      minX = Math.min(minX, _r.x); maxX = Math.max(maxX, _r.x);
      minZ = Math.min(minZ, _r.z); maxZ = Math.max(maxZ, _r.z);
      maxY = Math.max(maxY, _r.y);
    }
    return { minX, maxX, minZ, maxZ, maxY };
  }
}
