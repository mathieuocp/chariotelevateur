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
    const bord = new THREE.Mesh(ruban(trace, 0.02), new THREE.MeshBasicMaterial({ color: 0xc8662a, side: THREE.DoubleSide }));
    const trait = new THREE.Mesh(ruban(trace, 0.006), NOIR());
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
// Flaque d'huile sous le mât
export function huile(scene, chariot) {
  const forme = new THREE.Shape();
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, r = 0.42 * (1 + 0.22 * Math.sin(3 * a + 1) + 0.1 * Math.sin(7 * a));
    forme[i ? 'lineTo' : 'moveTo'](r * 1.5 * Math.cos(a), r * Math.sin(a));
  }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(forme), new THREE.MeshStandardMaterial({ color: 0x14100b, roughness: 0.08, metalness: 0.2 }));
  m.rotation.x = -Math.PI / 2;
  const s = Math.sin(chariot.h), c = Math.cos(chariot.h);
  m.position.set(chariot.x + s * 0.75 + c * 0.1, 0.011, chariot.z + c * 0.75 - s * 0.1);
  scene.add(m);
  return () => { scene.remove(m); m.geometry.dispose(); };
}
