// Galerie des éléments graphiques communs (personnages, casque). Source de partage/galerie.js
// (paquet généré par `npm run build` : node tools/partage.mjs). Ne pas modifier galerie.js à la main.
import * as THREE from 'three';
import { Personnage, ROLES, makeHead, makeHardHat, makeTorse } from '../src/personnage.js';

const NOMS = { pieton: 'Piéton', travailleur: 'Travailleur', cariste: 'Cariste', conducteur: 'Conducteur', operateur: 'Opérateur (grutier, pontier)', signaleur: 'Signaleur', superviseur: 'Superviseur' };
const W = 300, H = 380;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
renderer.setSize(W, H);
renderer.outputColorSpace = THREE.SRGBColorSpace;

function stage() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe6ebef);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f96, 1.6));
  const d = new THREE.DirectionalLight(0xffffff, 2.1);
  d.position.set(3, 6, 4);
  scene.add(d);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(3, 40), new THREE.MeshStandardMaterial({ color: 0xc3c9cf }));
  sol.rotation.x = -Math.PI / 2;
  scene.add(sol);
  return scene;
}
const cam = new THREE.PerspectiveCamera(30, W / H, 0.01, 100);
// image fixe : objet vu depuis l'angle (yaw, pitch) à la distance dist
function photo(obj, target, dist, yaw, pitch = 0.05) {
  const scene = stage();
  scene.add(obj);
  const t = new THREE.Vector3(...target);
  cam.position.set(t.x + Math.sin(yaw) * Math.cos(pitch) * dist, t.y + Math.sin(pitch) * dist, t.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  cam.lookAt(t);
  renderer.render(scene, cam);
  scene.remove(obj);
  const img = new Image();
  img.src = renderer.domElement.toDataURL('image/png');
  img.width = W; img.height = H;
  return img;
}
const ANGLES = [['Face', 0, 0.05], ['Profil', Math.PI / 2, 0.05], ['Dos', Math.PI, 0.05], ['Trois quarts', Math.PI / 4, 0.25]];
function rangee(titre, note, cells) {
  const sec = document.createElement('section');
  sec.innerHTML = `<h2>${titre}</h2>${note ? `<p>${note}</p>` : ''}<div class="row"></div>`;
  const row = sec.querySelector('.row');
  for (const [leg, img] of cells) {
    const f = document.createElement('figure');
    f.append(img);
    const c = document.createElement('figcaption');
    c.textContent = leg;
    f.append(c);
    row.append(f);
  }
  document.querySelector('main').append(sec);
}

// 1. Casque de sécurité, de près
{
  const t = () => { const g = new THREE.Group(); const h = makeHead(0.12, { casque: 0xffffff }); h.position.y = 0.4; g.add(h); return g; };
  rangee('Casque de sécurité (type casquette, CSA Z94.1)',
    'Coquille avec nervure et gouttière ; visière courte, moulée avec la coquille, au-dessus des yeux ; bandeau sombre visible sous le bord ; serre-nuque et molette à cliquet à l\'arrière.',
    [...ANGLES.map(([n, y, p]) => [n, photo(t(), [0, 0.43, 0], 0.95, y, p)]), ['Dessous (de près)', photo(t(), [0, 0.43, 0], 0.8, Math.PI * 0.8, -0.35)]]);
  const seul = () => { const g = new THREE.Group(); const h = makeHardHat(0.12, 0xf2b705); h.position.y = 0.4; g.add(h); return g; };
  rangee('Casque seul (couleur au choix)', 'makeHardHat(r, couleur) : centré sur le centre de la tête, tourné vers +z.',
    [['Trois quarts', photo(seul(), [0, 0.45, 0], 0.8, Math.PI / 4, 0.3)], ['Dos', photo(seul(), [0, 0.42, 0], 0.8, Math.PI * 0.85, 0.05)], ['Dessous', photo(seul(), [0, 0.45, 0], 0.8, 0.3, -0.6)]]);
}
// 2. Les rôles
for (const role of Object.keys(ROLES)) {
  rangee(NOMS[role] || role, `new Personnage({ role: '${role}' })`, ANGLES.map(([n, y, p]) => [n, photo(new Personnage({ role }).g, [0, 0.95, 0], 4.6, y, p)]));
}
// 3. Poses et mouvements
{
  const marche = new Personnage({ role: 'pieton' }); marche.marche(1.2, 1);
  const tel = new Personnage({ role: 'operateur' }); tel.pose('telecommande');
  const boite = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.08), new THREE.MeshStandardMaterial({ color: 0xf2b705 }));
  boite.position.set(0, 1.05, 0.3); tel.g.add(boite);
  const sig = new Personnage({ role: 'signaleur' }); sig.pose('signal');
  const ko = new Personnage({ role: 'travailleur' }); ko.tomber({ x: 1, z: 0 }); for (let i = 0; i < 60; i++) ko.majChute(1 / 60);
  rangee('Poses', 'marche(phase, amplitude), pose(\'telecommande\' | \'signal\'), atteindre(main, point), tomber({x, z}) + majChute(dt).',
    [['Marche', photo(marche.g, [0, 0.95, 0], 4.6, Math.PI / 2, 0.05)], ['Télécommande', photo(tel.g, [0, 1, 0], 3.6, Math.PI / 4, 0.1)],
      ['Signal', photo(sig.g, [0, 1.1, 0], 5, 0.3, 0.05)], ['Chute (sens de la poussée)', photo(ko.g, [0.8, 0.3, 0], 4.6, 0.5, 0.35)]]);
}
// 4. Conducteur assis : buste et tête communs, membres posés par chaque machine
{
  const g = new THREE.Group();
  const t = makeTorse(0xff7a00); t.position.y = 0.6; g.add(t);
  const h = makeHead(0.12); h.position.y = 1.29; g.add(h);
  rangee('Buste et tête (conducteurs assis)', 'makeTorse(couleur) et makeHead(r) : chaque machine ajoute les bras et les jambes qui suivent ses commandes.',
    [['Face', photo(g.clone(), [0, 0.95, 0], 2.4, 0, 0.05)], ['Dos', photo(g.clone(), [0, 0.95, 0], 2.4, Math.PI, 0.05)], ['Trois quarts', photo(g.clone(), [0, 0.95, 0], 2.4, Math.PI / 4, 0.2)]]);
}
document.body.classList.add('pret');
