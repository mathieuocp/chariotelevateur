// Modèle commun de camion (cabine, châssis, roues), repris du camion-grue, sans la grue.
// Repère : x = avant du camion (cabine du côté +x), y = hauteur (sol à 0), z = côté droit. Unités : mètres.
// Le conducteur est à gauche (côté -z). La cabine va de x = 1,55 (arrière) à x = 4,73 (pare-chocs).
// Options :
//   cab : couleur de la cabine ; frame : couleur du châssis ; scale : échelle du modèle
//   frameY : hauteur du centre des longerons (0,92 par défaut ; plus bas sous un plateau ou une remorque)
//   rear : x de l'arrière du châssis ; tandem : x des 2 essieux arrière (roues jumelées)
//   fenders : garde-boue au-dessus du tandem ; bar : barre anti-encastrement et feux arrière
//   tank : x du réservoir de carburant (null : aucun) ; fifthWheel : sellette d'attelage (tracteur routier)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const C = {
  cabDark: 0x2b3036, frame: 0x1d2024, steel: 0x8d949b, rubber: 0x16181b, rim: 0xb8bec4,
  glass: 0x22313d, black: 0x111315, chrome: 0xc9ced3,
};
const CHROME = { metalness: 0.7, roughness: 0.3 };

export function buildCamion(opts = {}) {
  const o = { cab: 0xe9ecef, frame: C.frame, scale: 1, frameY: 0.92, rear: -4.98, tandem: [-2.35, -3.7],
    fenders: true, bar: true, tank: -0.95, fifthWheel: false, ...opts };
  const root = new THREE.Group();
  root.scale.setScalar(o.scale);
  const mats = new Map();
  const mat = (color, p = {}) => {
    const k = [color, p.metalness, p.roughness, p.emissive, p.transparent].join();
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: p.roughness ?? 0.6, metalness: p.metalness ?? 0.2,
      emissive: p.emissive ?? 0x000000, transparent: !!p.transparent, opacity: p.opacity ?? 1, side: p.side ?? THREE.FrontSide }));
    return mats.get(k);
  };
  // boîte à arêtes arrondies (tôle pliée) ; les pièces minces restent à arêtes vives
  const box = (w, h, d, color, x, y, z, p = {}) => {
    const mn = Math.min(w, h, d), r = Math.min(p.r ?? Math.min(0.05, mn * 0.14), mn * 0.45);
    const geo = p.sharp || r < 0.006 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, r > 0.03 ? 2 : 1, r);
    const m = new THREE.Mesh(geo, mat(color, p));
    m.position.set(x, y, z); m.castShadow = p.shadow !== false; m.receiveShadow = true;
    (p.parent || root).add(m);
    return m;
  };
  const cyl = (r, len, color, x, y, z, axis = 'y', p = {}) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(p.r2 ?? r, r, len, p.seg || 20), mat(color, p));
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    (p.parent || root).add(m);
    return m;
  };

  // ---------------------------------------------------------------- châssis et roues
  const FY = o.frameY, front = 4.7, len = front - o.rear;
  for (const s of [-1, 1]) box(len, 0.28, 0.1, o.frame, (front + o.rear) / 2, FY, s * 0.45, { metalness: 0.4 });
  for (let x = 4.0; x > o.rear + 0.3; x -= 1.7) box(0.12, 0.2, 0.9, o.frame, x, FY, 0);
  box(0.22, 0.32, 2.4, C.chrome, 4.62, 0.78, 0, CHROME);   // pare-chocs avant
  // pneu : profil tourné (bande de roulement bombée, flancs arrondis) ; jante en retrait, moyeu et 8 écrous
  const prof = [[0.3, -0.125], [0.36, -0.14], [0.43, -0.152], [0.485, -0.148], [0.51, -0.132], [0.522, -0.1], [0.527, -0.05], [0.528, 0],
    [0.527, 0.05], [0.522, 0.1], [0.51, 0.132], [0.485, 0.148], [0.43, 0.152], [0.36, 0.14], [0.3, 0.125]];
  const tireG = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 32).rotateX(Math.PI / 2);
  const rimG = new THREE.CylinderGeometry(0.3, 0.3, 0.25, 24).rotateX(Math.PI / 2);
  const dishG = new THREE.TorusGeometry(0.255, 0.022, 6, 24).translate(0, 0, 0.125);
  const hubG = mergeGeometries([
    new THREE.CylinderGeometry(0.12, 0.13, 0.05, 16).rotateX(Math.PI / 2).translate(0, 0, 0.145),
    new THREE.CylinderGeometry(0.06, 0.075, 0.06, 12).rotateX(Math.PI / 2).translate(0, 0, 0.18),
    ...Array.from({ length: 8 }, (_, k) => new THREE.CylinderGeometry(0.017, 0.017, 0.035, 6).rotateX(Math.PI / 2).translate(Math.cos(k * Math.PI / 4) * 0.165, Math.sin(k * Math.PI / 4) * 0.165, 0.152)),
  ]);
  const tireM = mat(C.rubber, { roughness: 0.92, metalness: 0 });
  const rimM = mat(C.rim, { metalness: 0.55, roughness: 0.38 });
  const hubM = mat(C.steel, { metalness: 0.7, roughness: 0.3 });
  const wheel = (x, z, face) => {
    const w = new THREE.Group(); w.position.set(x, 0.528, z); if (face < 0) w.rotation.y = Math.PI; root.add(w);
    const parts = [new THREE.Mesh(tireG, tireM), new THREE.Mesh(rimG, rimM)];
    if (face) parts.push(new THREE.Mesh(dishG, rimM), new THREE.Mesh(hubG, hubM));
    for (const m of parts) { m.castShadow = true; m.receiveShadow = true; w.add(m); }
  };
  for (const s of [-1, 1]) {
    wheel(3.45, s * 1.02, s);
    for (const x of o.tandem) { wheel(x, s * 0.84, 0); wheel(x, s * 1.16, s); }
  }
  for (const x of [3.45, ...o.tandem]) cyl(0.07, 2.1, o.frame, x, 0.528, 0, 'z');
  const tMid = (o.tandem[0] + o.tandem[1]) / 2, tBack = Math.min(...o.tandem) - 0.62;
  for (const s of [-1, 1]) {
    if (o.fenders) box(Math.abs(o.tandem[0] - o.tandem[1]) + 1.25, 0.06, 0.72, C.black, tMid, 1.18, s * 1.0);
    box(0.03, 0.55, 0.62, C.black, tBack, 0.6, s * 1.0, { roughness: 0.9 });   // bavettes
  }
  if (o.bar) {
    // barre anti-encastrement et feux arrière
    box(0.1, 0.12, 2.1, o.frame, o.rear, 0.62, 0);
    for (const s of [-1, 1]) {
      box(0.08, Math.max(0.2, FY - 0.56), 0.08, o.frame, o.rear + 0.03, (FY + 0.68) / 2, s * 0.45);
      box(0.04, 0.1, 0.2, 0xc0201a, o.rear + 0.05, FY - 0.05, s * 1.05, { emissive: 0x300000 });
      box(0.04, 0.07, 0.07, 0xf28c1a, o.rear + 0.05, FY - 0.05, s * 0.86, { emissive: 0x301800 });
      box(0.05, 0.05, 0.6, o.frame, o.rear + 0.03, FY - 0.05, s * 0.95, { sharp: true });
    }
  }
  if (o.tank !== null) {
    // réservoir de carburant (côté gauche), sangles et bouchon
    cyl(0.3, 0.9, C.chrome, o.tank, 0.75, -0.82, 'x', { ...CHROME, seg: 28 });
    for (const dx of [0.27, -0.27]) cyl(0.308, 0.05, o.frame, o.tank + dx, 0.75, -0.82, 'x', { seg: 28 });
    cyl(0.055, 0.05, o.frame, o.tank + 0.2, 1.06, -0.82, 'y');
  }
  if (o.fifthWheel) {
    // sellette d'attelage au-dessus du tandem : plaque inclinée sur 2 supports
    for (const s of [-1, 1]) box(0.5, 0.1, 0.12, C.steel, tMid, FY + 0.18, s * 0.45, { metalness: 0.5 });
    box(1.0, 0.06, 1.2, C.frame, tMid, FY + 0.26, 0, { metalness: 0.4 });
  }

  // ---------------------------------------------------------------- cabine
  // capot (moteur devant la cabine), calandre à barres, phares et clignotants
  box(1.4, 0.75, 1.9, o.cab, 3.85, 1.48, 0, { r: 0.1 });
  box(0.06, 0.62, 1.1, C.chrome, 4.57, 1.45, 0, { ...CHROME, r: 0.025 });
  box(0.012, 0.5, 0.94, C.black, 4.603, 1.45, 0, { sharp: true });
  for (let k = 0; k < 5; k++) box(0.02, 0.03, 0.94, C.chrome, 4.61, 1.25 + k * 0.1, 0, { ...CHROME, sharp: true });
  for (const s of [-1, 1]) {
    box(0.05, 0.18, 0.32, C.cabDark, 4.56, 1.3, s * 0.78);
    box(0.02, 0.13, 0.26, 0xfff6d0, 4.585, 1.3, s * 0.78, { emissive: 0x3a3320, sharp: true });
    box(0.03, 0.07, 0.1, 0xf28c1a, 4.56, 1.3, s * 1.0, { emissive: 0x301800 });
  }
  // ailes avant : arc au-dessus de chaque roue
  const wing = new THREE.CylinderGeometry(0.62, 0.62, 0.46, 18, 1, true, Math.PI / 2 + 0.35, Math.PI - 0.55).rotateX(Math.PI / 2);
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(wing, mat(o.cab, { side: THREE.DoubleSide }));
    m.position.set(3.45, 0.528, s * 1.04); m.castShadow = true; root.add(m);
  }
  box(1.6, 1.85, 2.3, o.cab, 2.35, 2.0, 0, { r: 0.12 });
  // portières : joints et poignées ; feux de gabarit et gyrophare sur le toit
  for (const s of [-1, 1]) {
    for (const x of [1.72, 3.0]) box(0.012, 1.3, 0.006, C.cabDark, x, 1.7, s * 1.153, { sharp: true });
    box(0.16, 0.035, 0.03, C.chrome, 1.9, 1.98, s * 1.16, { ...CHROME, sharp: true });
  }
  for (const z of [-0.35, 0, 0.35]) box(0.05, 0.04, 0.1, 0xf28c1a, 3.06, 2.93, z, { emissive: 0x402000, sharp: true });
  cyl(0.09, 0.05, o.frame, 2.0, 2.95, 0, 'y');
  cyl(0.075, 0.13, 0xf2a20c, 2.0, 3.04, 0, 'y', { emissive: 0x402800, transparent: true, opacity: 0.92, r2: 0.06 });
  box(1.62, 0.12, 2.32, C.cabDark, 2.35, 1.1, 0);
  // pare-brise (incliné vers l'arrière) et vitres latérales
  box(0.04, 0.78, 2.1, C.glass, 3.17, 2.45, 0, { metalness: 0.3, roughness: 0.15 }).rotation.z = 0.2;
  for (const s of [-1, 1]) box(0.9, 0.7, 0.03, C.glass, 2.55, 2.45, s * 1.16, { metalness: 0.3, roughness: 0.15 });
  // rétroviseurs : miroir principal et miroir convexe, sur 2 bras
  for (const s of [-1, 1]) {
    box(0.07, 0.38, 0.2, C.black, 3.15, 2.4, s * 1.46, { r: 0.025 });
    box(0.012, 0.32, 0.15, 0x9fb3c0, 3.19, 2.4, s * 1.46, { metalness: 0.8, roughness: 0.1, sharp: true });
    for (const y of [2.55, 2.25]) box(0.3, 0.025, 0.025, C.black, 3.05, y, s * 1.3, { sharp: true });
  }
  // volant (côté gauche) : colonne inclinée vers l'avant
  const col = new THREE.Group(); col.position.set(2.85, 1.95, -0.48); col.rotation.z = -0.55; root.add(col);
  cyl(0.03, 0.5, C.black, 0, -0.25, 0, 'y', { parent: col });
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 24), mat(C.black));
  sw.rotation.x = Math.PI / 2; col.add(sw);
  // marchepieds de la cabine ; échappement vertical derrière la cabine
  for (const s of [-1, 1]) for (const y of [0.55, 0.9]) box(0.45, 0.04, 0.22, C.steel, 2.5, y, s * 1.12, { metalness: 0.6 });
  cyl(0.07, 1.6, C.chrome, 1.47, 2.4, 0.95, 'y', CHROME);
  return root;
}
