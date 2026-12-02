import * as THREE from 'three';

// Visage simple (yeux, nez, bouche) sur une tête sphérique de rayon r centrée à l'origine, tournée vers +z.
// Placé sous le bord du casque, légèrement enfoncé dans la sphère (rien ne flotte devant le visage).
export function addFace(head, r) {
  const dark = new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.5 });
  const skinD = new THREE.MeshStandardMaterial({ color: 0xc98f66, roughness: 0.8 });
  const lip = new THREE.MeshStandardMaterial({ color: 0x8a3a2e, roughness: 0.7 });
  const eyeY = r * 0.12, eyeX = r * 0.34;
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(r * 0.12, 8, 6), dark);
    const z = Math.sqrt(r * r - eyeX * eyeX - eyeY * eyeY) - r * 0.04;
    eye.position.set(sx * eyeX, eyeY, z);
    head.add(eye);
  }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(r * 0.12, r * 0.3, 6), skinD);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -r * 0.1, r * 0.98);
  head.add(nose);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(r * 0.4, r * 0.08, r * 0.08), lip);
  mouth.position.set(0, -r * 0.45, Math.sqrt(r * r - (r * 0.45) ** 2) - r * 0.06);
  mouth.rotation.x = -0.45;
  head.add(mouth);
}
