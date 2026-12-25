// Défauts montrés à l'inspection : fourche fissurée, pneu entaillé, fuite d'huile.
import * as THREE from 'three';

const ruban = (points, l) => {
  // ligne brisée plate, plus large au milieu
  const v = [], f = [];
  points.forEach(([x, y], i) => {
    const e = l * Math.sin(Math.PI * (i + 0.4) / (points.length - 0.2));
    v.push(x, y - e, 0, x, y + e, 0);
    if (i) { const k = 2 * i; f.push(k - 2, k, k - 1, k - 1, k, k + 1); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setIndex(f); g.computeVertexNormals();
  return g;
};
const NOIR = () => new THREE.MeshBasicMaterial({ color: 0x0b0d10, side: THREE.DoubleSide });

// Fissure au talon d'une fourche : sur la face avant du montant et sur ses deux côtés
export function fissure(chariot) {
  const fourche = chariot.partObjs.fourches.map((o) => o.parent).find((g) => g.position.x > 0), faits = [];
  const poser = (trace, x, y, z, ry) => {
    const bord = new THREE.Mesh(ruban(trace, 0.011), new THREE.MeshBasicMaterial({ color: 0xa8623a, side: THREE.DoubleSide }));
    const trait = new THREE.Mesh(ruban(trace, 0.005), NOIR());
    trait.position.z = 0.001;
    const g = new THREE.Group();
    g.add(bord, trait);
    g.position.set(x, y, z); g.rotation.y = ry;
    fourche.add(g); faits.push(g);
  };
  poser([[-0.06, -0.01], [-0.03, 0.012], [-0.008, -0.006], [0.022, 0.016], [0.06, 0.004]], 0, 0.11, 0.0242, 0);
  for (const c of [1, -1]) poser([[-0.022, 0.006], [0, -0.008], [0.022, -0.002]], c * 0.0612, 0.11, 0, c * Math.PI / 2);
  return () => faits.forEach((g) => g.removeFromParent());
}
// Flaque d'huile sous le mât, à côté des fourches
export function huile(scene, chariot) {
  const forme = new THREE.Shape();
  const n = 96;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, r = 0.2 * (1 + 0.16 * Math.sin(2 * a + 1) + 0.09 * Math.sin(5 * a));
    forme[i ? 'lineTo' : 'moveTo'](r * 1.4 * Math.cos(a), r * Math.sin(a));
  }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(forme), new THREE.MeshStandardMaterial({ color: 0x4a2f16, roughness: 0.12, metalness: 0.1 }));
  m.rotation.x = -Math.PI / 2;
  const s = Math.sin(chariot.h), c = Math.cos(chariot.h);
  m.position.set(chariot.x + s * 0.95 + c * 0.55, 0.011, chariot.z + c * 0.95 - s * 0.55);
  scene.add(m);
  return () => { scene.remove(m); m.geometry.dispose(); };
}
// Cales orange contre les roues, du côté du bas de la pente (le chariot est face au haut)
export function cale(scene, chariot) {
  const f = new THREE.Shape();
  f.moveTo(0, 0); f.lineTo(0.3, 0); f.lineTo(0.3, 0.05); f.quadraticCurveTo(0.12, 0.08, 0.02, 0.2); f.lineTo(0, 0.2);
  const g = new THREE.ExtrudeGeometry(f, { depth: 0.24, bevelEnabled: false }).translate(0, 0, -0.12), m = new THREE.MeshStandardMaterial({ color: 0xe8641b, roughness: 0.7 });
  const mises = [];
  chariot.root.updateMatrixWorld(true);
  for (const [roues, r] of [[chariot.frontWheels, 0.33], [chariot.rearWheels, 0.27]]) for (const o of roues) {
    const q = new THREE.Mesh(g, m), c = chariot.rollGroup.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
    q.position.set(c.x, c.y - r, c.z - r - 0.2); q.rotation.y = -Math.PI / 2; q.castShadow = true;
    chariot.rollGroup.add(q); mises.push(q);
  }
  return () => { mises.forEach((q) => q.removeFromParent()); g.dispose(); m.dispose(); };
}
// Au pied du quai : crochet de retenue sur le pare-chocs de la remorque, et cales contre ses roues
export const CROCHET = [22.0, -0.72, -20.75], CALE_REMORQUE = [22.52, -1.1, -23.0];
export function crochet(scene) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xe8641b, roughness: 0.6 });
  const piece = (l, h, p, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(l, h, p), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); };
  piece(0.34, 0.75, 0.08, 0, -0.18, 0.34); piece(0.16, 0.12, 0.75, 0, -0.2, 0); piece(0.16, 0.42, 0.1, 0, -0.03, -0.32);
  g.position.set(CROCHET[0], -0.75, -20.72); scene.add(g);
  const retirer = () => { g.removeFromParent(); m.dispose(); };
  retirer.monter = (k) => { g.position.y = -0.75 - 0.62 * (1 - k); };   // 0 : abaissé, 1 : contre le pare-chocs
  return retirer;
}
export function calesRemorque(scene) {
  const f = new THREE.Shape();
  f.moveTo(0, 0); f.lineTo(0.42, 0); f.lineTo(0.42, 0.07); f.quadraticCurveTo(0.17, 0.11, 0.03, 0.3); f.lineTo(0, 0.3);
  const o = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 0.6, bevelEnabled: false }).translate(0, 0, -0.3), new THREE.MeshStandardMaterial({ color: 0xe8641b, roughness: 0.7 }));
  o.position.set(22.22, -1.25, -22.78); o.rotation.y = Math.PI / 2; o.castShadow = true; scene.add(o);
  return () => { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); };
}
// Étiquette « Ne pas utiliser » suspendue au montant du toit
export function etiquette(chariot) {
  const c = document.createElement('canvas'); c.width = 360; c.height = 480;
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 360, 480); x.fillStyle = '#da3a42'; x.fillRect(0, 0, 360, 190);
  x.strokeStyle = '#fff'; x.lineWidth = 22; x.beginPath(); x.arc(180, 95, 62, 0, 7); x.moveTo(136, 51); x.lineTo(224, 139); x.stroke();
  x.fillStyle = '#12161c'; x.textAlign = 'center'; x.font = 'bold 74px sans-serif';
  ['NE PAS', 'UTILISER'].forEach((t, i) => x.fillText(t, 180, 290 + i * 100, 330));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 }));
  m.position.set(0, 1.35, 0.62);
  chariot.bodyGroup.add(m);
  return () => { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); t.dispose(); };
}
// Pneu avant gauche entaillé : coupure ouverte sur le flanc et la bande de roulement, le caoutchouc intérieur se voit
export function entaille(chariot) {
  const roue = chariot.frontWheels, f = chariot;
  f.root.updateMatrixWorld(true);
  const gauche = roue.find((o) => f.bodyGroup.worldToLocal(o.getWorldPosition(new THREE.Vector3())).x > 0), c = f.bodyGroup.worldToLocal(gauche.getWorldPosition(new THREE.Vector3()));
  const g = new THREE.Group(), clair = new THREE.MeshBasicMaterial({ color: 0xb9a48c, side: THREE.DoubleSide });
  const trace = [[-0.075, 0.03], [-0.035, -0.008], [0.0, 0.012], [0.035, -0.012], [0.08, 0.006]];
  const bord = new THREE.Mesh(ruban(trace, 0.022), clair), trait = new THREE.Mesh(ruban(trace, 0.012), NOIR());
  trait.position.z = 0.002; g.add(bord, trait);
  const b = new THREE.Box3().setFromObject(gauche), L = (b.max.y - b.min.y) / 2;
  g.position.set(ENTAILLE.x, c.y + Math.sin(ENTAILLE.a) * L * 0.8, c.z + Math.cos(ENTAILLE.a) * L * 0.8);
  g.rotation.set(0, Math.PI / 2, 0); g.rotateZ(0.9);
  f.bodyGroup.add(g);
  return () => g.removeFromParent();
}
const ENTAILLE = { x: 0.62, a: 0.75 };
// Plaque de capacité illisible : encre effacée et éraflures
export function plaqueUsee(chariot) {
  const m = chariot.partObjs.plaque.find((o) => o.material?.map), avant = m.material, c = document.createElement('canvas'), i = avant.map.image;
  c.width = i.width; c.height = i.height;
  const x = c.getContext('2d');
  x.drawImage(i, 0, 0);
  let n = 7; const h = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
  const W = c.width, H = c.height;
  for (let k = 0; k < 26; k++) {
    const px = W * (0.08 + 0.84 * h()), py = H * (0.18 + 0.72 * h()), r = W * (0.05 + 0.08 * h()), d = x.createRadialGradient(px, py, 0, px, py, r);
    d.addColorStop(0, 'rgba(206,208,208,1)'); d.addColorStop(0.7, 'rgba(206,208,208,.95)'); d.addColorStop(1, 'rgba(206,208,208,0)');
    x.fillStyle = d; x.fillRect(px - r, py - r, 2 * r, 2 * r);
  }
  x.strokeStyle = 'rgba(95,92,86,.75)'; x.lineCap = 'round';
  for (let k = 0; k < 30; k++) { x.lineWidth = W * (0.002 + 0.004 * h()); const px = W * h(), py = H * h(); x.beginPath(); x.moveTo(px, py); x.lineTo(px + W * (0.1 + 0.2 * h()), py + H * (h() - 0.5) * 0.4); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = avant.map.colorSpace; t.flipY = avant.map.flipY; t.anisotropy = 8;
  m.material = avant.clone(); m.material.map = t;
  return () => { m.material.dispose(); t.dispose(); m.material = avant; };
}
