import * as THREE from 'three';

// Casque de sécurité de type « casquette » (le plus courant au Québec, classe E, CSA Z94.1) :
// coque allongée d'avant en arrière, nervure centrale sur le dessus, courte visière à l'avant,
// rebord tout autour (gouttière), fentes latérales pour les accessoires (protecteurs auditifs, visière).
// r = rayon de la tête ; le groupe est centré sur le centre de la tête, tourné vers +z.
const shared = new Map();
function mats(color) {
  if (!shared.has(color)) {
    shared.set(color, {
      shell: new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.05, side: THREE.DoubleSide }),
      slot: new THREE.MeshStandardMaterial({ color: 0x2b2e33, roughness: 0.7 }),
      band: new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.9 }),
    });
  }
  return shared.get(color);
}

export function makeHardHat(r, color = 0xffffff) {
  const { shell: shellMat, slot: slotMat, band: bandMat } = mats(color);
  const g = new THREE.Group();
  const R = r * 1.1;
  // coque : demi-sphère étirée vers l'avant et l'arrière, un peu aplatie
  const dome = new THREE.Group();
  dome.scale.set(0.98, 0.98, 1.14);
  dome.position.set(0, r * 0.34, -r * 0.05);
  g.add(dome);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), shellMat);
  dome.add(shell);
  // nervure centrale (avant → arrière) et deux nervures latérales plus basses
  const ridge = new THREE.Mesh(new THREE.TorusGeometry(R, R * 0.09, 6, 28, Math.PI), shellMat);
  ridge.rotation.y = Math.PI / 2;
  ridge.scale.set(1, 1, 0.6);
  dome.add(ridge);
  for (const s of [-1, 1]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(R * 0.99, R * 0.03, 5, 24, Math.PI), shellMat);
    rib.rotation.y = Math.PI / 2;
    // plan incliné de part et d'autre de la nervure centrale
    const tilt = new THREE.Group();
    tilt.rotation.z = s * 0.3;
    tilt.add(rib);
    dome.add(tilt);
  }
  // rebord (gouttière) tout autour, à la base de la coque
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R * 1.01, R * 0.045, 6, 32), shellMat);
  rim.rotation.x = Math.PI / 2;
  dome.add(rim);
  // visière avant : secteur aplati qui dépasse de la coque, légèrement incliné vers le bas
  const peak = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.02, R * 1.02, R * 0.06, 24, 1, false, -1.05, 2.1), shellMat);
  peak.scale.set(1, 1, 1.3);
  peak.position.set(0, r * 0.33, -r * 0.05);
  peak.rotation.x = 0.22;
  g.add(peak);
  // fentes pour accessoires (une de chaque côté, au-dessus de l'oreille)
  for (const s of [-1, 1]) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(R * 0.06, R * 0.12, R * 0.28), slotMat);
    slot.position.set(s * R * 0.99, r * 0.42, -r * 0.05);
    slot.rotation.z = s * 0.15;
    g.add(slot);
  }
  // bandeau du harnais intérieur, visible sous le bord
  const band = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.01, r * 1.01, r * 0.12, 20, 1, true), bandMat);
  band.position.y = r * 0.3;
  g.add(band);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
