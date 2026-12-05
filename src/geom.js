// Géométrie 2D (plan du sol x/z) : rectangles orientés (OBB) et tests SAT.
// Convention : un objet de cap h a son axe local +z vers (sin h, cos h)
// et son axe local +x (gauche du conducteur) vers (cos h, -sin h).

export function localToWorld(px, pz, h, lx, lz) {
  const c = Math.cos(h), s = Math.sin(h);
  return { x: px + lx * c + lz * s, z: pz - lx * s + lz * c };
}

export function worldToLocal(px, pz, h, wx, wz) {
  const dx = wx - px, dz = wz - pz;
  const c = Math.cos(h), s = Math.sin(h);
  return { x: dx * c - dz * s, z: dx * s + dz * c };
}

// Rectangle orienté : centre (cx, cz), demi-tailles hx (local x) et hz (local z), cap h
export function makeOBB(cx, cz, hx, hz, h = 0) {
  return { cx, cz, hx, hz, h };
}

// Rectangle défini dans le repère d'un objet (pose) puis converti en monde
export function obbFromPose(pose, lx, lz, hx, hz) {
  const p = localToWorld(pose.x, pose.z, pose.h, lx, lz);
  return makeOBB(p.x, p.z, hx, hz, pose.h);
}

export function aabbOBB(minX, maxX, minZ, maxZ) {
  return makeOBB((minX + maxX) / 2, (minZ + maxZ) / 2, (maxX - minX) / 2, (maxZ - minZ) / 2, 0);
}

function axes(o) {
  const c = Math.cos(o.h), s = Math.sin(o.h);
  return [{ x: c, z: -s }, { x: s, z: c }];
}

export function obbOverlap(a, b) {
  const aa = axes(a), ba = axes(b);
  const dx = b.cx - a.cx, dz = b.cz - a.cz;
  const all = [aa[0], aa[1], ba[0], ba[1]];
  for (const ax of all) {
    const ra = a.hx * Math.abs(aa[0].x * ax.x + aa[0].z * ax.z) + a.hz * Math.abs(aa[1].x * ax.x + aa[1].z * ax.z);
    const rb = b.hx * Math.abs(ba[0].x * ax.x + ba[0].z * ax.z) + b.hz * Math.abs(ba[1].x * ax.x + ba[1].z * ax.z);
    const d = Math.abs(dx * ax.x + dz * ax.z);
    if (d > ra + rb) return false;
  }
  return true;
}

export function pointInOBB(o, x, z, margin = 0) {
  const l = worldToLocal(o.cx, o.cz, o.h, x, z);
  return Math.abs(l.x) <= o.hx + margin && Math.abs(l.z) <= o.hz + margin;
}

export function distPointOBB(o, x, z) {
  const l = worldToLocal(o.cx, o.cz, o.h, x, z);
  const dx = Math.max(0, Math.abs(l.x) - o.hx);
  const dz = Math.max(0, Math.abs(l.z) - o.hz);
  return Math.hypot(dx, dz);
}

export function yOverlap(a0, a1, b0, b1, eps = 0.002) {
  return a0 < b1 - eps && b0 < a1 - eps;
}

export function obbCorners(o) {
  const res = [];
  for (const [sx, sz] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    res.push(localToWorld(o.cx, o.cz, o.h, sx * o.hx, sz * o.hz));
  }
  return res;
}

// Différence d'angle normalisée dans [-PI, PI]
export function angleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return d;
}

// Différence d'angle modulo PI (objet symétrique) dans [-PI/2, PI/2]
export function angleDiffMod180(a, b) {
  let d = angleDiff(a, b);
  if (d > Math.PI / 2) d -= Math.PI;
  if (d < -Math.PI / 2) d += Math.PI;
  return d;
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// Pénétration de deux rectangles orientés (m) : plus petit recouvrement sur les axes SAT, 0 s'ils sont séparés
export function obbDepth(a, b) {
  const aa = axes(a), ba = axes(b);
  const dx = b.cx - a.cx, dz = b.cz - a.cz;
  let best = Infinity;
  for (const ax of [aa[0], aa[1], ba[0], ba[1]]) {
    const ra = a.hx * Math.abs(aa[0].x * ax.x + aa[0].z * ax.z) + a.hz * Math.abs(aa[1].x * ax.x + aa[1].z * ax.z);
    const rb = b.hx * Math.abs(ba[0].x * ax.x + ba[0].z * ax.z) + b.hz * Math.abs(ba[1].x * ax.x + ba[1].z * ax.z);
    const o = ra + rb - Math.abs(dx * ax.x + dz * ax.z);
    if (o <= 0) return 0;
    if (o < best) best = o;
  }
  return best;
}

// Séparation de deux rectangles orientés : plus petit recouvrement et sa direction (de a vers b), ou null
export function obbPush(a, b) {
  const aa = axes(a), ba = axes(b);
  const dx = b.cx - a.cx, dz = b.cz - a.cz;
  let best = null;
  for (const ax of [aa[0], aa[1], ba[0], ba[1]]) {
    const ra = a.hx * Math.abs(aa[0].x * ax.x + aa[0].z * ax.z) + a.hz * Math.abs(aa[1].x * ax.x + aa[1].z * ax.z);
    const rb = b.hx * Math.abs(ba[0].x * ax.x + ba[0].z * ax.z) + b.hz * Math.abs(ba[1].x * ax.x + ba[1].z * ax.z);
    const p = dx * ax.x + dz * ax.z;
    const o = ra + rb - Math.abs(p);
    if (o <= 0) return null;
    if (!best || o < best.depth) { const sg = p >= 0 ? 1 : -1; best = { depth: o, nx: ax.x * sg, nz: ax.z * sg }; }
  }
  return best;
}

// Surface de recouvrement approchée (m²) : recouvrements sur les deux axes de a, chacun limité à la plus
// petite des deux largeurs. Elle grandit si a s'enfonce dans b, reste égale si a glisse le long d'une face.
export function obbArea(a, b) {
  const aa = axes(a), ba = axes(b);
  const dx = b.cx - a.cx, dz = b.cz - a.cz;
  let area = 1;
  const ext = [a.hx, a.hz];
  for (let k = 0; k < 2; k++) {
    const ax = aa[k];
    const ra = ext[k];
    const rb = b.hx * Math.abs(ba[0].x * ax.x + ba[0].z * ax.z) + b.hz * Math.abs(ba[1].x * ax.x + ba[1].z * ax.z);
    const o = Math.min(ra + rb - Math.abs(dx * ax.x + dz * ax.z), 2 * ra, 2 * rb);
    if (o <= 0) return 0;
    area *= o;
  }
  return area;
}
