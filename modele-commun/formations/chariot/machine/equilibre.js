// Équilibre : le poids de l'ensemble (chariot et charge) et sa place dans le triangle de stabilité.
// Les positions viennent du bilan des masses du simulateur (src/physics.js), pas d'un dessin.
import { placer, THREE } from './scene.js';
import { massProps, PHYS } from '../../../../src/physics.js';
import { textTexture } from '../../../../src/textures.js';

const { halfTrack: T, rearPivot: L, g: G } = PHYS;
const POSE = { x: -14, z: -9, h: 0 };
// Situations : masse et hauteur de la charge, poussée du virage (m/s²)
export const SITUATIONS = {
  vide: {}, basse: { m: 1000, y: 0.15 }, haute: { m: 1000, y: 1.8 }, virage: { m: 1000, y: 1.8, a: 3.9 }, lourde: { m: 3000, y: 0.4 },
};

// carrosserie transparente, roues pleines : l'essieu arrière et le triangle se voient
export function transparent(f) {
  const pleines = new Set(), avant = [];
  for (const w of [...f.frontWheels, ...f.rearWheels]) w.traverse((o) => pleines.add(o));
  f.root.traverse((o) => {
    if (!o.isMesh || pleines.has(o)) return;
    avant.push([o, o.material, o.castShadow]);
    o.material = o.material.clone();
    Object.assign(o.material, { transparent: true, opacity: 0.28, depthWrite: false });
    o.castShadow = false;
  });
  return () => { for (const [o, m, ombre] of avant) { o.material.dispose(); o.material = m; o.castShadow = ombre; } };
}

const plein = (couleur, o = {}) => new THREE.MeshBasicMaterial({ color: couleur, transparent: true, depthTest: false, side: THREE.DoubleSide, ...o });

export function equilibre({ scene, monde, chariot }) {
  placer(chariot, POSE);
  // sol uni : le triangle et la boule sont seuls à regarder
  const uni = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshStandardMaterial({ color: 0xdfe5ea, roughness: 0.95 }));
  uni.rotation.x = -Math.PI / 2; uni.position.set(POSE.x, 0.012, POSE.z); uni.receiveShadow = true; scene.add(uni);
  Object.assign(chariot, { tilt: 0, forkY: 0.15 });
  chariot.syncMesh();
  const opaque = transparent(chariot), g = new THREE.Group(), palettes = {};
  g.position.set(POSE.x, 0, POSE.z);
  scene.add(g);
  const forme = new THREE.Shape([[T, 0], [-T, 0], [0, L]].map(([x, y]) => new THREE.Vector2(x, y)));
  const surface = new THREE.Mesh(new THREE.ShapeGeometry(forme), plein(0x78b9d9, { opacity: 0.6 }));
  surface.rotation.x = -Math.PI / 2; surface.position.y = 0.02; surface.renderOrder = 3;
  const bord = new THREE.Group();
  const trait = (a, b, l, m) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), t = new THREE.Mesh(new THREE.PlaneGeometry(l, d + l), m); t.rotation.set(-Math.PI / 2, 0, Math.atan2(b[0] - a[0], b[1] - a[1])); t.position.set((a[0] + b[0]) / 2, 0.025, (a[1] + b[1]) / 2); t.renderOrder = 4; return t; };
  const marine = plein(0x1e516d);
  for (const [a, b] of [[[T, 0], [-T, 0]], [[-T, 0], [0, -L]], [[0, -L], [T, 0]]]) bord.add(trait(a, b, 0.05, marine));
  // le poids : une boule à sa hauteur, une ligne jusqu'au sol, un rond à l'endroit où il pousse
  const dedans = new THREE.Color(0xf2c200), dehors = new THREE.Color(0xda3a42), couleur = plein(dedans), jaune = plein(dedans);
  const boule = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), jaune), rond = new THREE.Mesh(new THREE.CircleGeometry(0.13, 28), couleur), fil = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 10), jaune);
  const contour = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.165, 28), plein(0x12161c));
  rond.rotation.x = contour.rotation.x = -Math.PI / 2;
  const nom = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture('CENTRE DE GRAVITÉ', { w: 640, h: 96, bg: '#12161c', color: '#ffffff', font: 'bold 60px sans-serif' }), depthTest: false }));
  nom.scale.set(1.15, 0.1725, 1);
  [boule, rond, contour, fil, nom].forEach((o) => { o.renderOrder = 6; });
  g.add(surface, bord, boule, rond, contour, fil, nom);

  const vu = { x: 0, h: 0, z: 0, sx: 0, sz: 0, y: 0.15, roulis: 0, tangage: 0 };
  let but = null, situation = null;
  const viser = (id) => {
    const s = SITUATIONS[id], charge = s.m ? { m: s.m, h: s.y + 0.6, z: 1.15 } : null, p = massProps(s.y || 0.15, charge);
    // le poids pousse au sol plus loin, du côté opposé au virage : hauteur × poussée ÷ pesanteur
    return { x: p.xc, h: p.hc, z: p.zc, sx: p.xc + p.hc * (s.a || 0) / G, sz: p.zc, y: s.y || 0.15, roulis: 0, tangage: 0 };
  };
  const dansTriangle = (x, z) => z < 0 && Math.abs(x) < T * (1 + z / L);
  const poser = () => {
    chariot.forkY = vu.y;
    chariot.updateCarried?.();
    chariot.syncMesh();
    // bascule autour du côté du triangle (virage) ou des roues avant (charge trop lourde)
    const r = vu.roulis, t = vu.tangage;
    chariot.root.position.set(POSE.x + T * (1 - Math.cos(r)), T * Math.sin(r), POSE.z);
    chariot.root.rotation.set(t, 0, -r);
    const p = palettes[situation];
    if (p) {
      const v = new THREE.Vector3(0, vu.y - 0.05, 1.15).applyEuler(chariot.root.rotation).add(chariot.root.position);
      p.mesh.position.copy(v); p.mesh.rotation.copy(chariot.root.rotation);
    }
    const a = new THREE.Vector3(vu.x, vu.h, vu.z), b = new THREE.Vector3(vu.sx, 0.03, vu.sz), d = new THREE.Vector3().subVectors(a, b);
    boule.position.copy(a); rond.position.copy(b); contour.position.copy(b);
    fil.position.copy(a).add(b).multiplyScalar(0.5); fil.scale.y = d.length();
    fil.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    nom.position.set(vu.x, vu.h + 0.27, vu.z);
    couleur.color.copy(dansTriangle(vu.sx, vu.sz) ? dedans : dehors);
  };
  const charge = (id) => {
    for (const p of Object.values(palettes)) p.mesh.visible = false;
    const s = SITUATIONS[id];
    if (!s.m) return;
    palettes[id] ||= monde.addPallet({ id: `${s.m === 1000 ? '1 000' : '3 000'} kg`, x: POSE.x, z: POSE.z + 1.15, h: 0, mass: s.m, load: s.m > 1000 ? 'blocks' : undefined, loadH: 0.95 });
    palettes[id].mesh.visible = true;
  };
  return {
    montrer(id, net) {
      situation = id; charge(id); but = viser(id);
      if (net) { Object.assign(vu, but); this.avancer(9); } else poser();
    },
    avancer(dt) {
      if (!but) return;
      const k = Math.min(1, 1 - Math.exp(-2.6 * dt));
      for (const c of ['x', 'h', 'z', 'sx', 'sz', 'y']) vu[c] += (but[c] - vu[c]) * k;
      // le chariot penche quand le poids est sorti du triangle, puis s'arrête : la démonstration du virage montre la suite
      const hors = !dansTriangle(vu.sx, vu.sz);
      vu.roulis += ((hors && but.sx > 0.1 ? 0.3 : 0) - vu.roulis) * k;
      vu.tangage += ((hors && but.sz > 0 ? 0.22 : 0) - vu.tangage) * k;
      poser();
    },
    // endroit du sol où le poids pousse
    sol: () => [POSE.x + vu.sx, 0.03, POSE.z + vu.sz],
    dedans: () => dansTriangle(but.sx, but.sz),
    vue: (tour, haut, debout) => {
      const a = (128 + tour) * Math.PI / 180, e = Math.max(4, Math.min(80, 40 + haut)) * Math.PI / 180, d = debout ? 6.0 : 5.3;
      return { pos: [POSE.x + Math.sin(a) * Math.cos(e) * d, 0.8 + Math.sin(e) * d, POSE.z - 0.2 + Math.cos(a) * Math.cos(e) * d], vers: [POSE.x, 0.95, POSE.z + 0.15], angle: 42 };
    },
    retirer() { uni.removeFromParent(); uni.geometry.dispose(); uni.material.dispose(); g.removeFromParent(); g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); opaque(); chariot.root.rotation.set(0, 0, 0); },
  };
}
