// ---------------------------------------------------------------------------
// Cadrage des vues 3D (fichier commun aux formations : chariot élévateur, pont roulant, chargeur sur
// roues, camion-grue). Dépend seulement de three.js. Copier ce fichier tel quel dans chaque dépôt.
//
// Principe : une vue = un point visé (centre de la pièce, centre de rotation) + un angle (yaw, pitch)
// + une distance. La distance est calculée pour que la pièce occupe la fraction « fill » de la partie
// VISIBLE de la zone 3D (sans les panneaux qui la couvrent). Le point visé est placé au centre de cette
// partie visible par un décalage de l'image (camera.setViewOffset).
//
//   yaw   : angle autour de la verticale, 0 = caméra du côté +z de la cible, π/2 = côté +x
//   pitch : angle au-dessus de l'horizon (positif = la caméra regarde vers le bas)
//
// Fonctions :
//   freeRect(canvasRect, occluders)        partie visible de la zone 3D (rectangle le plus grand)
//   applyFreeRect(camera, W, H, rect)      centre l'image sur cette partie (setViewOffset)
//   viewTangents(camera, H, rect)          demi-ouvertures (tan) de la partie visible
//   objectPoints(objects, frame?, all?)    coins des boîtes des maillages visibles (boîte serrée dans le repère « frame »)
//   fitDistance / fitCentered              distance (et recentrage de la silhouette) pour une direction
//   frameView(opts)                        calcule { target, yaw, pitch, dist, position, minDist, maxDist }
//   visibility(from, samples, root, own)   fraction des points de la pièce vus sans obstacle (lancer de rayon)
//   bestView(candidates, opts)             essaie plusieurs angles et garde le premier qui voit la pièce
//   CameraMove                             transition douce (≈ 0,8 s, instantanée si mouvement réduit)
//   orbitPosition / orbitAngles            conversions cible + angles ↔ position de caméra
// ---------------------------------------------------------------------------
import * as THREE from 'three';

export const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const UP = new THREE.Vector3(0, 1, 0);

export function prefersReducedMotion() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return false; }
}

export function orbitPosition(target, yaw, pitch, dist, out = new THREE.Vector3()) {
  return out.set(
    target.x + Math.sin(yaw) * Math.cos(pitch) * dist,
    target.y + Math.sin(pitch) * dist,
    target.z + Math.cos(yaw) * Math.cos(pitch) * dist,
  );
}

export function orbitAngles(target, position) {
  const d = position.clone().sub(target);
  const dist = Math.max(1e-6, d.length());
  return { yaw: Math.atan2(d.x, d.z), pitch: Math.asin(clamp(d.y / dist, -1, 1)), dist };
}

// ----------------------------------------------------------------- zone visible
// canvasRect : rectangle de la zone 3D à l'écran ({left, top, right, bottom} ou {l, t, r, b}).
// occluders : éléments HTML (ou rectangles) qui couvrent la zone 3D (panneaux, barres, fiches).
// Retourne le plus grand rectangle libre obtenu en coupant chaque obstacle par le côté qui garde le plus
// de surface, en coordonnées de la zone 3D : { l, t, r, b, w, h, cx, cy }.
export function freeRect(canvasRect, occluders = []) {
  const R = (q) => ('l' in q ? q : { l: q.left, t: q.top, r: q.right, b: q.bottom });
  const c = R(canvasRect);
  let f = { l: c.l, t: c.t, r: c.r, b: c.b };
  const rects = [];
  for (const o of occluders) {
    if (!o) continue;
    let q;
    if (o.getBoundingClientRect) {
      if (o.offsetParent === null && getComputedStyle(o).position !== 'fixed') continue;
      const s = getComputedStyle(o);
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) continue;
      q = R(o.getBoundingClientRect());
    } else q = R(o);
    if (q.r - q.l < 1 || q.b - q.t < 1) continue;
    rects.push(q);
  }
  rects.sort((a, b) => (b.r - b.l) * (b.b - b.t) - (a.r - a.l) * (a.b - a.t));
  for (const q of rects) {
    if (q.r <= f.l || q.l >= f.r || q.b <= f.t || q.t >= f.b) continue;   // ne couvre pas la zone libre
    const cuts = [
      { ...f, r: Math.min(f.r, q.l) }, { ...f, l: Math.max(f.l, q.r) },
      { ...f, b: Math.min(f.b, q.t) }, { ...f, t: Math.max(f.t, q.b) },
    ];
    let best = null, area = -1;
    for (const k of cuts) { const a = Math.max(0, k.r - k.l) * Math.max(0, k.b - k.t); if (a > area) { area = a; best = k; } }
    if (area > 40 * 40) f = best;
  }
  const out = { l: f.l - c.l, t: f.t - c.t, r: f.r - c.l, b: f.b - c.t };
  out.w = out.r - out.l; out.h = out.b - out.t; out.cx = (out.l + out.r) / 2; out.cy = (out.t + out.b) / 2;
  return out;
}

// Centre l'image de la caméra (zone 3D de W × H px) sur le rectangle libre.
export function applyFreeRect(camera, W, H, rect) {
  camera.aspect = W / H;
  if (!rect || (Math.abs(rect.cx - W / 2) < 0.5 && Math.abs(rect.cy - H / 2) < 0.5)) camera.clearViewOffset();
  else camera.setViewOffset(W, H, W / 2 - rect.cx, H / 2 - rect.cy, W, H);
  camera.updateProjectionMatrix();
}

// Demi-ouvertures (tangentes) de la partie visible, pour une caméra de champ vertical camera.fov sur H px.
export function viewTangents(camera, H, rect) {
  const t = Math.tan(camera.fov * DEG / 2);
  return { tanH: t * rect.w / H, tanV: t * rect.h / H };
}

// -------------------------------------------------------------- points d'une pièce
// Coins des boîtes de chaque maillage visible. Avec « frame » (ex. le groupe racine de l'appareil), la
// boîte est calculée dans le repère de l'appareil : elle reste serrée même si l'appareil est tourné.
// Un maillage marqué userData.noFrame (contour, flèche, étiquette) est ignoré.
// Retourne { points : 8 coins de la boîte (monde), hull : coins des boîtes des maillages (monde, silhouette
// serrée, sert au cadrage), center (monde), size (repère local), radius, meshes }.
export function objectPoints(objects, frame = null, includeHidden = false) {
  const inv = frame ? new THREE.Matrix4().copy(frame.matrixWorld).invert() : null;
  const lb = new THREE.Box3(), v = new THREE.Vector3(), m = new THREE.Matrix4();
  const meshes = [];
  for (const o of [].concat(objects)) {
    if (!o) continue;
    o.updateWorldMatrix(true, true);
    o[includeHidden ? 'traverse' : 'traverseVisible']((x) => { if ((x.isMesh || x.isLine || x.isPoints) && x.geometry && !x.userData.noFrame) meshes.push(x); });
  }
  for (const x of meshes) {
    if (!x.geometry.boundingBox) x.geometry.computeBoundingBox();
    const g = x.geometry.boundingBox;
    if (!g || g.isEmpty()) continue;
    m.copy(x.matrixWorld);
    if (inv) m.premultiply(inv);
    for (let k = 0; k < 8; k++) lb.expandByPoint(v.set(k & 1 ? g.max.x : g.min.x, k & 2 ? g.max.y : g.min.y, k & 4 ? g.max.z : g.min.z).applyMatrix4(m));
  }
  if (lb.isEmpty()) return null;
  // coins de la boîte de chaque maillage (silhouette plus serrée que la grande boîte), 4000 au plus
  const hull = [];
  const step = Math.max(1, Math.ceil(meshes.length * 8 / 4000));
  let n = 0;
  for (const x of meshes) {
    const g = x.geometry.boundingBox;
    if (!g || g.isEmpty()) continue;
    for (let k = 0; k < 8; k++) if (n++ % step === 0) hull.push(new THREE.Vector3(k & 1 ? g.max.x : g.min.x, k & 2 ? g.max.y : g.min.y, k & 4 ? g.max.z : g.min.z).applyMatrix4(x.matrixWorld));
  }
  const points = [];
  for (let k = 0; k < 8; k++) {
    const p = new THREE.Vector3(k & 1 ? lb.max.x : lb.min.x, k & 2 ? lb.max.y : lb.min.y, k & 4 ? lb.max.z : lb.min.z);
    if (frame) p.applyMatrix4(frame.matrixWorld);
    points.push(p);
  }
  const center = lb.getCenter(new THREE.Vector3());
  if (frame) center.applyMatrix4(frame.matrixWorld);
  const size = lb.getSize(new THREE.Vector3());
  return { points, hull, center, size, radius: size.length() / 2, meshes };
}

// Distance pour que les points tiennent dans la fraction « fill » de la partie visible, caméra placée
// dans la direction dir (vecteur unitaire de la cible vers la caméra).
export function fitDistance(points, center, dir, tanH, tanV, fill) {
  const back = dir.clone().normalize();
  const right = new THREE.Vector3().crossVectors(UP, back);
  if (right.lengthSq() < 1e-8) right.set(1, 0, 0); else right.normalize();
  const up = new THREE.Vector3().crossVectors(back, right);
  const rel = new THREE.Vector3();
  let d = 0;
  for (const p of points) {
    rel.subVectors(p, center);
    const x = Math.abs(rel.dot(right)), y = Math.abs(rel.dot(up)), z = rel.dot(back);
    d = Math.max(d, z + x / (fill * tanH), z + y / (fill * tanV), z + 0.05);
  }
  return d;
}

// Comme fitDistance, mais déplace aussi le point visé pour que la silhouette (et pas seulement le centre
// de la boîte) soit au milieu de l'image : la perspective grossit le côté proche de la caméra.
// Retourne { dist, target }.
export function fitCentered(points, center, dir, tanH, tanV, fill) {
  const back = dir.clone().normalize();
  const right = new THREE.Vector3().crossVectors(UP, back);
  if (right.lengthSq() < 1e-8) right.set(1, 0, 0); else right.normalize();
  const up = new THREE.Vector3().crossVectors(back, right);
  const c = center.clone(), rel = new THREE.Vector3();
  let d = fitDistance(points, c, back, tanH, tanV, fill);
  for (let k = 0; k < 4; k++) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of points) {
      rel.subVectors(p, c);
      const z = Math.max(0.02, d - rel.dot(back));
      const x = rel.dot(right) / z, y = rel.dot(up) / z;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    c.addScaledVector(right, (x0 + x1) / 2 * d).addScaledVector(up, (y0 + y1) / 2 * d);
    d = fitDistance(points, c, back, tanH, tanV, fill);
  }
  return { dist: d, target: c };
}

// ------------------------------------------------------------------------ cadrage
// opts :
//   part      : résultat d'objectPoints (pièce à montrer)
//   tanH,tanV : viewTangents(...) de la partie visible
//   fill      : fraction de la partie visible occupée par la pièce (0,35–0,6 pour une pièce, 0,75 pour l'appareil)
//   yaw       : angle d'approche (rad, repère du monde)
//   pitch     : angle au-dessus de l'horizon (rad), OU eyeHeight : hauteur des yeux (m, ex. 1,6 debout)
//   inside    : { eye: Vector3 } vue de l'intérieur (cabine) : la caméra reste sur la ligne œil → pièce,
//               jamais plus loin que l'œil (elle s'avance seulement pour grossir une petite pièce)
//   minDist   : distance minimale (défaut 0,3 m)
export function frameView(opts) {
  const { part, tanH, tanV } = opts;
  const fill = opts.fill || 0.5;
  let target = part.center.clone();
  const pts = part.hull || part.points;
  const minDist = Math.max(opts.minDist ?? 0.3, part.radius * 0.6);
  let yaw, pitch, dist;
  if (opts.inside) {
    const a = orbitAngles(target, opts.inside.eye);
    yaw = a.yaw; pitch = a.pitch;
    const dir = orbitPosition(new THREE.Vector3(), yaw, pitch, 1);
    const f = fitCentered(pts, target, dir, tanH, tanV, fill);
    // la caméra reste sur la ligne œil → pièce (décalée du petit recentrage), jamais derrière l'œil
    const eye = opts.inside.eye.clone().add(f.target).sub(target);
    target = f.target;
    dist = clamp(f.dist, Math.min(minDist, a.dist), eye.distanceTo(target));
  } else {
    yaw = opts.yaw || 0;
    pitch = opts.pitch ?? 0.3;
    for (let k = 0; k < 4; k++) {
      const dir = orbitPosition(new THREE.Vector3(), yaw, pitch, 1);
      const f = fitCentered(pts, part.center, dir, tanH, tanV, fill);
      target = f.target;
      dist = Math.max(minDist, f.dist);
      if (opts.eyeHeight == null) break;
      pitch = clamp(Math.asin(clamp((opts.eyeHeight - target.y) / dist, -1, 1)), opts.minPitch ?? -0.1, opts.maxPitch ?? 1.25);
    }
  }
  const position = orbitPosition(target, yaw, pitch, dist);
  return {
    target, yaw, pitch, dist, position, inside: !!opts.inside,
    minDist: opts.inside ? Math.min(dist, Math.max(0.15, dist * 0.4)) : Math.min(dist, minDist),
    maxDist: opts.inside ? dist * 1.15 : Math.max(dist * 2.5, opts.maxDist || 0),
  };
}

// Fraction des points (samples) vus depuis « from » sans obstacle. own(obj) = true pour un maillage de la
// pièce elle-même (ou à ignorer : contour, étiquette). root = objet(s) qui peuvent cacher la pièce.
const _ray = new THREE.Raycaster();
const shown = (o) => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
export function visibility(from, samples, root, own) {
  if (!samples.length) return 1;
  let seen = 0;
  const dir = new THREE.Vector3();
  for (const s of samples) {
    dir.subVectors(s, from);
    const far = dir.length();
    _ray.set(from, dir.normalize());
    _ray.near = 0; _ray.far = far - 0.02;
    const hits = _ray.intersectObjects([].concat(root), true);
    if (!hits.some((h) => shown(h.object) && h.object.isMesh && !own(h.object) && !(h.object.material && h.object.material.transparent && h.object.material.opacity < 0.5))) seen++;
  }
  _ray.far = Infinity;
  return seen / samples.length;
}

// Points à viser pour le lancer de rayon : centre de chaque maillage de la pièce (16 au plus) et son centre.
export function samplePoints(part) {
  const out = [part.center.clone()];
  const b = new THREE.Box3();
  for (const m of part.meshes || []) {
    if (out.length >= 16) break;
    b.setFromObject(m);
    if (!b.isEmpty()) out.push(b.getCenter(new THREE.Vector3()));
  }
  return out;
}

// Essaie les vues candidates (objets d'options pour frameView, dans l'ordre de préférence) ; garde la
// première dont la pièce est vue à au moins « need » (défaut 0,7), sinon la mieux dégagée.
// opts : { root, own, need, base } (base = options communes : part, tanH, tanV, fill…)
export function bestView(candidates, opts) {
  const samples = samplePoints(opts.base.part);
  let best = null;
  for (const c of candidates) {
    const v = frameView({ ...opts.base, ...c });
    v.seen = opts.root ? visibility(v.position, samples, opts.root, opts.own || (() => false)) : 1;
    if (opts.outside && opts.outside(v.position)) v.seen -= 0.5;   // caméra dans un volume interdit
    if (v.seen >= (opts.need ?? 0.7)) return v;
    if (!best || v.seen > best.seen) best = v;
  }
  return best;
}

// Angles d'approche autour d'un angle préféré : 0, ±15°, ±30°, ±45°, ±60°, puis un peu plus haut.
export function yawCandidates(yaw, extra = {}) {
  const out = [];
  for (const d of [0, 15, -15, 30, -30, 45, -45, 60, -60, 90, -90]) out.push({ ...extra, yaw: yaw + d * DEG });
  for (const d of [0, 30, -30, 60, -60]) out.push({ ...extra, yaw: yaw + d * DEG, eyeHeight: undefined, pitch: 0.75 });
  return out;
}

// --------------------------------------------------------------------- transition
// État de caméra : { target: Vector3, yaw, pitch, dist }. La transition suit le but « to » même s'il change
// pendant le mouvement (ex. la pièce qui monte avec les fourches, l'utilisateur qui tourne déjà).
const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
export class CameraMove {
  constructor() { this.active = false; }
  start(from, dur = 0.8) {
    this.from = { target: from.target.clone(), yaw: from.yaw, pitch: from.pitch, dist: from.dist };
    this.t = 0;
    this.dur = prefersReducedMotion() ? 0 : dur;
    this.active = true;
  }
  // écrit dans « out » l'état interpolé vers « to » ; retourne false quand la transition est finie
  step(dt, to, out) {
    if (!this.active) return false;
    this.t += dt;
    const u = this.dur <= 0 ? 1 : Math.min(1, this.t / this.dur), e = ease(u), f = this.from;
    let dy = to.yaw - f.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    out.target.lerpVectors(f.target, to.target, e);
    out.yaw = f.yaw + dy * e;
    out.pitch = f.pitch + (to.pitch - f.pitch) * e;
    out.dist = Math.exp(Math.log(f.dist) + (Math.log(to.dist) - Math.log(f.dist)) * e);
    if (u >= 1) this.active = false;
    return this.active;
  }
  finish() { this.t = this.dur; }
}

// Pour OrbitControls (autres formations) : place la caméra et la cible d'orbite d'après un état.
export function applyOrbit(camera, controls, state) {
  orbitPosition(state.target, state.yaw, state.pitch, state.dist, camera.position);
  if (controls) { controls.target.copy(state.target); if (state.minDist != null) { controls.minDistance = state.minDist; controls.maxDistance = state.maxDist; } controls.update(); }
  else camera.lookAt(state.target);
}
