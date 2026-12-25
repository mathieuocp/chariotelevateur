// Scène commune au film, aux images et à la pratique : l'entrepôt et le chariot du simulateur actuel.
import * as THREE from 'three';
import { World } from '../../../../src/world.js';
import { Forklift } from '../../../../src/forklift.js';
import { addEnvironment } from '../../../../src/materials.js';

export { THREE };

// L'entrepôt du simulateur, sans le poteau « Klaxonnez » du coin du virage : le chariot qui bascule le heurtait,
// et le renversement semblait venir du choc. Aucune vitesse chiffrée non plus : l'employeur la fixe. Les deux poteaux du bas de la rampe cachaient le chariot.
class Entrepot extends World {
  sign(x, z, ...reste) { if ((x > -13 && x < -10 && z > 0) || /km\/h|PENTE|AMONT/.test(reste.join())) return; super.sign(x, z, ...reste); }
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
