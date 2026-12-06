// Caméra « Accompagnée » et plans de situation (simulateur de conduite).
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
// - Un palettier ou un mur cache le chariot : la caméra tourne un peu, ou se rapproche et monte.
// - Jamais au-dessus des luminaires du plafond, jamais hors des murs.
// - Mouvements amortis sans dépassement (amortissement critique) : pas de secousse.
// - Glisser (souris ou un doigt sur la vue 3D) : tourner autour du chariot ; molette ou pincer : zoom.
//   Sans geste pendant 4 s, la caméra revient derrière le chariot.
// Plans : présentation au départ (vue du haut du chariot et de la cible, puis la caméra se place),
// « Où suis-je ? » (vue d'ensemble du chariot et de la cible), « Faire le tour » (un tour complet du chariot).
import * as THREE from 'three';
import { RACK } from './world.js';
import { localToWorld, worldToLocal, clamp, lerp } from './geom.js';

const TAU = Math.PI * 2;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const FORK_TIP = 1.6;          // pointe des fourches, en avant du centre du chariot (m)
const SIDE = 1.25;             // vue de travail : angle depuis l'arrière (≈ 70°, presque de côté)
const CEIL = 5.8;              // sous les luminaires (6,15 m) de l'entrepôt
const IDLE_RETURN = 4;         // s sans geste avant le retour derrière le chariot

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

  zoomBy(f) { this.zoom = clamp(this.zoom * f, 0.5, 2.3); this.s.occT = 0; }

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

  // ------------------------------------------------------------- Vue Accompagnée
  chase(dt, back) {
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

  // ------------------------------------------------------------- Vue Caméraman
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
  //   l'autre côté ou monte un peu.
  operator(dt) {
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
    // ce qui se passe : marche arrière, travail des fourches
    s.revT = fl.v < -0.15 ? 1 : fl.v > 0.15 ? 0 : (s.revT ?? 0);
    const I = app.lastInp;
    const forkNow = !!(I && (Math.abs(I.lift || 0) > 0.05 || Math.abs(I.tilt || 0) > 0.05 || Math.abs(I.spread || 0) > 0.05));
    if (forkNow) s.forkT = 2.5;
    else s.forkT = Math.abs(fl.v) > 0.3 ? 0 : Math.max(0, (s.forkT || 0) - dt);   // le chariot repart : fin du plan des fourches
    const W = this.work();
    let wkT = Math.max(W.w, s.forkT > 0 ? 1 : 0) * (1 - clamp((Math.abs(fl.v) - 1.5) / 1.0, 0, 1));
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
    const aWork = side * 1.95;            // côté avant : fourches, palette et mât de profil, un peu de face
    let a = lerp(lerp(aDrive, aRev, rev), aWork, wk);
    // le caméraman marche autour du chariot : amorti, et vitesse limitée (≈ 1 rad/s)
    const aS = s.a ?? a, aD = damp(s, 'aD', a, 1.0, dt);
    s.a = aS + clamp(aD - aS, -1.0 * dt, 1.0 * dt);
    // distance, hauteur et point regardé
    let dist = lerp(lerp(5.6 + spd * 1.4, 6.2, rev), 4.3, wk) * this.zoom;
    let hgt = lerp(lerp(2.5 + spd * 0.5 + fl.forkY * 0.3, 3.8 + fl.forkY * 0.3, rev), clamp(focus.y + 1.1, 1.7, CEIL), wk);
    const ahead = localToWorld(fl.x, fl.z, fl.h, 0, 1.8 + spd * 1.3), behind = localToWorld(fl.x, fl.z, fl.h, 0, -2.4 - spd * 1.2);
    let lx = lerp(lerp(ahead.x, behind.x, rev), focus.x, wk) - fl.x;
    let lz = lerp(lerp(ahead.z, behind.z, rev), focus.z, wk) - fl.z;
    let ly = lerp(lerp(0.8 + fl.forkY * 0.4, 0.6, rev), focus.y, wk);
    // centre de la ronde : le chariot, ou les fourches quand elles travaillent
    const cx = lerp(fl.x, (fl.x + focus.x) / 2, wk), cz = lerp(fl.z, (fl.z + focus.z) / 2, wk);
    let yaw = fl.h + Math.PI + s.a + u.yaw;
    hgt = Math.max(0.9, hgt + u.pitch * dist * 0.7);
    // obstacles entre la caméra et le chariot : 6 contrôles par seconde, réponse amortie
    s.occT = (s.occT ?? 0) - dt;
    const ctr = { x: cx, z: cz };
    if (s.occT <= 0 || !s.occ) {
      s.occT = 0.16;
      s.occ = this.clear(ctr, this.keyPoints(fl), yaw, dist, hgt, u.idle > IDLE_RETURN, s.occ ? s.occ.dy : 0);
    }
    yaw += damp(s, 'oy', s.occ.dy, 0.6, dt);
    const dS = damp(s, 'd', Math.min(dist, s.occ.d), 0.5, dt);
    let hS = damp(s, 'h', hgt + s.occ.h, 0.6, dt);
    if (!open) hS = Math.min(hS, CEIL);
    const B = this.bounds();
    const ox = damp(s, 'cx', cx - fl.x, 0.6, dt), oz = damp(s, 'cz', cz - fl.z, 0.6, dt);
    cam.position.set(clamp(fl.x + ox + Math.sin(yaw) * dS, B[0], B[1]), Math.max(0.7, hS), clamp(fl.z + oz + Math.cos(yaw) * dS, B[2], B[3]));
    const qx = damp(s, 'lx', lx, 0.35, dt), qy = damp(s, 'ly', ly, 0.35, dt), qz = damp(s, 'lz', lz, 0.35, dt);
    cam.lookAt(fl.x + qx, qy, fl.z + qz);
    cam.fov = 55;
    app.camSnap = false;
  }

  // ------------------------------------------------------------- Vue Caméraman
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
  //   l'autre côté ou monte un peu.
  operator(dt) {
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
    // ce qui se passe : marche arrière, travail des fourches
    s.revT = fl.v < -0.15 ? 1 : fl.v > 0.15 ? 0 : (s.revT ?? 0);
    const I = app.lastInp;
    if (I && (Math.abs(I.lift || 0) > 0.05 || Math.abs(I.tilt || 0) > 0.05 || Math.abs(I.spread || 0) > 0.05)) s.forkT = 2.5;
    else s.forkT = Math.max(0, (s.forkT || 0) - dt);
    const W = this.work();
    let wkT = Math.max(W.w, s.forkT > 0 ? 1 : 0) * (1 - clamp((Math.abs(fl.v) - 1.5) / 1.0, 0, 1));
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
    const aWork = side * 1.95;            // côté avant : fourches, palette et mât de profil, un peu de face
    let a = lerp(lerp(aDrive, aRev, rev), aWork, wk);
    // le caméraman marche autour du chariot : amorti, et vitesse limitée (≈ 1 rad/s)
    const aS = s.a ?? a, aD = damp(s, 'aD', a, 1.0, dt);
    s.a = aS + clamp(aD - aS, -1.0 * dt, 1.0 * dt);
    // distance, hauteur et point regardé
    let dist = lerp(lerp(5.6 + spd * 1.4, 6.2, rev), 4.3, wk) * this.zoom;
    let hgt = lerp(lerp(2.5 + spd * 0.5 + fl.forkY * 0.3, 3.3, rev), clamp(focus.y + 1.1, 1.7, CEIL), wk);
    const ahead = localToWorld(fl.x, fl.z, fl.h, 0, 1.8 + spd * 1.3), behind = localToWorld(fl.x, fl.z, fl.h, 0, -2.4 - spd * 1.2);
    let lx = lerp(lerp(ahead.x, behind.x, rev), focus.x, wk) - fl.x;
    let lz = lerp(lerp(ahead.z, behind.z, rev), focus.z, wk) - fl.z;
    let ly = lerp(lerp(0.8 + fl.forkY * 0.4, 0.6, rev), focus.y, wk);
    // centre de la ronde : le chariot, ou les fourches quand elles travaillent
    const cx = lerp(fl.x, (fl.x + focus.x) / 2, wk), cz = lerp(fl.z, (fl.z + focus.z) / 2, wk);
    let yaw = fl.h + Math.PI + s.a + u.yaw;
    hgt = Math.max(0.9, hgt + u.pitch * dist * 0.7);
    // obstacles entre la caméra et le chariot : 6 contrôles par seconde, réponse amortie
    s.occT = (s.occT ?? 0) - dt;
    const ctr = { x: cx, z: cz };
    if (s.occT <= 0 || !s.occ) {
      s.occT = 0.16;
      s.occ = this.clear(ctr, this.keyPoints(fl), yaw, dist, hgt, u.idle > IDLE_RETURN, s.occ ? s.occ.dy : 0);
    }
    yaw += damp(s, 'oy', s.occ.dy, 0.6, dt);
    const dS = damp(s, 'd', Math.min(dist, s.occ.d), 0.5, dt);
    let hS = damp(s, 'h', hgt + s.occ.h, 0.6, dt);
    if (!open) hS = Math.min(hS, CEIL);
    const B = this.bounds();
    const ox = damp(s, 'cx', cx - fl.x, 0.6, dt), oz = damp(s, 'cz', cz - fl.z, 0.6, dt);
    cam.position.set(clamp(fl.x + ox + Math.sin(yaw) * dS, B[0], B[1]), Math.max(0.7, hS), clamp(fl.z + oz + Math.cos(yaw) * dS, B[2], B[3]));
    const qx = damp(s, 'lx', lx, 0.35, dt), qy = damp(s, 'ly', ly, 0.35, dt), qz = damp(s, 'lz', lz, 0.35, dt);
    cam.lookAt(fl.x + qx, qy, fl.z + qz);
    cam.fov = 55;
    app.camSnap = false;
  }

  // ------------------------------------------------------------- Vue Caméraman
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
  //   l'autre côté ou monte un peu.
  operator(dt) {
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
    // ce qui se passe : marche arrière, travail des fourches
    s.revT = fl.v < -0.15 ? 1 : fl.v > 0.15 ? 0 : (s.revT ?? 0);
    const I = app.lastInp;
    if (I && (Math.abs(I.lift || 0) > 0.05 || Math.abs(I.tilt || 0) > 0.05 || Math.abs(I.spread || 0) > 0.05)) s.forkT = 2.5;
    else s.forkT = Math.max(0, (s.forkT || 0) - dt);
    const W = this.work();
    let wkT = Math.max(W.w, s.forkT > 0 ? 1 : 0) * (1 - clamp((Math.abs(fl.v) - 1.5) / 1.0, 0, 1));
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
    const aWork = side * 1.95;            // côté avant : fourches, palette et mât de profil, un peu de face
    let a = lerp(lerp(aDrive, aRev, rev), aWork, wk);
    // le caméraman marche autour du chariot : amorti, et vitesse limitée (≈ 1 rad/s)
    const aS = s.a ?? a, aD = damp(s, 'aD', a, 1.0, dt);
    s.a = aS + clamp(aD - aS, -1.0 * dt, 1.0 * dt);
    // distance, hauteur et point regardé
    let dist = lerp(lerp(5.6 + spd * 1.4, 6.2, rev), 4.3, wk) * this.zoom;
    let hgt = lerp(lerp(2.5 + spd * 0.5 + fl.forkY * 0.3, 3.3, rev), clamp(focus.y + 1.1, 1.7, CEIL), wk);
    const ahead = localToWorld(fl.x, fl.z, fl.h, 0, 1.8 + spd * 1.3), behind = localToWorld(fl.x, fl.z, fl.h, 0, -2.4 - spd * 1.2);
    let lx = lerp(lerp(ahead.x, behind.x, rev), focus.x, wk) - fl.x;
    let lz = lerp(lerp(ahead.z, behind.z, rev), focus.z, wk) - fl.z;
    let ly = lerp(lerp(0.8 + fl.forkY * 0.4, 0.6, rev), focus.y, wk);
    // centre de la ronde : le chariot, ou les fourches quand elles travaillent
    const cx = lerp(fl.x, (fl.x + focus.x) / 2, wk), cz = lerp(fl.z, (fl.z + focus.z) / 2, wk);
    let yaw = fl.h + Math.PI + s.a + u.yaw;
    hgt = Math.max(0.9, hgt + u.pitch * dist * 0.7);
    // obstacles entre la caméra et le chariot : 6 contrôles par seconde, réponse amortie
    s.occT = (s.occT ?? 0) - dt;
    const ctr = { x: cx, z: cz };
    if (s.occT <= 0 || !s.occ) {
      s.occT = 0.16;
      s.occ = this.clear(ctr, this.keyPoints(fl), yaw, dist, hgt, u.idle > IDLE_RETURN, s.occ ? s.occ.dy : 0);
    }
    yaw += damp(s, 'oy', s.occ.dy, 0.6, dt);
    const dS = damp(s, 'd', Math.min(dist, s.occ.d), 0.5, dt);
    let hS = damp(s, 'h', hgt + s.occ.h, 0.6, dt);
    if (!open) hS = Math.min(hS, CEIL);
    const B = this.bounds();
    const ox = damp(s, 'cx', cx - fl.x, 0.6, dt), oz = damp(s, 'cz', cz - fl.z, 0.6, dt);
    const qx = damp(s, 'lx', lx, 0.35, dt), qy = damp(s, 'ly', ly, 0.35, dt), qz = damp(s, 'lz', lz, 0.35, dt);
    // fourches au travail : le caméraman se tasse d'environ 60 cm (2 pi) vers sa droite, en regardant toujours
    // les fourches : le montant du palettier ne cache plus la lisse où l'on dépose
    let px = fl.x + ox + Math.sin(yaw) * dS, pz = fl.z + oz + Math.cos(yaw) * dS;
    const vx = fl.x + qx - px, vz = fl.z + qz - pz, vl = Math.hypot(vx, vz) || 1, sh = 0.6 * wk;
    px += (-vz / vl) * sh; pz += (vx / vl) * sh;
    cam.position.set(clamp(px, B[0], B[1]), Math.max(0.7, hS), clamp(pz, B[2], B[3]));
    cam.lookAt(fl.x + qx, qy, fl.z + qz);
    cam.fov = 55;
    app.camSnap = false;
  }

  // ------------------------------------------------------------- Vues d'observateur
  // Côté gauche, Côté droit, Fourches (de côté) et Vue d'ensemble : une personne regarde la scène, à pied
  // ou en hauteur. L'orientation de la vue est fixée (cap et plongée) ; la distance et le point visé sont
  // calculés pour que le chariot, ses fourches et la cible tiennent dans la zone libre de l'écran (entre les
  // panneaux), les roues près du bas de cette zone. Mouvements amortis, sans dépassement.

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
      const fy = gy + fl.forkY;
      // observateur debout (yeux à ≈ 1,75 m, 6 pi) à ≈ 4 m : il regarde les fourches d'en haut quand elles
      // sont basses ; fourches levées plus haut que ses yeux : regard presque à l'horizontale
      pitch = -clamp(Math.atan2(gy + 1.75 - fy, 4), 0.1, 0.5);
      pts.length = 0;
      // tablier, pointes des fourches et avant du chariot (mât, garde au toit)
      pts.push(tip(0.3, fy - 0.1), tip(0.3, fy + 0.5), tip(1.7, fy - 0.15), tip(1.7, fy + 0.3));
      // cible proche : face de la palette ou de la lisse, à sa hauteur
      const W = this.work();
      if (W.focus && Math.hypot(W.focus.x - fl.x, W.focus.z - fl.z) < 5) pts.push(new THREE.Vector3(W.focus.x, W.focus.y - 0.25, W.focus.z), new THREE.Vector3(W.focus.x, W.focus.y + 0.35, W.focus.z));
      else pts.push(tip(3.0, fy), tip(3.0, fy + 0.4));
      if (tg && tgL.z > 0 && tgD < 4.5) pts.push(new THREE.Vector3(tg.x, tg.y, tg.z));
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
    if (id !== 'over') {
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
    const P = F.T.clone().addScaledVector(F.f, -F.D);
    const B = this.bounds();
    P.x = clamp(P.x, B[0], B[1]); P.z = clamp(P.z, B[2], B[3]);
    P.y = Math.max(0.5, P.y);
    if (!open && id !== 'over') P.y = Math.min(P.y, CEIL);
    // amortissement : position et point visé, relatifs au chariot (pas de retard dû au déplacement)
    const k = (v, key, t) => damp(s, key, v, t, dt);
    const tm = id === 'fork' ? 0.35 : 0.5;
    const px = k(P.x - fl.x, 'px', tm), py = k(P.y, 'py', tm), pz = k(P.z - fl.z, 'pz', tm);
    const lx = k(F.T.x - fl.x, 'lx', tm * 0.7), ly = k(F.T.y, 'ly', tm * 0.7), lz = k(F.T.z - fl.z, 'lz', tm * 0.7);
    cam.position.set(fl.x + px, py, fl.z + pz);
    cam.lookAt(fl.x + lx, ly, fl.z + lz);
    cam.fov = fov;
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
    const dur = kind === 'intro' ? (app.intro ? app.intro.dur : 3.2) : kind === 'tour' ? 9 : 4.5;
    this.shot = { kind, t: 0, dur, inT: kind === 'intro' ? 0 : 0.9, outT: kind === 'intro' ? 1.3 : 0.9, a0: fl.h + Math.PI + this.user.yaw, s: {} };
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
    const pose = sh.kind === 'tour' ? this.tourPose(sh, dt) : this.overviewPose(sh);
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
      el.innerHTML = '<span class="cam-tag tg"></span><span class="cam-tag me">Vous</span>';
      hud.prepend(el);
      this.tagT = el.firstChild; this.tagMe = el.lastChild;
    }
    const fl = app.fl, cam = app.camera;
    const camId = app.camId ? app.camId() : '';
    const wide = !!(this.shot && this.shot.kind !== 'tour');
    const on = app.mode === 'play' && !(app.vr && app.vr.active) && camId !== 'fork' && (wide || app.settings.camTag !== false);
    const tg = on ? this.target() : null;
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
      el.style.transform = `translate(${clamp(sx, 70, W - 70).toFixed(0)}px, ${clamp(sy, 110, H - 60).toFixed(0)}px) translate(-50%, -100%)`;
    };
    if (tg) {
      const tip = localToWorld(fl.x, fl.z, fl.h, 0, FORK_TIP);
      // palette : distance jusqu'à sa face (comme l'aide à l'approche)
      const d = Math.max(0, Math.hypot(tg.x - tip.x, tg.z - tip.z) - (tg.face || 0));
      if (d < 0.3 && !wide) this.tagT.hidden = true;
      else {
        const txt = `${tg.label} · ${d >= 10 ? Math.round(d) : d.toFixed(1).replace('.', ',')} m`;
        if (this.tagT.textContent !== txt) this.tagT.textContent = txt;
        place(this.tagT, tg.x, tg.top + 0.9, tg.z, true);
      }
    } else this.tagT.hidden = true;
    if (on && wide) place(this.tagMe, fl.x, 3.0 + fl.forkY * 0.3, fl.z, false);
    else this.tagMe.hidden = true;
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
