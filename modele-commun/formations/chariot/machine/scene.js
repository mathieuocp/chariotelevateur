// Scène commune au film, aux images et à la pratique : l'entrepôt et le chariot du simulateur actuel.
import * as THREE from 'three';
import { textTexture } from '../../../../src/textures.js';
import { World } from '../../../../src/world.js';
import { Forklift } from '../../../../src/forklift.js';
import { addEnvironment } from '../../../../src/materials.js';

export { THREE };

// L'entrepôt du simulateur, sans le poteau « Klaxonnez » du coin du virage : le chariot qui bascule le heurtait,
// et le renversement semblait venir du choc. Aucune vitesse chiffrée non plus : l'employeur la fixe. Les deux poteaux du bas de la rampe cachaient le chariot, celui du quai cachait la porte.
class Entrepot extends World {
  sign(x, z, ...reste) { if ((x > -13 && x < -10 && z > 0) || /km\/h|PENTE|AMONT|RETENUE/.test(reste.join())) return; super.sign(x, z, ...reste); }
  // une seule étiquette par charge : son poids
  addPallet(o) {
    const p = super.addPallet({ ...o, id: '' }), t = textTexture(`${p.mass.toLocaleString('fr-CA')} kg`, { w: 256, h: 128, bg: '#ffffff', color: '#111', font: 'bold 56px sans-serif', border: '#c0392b' });
    p.id = o.id;
    for (const plaque of p.sprite.children) plaque.material.map = t;
    return p;
  }
  // nom de la destination : blanc sur vert foncé, lisible sur un téléphone
  addTargetZone(x0, x1, z0, z1, nom) {
    const z = super.addTargetZone(x0, x1, z0, z1, nom), e = z.group.children.find((o) => o.isSprite);
    e.material.map = textTexture(nom, { w: 512, h: 128, bg: '#1b6b3f', color: '#ffffff', font: 'bold 84px sans-serif' });
    e.scale.set(nom.length < 3 ? 1 : 2.4, 0.6, 1);
    if (nom.length < 3) e.material.map = textTexture(nom, { w: 214, h: 128, bg: '#1b6b3f', color: '#ffffff', font: 'bold 96px sans-serif' });
    return z;
  }
}

export function creerScene(canvas, { ombres = 2048, ratio = 1 } = {}) {
  const rendu = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rendu.setPixelRatio(ratio);
  rendu.shadowMap.enabled = true;
  rendu.shadowMap.type = ombres > 1024 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  rendu.toneMapping = THREE.ACESFilmicToneMapping;
  rendu.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc9d3dd);
  scene.fog = new THREE.Fog(0xc9d3dd, 50, 120);
  addEnvironment(rendu, scene, 0.8);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x7a8088, 1.0));
  const soleil = new THREE.DirectionalLight(0xffffff, 1.7);
  soleil.position.set(14, 30, 8);
  soleil.castShadow = true;
  soleil.shadow.mapSize.set(ombres, ombres);
  Object.assign(soleil.shadow.camera, { left: -34, right: 34, top: 24, bottom: -24, near: 1, far: 80 });
  soleil.shadow.bias = -0.0005;
  scene.add(soleil);
  const camera = new THREE.PerspectiveCamera(50, 4 / 3, 0.05, 200);
  const monde = new Entrepot(scene);
  const chariot = new Forklift(scene);
  // roues de la remorque : bien rondes, avec leur jante
  const pneu = new THREE.CylinderGeometry(0.5, 0.5, 0.28, 48), jante = new THREE.CylinderGeometry(0.27, 0.27, 0.3, 32), acier = new THREE.MeshStandardMaterial({ color: 0xb8bec4, roughness: 0.6 }), gomme = new THREE.MeshStandardMaterial({ color: 0x33373c, roughness: 0.95 });
  const roues = [];
  monde.trailer.traverse((o) => { if (o.isMesh && o.geometry.parameters?.radiusTop === 0.5) roues.push(o); });
  for (const o of roues) { o.geometry = pneu; o.material = gomme; o.add(new THREE.Mesh(jante, acier)); }
  // le rond du feu bleu au sol demanderait une explication : il ne se montre pas ici
  chariot.blueSpotRear.material.visible = false;
  return { rendu, scene, camera, monde, chariot };
}

// Chariot prêt à rouler : ceinture bouclée, moteur en marche, fourches basses, mât incliné vers l'arrière.
export function placer(chariot, pose, vitesse = 0) {
  chariot.reset(pose);
  chariot.belt = true;
  chariot.engineOn = true;
  chariot.parkBrake = false;
  chariot.forkY = 0.12;
  chariot.tilt = 3 * Math.PI / 180;
  chariot.v = vitesse;
  chariot.syncMesh();
}
