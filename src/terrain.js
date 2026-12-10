import * as THREE from 'three';
import { aabbOBB } from './geom.js';
import { textTexture, woodTexture } from './textures.js';

// ---------------------------------------------------------------------------
// Terrain d'essai : stationnement extérieur, sans palettier ni piéton.
// Ateliers : 1 ligne à suivre (huit), 2 slalom, 3 demi-tour, 4 freinage (vitesse et distance d'arrêt),
// 5 charge (équilibre). Repères de vitesse : quadrillage au sol (2 m), balises tous les 2 m le long de
// la piste de freinage, afficheur « Votre vitesse », lampadaires, clôture et arbres (le décor défile).
// Unités : mètres, mêmes axes que l'entrepôt (sol y = 0).
// ---------------------------------------------------------------------------

export const LOT = { minX: -30, maxX: 30, minZ: -23, maxZ: 23 };
export const LANE = { x0: 20, x1: 24, z0: -21, z1: 20, brakeZ: 4 };   // piste de freinage (on roule vers +z)
export const FIG8 = { cx: -8, cz: -12, ax: 12, az: 5 };                // ligne en huit
export const SLALOM = { z: 2, xs: [-24, -20, -16, -12, -8, -4] };
export const UTURN = { minX: -24, maxX: -16, minZ: 10, maxZ: 19 };    // ouvert du côté −z
export const LOADPAD = { minX: 2, maxX: 9, minZ: 11, maxZ: 19, pallet: { x: 5.5, z: 16, h: 0 } };
export const START = { x: -26, z: -19.5, h: 0 };
export const PARK = { minX: -27.4, maxX: -24.6, minZ: -22.6, maxZ: -17.4 };
// Parcours de base : un palettier d'une seule travée (lisses à 1,2 m, chariot orienté +z pour entrer)
// et un camion à plateau chargé par le côté ouest (chariot orienté +x). Beaucoup d'espace autour.
export const BASE_RACK = { x0: 10.4, x1: 13.6, zFront: 19.6, zBack: 20.7, level: 1.2, height: 2.7 };
export const BASE_TRUCK = { minX: 15.8, maxX: 18.3, minZ: -2, maxZ: 7.5, y: 1.3 };
// Défi « Tourner avec la charge » : départ, palette, 3 portes (point au centre, cône de chaque côté à 2 m),
// virage à gauche (vers +x) entre les portes 1 et 2, à droite (vers +z) entre 2 et 3, puis zone de dépôt.
export const TURN = {
  // départ à 5,5 m de la clôture : la vue poursuite a toute sa place derrière le chariot
  start: { x: 6, z: -18.5, h: 0 }, pallet: { x: 6, z: -15 },
  gates: [{ x: 6, z: -11.5, ax: 'x' }, { x: 10, z: -8.5, ax: 'z' }, { x: 13, z: -4.5, ax: 'x' }],
  zone: { minX: 11.5, maxX: 14.5, minZ: -3, maxZ: 0 },
};
const SPEED_LIMIT = 8;

export function fig8Points(n = 160) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    pts.push([FIG8.cx + FIG8.ax * Math.sin(t), FIG8.cz + FIG8.az * Math.sin(2 * t)]);
  }
  return pts;
}

const Y = 0.012;
function matFlat(color, opacity = 1) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, transparent: opacity < 1, opacity, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}

// bande peinte le long d'une polyligne [[x, z], ...]
function ribbon(pts, width, material, y = Y) {
  const pos = [], idx = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dz = b[1] - a[1];
    const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    const nx = -dz * width / 2, nz = dx * width / 2;
    pos.push(pts[i][0] + nx, y, pts[i][1] + nz, pts[i][0] - nx, y, pts[i][1] - nz);
    // triangles dans le sens antihoraire vus du dessus : la face visible regarde vers le haut
    if (i > 0) { const k = (i - 1) * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = true;
  m.userData.ribbon = true;   // vérifié par tests/orientation.js (face vers le haut)
  return m;
}

function rectLines(r, w, material) {
  const g = new THREE.Group();
  const c = [[r.minX, r.minZ], [r.maxX, r.minZ], [r.maxX, r.maxZ], [r.minX, r.maxZ]];
  for (let i = 0; i < 4; i++) {
    if (r.open === i) continue;
    g.add(ribbon([c[i], c[(i + 1) % 4]], w, material));
  }
  return g;
}

// texte peint au sol, lisible par un conducteur qui roule dans la direction h (h = 0 : vers +z)
function groundText(text, x, z, h, w, opts = {}) {
  const tex = textTexture(text, { w: 1024, h: 256, color: opts.color || '#ffffff', font: `bold ${opts.size || 150}px system-ui, sans-serif` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  m.rotation.set(-Math.PI / 2, 0, h + Math.PI);
  m.position.set(x, Y + 0.002, z);
  m.userData.groundText = { text, h };   // vérifié par tests/orientation.js
  return m;
}

// asphalte : grain fin et quadrillage de 2 m (on voit le sol défiler, donc la vitesse)
function asphaltTexture(repX, repZ) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;            // 1 tuile = 4 m × 4 m
  const g = c.getContext('2d');
  g.fillStyle = '#585d63'; g.fillRect(0, 0, 512, 512);
  let s = 7;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 14000; i++) {
    const v = 70 + rnd() * 60;
    g.fillStyle = `rgba(${v},${v},${v + 3},${0.15 + rnd() * 0.35})`;
    g.fillRect(rnd() * 512, rnd() * 512, 2, 2);
  }
  g.strokeStyle = 'rgba(235,238,240,.28)'; g.lineWidth = 3;
  for (const p of [1.5, 257.5]) {
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 512); g.stroke();
    g.beginPath(); g.moveTo(0, p); g.lineTo(512, p); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repX, repZ);
  t.anisotropy = 8;
  return t;
}

function grassTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#6f8a4f'; g.fillRect(0, 0, 256, 256);
  let s = 11;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 5000; i++) {
    const v = rnd();
    g.fillStyle = v < 0.5 ? `rgba(80,110,50,${0.3 + rnd() * 0.4})` : `rgba(140,160,90,${0.2 + rnd() * 0.3})`;
    g.fillRect(rnd() * 256, rnd() * 256, 2, 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(80, 80);
  t.anisotropy = 4;
  return t;
}

// Afficheur de vitesse (comme ceux des zones scolaires) : chiffres verts, rouges au-dessus de 8 km/h
function radarSign(x, z, ry) {
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 10), new THREE.MeshStandardMaterial({ color: 0x8a939c, metalness: 0.5, roughness: 0.5 }));
  post.position.y = 1.3; post.castShadow = true;
  g.add(post);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.975), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  face.position.set(0, 2.45, 0.08);
  face.name = 'radar-face';
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.07, 0.14), new THREE.MeshStandardMaterial({ color: 0x1b1f24, roughness: 0.6 }));
  box.position.set(0, 2.45, 0);
  box.castShadow = true;
  g.add(box, face);
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  const radar = { group: g, canvas: c, tex, last: null };
  drawRadar(radar, 0);
  return radar;
}

function drawRadar(r, kmh) {
  const v = Math.round(kmh);
  if (v === r.last) return;
  r.last = v;
  const g = r.canvas.getContext('2d');
  g.fillStyle = '#0d0f12'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 54px system-ui, sans-serif';
  g.fillText('VOTRE VITESSE', 256, 52);
  const over = v > SPEED_LIMIT;
  g.fillStyle = v === 0 ? '#3a4048' : over ? '#ff3b30' : '#35e06f';
  g.font = 'bold 210px system-ui, sans-serif';
  g.fillText(String(v), 230, 222);
  g.font = 'bold 48px system-ui, sans-serif';
  g.fillText('km/h', 430, 260);
  g.fillStyle = over ? '#ff3b30' : '#9aa3ad';
  g.font = 'bold 44px system-ui, sans-serif';
  g.fillText(over ? 'RALENTISSEZ' : `LIMITE ${SPEED_LIMIT}`, 256, 345);
  r.tex.needsUpdate = true;
}

export function updateRadar(radar, kmh) { if (radar) drawRadar(radar, kmh); }

export function buildTerrain() {
  const G = new THREE.Group();
  G.name = 'terrain';
  const L = LOT, W = L.maxX - L.minX, D = L.maxZ - L.minZ;
  // gazon autour, puis asphalte
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1 }));
  grass.rotation.x = -Math.PI / 2; grass.position.y = -0.01; grass.receiveShadow = true;
  G.add(grass);
  const lot = new THREE.Mesh(new THREE.PlaneGeometry(W + 4, D + 4), new THREE.MeshStandardMaterial({ map: asphaltTexture((W + 4) / 4, (D + 4) / 4), roughness: 0.95 }));
  lot.rotation.x = -Math.PI / 2; lot.position.set((L.minX + L.maxX) / 2, 0, (L.minZ + L.maxZ) / 2); lot.receiveShadow = true;
  G.add(lot);

  const white = matFlat(0xf2f2ee), yellow = matFlat(0xf2c200), red = matFlat(0xd4342b), blue = matFlat(0x2b7399);
  // 1. ligne en huit
  G.add(ribbon(fig8Points(), 0.14, yellow));
  G.add(groundText('1 · LIGNE', FIG8.cx, FIG8.cz - FIG8.az - 2.2, 0, 4.2, { color: '#f2c200' }));
  // 2. slalom : ligne de départ et titre (les cônes sont posés par l'exercice)
  G.add(ribbon([[SLALOM.xs[0] - 4, SLALOM.z - 1.6], [SLALOM.xs[0] - 4, SLALOM.z + 1.6]], 0.12, white));
  G.add(groundText('2 · SLALOM', SLALOM.xs[0] - 1.5, SLALOM.z - 3.2, Math.PI / 2, 4.2));
  // 3. demi-tour : boîte ouverte du côté −z
  G.add(rectLines({ ...UTURN, open: 0 }, 0.14, white));
  G.add(groundText('3 · DEMI-TOUR', (UTURN.minX + UTURN.maxX) / 2, UTURN.minZ + 1.6, 0, 5));
  // 4. freinage : couloir, ligne de freinage, graduations de distance
  G.add(ribbon([[LANE.x0, LANE.z0], [LANE.x0, LANE.z1]], 0.14, white));
  G.add(ribbon([[LANE.x1, LANE.z0], [LANE.x1, LANE.z1]], 0.14, white));
  G.add(groundText('4 · FREINAGE', (LANE.x0 + LANE.x1) / 2, LANE.z0 + 2.5, 0, 3.8));
  G.add(groundText('FREINEZ ▲', (LANE.x0 + LANE.x1) / 2, LANE.brakeZ - 2.2, 0, 3.4, { color: '#ff5a4e' }));
  const brake = ribbon([[LANE.x0, LANE.brakeZ], [LANE.x1, LANE.brakeZ]], 0.32, red);
  G.add(brake);
  for (let d = 1; d <= 12; d++) {
    const z = LANE.brakeZ + d;
    G.add(ribbon([[LANE.x0 + (d % 2 ? 1.4 : 0.2), z], [LANE.x1 - (d % 2 ? 1.4 : 0.2), z]], 0.05, white));
    if (d % 2 === 0) G.add(groundText(`${d} m`, LANE.x1 + 1.3, z, 0, 2.0, { size: 170 }));
  }
  // 5. charge
  G.add(rectLines(LOADPAD, 0.12, blue));
  G.add(groundText('5 · CHARGE', (LOADPAD.minX + LOADPAD.maxX) / 2, LOADPAD.minZ + 1.3, 0, 4));
  // stationnement
  G.add(rectLines({ ...PARK, open: 2 }, 0.12, yellow));
  G.add(groundText('P', (PARK.minX + PARK.maxX) / 2, PARK.minZ + 1.1, 0, 3.2, { color: '#f2c200', size: 220 }));

  // balises de la piste de freinage (tous les 2 m) : elles défilent, la vitesse se voit
  const postGeo = new THREE.CylinderGeometry(0.05, 0.06, 1.0, 8);
  const capGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.16, 8);
  const zs = [];
  for (let z = LANE.z0; z <= LANE.z1 + 0.01; z += 2) zs.push(z);
  const posts = new THREE.InstancedMesh(postGeo, new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.6 }), zs.length * 2);
  const caps = new THREE.InstancedMesh(capGeo, new THREE.MeshStandardMaterial({ color: 0xff6a00, emissive: 0x401a00, roughness: 0.5 }), zs.length * 2);
  const M = new THREE.Matrix4();
  let n = 0;
  for (const z of zs) for (const x of [LANE.x0 - 0.6, LANE.x1 + 0.6]) {
    M.makeTranslation(x, 0.5, z); posts.setMatrixAt(n, M);
    M.makeTranslation(x, 0.92, z); caps.setMatrixAt(n, M);
    n++;
  }
  posts.castShadow = true;
  G.add(posts, caps);

  // clôture (poteaux tous les 3 m, deux lisses) et lampadaires
  const fx0 = L.minX - 1.5, fx1 = L.maxX + 1.5, fz0 = L.minZ - 1.5, fz1 = L.maxZ + 1.5;
  const fpts = [];
  for (let x = fx0; x <= fx1 + 0.01; x += 3) { fpts.push([x, fz0], [x, fz1]); }
  for (let z = fz0 + 3; z < fz1 - 0.01; z += 3) { fpts.push([fx0, z], [fx1, z]); }
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.6, roughness: 0.4 });
  const fp = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 6), metal, fpts.length);
  fpts.forEach(([x, z], i) => { M.makeTranslation(x, 0.9, z); fp.setMatrixAt(i, M); });
  G.add(fp);
  const rail = (x0, z0, x1, z1, y) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 !== x0 ? len : 0.05, 0.05, z1 !== z0 ? len : 0.05), metal);
    m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
    G.add(m);
  };
  for (const y of [0.9, 1.75]) { rail(fx0, fz0, fx1, fz0, y); rail(fx0, fz1, fx1, fz1, y); rail(fx0, fz0, fx0, fz1, y); rail(fx1, fz0, fx1, fz1, y); }
  const meshMat = new THREE.MeshStandardMaterial({ color: 0x5f676f, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  for (const [x0, z0, x1, z1] of [[fx0, fz0, fx1, fz0], [fx0, fz1, fx1, fz1], [fx0, fz0, fx0, fz1], [fx1, fz0, fx1, fz1]]) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.8), meshMat);
    m.position.set((x0 + x1) / 2, 0.9, (z0 + z1) / 2);
    if (x0 === x1) m.rotation.y = Math.PI / 2;
    G.add(m);
  }
  const poleGeo = new THREE.CylinderGeometry(0.09, 0.13, 8, 8), lampGeo = new THREE.BoxGeometry(0.9, 0.18, 0.4);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 0.6 });
  for (const [x, z] of [[-30.8, -12], [-30.8, 8], [30.8, -12], [30.8, 8], [-12, 23.8], [8, 23.8], [-12, -23.8], [8, -23.8]]) {
    const p = new THREE.Mesh(poleGeo, metal); p.position.set(x, 4, z); p.castShadow = true; G.add(p);
    const l = new THREE.Mesh(lampGeo, lampMat); l.position.set(x - Math.sign(x) * 0.5 * (Math.abs(x) > 30 ? 1 : 0), 8, z - Math.sign(z) * 0.5 * (Math.abs(z) > 23 ? 1 : 0)); G.add(l);
  }
  // arbres et bâtiment au loin : repères qui défilent
  let s = 29;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const trees = [];
  while (trees.length < 110) {
    const x = -95 + rnd() * 190, z = -85 + rnd() * 170;
    if (x > fx0 - 4 && x < fx1 + 4 && z > fz0 - 4 && z < fz1 + 4) continue;
    if (z > 45 && Math.abs(x) < 40) continue;   // devant le bâtiment
    trees.push([x, z, 0.8 + rnd() * 0.6]);
  }
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.25, 2, 6), new THREE.MeshStandardMaterial({ color: 0x5b4330, roughness: 1 }), trees.length);
  const crown = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 6, 8), new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 1 }), trees.length);
  const S = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), V = new THREE.Vector3();
  trees.forEach(([x, z, k], i) => {
    S.compose(P.set(x, k, z), Q, V.set(k, k, k)); trunk.setMatrixAt(i, S);
    S.compose(P.set(x, 2 * k + 3 * k, z), Q, V.set(k, k, k)); crown.setMatrixAt(i, S);
  });
  crown.castShadow = true;
  G.add(trunk, crown);
  const bld = new THREE.Mesh(new THREE.BoxGeometry(70, 11, 24), new THREE.MeshStandardMaterial({ color: 0xd9d4c8, roughness: 0.9 }));
  bld.position.set(0, 5.5, 62);
  G.add(bld);
  const band = new THREE.Mesh(new THREE.BoxGeometry(70.2, 1.2, 24.2), new THREE.MeshStandardMaterial({ color: 0x1e516d, roughness: 0.7 }));
  band.position.set(0, 10.4, 62);
  G.add(band);
  for (let i = 0; i < 6; i++) {
    const d = new THREE.Mesh(new THREE.BoxGeometry(4, 4.5, 0.2), new THREE.MeshStandardMaterial({ color: 0x6b7480, roughness: 0.6 }));
    d.position.set(-25 + i * 10, 2.25, 49.9);
    G.add(d);
  }

  const surfaces = [];
  const extraObs = [];
  baseRack(G, extraObs, surfaces);
  flatbed(G, extraObs, surfaces);

  const radar = radarSign(LANE.x1 + 1.6, LANE.brakeZ - 7, Math.PI);
  G.add(radar.group);

  // clôture et afficheur : obstacles
  const t = 0.15;
  const obstacles = [
    { obb: aabbOBB(fx0 - t, fx1 + t, fz0 - t, fz0 + t), y0: 0, y1: 1.8, kind: 'structure', label: 'clôture' },
    { obb: aabbOBB(fx0 - t, fx1 + t, fz1 - t, fz1 + t), y0: 0, y1: 1.8, kind: 'structure', label: 'clôture' },
    { obb: aabbOBB(fx0 - t, fx0 + t, fz0, fz1), y0: 0, y1: 1.8, kind: 'structure', label: 'clôture' },
    { obb: aabbOBB(fx1 - t, fx1 + t, fz0, fz1), y0: 0, y1: 1.8, kind: 'structure', label: 'clôture' },
    { obb: aabbOBB(LANE.x1 + 1.45, LANE.x1 + 1.75, LANE.brakeZ - 7.15, LANE.brakeZ - 6.85), y0: 0, y1: 3, kind: 'structure', label: 'afficheur de vitesse' },
  ];
  for (const z of zs) for (const x of [LANE.x0 - 0.6, LANE.x1 + 0.6]) obstacles.push({ obb: aabbOBB(x - 0.07, x + 0.07, z - 0.07, z + 0.07), y0: 0, y1: 1, kind: 'structure', label: 'balise' });
  obstacles.push(...extraObs);
  G.visible = false;
  return { group: G, obstacles, radar, surfaces };
}

function solid(w, h, d, material, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

// Palettier d'une travée : 2 cadres (montants bleus), 1 niveau de lisses orange, emplacement au sol dessous
function baseRack(G, obstacles, surfaces) {
  const R = BASE_RACK;
  const up = new THREE.MeshStandardMaterial({ color: 0x1f4fa8, roughness: 0.5, metalness: 0.3 });
  const beam = new THREE.MeshStandardMaterial({ color: 0xf07c00, roughness: 0.5, metalness: 0.3 });
  const zc = (R.zFront + R.zBack) / 2, len = R.x1 - R.x0;
  for (const x of [R.x0, R.x1]) {
    for (const z of [R.zFront + 0.04, R.zBack - 0.04]) {
      G.add(solid(0.09, R.height, 0.09, up, x, R.height / 2, z));
      obstacles.push({ obb: aabbOBB(x - 0.06, x + 0.06, z - 0.06, z + 0.06), y0: 0, y1: R.height, kind: 'rack', label: 'montant de palettier' });
    }
    for (let y = 0.5; y < R.height; y += 1.0) G.add(solid(0.04, 0.04, R.zBack - R.zFront - 0.08, up, x, y, zc));
  }
  for (const z of [R.zFront + 0.04, R.zBack - 0.04]) {
    G.add(solid(len, 0.12, 0.06, beam, (R.x0 + R.x1) / 2, R.level - 0.06, z));
    obstacles.push({ obb: aabbOBB(R.x0, R.x1, z - 0.03, z + 0.03), y0: R.level - 0.12, y1: R.level, kind: 'rack', label: 'lisse de palettier' });
  }
  surfaces.push({ obb: aabbOBB(R.x0 + 0.08, R.x1 - 0.08, R.zFront + 0.02, R.zBack - 0.02), y: R.level, kind: 'rack' });
  // ligne d'arrêt au sol, 1 m devant le palettier
  const white = matFlat(0xf2f2ee);
  G.add(ribbon([[R.x0, R.zFront - 1.0], [R.x1, R.zFront - 1.0]], 0.1, white));
  G.add(groundText('PALETTIER', (R.x0 + R.x1) / 2, R.zFront - 2.4, 0, 3.4));
}

// Camion à plateau (1,3 m), cabine au nord, cales de roue ; chargement par le côté ouest
function flatbed(G, obstacles, surfaces) {
  const b = BASE_TRUCK;
  const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2, w = b.maxX - b.minX, d = b.maxZ - b.minZ;
  G.add(solid(w, 0.25, d, new THREE.MeshStandardMaterial({ color: 0x4a4f55, roughness: 0.7, metalness: 0.4 }), cx, b.y - 0.125, cz));
  G.add(solid(w - 0.05, 0.02, d - 0.05, new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 }), cx, b.y - 0.009, cz));
  G.add(solid(w * 0.8, b.y - 0.6, d * 0.9, new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 }), cx, (b.y - 0.25) / 2 + 0.35, cz));
  const tire = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.95 });
  const wheel = (x, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 20), tire); m.rotation.z = Math.PI / 2; m.position.set(x, 0.5, z); m.castShadow = true; G.add(m); };
  for (const z of [b.minZ + 1.2, b.minZ + 2.3, b.maxZ + 1.0]) for (const x of [b.minX + 0.25, b.maxX - 0.25]) wheel(x, z);
  const z0 = b.maxZ, z1 = b.maxZ + 1.9;
  G.add(solid(w, 2.6, z1 - z0, new THREE.MeshStandardMaterial({ color: 0x2b7399, roughness: 0.5, metalness: 0.3 }), cx, 1.8, (z0 + z1) / 2));
  G.add(solid(w * 0.9, 0.9, 0.05, new THREE.MeshStandardMaterial({ color: 0x223344, roughness: 0.1, metalness: 0.6 }), cx, 2.5, z1 + 0.01));
  const chock = new THREE.MeshStandardMaterial({ color: 0xf2c200, roughness: 0.6 });
  G.add(solid(0.3, 0.25, 0.3, chock, b.minX - 0.05, 0.125, b.minZ + 0.6));
  obstacles.push({ obb: aabbOBB(b.minX, b.maxX, b.minZ, b.maxZ), y0: 0, y1: b.y, kind: 'truck', label: 'plateau du camion' });
  obstacles.push({ obb: aabbOBB(b.minX, b.maxX, z0, z1), y0: 0, y1: 3.2, kind: 'truck', label: 'cabine du camion' });
  surfaces.push({ obb: aabbOBB(b.minX + 0.05, b.maxX - 0.05, b.minZ + 0.05, b.maxZ - 0.05), y: b.y, kind: 'truck' });
  G.add(groundText('CAMION', b.minX - 4.2, cz, Math.PI / 2, 3.2));
}

// Distance d'arrêt projetée au sol devant le chariot : temps de réaction (1 s) + freinage.
// Verte sous 2 m, jaune sous 4 m, rouge au-delà.
export class StopBand {
  constructor(scene) {
    const g = this.group = new THREE.Group();
    this.mat = new THREE.MeshBasicMaterial({ color: 0x35e06f, transparent: true, opacity: 0.32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    this.endMat = new THREE.MeshBasicMaterial({ color: 0x35e06f, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
    this.band = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.band.rotation.x = -Math.PI / 2;
    this.react = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.06), this.endMat);
    this.react.rotation.x = -Math.PI / 2;
    this.end = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.16), this.endMat);
    this.end.rotation.x = -Math.PI / 2;
    const inner = new THREE.Group();
    inner.add(this.band, this.react, this.end);
    g.add(inner);
    this.inner = inner;
    g.visible = false;
    scene.add(g);
  }

  // x, z : point de départ (bout des fourches ou arrière) ; h : direction ; dr : réaction ; db : freinage
  update(show, x, z, h, dr, db) {
    const d = dr + db;
    if (!show || d < 0.15) { this.group.visible = false; return; }
    this.group.visible = true;
    this.group.position.set(x, 0.02, z);
    this.group.rotation.y = h;
    // la bande est construite le long de +z local
    this.band.scale.set(1.0, d, 1);
    this.band.position.set(0, 0, d / 2);
    this.react.position.set(0, 0.001, dr);
    this.end.position.set(0, 0.002, d);
    const col = d < 2 ? 0x35e06f : d < 4 ? 0xf5b800 : 0xff3b30;
    this.mat.color.setHex(col); this.endMat.color.setHex(col);
  }
}
