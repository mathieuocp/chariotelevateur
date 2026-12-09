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

// ---------------------------------------------------------------------------
// Chute du chariot au bord d'un quai : corps rigide dans le plan vertical de son axe
// (s = vers l'avant du chariot, y = haut), contacts par impulsions comme RigidBox.
//  - prof : silhouette de côté du chariot dans son repère (z avant, y haut ; origine : essieu avant, au sol),
//    par tranches de dz : dessous lo[i] et dessus hi[i] ;
//  - terrain() : coupe du décor le long de l'axe { s0, ds, H[] (hauteur du sol, colonne pleine dessous),
//    rects[] ([sA, sB, y0, y1] : pièces suspendues, ex. plancher de la remorque) }.
// Deux sortes de contacts : un point du chariot entre dans le décor (fourches au sol), ou une arête du
// décor entre dans le chariot (bord du quai sous le châssis). Le chariot pivote donc sur l'arête réelle
// du quai, et rien ne passe au travers du quai, de la remorque ni du sol.
// ---------------------------------------------------------------------------
export class PlaneFall {
  // mu : châssis sur une arête (acier sur acier) ; muGround : pointes des fourches, mât sur le sol de la cour
  constructor({ prof, cg, mass, inertia, pose, vs = 0, vy = 0, w = 0, terrain, mu = 0.25, muGround = 0.5, wheels = [] }) {
    this.muGround = muGround;
    this.wheels = wheels;   // [z du moyeu, rayon] : une roue roule (presque aucun frottement), le châssis glisse
    this.prof = prof; this.cg = cg; this.m = mass; this.I = inertia;
    this.terrain = terrain; this.mu = mu;
    this.th = pose.th; this.vs = vs; this.vy = vy; this.w = w;
    const c = Math.cos(this.th), s = Math.sin(this.th);
    // centre de gravité (monde du plan) à partir de l'origine du chariot
    this.cs = pose.s + c * cg[0] - s * cg[1];
    this.cy = pose.y + s * cg[0] + c * cg[1];
    this.impacts = [];
    this.asleep = false; this.restT = 0; this.touching = true;
    // points du chariot : dessous et dessus de chaque tranche, faces avant et arrière
    const P = prof, pts = [];
    let first = -1, last = -1;
    for (let i = 0; i < P.lo.length; i++) {
      if (!(P.hi[i] > P.lo[i])) continue;
      if (first < 0) first = i;
      last = i;
      const z = P.z0 + (i + 0.5) * P.dz;
      pts.push([z, P.lo[i]], [z, P.hi[i]]);
    }
    for (const [i, z] of [[first, P.z0 + first * P.dz], [last, P.z0 + (last + 1) * P.dz]]) {
      for (let y = P.lo[i]; y <= P.hi[i]; y += 0.05) pts.push([z, y]);
    }
    this.pts = pts.map(([z, y]) => [z - cg[0], y - cg[1]]);
    this.radius = Math.max(...this.pts.map(([a, b]) => Math.hypot(a, b))) + 0.1;
  }

  // frottement au point (z, y) du chariot : roue qui roule, sinon acier qui glisse
  muAt(z, y, mu = this.mu) {
    for (const [zc, r] of this.wheels) if (Math.hypot(z - zc, y - r) < r + 0.03) return 0.03;
    return mu;
  }

  // origine du chariot (essieu avant, au sol) et tangage
  pose() {
    const c = Math.cos(this.th), s = Math.sin(this.th), [gz, gy] = this.cg;
    return { s: this.cs - c * gz + s * gy, y: this.cy - s * gz - c * gy, th: this.th };
  }

  // Tous les contacts actuels : { r (depuis le CdG), n (sens où le chariot est repoussé), d (profondeur) }
  contacts(T) {
    const out = [], c = Math.cos(this.th), s = Math.sin(this.th);
    const { s0, ds, H, rects } = T, n = H.length;
    const idx = (x) => Math.max(0, Math.min(n - 1, Math.floor((x - s0) / ds)));
    // 1. point du chariot dans le décor
    for (const [a, b] of this.pts) {
      const rx = c * a - s * b, ry = s * a + c * b, px = this.cs + rx, py = this.cy + ry;
      const i = idx(px);
      if (py < H[i] - 1e-4) {
        let best = H[i] - py, nx = 0, ny = 1;
        for (let j = i - 1, k = 0; j >= 0 && k < 40; j--, k++) if (H[j] <= py) { const d = px - (s0 + (j + 1) * ds); if (d + 0.02 < best) { best = d; nx = -1; ny = 0; } break; }
        for (let j = i + 1, k = 0; j < n && k < 40; j++, k++) if (H[j] <= py) { const d = s0 + j * ds - px; if (d + 0.02 < best) { best = d; nx = 1; ny = 0; } break; }
        out.push({ rx, ry, nx, ny, d: best, mu: this.muAt(a + this.cg[0], b + this.cg[1], this.muGround) });
      }
      for (const [sa, sb, y0, y1] of rects) {
        if (px <= sa || px >= sb || py <= y0 || py >= y1) continue;
        const f = [[y1 - py, 0, 1], [py - y0, 0, -1], [px - sa, -1, 0], [sb - px, 1, 0]].sort((u, v) => u[0] - v[0])[0];
        out.push({ rx, ry, nx: f[1], ny: f[2], d: f[0], mu: this.muAt(a + this.cg[0], b + this.cg[1], this.muGround) });
      }
    }
    // 2. arête ou face du décor dans le chariot (bord du quai sous le châssis, bord du plancher de la remorque)
    const P = this.prof, R = this.radius;
    const probe = (px, py) => {
      const dx = px - this.cs, dy = py - this.cy;
      if (dx * dx + dy * dy > R * R) return;
      const lz = c * dx + s * dy + this.cg[0], ly = -s * dx + c * dy + this.cg[1];
      const i = Math.floor((lz - P.z0) / P.dz);
      if (i < 0 || i >= P.lo.length || !(ly > P.lo[i] && ly < P.hi[i])) return;
      const slope = (arr) => {
        const a = arr[i - 1], b = arr[i + 1];
        return (Number.isFinite(a) && Number.isFinite(b) && P.hi[i - 1] > P.lo[i - 1] && P.hi[i + 1] > P.lo[i + 1]) ? (b - a) / (2 * P.dz) : 0;
      };
      const sl = slope(P.lo), sh = slope(P.hi);
      const kl = Math.hypot(sl, 1), kh = Math.hypot(sh, 1);
      // sorties possibles : par le dessous, par le dessus, par l'avant, par l'arrière (repère du chariot)
      const opts = [[(ly - P.lo[i]) / kl, -sl / kl, 1 / kl], [(P.hi[i] - ly) / kh, sh / kh, -1 / kh]];
      let j = i; while (j + 1 < P.lo.length && ly > P.lo[j + 1] && ly < P.hi[j + 1]) j++;
      opts.push([P.z0 + (j + 1) * P.dz - lz + 0.02, -1, 0]);   // sortie de côté : seulement si nettement plus courte
      j = i; while (j - 1 >= 0 && ly > P.lo[j - 1] && ly < P.hi[j - 1]) j--;
      opts.push([lz - (P.z0 + j * P.dz) + 0.02, 1, 0]);
      opts.sort((u, v) => u[0] - v[0]);
      const [d0, mz, my] = opts[0], d = mz ? d0 - 0.02 : d0;
      out.push({ rx: dx, ry: dy, nx: c * mz - s * my, ny: s * mz + c * my, d, mu: this.muAt(lz, ly) });
    };
    const lo = this.cs - R, hi = this.cs + R;
    for (let i = Math.max(0, idx(lo)); i <= Math.min(n - 1, idx(hi)); i++) {
      const sa = s0 + i * ds;
      probe(sa + ds / 2, H[i]);
      if (i > 0 && Math.abs(H[i] - H[i - 1]) > 0.02) {
        // face verticale d'une marche (mur du quai) : coin du haut et points le long de la face
        const top = Math.max(H[i], H[i - 1]), bot = Math.min(H[i], H[i - 1]);
        for (let y = top; y >= bot; y -= 0.04) probe(sa, y);
      }
    }
    for (const [sa, sb, y0, y1] of rects) {
      if (sb < lo || sa > hi) continue;
      for (let x = sa; x <= sb; x += 0.04) { probe(x, y0); probe(x, y1); }
      for (let y = y0; y <= y1; y += 0.04) { probe(sa, y); probe(sb, y); }
    }
    return out;
  }

  step(dt) {
    if (this.asleep) return;
    const sub = 4, h = dt / sub, T = this.terrain();
    for (let k = 0; k < sub; k++) {
      this.vy -= PHYS.g * h;
      this.cs += this.vs * h; this.cy += this.vy * h; this.th += this.w * h;
      this.solve(this.contacts(T));
    }
    if (Math.hypot(this.vs, this.vy) < 0.05 && Math.abs(this.w) < 0.08 && this.touching) {
      this.restT += dt;
      if (this.restT > 0.5) { this.asleep = true; this.vs = this.vy = this.w = 0; }
    } else this.restT = 0;
  }

  solve(list) {
    const E = 0.1, m = this.m, I = this.I;
    this.touching = list.length > 0;
    for (const k of list) {
      k.tx = k.ny; k.ty = -k.nx;
      k.rn = k.rx * k.ny - k.ry * k.nx; k.rt = k.rx * k.ty - k.ry * k.tx;
      k.kn = 1 / (1 / m + k.rn * k.rn / I); k.kt = 1 / (1 / m + k.rt * k.rt / I);
      const vn0 = (this.vs - this.w * k.ry) * k.nx + (this.vy + this.w * k.rx) * k.ny;
      k.target = vn0 < -1 ? -E * vn0 : 0;
      k.jn = 0; k.jt = 0;
      if (vn0 < -1.2) this.impacts.push(-vn0);
    }
    const apply = (k, jx, jy) => { this.vs += jx / m; this.vy += jy / m; this.w += (k.rx * jy - k.ry * jx) / I; };
    for (let it = 0; it < 10; it++) {
      for (const k of list) {
        const vx = this.vs - this.w * k.ry, vy = this.vy + this.w * k.rx;
        const vn = vx * k.nx + vy * k.ny;
        const old = k.jn;
        k.jn = Math.max(0, old + (k.target - vn) * k.kn);
        let dj = k.jn - old;
        if (dj) apply(k, k.nx * dj, k.ny * dj);
        const vx2 = this.vs - this.w * k.ry, vy2 = this.vy + this.w * k.rx;
        const vt = vx2 * k.tx + vy2 * k.ty;
        const oldt = k.jt, lim = k.mu * k.jn;
        k.jt = Math.max(-lim, Math.min(lim, oldt - vt * k.kt));
        dj = k.jt - oldt;
        if (dj) apply(k, k.tx * dj, k.ty * dj);
      }
    }
    // correction de position (linéarisée) : chaque contact ressort du décor, translation et rotation
    let ds = 0, dy = 0, dth = 0;
    for (let it = 0; it < 4; it++) {
      for (const k of list) {
        const d = k.d - ((ds - dth * k.ry) * k.nx + (dy + dth * k.rx) * k.ny);
        if (d <= 0.002) continue;
        const l = (d - 0.002) * 0.8 * k.kn;
        ds += k.nx * l / m; dy += k.ny * l / m; dth += k.rn * l / I;
      }
    }
    this.cs += ds; this.cy += dy; this.th += dth;
  }
}
