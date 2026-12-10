import * as THREE from 'three';
import { SPEC } from './forklift.js';
import { PALLET, RACK, bayInfo } from './world.js';
import { localToWorld, worldToLocal } from './geom.js';
import { Router } from './route.js';

// Guidage au sol : bande semi-transparente, avec des chevrons qui défilent, du chariot vers la
// prochaine destination de l'étape (la même que « Prochaine étape » sur le plan).
// Prise ou dépose d'une palette (au sol ou au paletier) : la bande finit par une approche droite
// dans l'axe des ouvertures, avec une ligne d'alignement à 2,5 m de la palette. Couleur :
// bleu = en route, vert = aligné, jaune = presque, orange = à corriger. Près de la palette,
// une consigne simple dit dans quel sens tourner le volant (#guide-hint).
// Une seule géométrie, réutilisée à chaque image (pas d'allocation dans la boucle).

const N = 56;                 // points de la bande
const WIDTH = 0.4;            // largeur de la bande (un ruban translucide, pas une allée)
const ALIGN_D = 2.5;          // ligne d'alignement : distance devant la face de la palette (m)
const COL = { route: 0x00b8d4, ok: 0x2ecc71, near: 0xf5c400, bad: 0xff7a1a };
const deg = Math.PI / 180;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function chevronTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  // bande blanche translucide, bords plus marqués, chevron plein qui pointe vers le haut (sens de la marche)
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(0, 0, 64, 128);
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(0, 0, 5, 128); g.fillRect(59, 0, 5, 128);
  g.beginPath(); g.moveTo(32, 18); g.lineTo(58, 56); g.lineTo(44, 56); g.lineTo(32, 38); g.lineTo(20, 56); g.lineTo(6, 56); g.closePath();
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class FloorGuide {
  constructor(scene) {
    this.scene = scene;
    this.tex = chevronTexture();
    const pos = new Float32Array(N * 2 * 3), uv = new Float32Array(N * 2 * 2), idx = [];
    for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2).setUsage(THREE.DynamicDrawUsage));
    geo.setIndex(idx);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, color: COL.route, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.band = new THREE.Mesh(geo, this.mat);
    this.band.frustumCulled = false;
    this.band.renderOrder = 3;
    // ligne d'alignement (barre en travers de l'axe d'approche) et ligne d'arrêt devant la palette
    const barGeo = new THREE.PlaneGeometry(1, 1); barGeo.rotateX(-Math.PI / 2);
    this.barMat = new THREE.MeshBasicMaterial({ color: COL.route, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    this.bar = new THREE.Mesh(barGeo, this.barMat);
    this.bar.scale.set(1.2, 1, 0.07);
    this.bar.renderOrder = 4;
    this.group = new THREE.Group();
    this.group.add(this.band, this.bar);
    this.group.visible = false;
    scene.add(this.group);
    // points de la courbe (réutilisés)
    this.px = new Float32Array(N); this.pz = new Float32Array(N);
    this.scroll = 0;
    this.state = 'route';
    this.hint = '';
  }

  hide() { this.group.visible = false; this.hint = ''; this.state = 'route'; this.pathOk = false; }

  // Cible : palette posée (axe des ouvertures), emplacement du paletier (face d'entrée) ou simple point
  target(dest, world, fl) {
    for (const p of world.pallets) {
      if (p.carried || p.falling || p.fallen) continue;
      if (Math.abs(p.x - dest.x) < 0.05 && Math.abs(p.z - dest.z) < 0.05) {
        // les fourches entrent selon l'axe z local de la palette, par la face la plus proche du chariot
        let ux = Math.sin(p.h), uz = Math.cos(p.h);
        // palettes de la rangée du sud (z ≈ −10,5) : prise toujours par le nord (le côté sud est près du mur
        // et des colonnes) ; ailleurs, par la face la plus proche du chariot
        const south = p.baseY < 0.05 && Math.abs(p.z + 10.5) < 0.4 && Math.abs(uz) > 0.9;
        if (south ? uz > 0 : ux * (p.x - fl.x) + uz * (p.z - fl.z) < 0) { ux = -ux; uz = -uz; }
        return { kind: 'pallet', x: p.x, z: p.z, ux, uz, half: PALLET.D / 2, ref: p };
      }
    }
    // emplacement décrit par l'exercice (palettier ou camion du terrain d'essai) : axe d'approche (ux, uz)
    if (dest.ux !== undefined) return { kind: 'bay', x: dest.x, z: dest.z, ux: dest.ux, uz: dest.uz, half: dest.half || 0.55 };
    for (const [k, r] of Object.entries(RACK.rows)) {
      const zc = bayInfo(k, 0, 0).z;
      if (Math.abs(dest.z - zc) < 0.05 && dest.x > RACK.x0 && dest.x < RACK.x0 + RACK.bays * RACK.bayW) {
        return { kind: 'bay', x: dest.x, z: zc, ux: Math.sin(r.face), uz: Math.cos(r.face), half: Math.abs(zc - r.zFront) };
      }
    }
    return { kind: 'point', x: dest.x, z: dest.z };
  }

  update(dt, fl, dest, world) {
    if (!fl || !dest || fl.tipping) { this.hide(); return; }
    const T = this.target(dest, world, fl);
    // La bande au sol est affichée à toute distance : en cherchant la ligne dans le décor, le conducteur
    // sait par où passer (itinéraire par les allées, calculé plus bas)
    const fx = Math.sin(fl.h), fz = Math.cos(fl.h);
    const tipZ = SPEC.forkHeelZ + SPEC.forkLen;
    const tip = localToWorld(fl.x, fl.z, fl.h, 0, tipZ);
    let state = 'route', hint = '';
    // points de contrôle d'une courbe de Bézier cubique : départ (s0, tangente t0), arrivée (e, tangente t1)
    let sx, sz, t0x, t0z, ex, ez, t1x, t1z, axial = false;
    let straight = 0;     // longueur du segment droit final (approche dans l'axe), en plus de la courbe
    if (T.kind === 'point') {
      const ahead = fx * (T.x - fl.x) + fz * (T.z - fl.z);
      const d = Math.hypot(T.x - fl.x, T.z - fl.z);
      if (d < 2.2) { this.hide(); return; }
      if (ahead < 0) {
        // destination derrière : la bande part de l'arrière du chariot (proche : marche arrière ;
        // loin : demi-tour, la bande va directement vers la destination)
        const rear = localToWorld(fl.x, fl.z, fl.h, 0, -SPEC.wheelbase - 0.9);
        sx = rear.x; sz = rear.z;
        if (d < 9) { t0x = -fx; t0z = -fz; } else { const l = Math.hypot(T.x - sx, T.z - sz) || 1; t0x = (T.x - sx) / l; t0z = (T.z - sz) / l; }
      } else { sx = tip.x; sz = tip.z; t0x = fx; t0z = fz; }
      ex = T.x; ez = T.z;
      const L = Math.hypot(ex - sx, ez - sz) || 1;
      t1x = (ex - sx) / L; t1z = (ez - sz) / L;
    } else {
      axial = true;
      // face d'entrée et ligne d'alignement, sur l'axe d'approche
      const faceX = T.x - T.ux * T.half, faceZ = T.z - T.uz * T.half;
      const ax = faceX - T.ux * ALIGN_D, az = faceZ - T.uz * ALIGN_D;
      // position du bout des fourches le long de l'axe (négatif = avant la ligne d'alignement)
      const along = (tip.x - faceX) * T.ux + (tip.z - faceZ) * T.uz;
      // écart latéral du chariot (axe des fourches) et écart d'angle par rapport à l'axe d'approche
      const lat = (fl.x - T.x) * T.uz - (fl.z - T.z) * T.ux;
      const ang = wrap(fl.h - Math.atan2(T.ux, T.uz));
      const dist = Math.hypot(T.x - fl.x, T.z - fl.z);
      if (along > -ALIGN_D - 0.6 && along < 0.2 && Math.abs(ang) < 35 * deg) {
        // phase d'approche : bande droite du bout des fourches jusqu'à la face, dans l'axe de la palette
        sx = tip.x; sz = tip.z; t0x = fx; t0z = fz;
        ex = faceX; ez = faceZ; t1x = T.ux; t1z = T.uz;
      } else {
        sx = tip.x; sz = tip.z; t0x = fx; t0z = fz;
        ex = ax; ez = az; t1x = T.ux; t1z = T.uz;
        straight = ALIGN_D;
      }
      if (along > 0.2 && Math.abs(lat) < 0.35) { this.hide(); return; }   // fourches déjà sous la palette
      if (dist < 9) {
        // même règle que l'aide à l'approche (main.js, ALIGN_TOL) : vert ≤ 6 cm et ≤ 3°, orange ≤ 12 cm et ≤ 7°
        state = Math.abs(ang) <= 3 * deg && Math.abs(lat) <= 0.06 ? 'ok' : Math.abs(ang) <= 7 * deg && Math.abs(lat) <= 0.12 ? 'near' : 'bad';
        // consigne du volant : poursuite pure vers un point de l'axe d'approche (prolongé dans la palette),
        // 2,5 m devant la projection du chariot sur cet axe (essieu avant = repère) : le chariot rejoint l'axe
        const s0 = (fl.x - faceX) * T.ux + (fl.z - faceZ) * T.uz;
        const look = s0 + 2.5;
        const lx = faceX + T.ux * look, lz = faceZ + T.uz * look;
        const loc = worldToLocal(fl.x, fl.z, fl.h, lx, lz);
        const Ld = Math.max(0.8, Math.hypot(loc.x, loc.z));
        const alpha = loc.z >= 0 ? Math.atan2(loc.x, loc.z) : Math.atan2(loc.x, -loc.z);
        const want = Math.max(-SPEC.maxSteer, Math.min(SPEC.maxSteer, Math.atan(2 * SPEC.wheelbase * Math.sin(alpha) / Ld)));
        const diff = want - (fl.steer || 0);
        if (state === 'ok') hint = '✔ Aligné : avancez lentement, tout droit.';
        else if (Math.abs(diff) < 0.06) hint = 'Gardez le volant dans cette position.';
        else hint = diff > 0 ? '↶ Tournez le volant vers la gauche.' : '↷ Tournez le volant vers la droite.';
        // « Reculez » seulement près de la face (≤ 1 m) et si les fourches n'entreront pas (> 13 cm ou > 7,5°)
        if (state !== 'ok' && along > -1.0 && along < 0.3 && (Math.abs(lat) > 0.13 || Math.abs(ang) > 7.5 * deg)) hint = 'Reculez, puis réalignez-vous sur la ligne.';
        // chariot pas prêt à rouler (moteur arrêté, frein de stationnement serré) : aucune consigne d'approche
        if (!fl.engineOn || fl.parkBrake) hint = '';
      }
    }
    // Trajet long : itinéraire par les allées (A*), qui contourne palettiers, murs et palettes et traverse
    // l'allée piétonne à angle droit. Trajet court, ou terrain d'essai (grille propre à l'entrepôt) : courbe de Bézier.
    const route = !world.open && Math.hypot(ex - sx, ez - sz) > 3.5 ? this.route(sx, sz, ex, ez, T, world, dt) : null;
    if (route) {
      if (straight > 0) route.push([ex + t1x * straight, ez + t1z * straight]);
      this.resample(route);
    } else this.bezier(sx, sz, t0x, t0z, ex, ez, t1x, t1z, straight);
    this.draw(dt, dest, world, state, hint, axial, straight, ex, ez, t1x, t1z);
  }

  // Itinéraire mis en cache : recalculé quand la destination change, quand le chariot s'écarte du trajet
  // (plus de 1,2 m) ou au plus toutes les 2 s ; la partie déjà parcourue est retirée.
  route(sx, sz, ex, ez, T, world, dt) {
    this.router = this.router || new Router(world);
    const R = this.rt;
    this.rtAge = (this.rtAge || 0) + dt;
    const key = `${ex.toFixed(1)},${ez.toFixed(1)}`;
    let near = -1, nd = 1e9;
    if (R && R.key === key) R.pts.forEach((p, i) => { const d = Math.hypot(p[0] - sx, p[1] - sz); if (d < nd) { nd = d; near = i; } });
    if (R && R.fail) { if (R.key === key && this.rtAge < 1) return null; }
    else if (R && R.key === key && nd <= 1.2 && !(this.rtAge > 2 && nd > 0.4)) return [[sx, sz], ...R.pts.slice(near + 1)];
    {
      const pts = this.router.plan(sx, sz, ex, ez, [T.ref, world.pallets.find((p) => p.carried)].filter(Boolean));
      this.rtAge = 0;
      this.rt = pts ? { key, pts } : { key, fail: true };
      return pts ? pts.slice() : null;
    }
  }

  // points de la bande, répartis à égale distance le long d'une ligne brisée
  resample(pts) {
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = cum[cum.length - 1] || 1;
    let k = 0;
    for (let i = 0; i < N; i++) {
      const s = L * i / (N - 1);
      while (k < pts.length - 2 && cum[k + 1] < s) k++;
      const seg = cum[k + 1] - cum[k] || 1, t = Math.min(1, Math.max(0, (s - cum[k]) / seg));
      this.px[i] = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t;
      this.pz[i] = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t;
    }
  }

  bezier(sx, sz, t0x, t0z, ex, ez, t1x, t1z, straight) {
    // courbe de Bézier : longueur des tangentes proportionnelle à la distance
    const D = Math.hypot(ex - sx, ez - sz);
    const k = Math.max(0.4, Math.min(5, D * 0.42));
    const c1x = sx + t0x * k, c1z = sz + t0z * k, c2x = ex - t1x * k, c2z = ez - t1z * k;
    const nCurve = straight > 0 ? N - 8 : N;
    for (let i = 0; i < nCurve; i++) {
      const t = i / (nCurve - 1), u = 1 - t;
      const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      this.px[i] = a * sx + b * c1x + c * c2x + d * ex;
      this.pz[i] = a * sz + b * c1z + c * c2z + d * ez;
    }
    for (let i = nCurve; i < N; i++) {
      const s = straight * (i - nCurve + 1) / (N - nCurve);
      this.px[i] = ex + t1x * s; this.pz[i] = ez + t1z * s;
    }
  }

  draw(dt, dest, world, state, hint, axial, straight, ex, ez, t1x, t1z) {
    // bande : deux bords, v en mètres parcourus (chevrons à espacement constant)
    const pos = this.band.geometry.attributes.position.array, uv = this.band.geometry.attributes.uv.array;
    let run = 0;
    for (let i = 0; i < N; i++) {
      const j0 = Math.max(0, i - 1), j1 = Math.min(N - 1, i + 1);
      let dx = this.px[j1] - this.px[j0], dz = this.pz[j1] - this.pz[j0];
      const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      if (i > 0) run += Math.hypot(this.px[i] - this.px[i - 1], this.pz[i] - this.pz[i - 1]);
      const nx = dz * WIDTH / 2, nz = -dx * WIDTH / 2;
      const y = (world.groundAt ? world.groundAt(this.px[i], this.pz[i]) : 0) + 0.025;
      const o = i * 6;
      pos[o] = this.px[i] + nx; pos[o + 1] = y; pos[o + 2] = this.pz[i] + nz;
      pos[o + 3] = this.px[i] - nx; pos[o + 4] = y; pos[o + 5] = this.pz[i] - nz;
      const v = run / 0.9;
      const q = i * 4;
      uv[q] = 0; uv[q + 1] = v; uv[q + 2] = 1; uv[q + 3] = v;
    }
    this.band.geometry.attributes.position.needsUpdate = true;
    this.band.geometry.attributes.uv.needsUpdate = true;
    // chevrons qui avancent vers la destination
    this.scroll = (this.scroll + dt * 1.2) % 1;
    this.tex.offset.y = -this.scroll;
    const col = COL[state];
    this.mat.color.setHex(col);
    this.mat.opacity = dest.later ? 0.45 : 0.65;
    // barre : ligne d'alignement (en route) ou ligne d'arrêt devant la face (en approche)
    this.bar.visible = axial;
    if (axial) {
      const bx = straight > 0 ? ex : ex, bz = straight > 0 ? ez : ez;
      this.bar.position.set(bx, (world.groundAt ? world.groundAt(bx, bz) : 0) + 0.03, bz);
      this.bar.rotation.y = Math.atan2(t1x, t1z);
      this.barMat.color.setHex(col);
    }
    this.state = state;
    this.hint = hint;
    this.group.visible = this.onFloor !== false;   // bande au sol : seulement si l'option est cochée
    this.pathOk = true;                            // trajet calculé (tracé aussi sur le plan)
  }
}
