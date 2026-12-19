import { Personnage } from './personnage.js';
import * as THREE from 'three';
import { coneQC } from './signalisation-qc.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { aabbOBB, makeOBB, pointInOBB, distPointOBB } from './geom.js';
import { concreteTexture, textTexture, hatchTexture, cardboardTexture, woodTexture, epoxyTexture, tileTexture, wornConcreteTexture } from './textures.js';
import { FLOORS } from './floors.js';
import { buildTerrain } from './terrain.js';
import { buildCamion } from './camion-modele.js';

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
  // Deux largeurs d'allée : allée LARGE (5,8 m) entre B et A, allée ÉTROITE (4,4 m) entre A et C.
  // Gerber à angle droit une palette de 1 200 mm, en un seul virage braqué à fond, demande ≈ 4,35 m
  // avec ce chariot (vérifié par simulation du virage) : l'allée étroite laisse à peine 5 cm de jeu.
  rows: {
    A: { zFront: 7.4, zBack: 8.5, face: 0 },        // chariot orienté +z pour entrer
    B: { zFront: 1.6, zBack: 0.5, face: Math.PI },  // chariot orienté -z pour entrer
    C: { zFront: 12.9, zBack: 14.0, face: 0 },      // contre le mur nord, servi par l'allée étroite
  },
};

export const ZONES = {
  parking: { minX: -23.3, maxX: -20.7, minZ: -13.4, maxZ: -8.0 },
  walkway: { minX: -30, maxX: 16, minZ: -4.6, maxZ: -3.4 },
  // Zones « KLAXON » : à la sortie des allées, elles commencent 2 m AVANT le bout des palettiers
  // (là où les palettiers cachent encore la vue) et couvrent l'entrée de l'intersection : on klaxonne
  // en approchant, avant d'arriver au croisement (klaxon accepté jusqu'à 5 s avant d'y entrer).
  horn: [
    { minX: -11.2, maxX: -6.1, minZ: 1.9, maxZ: 7.1 },
    { minX: 6.1, maxX: 11.2, minZ: 1.9, maxZ: 7.1 },
    { minX: -11.2, maxX: -6.1, minZ: 8.8, maxZ: 12.6 },
    { minX: 6.1, maxX: 11.2, minZ: 8.8, maxZ: 12.6 },
  ],
  truckBed: { minX: 18, maxX: 20.5, minZ: -16, maxZ: -6.5, y: 1.3 },
  inclineRamp: null,
};

export const START_POSE = { x: -22, z: -9.0, h: 0 };

// Quai de chargement (mur sud) : le plancher de la remorque est au niveau du quai,
// la cour extérieure est 1,25 m plus bas.
export const DOCK = {
  x0: 20.2, x1: 22.8, wallZ: -20.3, yard: -1.25,
  levX0: 20.5, levX1: 22.5, lipLen: 0.45,
  gap: 0.2, trailerLen: 12, inX0: 20.28, inX1: 22.72, roof: 2.75,
  panel: { x: 23.4, z: -19.9 },
};

// Rampe et plateforme surélevée (nord-est) : pente de 7,5 %
export const RAMP = { x0: 14, x1: 22, z0: 9, z1: 12, h: 0.6 };
export const PLATFORM = { x0: 22, x1: 29.7, z0: 6.5, z1: 13.7, h: 0.6 };

export function bayInfo(row, bay, level) {
  const r = RACK.rows[row];
  const x = RACK.x0 + (bay + 0.5) * RACK.bayW;
  // rangée C (dos au mur nord) : la travée a 1,1 m de profondeur et la palette 1,2 m ; la cible place
  // le dos de la palette à 4 cm du mur (l'avant dépasse des lisses, comme sur un vrai palettier)
  const z = row === 'C' ? Math.max(r.zFront, r.zBack) - PALLET.D / 2 - 0.04 : (r.zFront + r.zBack) / 2;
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

// bras projetés vers l'avant ou l'arrière selon le sens de la chute
const facingSign = (facing) => (facing ? 1 : -1);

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
    this.mergeStatic();
  }

  // Performance : le décor fixe (murs, palettiers, luminaires, marquages…) compte des centaines de pièces.
  // Chaque pièce coûte un appel de dessin par image, puis encore un pour les ombres. On fusionne les pièces
  // fixes qui ont le même matériau en un seul objet : l'image est identique, mais beaucoup moins coûteuse
  // pour un ordinateur portable. Les objets qui bougent ou changent (quai, remorque, voyants…) sont gardés à part.
  mergeStatic() {
    const keep = new Set();
    const mark = (v, depth) => {
      if (!v || typeof v !== 'object' || depth > 3) return;
      if (v.isObject3D) { if (v !== this.root && v !== this.exGroup && v !== this.scene) v.traverse((o) => keep.add(o)); return; }
      if (v.isMaterial || v.isTexture || v.isBufferGeometry) return;
      for (const x of Array.isArray(v) ? v : Object.values(v)) mark(x, depth + 1);
    };
    for (const [k, v] of Object.entries(this)) if (k !== 'root' && k !== 'exGroup' && k !== 'scene') mark(v, 0);
    this.root.updateMatrixWorld(true);
    const inv = this.root.matrixWorld.clone().invert();
    const groups = new Map();
    const take = [];
    this.root.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || keep.has(o) || o.children.length || Array.isArray(o.material) || !o.visible) return;
      for (let p = o.parent; p && p !== this.root; p = p.parent) if (keep.has(p) || !p.visible) return;
      const g = o.geometry, a = g.attributes;
      if (!a.position || !a.normal || g.morphAttributes.position) return;
      const key = [o.material.uuid, o.castShadow, o.receiveShadow, !!g.index, Object.keys(a).sort().join(',')].join('|');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(o);
    });
    const proxies = [];
    const m4 = new THREE.Matrix4();
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const geos = list.map((o) => { m4.multiplyMatrices(inv, o.matrixWorld); const c = o.geometry.clone(); c.applyMatrix4(m4); for (const n of Object.keys(c.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(n)) c.deleteAttribute(n); return c; });
      let merged = null;
      try { merged = mergeGeometries(geos, false); } catch { merged = null; }
      for (const c of geos) c.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, list[0].material);
      mesh.castShadow = list[0].castShadow; mesh.receiveShadow = list[0].receiveShadow;
      mesh.userData.merged = true;
      this.root.add(mesh);
      for (const o of list) { o.matrixWorld.decompose(o.position, o.quaternion, o.scale); o.parent.remove(o); o.updateMatrixWorld(true); proxies.push(o); take.push(o); }
    }
    // pièces d'origine gardées hors scène : la caméra de poursuite s'en sert pour détecter les obstacles
    this.occluderProxies = proxies;
    this.mergedCount = take.length;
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
    const floorMat = this.floorMat = new THREE.MeshStandardMaterial({ map: concreteTexture(), roughness: 0.92, metalness: 0.0 });
    this.floorTex = { beton: floorMat.map };
    this.baseFloor = FLOORS.beton;
    this.floorZones = [];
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
      [-30.3, -30, -20, 14], [30, 30.3, -20, 14], [-30.3, DOCK.x0, -20.3, -20], [DOCK.x1, 30.3, -20.3, -20], [-30.3, 30.3, 14, 14.3],
    ];
    for (const [x0, x1, z0, z1] of walls) {
      const w = x1 - x0, d = z1 - z0;
      s.add(box(w, H, d, wallMat, (x0 + x1) / 2, H / 2, (z0 + z1) / 2, false));
      const band = box(w + 0.02, 0.6, d + 0.02, bandMat, (x0 + x1) / 2, 0.3, (z0 + z1) / 2, false);
      s.add(band);
      this.addObstacle(x0, x1, z0, z1, 0, H, 'wall', 'mur');
    }
    // linteau au-dessus de la porte de quai
    s.add(box(DOCK.x1 - DOCK.x0, H - 3.1, 0.3, wallMat, (DOCK.x0 + DOCK.x1) / 2, 3.1 + (H - 3.1) / 2, -20.15, false));
    this.addObstacle(DOCK.x0, DOCK.x1, -20.3, -20, 3.1, H, 'wall', 'linteau de la porte de quai');
    // porte de quai n° 2, fermée (décor)
    const door = box(2.8, 3.1, 0.05, mat('door', { color: 0x5d6d7e, roughness: 0.6, metalness: 0.4 }), 26.5, 1.55, -19.97, false);
    s.add(door);
    for (let i = 1; i < 8; i++) s.add(box(2.8, 0.02, 0.06, mat('doorline', { color: 0x46525e }), 26.5, i * 0.39, -19.95, false));

    // Poutres de toit (décor)
    const beamMat = mat('roofbeam', { color: 0x6b7480, roughness: 0.7, metalness: 0.3 });
    for (let x = -24; x <= 24; x += 8) s.add(box(0.3, 0.5, 34, beamMat, x, 6.8, -3, false));
    // Luminaires suspendus entre les poutres (panneaux lumineux : l'éclairage se voit)
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8e8, emissiveIntensity: 1.4 });
    const housing = mat('lamphousing', { color: 0x9aa3ad, roughness: 0.5, metalness: 0.4 });
    for (let x = -20; x <= 20; x += 8) for (let z = -15; z <= 9; z += 6) {
      s.add(box(0.5, 0.08, 1.6, housing, x, 6.2, z, false));
      s.add(box(0.42, 0.02, 1.5, lampMat, x, 6.15, z, false));
    }
    // vue Extérieure en hauteur : ces matériaux sont masqués (les poutres cachaient le chariot et la cible)
    this.ceilingMats = [beamMat, lampMat, housing];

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
    this.buildDock();
    this.buildRamp();
  }

  buildRacks() {
    const uprightMat = mat('upright', { color: 0x1f4fa8, roughness: 0.5, metalness: 0.3 });
    const beamMat = mat('beam', { color: 0xf07c00, roughness: 0.5, metalness: 0.3 });
    const len = RACK.bays * RACK.bayW;
    const labels = [];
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
      // étiquettes d'emplacement (rassemblées plus bas dans une seule image : un seul appel de dessin)
      for (let b = 0; b < RACK.bays; b++) {
        for (let l = 0; l <= RACK.levels.length; l++) {
          const bi = bayInfo(name, b, l);
          const y = l === 0 ? 0.6 : RACK.levels[l - 1] - 0.06;
          const zf = r.zFront + (sign > 0 ? -0.075 : 0.075);
          labels.push({ text: `${name}${b + 1}-${l + 1}`, x: bi.x, y, z: zf, ry: r.face === 0 ? Math.PI : 0 });
        }
      }
    }
    // planche d'étiquettes : chaque étiquette occupe une case de 256 × 96 px
    const cols = 8, rows = Math.ceil(labels.length / cols), cw = 256, ch = 96;
    const cv = document.createElement('canvas');
    cv.width = cols * cw; cv.height = rows * ch;
    const g = cv.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 64px sans-serif';
    const geos = labels.map((lb, i) => {
      const cx = i % cols, cy = Math.floor(i / cols);
      g.fillText(lb.text, cx * cw + cw / 2, cy * ch + ch / 2, cw - 24);
      const pg = new THREE.PlaneGeometry(0.5, 0.19), uv = pg.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, (cx + uv.getX(k)) / cols, 1 - (cy + 1 - uv.getY(k)) / rows);
      pg.rotateY(lb.ry); pg.translate(lb.x, lb.y, lb.z);
      return pg;
    });
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    this.root.add(new THREE.Mesh(mergeGeometries(geos, false), new THREE.MeshBasicMaterial({ map: tex })));
    for (const pg of geos) pg.dispose();
  }

  buildTruck() {
    const b = ZONES.truckBed;
    const bedMat = mat('bed', { color: 0x4a4f55, roughness: 0.7, metalness: 0.4 });
    const deckMat = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 });
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    const w = b.maxX - b.minX, d = b.maxZ - b.minZ;
    this.root.add(box(w, 0.25, d, bedMat, cx, b.y - 0.125, cz));
    // plancher en bois affleurant la surface d'appui (b.y) : les palettes posées ne s'y enfoncent pas
    const deck = box(w - 0.05, 0.02, d - 0.05, deckMat, cx, b.y - 0.009, cz);
    this.root.add(deck);
    // porteur : cabine, châssis et roues du modèle commun (src/camion-modele.js), tourné vers +z ;
    // l'arrière de la cabine touche l'avant du plateau, longerons sous le plateau
    const zc = b.maxZ - 1.55, tandem = [-5.6, -6.95];
    const porteur = buildCamion({ cab: 0xb3262d, frameY: 0.9, tandem, rear: b.minZ - zc, fenders: false, tank: -1.5 });
    porteur.rotation.y = -Math.PI / 2; porteur.position.set(cx, 0, zc);
    this.root.add(porteur);
    const z0 = b.maxZ, z1 = zc + 4.73;
    // Cales de roue
    this.root.add(box(0.3, 0.25, 0.3, mat('guard', {}), b.minX - 0.05, 0.125, zc + tandem[1] - 0.68));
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
    this.line(L, RACK.rows.A.zFront - 0.15, R, RACK.rows.A.zFront - 0.15, 0xf2c200, 0.08);
    this.line(L, RACK.rows.B.zFront + 0.15, R, RACK.rows.B.zFront + 0.15, 0xf2c200, 0.08);
    this.line(L, RACK.rows.C.zFront - 0.15, R, RACK.rows.C.zFront - 0.15, 0xf2c200, 0.08);
    // largeur de chaque allée, peinte au sol aux deux entrées
    const aisleTag = (txt, z0, z1) => {
      // texte en travers de l'allée, lisible par le cariste qui y entre (bas du texte vers lui)
      const t = textTexture(txt, { w: 1024, h: 192, color: '#f2c200', font: 'bold 130px sans-serif' });
      const zc = (z0 + z1) / 2;
      for (const [xc, rz] of [[L + 2.5, -Math.PI / 2], [R - 2.5, Math.PI / 2]]) {
        const m = this.floorDecal(xc - 1.4, xc + 1.4, zc - 0.27, zc + 0.27, new THREE.MeshStandardMaterial({ map: t, transparent: true }), 0.007);
        m.rotation.z = rz;
      }
    };
    aisleTag('ALLÉE 5,8 m', RACK.rows.B.zFront, RACK.rows.A.zFront);
    aisleTag('ALLÉE 4,4 m', RACK.rows.A.zBack, RACK.rows.C.zFront);
    // Voie principale
    this.line(-28, -2.6, 16, -2.6, 0xf2c200, 0.12);
    this.line(-28, -5.4, 16, -5.4, 0xf2c200, 0.12);
    // Panneau de vitesse
    this.sign(-20, -2.2, Math.PI, 'MAX 8 km/h', '#1f4fa8');
  }

  // ------------------------------------------------------------ Quai de chargement
  buildDock() {
    const D = DOCK, s = this.root;
    const concrete = mat('dockconc', { color: 0x9a9da2, roughness: 0.95 });
    const asphalt = mat('asphalt', { color: 0x3a3d41, roughness: 1 });
    // cour extérieure (en contrebas) et mur de fondation sous le quai
    const yard = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), asphalt);
    yard.rotation.x = -Math.PI / 2;
    yard.position.set(0, D.yard, -35.3);
    yard.receiveShadow = true;
    s.add(yard);
    s.add(box(60.6, -D.yard, 0.3, concrete, 0, D.yard / 2, -20.15, false));
    // marquage jaune du bord du quai et zone hachurée devant la porte
    s.add(box(D.x1 - D.x0, 0.01, 0.12, mat('line' + 0xf2c200, { color: 0xf2c200 }), (D.x0 + D.x1) / 2, 0.006, -19.92));
    const hatch = new THREE.MeshStandardMaterial({ map: hatchTexture('#f2c200', 'rgba(0,0,0,0)', 'QUAI 1'), transparent: true });
    this.floorDecal(D.x0 - 0.4, D.x1 + 0.4, -19.9, -16.9, hatch, 0.006);
    // butoirs en caoutchouc
    for (const x of [D.x0 - 0.15, D.x1 + 0.15]) s.add(box(0.25, 0.35, 0.18, mat('bumper', { color: 0x111111, roughness: 1 }), x, -0.3, -20.39));
    // niveleur : tablier encastré dans le plancher + lèvre articulée au bord du quai
    const steel = mat('levsteel', { color: 0x6e757c, metalness: 0.6, roughness: 0.5 });
    const levW = D.levX1 - D.levX0;
    s.add(box(levW, 0.02, 1.9, steel, (D.levX0 + D.levX1) / 2, 0.01, -19.15));
    for (let i = 0; i < 9; i++) s.add(box(levW - 0.1, 0.006, 0.03, mat('levtread', { color: 0x4b5157 }), (D.levX0 + D.levX1) / 2, 0.023, -19.95 + i * 0.2));
    this.levLip = new THREE.Group();
    this.levLip.position.set((D.levX0 + D.levX1) / 2, 0, D.wallZ);
    const lip = box(levW, 0.03, D.lipLen, steel, 0, -0.015, -D.lipLen / 2);
    this.levLip.add(lip);
    s.add(this.levLip);
    // poste de commande avec voyants
    const P = D.panel;
    s.add(box(0.35, 0.5, 0.1, mat('panelbox', { color: 0x2b3a4a }), P.x, 1.35, P.z));
    this.lightRed = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2020, emissiveIntensity: 1 }));
    this.lightGreen = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshStandardMaterial({ color: 0x004400, emissive: 0x20ff40, emissiveIntensity: 0 }));
    this.lightRed.position.set(P.x - 0.08, 1.48, P.z + 0.06);
    this.lightGreen.position.set(P.x + 0.08, 1.48, P.z + 0.06);
    s.add(this.lightRed, this.lightGreen);
    const lbl = textTexture('QUAI 1', { w: 256, h: 96, bg: '#2b3a4a', color: '#ffffff', font: 'bold 56px sans-serif' });
    const lp = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.11), new THREE.MeshBasicMaterial({ map: lbl }));
    lp.position.set(P.x, 1.25, P.z + 0.051);
    s.add(lp);
    this.addObstacle(P.x - 0.2, P.x + 0.2, P.z - 0.1, P.z + 0.1, 0.9, 1.7, 'structure', 'poste de commande du quai');
    this.sign(24.4, -18.6, Math.PI, 'REMORQUE RETENUE ?', '#c0392b', 'Voyant VERT avant d\'entrer');
    // remorque
    this.trailer = this.buildTrailer();
    s.add(this.trailer);
    this.dock = { trailer: true, locked: false, leveler: 0, levTarget: 0, offset: 0, pull: 0, tractor: false, lastCreep: -9 };
    this.updateDock(0, null);
  }

  buildTrailer() {
    const D = DOCK, g = new THREE.Group();
    const white = mat('trwhite', { color: 0xe9ecef, roughness: 0.6 });
    const grey = mat('trgrey', { color: 0x5a6068, metalness: 0.5, roughness: 0.5 });
    const dark = mat('trdark', { color: 0x1c1c1c, roughness: 0.9 });
    const floor = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 });
    const L = D.trailerLen, w = 2.6, hgt = D.roof;
    g.add(box(w, 0.25, L, grey, 0, -0.125, -L / 2));                    // châssis-plancher
    g.add(box(w - 0.16, 0.01, L - 0.1, floor, 0, 0.002, -L / 2));       // plancher bois
    for (const sx of [-1, 1]) g.add(box(0.08, hgt, L, white, sx * (w / 2 - 0.04), hgt / 2, -L / 2));
    g.add(box(w, hgt, 0.08, white, 0, hgt / 2, -L + 0.04));             // paroi avant
    g.add(box(w, 0.08, L, white, 0, hgt + 0.04, -L / 2));               // toit
    for (const sx of [-1, 1]) g.add(box(0.12, hgt + 0.1, 0.12, grey, sx * (w / 2 - 0.06), hgt / 2, -0.06)); // montants arrière
    g.add(box(w, 0.14, 0.12, grey, 0, hgt + 0.02, -0.06));
    // portes arrière ouvertes, rabattues le long des côtés
    for (const sx of [-1, 1]) {
      const door = box(0.04, hgt - 0.1, w / 2, white, sx * (w / 2 + 0.03), hgt / 2, -w / 4 - 0.05);
      g.add(door);
    }
    // pare-chocs arrière, feux, essieux, béquilles
    g.add(box(2.3, 0.12, 0.12, grey, 0, -0.75, -0.35));
    for (const sx of [-1, 1]) g.add(box(0.2, 0.08, 0.04, mat('trlight', { color: 0xff2222, emissive: 0x880000 }), sx * 1.05, -0.35, 0.0));
    const tire = new THREE.CylinderGeometry(0.5, 0.5, 0.28, 18);
    for (const z of [-1.8, -3.1]) for (const sx of [-1, 1]) for (const dx of [0.55, 0.88]) {
      const t = new THREE.Mesh(tire, dark);
      t.rotation.z = Math.PI / 2;
      t.position.set(sx * dx, D.yard + 0.5, z);
      t.castShadow = true;
      g.add(t);
    }
    g.add(box(2.0, 0.3, 3.2, grey, 0, D.yard + 0.95, -2.45));
    for (const sx of [-1, 1]) g.add(box(0.1, -D.yard - 0.25, 0.1, grey, sx * 0.9, (D.yard - 0.25) / 2, -L + 2));
    // tracteur routier (visible seulement dans la démonstration)
    // tracteur routier : modèle commun (src/camion-modele.js) à 94 %, tourné vers -z ; sellette sous l'avant
    // de la remorque, roues sous le plancher (dessous de la remorque à 1 m du sol)
    this.tractor = buildCamion({ cab: 0xb3262d, scale: 0.94, frameY: 0.77, tandem: [0.975, -0.375], rear: -1.0,
      fenders: false, bar: false, tank: null, fifthWheel: true });
    this.tractor.rotation.y = Math.PI / 2;
    this.tractor.position.set(0, D.yard, -L + 0.75 * 0.94);
    this.tractor.visible = false;
    g.add(this.tractor);
    // éclairage intérieur de la remorque
    const lamp = new THREE.PointLight(0xfff1d6, 9, 15, 1);
    lamp.position.set(0, 2.5, -6);
    g.add(lamp);
    return g;
  }

  // Commandes du poste de quai
  dockToggleLock() { this.dock.locked = !this.dock.locked; return this.dock.locked; }
  dockToggleLeveler() {
    const d = this.dock;
    d.levTarget = d.levTarget ? 0 : 1;
    return d.levTarget;
  }
  dockReset(opts = {}) {
    Object.assign(this.dock, { trailer: true, locked: false, leveler: 0, levTarget: 0, offset: 0, pull: 0, tractor: false, lastCreep: -9, container: false }, opts);
    this.setTrailerLook(!!this.dock.container);
    if (opts.leveler) this.dock.levTarget = this.dock.leveler;
    this.updateDock(0, null);
  }

  // Film « conteneur » (Prévention) : la remorque prend l'aspect d'un conteneur maritime sur châssis (tôle ondulée,
  // bleu acier). Toujours remis en remorque blanche par dockReset() (films, défis) et clearExercise().
  setTrailerLook(container) {
    const m = mats.trwhite;
    if (!m || !!this.containerLook === container) return;
    this.containerLook = container;
    if (container) {
      if (!this.corrTex) {
        const c = document.createElement('canvas'); c.width = 64; c.height = 8;
        const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 64, 0);
        gr.addColorStop(0, '#6f8fae'); gr.addColorStop(0.25, '#ffffff'); gr.addColorStop(0.5, '#9fb6cc'); gr.addColorStop(0.75, '#4d6b88'); gr.addColorStop(1, '#6f8fae');
        g.fillStyle = gr; g.fillRect(0, 0, 64, 8);
        const t = this.corrTex = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(40, 1);
      }
      m.map = this.corrTex; m.color.set(0x2f6496); m.roughness = 0.75; m.metalness = 0.25;
    } else {
      m.map = null; m.color.set(0xe9ecef); m.roughness = 0.6; m.metalness = 0;
    }
    m.needsUpdate = true;
  }

  // Pile de portes sur une palette longue (film « conteneur ») : portes couchées en travers des fourches, longerons dans le
  // sens des fourches. Objet libre (pas dans this.pallets) : le film le place lui-même, puis le laisse tomber (addFalling).
  // Origine : centre du dessous de la palette ; repère local : x = longueur des portes, z = sens des fourches.
  addDoorPile({ mass = 910, straps = false, n = 22 } = {}) {
    const g = new THREE.Group();
    const L = 2.1, D = 0.95, deck = 0.15, t = 0.043;
    const wood = mat('wood', { map: woodTexture(), roughness: 0.9 });
    for (const sx of [-1.0, -0.56, 0.56, 1.0]) g.add(box(0.07, 0.12, D, wood, sx, 0.06, 0));
    for (let i = 0; i < 5; i++) g.add(box(L, 0.03, 0.13, wood, 0, 0.135, -D / 2 + 0.065 + i * ((D - 0.13) / 4)));
    const door = mat('doorslab', { color: 0xd8cdb6, roughness: 0.8 });
    const edge = mat('dooredge', { color: 0xa88f6a, roughness: 0.85 });
    for (let i = 0; i < n; i++) {
      const d = box(2.03, t * 0.92, 0.86, i % 4 === 3 ? edge : door, Math.sin(i * 2.3) * 0.012, deck + t * (i + 0.5), Math.cos(i * 1.7) * 0.01);
      g.add(d);
    }
    const H = deck + n * t;
    if (straps) {
      const sm = mat('strap', { color: 0x1d3f8f, roughness: 0.6 });
      for (const sx of [-0.62, 0.62]) {
        g.add(box(0.05, 0.012, 0.9, sm, sx, H + 0.006, 0));
        for (const sz of [-1, 1]) g.add(box(0.05, H - 0.02, 0.012, sm, sx, H / 2, sz * 0.437));
      }
    }
    // étiquette de masse, sur les deux faces longues
    const tag = textTexture(`${mass} kg`, { w: 256, h: 128, bg: '#ffffff', color: '#111', font: 'bold 64px sans-serif', border: '#c0392b' });
    for (const sz of [1, -1]) {
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), new THREE.MeshBasicMaterial({ map: tag }));
      pl.position.set(0, deck + n * t * 0.5, sz * 0.437);
      if (sz < 0) pl.rotation.y = Math.PI;
      g.add(pl);
    }
    g.rotation.order = 'YXZ';
    this.exGroup.add(g);
    return { mesh: g, mass, height: H, w: L, d: D, loadGroup: null };
  }

  trailerRearZ() { return DOCK.wallZ - DOCK.gap - this.dock.offset; }

  // Le chariot est-il dans la remorque (ou sur la lèvre du niveleur) ?
  inTrailer(x, z) {
    if (this.open) return false;
    return x > DOCK.inX0 - 0.3 && x < DOCK.inX1 + 0.3 && z < DOCK.wallZ;
  }

  updateDock(dt, fl) {
    const d = this.dock;
    // la remorque recule si personne ne la retient : départ du camion (démo) ou freinages du chariot
    if (d.pull) d.offset += d.pull * dt;
    if (fl && d.trailer && !d.locked && this.inTrailer(fl.x, fl.z) && Math.abs(fl.accLong || 0) > 2.2 && this.time - d.lastCreep > 0.8) {
      d.lastCreep = this.time;
      d.offset += 0.06;
      this.onDockEvent && this.onDockEvent('trailer_moved', { offset: d.offset });
    }
    // niveleur : la lèvre se déploie (repose sur la remorque) ou se rabat
    d.leveler += Math.sign(d.levTarget - d.leveler) * Math.min(Math.abs(d.levTarget - d.leveler), dt * 0.6);
    const supported = d.trailer && d.offset < 0.25;
    const down = d.leveler * (supported ? 1 : 0);
    // repliée = verticale vers le bas ; déployée = horizontale (posée sur le plancher de la remorque)
    const ang = (1 - down) * (Math.PI / 2) + (d.leveler > 0 && !supported ? 0.2 : 0);
    this.levLip.rotation.x = -ang;
    this.trailer.visible = d.trailer;
    this.trailer.position.set((DOCK.x0 + DOCK.x1) / 2, 0, this.trailerRearZ());
    this.tractor.visible = d.tractor;
    // voyants : vert = remorque retenue, on peut entrer ; rouge = interdit
    this.lightGreen.material.emissiveIntensity = d.locked ? 1.4 : 0.05;
    this.lightRed.material.emissiveIntensity = d.locked ? 0.05 : 1.4;
  }

  // ------------------------------------------------------------- Types de plancher
  // Aspect de chaque sol (texture, rugosité) : l'époxy est lustré, le carrelage et le béton usé sont mats
  floorLook(type, repeat) {
    if (type === 'epoxy') return { map: epoxyTexture(repeat), roughness: 0.28, metalness: 0.05 };
    if (type === 'carrelage') return { map: tileTexture(repeat), roughness: 0.6, metalness: 0 };
    if (type === 'inegal') return { map: wornConcreteTexture(repeat), roughness: 0.95, metalness: 0 };
    return { map: concreteTexture(), roughness: 0.92, metalness: 0 };
  }

  // Sol de tout l'entrepôt (conduite libre)
  setFloor(type = 'beton') {
    const F = FLOORS[type] || FLOORS.beton;
    this.baseFloor = F;
    if (!this.floorTex[F.id]) this.floorTex[F.id] = this.floorLook(F.id).map;
    const L = this.floorLook(F.id);
    this.floorMat.map = this.floorTex[F.id];
    this.floorMat.roughness = L.roughness; this.floorMat.metalness = L.metalness;
    this.floorMat.needsUpdate = true;
  }

  // Bande de sol différente (défi des planchers). Le béton usé est réellement ondulé : le maillage suit
  // le même relief que celui ressenti par le chariot.
  addFloorZone(type, minX, maxX, minZ, maxZ, label) {
    const F = FLOORS[type];
    const w = maxX - minX, d = maxZ - minZ;
    const per = type === 'carrelage' ? 2.4 : type === 'epoxy' ? 4 : 5;
    const look = this.floorLook(type, [w / per, d / per]);
    const segX = F.vib ? Math.ceil(w * 6) : 1, segZ = F.vib ? Math.ceil(d * 6) : 1;
    const geo = new THREE.PlaneGeometry(w, d, segX, segZ);
    geo.rotateX(-Math.PI / 2);
    const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, 0.003 + Math.max(-0.002, F.h(cx + pos.getX(i), cz + pos.getZ(i))));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(look));
    m.position.set(cx, 0, cz);
    m.receiveShadow = true;
    this.exGroup.add(m);
    if (label) {
      const t = textTexture(label, { w: 1024, h: 128, color: '#f5b800', font: 'bold 64px sans-serif' });
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
      sp.scale.set(4, 0.5, 1);
      sp.position.set(cx, 2.6, cz);
      this.exGroup.add(sp);
    }
    const z = { type, F, minX, maxX, minZ, maxZ };
    this.floorZones.push(z);
    return z;
  }

  // Sol sous un point : bande du défi, sinon sol de l'entrepôt
  floorAt(x, z) {
    for (const f of this.floorZones) if (x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ) return f.F;
    return this.baseFloor;
  }

  // Relief du plancher (s'ajoute au niveau du sol ; nul sur le quai, la rampe et la plateforme)
  bumpAt(x, z) {
    const F = this.floorAt(x, z);
    if (!F.vib || this.groundAt(x, z) !== 0) return 0;
    return Math.max(-0.002, F.h(x, z));
  }

  // Hauteur du sol sous un point (quai, remorque, cour, rampe, plateforme)
  groundAt(x, z) {
    if (this.open) return 0;
    const D = DOCK, d = this.dock;
    if (z < D.wallZ) {
      if (d && d.leveler > 0.95 && d.trailer && d.offset < 0.25 && x > D.levX0 && x < D.levX1 && z >= D.wallZ - D.lipLen) return 0;
      if (d && d.trailer) {
        const rear = this.trailerRearZ();
        if (x > D.inX0 && x < D.inX1 && z <= rear && z >= rear - D.trailerLen) return 0;
      }
      return D.yard;
    }
    const P = PLATFORM, R = RAMP;
    if (x >= P.x0 && x <= P.x1 && z >= P.z0 && z <= P.z1) return P.h;
    if (x >= R.x0 && x <= R.x1 && z >= R.z0 && z <= R.z1) return R.h * (x - R.x0) / (R.x1 - R.x0);
    return 0;
  }

  // Coupe du décor le long d'une droite (chute du chariot au bord du quai) : s = distance le long de (ux, uz)
  // depuis (x0, z0). H[i] = hauteur du sol (le plus haut sous la largeur du chariot), plein dessous ;
  // rects = pièces suspendues de la remorque (plancher, pare-chocs, essieux, toit), ouvertes dessous.
  fallSection(x0, z0, ux, uz, sA, sB, ds = 0.02) {
    const D = DOCK, d = this.dock, n = Math.ceil((sB - sA) / ds), H = new Float32Array(n);
    const trailer = !this.open && d && d.trailer;
    const rear = trailer ? this.trailerRearZ() : 0, front = rear - D.trailerLen;
    const under = (x, z) => trailer && x > D.x0 && x < D.x1 && z < rear && z > front;   // sous la remorque : vide
    for (let i = 0; i < n; i++) {
      const s = sA + (i + 0.5) * ds;
      let h = -Infinity;
      for (const o of [-0.45, 0, 0.45]) {
        const x = x0 + ux * s - uz * o, z = z0 + uz * s + ux * o;
        h = Math.max(h, under(x, z) ? D.yard : this.groundAt(x, z));
      }
      H[i] = h;
    }
    const rects = [];
    if (trailer && Math.abs(uz) > 0.3) {
      const seg = (za, zb, y0, y1) => { const a = (za - z0) / uz, b = (zb - z0) / uz; rects.push([Math.min(a, b), Math.max(a, b), y0, y1]); };
      seg(front, rear, -0.25, 0);                              // châssis-plancher
      seg(rear - 0.41, rear - 0.29, -0.81, -0.69);             // pare-chocs arrière
      seg(rear - 3.6, rear - 1.3, D.yard, D.yard + 1.1);       // roues et essieux
      seg(rear - 0.12, rear, D.roof - 0.05, D.roof + 0.1);     // traverse du haut de la porte
      seg(front, rear, D.roof, D.roof + 0.08);                 // toit
    }
    return { s0: sA, ds, H, rects };
  }

  // Obstacles mobiles de la remorque (parois, toit) — suivent son déplacement
  trailerObstacles() {
    if (this.open) return [];
    const d = this.dock, D = DOCK;
    if (!d || !d.trailer) return [];
    const rear = this.trailerRearZ(), front = rear - D.trailerLen;
    if (this.trailerObs && this.trailerObs.rear === rear) return this.trailerObs.list;
    const o = (x0, x1, z0, z1, y0, y1, label) => ({ obb: aabbOBB(x0, x1, z0, z1), y0, y1, kind: 'truck', label });
    this.trailerObs = { rear, list: null };
    return this.trailerObs.list = [
      o(D.x0, D.inX0, front, rear, 0, D.roof, 'paroi de la remorque'),
      o(D.inX1, D.x1, front, rear, 0, D.roof, 'paroi de la remorque'),
      o(D.x0, D.x1, front - 0.08, front, 0, D.roof, 'paroi avant de la remorque'),
      o(D.x0, D.x1, front, rear, D.roof, D.roof + 0.1, 'toit de la remorque'),
    ];
  }

  // ------------------------------------------------------------ Rampe et plateforme
  buildRamp() {
    const R = RAMP, P = PLATFORM, s = this.root;
    const concrete = mat('rampconc', { color: 0xa4a7ab, roughness: 0.95 });
    const L = R.x1 - R.x0;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0); shape.lineTo(L, 0); shape.lineTo(L, R.h); shape.lineTo(0, 0);
    const wedge = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: R.z1 - R.z0, bevelEnabled: false }), concrete);
    wedge.position.set(R.x0, 0, R.z0);
    wedge.receiveShadow = wedge.castShadow = true;
    s.add(wedge);
    // stries antidérapantes et bordures jaunes de la rampe
    const ang = Math.atan2(R.h, L);
    for (let i = 1; i < 16; i++) {
      const x = R.x0 + i * L / 16;
      s.add(box(0.06, 0.012, R.z1 - R.z0 - 0.3, mat('rampgroove', { color: 0x7d8086 }), x, R.h * (x - R.x0) / L + 0.006, (R.z0 + R.z1) / 2, false));
    }
    for (const z of [R.z0 - 0.06, R.z1 + 0.06]) {
      const curb = box(Math.hypot(L, R.h), 0.18, 0.12, mat('guard', {}), (R.x0 + R.x1) / 2, R.h / 2 + 0.09, z);
      curb.rotation.z = ang;
      s.add(curb);
      this.addObstacle(R.x0, R.x1, z - 0.06, z + 0.06, 0, R.h + 0.2, 'structure', 'bordure de la rampe');
    }
    // plateforme surélevée
    s.add(box(P.x1 - P.x0, P.h, P.z1 - P.z0, concrete, (P.x0 + P.x1) / 2, P.h / 2, (P.z0 + P.z1) / 2));
    // bords de la plateforme (le chariot ne peut y monter que par la rampe)
    this.addObstacle(P.x0, P.x1, P.z0, P.z0 + 0.1, 0, P.h, 'structure', 'bord de la plateforme');
    this.addObstacle(P.x0, P.x1, P.z1 - 0.1, P.z1, 0, P.h, 'structure', 'bord de la plateforme');
    this.addObstacle(P.x0, P.x0 + 0.1, P.z0, R.z0, 0, P.h, 'structure', 'bord de la plateforme');
    this.addObstacle(P.x0, P.x0 + 0.1, R.z1, P.z1, 0, P.h, 'structure', 'bord de la plateforme');
    this.surfaces.push({ obb: aabbOBB(P.x0 + 0.1, P.x1 - 0.1, P.z0 + 0.1, P.z1 - 0.1), y: P.h, kind: 'platform' });
    // garde-corps (sauf à l'arrivée de la rampe)
    const rail = mat('guard', {});
    const railRun = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0), ang2 = Math.atan2(x1 - x0, z1 - z0);
      for (const y of [P.h + 0.5, P.h + 1.0]) {
        const r = box(0.05, 0.05, len, rail, (x0 + x1) / 2, y, (z0 + z1) / 2);
        r.rotation.y = ang2;
        s.add(r);
      }
      const n = Math.max(2, Math.round(len / 1.5) + 1);
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        s.add(box(0.06, 1.05, 0.06, rail, x0 + (x1 - x0) * t, P.h + 0.52, z0 + (z1 - z0) * t));
      }
      this.addObstacle(Math.min(x0, x1) - 0.05, Math.max(x0, x1) + 0.05, Math.min(z0, z1) - 0.05, Math.max(z0, z1) + 0.05, P.h, P.h + 1.1, 'structure', 'garde-corps');
    };
    railRun(P.x0 + 0.05, P.z0 + 0.05, P.x1 - 0.05, P.z0 + 0.05);
    railRun(P.x0 + 0.05, P.z1 - 0.05, P.x1 - 0.05, P.z1 - 0.05);
    railRun(P.x0 + 0.05, P.z0 + 0.05, P.x0 + 0.05, R.z0 - 0.15);
    railRun(P.x0 + 0.05, R.z1 + 0.15, P.x0 + 0.05, P.z1 - 0.05);
    // panneaux
    this.sign(13.2, 8.6, -Math.PI / 2, 'PENTE 7,5 %', '#1f4fa8');
    this.sign(13.2, 12.4, -Math.PI / 2, 'CHARGE EN AMONT', '#c0392b');
  }

  sign(x, z, ry, text, color, sub = null) {
    const poleMat = mat('pole', { color: 0x888888, metalness: 0.6, roughness: 0.4 });
    const pole = box(0.06, 2.2, 0.06, poleMat, x, 1.1, z);
    this.root.add(pole);
    const t = textTexture(text, { w: 512, h: 256, bg: color, color: '#ffffff', font: 'bold 84px sans-serif', border: '#ffffff', sub, subFont: 'bold 44px sans-serif' });
    for (const flip of [0, Math.PI]) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshStandardMaterial({ map: t }));
      panel.position.set(x, 2.3, z);
      panel.rotation.y = ry + flip;
      this.root.add(panel);
    }
    this.addObstacle(x - 0.08, x + 0.08, z - 0.08, z + 0.08, 0, 2.6, 'structure', 'poteau de signalisation');
  }

  buildDecor() {
    this.buildStations();
    // Rangées de palettes stockées au sol (décor, obstacles) au nord-ouest
    for (let i = 0; i < 4; i++) {
      this.decorStack(-26 + i * 1.4, 4, 2);
    }
  }

  // Affiche murale (texte sur panneau)
  placard(x, y, z, ry, w, h, text, opts = {}) {
    const t = textTexture(text, Object.assign({ w: 512, h: Math.round(512 * h / w), bg: '#ffffff', color: '#111', font: 'bold 64px sans-serif', border: '#c0392b' }, opts));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
    m.position.set(x, y, z);
    m.rotation.y = ry;
    this.root.add(m);
    return m;
  }

  // Postes de service (nord-ouest) : propane, recharge de batteries, plateforme de travail, accessoires
  buildStations() {
    const steel = mat('stgrey', { color: 0x9aa3ad, roughness: 0.5, metalness: 0.6 });
    const red = mat('extred', { color: 0xc0392b, roughness: 0.5 });
    const yellow = mat('styellow', { color: 0xf2c200, roughness: 0.6 });
    const dark = mat('stdark', { color: 0x2c3138, roughness: 0.6, metalness: 0.3 });
    const extinguisher = (x, z) => {
      const e = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 14), red);
      e.position.set(x, 1.05, z); this.root.add(e);
      this.root.add(box(0.03, 0.12, 0.03, dark, x, 1.36, z));
    };
    this.stations = {};

    // --- Cage d'entreposage des bouteilles de propane (barreaux, toit, bouteilles couchées valve en haut)
    const cx = -27.5, cz = 11.9, cw = 2.6, cd = 1.4, ch = 2.0;
    this.root.add(box(cw, 0.05, cd, steel, cx, ch, cz, false));
    for (let i = 0; i <= 12; i++) {
      const x = cx - cw / 2 + i * cw / 12;
      this.root.add(box(0.025, ch, 0.025, steel, x, ch / 2, cz - cd / 2, false));
    }
    for (const sx of [-1, 1]) for (let i = 0; i <= 6; i++) this.root.add(box(0.025, ch, 0.025, steel, cx + sx * cw / 2, ch / 2, cz - cd / 2 + i * cd / 6, false));
    for (const y of [0.05, 1.0, 1.95]) this.root.add(box(cw, 0.04, 0.04, steel, cx, y, cz - cd / 2, false));
    const tankMat = mat('tank', { color: 0xe6e6e6, roughness: 0.4, metalness: 0.5 });
    const valveMat = mat('valve', { color: 0xb08d2a, roughness: 0.4, metalness: 0.8 });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.8, 18), tankMat);
      t.rotation.x = Math.PI / 2;
      t.position.set(cx - 0.9 + i * 0.6, 0.25 + j * 0.85, cz);
      t.castShadow = true;
      this.root.add(t);
      this.root.add(box(0.06, 0.08, 0.06, valveMat, t.position.x, t.position.y + 0.06, cz - 0.42));
      this.root.add(box(cw - 0.1, 0.03, cd - 0.1, steel, cx, 0.05 + j * 0.85, cz, false));
    }
    this.addObstacle(cx - cw / 2, cx + cw / 2, cz - cd / 2, cz + cd / 2, 0, ch, 'structure', 'cage à propane');
    this.placard(cx, 2.35, cz - cd / 2 - 0.01, Math.PI, 1.6, 0.5, 'PROPANE', { bg: '#c0392b', color: '#fff', font: 'bold 110px sans-serif', sub: 'INFLAMMABLE', subFont: 'bold 56px sans-serif', border: null });
    this.placard(cx + 1.0, 1.55, cz - cd / 2 - 0.02, Math.PI, 0.5, 0.5, 'INTERDIT', { font: 'bold 110px sans-serif', sub: 'DE FUMER', subFont: 'bold 100px sans-serif' });
    extinguisher(cx + cw / 2 + 0.25, cz - 0.3);
    this.stations.propane = { cam: { pos: [-22.6, 2.5, 7.6], look: [-26.6, 0.9, 11.2] }, pose: { x: -26.2, z: 9.6, h: Math.PI } };

    // --- Poste de recharge des batteries (mur ouest) : chargeur, batterie, douche oculaire
    const bz = 7.6;
    this.root.add(box(0.35, 0.9, 0.7, mat('charger', { color: 0x2d5f8a, roughness: 0.5, metalness: 0.3 }), -29.75, 1.25, bz, false));
    this.root.add(box(0.02, 0.18, 0.3, mat('chscreen', { color: 0x9fe2a0, emissive: 0x2a7a2c, emissiveIntensity: 0.6 }), -29.57, 1.45, bz));
    // batterie de traction sur son support
    this.root.add(box(1.1, 0.5, 0.9, dark, -28.7, 0.25, bz));
    const batt = box(1.0, 0.62, 0.8, mat('batt', { color: 0x3b4048, roughness: 0.6 }), -28.7, 0.81, bz);
    this.root.add(batt);
    const capMat = mat('cellcap', { color: 0xe9e9e9, roughness: 0.5 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) this.root.add(box(0.07, 0.03, 0.07, capMat, -29.08 + i * 0.15, 1.13, bz - 0.27 + j * 0.18, false));
    this.root.add(box(0.2, 0.12, 0.14, red, -28.15, 1.0, bz, false));     // connecteur
    const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(-29.57, 1.0, bz), new THREE.Vector3(-29.3, 0.4, bz + 0.5), new THREE.Vector3(-28.4, 0.35, bz + 0.55), new THREE.Vector3(-28.05, 1.0, bz)]), 24, 0.025, 8), dark);
    this.root.add(cable);
    this.addObstacle(-30, -28.1, bz - 0.5, bz + 0.5, 0, 1.7, 'structure', 'poste de recharge');
    // douche oculaire
    this.root.add(box(0.06, 1.0, 0.06, steel, -29.85, 0.5, bz + 1.6));
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.12, 18), mat('eyewash', { color: 0x2ecc71, roughness: 0.4 }));
    bowl.position.set(-29.65, 1.05, bz + 1.6); this.root.add(bowl);
    this.placard(-29.97, 1.9, bz + 1.6, Math.PI / 2, 0.7, 0.45, 'DOUCHE', { bg: '#1e8449', color: '#fff', font: 'bold 96px sans-serif', sub: 'OCULAIRE', border: null });
    this.placard(-29.97, 2.45, bz, Math.PI / 2, 2.0, 0.5, 'RECHARGE DES BATTERIES', { bg: '#f2c200', color: '#111', font: 'bold 52px sans-serif', sub: 'Ventiler · Interdit de fumer · ÉPI', subFont: 'bold 34px sans-serif', border: '#111' });
    extinguisher(-29.8, bz - 1.2);
    this.stations.battery = { cam: { pos: [-25.4, 2.1, 5.0], look: [-29.3, 1.0, 8.3] }, pose: { x: -23, z: 1.6, h: Math.PI / 2 } };

    // --- Plateforme de travail (nacelle) pour chariot élévateur
    const px = -14.5, pz = 10.6;
    const pf = new THREE.Group();
    pf.add(box(1.2, 0.1, 1.2, mat('pfdeck', { color: 0x7f8c8d, roughness: 0.9, metalness: 0.4 }), 0, 0.2, 0));
    // fourreaux creux (tubes rectangulaires) : les fourches s'y glissent sans traverser l'acier
    for (const sx of [-0.24, 0.24]) {
      const t = 0.012;
      pf.add(box(0.2, t, 1.15, dark, sx, 0.14 - t / 2, 0));            // dessus (sous le plancher)
      pf.add(box(0.2, t, 1.15, dark, sx, 0.02 + t / 2, 0));            // dessous
      for (const e of [-1, 1]) pf.add(box(t, 0.12, 1.15, dark, sx + e * (0.1 - t / 2), 0.08, 0));   // flancs
    }
    for (const [x, z] of [[-0.58, -0.58], [0.58, -0.58], [-0.58, 0.58], [0.58, 0.58]]) pf.add(box(0.04, 1.1, 0.04, yellow, x, 0.8, z));
    for (const y of [0.75, 1.32]) {
      pf.add(box(1.2, 0.04, 0.04, yellow, 0, y, -0.58)); pf.add(box(0.04, 0.04, 1.2, yellow, -0.58, y, 0)); pf.add(box(0.04, 0.04, 1.2, yellow, 0.58, y, 0));
      pf.add(box(0.5, 0.04, 0.04, yellow, -0.35, y, 0.58));
    }
    pf.add(box(1.2, 0.12, 0.02, yellow, 0, 0.31, 0.59)); pf.add(box(0.02, 0.12, 1.2, yellow, -0.59, 0.31, 0)); pf.add(box(0.02, 0.12, 1.2, yellow, 0.59, 0.31, 0));
    pf.add(box(0.03, 1.6, 0.6, mat('pfscreen', { color: 0xbdc3c7, roughness: 0.4, metalness: 0.5, wireframe: true }), 0, 1.05, -0.62));   // grillage côté mât
    for (const y of [0.75, 1.32]) pf.add(box(0.6, 0.045, 0.045, red, 0.28, y, 0.58));   // porte à fermeture automatique
    const anchor = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 16), dark); anchor.position.set(0.5, 1.0, 0.5); pf.add(anchor);
    const plate = this.placard(0, 0.55, 0.61, 0, 0.36, 0.2, 'MAX 225 kg', { font: 'bold 70px sans-serif', border: '#111' });
    this.root.remove(plate); pf.add(plate);
    pf.position.set(px, 0, pz);
    this.root.add(pf);
    this.platformMesh = pf;
    this.addObstacle(px - 0.62, px + 0.62, pz - 0.62, pz + 0.62, 0.14, 1.4, 'structure', 'plateforme de travail');
    this.stations.lift = { cam: { pos: [-10.6, 2.3, 11.6], look: [-14.6, 0.9, 10.0] }, pose: { x: -14.5, z: 8.9, h: 0 } };

    // --- Râtelier d'accessoires (mur nord) : rallonges de fourches, déplaceur latéral, potence
    const ax = -20.5, az = 13.45;
    this.root.add(box(2.6, 0.06, 0.5, steel, ax, 0.9, az, false));
    this.root.add(box(2.6, 0.06, 0.5, steel, ax, 0.3, az, false));
    for (const sx of [-1.25, 1.25]) this.root.add(box(0.06, 1.6, 0.5, steel, ax + sx, 0.8, az, false));
    for (const sx of [-0.8, -0.45]) this.root.add(box(0.13, 0.1, 1.6, dark, ax + sx, 0.98, az - 0.4));   // rallonges
    this.root.add(box(1.0, 0.45, 0.18, mat('shifter', { color: 0x34495e, roughness: 0.5, metalness: 0.5 }), ax + 0.55, 0.56, az));   // déplaceur latéral
    this.root.add(box(0.15, 0.15, 1.6, yellow, ax + 0.6, 1.05, az - 0.4));   // potence
    this.root.add(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 16), dark).translateX(ax + 0.6).translateY(0.93).translateZ(az - 1.15));
    this.addObstacle(ax - 1.3, ax + 1.3, az - 1.25, az + 0.3, 0, 1.6, 'structure', 'râtelier d\'accessoires');
    this.placard(ax, 2.1, az + 0.27, Math.PI, 2.2, 0.45, 'ACCESSOIRES', { bg: '#2c3e50', color: '#fff', font: 'bold 80px sans-serif', sub: 'Approuvés par le fabricant seulement', subFont: 'bold 32px sans-serif', border: null });
    this.stations.accessory = { cam: { pos: [-18.6, 2.6, 7.4], look: [-19.6, 0.9, 12.3] }, pose: { x: -16.2, z: 11.6, h: -Math.PI / 2 } };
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
    this.addObstacle(x - 0.5, x + 0.5, z - 0.6, z + 0.6, 0, y, 'structure', 'palettes entreposées');
  }

  // ---------------------------------------------------------------- Exercice
  // Terrain d'essai (extérieur) : l'entrepôt est masqué et ses obstacles retirés ; ciel et brume de plein air
  setOpen(on) {
    on = !!on;
    if (on === !!this.open) return;
    if (on && !this.terrain) {
      this.terrain = buildTerrain();
      this.scene.add(this.terrain.group);
    }
    this.open = on;
    if (on) {
      this.savedStatic = { obs: this.staticObstacles, surf: this.surfaces, bg: this.scene.background, fog: this.scene.fog };
      this.staticObstacles = this.terrain.obstacles.slice();
      this.surfaces = (this.terrain.surfaces || []).slice();   // palettier et camion du parcours de base
      this.scene.background = new THREE.Color(0xb9d4ea);
      this.scene.fog = new THREE.Fog(0xc8dbe9, 70, 190);
    } else if (this.savedStatic) {
      this.staticObstacles = this.savedStatic.obs;
      this.surfaces = this.savedStatic.surf;
      this.scene.background = this.savedStatic.bg;
      this.scene.fog = this.savedStatic.fog;
    }
    this.root.visible = !on;
    if (this.terrain) this.terrain.group.visible = on;
    if (!on && this.stopBand) this.stopBand.group.visible = false;
  }

  clearExercise() {
    this.setOpen(false);
    this.setTrailerLook(false);
    // libère la mémoire vidéo des objets de l'exercice précédent (géométries et textures)
    const free = (o) => o && o.traverse((m) => {
      if (m.geometry) m.geometry.dispose();
      for (const mt of [].concat(m.material || [])) if (mt.map) mt.map.dispose();
    });
    for (const p of this.pallets) { this.scene.remove(p.mesh); free(p.mesh); }
    for (const c of this.cones) { this.exGroup.remove(c.mesh); free(c.mesh); }
    for (const p of this.pedestrians) { this.scene.remove(p.mesh); free(p.mesh); }
    this.exGroup.children.forEach(free);
    this.pallets = [];
    this.cones = [];
    this.pedestrians = [];
    this.falling = [];
    this.pulsers = [];
    this.activeCp = null;
    this.cps = [];
    this.floorZones = [];
    if (this.floorMat) this.setFloor('beton');
    if (this.guide) this.guide.visible = false;
    if (this.arrows) this.arrows.forEach((g) => { g.visible = false; });
    while (this.exGroup.children.length) this.exGroup.remove(this.exGroup.children[0]);
  }

  // width / stringers : palette hors standard (largeur et position des longerons). Les fourches doivent
  // entrer entre deux longerons : avec une palette large ou étroite, il faut régler le positionneur.
  addPallet({ id, x, z, h = 0, baseY = 0, mass = 600, load = 'boxes', loadH = 0.9, color = null, len = 4.2, unstable = null, width = null, stringers = null }) {
    const g = new THREE.Group();
    const woodMat = mat('wood', { map: woodTexture(), roughness: 0.9 });
    const PW = width || PALLET.W, ks = PW / PALLET.W;
    for (const sx of stringers || PALLET.STRINGERS) g.add(box(0.06, 0.12, PALLET.D, woodMat, sx, 0.06, 0));
    for (let i = 0; i < 7; i++) {
      const z0 = -PALLET.D / 2 + 0.06 + i * ((PALLET.D - 0.12) / 6);
      g.add(box(PW, 0.03, 0.12, woodMat, 0, 0.135, z0));
    }
    let height = PALLET.DECK;
    let loadGroup = null;   // charge séparée de la palette (bloc de béton) : elle peut glisser à l'impact
    if (load === 'boxes') {
      const cb = new THREE.MeshStandardMaterial({ map: cardboardTexture(id), roughness: 0.9 });
      g.add(box(0.95 * ks, loadH, 1.1, cb, 0, PALLET.DECK + loadH / 2, 0));
      // film étirable
      const film = new THREE.Mesh(new THREE.BoxGeometry(0.95 * ks + 0.02, loadH * 0.9, 1.12),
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
      loadGroup = new THREE.Group();
      loadGroup.add(box(0.95, loadH, 1.15, bm, 0, PALLET.DECK + loadH / 2, 0));
      g.add(loadGroup);
      height += loadH;
    } else if (load === 'long') {
      // botte de profilés / madriers, perpendiculaire aux fourches, cerclée, drapeaux rouges aux bouts
      const lm = mat('lumber', { map: woodTexture(), color: 0xe0c08a, roughness: 0.85 });
      const sm = mat('steelband', { color: 0x30343a, roughness: 0.4, metalness: 0.7 });
      const rows = 3, cols = 5, s = loadH / rows, dz = 0.9 / cols;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        g.add(box(len, s * 0.94, dz * 0.94, lm, 0, PALLET.DECK + s * (r + 0.5), -0.45 + dz * (c + 0.5)));
      }
      for (const bx of [-len * 0.35, 0.55, -0.55, len * 0.35]) g.add(box(0.04, loadH + 0.02, 0.93, sm, bx, PALLET.DECK + loadH / 2, 0));
      const flagMat = mat('flagred', { color: 0xe02020, roughness: 0.6, side: THREE.DoubleSide });
      for (const sx of [-1, 1]) {
        const f = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), flagMat);
        f.position.set(sx * (len / 2 + 0.02), PALLET.DECK + loadH - 0.1, 0);
        f.rotation.y = Math.PI / 2;
        g.add(f);
      }
      height += loadH;
    } else if (load === 'unstable') {
      // cartons empilés sans film, rangées décalées : centre de gravité haut et instable
      const cb = new THREE.MeshStandardMaterial({ map: cardboardTexture(id), roughness: 0.9 });
      const layers = 4, lh = loadH / layers;
      const offs = [[0, 0, 0.42, 1.0], [0.04, -0.05, 0.4, 0.95], [-0.05, 0.06, 0.38, 0.9], [0.06, 0.02, 0.32, 0.7]];
      for (let i = 0; i < layers; i++) {
        const [ox, oz, hw, dd] = offs[i];
        for (const sx of [-1, 1]) g.add(box(hw * 0.98, lh * 0.97, dd, cb, ox + sx * hw / 2, PALLET.DECK + lh * (i + 0.5), oz));
      }
      height += loadH;
    }
    // étiquette
    const tag = textTexture(id, { w: 256, h: 128, bg: '#ffffff', color: '#111', font: 'bold 54px sans-serif', sub: `${mass} kg`, subFont: 'bold 40px sans-serif', border: '#c0392b' });
    const tagMat = new THREE.MeshBasicMaterial({ map: tag, side: THREE.FrontSide });
    const sprite = new THREE.Group();
    const faceZ = load === 'long' ? 0.47 : load === 'drums' ? 0.53 : load === 'blocks' ? 0.585 : load ? 0.565 : PALLET.D / 2 + 0.005;
    const tagY = load ? PALLET.DECK + Math.min(loadH, 1.2) * 0.5 : PALLET.DECK - 0.05;
    for (const sz of [1, -1]) {
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.22), tagMat);
      plate.position.set(0, tagY, sz * faceZ);
      if (sz < 0) plate.rotation.y = Math.PI;
      sprite.add(plate);
    }
    (loadGroup || g).add(sprite);
    this.scene.add(g);
    const p = { id, x, z, h, baseY, mass, height, mesh: g, carried: false, tilt: 0, sprite, load, loadGroup };
    if (load === 'long') p.w = len;
    else if (width) p.w = width;
    if (stringers) p.stringers = stringers;
    if (unstable) p.unstable = Object.assign({ lat: 1.0, lon: 2.0, over: 0 }, unstable);
    p.obb = () => makeOBB(p.x, p.z, (p.w || PALLET.W) / 2, PALLET.D / 2, p.h);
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
    g.add(coneQC());   // cône de chantier québécois (src/signalisation-qc.js)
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
    // personnage commun des formations (src/personnage.js) : veste haute visibilité, casque, visage
    const fig = new Personnage({ role: 'pieton', gilet: vest });
    this.scene.add(fig.g);
    const p = { path, idx: 1, x: path[0][0], z: path[0][1], h: 0, speed, mesh: fig.g, fig, legs: fig.legs, arms: fig.arms, phase: 0, waiting: false, scripted: false };
    this.pedestrians.push(p);
    return p;
  }

  // Aire d'entreposage peinte au sol (films de Prévention : réception, préparation) : contour jaune et nom peint au sol.
  // rz : rotation du texte (0 : il se lit depuis le nord ; Math.PI : depuis le sud) ; lx, lw : centre et largeur du texte.
  // Retirée avec l'exercice.
  addFloorArea(minX, maxX, minZ, maxZ, label, rz = Math.PI, lx = (minX + maxX) / 2, lw = 3.2) {
    const lm = mat('line' + 0xf2c200, { color: 0xf2c200, roughness: 0.6 });
    for (const [x0, z0, x1, z1] of [[minX, minZ, maxX, minZ], [minX, maxZ, maxX, maxZ], [minX, minZ, minX, maxZ], [maxX, minZ, maxX, maxZ]]) {
      const len = Math.hypot(x1 - x0, z1 - z0) + 0.1;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.1, len), lm);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = -Math.atan2(x1 - x0, z1 - z0);
      m.position.set((x0 + x1) / 2, 0.007, (z0 + z1) / 2);
      m.receiveShadow = true;
      this.exGroup.add(m);
    }
    if (label) {
      const t = textTexture(label, { w: 1024, h: 192, color: '#f2c200', font: 'bold 130px sans-serif' });
      const w = Math.min(maxX - minX - 0.4, lw), h = w * 192 / 1024;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true }));
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = rz;
      const zc = rz ? minZ + h / 2 + 0.2 : maxZ - h / 2 - 0.2;   // le long du bord d'où on le lit
      m.position.set(lx, 0.008, zc);
      m.receiveShadow = true;
      this.exGroup.add(m);
    }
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
    // Repère au sol dans l'allée, devant l'emplacement : couloir de la largeur du chariot, ligne d'axe et
    // flèche vers les lisses. Le cariste place le chariot dans ce couloir, perpendiculaire au palettier.
    const fr = RACK.rows[row], uz = Math.cos(fr.face) >= 0 ? 1 : -1, L = 2.6, Wc = 1.2;
    const zEdge = fr.zFront - uz * 0.05, zFar = zEdge - uz * L, zMid = (zEdge + zFar) / 2;
    const paint = new THREE.MeshBasicMaterial({ color: 0x2ecc71, transparent: true, opacity: 1, depthWrite: false, side: THREE.DoubleSide });
    const strip = (w, d, x, z) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), paint); q.rotation.x = -Math.PI / 2; q.position.set(x, 0.014, z); this.exGroup.add(q); };
    strip(0.12, L, bi.x - Wc / 2, zMid); strip(0.12, L, bi.x + Wc / 2, zMid);   // bords du couloir
    strip(Wc + 0.12, 0.12, bi.x, zFar);                                         // ligne d'arrêt (alignement)
    for (let k = 0; k < 4; k++) strip(0.05, 0.3, bi.x, zFar + uz * (0.35 + k * 0.5));   // axe pointillé
    const tri = new THREE.Shape(); tri.moveTo(-0.3, 0); tri.lineTo(0.3, 0); tri.lineTo(0, 0.45); tri.closePath();
    const arrow = new THREE.Mesh(new THREE.ShapeGeometry(tri), paint);
    arrow.rotation.x = -Math.PI / 2; arrow.rotation.z = uz > 0 ? Math.PI : 0;   // pointe vers le palettier
    arrow.position.set(bi.x, 0.015, zEdge - uz * 0.55);
    this.exGroup.add(arrow);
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
    sp.position.y = 1.75;
    g.add(sp);
    // onde qui s'élargit autour du point actif (attire l'œil de loin)
    const wave = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.4, 40), new THREE.MeshBasicMaterial({ color: 0xf1c40f, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    wave.rotation.x = -Math.PI / 2;
    wave.position.y = 0.02;
    wave.visible = false;
    g.add(wave);
    // disque lumineux au sol (point actif seulement)
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.15, 40), new THREE.MeshBasicMaterial({ color: 0xf1c40f, transparent: true, opacity: 0, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.012;
    disc.visible = false;
    g.add(disc);
    g.position.set(x, 0, z);
    this.exGroup.add(g);
    const cp = { x, z, n, group: g, ring, beacon, sprite: sp, wave, disc, done: false };
    (this.cps || (this.cps = [])).push(cp);
    return cp;
  }

  // idle : bleu discret ; active : jaune, pulse et onde (c'est là qu'il faut aller) ; done : vert, discret
  setCheckpointState(cp, state) {
    const color = state === 'done' ? 0x2ecc71 : state === 'active' ? 0xf1c40f : 0x3498db;
    cp.ring.material.color.setHex(color);
    cp.beacon.material.color.setHex(color);
    cp.group.visible = state !== 'hidden';
    cp.state = state;
    const active = state === 'active';
    cp.wave.visible = cp.disc.visible = active;
    cp.ring.material.opacity = active ? 0.95 : state === 'done' ? 0.35 : 0.45;
    cp.beacon.material.opacity = active ? 0.75 : 0.3;
    // colonne et numéro restent bas (sous la ligne du toit vue du siège) : visibles depuis la cabine
    cp.beacon.scale.set(active ? 2.2 : 1, active ? 0.72 : 0.6, active ? 2.2 : 1);
    cp.beacon.position.y = active ? 0.9 : 0.75;
    cp.sprite.scale.set(active ? 0.9 : 0.5, active ? 0.9 : 0.5, 1);
    cp.sprite.material.opacity = active ? 1 : 0.6;
    if (!active) { cp.sprite.position.y = 1.75; cp.ring.scale.set(1, 1, 1); }
    if (active) this.activeCp = cp; else if (this.activeCp === cp) this.activeCp = null;
  }

  // Animation du point actif : l'anneau respire, une onde s'élargit, le numéro flotte au-dessus de la colonne
  updateCheckpoints() {
    // seulement les 2 prochains points sont affichés (le point actif et le suivant) ; un point déjà passé disparaît
    const L = this.cps || [];
    if (L.length) {
      let shown = 0;
      for (const c of L) {
        const live = c.state !== 'done' && c.state !== 'hidden' && !c.done;
        c.group.visible = live && shown < 2;
        c.onMap = c.group.visible;
        if (live) shown++;
      }
    }
    const cp = this.activeCp;
    if (!cp || !cp.group.parent) return;
    const t = this.time;
    const s = 1 + 0.1 * Math.sin(t * 5);
    cp.ring.scale.set(s, s, 1);
    const k = (t % 1.3) / 1.3;
    cp.wave.scale.set(1 + k * 1.4, 1 + k * 1.4, 1);
    cp.wave.material.opacity = 0.75 * (1 - k);
    cp.disc.material.opacity = 0.12 + 0.1 * Math.sin(t * 5);
    cp.beacon.material.opacity = 0.5 + 0.3 * Math.sin(t * 5);
    cp.sprite.position.y = 2.0 + 0.08 * Math.sin(t * 3);
  }

  // Flèche au sol devant le chariot, tournée vers la prochaine destination (masquée tout près du but)
  updateGuide(fl, dest) {
    if (!this.guide) {
      const shape = new THREE.Shape();
      // chevron : pointe vers +z
      shape.moveTo(0, 0.55); shape.lineTo(0.5, -0.05); shape.lineTo(0.25, -0.05); shape.lineTo(0, 0.25);
      shape.lineTo(-0.25, -0.05); shape.lineTo(-0.5, -0.05); shape.closePath();
      const geo = new THREE.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      geo.scale(1, 1, -1);
      const mat = new THREE.MeshBasicMaterial({ color: 0xf5b800, transparent: true, opacity: 1, depthWrite: false, side: THREE.DoubleSide });
      const g = new THREE.Group();
      for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(geo, mat.clone()); m.position.z = i * 0.55; g.add(m); }
      g.renderOrder = 2;
      this.scene.add(g);
      this.guide = g;
    }
    const g = this.guide;
    if (!fl || !dest) { g.visible = false; return; }
    const dx = dest.x - fl.x, dz = dest.z - fl.z, d = Math.hypot(dx, dz);
    if (d < 3.2) { g.visible = false; return; }
    g.visible = true;
    const a = Math.atan2(dx, dz);
    // à 2,6 m du centre du chariot, dans la direction du but
    g.position.set(fl.x + Math.sin(a) * 2.6, 0.03, fl.z + Math.cos(a) * 2.6);
    g.rotation.y = a;
    // les trois chevrons s'allument l'un après l'autre (effet « par ici »)
    g.children.forEach((m, i) => { const ph = (this.time * 2.2 - i * 0.33) % 1; m.material.opacity = (dest.later ? 0.35 : 0.9) * (0.25 + 0.75 * Math.max(0, Math.sin(ph * Math.PI))); });
  }

  // Flèches au-dessus des charges à prendre (ou du lieu de dépôt) : une flèche qui pointe vers le bas,
  // monte et descend doucement pour attirer le regard. list = [{ x, y, z, dim }] (y = dessus de la charge).
  updateTargetArrows(list) {
    if (!this.arrows) {
      this.arrows = [];
      const shape = new THREE.Shape();
      // flèche plate vers le bas (pointe en y = 0), 0,6 m de large, 0,9 m de haut
      shape.moveTo(0, 0); shape.lineTo(0.3, 0.38); shape.lineTo(0.12, 0.38); shape.lineTo(0.12, 0.9);
      shape.lineTo(-0.12, 0.9); shape.lineTo(-0.12, 0.38); shape.lineTo(-0.3, 0.38); shape.closePath();
      this.arrowGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false });
      this.arrowGeo.translate(0, 0, -0.04);
      const out = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false });
      out.translate(0, 0, -0.03);
      this.arrowOutGeo = out;
    }
    while (this.arrows.length < list.length) {
      const g = new THREE.Group();
      const fill = new THREE.Mesh(this.arrowGeo, new THREE.MeshBasicMaterial({ color: 0xf5b800, transparent: true, opacity: 0.95, depthWrite: false }));
      // contour sombre (lisible sur fond clair) : même flèche agrandie, dessinée en faces arrière seulement
      // (coque inversée) et avant la flèche : le contour reste autour de la flèche, sans jamais la cacher
      // quand elle tourne
      const edge = new THREE.Mesh(this.arrowOutGeo, new THREE.MeshBasicMaterial({ color: 0x1e516d, side: THREE.BackSide }));
      edge.scale.set(1.22, 1.1, 2.2); edge.position.y = -0.05;
      edge.renderOrder = 2; fill.renderOrder = 3;
      g.add(edge, fill);
      g.renderOrder = 3;
      this.scene.add(g);
      this.arrows.push(g);
    }
    this.arrows.forEach((g, i) => {
      const t = list[i];
      g.visible = !!t;
      if (!t) return;
      const bob = 0.12 * (0.5 + 0.5 * Math.sin(this.time * 4 + i));
      g.position.set(t.x, t.y + 0.25 + bob, t.z);
      g.rotation.y = this.time * 1.6 + i;       // elle tourne : visible de tous les côtés
      g.children[1].material.opacity = t.dim ? 0.45 : 0.95;
    });
  }

  // ------------------------------------------------------------ Requêtes
  getObstacles(exclude) {
    const list = this.staticObstacles.slice();
    for (const o of this.trailerObstacles()) list.push(o);
    for (const p of this.pallets) {
      if (p.carried || p.falling || p === exclude) continue;
      if (p.fallen) {
        const f = p.fallBox;
        list.push({ obb: aabbOBB(f.minX, f.maxX, f.minZ, f.maxZ), y0: 0, y1: f.maxY, kind: 'pallet', ref: p, label: 'charge tombée' });
        continue;
      }
      // entrée gardée sur la palette : refaite seulement quand la palette bouge (moins d'objets créés
      // à chaque sous-pas de la physique)
      const e = p.obsEntry || (p.obsEntry = { kind: 'pallet', ref: p, label: `palette ${p.id}`, k: null });
      if (!e.k || e.k[0] !== p.x || e.k[1] !== p.z || e.k[2] !== p.h || e.k[3] !== p.w) { e.obb = p.obb(); e.k = [p.x, p.z, p.h, p.w]; }
      e.y0 = p.baseY; e.y1 = p.baseY + p.height;
      list.push(e);
    }
    for (const c of this.cones) {
      if (c.knocked) continue;
      const e = c.obsEntry || (c.obsEntry = { y0: 0, y1: 0.7, kind: 'cone', ref: c, label: 'cône' });
      if (!e.obb || e.obb.cx !== c.x || e.obb.cz !== c.z) e.obb = makeOBB(c.x, c.z, 0.19, 0.19, 0);
      list.push(e);
    }
    for (const p of this.pedestrians) {
      const e = p.obsEntry || (p.obsEntry = { y0: 0, y1: 1.8, kind: 'pedestrian', ref: p, label: 'piéton' });
      e.obb = makeOBB(p.x, p.z, 0.25, 0.25, p.h);
      list.push(e);
    }
    return list;
  }

  // Palette posée sur un niveau du palettier (à la hauteur y) : elle doit reposer sur les deux lisses,
  // avant et arrière (au moins 1 cm d'appui sur chacune). Le palettier n'a pas de plancher : une palette
  // trop peu engagée (ou trop poussée) n'aurait qu'une lisse sous elle et basculerait.
  // Retourne null si l'appui est bon, sinon la lisse qui manque : 'back' (au fond) ou 'front' (côté allée).
  rackBeamMiss(obb, y) {
    if (!RACK.levels.some((l) => Math.abs(l - y) < 0.002)) return null;
    if (obb.cx < RACK.x0 || obb.cx > RACK.x0 + RACK.bays * RACK.bayW) return null;
    for (const r of Object.values(RACK.rows)) {
      const zMin = Math.min(r.zFront, r.zBack), zMax = Math.max(r.zFront, r.zBack);
      if (obb.cz < zMin || obb.cz > zMax) continue;
      const ext = obb.hx * Math.abs(Math.sin(obb.h || 0)) + obb.hz * Math.abs(Math.cos(obb.h || 0));
      const lo = zMin + 0.04, hi = zMax - 0.04;            // axes des deux lisses
      const missLo = obb.cz - ext > lo + 0.02, missHi = obb.cz + ext < hi - 0.02;   // 1 cm d'appui au moins (lisse de 6 cm)
      if (!missLo && !missHi) return null;
      const loIsFront = r.zFront < r.zBack;
      return (missLo ? loIsFront : !loIsFront) ? 'front' : 'back';
    }
    return null;
  }

  // Hauteur de la surface d'appui la plus haute sous le centre d'une charge
  supportHeight(obb, maxY, exclude) {
    let best = this.groundAt(obb.cx, obb.cz);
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

  // Surface d'appui la plus haute sous le point (x, z) qui n'est pas au-dessus de y : sol, rampe,
  // plateforme, lisses du palettier, plateau du camion, dessus des autres palettes.
  surfaceBelow(x, z, y, exclude) {
    let best = this.groundAt(x, z);
    for (const s of this.surfaces) {
      if (s.y <= y + 0.03 && s.y > best && pointInOBB(s.obb, x, z)) best = s.y;
    }
    for (const p of this.pallets) {
      if (p === exclude || p.carried || p.falling) continue;
      const fb = p.fallen && p.fallBox;
      const top = fb ? fb.maxY : p.baseY + p.height;
      if (top > y + 0.03 || top <= best) continue;
      if (fb ? (x >= fb.minX && x <= fb.maxX && z >= fb.minZ && z <= fb.maxZ) : pointInOBB(p.obb(), x, z)) best = top;
    }
    return best;
  }

  // Arêtes des supports voisins (dessus des palettes, lisses, plateau, plateforme) : leurs coins et
  // milieux de bords sont des points de contact, pour que le bord réel d'un appui soit respecté au cm près.
  supportEdgePoints(x, z, r, exclude) {
    const pts = [];
    const add = (obb, y) => {
      const c = Math.cos(obb.h || 0), s = Math.sin(obb.h || 0);
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const lx = u * obb.hx, lz = v * obb.hz;
        pts.push(new THREE.Vector3(obb.cx + lx * c + lz * s, y, obb.cz - lx * s + lz * c));
      }
    };
    for (const s of this.surfaces) if (Math.hypot(s.obb.cx - x, s.obb.cz - z) < r + Math.max(s.obb.hx, s.obb.hz)) add(s.obb, s.y);
    for (const p of this.pallets) {
      if (p === exclude || p.carried || p.falling || p.fallen) continue;
      if (Math.hypot(p.x - x, p.z - z) < r + 1) add(p.obb(), p.baseY + p.height);
    }
    return pts;
  }

  // Charge tombée des fourches : simulée en corps rigide jusqu'à l'immobilité
  addFalling(p, body) {
    body.groundAt = (x, z, y = Infinity) => this.surfaceBelow(x, z, y, p);
    const forkPts = body.pointObstacles;
    body.pointObstacles = () => [...(forkPts ? forkPts() : []), ...this.supportEdgePoints(body.pos.x, body.pos.z, 1.5, p)];
    p.falling = true;
    this.falling.push({ p, body });
  }

  updateFalling(dt) {
    for (const f of this.falling) {
      const { p, body } = f;
      body.step(dt);
      body.originWorld(p.mesh.position);
      p.mesh.quaternion.copy(body.q);
      if (p.loadGroup && body.impacts.length && !p.loadShift) {
        // sens du glissement : vitesse de la palette exprimée dans son propre repère
        const lv = body.v.clone().applyQuaternion(body.q.clone().invert());
        const dz = Math.sign(lv.z || 1) * Math.min(0.28, 0.12 + Math.abs(lv.z) * 0.08), dx = Math.max(-0.12, Math.min(0.12, lv.x * 0.06));
        p.loadShift = { t: 0, dx, dz, ry: (Math.random() - 0.5) * 0.35, rx: Math.sign(dz) * 0.06 };
      }
      if (p.loadShift && p.loadShift.t < 1) {
        const k = p.loadShift;
        k.t = Math.min(1, k.t + dt / 0.45);
        const e = 1 - (1 - k.t) * (1 - k.t);
        p.loadGroup.position.set(k.dx * e, 0, k.dz * e);
        p.loadGroup.rotation.set(k.rx * e, k.ry * e, 0);
      }
      for (const s of body.impacts) this.onImpact && this.onImpact(s);
      body.impacts.length = 0;
      if (body.asleep) {
        p.falling = false; p.fallen = true;
        p.fallBox = body.footprint();
        p.x = (p.fallBox.minX + p.fallBox.maxX) / 2; p.z = (p.fallBox.minZ + p.fallBox.maxZ) / 2;
        p.baseY = Math.max(0, p.fallBox.minY);   // hauteur réelle : au sol, sur une lisse, sur une autre palette ou sur les fourches
        f.done = true;
      }
    }
    this.falling = this.falling.filter((f) => !f.done);
  }

  // ------------------------------------------------------------ Animation
  update(dt, forklift) {
    this.time += dt;
    this.updateFalling(dt);
    if (this.dock) this.updateDock(dt, forklift);
    this.updateCheckpoints();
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
    if (p.ko) { this.updateKnock(p, dt); return; }
    if (p.stopped) { p.mesh.position.set(p.x, 0, p.z); return; }
    // détour en cours (contourner un chariot arrêté), sinon le point suivant du trajet
    const target = p.detour || p.path[p.idx];
    const dx = target[0] - p.x, dz = target[1] - p.z;
    const d = Math.hypot(dx, dz);
    // Le piéton s'arrête si un chariot proche est DEVANT lui, sur son chemin (sauf scénario de démonstration).
    // Un chariot derrière ou à côté ne l'arrête pas : il continue et s'éloigne (sinon il reste collé
    // derrière le chariot et l'empêche de reculer). Si le chariot reste arrêté sur son chemin plus de 3 s,
    // il le contourne par le côté le plus proche.
    let wait = false;
    if (fl && !p.scripted && !p.detour) {
      const ob = fl.chassisOBB();
      const dist = distPointOBB(ob, p.x, p.z);
      const tx = ob.cx - p.x, tz = ob.cz - p.z, tl = Math.hypot(tx, tz) || 1;
      const ahead = d > 0.1 && (tx * dx + tz * dz) / (tl * d) > 0.35;
      if (ahead && (dist < 1.6 || (p.waiting && dist < 3.0))) wait = true;
      p.waitT = wait ? (p.waitT || 0) + dt : 0;
      if (wait && p.waitT > 3 && Math.abs(fl.v) < 0.2) {
        // point de contournement : à côté du chariot, du côté du piéton, à 1,8 m de la carrosserie
        const nx = -dz / d, nz = dx / d;
        const side = (p.x - ob.cx) * nx + (p.z - ob.cz) * nz >= 0 ? 1 : -1;
        const r = Math.max(ob.hx, ob.hz) + 1.8;
        p.detour = [ob.cx + nx * side * r, ob.cz + nz * side * r];
        p.waitT = 0; wait = false;
      }
    }
    p.waiting = wait;
    if (d < 0.1) {
      if (p.detour) p.detour = null;
      else {
        p.idx = (p.idx + 1) % p.path.length;
        if (p.pause) p.pauseT = p.pause;
      }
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
    const bob = p.fig.marche(p.phase, moving ? 1 : 0);
    p.mesh.position.set(p.x, bob, p.z);
    p.mesh.rotation.y = p.h;
  }

  // Piéton heurté : légère projection dans le sens de l'impact, puis chute molle, comme une poupée de chiffon
  // (bascule sous l'effet de la gravité, petit rebond au sol, bras et jambes qui ballottent). Volontairement
  // modeste : faire réagir le groupe sur la responsabilité du cariste, sans spectaculaire.
  // hit : { x, z } = d'où vient le coup (centre du chariot), speed = vitesse du chariot (m/s)
  knockPedestrian(p, hit = {}) {
    if (p.ko) return;
    p.stopped = true;
    let dx = p.x - (hit.x != null ? hit.x : p.x - Math.sin(p.h)), dz = p.z - (hit.z != null ? hit.z : p.z - Math.cos(p.h));
    const d = Math.hypot(dx, dz) || 1;
    dx /= d; dz /= d;
    const push = Math.atan2(dx, dz);
    // le corps pivote vers l'axe du coup ; il tombe vers l'avant ou vers l'arrière selon son orientation
    const facing = Math.cos(push - p.h) >= 0;
    const yaw = facing ? push : push + Math.PI;
    let dy = ((yaw - p.h) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
    const v = Math.min(2.2, Math.max(0.9, (hit.speed || 0) * 0.8 + 0.6));
    const r = (a, b) => a + Math.random() * (b - a);
    const side = Math.random() < 0.5 ? -1 : 1;
    p.ko = {
      t: 0, sign: facing ? 1 : -1, ang: 0, angV: 1.2 + v * 0.9, bounces: 0, landed: false,
      vx: dx * v, vz: dz * v, yaw0: p.h, dyaw: dy + side * r(0.15, 0.4), roll: 0, rollT: side * r(0.15, 0.35),
      // membres : ressorts amortis vers une pose « désarticulée », relâchée une fois au sol
      limbs: [...p.arms, ...p.legs].map((m, i) => ({
        m, x: m.rotation.x, z: m.rotation.z, vx: 0, vz: 0,
        tx: i < 2 ? -facingSign(facing) * r(1.4, 2.5) : r(-0.5, 0.7), tz: i < 2 ? (i ? 1 : -1) * r(0.4, 1.1) : (i === 2 ? -1 : 1) * r(0.05, 0.3),
        // au sol : bras et jambes à plat (dans le plan du sol), bras écartés le long du corps ; le tronc repose sur le sol
        rx: i < 2 ? r(-0.12, 0.12) : r(-0.05, 0.05), rz: i < 2 ? (i ? 1 : -1) * r(0.35, 0.8) : (i === 2 ? -1 : 1) * r(0.05, 0.25),
      })),
    };
    p.mesh.rotation.order = 'YXZ';
  }

  updateKnock(p, dt) {
    const k = p.ko;
    dt = Math.min(dt, 0.05);
    k.t += dt;
    const LIE = Math.PI / 2 - 0.06;
    if (!k.landed) {
      // bascule : pendule inversé (pivot aux pieds), qui accélère en tombant
      k.angV += (9.81 / 0.9) * Math.sin(Math.max(0.05, k.ang)) * dt;
      k.ang += k.angV * dt;
      if (k.ang >= LIE) {
        k.ang = LIE;
        k.bounces++;
        k.angV = -k.angV * 0.22;
        if (k.bounces >= 3 || Math.abs(k.angV) < 0.35) { k.landed = true; k.angV = 0; }
      }
    }
    // glissade : peu de freinage en l'air, beaucoup au sol
    const sp = Math.hypot(k.vx, k.vz);
    if (sp > 0) {
      const dec = (k.ang > 1.2 ? 7 : 1.2) * dt;
      const f = Math.max(0, sp - dec) / sp;
      k.vx *= f; k.vz *= f;
      p.x += k.vx * dt; p.z += k.vz * dt;
    }
    const e = Math.min(1, k.t / 0.45);
    p.h = k.yaw0 + k.dyaw * (1 - (1 - e) * (1 - e));
    k.roll += (k.rollT * Math.min(1, k.ang / LIE) - k.roll) * Math.min(1, dt * 6);
    // membres : ressorts peu amortis (ballottement), cible relâchée une fois au sol
    for (const l of k.limbs) {
      const tx = k.ang > 1.3 ? l.rx : l.tx, tz = k.ang > 1.3 ? l.rz : l.tz;
      l.vx += ((tx - l.x) * 60 - l.vx * 7) * dt; l.x += l.vx * dt;
      l.vz += ((tz - l.z) * 60 - l.vz * 7) * dt; l.z += l.vz * dt;
      l.m.rotation.x = l.x; l.m.rotation.z = l.z;
    }
    p.mesh.rotation.set(k.sign * k.ang, p.h, k.roll, 'YXZ');
    p.mesh.position.set(p.x, 0, p.z);
    // jamais sous le sol : on mesure le point le plus bas du corps (tronc, tête, bras, jambes) et on remonte d'autant
    p.mesh.updateMatrixWorld(true);
    const box = (this._koBox || (this._koBox = new THREE.Box3())).setFromObject(p.mesh, true);
    if (box.min.y < 0.004) p.mesh.position.y = 0.004 - box.min.y;
  }

  inRect(r, x, z) {
    return x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
  }
}
