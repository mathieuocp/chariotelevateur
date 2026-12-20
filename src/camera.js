// Caméras de conduite : Vue poursuite (pursuit), Vue fourches (forkView), Vue cinéma (operator), posture de la
// Vue cabine ; plans de situation. Ci-dessous, la vue « Accompagnée » (chase), gardée hors de la liste.
//
// Le caméraman marche avec le cariste : il se tient derrière le chariot, un peu en hauteur, et montre ce
// que le cariste veut voir.
// - En roulant : derrière et au-dessus ; plus vite = plus loin et plus haut. Cible devant : la caméra monte
//   pour montrer le chariot ET la cible.
// - En marche arrière (ou Regarder derrière) : la caméra reste derrière le chariot (pas de demi-tour), elle
//   monte et regarde la zone où le chariot recule, comme le cariste qui se retourne.
// - Près d'une palette, d'un palettier ou du lieu de dépôt, ou fourches levées : la caméra descend et passe
//   de trois quarts, sur le côté, à la hauteur des fourches (on lit la hauteur des fourches par rapport à
//   la palette ou à la lisse).
//   La distance n'est pas fixe : elle se calcule sur ce qui doit rester visible entre les panneaux (tout l'avant du
//   chariot, mât et roues avant compris, les pointes des fourches, la palette ou la lisse) ; jamais plus près. Cible
//   dans un palettier : la caméra reste dans l'allée, de côté.
// - Un palettier ou un mur cache le chariot : la caméra tourne un peu, ou se rapproche et monte.
// - Jamais au-dessus des luminaires du plafond, jamais hors des murs.
// - Mouvements amortis sans dépassement (amortissement critique) : pas de secousse.
// - Glisser (souris ou un doigt sur la vue 3D) : tourner autour du chariot ; molette ou pincer : zoom.
//   Sans geste pendant 4 s, la caméra revient derrière le chariot.
// Plans : présentation au départ (vue du haut du chariot et de la cible, puis la caméra se place),
// « Où suis-je ? » (vue d'ensemble du chariot et de la cible), « Faire le tour » (un tour complet du chariot).
import * as THREE from 'three';
import { RACK, DOCK } from './world.js';
import { localToWorld, worldToLocal, clamp, lerp } from './geom.js';

const TAU = Math.PI * 2;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const FORK_TIP = 1.6;          // pointe des fourches, en avant du centre du chariot (m)
const SIDE = 1.25;             // vue de travail : angle depuis l'arrière (≈ 70°, presque de côté)
const CEIL = 5.8;              // sous les luminaires (6,15 m) de l'entrepôt
const IDLE_RETURN = 4;         // s sans geste avant le retour derrière le chariot
// Vue poursuite : derrière le chariot (back, depuis son centre), en hauteur (h, au-dessus du sol), décalée du
// côté gauche du cariste (side, +x local) : vue de trois quarts arrière, le regard passe à côté du mât et voit
// le flanc de la charge portée (de plus près dans l'axe, le mât et le protège-conducteur la cachent)
const PURSUIT = { back: 4.9, h: 3.9, side: 3.6 };   // ≈ 36° de biais (demande 262 : plus d'angle, sans aller au trois quarts)
// Vue fourches : caméra à dist (au moins) de l'axe du chariot, back en arrière du point visé (presque de
// profil) ; fov : champ vertical
const FORKV = { dist: 2.6, back: 0.3, fov: 46, up: 0.9, rear: 0.55 };
// Caméraman (vue cinéma) : réglages du rythme, plus calmes (demande 262 : il hésitait, changeait d'idée, cherchait sa place)
//   walk : vitesse de marche autour du chariot (rad/s) ; turnT : temps de réponse de l'angle (s) ; dirHold : durée d'un
//   changement de sens avant de changer de plan (s) ; workHold : durée minimale du plan des fourches (s) ; forkHold : le plan
//   des fourches reste après la dernière commande (s) ; occT : intervalle entre deux recherches d'une place libre (s)
const OPER = { walk: 0.6, turnT: 1.6, dirHold: 1.0, revV: 0.3, workHold: 3.5, forkHold: 3.5, occT: 0.5, occDamp: 1.5, distT: 0.9, hT: 1.0, lookT: 0.6, ctrT: 0.9, leadT: 0.6 };

// Amortissement critique (sans dépassement) d'une valeur s[k] vers target ; time ≈ temps de réponse (s)
function damp(s, k, target, time, dt) {
  const cur = s[k] ?? target, v = s[k + 'V'] || 0;
  const om = 2 / Math.max(1e-3, time), x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const ch = cur - target, tmp = (v + om * ch) * dt;
  s[k + 'V'] = (v - om * tmp) * e;
  s[k] = target + (ch + tmp) * e;
  return s[k];
}
const dampAngle = (s, k, target, time, dt) => { const cur = s[k] ?? target; return damp(s, k, cur + wrap(target - cur), time, dt); };

// ------------------------------------------------------------- Transparence d'occlusion
// Le décor (palettiers, murs, poteaux, pancartes, poutres…) est fusionné par matériau (world.mergeStatic) :
// on ne peut pas rendre transparent un seul objet. On ajoute donc au shader de chaque matériau du décor un
// cône entre la caméra (A) et le chariot (B) : les pixels du décor dans ce cône sont percés en trame fine
// (environ 2 sur 3), l'objet devient semi-transparent. Aucun lancer de rayon ; aucun tri de transparence ;
// les ombres ne changent pas. Le cône s'arrête avant le chariot (palette visée, lisse) et au-dessus du sol.
const FADE = {
  uFadeA: { value: new THREE.Vector3() },
  uFadeB: { value: new THREE.Vector3() },
  uFadeR: { value: 1.4 },       // rayon du cône au bout (m)
  uFadeEnd: { value: 0.8 },     // fin du cône (fraction de A → B)
  uFadeK: { value: 0 },         // force (0 : coupé)
  uFadeFloor: { value: 0.04 },  // le sol et les marquages ne sont jamais percés
};
const FADE_VS = `
#include <common>
varying vec3 vFadeW;`;
const FADE_VS_POS = `
#include <project_vertex>
vec4 fadeP = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
fadeP = instanceMatrix * fadeP;
#endif
vFadeW = (modelMatrix * fadeP).xyz;`;
const FADE_FS = `
#include <common>
uniform vec3 uFadeA; uniform vec3 uFadeB; uniform float uFadeR; uniform float uFadeEnd; uniform float uFadeK; uniform float uFadeFloor;
varying vec3 vFadeW;
float fadeB2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float fadeB4(vec2 a) { return fadeB2(0.5 * a) * 0.25 + fadeB2(a); }`;
const FADE_FS_MAIN = `
if (uFadeK > 0.001 && vFadeW.y > uFadeFloor) {
  vec3 fab = uFadeB - uFadeA;
  float ft = dot(vFadeW - uFadeA, fab) / max(dot(fab, fab), 1e-4);
  if (ft > 0.0 && ft < uFadeEnd) {
    float fr = uFadeR * clamp(ft / uFadeEnd, 0.22, 1.0);
    float fd = length(vFadeW - (uFadeA + fab * ft));
    float ff = (1.0 - smoothstep(fr * 0.55, fr, fd)) * (1.0 - smoothstep(uFadeEnd - 0.1, uFadeEnd, ft));
    if (ff * uFadeK * 0.68 > fadeB4(gl_FragCoord.xy)) discard;
  }
}
#include <clipping_planes_fragment>`;
function patchFade(m) {
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(m, sh, r);
    Object.assign(sh.uniforms, FADE);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', FADE_VS).replace('#include <project_vertex>', FADE_VS_POS);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', FADE_FS).replace('#include <clipping_planes_fragment>', FADE_FS_MAIN);
  };
  const key = m.customProgramCacheKey;
  m.customProgramCacheKey = () => key.call(m) + '|fade';
  m.needsUpdate = true;
}

export class CamDirector {
  constructor(app) {
    this.app = app;
    this.s = {};
    this.user = { yaw: 0, pitch: 0, idle: 99 };
    this.zoom = 1;
    this.shot = null;
    this.scratch = new THREE.PerspectiveCamera();
    this.v = new THREE.Vector3();
    this.tags = null;
  }

  reset() { this.s = {}; this.user = { yaw: 0, pitch: 0, idle: 99 }; this.shot = null; }

  // ------------------------------------------------------------- Gestes
  drag(dx, dy) {
    const u = this.user;
    u.yaw = wrap(u.yaw - dx * 0.006);
    u.pitch = clamp(u.pitch + dy * 0.004, -0.55, 1.1);
    u.idle = 0;
    if (this.shot && this.shot.kind !== 'tour') this.endShot();
  }

  // zoom : la valeur voulue change d'un coup, la valeur utilisée la suit avec inertie (voir smoothZoom)
  zoomBy(f) { this.zoomT = clamp((this.zoomT ?? this.zoom) * f, 0.5, 2.3); this.s.occT = 0; }
  smoothZoom(dt) { return damp(this, 'zoom', this.zoomT ?? this.zoom, 0.35, dt); }

  // ------------------------------------------------------------- Cible
  // Cible de l'étape : palette à prendre (flèche la plus proche), sinon destination de l'étape en cours
  target() {
    const app = this.app, fl = app.fl;
    if (app.mode !== 'play') return null;
    const dest = app.nextDest ? app.nextDest() : null;
    const arr = app.targetArrows ? app.targetArrows() : [];
    const d = dest;   // destination de l'étape, ou de la suivante (« ensuite »)
    if (arr.length) {
      const a = arr.reduce((p, q) => (Math.hypot(p.x - fl.x, p.z - fl.z) <= Math.hypot(q.x - fl.x, q.z - fl.z) ? p : q));
      const near = d && Math.hypot(d.x - a.x, d.z - a.z) < 1.6;
      return { x: a.x, z: a.z, y: d && near && d.y != null ? d.y : Math.max(0, a.y - 1.6), top: a.y, label: near ? d.label : 'Palette', face: 0.6 };
    }
    if (!d) return null;
    return { x: d.x, z: d.z, y: d.y ?? 0, top: (d.y ?? 0) + 1.2, label: d.label || 'Destination' };
  }

  // Travail de précision : palette devant les fourches, lieu de dépôt proche avec une charge, fourches levées
  work() {
    const app = this.app, fl = app.fl;
    const tip = localToWorld(fl.x, fl.z, fl.h, 0, FORK_TIP);
    let w = 0, focus = null, topY = fl.forkY;
    const T = app.approachTarget ? app.approachTarget() : null;
    if (T) {
      const p = T.p;
      w = 1 - clamp((T.gap - 1.2) / 2.3, 0, 1);
      focus = { x: (tip.x + p.x) / 2, z: (tip.z + p.z) / 2, y: p.baseY + 0.2 };
      topY = Math.max(topY, p.baseY);
    }
    const tg = this.target();
    if (!focus && tg && fl.carried) {
      const d = Math.hypot(tg.x - tip.x, tg.z - tip.z);
      if (d < 5.5) {
        w = 1 - clamp((d - 2) / 3.5, 0, 1);
        focus = { x: (tip.x + tg.x) / 2, z: (tip.z + tg.z) / 2, y: Math.max(fl.forkY, tg.y) + 0.2 };
        topY = Math.max(topY, tg.y);
      }
    }
    if (fl.forkY > 0.8) {
      w = Math.max(w, clamp((fl.forkY - 0.8) / 0.6, 0, 1));
      if (!focus) focus = { x: tip.x, z: tip.z, y: fl.forkY + 0.2 };
    }
    // en roulant vite : vue de route
    w *= 1 - clamp((Math.abs(fl.v) - 1.2) / 1.0, 0, 1);
    return { w, focus, topY };
  }

  // ------------------------------------------------------------- Obstacles entre la caméra et le chariot
  bounds() { return this.app.camBounds(); }

  occluders() {
    const app = this.app, world = app.world;
    if (this.occ && this.occN === world.root.children.length) return this.occ;
    // décor qui peut cacher le chariot : objets de plus de 1 m de haut (palettiers, murs, colonnes,
    // palettes empilées, camion) ; le sol, les marquages et les petits objets sont ignorés
    this.occN = world.root.children.length;
    const occ = this.occ = [];
    const box = new THREE.Box3(), size = new THREE.Vector3();
    world.root.updateMatrixWorld(true);
    const consider = (o) => {
      if (!o.isMesh || !o.visible || o.userData.merged || (o.material && o.material.transparent && o.material.opacity < 0.5)) return;
      box.setFromObject(o); box.getSize(size);
      if (size.y > 1.0 && Math.min(size.x, size.z) < 30) occ.push(o);
    };
    world.root.traverse(consider);
    // décor fusionné (une seule grande pièce) : on teste les pièces d'origine, gardées hors scène
    for (const o of world.occluderProxies || []) consider(o);
    this.ray = new THREE.Raycaster();
    // rangées de palettier : volumes pleins (structure ouverte, mais lisses et montants hachurent la vue)
    this.racks = Object.values(RACK.rows).map((r) => ({ x0: RACK.x0 - 0.3, x1: RACK.x0 + RACK.bays * RACK.bayW + 0.3, z0: Math.min(r.zFront, r.zBack) - 0.3, z1: Math.max(r.zFront, r.zBack) + 0.3 }));
    return occ;
  }

  at(fl, yaw, d, h) {
    const B = this.bounds();
    return new THREE.Vector3(clamp(fl.x + Math.sin(yaw) * d, B[0], B[1]), h, clamp(fl.z + Math.cos(yaw) * d, B[2], B[3]));
  }

  // Caméra collée à une colonne, un mur, le camion… : elle ne verrait que cet objet
  tooClose(p) {
    for (const o of this.app.world.staticObstacles || []) {
      if (o.kind === 'rack' || p.y < o.y0 - 0.5 || p.y > o.y1 + 0.5) continue;
      const b = o.obb, r = Math.max(b.hx, b.hz) > 0 && b.h ? Math.max(b.hx, b.hz) : 0;
      const hx = (r || b.hx) + 1.2, hz = (r || b.hz) + 1.2;
      if (Math.abs(p.x - b.cx) < hx && Math.abs(p.z - b.cz) < hz) return true;
    }
    return false;
  }

  // Points du chariot qui doivent rester visibles : centre, contrepoids, mât (à la hauteur des fourches)
  keyPoints(fl) {
    const r = localToWorld(fl.x, fl.z, fl.h, 0, -1.5), f = localToWorld(fl.x, fl.z, fl.h, 0, 0.9);
    return [new THREE.Vector3(fl.x, Math.max(1.3, fl.forkY * 0.8 + 0.6), fl.z), new THREE.Vector3(r.x, 1.0, r.z), new THREE.Vector3(f.x, Math.max(1.0, fl.forkY + 0.2), f.z)];
  }

  blocked(from, p) {
    if (Array.isArray(from)) return from.some((f) => this.blocked(f, p));
    const occ = this.occluders();
    if (this.tooClose(p)) return true;
    const inRack = (x, z, y) => y < RACK.height + 0.3 && this.racks.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
    for (let k = 2; k <= 12; k++) {
      const t = k / 12;
      if (inRack(from.x + (p.x - from.x) * t, from.z + (p.z - from.z) * t, from.y + (p.y - from.y) * t)) return true;
    }
    const dir = p.clone().sub(from), len = dir.length();
    this.ray.set(from, dir.normalize()); this.ray.far = len + 0.3;
    return this.ray.intersectObjects(occ, false).length > 0;
  }

  // Place dégagée la plus proche de la place voulue : un peu tournée (si turn), sinon plus près et plus haut
  clear(fl, from, yaw, dist, hgt, turn, keep = 0) {
    if (this.app.world.open) return { dy: 0, d: dist, h: 0 };
    const offs = turn ? [keep, 0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05].filter((v, i, a) => a.indexOf(v) === i) : [0];
    for (const o of offs) if (!this.blocked(from, this.at(fl, yaw + o, dist, hgt))) return { dy: o, d: dist, h: 0 };
    for (const d of [dist * 0.72, 3.4, 2.6, 2.0]) {
      if (d >= dist) continue;
      const h = (dist - d) * 0.45;
      if (!this.blocked(from, this.at(fl, yaw, d, hgt + h))) return { dy: 0, d, h };
    }
    return { dy: 0, d: 2.0, h: 2.2 };
  }

  // ------------------------------------------------------------- Transparence d'occlusion (voir FADE)
  // Matériaux du décor : tout ce qui est dans world.root et world.exGroup, sauf le sol et les marquages
  // (objets plats) et les matériaux déjà transparents. Un matériau partagé avec le chariot ou les piétons
  // n'est pas touché. Refait seulement quand le décor change (nouvel exercice, terrain extérieur).
  installFade() {
    const w = this.app.world, n = w.root.children.length + w.exGroup.children.length * 1000;
    if (this.fadeN === n) return;
    this.fadeN = n;
    const done = this.fadeDone || (this.fadeDone = new WeakSet());
    const outside = new Set(), flat = new Map();
    const box = new THREE.Box3(), size = new THREE.Vector3();
    const each = (o, f) => { for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m) f(m); };
    this.app.scene.traverse((o) => {
      if (!o.isMesh) return;
      let inDecor = false;
      for (let q = o.parent; q; q = q.parent) if (q === w.root || q === w.exGroup) { inDecor = true; break; }
      if (!inDecor) { each(o, (m) => outside.add(m)); return; }
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); box.getSize(size);
      const isFlat = size.y < 0.12 && box.max.y < 0.3;
      each(o, (m) => flat.set(m, (flat.get(m) ?? true) && isFlat));
    });
    for (const [m, isFlat] of flat) {
      if (isFlat || outside.has(m) || done.has(m) || m.transparent || !m.isMaterial || m.isShaderMaterial) continue;
      done.add(m);
      patchFade(m);
    }
  }

  // Cône de transparence de cette image : de la caméra vers B (rayon r au bout) ; on : vues poursuite, fourches, cinéma
  fadeTo(B, r, gap = 1.4) { this.fadeB = B; this.fadeR = r; this.fadeGap = gap; }

  fadeFrame(dt, on) {
    const app = this.app, fl = app.fl;
    if (on) this.installFade();
    const k = damp(this, 'fadeK', on && this.fadeB ? 1 : 0, 0.3, dt);
    FADE.uFadeK.value = k < 0.01 ? 0 : k;
    if (!this.fadeB) return;
    const A = app.camera.position, B = this.fadeB;
    FADE.uFadeA.value.copy(A);
    FADE.uFadeB.value.copy(B);
    const L = Math.max(0.5, A.distanceTo(B));
    // le cône s'arrête avant B (1,4 m ou plus) : le chariot, la palette visée et la lisse restent opaques
    FADE.uFadeEnd.value = clamp((L - (this.fadeGap || 1.4)) / L, 0, 0.95);
    FADE.uFadeR.value = this.fadeR || 1.4;
    FADE.uFadeFloor.value = (fl.y || 0) + 0.04;
    this.fadeB = null;
  }

  // ------------------------------------------------------------- Bras à ressort (collision de la caméra)
  // Volumes pleins que la caméra ne traverse pas : murs, colonnes, camion, remorque, et chaque rangée de
  // palettier en entier (pas seulement ses montants). Les objets fins (poteaux de signalisation, pancartes,
  // tiges) et bas (bordures) sont exclus : ils deviennent transparents s'ils cachent le chariot.
  solids() {
    const w = this.app.world;
    if (this.solidSrc !== w.staticObstacles) {
      this.solidSrc = w.staticObstacles;
      this.solidList = w.staticObstacles.filter((o) => o.kind !== 'rack' && o.y1 > 0.9 && !(Math.max(o.obb.hx, o.obb.hz) < 0.2))
        // clôture du terrain : un mur sans hauteur pour la caméra (elle ne passe ni au-dessus ni derrière ;
        // vue de l'extérieur, poteaux et lisses traversaient l'image)
        .map((o) => (o.label === 'clôture' ? { ...o, y1: 30 } : o));
      if (!w.open) for (const r of Object.values(RACK.rows)) {
        const x0 = RACK.x0 - 0.15, x1 = RACK.x0 + RACK.bays * RACK.bayW + 0.15, z0 = Math.min(r.zFront, r.zBack), z1 = Math.max(r.zFront, r.zBack);
        this.solidList.push({ obb: { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2, h: 0 }, y0: 0, y1: RACK.height + 0.15, kind: 'rack' });
      }
    }
    const tr = w.trailerObstacles ? w.trailerObstacles() : [];
    return tr.length ? this.solidList.concat(tr) : this.solidList;
  }

  // Fraction du segment a → b avant d'entrer dans un volume plein grossi de r (1 : rien). Volume qui contient
  // déjà a (pivot collé au volume) : ignoré.
  armHit(a, b, r) {
    let tMin = 1;
    const lo = [0, 0, 0], hi = [0, 0, 0], p0 = [0, 0, 0], p1 = [0, 0, 0];
    for (const o of this.solids()) {
      const B = o.obb, c = Math.cos(B.h || 0), s = Math.sin(B.h || 0);
      const ax = a.x - B.cx, az = a.z - B.cz, bx = b.x - B.cx, bz = b.z - B.cz;
      p0[0] = ax * c - az * s; p0[1] = a.y; p0[2] = ax * s + az * c;
      p1[0] = bx * c - bz * s; p1[1] = b.y; p1[2] = bx * s + bz * c;
      lo[0] = -B.hx - r; hi[0] = B.hx + r; lo[1] = o.y0 - r; hi[1] = o.y1 + r; lo[2] = -B.hz - r; hi[2] = B.hz + r;
      let t0 = 0, t1 = 1, hit = true;
      for (let k = 0; k < 3 && hit; k++) {
        const d = p1[k] - p0[k];
        if (Math.abs(d) < 1e-9) { if (p0[k] < lo[k] || p0[k] > hi[k]) hit = false; continue; }
        let ta = (lo[k] - p0[k]) / d, tb = (hi[k] - p0[k]) / d;
        if (ta > tb) { const q = ta; ta = tb; tb = q; }
        if (ta > t0) t0 = ta;
        if (tb < t1) t1 = tb;
        if (t0 > t1) hit = false;
      }
      if (hit && t0 > 1e-4 && t0 < tMin) tMin = t0;
    }
    return tMin;
  }

  // Bras à ressort : la caméra voulue en P, tenue par un bras depuis le pivot. Un volume plein sur le bras :
  // la caméra se rapproche doucement du pivot (anticipé de 35 cm), puis revient doucement quand la voie est
  // libre. Butée ferme 15 cm avant le volume : elle ne le traverse jamais.
  springArm(s, pivot, P, dt) {
    if (this.app.world.open && !this.app.world.staticObstacles.length) return P;
    const L = pivot.distanceTo(P);
    if (L < 0.05) return P;
    const soft = this.armHit(pivot, P, 0.5), hard = this.armHit(pivot, P, 0.15);
    const want = L * soft, cur = s.arm ?? want;
    let d = damp(s, 'arm', want, want < cur ? 0.25 : 0.9, dt);
    d = Math.min(d, L, Math.max(0.3, L * hard - 0.05));
    s.armK = d / L;
    return pivot.clone().lerp(P, d / L);
  }

  // ------------------------------------------------------------- Vue cabine : posture du cariste
  // La tête bouge comme celle d'un cariste attaché, toujours dans le poste de conduite :
  // - approche lente d'une palette au sol : il s'avance et se décale sur le côté du mât pour voir la pointe
  //   des fourches et l'ouverture de la palette (alignement) ;
  // - fourches ou charge au-dessus des yeux : il se penche vers l'avant et sur le côté du mât, et lève la tête,
  //   pour voir la palette et la lisse sous la traverse avant du protège-conducteur (pas à travers les lattes) ;
  // - le chariot reprend de la vitesse : retour doux à la position normale.
  // - au neutre, à l'arrêt (rien ne bouge depuis ≈ 1 s) : retour à la position normale, regard devant.
  // Renvoie un décalage local (x : gauche, y : haut, z : avant, en m) et des angles de regard (rad).
  cabPosture(dt) {
    const app = this.app, fl = app.fl, s = this.cab || (this.cab = {});
    const on = app.mode === 'play' && !fl.tipping && !app.intro && !(app.vr && app.vr.active);
    const spd = Math.abs(fl.v), slow = 1 - clamp((spd - 0.35) / 0.8, 0, 1);
    const gy = fl.y || 0;
    let ground = 0, side = s.side || 1;
    const T = app.approachTarget ? app.approachTarget() : null;
    if (T && T.p.baseY - gy < 0.4 && fl.forkY < 0.5) {
      ground = 1 - clamp((T.gap - 0.4) / 2.6, 0, 1);
      if (Math.abs(T.l.x) > 0.05) side = T.l.x > 0 ? 1 : -1;
    }
    if (!fl.carried && fl.engaged && fl.engaged.size && fl.forkY < 0.5) ground = Math.max(ground, 0.8);
    const ld = fl.carried, top = gy + fl.forkY + (ld ? Math.min(1.2, ld.height || 0.15) : 0.1);
    const high = clamp((top - (gy + 2.07 - 0.2)) / 0.6, 0, 1);
    if (ground > 0.05 || high > 0.05) s.side = side;
    // en manœuvre seulement (headAct) : au neutre, à l'arrêt, la tête revient à sa place et y reste
    const wG = damp(s, 'g', on ? ground * slow * (1 - high) * (app.headAct || 0) : 0, 0.9, dt);
    const wH = damp(s, 'hi', on ? high * slow : 0, 0.9, dt);
    const sd = damp(s, 'sd', s.side || 1, 0.8, dt);
    // regard vers le haut : le milieu de la charge (ou le dessus des fourches et la lisse au-dessus)
    const eye = new THREE.Vector3();
    fl.cabAnchor.getWorldPosition(eye);
    const tipW = localToWorld(fl.x, fl.z, fl.h, 0, FORK_TIP - 0.3);
    const ty = ld ? ld.baseY + Math.min(1.2, ld.height || 0.15) * 0.5 : gy + fl.forkY + 0.35;
    // pas plus haut que l'ouverture sous la traverse avant (au-delà, les lattes du toit cachent tout)
    const pT = clamp(Math.atan2(ty - eye.y, Math.max(0.5, Math.hypot(tipW.x - eye.x, tipW.z - eye.z))), 0, 0.3);
    const pitchTo = damp(s, 'pt', pT, 0.5, dt);
    return {
      x: sd * (0.15 * wG + 0.18 * wH),
      y: -0.05 * wG - 0.12 * wH,
      z: 0.12 * wG + 0.22 * wH,     // en hauteur : penché vers l'avant, la traverse avant du toit passe au-dessus du regard
      yaw: -sd * 0.1 * wG,          // regard vers la pointe des fourches, du côté du mât
      pitch: -0.06 * wG,
      pitchTo, wH,                  // fourches en hauteur : regard levé vers la charge (poids wH)
    };
  }

  // Yeux du cariste gardés dans le poste de conduite (repère du chariot, même penché) : entre les montants du
  // protège-conducteur, sous le toit, entre le dossier et le tableau de bord.
  cabClamp(p) {
    const body = this.app.fl.cabAnchor.parent;
    body.updateMatrixWorld();
    const l = body.worldToLocal(p);
    l.x = clamp(l.x, -0.3, 0.3); l.y = clamp(l.y, 1.85, 2.09); l.z = clamp(l.z, -1.15, -0.55);
    p.copy(body.localToWorld(l));
    return p;
  }

  // ------------------------------------------------------------- Vue Accompagnée
  chase(dt, back) {
    this.smoothZoom(dt);
    const app = this.app, fl = app.fl, cam = app.camera, u = this.user;
    if (app.camSnap) this.s = {};
    const s = this.s, open = app.world.open;
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      // retour derrière le chariot, sans geste de l'apprenant
      u.yaw = damp(u, 'yawR', 0, 1.0, dt); u.pitch = damp(u, 'pitchR', 0, 1.0, dt);
      if (Math.abs(u.yaw) < 0.003) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = 0; u.pitchRV = 0; }
    const spd = damp(s, 'spd', Math.abs(fl.v), 0.8, dt);
    s.revT = back || fl.v < -0.15 ? 1 : fl.v > 0.15 ? 0 : (s.revT ?? 0);
    const rev = damp(s, 'rev', s.revT, 0.6, dt);
    const W = this.work();
    const wk = damp(s, 'wk', W.w, 0.7, dt);
    if (W.focus) s.focus = W.focus;
    const z = this.zoom;
    // vue de route
    let dist = (6.0 + spd * 0.9) * z;
    let hgt = 2.2 + dist * 0.42 + fl.forkY * 0.3;
    let lookZ = lerp(1.8 + spd * 0.9, -1.4 - spd * 0.6, rev), lookY = 0.6 + fl.forkY * 0.45;
    hgt += rev * 1.6; dist += rev * 0.5;
    // cible devant : un peu plus haut et plus loin pour montrer le chariot et la cible
    const tg = this.target();
    let lookTg = 0;
    if (tg) {
      const l = worldToLocal(fl.x, fl.z, fl.h, tg.x, tg.z), d = Math.hypot(l.x, l.z);
      const ahead = l.z > 0 && Math.abs(Math.atan2(l.x, l.z)) < 1.1 ? 1 : 0;
      const f = ahead * clamp((d - 4) / 16, 0, 1) * (1 - rev);
      hgt += f * 3.5; dist += f * 2.2; lookTg = f * Math.min(d * 0.3, 5);
    }
    lookZ += lookTg;
    let look = localToWorld(fl.x, fl.z, fl.h, 0, lookZ);
    let lx = look.x - fl.x, lz = look.z - fl.z, ly = lookY;
    // vue de travail : trois quarts arrière, à hauteur des fourches
    if (wk < 0.02 && W.w < 0.02) s.side = null;
    if (W.w > 0.05 && s.side == null) {
      // côté sans obstacle (de préférence celui où se trouve déjà la caméra)
      const from = this.keyPoints(fl);
      const pref = wrap(u.yaw) < 0 ? -1 : 1;
      const d0 = 5.6, h0 = clamp(W.topY + 0.7, 1.5, CEIL);
      s.side = open || !this.blocked(from, this.at(fl, fl.h + Math.PI + pref * SIDE, d0, h0)) ? pref
        : !this.blocked(from, this.at(fl, fl.h + Math.PI - pref * SIDE, d0, h0)) ? -pref : pref;
      s.occT = 0;
    }
    if (s.focus && wk > 0.001) {
      const F = s.focus;
      dist = lerp(dist, 5.6 * clamp(z, 0.75, 1.4), wk);
      hgt = lerp(hgt, clamp(W.topY + 0.7, 1.5, CEIL), wk);
      lx = lerp(lx, F.x - fl.x, wk); lz = lerp(lz, F.z - fl.z, wk); ly = lerp(ly, F.y, wk);
    }
    let yaw = fl.h + Math.PI + u.yaw + (s.side || 0) * SIDE * wk;
    hgt = Math.max(0.8, hgt + u.pitch * dist * 0.7);
    // obstacles : contrôle 6 fois par seconde (la réponse est amortie)
    s.occT = (s.occT ?? 0) - dt;
    if (s.occT <= 0 || !s.occ) {
      s.occT = 0.16;
      const from = this.keyPoints(fl);
      const manual = u.idle < IDLE_RETURN;
      s.occ = this.clear(fl, from, yaw, dist, hgt, !manual, s.occ ? s.occ.dy : 0);
    }
    yaw += s.occ.dy;
    const dT = Math.min(dist, s.occ.d), hT = hgt + s.occ.h;
    const yS = dampAngle(s, 'yaw', yaw, 0.45, dt);
    const dS = damp(s, 'd', dT, dT < (s.d ?? dT) ? 0.3 : 0.6, dt);
    let hS = damp(s, 'h', hT, 0.5, dt);
    if (!open) hS = Math.min(hS, CEIL);
    const B = this.bounds();
    cam.position.set(clamp(fl.x + Math.sin(yS) * dS, B[0], B[1]), Math.max(0.6, hS), clamp(fl.z + Math.cos(yS) * dS, B[2], B[3]));
    // point visé : décalage par rapport au chariot, amorti (pas de retard dû au déplacement)
    const ox = damp(s, 'lx', lx, 0.3, dt), oy = damp(s, 'ly', ly, 0.3, dt), oz = damp(s, 'lz', lz, 0.3, dt);
    cam.lookAt(fl.x + ox, oy, fl.z + oz);
    cam.fov = 60;
    app.camSnap = false;
  }

  // ------------------------------------------------------------- Vue cinéma (l'ancienne vue extérieure, « Caméraman »)
  // Caméra automatique (comme un caméraman, ou la « caméra intelligente » des jeux vidéo) : il se déplace
  // AUTOUR du chariot pour filmer le centre d'intérêt, sans coupe :
  // - en roulant : il suit derrière, de trois quarts ; plus le chariot va vite, plus il est loin et
  //   directement derrière ; dans un virage, il se décale vers l'extérieur pour montrer où va le chariot ;
  // - au freinage, il reste en suivi ;
  // - en marche arrière : il passe devant le chariot, de trois quarts, et regarde la zone où il recule ;
  // - quand les fourches travaillent (commandes de levée, d'inclinaison, d'écartement) ou près d'une palette
  //   ou du lieu de dépôt : il marche jusqu'au côté avant du chariot et cadre les fourches et la palette,
  //   à leur hauteur ; il reste là 2,5 s après la dernière commande des fourches ;
  // - il marche à la vitesse d'une personne (pas de saut) ; un palettier ou un mur le cache : il choisit
  //   l'autre côté ou monte un peu ;
  // - règles de réalisation (voir docs/camera-direction.md du chargeur sur roues) : espace devant le chariot dans
  //   le virage (il regarde où va le chariot), un plan dure au moins 2 s (travail) ou 0,3 s de marche dans
  //   l'autre sens avant de changer ; au dernier mètre avant la palette ou la lisse, il passe plus de côté ;
  //   un piéton à moins de 9 m entre dans l'image.
  operator(dt) {
    this.smoothZoom(dt);
    const app = this.app, fl = app.fl, cam = app.camera, u = this.user;
    if (app.camSnap || !this.op) this.op = {};
    const s = this.op, open = app.world.open;
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      u.yaw = damp(u, 'yawR', 0, 1.0, dt); u.pitch = damp(u, 'pitchR', 0, 1.0, dt);
      if (Math.abs(u.yaw) < 0.003) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = 0; u.pitchRV = 0; }
    const spd = damp(s, 'spd', Math.abs(fl.v), 0.8, dt);
    const sp = clamp(spd / 2.5, 0, 1);
    // ce qui se passe : marche arrière, travail des fourches. Le sens de marche doit durer 0,3 s avant de changer
    // le plan (pas de va-et-vient quand le cariste avance et recule de quelques centimètres)
    const dirNow = fl.v < -OPER.revV ? 1 : fl.v > OPER.revV ? 0 : (s.revT ?? 0);
    s.dirT = dirNow !== (s.revT ?? dirNow) ? (s.dirT || 0) + dt : 0;
    if (s.revT == null || s.dirT >= OPER.dirHold) { s.revT = dirNow; s.dirT = 0; }
    const I = app.lastInp;
    const forkNow = !!(I && (Math.abs(I.lift || 0) > 0.05 || Math.abs(I.tilt || 0) > 0.05 || Math.abs(I.spread || 0) > 0.05));
    if (forkNow) s.forkT = OPER.forkHold;
    else s.forkT = Math.abs(fl.v) > 0.3 ? 0 : Math.max(0, (s.forkT || 0) - dt);   // le chariot repart : fin du plan des fourches
    const W = this.work();
    // côté où le cariste se penche : celui de la caméra (on le voit sortir la tête du poste)
    { const cl = worldToLocal(fl.x, fl.z, fl.h, cam.position.x, cam.position.z); if (Math.abs(cl.x) > 0.5) fl.peekSide = cl.x > 0 ? 1 : -1; }
    // levée d'une charge au-dessus des yeux : plan du cariste penché qui regarde monter la palette
    const tg = fl.carried ? this.target() : null;
    const gy = fl.y || 0, under = !tg || gy + fl.forkY < (tg.y ?? 0) + 0.06;
    const lkT = fl.posture && fl.posture.mode === 'lift' && I && (I.lift || 0) > 0.05 && under ? 1 : 0;
    const lk = damp(s, 'lk', lkT, 0.7, dt);
    let wkT = Math.max(W.w, s.forkT > 0 ? 1 : 0) * (1 - clamp((Math.abs(fl.v) - 1.5) / 1.0, 0, 1));
    // durée minimale du plan de travail : 2 s (sauf si le chariot repart vite)
    if (wkT > 0.5) s.wkHold = OPER.workHold; else s.wkHold = Math.max(0, (s.wkHold || 0) - dt);
    if (s.wkHold > 0 && Math.abs(fl.v) < 1.2) wkT = Math.max(wkT, Math.min(1, s.wkHold));
    if (!forkNow) wkT *= 1 - s.revT;      // en marche arrière, on regarde où recule le chariot
    const wk = damp(s, 'wk', wkT, 0.9, dt);
    const rev = damp(s, 'rev', s.revT * (1 - wkT), 0.9, dt);
    const tip = localToWorld(fl.x, fl.z, fl.h, 0, FORK_TIP);
    const focus = W.focus || { x: tip.x, z: tip.z, y: (fl.y || 0) + fl.forkY + 0.2 };
    // côté de travail ou de marche arrière : celui où se trouve déjà la caméra, s'il est dégagé
    const curA = s.a ?? 0.5;
    if ((wkT > 0.05 || s.revT > 0.5) && s.side == null) {
      const from = this.keyPoints(fl);
      const pref = wrap(curA) < 0 ? -1 : 1;
      const test = (sd) => open || !this.blocked(from, this.at(fl, fl.h + Math.PI + sd * 2.0, 4.5, Math.max(1.8, fl.forkY + 1)));
      s.side = test(pref) ? pref : test(-pref) ? -pref : pref;
    }
    if (wkT < 0.02 && s.revT < 0.5 && wk < 0.05 && rev < 0.05) s.side = null;
    const side = s.side ?? (wrap(curA) < 0 ? -1 : 1);
    // angle autour du chariot (0 = derrière, π = devant), selon la situation
    const turn = clamp(-(fl.yawRate || 0) * 0.5, -0.45, 0.45);
    const aDrive = side * lerp(0.6, 0.12, sp) + turn;
    const aRev = side * (Math.PI - 0.75);
    // côté avant : fourches, palette et mât de profil, un peu de face ; au dernier mètre avant la palette ou
    // la lisse, plus de côté (≈ 95°) : l'écart entre les pointes et la cible se lit comme sur un plan
    const AT = app.approachTarget ? app.approachTarget() : null;
    const close = damp(s, 'close', W.w > 0.5 && ((AT && AT.gap < 1.2) || (fl.carried && W.focus && W.w > 0.9)) ? 1 : 0, 0.8, dt);
    // cible dans un palettier (palette sur les lisses, lisse où déposer) : le caméraman reste dans l'allée, en deçà
    // de la face du palettier (sinon il passe entre les montants et le bras se raccourcit) ; l'angle recule vers le
    // côté, ou un peu en arrière du côté, juste assez (calculé sur le cadrage de l'image précédente)
    let aW = lerp(1.95, 1.65, close);
    if (s.wFace != null && s.wD && s.wTl != null) {
      const c = (s.wTl - (s.wFace - 1.2)) / (s.wD * Math.cos(0.28));
      aW = clamp(Math.acos(clamp(c, -1, 1)), 1.0, aW);
    }
    const aWork = side * damp(s, 'aW', aW, 0.8, dt);
    let a = lerp(lerp(lerp(aDrive, aRev, rev), aWork, wk), (fl.peekSide || 1) * 1.15, lk);
    // le caméraman marche autour du chariot : amorti, et vitesse limitée (≈ 1 rad/s)
    const aS = s.a ?? a, aD = damp(s, 'aD', a, OPER.turnT, dt);
    s.a = aS + clamp(aD - aS, -OPER.walk * dt, OPER.walk * dt);
    // près d'un palettier, au pas : la caméra se rapproche doucement de la zone de travail (plan plus serré)
    const nrT = W.w < 0.5 ? this.rackNear(fl) * (1 - clamp((spd - 0.4) / 0.8, 0, 1)) : 0;
    const nr = damp(s, 'nr', nrT, 1.0, dt);
    // plan des fourches (demande du propriétaire : le plan coupait l'avant du chariot) : la distance n'est plus fixe.
    // Elle se calcule (fit) sur les points qui doivent rester visibles dans la zone libre, entre les panneaux : tout
    // l'avant du chariot (roues avant, mât jusqu'en haut, tablier), les pointes des fourches, la charge portée et la
    // cible (coins de la palette, lisse ou lieu de dépôt), donc l'écart entre les pointes et la cible. Jamais plus près.
    // Plongée fixe (≈ 16°) : l'écart se lit de trois quarts avant, puis de côté au dernier mètre (angle aWork).
    // Pas de pompage : la distance voulue s'allonge tout de suite, mais se raccourcit lentement (2,5 s).
    let wT = { x: focus.x, y: focus.y, z: focus.z }, wDist = 4.3, wH = clamp(focus.y + 1.1, 1.7, CEIL);
    let wC = { x: (fl.x + focus.x) / 2, z: (fl.z + focus.z) / 2 };
    if (wk > 0.005) {
      const pitch = -0.28, yawF = fl.h + s.a + u.yaw + (s.dgS || 0);   // sens du regard : de la caméra vers le chariot
      const A = app.freeArea ? app.freeArea(0) : { fw: 1, fh: 1 };
      const F = this.fit(this.workPoints(fl, W), yawF, pitch, 55, cam.aspect, A, { fill: 0.86, d0: s.wD || 6, dMin: 3.6, dMax: 14 });
      const wD = Math.max(F.D, damp(s, 'wD', F.D, 2.5, dt));
      if (wD > s.wD) { s.wD = wD; s.wDV = 0; }
      wT = F.T; wC = F.T; wDist = wD * Math.cos(pitch); wH = F.T.y + wD * Math.sin(-pitch);
      s.wTl = worldToLocal(fl.x, fl.z, fl.h, F.T.x, F.T.z).z; s.wFace = this.wFace;
    } else { s.wD = null; s.wDV = 0; s.wFace = null; }
    // distance, hauteur et point regardé
    let dist = lerp(lerp(5.6 + spd * 1.4, 6.2, rev) * (1 - 0.18 * nr), wDist, wk) * this.zoom;
    let hgt = lerp(lerp(2.5 + spd * 0.5 + fl.forkY * 0.3, 3.8 + fl.forkY * 0.3, rev), wH, wk);
    // espace devant (« lead room ») : point visé sur le cap prévu dans 0,7 s, donc vers l'intérieur du virage
    // anticipation : le cap prévu tient compte du volant (il tourne avant le chariot) ; amorti, sans à-coup
    const lead = damp(s, 'lead', clamp((fl.yawRate || 0) * 0.8 + (fl.steer || 0) * clamp(fl.v, -1, 1) * 0.25, -0.6, 0.6), OPER.leadT, dt);
    const hAhead = fl.h + lead;
    const ahead = localToWorld(fl.x, fl.z, hAhead, 0, 1.8 + spd * 1.3), behind = localToWorld(fl.x, fl.z, fl.h, 0, -2.4 - spd * 1.2);
    let lx = lerp(lerp(ahead.x, behind.x, rev), wT.x, wk) - fl.x;
    let lz = lerp(lerp(ahead.z, behind.z, rev), wT.z, wk) - fl.z;
    let ly = lerp(lerp(0.8 + fl.forkY * 0.4, 0.6, rev), wT.y, wk);
    // centre de la ronde : le chariot, ou les fourches quand elles travaillent
    let cx = lerp(fl.x, wC.x, wk), cz = lerp(fl.z, wC.z, wk);
    if (lk > 0.01) {
      // entre la tête du cariste et la charge
      const mid = localToWorld(fl.x, fl.z, fl.h, 0, 0.6), ld = fl.carried;
      const topL = ld ? ld.baseY + Math.min(1, (ld.height || 0.15) / 2) : gy + fl.forkY;
      lx = lerp(lx, mid.x - fl.x, lk); lz = lerp(lz, mid.z - fl.z, lk); ly = lerp(ly, (gy + 1.9 + topL) / 2, lk);
      cx = lerp(cx, fl.x, lk); cz = lerp(cz, fl.z, lk);
      dist = lerp(dist, Math.max(4.6, (topL - gy) * 1.1) * this.zoom, lk); hgt = lerp(hgt, gy + 2.2, lk);
    }
    // piéton à moins de 9 m (hors travail des fourches) : il entre dans l'image ; la caméra recule et monte un peu
    // et vise entre le chariot et lui (on voit la distance qui les sépare)
    let pn = null, pdn = 9;
    for (const P of app.world.pedestrians || []) { const d = Math.hypot(P.x - fl.x, P.z - fl.z); if (d < pdn) { pdn = d; pn = P; } }
    if (pn) s.pedP = { x: pn.x, z: pn.z, d: pdn };
    const ped = damp(s, 'ped', pn && wkT < 0.5 ? 1 : 0, 1.0, dt);
    if (ped > 0.01 && s.pedP) {
      const P = s.pedP;
      dist = lerp(dist, Math.max(dist, P.d * 0.8 + 3.5), ped); hgt += ped * 1.0;
      lx = lerp(lx, (P.x - fl.x) * 0.45 + lx * 0.55, ped * 0.6); lz = lerp(lz, (P.z - fl.z) * 0.45 + lz * 0.55, ped * 0.6);
    }
    let yaw = fl.h + Math.PI + s.a + u.yaw;
    hgt = Math.max(0.9, hgt + u.pitch * dist * 0.7);
    // bras très raccourci (palettier ou mur juste derrière) et aucun geste de l'apprenant : la caméra tourne
    // un peu autour du chariot vers la place libre la plus proche (6 contrôles par seconde, réponse amortie)
    s.dgT = (s.dgT ?? 0) - dt;
    if (s.dgT <= 0) {
      s.dgT = OPER.occT;
      // Demande 83 : la caméra oscillait sans arrêt, chariot arrêté dans une allée. Cause : quand la place
      // tournée (dg = ±0,3) était libre, le contrôle remettait dg à 0 ; à 0, le palettier bloquait de nouveau,
      // et dg repartait à ±0,3, sans fin. Maintenant : on garde la place tant qu'elle est libre ; retour
      // derrière seulement si la place derrière est nettement libre (hystérésis) ; à l'arrêt, plus de nouveau
      // choix une fois la caméra placée.
      let best = s.dg || 0;
      const still = Math.abs(fl.v) < 0.05 && !forkNow;
      s.stillT = still ? (s.stillT || 0) + OPER.occT : 0;
      if (u.idle > IDLE_RETURN && !open && s.stillT < 1.5) {
        const piv = new THREE.Vector3(fl.x, gy + 1.5, fl.z), at = (o) => new THREE.Vector3(fl.x + Math.sin(yaw + o) * dist, hgt, fl.z + Math.cos(yaw + o) * dist);
        if (this.armHit(piv, at(best), 0.5) >= 0.6) {
          if (best !== 0 && this.armHit(piv, at(0), 0.5) >= 0.85) best = 0;
        } else {
          for (const o of [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9]) if (this.armHit(piv, at(o), 0.5) >= 0.6) { best = o; break; }
        }
      } else if (u.idle <= IDLE_RETURN) best = 0;
      s.dg = best;
    }
    yaw += damp(s, 'dgS', s.dg || 0, OPER.occDamp, dt);
    const dS = damp(s, 'd', dist, OPER.distT, dt);
    const ox = damp(s, 'cx', cx - fl.x, OPER.ctrT, dt), oz = damp(s, 'cz', cz - fl.z, OPER.ctrT, dt);
    // bras à ressort depuis le chariot (à mi-hauteur) : jamais à travers un mur, un palettier, la remorque
    const pivot = new THREE.Vector3(fl.x + ox * 0.5, gy + 1.5, fl.z + oz * 0.5);
    // bras raccourci par un mur ou un palettier : la caméra monte un peu (on voit par-dessus). La montée se
    // calcule sur la place voulue AVANT de monter (demande 83) : avant, elle dépendait du bras réellement
    // raccourci, qui dépendait de la hauteur ; la caméra montait, se libérait, redescendait, sans fin.
    const base = new THREE.Vector3(fl.x + ox + Math.sin(yaw) * dS, Math.max(0.7, hgt), fl.z + oz + Math.cos(yaw) * dS);
    hgt += damp(s, 'raise', open ? 0 : (1 - this.armHit(pivot, base, 0.5)) * 1.6, 0.8, dt);
    let hS = damp(s, 'h', hgt, OPER.hT, dt);
    if (!open) hS = Math.min(hS, CEIL);
    const B = this.bounds();
    const P = this.springArm(s, pivot, new THREE.Vector3(fl.x + ox + Math.sin(yaw) * dS, Math.max(0.7, hS), fl.z + oz + Math.cos(yaw) * dS), dt);
    cam.position.set(clamp(P.x, B[0], B[1]), Math.max(0.7, P.y), clamp(P.z, B[2], B[3]));
    const qx = damp(s, 'lx', lx, OPER.lookT, dt), qy = damp(s, 'ly', ly, OPER.lookT, dt), qz = damp(s, 'lz', lz, OPER.lookT, dt);
    cam.lookAt(fl.x + qx, qy, fl.z + qz);
    cam.fov = 55;
    // un palettier, un mur, un poteau ou une pancarte entre la caméra et le chariot devient transparent
    this.fadeTo(new THREE.Vector3(fl.x + qx * 0.5, gy + 1.2 + (qy - gy - 1.2) * 0.5, fl.z + qz * 0.5), 1.5, 1.4 + 1.0 * wk);
    app.camSnap = false;
  }

  // Caméra gardée dans le bâtiment ; chariot dans la remorque (ou à son entrée) : la caméra peut y entrer, entre
  // ses parois (les vues poursuite et fourches suivent le chariot jusqu'au fond de la remorque)
  keepInside(P) {
    const B = this.bounds(), w = this.app.world, fl = this.app.fl;
    const inTr = !w.open && w.dock && w.dock.trailer && w.inTrailer && w.inTrailer(fl.x, fl.z - 2.5);
    if (inTr && P.z < B[2]) {
      const front = w.trailerRearZ() - DOCK.trailerLen + 0.3;
      P.x = clamp(P.x, DOCK.inX0 + 0.15, DOCK.inX1 - 0.15);
      P.z = Math.max(P.z, front);
      P.y = Math.min(P.y, (fl.y || 0) + DOCK.roof - 0.2);
      return P;
    }
    P.x = clamp(P.x, B[0], B[1]); P.z = clamp(P.z, B[2], B[3]);
    return P;
  }

  // ------------------------------------------------------------- Vue poursuite (vue par défaut, demande 84)
  // Derrière le chariot et en hauteur, nettement décalée sur le côté (trois quarts arrière) : on voit DEVANT le
  // chariot à côté du mât (la palette, la charge, le bout des fourches). Volontairement simple et stable :
  // - la caméra suit le cap du chariot avec un lissage doux ; sa position suit le chariot sans retard ;
  // - aucun plan qui change tout seul, aucun rapprochement automatique : à l'arrêt, elle est immobile ;
  // - fourches levées : elle monte un peu et regarde plus haut (la charge et la lisse restent dans l'image) ;
  // - plafond bas (remorque) : elle descend sous le toit ; mur, palettier ou clôture derrière : le bras raccourcit
  //   doucement (pas de rebond : la longueur voulue ne dépend jamais de la position obtenue).
  // Glisser : tourner autour du chariot (retour derrière après 4 s) ; molette, pincer : plus près, plus loin.
  pursuit(dt) {
    this.smoothZoom(dt);
    const app = this.app, fl = app.fl, cam = app.camera, u = this.user;
    if (app.camSnap || !this.pu) this.pu = {};
    const s = this.pu, open = app.world.open, snap = s.yaw == null;
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      u.yaw = damp(u, 'yawR', 0, 1.0, dt); u.pitch = damp(u, 'pitchR', 0, 1.0, dt);
      if (Math.abs(u.yaw) < 0.003) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = 0; u.pitchRV = 0; }
    const gy = fl.y || 0, z = this.zoom;
    // dessus de ce qu'on doit voir : les fourches, ou le dessus de la charge portée
    const ld = fl.carried, top = fl.forkY + (ld ? Math.min(1.2, ld.height || 0.15) : 0.1);
    const fy = damp(s, 'fy', top, 0.5, dt);
    const lift = clamp(fy - 1.6, 0, 3);              // fourches au-dessus de ≈ 1,6 m : la vue monte avec elles
    // demande 277 : la caméra reste derrière le chariot, sans rotation automatique vers la destination (la rotation
    // de la demande 273 gênait la conduite) ; le plan « Objectif » (startShot('objectif')) montre la destination
    // au départ du défi seulement (demande 281 : ensuite, message, plan et consigne guident, la caméra ne bouge pas)
    // cap lissé (≈ 0,4 s) : la caméra reste derrière le chariot dans les virages, sans à-coup
    const yaw = dampAngle(s, 'yaw', fl.h + u.yaw, 0.4, dt);
    const back = PURSUIT.back * z;
    let side = PURSUIT.side;
    let h = gy + PURSUIT.h + lift * 0.45 + u.pitch * 2.2;
    // plafond bas au-dessus du chariot (toit de la remorque) : la caméra reste dessous
    const roofA = new THREE.Vector3(fl.x, gy + 1.9, fl.z), roofB = new THREE.Vector3(fl.x, h + 0.3, fl.z);
    const rt = open ? 1 : this.armHit(roofA, roofB, 0.15);
    const cap = rt < 1 ? roofA.y + (roofB.y - roofA.y) * rt - 0.3 : Infinity;
    h = clamp(h, gy + 1.6, Math.min(cap, open ? 40 : CEIL));
    const hS = Math.min(damp(s, 'h', h, 0.6, dt), cap);
    // place voulue : derrière (back) et sur le côté (side) du chariot, dans l'axe du cap lissé
    const sn = Math.sin(yaw), cs = Math.cos(yaw);
    const loc = (lx, lz) => ({ x: fl.x + lx * cs + lz * sn, z: fl.z - lx * sn + lz * cs });
    // peu de place derrière (palettier, mur) : le bras raccourcit ; la caméra s'écarte un peu plus sur le côté
    // et monte un peu, pour voir à côté du protège-conducteur plutôt qu'au travers. Calculé sur la place
    // voulue (pas sur la place obtenue) : aucun rebond.
    const p0 = loc(side, 0), c0 = loc(side, -back);
    const room = open ? 1 : this.armHit(new THREE.Vector3(p0.x, hS, p0.z), new THREE.Vector3(c0.x, hS, c0.z), 0.5);
    const tight = damp(s, 'tight', 1 - clamp((room - 0.4) / 0.5, 0, 1), 0.6, dt);
    if (snap) { s.tight = 1 - clamp((room - 0.4) / 0.5, 0, 1); s.tightV = 0; }
    side += tight * 0.45;
    // paroi sur le côté (remorque, allée étroite) : le décalage s'arrête 35 cm avant elle
    if (!open) {
      const ctr = loc(0, 0), sp = loc(side + 0.35, 0);
      const lat = this.armHit(new THREE.Vector3(ctr.x, hS, ctr.z), new THREE.Vector3(sp.x, hS, sp.z), 0.15);
      side = Math.min(side, Math.max(0, (side + 0.35) * lat - 0.35));
    }
    side = damp(s, 'side', side, 0.6, dt);
    if (snap) { s.side = side; s.sideV = 0; }
    const hT = Math.min(hS + tight * 0.5, cap);
    const c = loc(side, -back), pv = loc(side, 0);
    const pivot = new THREE.Vector3(pv.x, hT, pv.z);
    const P = this.springArm(s, pivot, new THREE.Vector3(c.x, hT, c.z), dt);
    cam.position.copy(this.keepInside(P));
    // point visé : devant les fourches, presque dans l'axe (le chariot reste au milieu de l'image)
    const lk = loc(side * 0.05, FORK_TIP + 2.6);
    const ly = damp(s, 'ly', gy + 0.55 + lift * 0.75 + Math.max(0, fy - 0.6) * 0.15, 0.5, dt);
    if (snap) { s.ly = ly; s.lyV = 0; }
    cam.lookAt(lk.x, ly, lk.z);
    cam.fov = 58;
    // décor entre la caméra et le chariot (rare : poteau, pancarte) : semi-transparent
    const tp = loc(0, 0.6);
    this.fadeTo(new THREE.Vector3(tp.x, gy + 1.2, tp.z), 1.2, 1.4);
    app.camSnap = false;
  }

  // ------------------------------------------------------------- Vue fourches (demande 86)
  // Ce que le cariste doit juger : le bout des fourches qui se pose (au sol, sur la lisse), la hauteur des
  // fourches par rapport à la lisse ou au sol, l'écart entre la pointe et la palette ou la lisse. Vue choisie :
  // de côté, RASANTE : à la hauteur du dessous des fourches, regard à l'horizontale, presque de profil (≈ 6° vers
  //   l'avant), à 2,6 m au moins. L'horizon de l'image est alors à la hauteur des fourches : une lisse vue sous
  //   cette ligne est plus basse que la palette, quelle que soit sa distance (repère tracé : ligne « Fourches ») ;
  //   fourches au sol : caméra à 22 cm, on voit la pointe toucher le sol ;
  // - de profil, l'écart pointe → face de la palette ou de la lisse se lit comme sur un plan, et la lisse se
  //   voit en coupe (sa hauteur par rapport aux fourches et à la palette) ;
  // - l'alignement de côté (centrage dans la palette ou entre les montants) se lit dans l'aide à l'approche
  //   (caméra sur le tablier) et dans la vue poursuite : cette vue ne cherche pas à le montrer ;
  // - cadrage FIXE autour des fourches (pas de recadrage automatique qui fait « pomper » le zoom) : seule la
  //   hauteur suit les fourches, avec lissage ; le point visé glisse vers la cible quand elle est proche.
  // Côté choisi à l'entrée dans la vue (le côté dégagé) ; il change seulement en roulant, si l'autre côté
  // est nettement plus dégagé. À l'arrêt, la caméra est immobile.
  forkView(dt) {
    this.smoothZoom(dt);
    const app = this.app, fl = app.fl, cam = app.camera, u = this.user;
    if (app.camSnap || !this.fv) this.fv = {};
    const s = this.fv, open = app.world.open, first = s.fy == null;
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      u.yaw = damp(u, 'yawR', 0, 1.0, dt); u.pitch = damp(u, 'pitchR', 0, 1.0, dt);
      if (Math.abs(u.yaw) < 0.003) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = 0; u.pitchRV = 0; }
    const gy = fl.y || 0;
    // dessus des fourches (lissé) : la vue monte et descend avec elles
    const fTop = gy + fl.forkY + 0.045;
    const fy = damp(s, 'fy', fTop, 0.25, dt);
    // point regardé (z local) : un peu devant la pointe ; cible proche (palette, lisse) : entre la pointe et sa face
    // cadre : du talon des fourches à un peu au-delà de la face de la cible (palette, lisse), sinon de la pointe
    let gap = 0.3, near = false;
    const AT = app.approachTarget ? app.approachTarget() : null;
    if (AT && AT.gap < 2.5) { gap = clamp(AT.gap, 0, 2); near = AT.gap < 1.2; }
    else {
      const tg = fl.carried ? this.target() : null;
      if (tg) {
        const l = worldToLocal(fl.x, fl.z, fl.h, tg.x, tg.z);
        if (l.z > 0 && Math.abs(l.x) < 2 && l.z < FORK_TIP + 3.5) { gap = clamp(l.z - FORK_TIP - (fl.carried ? 0.55 : 0), 0, 2); near = gap < 1.0; }
      }
    }
    const gS = damp(s, 'gap', gap, 0.6, dt);
    if (first) { s.gap = gap; s.gapV = 0; }
    const heel = 0.5, far = FORK_TIP + gS + 0.35;
    const lzS = (heel + far) / 2;
    // distance : le cadre (talon → cible) tient dans la zone libre de l'écran ; elle ne change qu'avec l'écart
    // demande 262 : en roulant, la caméra est ≈ 0,9 m plus haute (on voit les fourches d'un peu au-dessus) et de trois
    // quarts arrière (on voit où va le chariot) ; au dernier mètre avant la palette ou la lisse, et pendant une levée, elle
    // redescend à la hauteur des fourches, de profil : l'écart et la hauteur se lisent comme sur un plan (ligne « Fourches »)
    const I = app.lastInp, lifting = !!(I && (Math.abs(I.lift || 0) > 0.05 || Math.abs(I.tilt || 0) > 0.05));
    if (near || lifting) s.closeT = 1.5; else s.closeT = Math.max(0, (s.closeT || 0) - dt);
    const lowT = s.closeT > 0 || Math.abs(fl.v) < 0.05 && near ? 1 : 0;
    const upK = damp(s, 'upK', 1 - lowT, 1.2, dt);
    const rearK = damp(s, 'rearK', lowT ? 0 : clamp(Math.abs(fl.v) / 0.8, 0, 1), 1.4, dt);
    if (first) { s.upK = 1 - lowT; s.upKV = 0; s.rearK = 0; s.rearKV = 0; }
    const D = clamp(FORKV.dist + (far - heel - 1.45) * 0.9, FORKV.dist, 4.2) * (1 + 0.15 * upK) * this.zoom;
    // hauteur de la caméra : celle du dessous des fourches (donc du dessous de la palette portée), regard à
    // l'horizontale. Tout ce qui paraît au-dessus de la ligne d'horizon est plus haut que les fourches, tout ce
    // qui paraît dessous est plus bas, quelle que soit la distance : la lisse sous la ligne = la palette passe.
    // Fourches près du sol : caméra à 22 cm, un peu au-dessus (on voit la pointe se poser).
    const ld = fl.carried, under = ld ? ld.baseY - (gy + fl.forkY) : 0;   // dessous de la palette portée
    const fBot = fy - 0.045 + under, lowCam = gy + 0.22;
    s.level = fBot + 0.02 >= lowCam && Math.abs(u.pitch) < 0.02 && upK < 0.05;
    const camY = Math.max(lowCam, fBot + 0.02) + FORKV.up * upK + u.pitch * 1.5;
    const cz = lzS - FORKV.back;                                     // presque de profil (≈ 6° vers l'avant)
    const at = (sd, zz = cz) => { const w = localToWorld(fl.x, fl.z, fl.h, sd * D, zz); return new THREE.Vector3(w.x, camY, w.z); };
    const pivOf = () => at(0);
    // côté dégagé : à l'entrée ; ensuite, seulement en roulant et avec une nette différence (pas de va-et-vient)
    s.sideT = (s.sideT ?? 0) - dt;
    if (s.side == null || (s.sideT <= 0 && Math.abs(fl.v) > 0.3 && !open)) {
      s.sideT = 0.5;
      const pv = pivOf();
      const free = (sd) => (open ? 1 : this.armHit(pv, at(sd), 0.3));
      if (s.side == null) { const l = free(1), r = free(-1); s.side = r > l + 0.05 ? -1 : 1; }
      else if (free(s.side) < 0.4 && free(-s.side) > 0.9) { s.side = -s.side; s.cut = true; }
    }
    // changement de côté : coupe franche (comme au montage), pas de balayage rapide autour des fourches
    if (s.cut) { s.cut = false; s.sd = s.side > 0 ? 0 : Math.PI; s.sdV = 0; s.arm = null; s.armV = 0; }
    const sd = dampAngle(s, 'sd', s.side > 0 ? 0 : Math.PI, 0.8, dt);
    // pas de place sur le côté (remorque, allée encombrée : moins de ≈ 1,6 m) : la caméra passe devant la
    // charge, contre la paroi, 35 cm au-dessus des fourches, et regarde la pointe des fourches de trois quarts.
    // Calculé sur la place voulue (pas sur la place obtenue) : aucun va-et-vient.
    const room = open ? 1 : this.armHit(pivOf(), at(s.side), 0.3);
    const tight = damp(s, 'tight', 1 - clamp((room - 0.45) / 0.3, 0, 1), 0.5, dt);
    if (first) { s.tight = 1 - clamp((room - 0.45) / 0.3, 0, 1); s.tightV = 0; }
    if (tight > 0.05) s.level = false;
    const czT = lerp(cz, far + 0.5, tight), yT = lerp(camY, fBot + 0.4, tight);
    const ang = sd + u.yaw + (s.side > 0 ? 1 : -1) * FORKV.rear * rearK, lx = Math.cos(ang) * D, lzOff = -Math.sin(ang) * D;
    const w = localToWorld(fl.x, fl.z, fl.h, lx, czT + lzOff);
    const pw = localToWorld(fl.x, fl.z, fl.h, 0, czT), pivot = new THREE.Vector3(pw.x, yT, pw.z);
    const P = this.springArm(s, pivot, new THREE.Vector3(w.x, yT, w.z), dt);
    cam.position.copy(this.keepInside(P));
    const lp = localToWorld(fl.x, fl.z, fl.h, 0, lerp(lzS, FORK_TIP - 0.1, tight));
    cam.lookAt(lp.x, s.level ? P.y : Math.min(P.y, fy - 0.05), lp.z);
    cam.fov = FORKV.fov;
    // décor entre la caméra et les fourches (montant de palettier, poteau) : semi-transparent
    this.fadeTo(new THREE.Vector3(lp.x, fy, lp.z), 1.0, 0.9);
    app.camSnap = false;
  }

  // Pointe des fourches à moins de 3 m de la face d'un palettier, chariot tourné vers lui : 0 → 1
  rackNear(fl) {
    if (this.app.world.open) return 0;
    const tip = localToWorld(fl.x, fl.z, fl.h, 0, FORK_TIP);
    let best = 0;
    for (const r of Object.values(RACK.rows)) {
      const x0 = RACK.x0, x1 = RACK.x0 + RACK.bays * RACK.bayW;
      if (tip.x < x0 - 0.5 || tip.x > x1 + 0.5) continue;
      const z0 = Math.min(r.zFront, r.zBack), z1 = Math.max(r.zFront, r.zBack);
      const d = tip.z < z0 ? z0 - tip.z : tip.z > z1 ? tip.z - z1 : 0;
      const facing = Math.abs(Math.cos(fl.h)) > 0.7;   // fourches vers la face (cap ≈ nord ou sud)
      if (facing) best = Math.max(best, 1 - clamp((d - 0.5) / 2.5, 0, 1));
    }
    return best;
  }

  // ------------------------------------------------------------- Vues d'observateur
  // Côté gauche, Côté droit, Fourches (de côté) et Vue d'ensemble : une personne regarde la scène, à pied
  // ou en hauteur. L'orientation de la vue est fixée (cap et plongée) ; la distance et le point visé sont
  // calculés pour que le chariot, ses fourches et la cible tiennent dans la zone libre de l'écran (entre les
  // panneaux), les roues près du bas de cette zone. Mouvements amortis, sans dépassement.

  // Plan des fourches du caméraman : points qui doivent rester dans la zone libre (voir operator) : avant du chariot
  // (roues avant au sol, protège-conducteur, haut du mât), tablier, pointes des fourches, charge portée, et la cible
  // (coins de la face de la palette à prendre ; lisse ou lieu de dépôt d'une charge portée)
  workPoints(fl, W) {
    const gy = fl.y || 0, P = (lx, lz, y) => { const w = localToWorld(fl.x, fl.z, fl.h, lx, lz); return new THREE.Vector3(w.x, y, w.z); };
    const top = gy + Math.max(2.3, fl.forkY + 0.75), fy = gy + fl.forkY, fx = (fl.forkX || 0.24) + 0.08;
    const pts = [];
    this.wFace = null;
    this.occluders();
    const inRack = (x, z) => this.racks.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
    for (const lx of [-0.62, 0.62]) pts.push(P(lx, -0.45, gy), P(lx, 0.45, gy), P(lx, -0.45, gy + 2.2), P(lx, 0.45, top));
    for (const lx of [-fx, fx]) pts.push(P(lx, FORK_TIP, fy), P(lx, 0.5, fy + 0.55));
    const ld = fl.carried;
    if (ld) {
      const ht = Math.min(1.2, ld.height || 0.15);
      for (const lx of [-0.55, 0.55]) pts.push(P(lx, 1.75, ld.baseY + ht), P(lx, 1.75, ld.baseY));
    }
    const app = this.app, T = app.approachTarget ? app.approachTarget() : null;
    if (T && T.gap < 3.6) {
      // face de la palette (côté du chariot) et son dessus, puis le fond (on voit où vont les pointes)
      const q = T.p, n = worldToLocal(fl.x, fl.z, fl.h, q.x, q.z), ht = Math.min(1.2, q.height || 0.15);
      for (const lx of [-0.55, 0.55]) {
        pts.push(P(n.x + lx, n.z - 0.6, q.baseY), P(n.x + lx, n.z - 0.6, q.baseY + ht), P(n.x + lx, n.z + 0.6, q.baseY));
      }
      if (inRack(q.x, q.z)) this.wFace = n.z - 0.6;
    } else if (ld && W.focus && W.w > 0.05) {
      // charge vers la lisse ou le lieu de dépôt : la cible devant les pointes, sur la largeur de la palette
      const tg = this.target();
      if (tg) {
        const n = worldToLocal(fl.x, fl.z, fl.h, tg.x, tg.z), y = (tg.y || 0);
        for (const lx of [-0.7, 0.7]) pts.push(P(n.x + lx, n.z - 0.55, y), P(n.x + lx, n.z - 0.55, y + 0.25), P(n.x + lx, n.z + 0.55, y));
        if (inRack(tg.x, tg.z)) this.wFace = n.z - 0.55;
      }
    }
    return pts;
  }

  // Boîte du chariot (avec mât levé et charge) : 8 coins, en coordonnées du monde
  flBox(fl) {
    const gy = fl.y || 0, p = fl.carried;
    const top = Math.max(2.3, fl.forkY + 0.75, p ? p.baseY + (p.height || 1) + 0.1 : 0);
    const out = [];
    for (const lx of [-0.62, 0.62]) for (const lz of [-2.08, 1.68]) {
      const w = localToWorld(fl.x, fl.z, fl.h, lx, lz);
      out.push(new THREE.Vector3(w.x, gy, w.z), new THREE.Vector3(w.x, gy + top, w.z));
    }
    return out;
  }

  // Cadrage : point visé T et distance D. A = zone libre (demi-largeur fw, demi-hauteur fh, en unités de
  // l'écran normalisé ; le centre optique est au centre de la zone). o.bottom : marge du bas (le point le
  // plus bas est posé près du bas de la zone) ; sinon les points sont centrés.
  fit(pts, yaw, pitch, fov, aspect, A, o) {
    const f = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    const r = new THREE.Vector3(-Math.cos(yaw), 0, Math.sin(yaw));
    const u = new THREE.Vector3().crossVectors(r, f);
    const tv = Math.tan(fov * Math.PI / 360), th = tv * aspect;
    const T = new THREE.Vector3();
    for (const p of pts) T.add(p);
    T.multiplyScalar(1 / pts.length);
    let D = o.d0 || 8;
    const rel = new THREE.Vector3();
    for (let it = 0; it < 14; it++) {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const p of pts) {
        rel.subVectors(p, T);
        const z = Math.max(0.4, rel.dot(f) + D);
        const sx = rel.dot(r) / (z * th), sy = rel.dot(u) / (z * tv);
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
      const fill = o.fill || 0.86;
      const k = Math.max((x1 - x0) / (2 * A.fw * fill), (y1 - y0) / (2 * A.fh * (fill - (o.bottom || 0))));
      // décalage du point visé (calculé à la distance actuelle), puis nouvelle distance
      T.addScaledVector(r, (x0 + x1) / 2 * D * th);
      const dy = o.bottom != null ? y0 - (-A.fh + A.fh * 2 * o.bottom) : (y0 + y1) / 2;
      T.addScaledVector(u, dy * D * tv);
      D = clamp(D * Math.pow(k, 0.85), o.dMin || 2, o.dMax || 30);
    }
    return { T, D, f };
  }

  // Une vue d'observateur. id : 'left' | 'right' | 'fork' | 'over'. A : zone libre (voir fit)
  observe(dt, id, A) {
    this.smoothZoom(dt);
    const app = this.app, fl = app.fl, cam = app.camera, u = this.user;
    if (app.camSnap || this.obsId !== id) { this.o = {}; this.obsId = id; }
    const s = this.o, open = app.world.open;
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      u.yaw = damp(u, 'yawR', 0, 1.0, dt); u.pitch = damp(u, 'pitchR', 0, 1.0, dt);
      if (Math.abs(u.yaw) < 0.003) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = 0; u.pitchRV = 0; }
    const box = this.flBox(fl), pts = box.slice();
    const tip = (lz, y) => { const w = localToWorld(fl.x, fl.z, fl.h, 0, lz); return new THREE.Vector3(w.x, y, w.z); };
    const gy = fl.y || 0;
    const tg = this.target();
    const tgD = tg ? Math.hypot(tg.x - fl.x, tg.z - fl.z) : 99;
    const tgL = tg ? worldToLocal(fl.x, fl.z, fl.h, tg.x, tg.z) : null;
    let yaw, pitch, fov = 55, o;
    // cap de la vue (vers le chariot) pour une personne placée en (lx, lz) dans le repère du chariot
    const yawFrom = (lx, lz) => { const w = localToWorld(0, 0, fl.h, -lx, -lz); return Math.atan2(w.x, w.z); };
    if (id === 'left' || id === 'right') {
      // observateur debout sur le côté, un peu en avant de l'essieu : le chariot de profil et les fourches
      const side = id === 'left' ? 1 : -1;
      yaw = yawFrom(side, 0.42);
      pitch = -0.2;
      pts.push(tip(3.4, gy), tip(3.4, gy + Math.max(0.3, fl.forkY)));
      if (tg && tgL.z > 0 && tgD < 6) pts.push(new THREE.Vector3(tg.x, tg.y, tg.z), new THREE.Vector3(tg.x, tg.y + 0.4, tg.z));
      o = { bottom: 0.05, fill: 0.9, dMin: 4.5, dMax: 13, d0: 7 };
    } else if (id === 'fork') {
      // fourches de côté, à leur hauteur : hauteur par rapport à la lisse ou aux ouvertures de la palette,
      // et distance qui reste avant d'être rendu
      if (s.side == null) {
        const from = this.keyPoints(fl);
        const tryS = (sd) => open || !this.blocked(from, this.at(fl, fl.h + sd * 1.3, 3.5, Math.max(1, fl.forkY + 0.4)));
        s.side = tryS(1) ? 1 : tryS(-1) ? -1 : 1;
      }
      yaw = yawFrom(s.side, -0.08);
      // hauteur des fourches suivie avec lissage (la vue monte avec elles, sans saccade)
      const fy = damp(s, 'fy', gy + fl.forkY, 0.3, dt);
      // observateur debout (yeux à ≈ 1,75 m, 6 pi) à ≈ 4 m : il regarde les fourches d'en haut quand elles
      // sont basses ; fourches levées plus haut que ses yeux : regard presque à l'horizontale
      pitch = -clamp(Math.atan2(gy + 1.75 - fy, 4), 0.1, 0.5);
      pts.length = 0;
      // tablier, pointes des fourches et avant du chariot (mât, garde au toit)
      pts.push(tip(0.3, fy - 0.1), tip(0.3, fy + 0.5), tip(1.7, fy - 0.15), tip(1.7, fy + 0.3));
      // cible proche : face de la palette ou de la lisse, à sa hauteur
      // point de travail amorti (relatif au chariot) : il glisse d'une cible à l'autre, sans saut de cadrage
      const W = this.work();
      const wf = W.focus && Math.hypot(W.focus.x - fl.x, W.focus.z - fl.z) < 5 ? W.focus : null;
      const t3 = tip(3.0, fy + 0.2);
      const fx = damp(s, 'wx', (wf ? wf.x : t3.x) - fl.x, 0.5, dt), fz = damp(s, 'wz', (wf ? wf.z : t3.z) - fl.z, 0.5, dt);
      const fyy = damp(s, 'wy', wf ? wf.y : fy + 0.2, 0.4, dt);
      pts.push(new THREE.Vector3(fl.x + fx, fyy - 0.25, fl.z + fz), new THREE.Vector3(fl.x + fx, fyy + 0.35, fl.z + fz));
      // palette à prendre, proche : toute sa face dans l'image (ouvertures et dessus de la charge)
      const AT = app.approachTarget ? app.approachTarget() : null;
      if (AT && AT.gap < 3) {
        const q = AT.p, n = worldToLocal(fl.x, fl.z, fl.h, q.x, q.z);
        const face = localToWorld(fl.x, fl.z, fl.h, n.x, n.z - 0.6);
        pts.push(new THREE.Vector3(face.x, q.baseY, face.z), new THREE.Vector3(face.x, q.baseY + Math.min(1.2, q.height || 0.15), face.z));
      }
      // charge portée : on voit tout le dessus de la charge (lisse et charge au 3e niveau)
      if (fl.carried) pts.push(tip(1.5, fl.carried.baseY + Math.min(1.2, fl.carried.height || 0.15)));
      o = { fill: 0.7, dMin: 2.8, dMax: 8, d0: 4 };
    } else {
      // vue d'ensemble : en hauteur, presque isométrique, dans le sens où va le chariot ; cadre le chariot
      // et la destination
      let dir = fl.h + (fl.v < -0.3 ? Math.PI : 0);
      if (tg && tgD > 2.5) dir = Math.atan2(tg.x - fl.x, tg.z - fl.z);
      const dS = dampAngle(s, 'dir', dir, 1.4, dt);
      yaw = dS + 0.6;
      pitch = -0.82;
      fov = 50;
      // devant le chariot (sens de la marche) : plus loin s'il n'y a pas de cible
      const ah = localToWorld(fl.x, fl.z, fl.h, 0, fl.v < -0.3 ? -2.05 - (tg ? 1.5 : 4) : 1.6 + (tg ? 1.5 : 4.5));
      pts.push(new THREE.Vector3(ah.x, gy, ah.z));
      if (tg) pts.push(new THREE.Vector3(tg.x, tg.y || 0, tg.z), new THREE.Vector3(tg.x, (tg.top || 1.2) + 0.6, tg.z));
      o = { bottom: 0.06, fill: 0.88, dMin: 7, dMax: open ? 60 : 40, d0: 14 };
    }
    yaw += u.yaw;
    pitch = clamp(pitch - u.pitch * 0.6, -1.35, 0.1);
    // obstacles (palettier, mur, colonne) entre la personne et le chariot : la vue tourne un peu
    let F = this.fit(pts, yaw, pitch, fov, cam.aspect, A, o);
    F.D *= this.zoom;
    if (id !== 'over' && id !== 'fork') {
      s.occT = (s.occT ?? 0) - dt;
      if (s.occT <= 0 || s.dy == null) {
        s.occT = 0.2;
        const from = this.keyPoints(fl);
        let best = 0;
        if (!open) for (const dy of [s.dy || 0, 0, 0.3, -0.3, 0.6, -0.6]) {
          const G = this.fit(pts, yaw + dy, pitch, fov, cam.aspect, A, o);
          const p = G.T.clone().addScaledVector(G.f, -G.D * this.zoom);
          if (!this.blocked(from, p)) { best = dy; break; }
          best = s.dy || 0;
        }
        s.dy = best;
      }
      const dyS = damp(s, 'dyS', s.dy, 0.6, dt);
      if (Math.abs(dyS) > 0.002) { F = this.fit(pts, yaw + dyS, pitch, fov, cam.aspect, A, o); F.D *= this.zoom; }
    }
    let P = F.T.clone().addScaledVector(F.f, -F.D);
    const B = this.bounds();
    P.y = Math.max(0.5, P.y);
    if (!open && id !== 'over') P.y = Math.min(P.y, CEIL);
    // amortissement : position et point visé, relatifs au chariot (pas de retard dû au déplacement)
    const k = (v, key, t) => damp(s, key, v, t, dt);
    const tm = id === 'fork' ? 0.45 : 0.5;
    const px = k(P.x - fl.x, 'px', tm), py = k(P.y, 'py', tm), pz = k(P.z - fl.z, 'pz', tm);
    const lx = k(F.T.x - fl.x, 'lx', tm * 0.7), ly = k(F.T.y, 'ly', tm * 0.7), lz = k(F.T.z - fl.z, 'lz', tm * 0.7);
    P.set(fl.x + px, py, fl.z + pz);
    // fourches : bras à ressort depuis le chariot, à la hauteur des fourches (ni mur, ni palettier, ni remorque)
    if (id === 'fork') P = this.springArm(s, new THREE.Vector3(fl.x, clamp(ly, gy + 1.0, gy + 4.2), fl.z), P, dt);
    cam.position.set(clamp(P.x, B[0], B[1]), P.y, clamp(P.z, B[2], B[3]));
    cam.lookAt(fl.x + lx, ly, fl.z + lz);
    cam.fov = fov;
    if (id === 'fork') this.fadeTo(new THREE.Vector3(fl.x + lx, ly, fl.z + lz), 1.0);
    app.camSnap = false;
  }

  // Vue Accompagnée : le chariot posé près du bas de la zone libre (on voit devant lui)
  lowerChase(A) {
    const app = this.app, cam = app.camera;
    cam.updateMatrixWorld(true);
    cam.updateProjectionMatrix();
    const box = this.flBox(app.fl).filter((_, i) => i % 2 === 0);
    let y0 = 9;
    for (const p of box) { const v = this.v.copy(p).project(cam); if (v.z < 1) y0 = Math.min(y0, v.y); }
    if (y0 > 8) return;
    // y0 : ordonnée à l'écran (avec le décalage du centre optique) ; voulue : bas de la zone libre + marge
    const tv = Math.tan(cam.fov * Math.PI / 360);
    const want = A.cy0 - A.fh + A.fh * 0.12;
    const d = clamp(Math.atan((y0 - A.cy0) * tv) - Math.atan((want - A.cy0) * tv), -0.12, 0.3);
    if (Math.abs(d) > 1e-4) cam.rotateX(d);
  }

  // ------------------------------------------------------------- Plans de situation
  startShot(kind) {
    const app = this.app;
    if (kind === 'tour' && this.shot && this.shot.kind === 'tour') { this.endShot(); return; }
    if (kind === 'overview' && this.shot && this.shot.kind === 'overview') { this.endShot(); return; }
    const fl = app.fl;
    const dur = kind === 'intro' ? (app.intro ? app.intro.dur : 3.2) : kind === 'tour' ? 9 : kind === 'belt' ? 3.2 : kind === 'objectif' ? 4.6 : 4.5;
    // plan « Objectif » (demande 277) : fondu doux à l'aller (1,2 s), ≈ 2,4 s immobile, retour derrière le chariot en 1 s
    const inT = kind === 'intro' ? 0 : kind === 'objectif' ? 1.2 : 0.9, outT = kind === 'intro' ? 0.8 : kind === 'objectif' ? 1.0 : 0.9;
    this.shot = { kind, t: 0, dur, inT, outT, a0: fl.h + Math.PI + this.user.yaw, s: {} };
  }

  endShot() {
    const sh = this.shot;
    if (!sh) return;
    if (sh.kind === 'intro' && this.app.intro) { const I = this.app.intro; if (I.t > 0.3) I.t = Math.max(I.t, I.dur - sh.outT); return; }
    // fondu de sortie à partir du poids actuel (pas de saut d'image)
    if (sh.t < sh.dur - sh.outT) sh.t = sh.dur - sh.outT * Math.min(1, sh.inT > 0 ? sh.t / sh.inT : 1);
  }

  // Vue d'ensemble : la caméra en hauteur, du côté du chariot, cadre le chariot et la cible
  overviewPose(sh) {
    const fl = this.app.fl, tg = this.target();
    let mx = fl.x, mz = fl.z, span = 0, ux = -Math.sin(fl.h), uz = -Math.cos(fl.h);
    if (tg) {
      span = Math.hypot(tg.x - fl.x, tg.z - fl.z);
      if (span > 1) { mx = (fl.x + tg.x) / 2; mz = (fl.z + tg.z) / 2; ux = (fl.x - tg.x) / span; uz = (fl.z - tg.z) / span; }
    }
    const k = sh.t / sh.dur, intro = sh.kind === 'intro';
    const rot = intro ? (1 - k) * 0.45 : 0.25, c = Math.cos(rot), sn = Math.sin(rot);
    const rx = ux * c + uz * sn, rz = -ux * sn + uz * c;
    const R = 2.5 + span * 0.3, H = (8 + span * 0.75) * (intro ? 1.2 - 0.2 * k : 1);
    const B = this.bounds();
    const pos = new THREE.Vector3(clamp(mx + rx * R, B[0] + 1, B[1] - 1), Math.min(H, 26), clamp(mz + rz * R, B[2] + 1, B[3] - 1));
    return { pos, look: new THREE.Vector3(mx, 0.4, mz), fov: 55 };
  }

  // Plan « Objectif » (demande 277, les quatre formations) : montrer l'objectif de la manœuvre. La caméra cadre ensemble
  // le chariot, la charge à déplacer et sa destination, dans la partie de l'écran qu'aucun panneau ne cache (objZone :
  // rectangles réels des panneaux, des messages et de la carte de la visite guidée). Elle se place derrière le chariot,
  // dans l'axe chariot → destination, en hauteur : la charge et la destination se lisent devant lui. Pose calculée une
  // fois (rien ne bouge pendant le plan) ; toute commande de conduite y met fin (retour derrière le chariot).
  objectifPose(sh) {
    if (sh.s.pose) return sh.s.pose;
    const app = this.app, fl = app.fl, gy = fl.y || 0, cam = app.camera;
    const goals = app.objGoals ? app.objGoals() : [];
    // chaque objet compte avec sa taille (chariot : 1,8 m autour de son centre ; charge, destination : 1,4 m)
    const pts = [];
    const add = (x, z, y, h, R) => { for (const [dx, dz] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) pts.push(new THREE.Vector3(x + dx, y, z + dz), new THREE.Vector3(x + dx, y + h, z + dz)); };
    add(fl.x, fl.z, gy, 2.3, 1.8);
    for (const g of goals) add(g.x, g.z, g.y, g.h, 1.4);
    const box = new THREE.Box3().setFromPoints(pts), M = box.getCenter(new THREE.Vector3());
    // axe chariot → but le plus loin ; la caméra se place de trois quarts sur le côté de cet axe (≈ 55°), du côté de
    // l'épaule de la vue poursuite : le chariot, la charge et la destination sont à peu près à la même distance
    let far = null, fd = 0;
    for (const g of goals) { const d = Math.hypot(g.x - fl.x, g.z - fl.z); if (d > fd) { fd = d; far = g; } }
    let ax = Math.sin(fl.h), az = Math.cos(fl.h);
    if (far && fd > 1.5) { ax = (far.x - fl.x) / fd; az = (far.z - fl.z) / fd; }
    const shx = Math.cos(fl.h), shz = -Math.sin(fl.h);   // côté de l'épaule (x local +)
    const Z = app.objZone ? app.objZone() : { ox: 0, oy: 0, hw: 0.3, hh: 0.3 };
    const tanV = Math.tan((55 * Math.PI) / 360), tanH = tanV * (cam.aspect || 1.6);
    const kh = tanH * Z.hw * 0.9, kv = tanV * Z.hh * 0.9;
    const B = this.bounds(), open = app.world.open, up = new THREE.Vector3(0, 1, 0);
    const cands = [];
    for (const rot of [0.95, -0.95]) {
      // direction horizontale du centre vers la caméra : derrière (−axe), tournée de rot
      const bx = -ax, bz = -az, c = Math.cos(rot), sn = Math.sin(rot);
      const ux = bx * c + bz * sn, uz = -bx * sn + bz * c;
      for (const el of [0.8, 1.0, 1.2, 1.4]) {
        const D = new THREE.Vector3(ux * Math.cos(el), Math.sin(el), uz * Math.cos(el));
        const f = D.clone().negate(), right = new THREE.Vector3().crossVectors(f, up).normalize(), uv = new THREE.Vector3().crossVectors(right, f);
        let d = 7;
        for (const q of pts) {
          const r = q.clone().sub(M), along = r.dot(D);
          d = Math.max(d, Math.abs(r.dot(right)) / kh + along, Math.abs(r.dot(uv)) / kv + along);
        }
        const pos = M.clone().addScaledVector(D, d);
        const inside = open || (pos.x > B[0] + 0.5 && pos.x < B[1] - 0.5 && pos.z > B[2] + 0.5 && pos.z < B[3] - 0.5);
        // préférence : dans le bâtiment, du côté de l'épaule, le plus bas possible
        // regard décalé : le centre M tombe au centre de la zone libre (Z.ox, Z.oy), pas au centre optique
        const look = pos.clone().add(f.clone().multiplyScalar(d).addScaledVector(right, -Z.ox * tanH * d).addScaledVector(uv, -Z.oy * tanV * d));
        cands.push({ pos, look, inside, score: (inside ? 0 : 10) + (ux * shx + uz * shz > 0 ? 0 : 1) + el });
      }
    }
    const best = cands.sort((x, y) => x.score - y.score)[0];
    const pos = best.pos;
    pos.x = clamp(pos.x, B[0] + 0.5, B[1] - 0.5); pos.z = clamp(pos.z, B[2] + 0.5, B[3] - 0.5);
    pos.y = Math.min(pos.y, open ? 60 : 30);
    return (sh.s.pose = { pos, look: best.look, fov: 55 });
  }

  // Arrivée dans le défi (demande 102) : un seul mouvement doux, toujours dans le même sens. On découvre d'abord la
  // scène de haut, de trois quarts arrière (le chariot et ce qu'il y a devant lui : la cible), puis la caméra tourne
  // lentement autour du chariot en descendant, jusqu'à la place de la vue poursuite. Pas de coupe, pas de plongée.
  introPose(sh) {
    const fl = this.app.fl, tg = this.target(), open = this.app.world.open, B = this.bounds();
    const k = clamp(sh.t / Math.max(0.1, sh.dur - sh.outT * 0.5), 0, 1);
    const e = k * k * (3 - 2 * k);                       // départ et arrivée en douceur
    const h = fl.h, sn = Math.sin(h), cs = Math.cos(h), gy = fl.y || 0;
    const s = sh.s;
    // côté de départ choisi une fois : celui où la caméra a le plus de place (loin des murs)
    if (s.side == null) {
      const room = (sg) => {
        const a = sg * 1.0, bx = -sn * Math.cos(a) + -cs * Math.sin(a), bz = sn * Math.sin(a) + -cs * Math.cos(a);
        const x = fl.x + bx * 9, z = fl.z + bz * 9;
        return Math.min(x - B[0], B[1] - x, z - B[2], B[3] - z);
      };
      s.side = room(-1) > 3 || room(-1) >= room(1) ? -1 : 1;   // de préférence du côté de l'épaule (vue poursuite) : mouvement d'un seul sens
    }
    const a = s.side * 1.0 * (1 - e);                    // de 57° sur le côté jusqu'à l'arrière
    const bx = -sn * Math.cos(a) + -cs * Math.sin(a), bz = sn * Math.sin(a) + -cs * Math.cos(a);
    const d = lerp(open ? 9 : 7, PURSUIT.back, e), H = lerp(open ? 6.2 : 5.2, PURSUIT.h, e);
    const off = PURSUIT.side * e;                        // le décalage d'épaule arrive avec la fin du mouvement
    const px = fl.x + bx * d + cs * off, pz = fl.z + bz * d - sn * off;
    const pos = new THREE.Vector3(clamp(px, B[0] + 0.5, B[1] - 0.5), gy + Math.min(H, open ? 40 : CEIL - 0.2), clamp(pz, B[2] + 0.5, B[3] - 0.5));
    // regard : d'abord la scène devant le chariot (vers la cible, à 12 m au plus), puis juste devant le chariot
    let fx = sn, fz = cs, far = 4;
    if (tg) { const dx = tg.x - fl.x, dz = tg.z - fl.z, L = Math.hypot(dx, dz); if (L > 1) { fx = dx / L; fz = dz / L; far = Math.min(5, L * 0.5); } }   // le chariot reste dans l'image
    const near = 3;
    const lx = fl.x + lerp(fx * far, sn * near, e), lz = fl.z + lerp(fz * far, cs * near, e);
    return { pos, look: new THREE.Vector3(lx, gy + lerp(0.3, 1.0, e), lz), fov: lerp(60, 55, e) };
  }

  // Gros plan sur la ceinture bouclée (démonstration d'une mission, demande 262) : la caméra se place devant le poste,
  // un peu sur le côté gauche du cariste, à hauteur de poitrine, et cadre la boucle sur les hanches
  beltPose() {
    const fl = this.app.fl, g = fl.beltOn || fl.seatBelt;
    const b = new THREE.Vector3(0, 1.37, -0.85);
    if (g) { g.updateWorldMatrix(true, false); g.localToWorld(b); }
    const l = worldToLocal(fl.x, fl.z, fl.h, b.x, b.z);
    const c = localToWorld(fl.x, fl.z, fl.h, l.x + 1.05, l.z + 0.75);
    return { pos: new THREE.Vector3(c.x, b.y + 0.45, c.z), look: b, fov: 42 };
  }

  // Faire le tour : un tour complet autour du chariot, à hauteur d'homme, comme un cariste qui fait le tour
  tourPose(sh, dt) {
    const fl = this.app.fl, s = sh.s;
    const k = clamp((sh.t - 0.4) / (sh.dur - 1.2), 0, 1);
    const a = sh.a0 + TAU * ease(k);
    const r = 5.2, h = 2.1 + fl.forkY * 0.3;
    s.occT = (s.occT ?? 0) - dt;
    if (s.occT <= 0 || !s.occ) {
      s.occT = 0.1;
      s.occ = this.clear(fl, this.keyPoints(fl), a, r, h, false);
    }
    const d = damp(s, 'd', s.occ.d, 0.35, dt), hh = damp(s, 'h', h + s.occ.h, 0.35, dt);
    const B = this.bounds();
    const pos = new THREE.Vector3(clamp(fl.x + Math.sin(a) * d, B[0], B[1]), Math.min(hh, this.app.world.open ? 40 : CEIL), clamp(fl.z + Math.cos(a) * d, B[2], B[3]));
    return { pos, look: new THREE.Vector3(fl.x, 0.9 + fl.forkY * 0.3, fl.z), fov: 58 };
  }

  // Applique le plan en cours par-dessus la caméra choisie (fondu de position, d'orientation et de champ)
  applyShot(dt) {
    const sh = this.shot, app = this.app;
    if (!sh) return false;
    if (sh.kind === 'intro') { if (!app.intro) { this.shot = null; return false; } sh.t = app.intro.t; sh.dur = app.intro.dur; }
    else sh.t += dt;
    if (sh.t >= sh.dur || app.mode !== 'play') { this.shot = null; return false; }
    const wIn = sh.inT > 0 ? ease(sh.t / sh.inT) : 1;
    const wOut = sh.t > sh.dur - sh.outT ? ease((sh.dur - sh.t) / sh.outT) : 1;
    const w = Math.min(wIn, wOut);
    const pose = sh.kind === 'tour' ? this.tourPose(sh, dt) : sh.kind === 'intro' ? this.introPose(sh) : sh.kind === 'belt' ? this.beltPose() : sh.kind === 'objectif' ? this.objectifPose(sh) : this.overviewPose(sh);
    this.fadeTo(new THREE.Vector3(app.fl.x, (app.fl.y || 0) + 1.2, app.fl.z), 1.6);
    const cam = app.camera, q = this.scratch;
    q.position.copy(pose.pos); q.lookAt(pose.look);
    cam.position.lerp(pose.pos, w);
    cam.quaternion.slerp(q.quaternion, w);
    cam.fov = lerp(cam.fov, pose.fov, w);
    app.fl.driver.visible = app.fl.driver.visible || w > 0.3;
    return true;
  }

  // ------------------------------------------------------------- Étiquettes à l'écran
  // « P2 · 16 m » au-dessus de la cible (distance depuis la pointe des fourches) ; « Vous » au-dessus du
  // chariot pendant les vues d'ensemble. Cible hors de l'écran : l'étiquette reste au bord, avec une flèche.
  updateTags() {
    const app = this.app;
    if (!this.tags) {
      const hud = document.querySelector('#hud');
      if (!hud) return;
      const el = this.tags = document.createElement('div');
      el.id = 'cam-tags';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<span class="cam-tag tg"></span><span class="cam-tag me">Vous</span><span class="fork-level" hidden><b>Hauteur des fourches</b></span>';
      hud.prepend(el);
      this.tagT = el.children[0]; this.tagMe = el.children[1]; this.tagLv = el.children[2];
    }
    const fl = app.fl, cam = app.camera;
    cam.updateMatrixWorld();   // la caméra vient d'être placée (plan, vue) : projeter avec sa position de cette image
    const camId = app.camId ? app.camId() : '';
    const wide = !!(this.shot && this.shot.kind !== 'tour');
    const on = app.mode === 'play' && !(app.vr && app.vr.active) && camId !== 'fork' && (wide || app.settings.camTag !== false);
    // demande 120 : la distance affichée est celle de l'aide à l'approche (stopTarget, src/main.js)
    const tg = on ? (app.stopTarget ? app.stopTarget() : null) : null;
    const W = innerWidth, H = innerHeight;
    const place = (el, x, y, z, edge) => {
      const v = this.v.set(x, y, z).project(cam);
      const behind = v.z > 1;
      let sx = (v.x + 1) / 2 * W, sy = (1 - v.y) / 2 * H;
      if (behind) { sx = W - sx; sy = H * 0.85; }
      const out = behind || sx < 40 || sx > W - 40 || sy < 60 || sy > H - 40;
      if (out && !edge) { el.hidden = true; return; }
      el.hidden = false;
      el.classList.toggle('edge', out);
      el.dataset.dir = out ? (sx < W / 2 ? 'g' : 'd') : '';
      // l'étiquette se pose à côté des panneaux du HUD, jamais derrière
      let tx = clamp(sx, 70, W - 70);
      const vis = (e) => e && e.offsetParent !== null && getComputedStyle(e).display !== 'none';
      // écran tactile : l'étiquette reste au-dessus du poste de conduite (volant, leviers, pédales), jamais derrière
      let yMax = H - 60;
      if (document.body.classList.contains('touch')) for (const e of document.querySelectorAll('#touch .tk-left, #touch .tc')) if (vis(e)) yMax = Math.min(yMax, e.getBoundingClientRect().top - 4);
      const y1 = Math.max(110, yMax), hw = (el.offsetWidth || 120) / 2 + 8, eh = el.offsetHeight || 32;
      let ty = clamp(sy, 110, y1);
      // panneau à gauche de l'écran : l'étiquette passe à sa droite ; à droite : à sa gauche
      // (sur téléphone, la Stabilité est à gauche). Panneaux pris de l'extérieur vers le centre.
      const panels = ['#hud-steps', '#ctrl-card', '#approach', '#hud-tr', '#map-panel', '#hud-bl']
        .map((id) => document.querySelector(id)).filter(vis).map((e) => e.getBoundingClientRect());
      const hit = (r, x, y) => y > r.top && y - eh < r.bottom && x - hw < r.right && x + hw > r.left;
      for (const r of [...panels].sort((a, b) => a.left - b.left)) if (r.left + r.width / 2 < W / 2 && hit(r, tx, ty)) tx = r.right + hw;
      for (const r of [...panels].sort((a, b) => b.right - a.right)) if (r.left + r.width / 2 >= W / 2 && hit(r, tx, ty)) tx = r.left - hw;
      tx = clamp(tx, hw, W - hw);
      // pas de place entre les panneaux (téléphone) : sous le panneau le plus proche, s'il reste de la place
      if (panels.some((r) => hit(r, tx, ty))) {
        const free = (x, y) => y <= y1 && !panels.some((r) => hit(r, x, y));
        const cand = panels.map((r) => [clamp(r.left + r.width / 2, hw, W - hw), r.bottom + eh + 4]).filter(([x, y]) => free(x, y));
        const x0 = clamp(sx, 70, W - 70);   // le plus près de la cible (ou du côté de la flèche)
        if (cand.length) [tx, ty] = cand.reduce((a, b) => (Math.abs(a[0] - x0) <= Math.abs(b[0] - x0) ? a : b));
      }
      el.style.transform = `translate(${tx.toFixed(0)}px, ${ty.toFixed(0)}px) translate(-50%, -100%)`;
    };
    if (tg) {
      const d = Math.max(0, tg.d);
      // fourches engagées dans la palette : l'aide à l'approche montre l'engagement (en %), plus de distance
      // demande 237 : l'aide à l'approche affichée donne déjà le nom de la palette et sa distance : pas d'étiquette en double
      const ap = document.querySelector('#approach');
      const aid = !wide && app.aidOn && tg.p && app.aidLast && app.aidLast.p === tg.p && ap && !ap.classList.contains('hidden') && ap.offsetParent !== null;
      if ((tg.engaged && !wide) || aid) this.tagT.hidden = true;
      else {
        const txt = `${tg.label} · ${d >= 10 ? Math.round(d) : d.toFixed(1).replace('.', ',')} m`;
        if (this.tagT.textContent !== txt) this.tagT.textContent = txt;
        place(this.tagT, tg.x, tg.top + 0.9, tg.z, true);
      }
    } else this.tagT.hidden = true;
    if (on && wide) place(this.tagMe, fl.x, 3.0 + fl.forkY * 0.3, fl.z, false);
    else this.tagMe.hidden = true;
    // Vue fourches, caméra à la hauteur des fourches : ligne d'horizon = hauteur du dessous des fourches
    const lv = app.mode === 'play' && camId === 'fork' && !this.shot && !(app.vr && app.vr.active) && this.fv && this.fv.level;
    if (lv) {
      const d = cam.getWorldDirection(this.v);
      d.y = 0; d.normalize().multiplyScalar(60).add(cam.position);
      d.project(cam);
      const y = (1 - d.y) / 2 * H;
      this.tagLv.hidden = !(y > 40 && y < H - 40);
      this.tagLv.style.transform = `translateY(${y.toFixed(0)}px)`;
      const A = app.freeArea ? app.freeArea(0) : null;
      if (A) this.tagLv.firstChild.style.left = `${Math.max(8, A.cx - A.fw * W / 2 + 12).toFixed(0)}px`;
    } else this.tagLv.hidden = true;
  }

  // ------------------------------------------------------------- Démonstrations : cadrage du film
  // La caméra prévue par la démonstration donne la position (et le mouvement) ; ici on choisit la direction
  // du regard et le champ (zoom) pour que le sujet (points pts : le chariot entier, l'élément visé par
  // l'arrêt sur image, le piéton, la charge tombée) soit au centre de la zone libre du film (Z : entre le
  // tableau Équilibre, la barre du bas et les bords, en pixels du film) et en occupe une bonne part (fill).
  // Sujet trop grand pour le champ le plus large : la caméra recule (sans sortir du bâtiment).
  // Mouvements amortis ; snap : mise en place immédiate (changement de plan).
  frameDemo(cam, pts, Z, dt, snap, fill = 0.8) {
    const s = this.df || (this.df = { d: new THREE.Vector3(0, 0, -1), t: 0.5, s: 1 });
    const W = Z.W, H = Z.H, aspect = W / H;
    const zw = Math.max(0.2, (Z.r - Z.l) / W), zh = Math.max(0.2, (Z.b - Z.t) / H);
    const TMIN = Math.tan(9 * Math.PI / 180), TMAX = Math.tan(36 * Math.PI / 180);
    const C = new THREE.Vector3();
    for (const p of pts) C.add(p);
    C.multiplyScalar(1 / pts.length);
    const Y = new THREE.Vector3(0, 1, 0), r = new THREE.Vector3(), u = new THREE.Vector3(), rel = new THREE.Vector3();
    // direction qui centre le sujet, et tangente du demi-champ vertical nécessaire, vus de P
    const solve = (P) => {
      const f = C.clone().sub(P).normalize();
      let ex = 0, ey = 0;
      for (let it = 0; it < 5; it++) {
        r.crossVectors(f, Y).normalize(); u.crossVectors(r, f);
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (const p of pts) {
          rel.subVectors(p, P);
          const z = Math.max(0.3, rel.dot(f));
          const x = rel.dot(r) / z, y = rel.dot(u) / z;
          x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        }
        ex = (x1 - x0) / 2; ey = (y1 - y0) / 2;
        f.addScaledVector(r, (x0 + x1) / 2).addScaledVector(u, (y0 + y1) / 2).normalize();
      }
      return { f, t: Math.max(ey / (zh * fill), ex / (aspect * zw * fill)) };
    };
    const P0 = cam.position.clone();
    const inside = Math.abs(P0.x) <= 29.05 && P0.z >= -19.35 && P0.z <= 13.35;
    const k = snap ? 1 : Math.min(1, dt * 3);
    // trop près : reculer dans l'axe caméra → sujet
    const need = Math.max(1, solve(P0).t / TMAX);
    s.s += (need - s.s) * k;
    const P = C.clone().add(P0.clone().sub(C).multiplyScalar(s.s));
    if (inside) { P.x = clamp(P.x, -29, 29); P.z = clamp(P.z, -19.3, 13.3); }
    // caméra dans la remorque à quai (film « Remorque retenue ») : elle recule sans traverser les parois (le champ s'élargit)
    const w = this.app.world, rear = w && w.trailerRearZ && w.dock && w.dock.trailer ? w.trailerRearZ() : null;
    if (rear !== null && P0.z < rear && P0.z > rear - DOCK.trailerLen && P0.x > DOCK.inX0 && P0.x < DOCK.inX1) {
      P.x = clamp(P.x, DOCK.inX0 + 0.1, DOCK.inX1 - 0.1); P.z = clamp(P.z, rear - DOCK.trailerLen + 0.15, rear);
      P.y = Math.min(P.y, DOCK.roof - 0.15);
    }
    P.y = clamp(P.y, 0.6, CEIL + 1.5);
    const { f, t } = solve(P);
    if (snap) s.d.copy(f); else s.d.lerp(f, k).normalize();
    s.t += (clamp(t, TMIN, TMAX) - s.t) * k;
    if (snap) s.t = clamp(t, TMIN, TMAX);
    cam.position.copy(P);
    cam.lookAt(P.clone().add(s.d));
    cam.fov = 2 * Math.atan(s.t) * 180 / Math.PI;
    // centre optique au centre de la zone libre
    cam.setViewOffset(W, H, W / 2 - (Z.l + Z.r) / 2, H / 2 - (Z.t + Z.b) / 2, W, H);
    cam.updateProjectionMatrix();
  }
}
