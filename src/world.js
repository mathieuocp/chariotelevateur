import * as THREE from 'three';
import { aabbOBB, makeOBB, pointInOBB, distPointOBB, worldToLocal } from './geom.js';
import { concreteTexture, textTexture, hatchTexture, cardboardTexture, woodTexture } from './textures.js';

// ---------------------------------------------------------------------------
// Entrepôt : bâtiment, palettiers, zones de circulation, palettes, cônes, piétons
// Unités : mètres. Sol = plan y = 0. Bâtiment : x ∈ [-30, 30], z ∈ [-20, 14]
// ---------------------------------------------------------------------------

export const PALLET = { W: 1.0, D: 1.2, DECK: 0.15, POCKET_TOP: 0.12, STRINGERS: [-0.47, 0, 0.47] };

export const RACK = {
  x0: -8.1,
  bayW: 2.7,
  bays: 6,
  levels: [1.5, 3.0], // dessus des lisses
  height: 4.4,
  rows: {
    A: { zFront: 8.0, zBack: 9.1, face: 0 },        // chariot orienté +z pour entrer
    B: { zFront: 2.0, zBack: 0.9, face: Math.PI },  // chariot orienté -z pour entrer
  },
};

export const ZONES = {
  parking: { minX: -23.3, maxX: -20.7, minZ: -13.4, maxZ: -8.0 },
  walkway: { minX: -30, maxX: 16, minZ: -4.6, maxZ: -3.4 },
  horn: [
    { minX: -11.2, maxX: -8.6, minZ: 2.3, maxZ: 7.7 },
    { minX: 8.6, maxX: 11.2, minZ: 2.3, maxZ: 7.7 },
  ],
  truckBed: { minX: 18, maxX: 20.5, minZ: -16, maxZ: -6.5, y: 1.3 },
  inclineRamp: null,
};

export const START_POSE = { x: -22, z: -9.0, h: 0 };

export function bayInfo(row, bay, level) {
  const r = RACK.rows[row];
  const x = RACK.x0 + (bay + 0.5) * RACK.bayW;
  const z = (r.zFront + r.zBack) / 2;
  const y = level === 0 ? 0 : RACK.levels[level - 1];
  return { x, z, y, face: r.face, minX: RACK.x0 + bay * RACK.bayW, maxX: RACK.x0 + (bay + 1) * RACK.bayW,
    minZ: Math.min(r.zFront, r.zBack), maxZ: Math.max(r.zFront, r.zBack) };
}

const mats = {};
function mat(key, params) {
  if (!mats[key]) mats[key] = new THREE.MeshStandardMaterial(params);
  return mats[key];
}

function box(w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = true;
  return m;
}

export class World {
  constructor(scene, quality = 'high') {
    this.scene = scene;
    this.quality = quality;
    this.staticObstacles = [];
    this.surfaces = [];
    this.pallets = [];
    this.cones = [];
    this.pedestrians = [];
    this.falling = [];
    this.time = 0;
    this.root = new THREE.Group();
    this.exGroup = new THREE.Group();
    scene.add(this.root);
    scene.add(this.exGroup);
    this.pulsers = [];
    this.build();
  }

  addObstacle(minX, maxX, minZ, maxZ, y0, y1, kind, label) {
    this.staticObstacles.push({ obb: aabbOBB(minX, maxX, minZ, maxZ), y0, y1, kind, label });
  }

  floorDecal(minX, maxX, minZ, maxZ, material, y = 0.006) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(maxX - minX, maxZ - minZ), material);
    m.rotation.x = -Math.PI / 2;
    m.position.set((minX + maxX) / 2, y, (minZ + maxZ) / 2);
    m.receiveShadow = true;
    this.root.add(m);
    return m;
  }

  line(x0, z0, x1, z1, color = 0xf2c200, w = 0.1) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), mat('line' + color, { color, roughness: 0.6 }));
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = -Math.atan2(x1 - x0, z1 - z0);
    m.position.set((x0 + x1) / 2, 0.005, (z0 + z1) / 2);
    m.receiveShadow = true;
    this.root.add(m);
  }

  build() {
    const s = this.root;
    // Sol
    const floorMat = new THREE.MeshStandardMaterial({ map: concreteTexture(), roughness: 0.92, metalness: 0.0 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 34), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -3);
    floor.receiveShadow = true;
    s.add(floor);

    // Murs
    const wallMat = mat('wall', { color: 0xd8dade, roughness: 0.9 });
    const bandMat = new THREE.MeshStandardMaterial({ map: hatchTexture('#f2c200', '#1a1a1a'), roughness: 0.8 });
    const H = 7;
    const walls = [
      [-30.3, -30, -20, 14], [30, 30.3, -20, 14], [-30.3, 30.3, -20.3, -20], [-30.3, 30.3, 14, 14.3],
    ];
    for (const [x0, x1, z0, z1] of walls) {
      const w = x1 - x0, d = z1 - z0;
      s.add(box(w, H, d, wallMat, (x0 + x1) / 2, H / 2, (z0 + z1) / 2, false));
      const band = box(w + 0.02, 0.6, d + 0.02, bandMat, (x0 + x1) / 2, 0.3, (z0 + z1) / 2, false);
      s.add(band);
      this.addObstacle(x0, x1, z0, z1, 0, H, 'wall', 'mur');
    }
    // Porte de quai (décor)
    const door = box(4, 4, 0.05, mat('door', { color: 0x5d6d7e, roughness: 0.6, metalness: 0.4 }), 24, 2, -19.95, false);
    s.add(door);

    // Poutres de toit (décor)
    const beamMat = mat('roofbeam', { color: 0x6b7480, roughness: 0.7, metalness: 0.3 });
    for (let x = -24; x <= 24; x += 8) s.add(box(0.3, 0.5, 34, beamMat, x, 6.8, -3, false));

    // Colonnes de bâtiment avec protections jaunes
    const colMat = mat('col', { color: 0xa0a4aa, roughness: 0.9 });
    const guardMat = mat('guard', { color: 0xf2c200, roughness: 0.5 });
    for (const [x, z] of [[-18, 4], [18, 4], [-6, -17.5], [8, -17.5]]) {
      s.add(box(0.5, H, 0.5, colMat, x, H / 2, z));
      s.add(box(0.8, 1.0, 0.8, guardMat, x, 0.5, z));
      this.addObstacle(x - 0.4, x + 0.4, z - 0.4, z + 0.4, 0, H, 'structure', 'colonne');
    }

    this.buildRacks();
    this.buildTruck();
    this.buildMarkings();
    this.buildDecor();
  }

  buildRacks() {
    const uprightMat = mat('upright', { color: 0x1f4fa8, roughness: 0.5, metalness: 0.3 });
    const beamMat = mat('beam', { color: 0xf07c00, roughness: 0.5, metalness: 0.3 });
    const len = RACK.bays * RACK.bayW;
    for (const [name, r] of Object.entries(RACK.rows)) {
      const zMin = Math.min(r.zFront, r.zBack), zMax = Math.max(r.zFront, r.zBack);
      const sign = r.zFront < r.zBack ? 1 : -1; // vers l'intérieur du palettier
      for (let k = 0; k <= RACK.bays; k++) {
        const x = RACK.x0 + k * RACK.bayW;
        for (const z of [zMin + 0.04, zMax - 0.04]) {
          this.root.add(box(0.09, RACK.height, 0.09, uprightMat, x, RACK.height / 2, z));
          this.addObstacle(x - 0.06, x + 0.06, z - 0.06, z + 0.06, 0, RACK.height, 'rack', 'montant de palettier');
        }
        // entretoises
        for (let y = 0.5; y < RACK.height; y += 1.0) {
          this.root.add(box(0.04, 0.04, zMax - zMin - 0.08, uprightMat, x, y, (zMin + zMax) / 2, false));
        }
        // protège-montant (sabot) côté allée
        const zf = r.zFront + (sign > 0 ? -0.05 : 0.05);
        this.root.add(box(0.2, 0.4, 0.12, mat('guard', {}), x, 0.2, zf));
        this.addObstacle(x - 0.1, x + 0.1, zf - 0.06, zf + 0.06, 0, 0.4, 'rack', 'protège-montant');
      }
      for (const top of RACK.levels) {
        for (const zEdge of [r.zFront, r.zBack]) {
          const zc = zEdge + sign * (zEdge === r.zFront ? 0.04 : -0.04);
          this.root.add(box(len, 0.12, 0.06, beamMat, RACK.x0 + len / 2, top - 0.06, zc));
          this.addObstacle(RACK.x0, RACK.x0 + len, zc - 0.03, zc + 0.03, top - 0.12, top, 'rack', 'lisse de palettier');
        }
        for (let b = 0; b < RACK.bays; b++) {
          const bi = bayInfo(name, b, 1);
          this.surfaces.push({ obb: aabbOBB(bi.minX + 0.08, bi.maxX - 0.08, zMin + 0.02, zMax - 0.02), y: top, kind: 'rack' });
        }
      }
      // étiquettes d'emplacement
      for (let b = 0; b < RACK.bays; b++) {
        for (let l = 0; l <= RACK.levels.length; l++) {
          const bi = bayInfo(name, b, l);
          const t = textTexture(`${name}${b + 1}-${l + 1}`, { w: 256, h: 96, bg: '#ffffff', color: '#111', font: 'bold 64px sans-serif' });
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.19), new THREE.MeshBasicMaterial({ map: t }));
          const y = l === 0 ? 0.6 : RACK.levels[l - 1] - 0.06;
          const zf = r.zFront + (sign > 0 ? -0.075 : 0.075);
          m.position.set(bi.x, y, zf);
          m.rotation.y = r.face === 0 ? Math.PI : 0;
          this.root.add(m);
        }
      }
    }
  }

  buildTruck() {
    const b = ZONES.truckBed;
    const bedMat = mat('bed', { color: 0x4a4f55, roughness: 0.7, metalness: 0.4 });
    const deckMat = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 });
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    const w = b.maxX - b.minX, d = b.maxZ - b.minZ;
    this.root.add(box(w, 0.25, d, bedMat, cx, b.y - 0.125, cz));
    const deck = box(w - 0.05, 0.02, d - 0.05, deckMat, cx, b.y + 0.001, cz);
    this.root.add(deck);
    this.root.add(box(w * 0.8, b.y - 0.6, d * 0.9, mat('chassis', { color: 0x222222, roughness: 0.8 }), cx, (b.y - 0.25) / 2 + 0.35, cz));
    const wheelMat = mat('tire', { color: 0x161616, roughness: 0.95 });
    for (const z of [b.minZ + 1.2, b.minZ + 2.3, b.maxZ - 1.2]) {
      for (const x of [b.minX + 0.25, b.maxX - 0.25]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 20), wheelMat);
        wh.rotation.z = Math.PI / 2;
        wh.position.set(x, 0.5, z);
        wh.castShadow = true;
        this.root.add(wh);
      }
    }
    // Cabine
    const cabMat = mat('cab', { color: 0xb3262d, roughness: 0.5, metalness: 0.3 });
    const z0 = b.maxZ, z1 = b.maxZ + 1.9;
    this.root.add(box(w, 2.6, z1 - z0, cabMat, cx, 0.5 + 1.3, (z0 + z1) / 2));
    const glass = box(w * 0.9, 0.9, 0.05, mat('glass', { color: 0x223344, roughness: 0.1, metalness: 0.6 }), cx, 2.5, z1 + 0.01, false);
    this.root.add(glass);
    for (const x of [b.minX + 0.25, b.maxX - 0.25]) {
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 20), wheelMat);
      wh.rotation.z = Math.PI / 2;
      wh.position.set(x, 0.5, z0 + 1.0);
      this.root.add(wh);
    }
    // Cales de roue
    this.root.add(box(0.3, 0.25, 0.3, mat('guard', {}), b.minX - 0.05, 0.125, b.minZ + 0.6));
    this.addObstacle(b.minX, b.maxX, b.minZ, b.maxZ, 0, b.y, 'truck', 'plateau du camion');
    this.addObstacle(b.minX, b.maxX, z0, z1, 0, 3.2, 'truck', 'cabine du camion');
    this.surfaces.push({ obb: aabbOBB(b.minX + 0.05, b.maxX - 0.05, b.minZ + 0.05, b.maxZ - 0.05), y: b.y, kind: 'truck' });
  }

  buildMarkings() {
    const Z = ZONES;
    // Allée piétonne
    const walkMat = mat('walk', { color: 0x2e9e4f, roughness: 0.7 });
    const w = Z.walkway;
    this.floorDecal(w.minX, w.maxX, w.minZ, w.maxZ, walkMat, 0.004);
    const pedTex = textTexture('PIÉTONS', { w: 512, h: 128, color: '#ffffff', font: 'bold 90px sans-serif' });
    for (let x = -26; x < 15; x += 10) {
      const m = this.floorDecal(x - 1.2, x + 1.2, w.minZ + 0.2, w.maxZ - 0.2, new THREE.MeshStandardMaterial({ map: pedTex, transparent: true }), 0.007);
      m.rotation.z = Math.PI;
    }
    this.line(w.minX, w.minZ, w.maxX, w.minZ, 0xffffff, 0.08);
    this.line(w.minX, w.maxZ, w.maxX, w.maxZ, 0xffffff, 0.08);
    // Zones de klaxon (intersections)
    const hornTex = hatchTexture('#f2c200', 'rgba(0,0,0,0)', 'KLAXON');
    for (const h of Z.horn) {
      this.floorDecal(h.minX, h.maxX, h.minZ, h.maxZ, new THREE.MeshStandardMaterial({ map: hornTex, transparent: true }), 0.006);
    }
    // Panneaux « ARRÊT / KLAXON » sur poteau
    for (const [x, z, ry] of [[-11.8, 1.6, Math.PI / 2], [11.8, 1.6, -Math.PI / 2]]) this.sign(x, z, ry, 'KLAXONNEZ', '#c0392b');
    // Stationnement
    const p = Z.parking;
    this.line(p.minX, p.minZ, p.minX, p.maxZ);
    this.line(p.maxX, p.minZ, p.maxX, p.maxZ);
    this.line(p.minX, p.minZ, p.maxX, p.minZ);
    const pt = textTexture('P', { w: 256, h: 256, color: '#f2c200', font: 'bold 200px sans-serif' });
    this.floorDecal(p.minX + 0.4, p.maxX - 0.4, p.minZ + 0.3, p.minZ + 2.1, new THREE.MeshStandardMaterial({ map: pt, transparent: true }), 0.007).rotation.z = Math.PI;
    // Bandes de délimitation devant les palettiers
    const L = RACK.x0, R = RACK.x0 + RACK.bays * RACK.bayW;
    this.line(L, 7.85, R, 7.85, 0xf2c200, 0.08);
    this.line(L, 2.15, R, 2.15, 0xf2c200, 0.08);
    // Voie principale
    this.line(-28, -2.6, 16, -2.6, 0xf2c200, 0.12);
    this.line(-28, -5.4, 16, -5.4, 0xf2c200, 0.12);
    // Panneau de vitesse
    this.sign(-20, -2.2, Math.PI, 'MAX 8 km/h', '#1f4fa8');
  }

  sign(x, z, ry, text, color) {
    const poleMat = mat('pole', { color: 0x888888, metalness: 0.6, roughness: 0.4 });
    const pole = box(0.06, 2.2, 0.06, poleMat, x, 1.1, z);
    this.root.add(pole);
    const t = textTexture(text, { w: 512, h: 256, bg: color, color: '#ffffff', font: 'bold 84px sans-serif', border: '#ffffff' });
    for (const flip of [0, Math.PI]) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshStandardMaterial({ map: t }));
      panel.position.set(x, 2.3, z);
      panel.rotation.y = ry + flip;
      this.root.add(panel);
    }
    this.addObstacle(x - 0.08, x + 0.08, z - 0.08, z + 0.08, 0, 2.6, 'structure', 'poteau de signalisation');
  }

  buildDecor() {
    // Cage à bonbonnes de propane
    const cageMat = mat('cage', { color: 0x9aa3ad, roughness: 0.5, metalness: 0.6, wireframe: true });
    const cage = box(2.2, 2.0, 1.2, cageMat, -27.5, 1.0, 11.5, false);
    this.root.add(cage);
    const tankMat = mat('tank', { color: 0xe6e6e6, roughness: 0.4, metalness: 0.5 });
    for (let i = 0; i < 4; i++) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.75, 16), tankMat);
      t.rotation.z = Math.PI / 2;
      t.position.set(-28.2 + i * 0.45, 0.25 + (i % 2) * 0.4, 11.5);
      this.root.add(t);
    }
    this.addObstacle(-28.7, -26.3, 10.8, 12.2, 0, 2.0, 'structure', 'cage à propane');
    this.sign(-25.6, 10.6, Math.PI, 'PROPANE', '#c0392b');
    // Rangées de palettes stockées au sol (décor, obstacles) au nord-ouest
    for (let i = 0; i < 4; i++) {
      this.decorStack(-26 + i * 1.4, 4, 2);
    }
  }

  decorStack(x, z, n) {
    const woodMat = mat('woodd', { color: 0xb88b55, roughness: 0.9 });
    const cbMat = new THREE.MeshStandardMaterial({ map: cardboardTexture(''), roughness: 0.9 });
    let y = 0;
    for (let i = 0; i < n; i++) {
      this.root.add(box(1.0, 0.15, 1.2, woodMat, x, y + 0.075, z));
      this.root.add(box(0.95, 0.9, 1.1, cbMat, x, y + 0.15 + 0.45, z));
      y += 1.05;
    }
    this.addObstacle(x - 0.5, x + 0.5, z - 0.6, z + 0.6, 0, y, 'pallet', 'palettes entreposées');
  }

  // ---------------------------------------------------------------- Exercice
  clearExercise() {
    for (const p of this.pallets) this.scene.remove(p.mesh);
    for (const c of this.cones) this.exGroup.remove(c.mesh);
    for (const p of this.pedestrians) this.scene.remove(p.mesh);
    this.pallets = [];
    this.cones = [];
    this.pedestrians = [];
    this.falling = [];
    this.pulsers = [];
    while (this.exGroup.children.length) this.exGroup.remove(this.exGroup.children[0]);
  }

  addPallet({ id, x, z, h = 0, baseY = 0, mass = 600, load = 'boxes', loadH = 0.9, color = null }) {
    const g = new THREE.Group();
    const woodMat = mat('wood', { map: woodTexture(), roughness: 0.9 });
    for (const sx of PALLET.STRINGERS) g.add(box(0.06, 0.12, PALLET.D, woodMat, sx, 0.06, 0));
    for (let i = 0; i < 7; i++) {
      const z0 = -PALLET.D / 2 + 0.06 + i * ((PALLET.D - 0.12) / 6);
      g.add(box(PALLET.W, 0.03, 0.12, woodMat, 0, 0.135, z0));
    }
    let height = PALLET.DECK;
    if (load === 'boxes') {
      const cb = new THREE.MeshStandardMaterial({ map: cardboardTexture(id), roughness: 0.9 });
      g.add(box(0.95, loadH, 1.1, cb, 0, PALLET.DECK + loadH / 2, 0));
      // film étirable
      const film = new THREE.Mesh(new THREE.BoxGeometry(0.97, loadH * 0.9, 1.12),
        new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.2 }));
      film.position.y = PALLET.DECK + loadH * 0.5;
      g.add(film);
      height += loadH;
    } else if (load === 'drums') {
      const dm = mat('drum' + (color || 0x2266aa), { color: color || 0x2266aa, roughness: 0.4, metalness: 0.5 });
      for (const [dx, dz] of [[-0.24, -0.3], [0.24, -0.3], [-0.24, 0.3], [0.24, 0.3]]) {
        const d = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, loadH, 18), dm);
        d.position.set(dx, PALLET.DECK + loadH / 2, dz);
        d.castShadow = true;
        g.add(d);
      }
      height += loadH;
    } else if (load === 'blocks') {
      const bm = mat('blocks', { color: 0x8e8e8e, roughness: 0.95 });
      g.add(box(0.95, loadH, 1.15, bm, 0, PALLET.DECK + loadH / 2, 0));
      height += loadH;
    }
    // étiquette
    const tag = textTexture(id, { w: 256, h: 128, bg: '#ffffff', color: '#111', font: 'bold 54px sans-serif', sub: `${mass} kg`, subFont: 'bold 40px sans-serif', border: '#c0392b' });
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tag, depthTest: true }));
    sprite.scale.set(0.7, 0.35, 1);
    sprite.position.set(0, height + 0.3, 0);
    g.add(sprite);
    this.scene.add(g);
    const p = { id, x, z, h, baseY, mass, height, mesh: g, carried: false, tilt: 0, sprite };
    p.obb = () => makeOBB(p.x, p.z, PALLET.W / 2, PALLET.D / 2, p.h);
    this.pallets.push(p);
    this.syncPallet(p);
    return p;
  }

  syncPallet(p) {
    p.mesh.position.set(p.x, p.baseY, p.z);
    p.mesh.quaternion.identity();
    p.mesh.rotation.set(0, 0, 0);
    p.mesh.rotation.order = 'YXZ';
    p.mesh.rotation.y = p.h;
    p.mesh.rotation.x = -p.tilt;
  }

  addCone(x, z) {
    const g = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.7, 20), mat('cone', { color: 0xff5a00, roughness: 0.6 }));
    cone.position.y = 0.35;
    cone.castShadow = true;
    g.add(cone);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.1, 20), mat('white', { color: 0xffffff }));
    band.position.y = 0.42;
    g.add(band);
    const base = box(0.38, 0.03, 0.38, mat('coneb', { color: 0x222222 }), 0, 0.015, 0);
    g.add(base);
    g.position.set(x, 0, z);
    this.exGroup.add(g);
    const c = { x, z, mesh: g, knocked: false, fall: 0, fallDir: 0 };
    this.cones.push(c);
    return c;
  }

  knockCone(c, dirX, dirZ) {
    c.knocked = true;
    c.fallDir = Math.atan2(dirX, dirZ);
  }

  addPedestrian(path, speed = 1.1, vest = 0xff7a00) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.7, 12), mat('vest' + vest, { color: vest, roughness: 0.6, emissive: vest, emissiveIntensity: 0.15 }));
    body.position.y = 1.15;
    g.add(body);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.19, 0.06, 12), mat('refl', { color: 0xeeeeee, emissive: 0x777777 }));
    stripe.position.y = 1.05;
    g.add(stripe);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), mat('skin', { color: 0xd9a37a }));
    head.position.y = 1.65;
    g.add(head);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('helmet', { color: 0xffffff }));
    helmet.position.y = 1.68;
    g.add(helmet);
    const legMat = mat('pants', { color: 0x223355 });
    const legs = [];
    for (const lx of [-0.09, 0.09]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 0.14), legMat);
      leg.geometry.translate(0, -0.4, 0);
      leg.position.set(lx, 0.8, 0);
      leg.castShadow = true;
      g.add(leg);
      legs.push(leg);
    }
    body.castShadow = head.castShadow = true;
    this.scene.add(g);
    const p = { path, idx: 1, x: path[0][0], z: path[0][1], h: 0, speed, mesh: g, legs, phase: 0, waiting: false, scripted: false };
    this.pedestrians.push(p);
    return p;
  }

  addTargetZone(minX, maxX, minZ, maxZ, label = 'ZONE') {
    const g = new THREE.Group();
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(maxX - minX, maxZ - minZ),
      new THREE.MeshBasicMaterial({ color: 0x27ae60, transparent: true, opacity: 0.28, depthWrite: false }));
    fill.rotation.x = -Math.PI / 2;
    fill.position.set((minX + maxX) / 2, 0.012, (minZ + maxZ) / 2);
    g.add(fill);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(maxX - minX, 0.02, maxZ - minZ)),
      new THREE.LineBasicMaterial({ color: 0x2ecc71 }));
    edges.position.copy(fill.position);
    g.add(edges);
    const t = textTexture(label, { w: 512, h: 128, color: '#2ecc71', font: 'bold 80px sans-serif' });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
    sp.scale.set(2, 0.5, 1);
    sp.position.set((minX + maxX) / 2, 2.3, (minZ + maxZ) / 2);
    g.add(sp);
    this.exGroup.add(g);
    this.pulsers.push(fill.material);
    return { minX, maxX, minZ, maxZ, group: g, obb: aabbOBB(minX, maxX, minZ, maxZ) };
  }

  addBayHighlight(row, bay, level, label) {
    const bi = bayInfo(row, bay, level);
    const h = 1.2;
    const geo = new THREE.BoxGeometry(bi.maxX - bi.minX - 0.2, h, bi.maxZ - bi.minZ);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x2ecc71, transparent: true, opacity: 0.18, depthWrite: false }));
    m.position.set(bi.x, bi.y + h / 2 + 0.01, bi.z);
    this.exGroup.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x2ecc71 }));
    e.position.copy(m.position);
    this.exGroup.add(e);
    this.pulsers.push(m.material);
    if (label) {
      const t = textTexture(label, { w: 512, h: 128, color: '#2ecc71', font: 'bold 80px sans-serif' });
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
      sp.scale.set(2, 0.5, 1);
      sp.position.set(bi.x, bi.y + h + 0.5, bi.z);
      this.exGroup.add(sp);
    }
    return { ...bi, row, bay, level, mesh: m, edges: e };
  }

  addCheckpoint(x, z, n) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.4, 40), new THREE.MeshBasicMaterial({ color: 0x3498db, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.015;
    g.add(ring);
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 8), new THREE.MeshBasicMaterial({ color: 0x3498db, transparent: true, opacity: 0.6 }));
    beacon.position.y = 1.25;
    g.add(beacon);
    const t = textTexture(String(n), { w: 128, h: 128, color: '#ffffff', bg: '#3498db', font: 'bold 90px sans-serif' });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
    sp.scale.set(0.6, 0.6, 1);
    sp.position.y = 2.8;
    g.add(sp);
    g.position.set(x, 0, z);
    this.exGroup.add(g);
    return { x, z, group: g, ring, beacon, done: false };
  }

  setCheckpointState(cp, state) {
    const color = state === 'done' ? 0x2ecc71 : state === 'active' ? 0xf1c40f : 0x3498db;
    cp.ring.material.color.setHex(color);
    cp.beacon.material.color.setHex(color);
    cp.group.visible = state !== 'hidden';
  }

  // ------------------------------------------------------------ Requêtes
  getObstacles(exclude) {
    const list = this.staticObstacles.slice();
    for (const p of this.pallets) {
      if (p.carried || p.falling || p === exclude) continue;
      if (p.fallen) {
        const f = p.fallBox;
        list.push({ obb: aabbOBB(f.minX, f.maxX, f.minZ, f.maxZ), y0: 0, y1: f.maxY, kind: 'pallet', ref: p, label: 'charge tombée' });
        continue;
      }
      list.push({ obb: p.obb(), y0: p.baseY, y1: p.baseY + p.height, kind: 'pallet', ref: p, label: `palette ${p.id}` });
    }
    for (const c of this.cones) {
      if (c.knocked) continue;
      list.push({ obb: makeOBB(c.x, c.z, 0.19, 0.19, 0), y0: 0, y1: 0.7, kind: 'cone', ref: c, label: 'cône' });
    }
    for (const p of this.pedestrians) {
      list.push({ obb: makeOBB(p.x, p.z, 0.25, 0.25, p.h), y0: 0, y1: 1.8, kind: 'pedestrian', ref: p, label: 'piéton' });
    }
    return list;
  }

  // Hauteur de la surface d'appui la plus haute sous le centre d'une charge
  supportHeight(obb, maxY, exclude) {
    let best = 0;
    for (const s of this.surfaces) {
      if (s.y <= maxY + 0.001 && s.y > best && pointInOBB(s.obb, obb.cx, obb.cz)) best = s.y;
    }
    for (const p of this.pallets) {
      if (p === exclude || p.carried) continue;
      const top = p.baseY + p.height;
      if (top <= maxY + 0.001 && top > best && pointInOBB(p.obb(), obb.cx, obb.cz, -0.1)) best = top;
    }
    return best;
  }

  // Charge tombée des fourches : simulée en corps rigide jusqu'à l'immobilité
  addFalling(p, body) {
    p.falling = true;
    this.falling.push({ p, body });
  }

  updateFalling(dt) {
    for (const f of this.falling) {
      const { p, body } = f;
      body.step(dt);
      body.originWorld(p.mesh.position);
      p.mesh.quaternion.copy(body.q);
      for (const s of body.impacts) this.onImpact && this.onImpact(s);
      body.impacts.length = 0;
      if (body.asleep) {
        p.falling = false; p.fallen = true;
        p.fallBox = body.footprint();
        p.x = (p.fallBox.minX + p.fallBox.maxX) / 2; p.z = (p.fallBox.minZ + p.fallBox.maxZ) / 2; p.baseY = 0;
        f.done = true;
      }
    }
    this.falling = this.falling.filter((f) => !f.done);
  }

  // ------------------------------------------------------------ Animation
  update(dt, forklift) {
    this.time += dt;
    this.updateFalling(dt);
    const pulse = 0.18 + 0.12 * Math.sin(this.time * 4);
    for (const m of this.pulsers) m.opacity = pulse;
    for (const c of this.cones) {
      if (c.knocked && c.fall < Math.PI / 2 - 0.15) {
        c.fall = Math.min(Math.PI / 2 - 0.15, c.fall + dt * 6);
        c.mesh.rotation.set(0, 0, 0);
        c.mesh.rotation.order = 'YXZ';
        c.mesh.rotation.y = c.fallDir;
        c.mesh.rotation.x = c.fall;
      }
    }
    for (const p of this.pedestrians) if (!p.scripted || p.stopped) this.updatePedestrian(p, dt, forklift);
  }

  updatePedestrian(p, dt, fl) {
    if (p.stopped) { p.mesh.position.set(p.x, 0, p.z); return; }
    const target = p.path[p.idx];
    const dx = target[0] - p.x, dz = target[1] - p.z;
    const d = Math.hypot(dx, dz);
    // Le piéton s'arrête si un chariot est très proche devant lui (sauf scénario de démonstration)
    let wait = false;
    if (fl && !p.scripted) {
      const dist = distPointOBB(fl.chassisOBB(), p.x, p.z);
      if (dist < 1.6) wait = true;
      if (p.waiting && dist < 3.0) wait = true;
    }
    p.waiting = wait;
    if (d < 0.1) {
      p.idx = (p.idx + 1) % p.path.length;
      if (p.pause) p.pauseT = p.pause;
    } else if (p.pauseT > 0) {
      p.pauseT -= dt;
    } else if (!wait) {
      const step = Math.min(d, p.speed * dt);
      p.x += (dx / d) * step;
      p.z += (dz / d) * step;
      p.h = Math.atan2(dx, dz);
      p.phase += dt * p.speed * 6;
    }
    const moving = !wait && !(p.pauseT > 0) && d >= 0.1;
    const swing = moving ? Math.sin(p.phase) * 0.5 : 0;
    p.legs[0].rotation.x = swing;
    p.legs[1].rotation.x = -swing;
    p.mesh.position.set(p.x, moving ? Math.abs(Math.sin(p.phase)) * 0.03 : 0, p.z);
    p.mesh.rotation.y = p.h;
  }

  knockPedestrian(p) {
    p.stopped = true;
    p.mesh.rotation.x = -Math.PI / 2 + 0.1;
    p.mesh.position.y = 0.2;
  }

  inRect(r, x, z) {
    return x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
  }

  palletInRect(p, r) {
    return this.inRect(r, p.x, p.z);
  }

  localOf(p, x, z) { return worldToLocal(p.x, p.z, p.h, x, z); }
}
