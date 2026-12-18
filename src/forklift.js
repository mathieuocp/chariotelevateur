import * as THREE from 'three';
import { obbFromPose, obbOverlap, yOverlap, worldToLocal, localToWorld, angleDiffMod180, clamp, makeOBB, pointInOBB, obbDepth, obbPush, obbArea } from './geom.js';
import { PALLET } from './world.js';
import { makeHead, makeTorse, matPerso } from './personnage.js';
import { capacityPlateTexture } from './textures.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// Logos intégrés au bundle (data URL) : WebGL refuse les images chargées depuis file://
import decalBlanc from './decal-pavillon-blanc.webp';
import decalFonce from './decal-pavillon-fonce.webp';
import decalSaeBlanc from './decal-sae-blanc.webp';
import decalCss from './decal-css.webp';
const CSS_ASPECT = 344 / 871;
const SAE_ASPECT = 201 / 1024;

// Autocollant plat (logo) : léger décalage de profondeur pour éviter le scintillement sur la surface
function decal(url, w, x, y, z, rotY, aspect = 202 / 512) {
  const tex = new THREE.TextureLoader().load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.05, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w * aspect), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  return mesh;
}
import { PHYS, massProps, forwardTipRatio, pivotAccel, RigidBox, PlaneFall } from './physics.js';

// ---------------------------------------------------------------------------
// Chariot élévateur à contrepoids, direction par les roues ARRIÈRE (comme un vrai).
// Origine du modèle : centre de l'essieu avant, au sol. Avant = +z local.
// ---------------------------------------------------------------------------

// Vitesse de choc (m/s) au-delà de laquelle un cariste sans ceinture est éjecté (≈ 8 km/h)
const EJECT_SPEED = 2.2;

// Essieu directeur : position latérale des pivots de fusée, déport du centre de roue
const KINGPIN_X = 0.30, KNUCKLE_E = 0.12;

// Longueurs du bras et de l'avant-bras du cariste
const ARM_L1 = 0.34, ARM_L2 = 0.33;
const _Y = new THREE.Vector3(0, 1, 0);
// Oriente une boîte (axe y) pour qu'elle relie les points a et b
function placeLimb(mesh, a, b) {
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(_Y, b.clone().sub(a).normalize());
}

// Leviers hydrauliques : au repos, légèrement penchés vers l'avant. Tirer (lever les fourches, incliner
// le mât vers l'arrière) ramène la poignée vers le cariste et la redresse ; pousser (descendre, incliner
// vers l'avant) l'éloigne et l'abaisse vers l'avant. Vu du siège, le geste se lit dans le bon sens.
export const LEVER_REST = 0.25, LEVER_TRAVEL = 0.35;

export const SPEC = {
  wheelbase: 1.6,
  maxSteer: 1.25,           // ≈ 72° (direction équivalente) : roue intérieure ≈ 82°, extérieure ≈ 62° ; rayon de braquage ≈ 2,3 m
  steerRate: 0.6875 * 1.1,  // rad/s en braquant : volant ≈ 1,4 tour/s (≈ 1,6 s du centre à la butée), le rythme d'une main sur un vrai volant
  steerBackRate: 0.825,     // rad/s : vitesse de suivi des démonstrations (pilote scripté)
  steerMaxRate: 1.1 * 1.25 * 1.25 / 2.25, // rad/s : plafond pour le cariste, quelle que soit la commande : le volant (2,25 tours
                            // de butée à butée côté) ne tourne jamais à plus de ≈ 1,4 tour/s
  steerAcc: 3.75 * 1.1,           // rad/s² : la main accélère le volant (≈ 0,2 s) ...
  steerDec: 1.875 * 1.1,          // rad/s² : ... et le ralentit en approchant de la position voulue (courbe en S)
  // vitesse maximale : 10 km/h en marche avant, 8 km/h en marche arrière. Un petit chariot à propane de 2,5 t
  // atteint ≈ 17-19 km/h à vide (fiches des fabricants), mais les établissements le brident souvent ; on garde
  // une valeur basse (la limite de la formation est 8 km/h : on peut encore la dépasser et en voir la pénalité)
  vMaxFwd: 10 / 3.6,
  vMaxRev: 8 / 3.6,
  accel: 1.3,
  brake: 4.2,
  coast: 0.9,
  maxFork: 4.5,
  liftUp: 0.42,
  liftDown: 0.5,
  tiltMin: -6 * Math.PI / 180, // inclinaison avant
  tiltMax: 10 * Math.PI / 180, // inclinaison arrière
  tiltRate: 4 * Math.PI / 180,
  forkLen: 1.1,
  forkX: 0.24,              // demi-écartement des fourches par défaut (axe → axe : 48 cm)
  // positionneur de fourches (3e levier) : demi-écartement réglable de 0,14 à 0,42 m (28 à 84 cm
  // d'axe en axe), à 7 cm/s par fourche
  forkXMin: 0.14,
  forkXMax: 0.42,
  spreadRate: 0.07,
  forkThick: 0.045,
  forkHeelZ: 0.5,
  bodyHalfW: 0.58,
  rearZ: -2.05,             // arrière du contrepoids : porte-à-faux ≈ 0,45 m derrière l'essieu arrière
  frontZ: 0.3,
  emptyMass: 3900,
};

// Démonstrations filmées : réglées et vérifiées avec l'ancienne physique (12 km/h, frein moteur plus doux) ;
// elles la gardent pour que les mêmes accidents se produisent (fl.demoPhys = true pendant une démonstration)
const DEMO_PHYS = { vMaxFwd: 3.4, vMaxRev: 2.6, drag: 950, engineBrake: 1400 };

// Motorisation et freins (bilan des forces sur la masse réelle : chariot + charge)
export const DRIVE = {
  force: 5200,      // N  : effort de traction maximal (départ arrêté)
  power: 14000,     // W  : puissance disponible à la roue (l'effort diminue quand la vitesse augmente)
  roll: 0.015,      //    : coefficient de résistance au roulement (pneus pleins sur béton)
  // Pertes quand on relâche l'accélérateur (le chariot ne roule pas en roue libre : la transmission reste
  // en prise). Effort résistant = roulement (proportionnel au poids) + frottements fixes + frein moteur
  // proportionnel à la vitesse. Ralentissement ≈ 25 % plus fort qu'avant (demande du propriétaire : le chariot
  // ne doit pas « continuer sur son élan ») : à 10 km/h, à vide, ≈ 1,6 m/s² au début.
  drag: 1220,       // N/(m/s) : frein moteur (convertisseur de couple, pompe, ventilateur), croît avec la vitesse
  engineBrake: 1800,// N  : frein moteur de base, accélérateur relâché (transmission tenue en charge)
  driveline: 250,   // N  : frottement fixe des engrenages, du différentiel et des roulements (toujours présent)
  rollLoad: 0.35,   //    : hausse de la résistance au roulement des pneus pleins par 2 000 kg de charge (écrasement)
  brake: 17000,     // N  : effort de freinage maximal (pédale à fond) — plus la charge est lourde, plus on freine long
  park: 24000,      // N  : frein de stationnement
  plug: 9000,       // N  : freinage par inversion du sens de marche
  tauUp: 0.4,       // s  : réponse du moteur quand on accélère
  tauDown: 0.18,    // s  : réponse quand on relâche
};

// Hauteur de l'origine de la palette (dessous des longerons) par rapport au dessous des fourches :
// le plancher de la palette (POCKET_TOP) repose sur le dessus des fourches, avec 2 mm de jeu visuel.
const LOAD_Y = SPEC.forkThick - PALLET.POCKET_TOP + 0.002;
// Distance minimale entre le talon des fourches et le centre de la palette (moitié de la
// profondeur + demi-épaisseur du montant vertical des fourches + jeu) : la palette ne traverse pas le montant.
const LOAD_MIN_REL = PALLET.D / 2 + 0.0225 + 0.003;
// Inclinaison des fourches acceptée pour déposer une palette : la fourche (4,5 cm) reste dans l'ouverture
// de la palette (12 cm) sur toute sa longueur (1,07 m) jusqu'à environ 3° : 4,5 + 107 × tan 3° ≈ 10 cm.
const DEPOSIT_TILT = 3 * Math.PI / 180;

import { capacityAt } from './capacity.js';
import { industrialize, treadPlateMaterial } from './materials.js';

// Bande de roulement d'un pneu plein : crampons en chevron. Les rainures foncées sur le caoutchouc
// rendent la rotation des roues visible en roulant (une seule petite texture partagée).
let treadTex = null;
function tireTreadTexture() {
  if (treadTex) return treadTex;
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 64;
  const g = cv.getContext('2d');
  g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#0a0a0a';
  const n = 16, w = 256 / n;
  for (let i = 0; i < n; i++) {
    const x = i * w;
    // rainure en V (chevron) d'un bord à l'autre, puis petit cran au centre
    g.beginPath();
    g.moveTo(x, 0); g.lineTo(x + w * 0.35, 0); g.lineTo(x + w * 0.65, 32); g.lineTo(x + w * 0.35, 64); g.lineTo(x, 64); g.lineTo(x + w * 0.3, 32);
    g.closePath(); g.fill();
  }
  g.fillStyle = '#151515'; g.fillRect(0, 30, 256, 4);
  treadTex = new THREE.CanvasTexture(cv);
  treadTex.colorSpace = THREE.SRGBColorSpace;
  treadTex.anisotropy = 4;
  return treadTex;
}
export { capacityAt };

// Matériaux du chariot : aspect d'un chariot en service, pas d'un objet neuf et lustré. Peinture
// industrielle semi-mate, acier patiné (rugosité relevée, moins métallique), reflets du décor atténués.
// Les tiges chromées des vérins restent les pièces les plus brillantes.
const m = (c, extra = {}) => {
  const o = { color: c, roughness: 0.55, metalness: 0.2, ...extra };
  o.roughness = Math.min(1, 0.25 + o.roughness * 0.85);
  o.metalness *= 0.65;
  return new THREE.MeshStandardMaterial({ envMapIntensity: 0.7, ...o });
};

// boîte à arêtes arrondies (sellerie, tubes du protège-conducteur)
function rbx(w, h, d, r, mat, x, y, z) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// tôle d'acier pliée : boîte dont les arêtes ont un très petit rayon de pliage (≈ 1 cm)
function pbx(w, h, d, mat, x, y, z, r = 0.01) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Contrepoids en fonte d'une seule pièce : profil vu de côté (dessus, arrière légèrement chanfreinés,
// passage de roue arrondi au-dessus des roues directrices), extrudé sur toute la largeur avec de petites
// arêtes adoucies, comme une pièce moulée puis peinte.
function counterweightMesh(mat) {
  const r = 0.02;                       // biseau (s'ajoute tout autour du profil)
  const s = new THREE.Shape();
  const zc = -SPEC.wheelbase, yc = 0.27, R = 0.335;
  s.moveTo(-1.55 + r, 0.6);
  s.lineTo(-1.55 + r, 1.12 - r);
  s.lineTo(-1.96, 1.12 - r);
  s.lineTo(-2.06 + r, 1.04);           // chanfrein du haut
  s.lineTo(-2.07 + r, 0.36);           // face arrière
  s.lineTo(-2.03 + r, 0.2 + r);        // chanfrein du bas
  s.lineTo(-1.91 - r, 0.2 + r);
  s.lineTo(-1.91 - r, 0.33);
  // passage de roue : arc concentrique à la roue arrière
  const a0 = Math.atan2(0.33 - yc, -1.91 - r - zc), a1 = Math.acos((-1.55 + r - zc) / (R + r));
  s.absarc(zc, yc, R + r, a0, a1, true);
  s.lineTo(-1.55 + r, 0.6);
  const W = 1.16;
  const g = new THREE.ExtrudeGeometry(s, { depth: W - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 18 });
  // profil dans le plan (x = z du chariot, y = y) ; extrusion le long de x
  g.rotateY(-Math.PI / 2);
  g.translate(W / 2 - r, 0, 0);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

// Chaîne de levage à mailles (chaîne à plaques) : les axes sont parallèles à l'axe des poulies (gauche-droite).
// Vue de côté du chariot : profil des plaques et têtes d'axes. Vue du cariste (de face) : tranches des plaques,
// empilées et décalées d'un demi-pas (laçage). Une tuile = 2 pas ; la répétition suit la longueur du brin.
// Taille réelle d'une chaîne de levage de chariot : pas ≈ 2,5 cm, plaques ≈ 2 cm de haut, laçage ≈ 2,4 cm de large.
const CHAIN_PITCH = 0.025;   // pas d'un maillon (m)
const SHEAVE_R = 0.045, CHAIN_X = 0.13;   // rayon des poulies de chaîne ; écart des 2 chaînes (de part et d'autre du vérin)
let chainTex = null, chainEdgeTex = null;
function chainEdgeTexture() {
  if (chainEdgeTex) return chainEdgeTex;
  const c = document.createElement('canvas'); c.width = 32; c.height = 64;
  const g = c.getContext('2d');
  // 4 rangées de plaques côte à côte ; les rangées impaires sont décalées d'un demi-pas
  for (let j = 0; j < 4; j++) {
    const x0 = 3 + j * 6.6, off = j % 2 ? 16 : 0;
    g.fillStyle = j % 3 ? '#3a3d42' : '#55595f';
    for (let k = -1; k < 2; k++) { g.beginPath(); g.roundRect(x0, off + k * 32 + 1.5, 5.4, 29, 2); g.fill(); }
  }
  g.fillStyle = '#9aa0a8';                                  // bouts des axes, de chaque côté
  for (let y = 8; y < 64; y += 16) { g.fillRect(0, y - 2.5, 3, 5); g.fillRect(29, y - 2.5, 3, 5); }
  chainEdgeTex = new THREE.CanvasTexture(c);
  chainEdgeTex.wrapS = chainEdgeTex.wrapT = THREE.RepeatWrapping;
  chainEdgeTex.colorSpace = THREE.SRGBColorSpace;
  return chainEdgeTex;
}
function chainTexture() {
  if (chainTex) return chainTex;
  const c = document.createElement('canvas'); c.width = 32; c.height = 64;
  const g = c.getContext('2d');
  for (let k = 0; k < 2; k++) {
    const y0 = k * 32;
    g.fillStyle = k ? '#3a3d42' : '#55595f';               // plaques extérieures / intérieures
    g.beginPath(); g.roundRect(k ? 4 : 2, y0 + 2, k ? 24 : 28, 28, 9); g.fill();
    g.fillStyle = '#9aa0a8';                                // axes
    for (const yy of [y0 + 9, y0 + 23]) { g.beginPath(); g.arc(16, yy, 3.4, 0, Math.PI * 2); g.fill(); }
  }
  chainTex = new THREE.CanvasTexture(c);
  chainTex.wrapS = chainTex.wrapT = THREE.RepeatWrapping;
  chainTex.colorSpace = THREE.SRGBColorSpace;
  return chainTex;
}
// Tôle perforée antidérapante (marchepied) : trous ronds réguliers sur acier galvanisé
let perfTex = null;
function perforatedTexture() {
  if (perfTex) return perfTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#a7adb3'; g.fillRect(0, 0, 64, 64);
  for (const [x, y] of [[16, 16], [48, 16], [32, 48], [0, 48], [64, 48]]) {
    g.fillStyle = '#c9ced3'; g.beginPath(); g.arc(x, y - 1, 9, 0, Math.PI * 2); g.fill();   // collet embouti
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill();       // trou
  }
  perfTex = new THREE.CanvasTexture(c);
  perfTex.wrapS = perfTex.wrapT = THREE.RepeatWrapping;
  perfTex.repeat.set(3, 9);
  perfTex.colorSpace = THREE.SRGBColorSpace;
  return perfTex;
}

function bx(w, h, d, mat, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export class Forklift {
  constructor(scene) {
    this.scene = scene;
    this.listeners = [];
    this.buildMesh();
    this.reset({ x: 0, z: 0, h: 0 });
  }

  on(fn) { this.listeners.push(fn); }
  emit(type, data = {}) { for (const fn of this.listeners) fn(type, data); }

  reset(pose) {
    this.x = pose.x; this.z = pose.z; this.h = pose.h;
    this.v = 0; this.steer = 0; this.steerVel = 0; this.recoil = 0; this.recoilV = 0; this.yawRate = 0; this.thrEff = 0; this.brakeEff = 0;
    this.forkY = 0; this.tilt = 0; this.liftVel = 0; this.liftHold = 0;
    this.forkX = SPEC.forkX; this.spreading = 0;
    this.engineOn = false; this.belt = false; this.parkBrake = true;
    this.carried = null; this.carriedLocal = null;
    this.engaged = new Set();
    this.hitT = -9; this.mastRackT = null; this.latRatio = 0; this.fwdRatioRule = 0; this.noFwd = false; this.liftTargets = null; this.vLimit = null;
    this.stability = 0; this.overT = 0;
    this.tipping = false; this.pitching = false; this.roll = 0; this.tipSide = 1;
    this.rock = 0; this.rockVel = 0; this.sway = 0; this.swayVel = 0; this.swayAcc = 0;
    this.rollVel = 0; this.pitch = 0; this.pitchVel = 0; this.liftWarned = false; this.fwdWarned = false;
    this.loadSlide = 0; this.slideVel = 0; this.accLong = 0; this.latAcc = 0; this.aLatLimit = 3; this.mp = null;
    this.loadPrev = null; this.loadVel = new THREE.Vector3(); this.loadAngVel = new THREE.Vector3();
    this.frozen = false; this.noTip = false; this.ignoreCapacity = false;
    this.showSpots = false; this.controlsOverride = false; this.lastInput = null;
    this.horn = false; this.lastHorn = -99;
    this.y = 0; this.slope = 0; this.bank = 0; this.vib = 0; this.skid = false; this.floor = null; this.fall = null;
    this.time = 0;
    this.lastCollisionT = -9;
    this.lifting = 0;
    this.blockedMsgT = -9;
    this.rollGroup.rotation.set(0, 0, 0);
    this.rollGroup.position.set(0, 0, 0);
    this.ejectState = null;
    if (this.driver.parent !== this.bodyGroup) {
      this.driver.parent && this.driver.parent.remove(this.driver);
      this.bodyGroup.add(this.driver);
    }
    this.driver.position.set(0, 1.12, -0.98);
    this.driver.rotation.set(0, 0, 0);
    this.driverLook = null; this.lookAmt = 0; this.glance = 0; this.posture = null; this.beltReach = 0; this.hornK = 0;
    if (this.driverHead) { this.driverHead.rotation.y = 0; this.driverTorso.rotation.y = 0; }
    this.bodyGroup.position.set(0, 0, 0);
    this.syncMesh();
  }

  // --------------------------------------------------------------- Modèle 3D
  buildMesh() {
    const root = new THREE.Group();
    const rollGroup = new THREE.Group();
    const body = new THREE.Group();
    root.add(rollGroup);
    rollGroup.add(body);
    this.root = root; this.rollGroup = rollGroup; this.bodyGroup = body;

    const yellow = m(0xf5b800);
    const dark = m(0x2b2b2b, { roughness: 0.7 });
    const black = m(0x111111, { roughness: 0.9 });
    const grey = m(0x7d848c, { metalness: 0.5, roughness: 0.45 });
    const steel = m(0x8a9099, { metalness: 0.7, roughness: 0.35 });
    // Repérage des pièces (nomenclature / mode « Découvrir le chariot »)
    this.partObjs = {};
    const T = (id, o) => { (this.partObjs[id] ||= []).push(o); o.traverse((c) => { c.userData.part = id; }); return o; };

    // Châssis
    // caisse principale surélevée + partie basse étroite : les roues arrière restent visibles
    // Poste de conduite : plancher ouvert d'un flanc à l'autre, environ 50 cm sous le coussin du siège
    // (de z −0,72 à −0,20). On y monte par le marchepied ; les pédales sont au plancher, le cariste a les
    // genoux pliés, comme sur un vrai chariot.
    body.add(T('chassis', pbx(1.12, 0.6, 1.205, yellow, 0, 0.805, -1.3225)));          // arrière : sous le siège et le capot
    body.add(T('chassis', pbx(1.12, 0.215, 0.945, yellow, 0, 0.6125, -0.2475)));       // avant : sous le plancher
    body.add(T('chassis', pbx(1.12, 0.4, 0.425, yellow, 0, 0.905, 0.0125)));           // tablier sous le tableau de bord
    body.add(T('chassis', bx(0.9, 0.36, 0.012, m(0x2b2b2b), 0, 0.92, -0.205)));         // face du tablier (côté pieds)
    body.add(T('chassis', bx(1.0, 0.36, 0.012, m(0x2b2b2b), 0, 0.92, -0.727)));         // contremarche sous le siège
    // nez du plancher : cornière d'acier sur les deux bords, du côté où l'on monte
    for (const sx of [1, -1]) body.add(T('chassis', bx(0.03, 0.03, 0.52, m(0x8a8a8a, { metalness: 0.6, roughness: 0.4 }), sx * 0.545, 0.735, -0.46)));
    // partie basse étroite, interrompue au-dessus de l'essieu directeur (dégagement des roues braquées)
    body.add(T('chassis', pbx(0.56, 0.36, 1.555, yellow, 0, 0.33, -0.5525)));
    // Logo du Pavillon de l'Avenir sur les deux flancs (version foncée, lisible sur le jaune)
    body.add(T('chassis', decal(decalFonce, 0.6, 0.562, 0.9, -1.08, Math.PI / 2)));
    body.add(T('chassis', decal(decalFonce, 0.6, -0.562, 0.9, -1.08, -Math.PI / 2)));
    // logo du Centre de services scolaire de Kamouraska–Rivière-du-Loup, sous celui du Pavillon
    for (const sx of [1, -1]) body.add(T('chassis', decal(decalCss, 0.34, sx * 0.562, 0.64, -1.08, sx * Math.PI / 2, CSS_ASPECT)));
    // contrepoids : une seule pièce de fonte, du dessus du capot jusqu'à 20 cm du sol, derrière les roues
    body.add(T('contrepoids', counterweightMesh(dark)));
    // logo du SAE (Service aux entreprises, qui offre la formation), en blanc sur l'arrière du contrepoids
    body.add(T('contrepoids', decal(decalSaeBlanc, 0.6, 0, 0.74, -2.08, Math.PI, SAE_ASPECT)));
    // ligne de joint entre la caisse et le contrepoids (léger creux sombre sur les flancs)
    for (const sx of [-1, 1]) body.add(T('contrepoids', bx(0.006, 0.5, 0.012, black, sx * 0.581, 0.86, -1.548)));
    // capot derrière le siège (de z −1,75 à −1,30) : le dossier du siège s'appuie devant, sans le traverser
    body.add(T('capot', pbx(0.95, 0.28, 0.45, yellow, 0, 1.24, -1.525)));
    // grille d'aération du capot
    for (let i = 0; i < 5; i++) body.add(T('capot', bx(0.6, 0.012, 0.03, dark, 0, 1.383, -1.6 + i * 0.07)));
    body.add(T('chassis', bx(1.14, 0.1, 0.5, black, 0, 0.3, 0.05)));
    // Bouteille de propane
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.8, 20), m(0xe8e8e8, { metalness: 0.6 }));
    tank.rotation.z = Math.PI / 2;
    tank.position.set(0, 1.37, -1.90);
    body.add(T('propane', tank));
    for (const sx of [-1, 1]) {
      // calottes arrondies
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m(0xe8e8e8, { metalness: 0.6 }));
      cap.rotation.z = -sx * Math.PI / 2;
      cap.position.set(sx * 0.4, 1.37, -1.90);
      body.add(T('propane', cap));
      // berceau (2 selles) posé sur le contrepoids + sangle de retenue
      body.add(T('propane', bx(0.07, 0.06, 0.3, dark, sx * 0.25, 1.18, -1.90)));
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.178, 0.012, 6, 24, Math.PI), m(0x222222));
      strap.rotation.y = Math.PI / 2;
      strap.position.set(sx * 0.25, 1.37, -1.90);
      body.add(T('propane', strap));
      body.add(T('propane', bx(0.05, 0.04, 0.05, m(0x888888, { metalness: 0.7 }), sx * 0.25, 1.37, -2.05)));
    }
    // robinet / raccord rapide
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 10), m(0xc9a227, { metalness: 0.8 }));
    valve.rotation.z = Math.PI / 2;
    valve.position.set(0.53, 1.37, -1.90);
    body.add(T('propane', valve));
    // Siège : sellerie vinyle anthracite, inserts en tissu, passepoil jaune (couleur du châssis),
    // coque arrière en plastique, ailes latérales de maintien des hanches
    const seatMat = m(0x24272b, { roughness: 0.6, metalness: 0.05 });
    const insertMat = m(0x3b4148, { roughness: 1, metalness: 0 });
    const pipingMat = m(0xf5b800, { roughness: 0.5 });
    const shellMat = m(0x161616, { roughness: 0.45, metalness: 0.1 });
    body.add(T('siege', bx(0.44, 0.04, 0.42, m(0x555555, { metalness: 0.5 }), 0, 1.125, -0.95)));   // glissière / embase
    body.add(T('siege', rbx(0.5, 0.1, 0.47, 0.035, seatMat, 0, 1.19, -0.95)));                       // coussin d'assise
    body.add(T('siege', rbx(0.34, 0.012, 0.36, 0.005, insertMat, 0, 1.237, -0.94)));                 // insert en tissu
    body.add(T('siege', rbx(0.44, 0.014, 0.014, 0.006, pipingMat, 0, 1.205, -0.714)));               // passepoil avant
    for (const sx of [-1, 1]) {
      body.add(T('siege', rbx(0.06, 0.06, 0.44, 0.025, seatMat, sx * 0.235, 1.255, -0.95)));         // rebords
      body.add(T('siege', rbx(0.014, 0.014, 0.4, 0.006, pipingMat, sx * 0.206, 1.27, -0.95)));        // passepoil des rebords
    }
    const back = rbx(0.5, 0.52, 0.1, 0.04, seatMat, 0, 1.5, -1.2);
    back.rotation.x = -0.12;
    back.add(rbx(0.34, 0.38, 0.012, 0.005, insertMat, 0, 0.0, 0.05));      // insert en tissu
    back.add(rbx(0.42, 0.014, 0.014, 0.006, pipingMat, 0, 0.235, 0.04));   // passepoil du haut
    back.add(rbx(0.48, 0.5, 0.02, 0.008, shellMat, 0, 0, -0.058));         // coque arrière
    body.add(T('siege', back));
    for (const sx of [-1, 1]) {
      const bol = rbx(0.06, 0.4, 0.12, 0.025, seatMat, sx * 0.24, 1.47, -1.18);
      bol.rotation.x = -0.12;
      body.add(T('siege', bol));
    }
    // levier de réglage avec poignée
    body.add(T('siege', bx(0.03, 0.03, 0.12, m(0x111111), -0.2, 1.135, -0.72)));
    body.add(T('siege', rbx(0.05, 0.035, 0.035, 0.012, m(0x111111), -0.2, 1.135, -0.655)));
    // Ceinture ventrale orange haute visibilité (on voit de loin qu'elle est bouclée)
    // fixée au siège (visible quand le cariste n'est pas affiché)
    // Ceinture ventrale : sangle orange plate (comme une vraie sangle) fixée de chaque côté du siège.
    // Bouclée : les deux brins passent sur les cuisses et se rejoignent à la boucle (boîtier noir, bouton
    // rouge, languette métallique). Débouclée : les brins pendent le long du coussin, languette et boucle au bout.
    const beltMat = m(0xff6a00, { roughness: 0.75, emissive: 0x401800 });
    const metal = m(0xc9ced4, { metalness: 0.85, roughness: 0.3 });
    const blackMat = m(0x1b1d20, { roughness: 0.5 });
    const redMat = m(0xd62d20, { roughness: 0.4, emissive: 0x300000 });
    const up = new THREE.Vector3(0, 1, 0);
    // une sangle qui passe par une suite de points : un segment plat par tronçon
    // normal : orientation de la face de la sangle (vers le haut si elle repose sur les cuisses, vers le côté si elle pend)
    const strap = (pts, normal = up, w = 0.05) => {
      const g = new THREE.Group();
      for (let k = 1; k < pts.length; k++) {
        const a = new THREE.Vector3(...pts[k - 1]), b = new THREE.Vector3(...pts[k]);
        const d = b.clone().sub(a), len = d.length();
        const seg = new THREE.Mesh(new THREE.BoxGeometry(w, 0.008, len + 0.006), beltMat);
        seg.position.copy(a.clone().add(b).multiplyScalar(0.5));
        // axe z le long de la sangle, la largeur reste à l'horizontale
        const zAx = d.clone().normalize();
        let xAx = new THREE.Vector3().crossVectors(normal, zAx);
        if (xAx.lengthSq() < 1e-6) xAx = new THREE.Vector3(1, 0, 0);
        xAx.normalize();
        const yAx = new THREE.Vector3().crossVectors(zAx, xAx);
        seg.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAx, yAx, zAx));
        seg.castShadow = true;
        g.add(seg);
      }
      return g;
    };
    const buckle = () => {            // boîtier de la boucle avec son bouton rouge
      const g = new THREE.Group();
      g.add(rbx(0.075, 0.03, 0.05, 0.008, blackMat, 0, 0, 0));
      g.add(rbx(0.035, 0.012, 0.026, 0.004, redMat, 0, 0.018, 0));
      return g;
    };
    const tongue = () => {            // languette métallique avec sa fente
      const g = new THREE.Group();
      g.add(rbx(0.05, 0.008, 0.06, 0.004, metal, 0, 0, 0));
      g.add(bx(0.026, 0.01, 0.012, blackMat, 0, 0, 0.008));
      return g;
    };
    this.seatBelt = new THREE.Group();
    // ancrages (pattes métalliques boulonnées sur les côtés du siège)
    for (const sx of [-1, 1]) this.seatBelt.add(rbx(0.02, 0.07, 0.05, 0.006, metal, sx * 0.27, 1.23, -1.09));
    // bouclée : sur les cuisses, boucle au centre
    this.beltOn = new THREE.Group();
    this.beltOn.add(strap([[0.265, 1.25, -1.08], [0.25, 1.33, -0.97], [0.17, 1.365, -0.88], [0.04, 1.37, -0.85]]));
    this.beltOn.add(strap([[-0.265, 1.25, -1.08], [-0.25, 1.33, -0.97], [-0.17, 1.365, -0.88], [-0.06, 1.37, -0.85]]));
    const bOn = buckle(); bOn.position.set(0.03, 1.38, -0.85); bOn.rotation.y = 0.15; this.beltOn.add(bOn);
    const tOn = tongue(); tOn.position.set(-0.03, 1.375, -0.85); tOn.rotation.set(0, Math.PI / 2, 0); this.beltOn.add(tOn);
    // débouclée : les brins pendent le long du coussin
    this.beltOff = new THREE.Group();
    const side = (sx) => new THREE.Vector3(sx, 0, 0);
    this.beltOff.add(strap([[0.275, 1.25, -1.08], [0.278, 1.21, -0.99], [0.278, 1.15, -0.95]], side(1)));
    this.beltOff.add(strap([[-0.275, 1.25, -1.08], [-0.278, 1.21, -0.99], [-0.278, 1.15, -0.95]], side(-1)));
    // boucle et languette au bout des brins, à plat contre le côté du coussin
    const bOff = buckle(); bOff.position.set(0.292, 1.13, -0.945); bOff.rotation.set(0, 0, Math.PI / 2); this.beltOff.add(bOff);
    const tOff = tongue(); tOff.position.set(-0.284, 1.13, -0.945); tOff.rotation.set(0, 0, Math.PI / 2); this.beltOff.add(tOff);
    this.seatBelt.add(this.beltOn, this.beltOff);
    body.add(T('ceinture', this.seatBelt));
    // Plancher du poste et pédales
    // plancher : tapis de caoutchouc noir strié (antidérapant)
    const matBlack = m(0x161616, { roughness: 0.95 });
    body.add(bx(1.06, 0.03, 0.52, matBlack, 0, 0.72, -0.46));
    for (let k = 0; k < 8; k++) body.add(bx(1.0, 0.006, 0.012, m(0x262626), 0, 0.737, -0.67 + k * 0.06));
    this.pedals = {};
    const padMat = m(0x1c1c1c, { roughness: 0.9 });          // patins en caoutchouc
    const armMat = m(0x2b2b2b, { roughness: 0.6, metalness: 0.4 });
    // Frein (centre) et approche lente (gauche) : bras qui monte d'une charnière posée sur le plancher, côté
    // cariste, et penche vers l'avant ; le patin prolonge le bras et regarde le cariste. Comme l'accélérateur,
    // la pédale tourne autour de sa charnière : appuyer bascule le haut vers l'avant et vers le plancher
    // (rien ne traverse le plancher).
    const PED_LEAN = 0.52;   // bras penché d'environ 30° vers l'avant, au repos
    const rY = Math.cos(PED_LEAN), rZ = Math.sin(PED_LEAN);   // direction du bras (haut, avant)
    for (const [id, x] of [['pedale-approche', 0.16], ['pedale-frein', 0.03]]) { // +x = gauche du cariste
      const piv = new THREE.Group();
      piv.position.set(x, 0.752, -0.4);
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 8), armMat);
      hinge.rotation.z = Math.PI / 2;
      const arm = bx(0.025, 0.2, 0.02, armMat, 0, 0.1 * rY, 0.1 * rZ);
      arm.rotation.x = PED_LEAN;
      const w = id === 'pedale-frein' ? 0.1 : 0.08;
      // patin : dans l'axe du bras, du côté du cariste ; stries sur la face tournée vers lui
      const pad = bx(w, 0.1, 0.025, padMat, 0, 0.15 * rY + 0.5 * 0.025, 0.15 * rZ - 0.866 * 0.025);
      pad.rotation.x = PED_LEAN;
      for (let k = -1; k <= 1; k++) pad.add(bx(w - 0.01, 0.008, 0.008, m(0x0c0c0c), 0, k * 0.03, -0.014));   // stries
      piv.add(hinge, arm, pad);
      body.add(T(id, piv));
      this.pedals[id] = piv;
    }
    // Accélérateur : large plaque inclinée à droite, charnière au talon (au ras du plancher)
    {
      const piv = new THREE.Group();
      piv.position.set(-0.15, 0.74, -0.44);
      const pad = bx(0.11, 0.022, 0.24, padMat, 0, 0.07, 0.09);
      pad.rotation.x = -0.6;
      for (let k = -3; k <= 3; k++) pad.add(bx(0.1, 0.006, 0.01, m(0x0c0c0c), 0, 0.014, k * 0.03));
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 8), armMat);
      hinge.rotation.z = Math.PI / 2;
      piv.add(hinge, pad);
      body.add(T('pedale-acc', piv));
      this.pedals['pedale-acc'] = piv;
    }
    // Tableau de bord + volant
    body.add(T('tableau', rbx(0.85, 0.28, 0.25, 0.018, dark, 0, 1.23, -0.12)));   // coins à peine arrondis : la plaque de capacité y reste à plat
    // Logo du Pavillon de l'Avenir sur la face du tableau de bord tournée vers le cariste
    // (à gauche de la colonne de direction : à droite, la console des leviers le cachait)
    body.add(T('tableau', decal(decalBlanc, 0.18, 0.24, 1.29, -0.246, Math.PI)));
    const screen = bx(0.16, 0.08, 0.01, new THREE.MeshStandardMaterial({ color: 0x0a2a12, emissive: 0x1e7a3a, emissiveIntensity: 0.6 }), -0.02, 1.36, -0.25);
    screen.rotation.x = -0.6;
    body.add(T('tableau', screen));
    const col = bx(0.06, 0.4, 0.06, black, 0, 1.38, -0.32);
    col.rotation.x = -0.5;
    body.add(T('volant', col));
    // Inverseur de marche (sur la colonne, à gauche)
    this.dirLever = new THREE.Group();
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 12), m(0x222222));
    collar.position.set(0, 1.47, -0.369);
    collar.rotation.x = -0.5;
    body.add(T('inverseur', collar));
    this.dirLever.position.set(0.035, 1.47, -0.369);
    // tige métal clair + pommeau jaune : bien visible sur la console foncée
    const dl = bx(0.16, 0.015, 0.015, m(0xa8adb3, { metalness: 0.7, roughness: 0.35 }), 0.08, 0, 0);
    const dlk = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 12), m(0xf5c400, { roughness: 0.4, emissive: 0x3a2e00 }));
    dlk.position.set(0.16, 0, 0);
    this.dirLever.add(dl, dlk);
    body.add(T('inverseur', this.dirLever));
    // Clé de contact (verticale dans le barillet, tourne sur son axe dans le plan horizontal)
    this.key = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.014, 16), m(0xb0b6bc, { metalness: 0.8, roughness: 0.3 }));
    barrel.position.set(-0.27, 1.374, -0.17);
    body.add(T('cle', barrel));
    this.key.position.set(-0.27, 1.378, -0.17);
    this.key.add(bx(0.014, 0.06, 0.035, m(0xd4ad2a, { metalness: 0.8, emissive: 0x332200 }), 0, 0.03, 0));
    this.key.add(bx(0.045, 0.035, 0.014, m(0x1f4fa8), 0, 0.075, 0));
    body.add(T('cle', this.key));
    // Frein de stationnement (levier à main, à gauche) : derrière le tableau de bord et en dedans du montant
    // avant du protège-conducteur ; sur toute sa course, le levier ne touche ni l'un ni l'autre
    const PARK = [0.435, 1.18, -0.34];
    this.parkLever = new THREE.Group();
    body.add(T('frein-park', bx(0.07, 0.06, 0.14, dark, PARK[0], 1.135, PARK[2])));      // support boulonné sur la caisse
    const pivotPin = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.09, 8), m(0x888888, { metalness: 0.7 }));
    pivotPin.rotation.z = Math.PI / 2;
    pivotPin.position.set(...PARK);
    body.add(T('frein-park', pivotPin));
    this.parkLever.position.set(...PARK);
    // tige ronde et poignée arrondie (capsule), comme une vraie poignée de frein à main
    const parkRod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.28, 12), black);
    parkRod.position.y = 0.14;
    const parkGrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.06, 6, 14), m(0xc0392b, { roughness: 0.55 }));
    parkGrip.position.y = 0.3;
    this.parkLever.add(parkRod, parkGrip);
    body.add(T('frein-park', this.parkLever));
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 8, 24), black);
    wheel.position.set(0, 1.55, -0.42);
    wheel.rotation.x = -(Math.PI / 2 + 0.5); // perpendiculaire à la colonne (inclinée de 0.5 rad vers le cariste)
    body.add(T('volant', wheel));
    this.steeringWheel = wheel;
    const spinner = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 8), m(0x333333));
    spinner.position.set(0.15, 0.0, 0.05);
    spinner.rotation.x = Math.PI / 2;
    wheel.add(spinner);
    this.spinner = spinner;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 18), black);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = -0.01;
    wheel.add(hub);
    for (const a of [Math.PI / 2, Math.PI * 7 / 6, Math.PI * 11 / 6]) {
      const spoke = bx(0.115, 0.022, 0.012, black, Math.cos(a) * 0.11, Math.sin(a) * 0.11, 0);
      spoke.rotation.z = a;
      wheel.add(spoke);
    }
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 18), m(0xb01e1e));
    horn.rotation.x = Math.PI / 2;
    horn.position.z = 0.022;
    wheel.add(T('klaxon', horn));
    this.hornBtn = horn;
    // Plaque de capacité : rivetée à plat sur le dessus du tableau de bord (dessus à y = 1,37),
    // texte lisible depuis le siège ; une mince tôle d'aluminium lui donne de l'épaisseur
    const plateBack = bx(0.31, 0.004, 0.2, m(0xb8bec5), 0.245, 1.372, -0.12);
    body.add(T('plaque', plateBack));
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.19), new THREE.MeshBasicMaterial({ map: capacityPlateTexture() }));
    plate.position.set(0.245, 1.3765, -0.12);
    plate.rotation.order = 'YXZ';
    plate.rotation.x = -Math.PI / 2;
    plate.rotation.y = Math.PI;
    body.add(T('plaque', plate));
    for (const [rx, rz] of [[-0.14, -0.085], [0.14, -0.085], [-0.14, 0.085], [0.14, 0.085]]) {
      const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.003, 8), m(0x8a9099));
      rivet.position.set(0.245 + rx, 1.3775, -0.12 + rz);
      body.add(T('plaque', rivet));
    }
    // Leviers hydrauliques
    this.levers = [];
    // bloc de distribution hydraulique (console à droite du volant, accolée au tableau de bord)
    body.add(T('tableau', rbx(0.2, 0.14, 0.13, 0.012, dark, -0.37, 1.30, -0.29)));   // boîtier des trois leviers (console)
    ['levier-levee', 'levier-incl', 'levier-aux'].forEach((id, i) => {
      const boot = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.05, 10), black);
      boot.position.set(-(0.31 + i * 0.06), 1.395, -0.29);
      body.add(T(id, boot));
      const piv = new THREE.Group();
      piv.position.set(-(0.31 + i * 0.06), 1.37, -0.29); // à droite du cariste
      const lev = bx(0.02, 0.18, 0.02, black, 0, 0.09, 0);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025), m([0xc0392b, 0x2980b9, 0x27ae60][i], { roughness: 1, metalness: 0, envMapIntensity: 0.25 }));   // caoutchouc mat
      knob.position.set(0, 0.18, 0);
      piv.add(lev, knob);
      if (i === 0) this.liftKnob = knob;
      piv.rotation.x = LEVER_REST;
      body.add(T(id, piv));
      this.levers.push(piv);
    });
    // Protège-conducteur : tubes d'acier rectangulaires à coins arrondis, platine boulonnée à la base,
    // gousset de renfort sous le toit ; peint en jaune (comme le châssis) pour bien le distinguer
    // de l'entrepôt depuis le siège
    const guardMat = m(0xf5b800, { roughness: 0.5, metalness: 0.25 });
    for (const [x, z, h, rx] of [[0.5, -0.05, 1.12, 0.12], [-0.5, -0.05, 1.12, 0.12], [0.5, -1.35, 1.1, 0], [-0.5, -1.35, 1.1, 0]]) {
      const p = rbx(0.06, h, 0.09, 0.004, guardMat, x, 1.1 + h / 2, z);
      p.rotation.x = rx;
      body.add(T('protege', p));
      const zb = z - Math.sin(rx) * h / 2;                 // pied du poteau
      body.add(T('protege', bx(0.12, 0.014, 0.13, guardMat, x, 1.112, zb)));   // platine
      for (const bxo of [-0.04, 0.04]) for (const bzo of [-0.045, 0.045]) {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 6), m(0x777777, { metalness: 0.7 }));
        bolt.position.set(x + bxo, 1.124, zb + bzo);
        body.add(T('protege', bolt));
      }
      // gousset triangulaire entre le poteau et le longeron du toit, côté cabine
      const zt = z + Math.sin(rx) * h / 2, dir = z > -0.7 ? -1 : 1;
      const g = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.13, 0), new THREE.Vector3(0, 0, 0.13 * dir),
      ]), guardMat);
      g.geometry.computeVertexNormals();
      g.material = guardMat.clone(); g.material.side = THREE.DoubleSide;
      g.position.set(x, 2.165, zt + dir * 0.04);
      body.add(T('protege', g));
    }
    // Extincteur portatif (poudre ABC, ≈ 2,3 kg) fixé à l'extérieur du montant arrière droit du
    // protège-conducteur : réservoir rouge, tête noire avec poignée et manomètre, tuyau, support et 2 colliers
    {
      const X = -0.598, Z = -1.35, red = m(0xc4161c, { roughness: 0.35, metalness: 0.2 }), blk = m(0x1a1a1a, { roughness: 0.6 });
      const tankE = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.32, 18), red);
      tankE.position.set(X, 1.62, Z);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.058, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), red);
      dome.position.set(X, 1.78, Z);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.05, 12), blk);
      neck.position.set(X, 1.855, Z);
      const handle = bx(0.012, 0.014, 0.11, blk, X, 1.885, Z - 0.02);
      handle.rotation.x = -0.18;
      const lever = bx(0.012, 0.012, 0.1, blk, X, 1.9, Z - 0.03);
      lever.rotation.x = -0.4;
      const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 14), m(0xf2f2f2));
      gauge.rotation.z = Math.PI / 2;
      gauge.position.set(X - 0.027, 1.86, Z + 0.012);
      const needle = bx(0.002, 0.012, 0.003, m(0x2e9e4f), X - 0.033, 1.864, Z + 0.012);
      const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 8), blk);
      hose.position.set(X - 0.045, 1.68, Z + 0.04);
      hose.rotation.x = 0.06;
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.009, 0.05, 8), blk);
      nozzle.position.set(X - 0.045, 1.51, Z + 0.05);
      const label = bx(0.004, 0.13, 0.07, m(0xf2f2f2), X - 0.058, 1.6, Z);
      const plate = bx(0.012, 0.36, 0.06, blk, -0.536, 1.63, Z);
      body.add(T('extincteur', tankE), T('extincteur', dome), T('extincteur', neck), T('extincteur', handle), T('extincteur', lever),
        T('extincteur', gauge), T('extincteur', needle), T('extincteur', hose), T('extincteur', nozzle), T('extincteur', label), T('extincteur', plate));
      for (const y of [1.52, 1.72]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.061, 0.007, 6, 24), blk);
        band.rotation.x = Math.PI / 2;
        band.position.set(X, y, Z);
        body.add(T('extincteur', band));
      }
    }
    // Marchepied et poignée (côté gauche)
    // marchepied : tôle perforée antidérapante en saillie sous la porte de la cabine, juste derrière la roue
    // avant, avec un rebord relevé ; dessous, une console en équerre. On monte face au chariot (3 points d'appui).
    const perfMat = new THREE.MeshStandardMaterial({ map: perforatedTexture(), metalness: 0.6, roughness: 0.5 });
    body.add(T('marchepied', bx(0.16, 0.012, 0.36, perfMat, 0.62, 0.53, -0.56)));
    body.add(T('marchepied', bx(0.012, 0.04, 0.36, yellow, 0.7, 0.545, -0.56)));          // rebord extérieur
    for (const z of [-0.745, -0.375]) body.add(T('marchepied', bx(0.16, 0.06, 0.01, yellow, 0.62, 0.5, z)));   // joues
    body.add(T('marchepied', bx(0.012, 0.1, 0.36, m(0x151515), 0.565, 0.6, -0.56)));       // creux sombre au-dessus
    // poignée d'appui sur le montant avant gauche du protège-conducteur
    const grab = bx(0.03, 0.44, 0.03, m(0x222222), 0.585, 1.72, -0.06);
    body.add(T('marchepied', grab));
    for (const y of [1.52, 1.92]) body.add(T('marchepied', bx(0.07, 0.03, 0.03, m(0x222222), 0.55, y, -0.06)));
    // Vérins d'inclinaison (entre châssis et mât)
    // Chaque vérin : corps (fixé par une chape sur le châssis) + tige chromée (fixée par une chape sur le mât).
    // Orientation recalculée à chaque image dans syncMesh() pour suivre l'inclinaison du mât.
    const chrome = m(0xd7dde3, { metalness: 0.9, roughness: 0.15 });
    const bracketMat = m(0x2b2b2b, { roughness: 0.7 });
    this.tiltCyls = [];
    for (const sx of [-1, 1]) {
      const x = sx * 0.38;   // à l'intérieur des poteaux du protège-conducteur (x ±0,5) : aucun contact
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1, 14), yellow);   // corps peint comme le châssis
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 10), chrome);
      const eyeA = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 10), bracketMat);
      eyeA.rotation.z = Math.PI / 2;
      barrel.castShadow = rod.castShadow = true;
      // chape côté châssis, posée sur le dessus de la caisse
      const lugA = bx(0.1, 0.1, 0.09, bracketMat, x, 1.15, -0.22);
      eyeA.position.set(x, 1.18, -0.22);
      // presse-étoupe (bague noire) au bout du corps, d'où sort la tige
      const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 14), m(0x151515));
      body.add(T('verins-incl', barrel), T('verins-incl', rod), T('verins-incl', lugA), T('verins-incl', eyeA), T('verins-incl', gland));
      this.tiltCyls.push({ barrel, rod, gland, a: new THREE.Vector3(x, 1.18, -0.22), mastPt: new THREE.Vector3(x, 0.96, -0.12) });
    }
    // garde-boue : tôle plate au-dessus de chaque roue avant, devant la caisse
    for (const sx of [-1, 1]) {
      body.add(T('chassis', bx(0.2, 0.012, 0.34, yellow, sx * 0.52, 0.705, 0.12)));
      body.add(T('chassis', bx(0.2, 0.06, 0.012, yellow, sx * 0.52, 0.68, 0.29)));
    }
    // Alarme de recul
    body.add(T('alarme', pbx(0.14, 0.08, 0.07, m(0x2b2b2b, { roughness: 0.7 }), 0, 1.185, -1.99, 0.008)));
    body.add(T('alarme', bx(0.1, 0.05, 0.006, m(0x151515), 0, 1.185, -2.026)));
    for (let k = -1; k <= 1; k++) body.add(T('alarme', bx(0.08, 0.005, 0.006, m(0x8a8a8a, { metalness: 0.6 }), 0, 1.185 + k * 0.015, -2.03)));
    // Toit protecteur ajouré (cadre + lattes) : on voit au travers vers le haut
    for (const x of [-0.53, 0.53]) body.add(T('protege', rbx(0.06, 0.08, 1.55, 0.004, guardMat, x, 2.2, -0.65)));
    // traverse avant en retrait : le haut du mât, incliné vers l'arrière au maximum (10°), passe devant sans la toucher
    for (const z of [-0.12, -1.4]) body.add(T('protege', rbx(1.12, 0.08, 0.06, 0.004, guardMat, 0, 2.2, z)));
    const slatMat = m(0x4a5159, { roughness: 0.6, metalness: 0.3 });
    for (let i = 0; i < 7; i++) body.add(T('protege', rbx(1.0, 0.05, 0.035, 0.003, slatMat, 0, 2.22, -1.25 + i * 0.18)));
    // Lampe de cabine (douce, sans ombre) : éclaire l'intérieur du toit, les montants, le tableau de bord
    // et l'arrière du mât, qui restaient dans l'ombre du soleil vu depuis le siège
    const cabLight = new THREE.PointLight(0xfff4e0, 2.2, 3.2, 1.6);
    cabLight.position.set(0, 1.95, -0.55);
    body.add(cabLight);
    this.cabLight = cabLight;
    // Gyrophare
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0xff8c00, emissive: 0xff6a00, emissiveIntensity: 1 }));
    beacon.position.set(-0.4, 2.31, -1.3);
    body.add(T('gyrophare', beacon));
    this.beacon = beacon;
    // Feux
    for (const x of [-0.45, 0.45]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.03), new THREE.MeshStandardMaterial({ color: 0xffffee, emissive: 0xffffcc, emissiveIntensity: 0.8 }));
      l.position.set(x, 2.125, 0.12);
      body.add(T('feux', l));
      body.add(T('feux', bx(0.04, 0.04, 0.04, black, x, 2.17, 0.1)));
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.03), new THREE.MeshStandardMaterial({ color: 0xff2222, emissive: 0xaa0000, emissiveIntensity: 0.6 }));
      r.position.set(x * 0.85, 0.95, -2.088);
      r.scale.set(1, 1, 0.5);
      body.add(T('feux', r));
      body.add(T('feux', pbx(0.15, 0.11, 0.02, black, x * 0.85, 0.95, -2.08, 0.006)));
    }
    // Projecteurs du point bleu (avant et arrière, sous le toit)
    for (const z of [0.13, -1.43]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0x1e4fd8, emissive: 0x1e4fd8, emissiveIntensity: 0.8 }));
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(-0.3, 2.265, z); // posé sur le toit, hors du champ de vision du cariste
      body.add(T('point-bleu', lamp));
    }
    // Carter d'essieu avant et pattes de fixation du mât (le mât pivote sur l'essieu)
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 16), dark);
    axle.rotation.z = Math.PI / 2;
    axle.position.set(0, 0.33, 0.02);
    body.add(T('roues-av', axle));
    for (const sx of [-1, 1]) {
      body.add(T('mat', bx(0.09, 0.16, 0.22, dark, sx * 0.38, 0.3, 0.24)));
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 10), m(0x888888, { metalness: 0.7 }));
      pin.rotation.z = Math.PI / 2;
      pin.position.set(sx * 0.38, 0.3, 0.33);
      body.add(T('mat', pin));
    }
    // Goupille d'attelage et anneau de levage du contrepoids
    body.add(T('contrepoids', bx(0.16, 0.07, 0.03, m(0x0d0d0d), 0, 0.42, -2.08)));        // fente d'attelage
    const tpin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.2, 10), m(0x888888, { metalness: 0.7 }));
    tpin.position.set(0, 0.5, -2.06);
    body.add(T('contrepoids', tpin));
    const tring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 14), m(0x888888, { metalness: 0.7 }));
    tring.position.set(0, 0.63, -2.06);
    body.add(T('contrepoids', tring));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 16), m(0x888888, { metalness: 0.6 }));
    ring.position.set(0, 1.17, -1.65);
    ring.rotation.x = Math.PI / 2;
    body.add(T('contrepoids', ring));
    // Roues
    // Roues : chaque roue est un groupe qui tourne sur son axe (x) selon la distance parcourue.
    const treadMat = m(0xffffff, { map: tireTreadTexture(), roughness: 0.92 });
    const rimMat = m(0xd8b400, { metalness: 0.4, roughness: 0.5 });
    const hubMat = m(0x555555, { metalness: 0.7 });
    const roadWheel = (r, wd, rimR) => {
      const g = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, wd, 32, 1, true), treadMat);
      tire.rotation.z = Math.PI / 2; tire.castShadow = true;
      g.add(tire);
      for (const sx of [-1, 1]) {
        const side = new THREE.Mesh(new THREE.RingGeometry(rimR * 0.98, r, 32), black);
        side.rotation.y = sx * Math.PI / 2; side.position.x = sx * wd / 2;
        g.add(side);
      }
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, wd + 0.01, 18), rimMat);
      rim.rotation.z = Math.PI / 2;
      g.add(rim);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.37, rimR * 0.37, wd + 0.03, 12), hubMat);
      hub.rotation.z = Math.PI / 2;
      g.add(hub);
      // écrous de roue (côté extérieur et intérieur) : repères de rotation vus de côté
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        for (const sx of [-1, 1]) {
          const nut = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.028, 0.028), hubMat);
          nut.position.set(sx * (wd / 2 + 0.012), Math.cos(a) * rimR * 0.62, Math.sin(a) * rimR * 0.62);
          g.add(nut);
        }
      }
      return g;
    };
    this.frontWheels = [];
    for (const x of [-0.47, 0.47]) {
      const w = roadWheel(0.33, 0.26, 0.19);
      w.position.set(x, 0.33, 0);
      body.add(T('roues-av', w));
      this.frontWheels.push(w);
    }
    this.rearWheels = [];
    this.rearPivots = [];
    // Essieu directeur arrière : poutre articulée au centre sous le châssis (oscillation),
    // pivot de fusée à chaque bout ; chaque roue tourne autour de son pivot (géométrie d'Ackermann).
    const axleMat = m(0x2b2b2b, { roughness: 0.6, metalness: 0.3 });
    const zA = -SPEC.wheelbase;
    body.add(T('roues-ar', bx(2 * KINGPIN_X, 0.12, 0.14, axleMat, 0, 0.28, zA)));          // poutre d'essieu
    body.add(T('roues-ar', bx(0.22, 0.17, 0.2, axleMat, 0, 0.42, zA)));                    // support d'oscillation
    const trun = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.26, 12), m(0x777777, { metalness: 0.7 }));
    trun.rotation.x = Math.PI / 2; trun.position.set(0, 0.42, zA);
    body.add(T('roues-ar', trun));
    // vérin de direction double effet devant la poutre ; ses tiges poussent les biellettes
    const steerBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 12), axleMat);
    steerBarrel.rotation.z = Math.PI / 2; steerBarrel.position.set(0, 0.2, zA + 0.12);
    body.add(T('roues-ar', steerBarrel));
    const chromeMat = m(0xd7dde3, { metalness: 0.9, roughness: 0.15 });
    this.steerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.5, 10), chromeMat);
    this.steerRod.rotation.z = Math.PI / 2; this.steerRod.position.set(0, 0.2, zA + 0.12);
    body.add(T('roues-ar', this.steerRod));
    this.tieRods = [];
    for (const sx of [-1, 1]) {
      // chape du pivot de fusée (fixe) et axe vertical
      for (const y of [0.19, 0.37]) body.add(T('roues-ar', bx(0.08, 0.025, 0.12, axleMat, sx * KINGPIN_X, y, zA)));
      const kp = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 10), m(0x777777, { metalness: 0.7 }));
      kp.position.set(sx * KINGPIN_X, 0.28, zA);
      body.add(T('roues-ar', kp));
      const piv = new THREE.Group();
      piv.position.set(sx * KINGPIN_X, 0.27, zA);
      piv.userData.sx = sx;
      // fusée (tourne avec la roue) : bloc + fusée vers le moyeu + bras de direction vers l'avant
      piv.add(bx(0.05, 0.13, 0.1, axleMat, sx * 0.035, 0.01, 0));
      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, KNUCKLE_E, 10), m(0x777777, { metalness: 0.7 }));
      spindle.rotation.z = Math.PI / 2; spindle.position.set(sx * KNUCKLE_E / 2, 0, 0);
      piv.add(spindle);
      piv.add(bx(0.03, 0.03, 0.13, axleMat, -sx * 0.01, -0.07, 0.065));
      const w = roadWheel(0.27, 0.2, 0.15);
      w.position.x = sx * KNUCKLE_E;
      piv.add(w);
      this.rearWheels.push(w);
      body.add(T('roues-ar', piv));
      this.rearPivots.push(piv);
      const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 1, 8), axleMat);
      body.add(T('roues-ar', tie));
      this.tieRods.push({ sx, piv, tie });
    }

    // Mât (pivot à la base)
    const mast = new THREE.Group();
    mast.position.set(0, 0.22, 0.36);
    body.add(mast);
    this.mast = mast;
    const outer = new THREE.Group();
    for (const x of [-0.38, 0.38]) outer.add(bx(0.06, 2.3, 0.12, grey, x, 1.15, 0));
    outer.add(bx(0.88, 0.08, 0.1, grey, 0, 2.28, 0));
    outer.add(bx(0.88, 0.1, 0.1, grey, 0, 0.1, 0));
    mast.add(T('mat', outer));
    this.midMast = new THREE.Group();
    for (const x of [-0.35, 0.35]) this.midMast.add(bx(0.05, 2.25, 0.1, steel, x, 1.15, 0.03));
    this.midMast.add(bx(0.72, 0.07, 0.08, steel, 0, 2.26, 0.03));
    mast.add(T('mat', this.midMast));
    this.innerMast = new THREE.Group();
    for (const x of [-0.32, 0.32]) this.innerMast.add(bx(0.05, 2.2, 0.08, grey, x, 1.15, 0.06));
    this.innerMast.add(bx(0.58, 0.06, 0.07, grey, 0, 2.24, 0.06));
    mast.add(T('mat', this.innerMast));
    // vérin de levée central : corps fixe sur la traverse du bas, tige chromée qui pousse la tête du mât intérieur
    const liftChrome = m(0xd7dde3, { metalness: 0.9, roughness: 0.15 });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 1.42, 14), dark);
    cyl.position.set(0, 0.86, -0.04);
    mast.add(T('verin-levee', cyl));
    const cylHead = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.05, 14), m(0x151515));
    cylHead.position.set(0, 1.57, -0.04);
    mast.add(T('verin-levee', cylHead));
    this.liftRod = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 1, 12), liftChrome);
    this.liftRod.position.set(0, 0, -0.04);
    mast.add(T('verin-levee', this.liftRod));
    // ancrage fixe des chaînes : traverse sur la tête du corps du vérin
    mast.add(T('chaines', bx(CHAIN_X * 2 + 0.06, 0.035, 0.03, dark, 0, 1.6, 0.035 - SHEAVE_R)));
    // poulies de chaîne en tête du mât intérieur (montent avec lui)
    this.chainSheaves = [];
    for (const x of [-CHAIN_X, CHAIN_X]) {
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(SHEAVE_R, SHEAVE_R, 0.032, 16), m(0x3a3d42, { metalness: 0.5 }));
      sh.rotation.z = Math.PI / 2;
      sh.position.set(x, 2.17, 0.035);
      this.innerMast.add(T('chaines', sh));
      this.chainSheaves.push(sh);
    }
    this.innerMast.add(T('chaines', bx(CHAIN_X * 2 + 0.08, 0.025, 0.025, dark, 0, 2.17, 0.035)));   // axe des poulies
    // enrouleur des flexibles hydrauliques (alimente le positionneur) : grande poulie noire sur le côté gauche du mât
    this.hoseReel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 22), m(0x1b1d20, { roughness: 0.6 }));
    this.hoseReel.rotation.z = Math.PI / 2;
    this.hoseReel.position.set(0.44, 2.02, -0.01);
    this.midMast.add(T('positionneur', this.hoseReel));
    const reelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 10), m(0x888888, { metalness: 0.7 }));
    reelHub.rotation.z = Math.PI / 2; reelHub.position.copy(this.hoseReel.position);
    this.midMast.add(T('positionneur', reelHub));
    // chapes de fixation des vérins d'inclinaison sur le mât
    for (const sx of [-1, 1]) {
      // chape soudée à l'arrière du montant extérieur (x ±0,38), dans l'axe du vérin
      const lug = bx(0.1, 0.12, 0.1, m(0x2b2b2b, { roughness: 0.7 }), sx * 0.38, 0.96, -0.1);
      mast.add(T('verins-incl', lug));
      const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 10), m(0x2b2b2b));
      eye.rotation.z = Math.PI / 2;
      eye.position.set(sx * 0.38, 0.96, -0.12);
      mast.add(T('verins-incl', eye));
    }
    // Chaînes à mailles (étirées dynamiquement) : brin avant (poulie → tablier) et brin arrière (poulie → ancrage)
    // un matériau par face (la texture partage la même image) : la répétition suit la longueur de chaque brin.
    // Chaque brin = 4 faces : tranches des plaques devant et derrière (vues du cariste), profil sur les côtés.
    const chainMat = (tex) => { const t = tex().clone(); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, metalness: 0.6, roughness: 0.45, side: THREE.DoubleSide }); };
    const W = 0.024, D = 0.02;                                // largeur du laçage (gauche-droite), hauteur des plaques
    const chain = (x, z) => {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      grp.userData.mats = [];
      for (const [px, pz, ry, w, tex] of [[0, D / 2, 0, W, chainEdgeTexture], [0, -D / 2, 0, W, chainEdgeTexture],
        [W / 2, 0, Math.PI / 2, D, chainTexture], [-W / 2, 0, Math.PI / 2, D, chainTexture]]) {
        const mat = chainMat(tex);
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, 1), mat);
        pl.position.set(px, 0, pz); pl.rotation.y = ry;
        pl.castShadow = true;
        grp.add(pl); grp.userData.mats.push(mat);
      }
      mast.add(T('chaines', grp));
      return grp;
    };
    this.chains = []; this.chainsBack = [];
    for (const x of [-CHAIN_X, CHAIN_X]) {
      this.chains.push(chain(x, 0.035 + SHEAVE_R));
      this.chainsBack.push(chain(x, 0.035 - SHEAVE_R));
    }
    // flexibles hydrauliques (2 tuyaux noirs) : montent derrière le mât jusqu'à l'enrouleur, redescendent devant vers le tablier
    const hoseMat = m(0x0e0e0e, { roughness: 0.8 });
    this.hoses = [];
    for (const dx of [-0.018, 0.018]) {
      const up = bx(0.018, 1, 0.018, hoseMat, 0.44 + dx, 0, -0.16);
      const down = bx(0.018, 1, 0.018, hoseMat, 0.44 + dx, 0, 0.14);
      mast.add(T('positionneur', up), T('positionneur', down));
      this.hoses.push({ up, down });
    }

    // Tablier + fourches
    const carriage = new THREE.Group();
    body.add(carriage);
    this.carriage = carriage;
    carriage.add(T('tablier', bx(1.0, 0.42, 0.07, dark, 0, 0.3, -0.04)));
    // dosseret d'appui de charge
    for (let i = 0; i < 4; i++) carriage.add(T('dosseret', bx(0.03, 0.7, 0.03, dark, -0.45 + i * 0.3, 0.85, -0.04)));
    carriage.add(T('dosseret', bx(1.0, 0.05, 0.05, dark, 0, 1.2, -0.04)));
    // fourches : chacune dans son groupe, déplacé latéralement par le positionneur (3e levier)
    this.forkGroups = [];
    for (const sx of [-1, 1]) {
      const g = new THREE.Group();
      g.position.x = sx * SPEC.forkX;
      g.add(T('fourches', bx(0.12, 0.62, 0.045, black, 0, 0.31, 0.0)));
      g.add(T('fourches', bx(0.12, SPEC.forkThick, SPEC.forkLen, black, 0, SPEC.forkThick / 2, SPEC.forkLen / 2)));
      g.add(T('fourches', bx(0.12, 0.02, 0.08, black, 0, 0.012, SPEC.forkLen + 0.03)));
      // crochet supérieur de la fourche et goupille de blocage (rouge)
      g.add(T('fourches', bx(0.13, 0.06, 0.08, black, 0, 0.52, -0.06)));
      const lockPin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.07, 8), m(0xc0392b));
      lockPin.position.set(0, 0.58, -0.06);
      g.add(T('fourches', lockPin));
      carriage.add(g);
      this.forkGroups.push(g);
    }
    // positionneur : corps de vérin au centre du tablier, une tige chromée vers chaque fourche
    const cylMat = m(0x2a2f36, { metalness: 0.5, roughness: 0.4 });
    const rodMat = m(0xd8dde3, { metalness: 0.9, roughness: 0.2 });
    const posCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 14), cylMat);
    posCyl.rotation.z = Math.PI / 2;
    posCyl.position.set(0, 0.42, -0.1);
    carriage.add(T("positionneur", posCyl));
    this.spreadRods = [-1, 1].map((sx) => {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 10), rodMat);
      r.rotation.z = Math.PI / 2;
      r.position.set(0, 0.42, -0.1);
      r.userData.sx = sx;
      carriage.add(T('positionneur', r));
      return r;
    });
    this.syncForkSpread();

    // Point bleu de sécurité (« blue spot ») projeté au sol
    const spotMat = new THREE.MeshBasicMaterial({ color: 0x2f7dff, transparent: true, opacity: 0.85, depthWrite: false });
    this.blueSpotRear = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32), spotMat);
    this.blueSpotRear.rotation.x = -Math.PI / 2;
    this.blueSpotRear.position.set(0, 0.02, -5.0);
    root.add(T('point-bleu', this.blueSpotRear));
    this.blueSpotFront = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32), spotMat);
    this.blueSpotFront.rotation.x = -Math.PI / 2;
    this.blueSpotFront.position.set(0, 0.02, 4.2);
    root.add(T('point-bleu', this.blueSpotFront));

    // Cariste (visible en vue extérieure)
    const driver = new THREE.Group();
    const skin = matPerso('peau'), shirt = matPerso('chemise'), pants = matPerso('pantalon');
    // Haut du corps légèrement penché vers l'avant (pivot aux hanches) : les épaules se
    // rapprochent du volant et des leviers, les coudes restent pliés
    const LEAN = 0.18, HIP_Y = 0.19;
    const upperBody = new THREE.Group();
    upperBody.position.set(0, HIP_Y, 0);
    upperBody.rotation.x = LEAN;
    driver.add(upperBody);
    // buste et tête du personnage commun (src/personnage.js) ; casque sous les lattes du toit
    const torse = makeTorse(0xff7a00);
    torse.position.y = 0.2 - HIP_Y;
    upperBody.add(torse);
    // tête sur un pivot de cou : elle se tourne pour regarder derrière en marche arrière
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.89 - HIP_Y, 0.02);
    upperBody.add(headPivot);
    headPivot.add(makeHead(0.12, { casque: 0xffffff }));
    this.driverHead = headPivot;
    this.driverTorso = upperBody;
    // Bassin + jambes (repère du cariste : origine au plancher sous le siège, +x = gauche, +z = avant).
    // Pied droit à plat sur l'accélérateur (plaque inclinée, charnière au talon) ; pied gauche au plancher,
    // juste derrière la pédale de frein. Chaque botte tourne avec sa pédale (voir syncMesh).
    const boot = matPerso('botte');
    driver.add(rbx(0.36, 0.15, 0.2, 0.07, pants, 0, 0.125, -0.01));
    // membre entre deux points (a → b), section w × w
    const seg = (a, b, w, mat) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      const mesh = rbx(w, w, A.distanceTo(B) + w * 0.6, w * 0.4, mat, 0, 0, 0);
      mesh.position.copy(A).add(B).multiplyScalar(0.5);
      mesh.lookAt(mesh.position.clone().add(B.clone().sub(A)));
      driver.add(mesh);
      return mesh;
    };
    const limb = (a, b, r1, r2, mat) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, d.length(), 16), mat);
      mesh.position.copy(A).add(B).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      mesh.castShadow = true; driver.add(mesh);
      const end = new THREE.Mesh(new THREE.SphereGeometry(r1, 16, 10), mat);
      end.position.copy(A); end.castShadow = true; driver.add(end);
      return mesh;
    };
    // charnières des pédales dans le repère du cariste (châssis − position du cariste : 0, 1,12, −0,98)
    // (plancher abaissé de 0,40 m : les charnières sont sous l'assise)
    const ACC_HINGE = [-0.15, -0.38, 0.54], BRK_HINGE = [0.06, -0.38, 0.5];
    const THIGH = 0.45, SHIN = 0.4;
    // genou : à THIGH de la hanche et SHIN de la cheville, plié vers le haut et l'avant
    const kneeAt = (hip, ankle) => {
      const H = new THREE.Vector3(...hip), A = new THREE.Vector3(...ankle);
      const v = A.clone().sub(H), d = Math.min(v.length(), THIGH + SHIN - 0.01);
      const a = (THIGH * THIGH - SHIN * SHIN + d * d) / (2 * d), h = Math.sqrt(Math.max(0, THIGH * THIGH - a * a));
      const dir = v.normalize(), up = new THREE.Vector3(1, 0, 0).cross(dir).normalize();   // perpendiculaire, côté haut
      if (up.y < 0) up.negate();
      return H.addScaledVector(dir, a).addScaledVector(up, h).toArray();
    };
    this.footPivots = {};
    for (const [side, hip, hinge] of [['acc', [-0.1, 0.13, 0.02], ACC_HINGE], ['brk', [0.1, 0.13, 0.02], BRK_HINGE]]) {
      const ankle = [hinge[0], hinge[1] + 0.06, hinge[2] + 0.01];
      const knee = kneeAt(hip, ankle);
      limb(hip, knee, 0.08, 0.066, pants);                                   // cuisse : une seule pièce, plus large à la hanche
      seg(knee, ankle, 0.115, pants);                                         // tibia jusqu'à la cheville
      const kj = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 9), pants);   // genou arrondi
      kj.position.set(...knee); kj.castShadow = true; driver.add(kj);
      const fp = new THREE.Group();
      fp.position.set(...hinge);
      const b = rbx(0.11, 0.06, 0.17, 0.025, boot, 0, 0.032, 0.075);         // botte de sécurité, talon à la charnière
      fp.add(b);
      fp.userData.rest = side === 'acc' ? -0.6 : 0;   // accélérateur : semelle à plat sur la plaque inclinée
      fp.rotation.x = fp.userData.rest;
      driver.add(fp);
      this.footPivots[side] = fp;
    }
    // Bras articulés (épaule → coude → main), orientés à chaque image vers leur prise :
    // main gauche sur la molette du volant, main droite sur le levier de levée (+x = gauche)
    this.arms = [];
    for (const sx of [1, -1]) {
      const upper = rbx(0.085, ARM_L1, 0.085, 0.04, shirt, 0, 0, 0);
      const fore = rbx(0.075, ARM_L2, 0.075, 0.035, shirt, 0, 0, 0);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 9), skin);
      hand.scale.set(1, 1.2, 1);
      hand.castShadow = true;
      driver.add(upper, fore, hand);
      const shoulder = new THREE.Vector3(sx * 0.25, 0.71 - HIP_Y, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), LEAN);
      shoulder.y += HIP_Y;
      this.arms.push({ sx, upper, fore, hand, shoulder });
    }
    // ceinture ventrale (orange haute visibilité) en travers des hanches

    driver.position.set(0, 1.12, -0.98);
    body.add(driver);
    this.driver = driver;

    // Points d'ancrage des caméras
    this.cabAnchor = new THREE.Object3D();
    this.cabAnchor.position.set(0, 2.07, -0.8);    // yeux du cariste assis (dessus de la tête : 2,20 m)
    body.add(this.cabAnchor);
    this.forkCamAnchor = new THREE.Object3D();
    this.forkCamAnchor.position.set(0, 0.25, 0.05);
    carriage.add(this.forkCamAnchor);

    // rendu industriel : peinture émaillée, acier brossé, caoutchouc granuleux
    industrialize(root);
    this.scene.add(root);
  }

  // Fourches et tiges du positionneur à l'écartement courant
  syncForkSpread() {
    const x = this.forkX ?? SPEC.forkX;
    if (!this.forkGroups) return;
    this.forkGroups[0].position.x = -x;
    this.forkGroups[1].position.x = x;
    for (const r of this.spreadRods) {
      const a = 0.12, b = x - 0.03;              // du bout du corps de vérin au crochet de la fourche
      r.scale.y = Math.max(0.01, b - a);
      r.position.x = r.userData.sx * (a + b) / 2;
    }
  }

  // Pose du tablier dans le repère du châssis (le tablier porte les fourches et la charge).
  // Inclinaison visuelle limitée pour que les pointes ne traversent pas le sol.
  carriagePose(forkY = this.forkY, tilt = this.tilt - (this.sway || 0)) {
    // le tablier coulisse dans le mât et tourne avec lui autour de l'articulation du mât (y 0,22 ; z 0,36) :
    // mât, chapes des vérins, tablier et dosseret bougent d'un seul bloc. Fourches au sol : l'inclinaison
    // vers l'avant est limitée (les pointes touchent le sol), pour le mât comme pour le tablier.
    const minVisTilt = -Math.asin(clamp(forkY / SPEC.forkLen, 0, 1));
    const t = Math.max(tilt, minVisTilt), c = Math.cos(t), s = Math.sin(t);
    const ry = forkY - 0.22, rz = 0.14;
    // fourches descendues à fond et inclinées vers l'arrière : le tablier descend jusqu'à ce que le talon
    // des fourches touche le sol (au lieu de rester suspendu par la rotation du mât autour de son articulation)
    const drop = t > 0 ? (0.22 - 0.22 * c + rz * s) * clamp(1 - forkY / 0.06, 0, 1) : 0;
    return { y: 0.22 + ry * c + rz * s - drop, z: 0.36 - ry * s + rz * c, tilt: t };
  }

  // Hauteur (monde) du dessus des fourches à la distance d du talon.
  forkTopAt(forkY, tilt, d) {
    const cp = this.carriagePose(forkY, tilt);
    return (this.y || 0) + cp.y + SPEC.forkThick * Math.cos(cp.tilt) + d * Math.sin(cp.tilt);
  }

  // Point le plus haut du dessus des fourches sous une palette dont le centre est à `rel` du talon.
  // Fourches inclinées vers l'arrière : ce sont les pointes ; vers l'avant : le talon.
  forkTopMaxUnder(forkY, tilt, rel) {
    const a = clamp(rel - PALLET.D / 2, 0, SPEC.forkLen), c = clamp(rel + PALLET.D / 2, 0, SPEC.forkLen);
    return Math.max(this.forkTopAt(forkY, tilt, a), this.forkTopAt(forkY, tilt, c));
  }

  // Cinématique inverse à deux segments : chaque main va sur sa prise, coude plié vers le bas
  // et vers l'extérieur (le bras ne traverse pas le torse).
  poseArms() {
    const d = this.driver;
    if (!d || !d.visible || d.parent !== this.bodyGroup || !this.arms) return;
    this.root.updateMatrixWorld(true);
    for (const a of this.arms) {
      const grip = a.sx > 0 ? this.spinner : this.liftKnob;
      const T = d.worldToLocal(grip.getWorldPosition(new THREE.Vector3()));
      T.y += a.sx > 0 ? 0.0 : 0.035;                      // paume posée sur le pommeau
      // le cariste boucle sa ceinture (démonstrations, demande 283 : gros plan sur la main) : beltReach de 0 à 1.
      // La main droite quitte le levier, prend la languette sur le côté droit du siège (0,3), l'amène à la
      // boucle au milieu des hanches (0,65 : ceinture bouclée), l'y tient, puis revient au levier (1).
      // klaxon dans une démonstration : la main gauche quitte la molette et appuie sur le bouton (geste visible au gros plan)
      if (a.sx > 0 && this.hornBtn) {
        this.hornK = (this.hornK || 0) + ((this.horn && this.demoPhys ? 1 : 0) - (this.hornK || 0)) * 0.12;
        if (this.hornK > 0.01) T.lerp(d.worldToLocal(this.hornBtn.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0, 0.03, 0)), this.hornK);
      }
      const br = this.beltReach || 0;
      if (a.sx < 0 && br > 0 && br < 1) {
        const P = (x, y, z) => d.worldToLocal(this.seatBelt.localToWorld(new THREE.Vector3(x, y, z)));
        const tongue = P(-0.27, 1.16, -0.93), buckle = P(-0.02, 1.4, -0.83);
        const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
        const lever = T.clone();
        if (br < 0.3) T.lerp(tongue, sm(br / 0.3));
        else if (br < 0.8) T.copy(tongue).lerp(buckle, sm((br - 0.3) / 0.35));
        else T.copy(buckle).lerp(lever, sm((br - 0.8) / 0.2));
      }
      const S = a.shoulder;
      const v = T.clone().sub(S);
      const dist = Math.min(v.length(), ARM_L1 + ARM_L2 - 0.002);
      const dir = v.normalize();
      const cosA = clamp((ARM_L1 * ARM_L1 + dist * dist - ARM_L2 * ARM_L2) / (2 * ARM_L1 * dist), -1, 1);
      const hint = new THREE.Vector3(a.sx * 0.7, -1, 0);
      const perp = hint.sub(dir.clone().multiplyScalar(hint.dot(dir))).normalize();
      const E = S.clone().addScaledVector(dir, ARM_L1 * cosA).addScaledVector(perp, ARM_L1 * Math.sqrt(1 - cosA * cosA));
      const H = S.clone().addScaledVector(dir, dist);
      placeLimb(a.upper, S, E);
      placeLimb(a.fore, E, H);
      a.hand.position.copy(H).addScaledVector(H.clone().sub(E).normalize(), 0.03);
      a.hand.quaternion.copy(a.fore.quaternion);
    }
  }

  // Éjection du cariste sans ceinture. kind : 'side' (renversement latéral, vers le côté de la
  // chute), 'front' / 'back' (choc en marche avant / arrière : il continue sur sa lancée).
  // Trajectoire : il sort d'abord de côté, à hauteur du siège, par l'ouverture du poste (sans
  // traverser le toit ni les poteaux), puis retombe couché au sol. Le point d'arrivée suit le
  // chariot, qui peut encore glisser.
  ejectDriver(kind) {
    const d = this.driver;
    if (this.ejectState || !d || d.parent !== this.bodyGroup) return;
    this.root.updateMatrixWorld(true);
    const start = d.getWorldPosition(new THREE.Vector3());
    const q0 = d.getWorldQuaternion(new THREE.Quaternion());
    this.scene.add(d);
    d.position.copy(start); d.quaternion.copy(q0);
    this.relaxArms();
    // côté de sortie : celui de la chute, sinon celui vers lequel on braque (gauche par défaut)
    let s = kind === 'side' ? (this.tipSide > 0 ? -1 : 1) : (this.steer < -0.05 ? -1 : 1);
    const base = { side: [2.0, -0.98], front: [1.35, 1.25], back: [1.35, -2.75] }[kind];
    // point d'arrivée libre (pas dans un mur, un palettier…) : côté prévu, plus court, puis l'autre côté
    const world = this.lastWorld;
    const free = (lx, lz) => {
      if (!world) return true;
      const p = localToWorld(this.x, this.z, this.h, lx, lz);
      if (Math.abs(p.x) > 29.4 || p.z < -19.6 || p.z > 13.6) return false;
      return !world.getObstacles(null).some((o) => o.y0 < 0.6 && o.kind !== 'cone' && o.kind !== 'pedestrian' && pointInOBB(o.obb, p.x, p.z, 0.35));
    };
    let T = [s * base[0], base[1]];
    const tries = kind === 'side' ? [[s, 1]] : [[s, 1], [s, 0.7], [-s, 1], [-s, 0.7]];
    for (const [ss, f] of tries) { const c = [ss * base[0], base[1] * f]; if (free(...c)) { T = c; s = ss; break; } }
    // posture d'arrivée : sur le côté (renversement), face contre le sol (avant), sur le dos (arrière)
    const pose = { side: [0, -s * Math.PI / 2], front: [Math.PI / 2, 0], back: [-Math.PI / 2, 0] }[kind];
    const qEnd = (h) => new THREE.Quaternion().setFromEuler(new THREE.Euler(pose[0], h, pose[1], 'YXZ'));
    d.position.set(0, 0, 0); d.quaternion.copy(qEnd(0)); d.updateMatrixWorld(true);
    // point le plus bas du tronc, du bassin et des jambes (pas des bras : le bras du dessous se glisse sous
    // le corps) : c'est le corps qui repose sur le sol, sans rester surélevé sur un bras
    const armMeshes = new Set(this.arms.flatMap((a) => [a.upper, a.fore, a.hand]));
    let lowY = Infinity;
    const v = new THREE.Vector3();
    d.traverse((o) => {
      if (!o.isMesh || armMeshes.has(o)) return;
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) lowY = Math.min(lowY, v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).y);
    });
    if (!isFinite(lowY)) lowY = new THREE.Box3().setFromObject(d).min.y;
    d.position.copy(start); d.quaternion.copy(q0); d.updateMatrixWorld(true);
    this.ejectState = { t: 0, T: 0.8, start, q0, qEnd, s, lx: T[0], lz: T[1], y: -lowY + 0.005 };
    this.ejectState.off = new THREE.Vector3();
    this.prepEjectContacts();
    this.emit('ejected', { kind });
  }

  updateEject(dt) {
    const e = this.ejectState;
    if (!e) return;
    const d = this.driver;
    if (e.t >= e.T) {
      // au sol : le chariot qui finit de se coucher ou qui glisse pousse le corps, sans le traverser
      if (e.settle === undefined) e.settle = 0;
      if (e.settle < 6) {
        e.settle += dt;
        // le corps revient vers son point de chute tant que rien ne l'en empêche : il finit appuyé
        // contre le chariot (contact), pas à plusieurs mètres
        const back = e.off.clone().setY(0);
        if (back.length() > 0.01) {
          back.setLength(Math.min(back.length(), 0.03)).negate();
          d.position.add(back); d.updateMatrixWorld(true);
          if (this.ejectTouching(e, d)) { d.position.sub(back); d.updateMatrixWorld(true); }
          else e.off.add(back);
        }
        this.resolveEjectContacts(e, d);
      }
      return;
    }
    e.t = Math.min(e.T, e.t + dt);
    const u = e.t / e.T;
    const gy = this.y || 0;
    const w = (lx, lz) => localToWorld(this.x, this.z, this.h, lx, lz);
    const P1 = w(e.lx, e.lz);
    const C = w(e.s * 1.05, -0.98 + (e.lz + 0.98) * 0.25);   // point de sortie, sur le côté du poste
    const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
    d.position.set(a * e.start.x + b * C.x + c * P1.x, a * e.start.y + b * (gy + 1.2) + c * (gy + e.y), a * e.start.z + b * C.z + c * P1.z);
    d.position.add(e.off);
    // il ne bascule qu'une fois sorti du poste (sinon la tête traverserait le toit)
    const k = clamp((u - 0.25) / 0.6, 0, 1);
    d.quaternion.slerpQuaternions(e.q0, e.qEnd(this.h), k * k * (3 - 2 * k));
    this.resolveEjectContacts(e, d);
  }

  // Contacts du cariste éjecté avec le chariot : boîtes des pièces rigides (toit et montants du
  // protège-conducteur, châssis, capot, contrepoids, mât, roues, réservoir…) dans leur pose actuelle
  // (le chariot peut être en train de se coucher). Le corps est représenté par des sphères (tête,
  // tronc, bassin, jambes). Une sphère déjà dans une boîte au départ (le cariste est assis dans le
  // poste) ignore cette boîte jusqu'à ce qu'elle en soit sortie : ensuite, elle ne peut plus y entrer.
  prepEjectContacts() {
    const e = this.ejectState, d = this.driver;
    const SOLID = new Set(['protege', 'chassis', 'capot', 'contrepoids', 'mat', 'tablier', 'dosseret', 'fourches',
      'roues-ar', 'roues-av', 'propane', 'marchepied', 'verins-incl', 'verin-levee', 'positionneur']);
    e.boxes = [];
    this.root.updateMatrixWorld(true);
    this.root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !SOLID.has(o.userData.part)) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox, sz = bb.getSize(new THREE.Vector3());
      if (sz.x * sz.y * sz.z < 2e-4) return;          // boulons, décalques : sans effet
      e.boxes.push({ o, bb });
    });
    // poste de conduite : volume plein entre les montants du protège-conducteur (le cariste en sort,
    // il ne peut pas y revenir ni rester dans le poste quand le chariot se couche sur le côté)
    const inv0 = new THREE.Matrix4().copy(this.bodyGroup.matrixWorld).invert();
    const cab = new THREE.Box3();
    for (const b of e.boxes) if (b.o.userData.part === 'protege') cab.union(b.bb.clone().applyMatrix4(b.o.matrixWorld).applyMatrix4(inv0));
    if (!cab.isEmpty()) { cab.min.y = Math.min(cab.min.y, 0.95); e.boxes.push({ o: this.bodyGroup, bb: cab }); e.cabIdx = e.boxes.length - 1; }
    const armMeshes = new Set((this.arms || []).flatMap((a) => [a.upper, a.fore, a.hand]));
    e.probes = [];
    d.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(d.matrixWorld).invert();
    d.traverse((o) => {
      if (!o.isMesh || armMeshes.has(o) || !o.geometry) return;
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      const bs = o.geometry.boundingSphere;
      const c = bs.center.clone().applyMatrix4(o.matrixWorld);
      const r = Math.min(0.14, bs.radius * new THREE.Vector3().setFromMatrixScale(o.matrixWorld).x);
      if (r < 0.04) return;
      e.probes.push({ local: c.applyMatrix4(inv), r, skip: new Set() });
    });
    const p = new THREE.Vector3(), q = new THREE.Vector3();
    for (const pr of e.probes) {
      p.copy(pr.local).applyMatrix4(d.matrixWorld);
      e.boxes.forEach((b, i) => { if (this.probePush(b, p, pr.r, q, true)) pr.skip.add(i); });
    }
  }

  // Sphère (centre p, rayon r) contre une boîte : vrai si elle la touche ; out = poussée (monde)
  // le long de l'axe de moindre pénétration, ramenée à l'horizontale (le sol porte le corps).
  probePush(b, p, r, out, test = false) {
    const m = b.o.matrixWorld;
    const inv = b.inv || (b.inv = new THREE.Matrix4());
    inv.copy(m).invert();
    const lp = p.clone().applyMatrix4(inv);
    const sc = new THREE.Vector3().setFromMatrixScale(m);
    const rx = r / Math.max(1e-6, sc.x), ry = r / Math.max(1e-6, sc.y), rz = r / Math.max(1e-6, sc.z);   // échelle propre à chaque axe
    const { min, max } = b.bb;
    if (lp.x < min.x - rx || lp.x > max.x + rx || lp.y < min.y - ry || lp.y > max.y + ry || lp.z < min.z - rz || lp.z > max.z + rz) return false;
    if (test) return true;
    // choisir, parmi les 6 faces, la sortie la plus courte (en mètres)
    let best = Infinity;
    const cands = [['x', min.x - rx - lp.x], ['x', max.x + rx - lp.x], ['y', min.y - ry - lp.y], ['y', max.y + ry - lp.y], ['z', min.z - rz - lp.z], ['z', max.z + rz - lp.z]];
    for (const [ax, dv] of cands) {
      const v = new THREE.Vector3(); v[ax] = dv;
      const w = v.applyMatrix4(m).sub(new THREE.Vector3().setFromMatrixPosition(m));
      const horiz = Math.hypot(w.x, w.z);
      if (horiz < 0.3 * w.length()) continue;            // sortie surtout verticale : pas retenue
      // jamais vers l'autre côté du chariot : la poussée va vers l'extérieur, du côté de la chute
      if (this.ejectOut && w.x * this.ejectOut.x + w.z * this.ejectOut.z < -0.2 * horiz) continue;
      const len = w.length();
      // préférer la sortie vers l'extérieur (côté de la chute) à une sortie plus courte vers l'avant
      const al = this.ejectOut ? (w.x * this.ejectOut.x + w.z * this.ejectOut.z) / horiz : 1;
      const cost = len * (1.6 - al);
      if (cost < best) { best = cost; out.set(w.x, 0, w.z).multiplyScalar(len / horiz); }
    }
    return best < Infinity;
  }

  ejectTouching(e, d) {
    this.root.updateMatrixWorld(true);
    const p = new THREE.Vector3();
    return e.probes.some((pr) => { p.copy(pr.local).applyMatrix4(d.matrixWorld);
      return e.boxes.some((b, i) => !pr.skip.has(i) && this.probePush(b, p, pr.r, null, true)); });
  }

  resolveEjectContacts(e, d) {
    if (!e.boxes) return;
    // direction « vers l'extérieur » : du chariot vers le point de chute prévu (repère du chariot)
    const tgt = localToWorld(this.x, this.z, this.h, e.lx, e.lz);
    const ox = tgt.x - this.x, oz = tgt.z - this.z, on = Math.hypot(ox, oz) || 1;
    this.ejectOut = { x: ox / on, z: oz / on };
    this.root.updateMatrixWorld(true);
    d.updateMatrixWorld(true);
    const p = new THREE.Vector3(), push = new THREE.Vector3(), tot = new THREE.Vector3();
    for (let it = 0; it < 3; it++) {
      let moved = false;
      tot.set(0, 0, 0);
      for (const pr of e.probes) {
        // à mi-trajectoire, le cariste est sorti du poste : le poste devient plein pour tout le corps
        if (e.cabIdx !== undefined && e.t > 0.45 * e.T) pr.skip.delete(e.cabIdx);
        p.copy(pr.local).applyMatrix4(d.matrixWorld).add(tot);
        e.boxes.forEach((b, i) => {
          if (pr.skip.has(i)) { if (!this.probePush(b, p, pr.r, push, true)) pr.skip.delete(i); return; }
          if (this.probePush(b, p, pr.r, push)) {
            // garder la plus grande poussée sur chaque axe (plusieurs sphères, plusieurs boîtes)
            if (Math.abs(push.x) > Math.abs(tot.x)) tot.x = push.x;
            if (Math.abs(push.z) > Math.abs(tot.z)) tot.z = push.z;
            p.add(push); moved = true;
          }
        });
      }
      if (!moved) break;
      tot.clampLength(0, 0.12);                            // pas de téléportation : au plus 25 cm par pas
      e.off.add(tot); d.position.add(tot); d.updateMatrixWorld(true);
    }
  }

  // Bras relâchés le long du corps (cariste éjecté : il ne tient plus les commandes)
  relaxArms() {
    for (const a of this.arms || []) {
      const E = a.shoulder.clone().add(new THREE.Vector3(a.sx * 0.03, -ARM_L1, 0));
      const H = E.clone().add(new THREE.Vector3(a.sx * 0.02, -ARM_L2 * 0.6, ARM_L2 * 0.8));
      placeLimb(a.upper, a.shoulder, E);
      placeLimb(a.fore, E, H);
      a.hand.position.copy(H).addScaledVector(H.clone().sub(E).normalize(), 0.03);
      a.hand.quaternion.copy(a.fore.quaternion);
    }
  }

  syncMesh() {
    const rc = this.recoil || 0;
    this.root.position.set(this.x + Math.sin(this.h) * rc, this.y || 0, this.z + Math.cos(this.h) * rc);
    this.root.rotation.order = 'YXZ';
    this.root.rotation.y = this.h;
    this.root.rotation.x = -(this.slope || 0);
    this.root.rotation.z = this.fall ? 0 : (this.bank || 0);
    // basculement : latéral autour de l'arête des roues, ou avant autour de l'essieu avant
    if (this.pitch > 0) {
      this.rollGroup.position.set(0, 0, 0); this.bodyGroup.position.set(0, 0, 0);
      this.rollGroup.rotation.set(this.pitch, 0, 0);
    } else if (this.roll > 0) {
      this.rollGroup.rotation.set(0, 0, this.tipSide > 0 ? this.roll : -this.roll);
    } else {
      this.rollGroup.rotation.set((this.rock || 0) - rc * 0.5, 0, 0);   // tangage du châssis sur ses pneus (+ contact amorti)
    }
    // Ackermann : chaque roue est perpendiculaire au rayon issu du centre de virage
    // (situé sur l'axe de l'essieu avant) → la roue intérieure braque davantage
    const tS = Math.tan(this.steer);
    for (const p of this.rearPivots) {
      if (Math.abs(tS) < 1e-4) { p.rotation.y = 0; continue; }
      const X = SPEC.wheelbase / tS;
      p.rotation.y = Math.atan(SPEC.wheelbase / (p.position.x - X));
    }
    // vérin de direction et biellettes
    const shift = clamp(-this.steer / SPEC.maxSteer, -1, 1) * 0.05;
    this.steerRod.position.x = shift;
    for (const t of this.tieRods) {
      const a = new THREE.Vector3(shift + t.sx * 0.25, 0.2, -SPEC.wheelbase + 0.12);
      const r = t.piv.rotation.y, lx = -t.sx * 0.01, lz = 0.13;
      const b = new THREE.Vector3(t.piv.position.x + lx * Math.cos(r) + lz * Math.sin(r), 0.2, t.piv.position.z - lx * Math.sin(r) + lz * Math.cos(r));
      placeLimb(t.tie, a, b);
      t.tie.scale.y = a.distanceTo(b);
    }
    // direction hydrostatique : ≈ 2,25 tours de volant du centre à la butée (≈ 4,5 tours d'une butée à l'autre)
    this.steeringWheel.rotation.z = this.steer * (2.25 * 2 * Math.PI / SPEC.maxSteer);
    this.poseArms();
    const mastTilt = this.carriagePose().tilt;              // inclinaison réelle (flexion comprise, limitée au sol)
    this.mast.rotation.x = -mastTilt;
    // vérins d'inclinaison : du point d'ancrage châssis au point d'ancrage sur le mât (qui pivote)
    const up = new THREE.Vector3(0, 1, 0);
    for (const c of this.tiltCyls) {
      const b = c.mastPt.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), -mastTilt).add(this.mast.position);
      const dir = b.clone().sub(c.a);
      const L = dir.length();
      dir.normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(up, dir);
      const lb = 0.3;
      c.barrel.quaternion.copy(q);
      c.barrel.scale.set(1, lb, 1);
      c.barrel.position.copy(c.a).addScaledVector(dir, lb / 2);
      const lr = Math.max(0.05, L - lb + 0.04);
      c.rod.quaternion.copy(q);
      c.rod.scale.set(1, lr, 1);
      c.rod.position.copy(b).addScaledVector(dir, -lr / 2);
      c.gland.quaternion.copy(q);
      c.gland.position.copy(c.a).addScaledVector(dir, lb);
    }
    const extra = Math.max(0, this.forkY - 1.6);
    this.midMast.position.y = extra * 0.5;
    this.innerMast.position.y = extra;
    // Tablier : inclinaison visuelle limitée pour que les pointes ne traversent pas le sol
    const cp = this.carriagePose();
    this.carriage.position.set(0, cp.y, cp.z);
    this.carriage.rotation.x = -cp.tilt;
    const topY = 2.17 + SHEAVE_R + extra;                    // dessus des poulies (repère du mât)
    const lowY = this.forkY + 0.5 - 0.22;          // attache de la chaîne sur le tablier
    const len = Math.max(0.05, topY - lowY);
    for (const c of this.chains) { c.scale.y = len; c.position.y = lowY + len / 2; }
    const backLow = 1.62, lenB = Math.max(0.05, 2.17 + extra - backLow);
    for (const c of this.chainsBack) { c.scale.y = lenB; c.position.y = backLow + lenB / 2; }
    // mailles à pas constant : chaque brin répète la texture selon sa longueur (1 tuile = 2 pas)
    for (const c of [...this.chains, ...this.chainsBack]) for (const mt of c.userData.mats) mt.map.repeat.set(1, c.scale.y / (2 * CHAIN_PITCH));
    for (const sh of this.chainSheaves) sh.rotation.x = -this.forkY / SHEAVE_R;
    // tige du vérin de levée : de la tête du corps (1,57) à la tête du mât intérieur
    const rodTop = 2.2 + extra, rodLen = Math.max(0.05, rodTop - 1.57);
    this.liftRod.scale.y = rodLen; this.liftRod.position.y = 1.57 + rodLen / 2;
    // flexibles : enrouleur sur le mât intermédiaire (monte de extra / 2)
    const reelY = 2.02 + extra * 0.5;
    const upLen = Math.max(0.05, reelY - 0.3), downLen = Math.max(0.05, reelY - (lowY + 0.15));
    for (const h of this.hoses) {
      h.up.scale.y = upLen; h.up.position.y = 0.3 + upLen / 2;
      h.down.scale.y = downLen; h.down.position.y = reelY - downLen / 2;
    }
    this.hoseReel.rotation.x = -this.forkY / 0.15;
    // roues : rotation selon la distance parcourue (avant r = 0,33 m, arrière r = 0,27 m)
    const odo = this.odo || 0;
    for (const w of this.frontWheels) w.rotation.x = odo / 0.33;
    for (const w of this.rearWheels) w.rotation.x = odo / 0.27;
    const t = this.time;
    this.beacon.material.emissiveIntensity = this.engineOn ? (Math.sin(t * 12) > 0 ? 1.6 : 0.1) : 0;
    this.blueSpotRear.visible = this.showSpots || (this.engineOn && this.v < -0.05);
    this.blueSpotFront.visible = this.showSpots || (this.engineOn && this.v > 0.05);
    this.beltOn.visible = !!this.belt;
    this.beltOff.visible = !this.belt;
    if (this.controlsOverride) return;
    const inp = this.lastInput || {};
    const thr = Math.abs(inp.throttle || 0) * (this.engineOn ? 1 : 0);
    this.pedals['pedale-acc'].rotation.x = 0.3 * thr;
    this.pedals['pedale-frein'].rotation.x = 0.3 * Math.min(1, inp.brake || 0);
    this.pedals['pedale-approche'].rotation.x = 0.3 * Math.min(1, inp.inch || 0);
    // pieds du cariste : le droit suit l'accélérateur, le gauche se lève vers le frein quand il freine
    if (this.footPivots) {
      this.footPivots.acc.rotation.x = this.footPivots.acc.userData.rest + this.pedals['pedale-acc'].rotation.x;
      this.footPivots.brk.rotation.x = -0.35 * Math.min(1, Math.max(inp.brake || 0, inp.inch || 0));
    }
    // le cariste tourne la tête (et un peu le torse) vers l'arrière : V en conduite, ou imposé par une démonstration
    const lookWant = this.driverLook != null ? this.driverLook : (inp.lookBack ? 1 : 0);
    const lookDt = Math.min(0.1, Math.max(0, (this.time || 0) - (this.lookClock ?? (this.time || 0))));
    this.lookClock = this.time || 0;
    this.lookAmt = (this.lookAmt || 0) + (lookWant - (this.lookAmt || 0)) * Math.min(1, lookDt * 5);
    // le cariste suit des yeux les fourches ou la charge qui montent : il penche la tête vers l'arrière
    const ld = this.carried, gy0 = this.y || 0;
    const lookY = ld ? (ld.baseY || 0) + Math.min(1, (ld.height || 0.15) / 2) : gy0 + this.forkY;
    const upWant = clamp(Math.atan2(lookY - (gy0 + 1.85), 1.3), 0, 0.85) * (1 - this.lookAmt);
    this.headUp = (this.headUp || 0) + (upWant - (this.headUp || 0)) * Math.min(1, lookDt * 3);
    const P = this.updatePosture(lookDt, lookY > gy0 + 1.75);
    if (this.driverHead) {
      this.driverHead.rotation.x = -this.headUp;
      this.driverHead.rotation.y = 1.3 * this.lookAmt + 0.8 * (this.headYaw || 0) + P.yaw;
      this.driverHead.rotation.z = 0.45 * P.lean;            // la tête reste à peu près droite
      this.driverTorso.rotation.y = 0.22 * this.lookAmt + 0.2 * (this.headYaw || 0) + 0.3 * P.yaw;
      this.driverTorso.rotation.z = -P.lean;                  // lean > 0 : penché vers la gauche (+x)
      this.driverTorso.position.x = 0.15 * P.lean;            // les hanches glissent un peu sur le siège
    }
    this.levers[0].rotation.x = LEVER_REST - LEVER_TRAVEL * (this.lifting || 0);
    this.levers[1].rotation.x = LEVER_REST - LEVER_TRAVEL * Math.sign(inp.tilt || 0);
    // positionneur : pousser = écarter les fourches, tirer = les rapprocher
    this.levers[2].rotation.x = LEVER_REST + LEVER_TRAVEL * (this.spreading || 0);
    this.syncForkSpread();
    this.dirLever.rotation.y = this.v > 0.05 ? -0.35 : this.v < -0.05 ? 0.35 : 0;
    this.parkLever.rotation.x = this.parkBrake ? -0.5 : 0.3;
    this.key.rotation.y = this.engineOn ? -1.2 : 0;
  }

  // Place directement une palette sur les fourches (démonstrations / mise en place)
  attach(p, forkY, resting = false) {
    this.forkY = forkY;
    this.carried = p;
    p.carried = true;
    this.carriedLocal = { lx: 0, lz: SPEC.forkHeelZ + LOAD_MIN_REL, dh: 0 };
    this.updateCarried();
    // charge encore posée sur son appui : son poids passe sur le chariot seulement quand les fourches la soulèvent
    this.liftRef = resting ? p.baseY : null;
  }

  // --------------------------------------------------------------- Collisions
  parts(pose, forkY, tilt, includeLoad = true) {
    const gy = this.y || 0;                     // hauteur du sol sous le chariot (quai, rampe, plateforme)
    const rise = Math.sin(tilt) * SPEC.forkLen;
    const forkBot = gy + Math.max(0, forkY + Math.min(0, rise));
    const forkTop = gy + forkY + SPEC.forkThick + Math.max(0, rise);
    const res = [
      { name: 'chassis', obb: obbFromPose(pose, 0, (SPEC.rearZ + SPEC.frontZ) / 2, SPEC.bodyHalfW, (SPEC.frontZ - SPEC.rearZ) / 2), y0: gy + 0.05, y1: gy + 2.25 },
      { name: 'mast', obb: obbFromPose(pose, 0, 0.42, 0.48, 0.1), y0: gy + 0.05, y1: gy + Math.max(2.3, forkY + 1.25) },
    ];
    for (const sx of [-this.forkX, this.forkX]) {
      res.push({ name: 'fork', lx: sx, obb: obbFromPose(pose, sx, SPEC.forkHeelZ + SPEC.forkLen / 2, 0.06, SPEC.forkLen / 2), y0: forkBot, y1: forkTop, rise });
    }
    if (includeLoad && this.carried) {
      const p = this.carried;
      const L = this.carriedLocal;
      // la charge est là où elle est sur les fourches, glissement compris : sinon une charge qui a glissé
      // vers l'avant (freinage, choc) dépasse sa boîte de collision et entre dans les lisses (demande 87)
      const c = localToWorld(pose.x, pose.z, pose.h, L.lx, L.lz + (this.loadSlide || 0));
      const base = gy + forkY + LOAD_Y;
      const hw = (p.w || PALLET.W) / 2;
      res.push({ name: 'load', obb: makeOBB(c.x, c.z, hw, PALLET.D / 2, pose.h + L.dh), y0: base, y1: base + p.height });
    }
    return res;
  }

  chassisOBB() {
    return obbFromPose(this, 0, (SPEC.rearZ + 0.5 + SPEC.frontZ) / 2 + 0.4, SPEC.bodyHalfW, (SPEC.frontZ + 1.6 - SPEC.rearZ) / 2);
  }

  // Palette au sol heurtée : elle glisse si le chariot la pousse. Le frottement palette–sol (bois sur béton,
  // μ ≈ 0,45) freine le chariot selon la masse de la palette. Un contact décentré la fait pivoter (couple).
  // Fourches presque alignées (≤ 15°) et à la bonne hauteur : la palette se réaligne et les fourches s'engagent.
  // Retourne false si la palette ne peut pas bouger (sur un palettier, dans la remorque, bloquée par un obstacle).
  pushPallet(p, hit, pose, world, dt) {
    if (!world || p.carried || p.fallen || p.falling || p.unstable || p.baseY > 0.05) return false;
    if (Math.abs(this.v) < 1e-4) return false;
    const dx = pose.x - this.x, dz = pose.z - this.z, d = Math.hypot(dx, dz);
    if (d < 1e-6) return false;
    const fx = dx / d, fz = dz / d;
    const part = hit.part;
    // point de contact : bout de fourche, sinon avant du mât / du châssis
    const lz = part.name === 'fork' ? SPEC.forkHeelZ + SPEC.forkLen : 0.55;
    const c = localToWorld(pose.x, pose.z, pose.h, part.lx || 0, lz);
    let dh = 0;
    const da = angleDiffMod180(pose.h, p.h);
    const rel0 = part.y0 - p.baseY, rel1 = part.y1 - p.baseY;
    const aligning = part.name === 'fork' && Math.abs(da) <= 0.26 && rel0 >= -0.02 && rel1 <= PALLET.POCKET_TOP + 0.01;
    if (aligning) {
      // fourches à la hauteur des ouvertures, légèrement de biais : la palette tourne pour s'aligner
      dh = clamp(da, -2.5 * d, 2.5 * d);
    } else {
      // poussée décentrée : couple autour du centre de la palette (r × F, axe vertical)
      const rx = c.x - p.x, rz = c.z - p.z;
      dh = clamp((rz * fx - rx * fz) * 1.6 * d, -0.05, 0.05);
    }
    const old = { x: p.x, z: p.z, h: p.h };
    // La palette ne doit pas entrer dans le chariot : en tournant, elle pourrait pivoter dans les fourches
    // ou le mât (la charge « traversée »). Pénétration de chaque pièce avant et après le déplacement ;
    // on essaie la rotation entière, la moitié, puis aucune rotation.
    const depthWith = (ps) => {
      const po = p.obb(), out = [];
      for (const part of ps) {
        if (!yOverlap(part.y0, part.y1, p.baseY, p.baseY + p.height)) { out.push(0); continue; }
        if (part.name === 'fork' && this.forkInPocket(part, pose, p)) { out.push(0); continue; }
        out.push(obbDepth(part.obb, po));
      }
      return out;
    };
    const before = depthWith(this.parts({ x: this.x, z: this.z, h: this.h }, this.forkY, this.tilt, false));
    const partsNow = this.parts(pose, this.forkY, this.tilt, false);
    let ok = false;
    const fine = (after) => after.every((d, i) => d <= Math.max(0.003, before[i] + 0.00005));
    for (const k of [1, 0.5, 0]) {
      p.x = old.x + dx; p.z = old.z + dz; p.h = old.h + dh * k;
      if (fine(depthWith(partsNow))) { ok = true; break; }
    }
    if (!ok) {
      // contact de côté ou de l'arrière (le chariot tourne) : la palette glisse hors du chemin, dans le sens
      // du contact (direction de plus petite séparation), au plus 3 petits pas
      p.x = old.x + dx; p.z = old.z + dz; p.h = old.h;
      for (let n = 0; n < 3 && !ok; n++) {
        const after = depthWith(partsNow);
        let worst = -1, wv = 0;
        after.forEach((d, i) => { const e = d - Math.max(0.003, before[i]); if (e > wv) { wv = e; worst = i; } });
        if (worst < 0) { ok = true; break; }
        const sep = obbPush(partsNow[worst].obb, p.obb());
        if (!sep) { ok = true; break; }
        const m = Math.min(0.05, wv + 0.001);
        p.x += sep.nx * m; p.z += sep.nz * m;
        if (fine(depthWith(partsNow))) ok = true;
      }
    }
    if (!ok && part.name !== 'fork') {
      // châssis ou mât qui accroche la palette en tournant : la palette est poussée hors du chariot
      // (sinon le chariot resterait bloqué contre elle)
      p.x = old.x + dx; p.z = old.z + dz; p.h = old.h;
      for (let n = 0; n < 4; n++) {
        let moved = false;
        for (const q of partsNow) {
          if (q.name === 'fork' || !yOverlap(q.y0, q.y1, p.baseY, p.baseY + p.height)) continue;
          const sep = obbPush(q.obb, p.obb());
          if (sep) { p.x += sep.nx * (sep.depth + 0.004); p.z += sep.nz * (sep.depth + 0.004); moved = true; }
        }
        if (!moved) { ok = true; break; }
      }
      if (ok && depthWith(partsNow).some((d, i) => partsNow[i].name === 'fork' && d > Math.max(0.003, before[i] + 0.00005))) ok = false;
    }
    if (!ok) { p.x = old.x; p.z = old.z; p.h = old.h; return false; }
    // la palette ne traverse ni le décor ni une autre palette
    const ob = p.obb();
    for (const o of world.getObstacles(p)) {
      if (o.kind === 'pedestrian' || o.kind === 'cone' || o.ref === this.carried) continue;
      if (!yOverlap(p.baseY, p.baseY + p.height, o.y0, o.y1) || !obbOverlap(ob, o.obb)) continue;
      p.x = old.x; p.z = old.z; p.h = old.h;
      return false;
    }
    world.syncPallet(p);
    // le chariot pousse : choc (quantité de mouvement) au premier contact, puis frottement de glissement
    const Mf = 3600 + (this.carried ? this.carried.mass : 0), Mp = p.mass + 25;
    const fresh = this.time - (p.pushT ?? -9) > 0.3;
    if (fresh) {
      const vImp = Math.abs(this.v);
      if (vImp > 0.05) this.hitT = this.time;
      this.v *= Mf / (Mf + Mp);
      p.pushDist = 0; p.pushWarned = false;
      this.emit('pallet_push', { pallet: p, speed: vImp, start: true, advice: aligning && Math.abs(da) > 0.14 ? null : this.palletAdvice(pose, p, part.name) });
    }
    p.pushT = this.time;
    // frottement bois sur béton ≈ 0,45 : une palette de 500 kg glisse facilement ; à 2 000 kg, le chariot
    // pousse encore, mais lentement (force de traction d'un chariot de 2,5 t ≈ 15 kN)
    this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), (0.45 * Mp * PHYS.g / (Mf + Mp)) * dt);
    p.pushDist = (p.pushDist || 0) + d;
    if (p.pushDist > 1.0 && !p.pushWarned) { p.pushWarned = true; this.emit('pallet_push', { pallet: p, dist: p.pushDist }); }
    return true;
  }

  forkInPocket(part, pose, p) {
    const d = angleDiffMod180(pose.h, p.h);
    if (Math.abs(d) > (this.engaged.has(p) ? 0.3 : 0.14)) return false;
    const c = part.obb;
    const l = worldToLocal(p.x, p.z, p.h, c.cx, c.cz);
    const rel0 = part.y0 - p.baseY;
    if (rel0 < -0.02) return false;
    // la fourche (12 cm) doit passer entre deux longerons (6 cm) de la palette
    const st = p.stringers || PALLET.STRINGERS;
    let inOpening = false;
    for (let i = 0; i < st.length - 1; i++) {
      if (l.x >= st[i] + 0.085 && l.x <= st[i + 1] - 0.085) { inOpening = true; break; }
    }
    if (!inOpening) {
      // hauteur et angle bons, mais fourche contre un longeron : écartement à régler
      if (p.stringers && part.y1 - p.baseY <= PALLET.POCKET_TOP + 0.01 && Math.abs(l.x) < (p.w || PALLET.W) / 2) this.spreadMiss = p;
      return false;
    }
    if (this.engaged.has(p)) {
      return part.y1 - p.baseY <= PALLET.POCKET_TOP + 0.01;   // pointes comprises : pas à travers le plancher
    }
    return part.y1 - p.baseY <= PALLET.POCKET_TOP + 0.005;
  }

  // Fourches engagées dans une palette posée au sol : si le chariot tourne ou se décale, les fourches
  // appuient sur les longerons et entraînent la palette (elle tourne avec le chariot, sans glisser le
  // long des fourches). Sans cela, les fourches sortiraient des ouvertures et traverseraient la palette.
  // Retourne Map(palette → pose d'origine) pour annuler si le déplacement est bloqué.
  dragEngaged(pose, world) {
    const moved = new Map();
    if (!world || !this.engaged || !this.engaged.size) return moved;
    const f = { x: Math.sin(pose.h), z: Math.cos(pose.h) };
    for (const p of this.engaged) {
      if (p.carried || p.fallen || p.falling || p.unstable || p.baseY > 0.05) continue;
      const l = worldToLocal(this.x, this.z, this.h, p.x, p.z);
      const q = localToWorld(pose.x, pose.z, pose.h, l.x, l.z);
      let dx = q.x - p.x, dz = q.z - p.z;
      const along = dx * f.x + dz * f.z;
      dx -= along * f.x; dz -= along * f.z;          // les fourches glissent librement dans les ouvertures
      let dh = pose.h - this.h;
      // les longerons guident les fourches : en roulant, la palette se remet dans l'axe des fourches
      const da = angleDiffMod180(p.h + dh, pose.h);
      if (Math.abs(da) > 0.02) dh -= da * Math.min(1, 0.5 + Math.abs(this.v) * 0.02);
      if (Math.hypot(dx, dz) < 1e-5 && Math.abs(dh) < 1e-6) continue;
      const old = { x: p.x, z: p.z, h: p.h };
      p.x += dx; p.z += dz; p.h += dh;
      const ob = p.obb();
      const hit = world.getObstacles(p).some((o) => o.kind !== 'pedestrian' && o.kind !== 'cone' && o.ref !== this.carried
        && yOverlap(p.baseY, p.baseY + p.height, o.y0, o.y1) && obbOverlap(ob, o.obb));
      if (hit) { p.x = old.x; p.z = old.z; p.h = old.h; continue; }
      world.syncPallet(p);
      moved.set(p, old);
      p.dragDist = (p.dragDist || 0) + Math.hypot(dx, dz) + Math.abs(dh) * 0.6;
      if (p.dragDist > 0.5 && !p.dragWarned) { p.dragWarned = true; this.emit('pallet_push', { pallet: p, dist: p.dragDist }); }
    }
    return moved;
  }

  // Vrai si le déplacement n'enfonce aucune pièce plus loin dans un obstacle (piéton : jamais)
  escapes(res, world) {
    if (res.hits.some((h) => h.obs.kind === 'pedestrian')) return false;
    const id = (h) => `${h.part.name}${h.part.lx || 0}|${h.obs.ref ? (h.obs.ref.id || '') : ''}|${h.obs.label}|${h.obs.obb.cx.toFixed(2)}|${h.obs.obb.cz.toFixed(2)}`;
    const cur = this.collide({ x: this.x, z: this.z, h: this.h }, this.forkY, this.tilt, world, true);
    const before = new Map();
    for (const h of cur.hits) before.set(id(h), Math.max(before.get(id(h)) || 0, obbArea(h.part.obb, h.obs.obb)));
    for (const h of res.hits) {
      if (h.obs.kind === 'cone') continue;
      if (obbArea(h.part.obb, h.obs.obb) > (before.get(id(h)) || 0) + 1e-5) return false;
    }
    return true;
  }

  // Pourquoi les fourches n'entrent pas dans la palette ? Conseil précis pour l'apprenant (ou null).
  palletAdvice(pose, p, partName) {
    if (!p || p.carried || p.fallen) return null;
    const cm = (m) => Math.max(1, Math.round(Math.abs(m) * 100));
    const name = `la palette ${p.id}`;
    const da = angleDiffMod180(pose.h, p.h);
    const fork = this.parts(pose, this.forkY, this.tilt, false).filter((q) => q.name === 'fork');
    const rel0 = Math.min(...fork.map((q) => q.y0)) - p.baseY, rel1 = Math.max(...fork.map((q) => q.y1)) - p.baseY;
    if (partName !== 'fork') {
      if (this.engaged.has(p)) return `Les fourches sont engagées à fond dans ${name}. Arrêtez d'avancer : levez la palette de quelques centimètres.`;
      return `Le chariot touche ${name}. Reculez, placez les fourches en face des ouvertures, puis avancez lentement.`;
    }
    if (Math.abs(da) > 0.14) return `Le chariot est de biais par rapport à ${name} (${Math.round(Math.abs(da) * 180 / Math.PI)}°). Reculez, puis placez le chariot dans l'axe de la palette.`;
    if (Math.abs(this.tilt) > 0.03 && rel1 > PALLET.POCKET_TOP) return `Les fourches sont inclinées. Mettez-les à l'horizontale avant d'entrer dans ${name}.`;
    if (rel1 > PALLET.POCKET_TOP + 0.005) return `Les fourches sont trop hautes de ${cm(rel1 - PALLET.POCKET_TOP)} cm pour entrer dans les ouvertures de ${name}. Reculez un peu et descendez les fourches.`;
    if (rel0 < -0.02) return `Les fourches sont trop basses de ${cm(rel0)} cm pour ${name}. Reculez un peu et levez les fourches.`;
    const l = worldToLocal(pose.x, pose.z, pose.h, p.x, p.z);
    if (Math.abs(l.x) > 0.04) return `Les fourches ne sont pas en face des ouvertures : ${name} est décalée de ${cm(l.x)} cm vers la ${l.x > 0 ? 'gauche' : 'droite'}. Reculez, puis réalignez le chariot.`;
    return `Une fourche touche un longeron de ${name}. Reculez, puis réglez l'écartement des fourches.`;
  }

  insertion(pose, p) {
    let total = 0;
    for (const sx of [-this.forkX, this.forkX]) {
      const heel = localToWorld(pose.x, pose.z, pose.h, sx, SPEC.forkHeelZ);
      const tip = localToWorld(pose.x, pose.z, pose.h, sx, SPEC.forkHeelZ + SPEC.forkLen);
      const a = worldToLocal(p.x, p.z, p.h, heel.x, heel.z).z;
      const b = worldToLocal(p.x, p.z, p.h, tip.x, tip.z).z;
      const lo = Math.max(Math.min(a, b), -PALLET.D / 2);
      const hi = Math.min(Math.max(a, b), PALLET.D / 2);
      total += Math.max(0, hi - lo);
    }
    return total / 2;
  }

  // Retourne { hits: [...], pockets: Map(pallet → nb de fourches) }
  collide(pose, forkY, tilt, world, raw = false) {
    const parts = this.parts(pose, forkY, tilt);
    const obstacles = world.getObstacles(this.carried);
    const hits = [];
    const pockets = new Map();
    for (const o of obstacles) {
      const r = Math.hypot(o.obb.hx, o.obb.hz);
      if (Math.hypot(o.obb.cx - pose.x, o.obb.cz - pose.z) > r + 4.2) continue;
      for (const part of parts) {
        if (!yOverlap(part.y0, part.y1, o.y0, o.y1)) continue;
        if (!obbOverlap(part.obb, o.obb)) continue;
        // charge qui pivote en appui sur une lisse (fourches inclinées) : elle repose dessus, pas de choc
        if (part.name === 'load' && this.carried && o.y1 <= this.carried.baseY + 0.01) continue;
        this.spreadMiss = null;
        // bords de palette « adoucis » : une fourche qui frôle la palette (≤ 3 cm) ne la heurte pas
        if (!raw && part.name === 'fork' && o.kind === 'pallet' && obbDepth(part.obb, o.obb) < 0.03) continue;
        if (part.name === 'fork' && o.kind === 'pallet' && o.ref && this.forkInPocket(part, pose, o.ref)) {
          pockets.set(o.ref, (pockets.get(o.ref) || 0) + 1);
          continue;
        }
        hits.push({ part, obs: o, spread: this.spreadMiss === o.ref });
      }
    }
    return { hits, pockets };
  }

  // --------------------------------------------------------------- Simulation
  // Vitesse de retour du volant vers le centre (1/s) : lente à l'arrêt, plus rapide en roulant,
  // en accélérant et quand les roues sont très braquées.
  steerReturn(dt) {
    const acc = dt > 0 && this.vLast !== undefined ? Math.abs(this.v - this.vLast) / dt : 0;
    const turn = Math.abs(this.steer) / SPEC.maxSteer;
    return 1.2075 * this.backBoost() * (0.15 + 0.6 * Math.abs(this.v) + 0.25 * Math.min(acc, 3)) * (0.6 + 0.8 * turn);
  }

  // Retour du volant vers le centre (volant relâché) : 5 % plus rapide qu'en braquant, et encore 15,5 % de
  // plus quand le cariste appuie sur l'accélérateur (les roues qui roulent ramènent la direction)
  backBoost() {
    const gas = this.lastInput && Math.abs(this.lastInput.throttle || 0) > 0.1;
    return 1.05 * (gas ? 1.155 : 1);
  }

  update(dt, input, world) {
    this.time += dt;
    if (world) this.lastWorld = world;
    this.updateEject(dt);
    this.lastInput = input;
    if (this.frozen) { this.v = 0; this.syncMesh(); return; }
    this.odo = (this.odo || 0) + this.v * dt;   // distance parcourue : rotation visible des roues
    if (this.fall) { this.updateFall(dt, world); return; }
    if (this.tipping || this.pitch > 0.03) {
      // roues soulevées : plus de direction ni de traction, le chariot glisse et ralentit
      const prev = this.v;
      this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), 4 * dt);
      this.accLong = (this.v - prev) / dt;
      this.x += Math.sin(this.h) * this.v * dt;
      this.z += Math.cos(this.h) * this.v * dt;
      this.yawRate *= Math.max(0, 1 - 3 * dt);
      this.h += this.yawRate * dt;
      if (!this.tipping) this.updateMast(dt, input, world); // l'hydraulique fonctionne encore
      this.updateStability(dt, world);
      this.updateCarried(dt, world);
      this.syncMesh();
      return;
    }

    // Direction (roues arrière)
    const steer0 = this.steer;
    if (input.rateSteer) {
      // Commande en vitesse : le manche (ou la touche) fait tourner le volant. La main accélère le volant
      // progressivement (≈ 0,3 s) et l'arrête vite ; relâché, le volant reste en place : un chariot élévateur
      // relâché, le volant revient doucement au centre ; le retour est plus rapide quand le chariot roule
      // vite, accélère fort ou quand les roues sont très braquées (aide à la conduite au simulateur).
      const cmd = clamp(input.steer, -1, 1) * (input.fine ? 0.5 : 1);
      let vmax = SPEC.steerRate * (input.padSteer ? 1 / (1 + Math.abs(this.v) / 4) : 1);
      // fin de course en douceur : le volant ralentit en approchant de la butée (courbe en S)
      const toLock = SPEC.maxSteer - Math.sign(cmd || 1) * this.steer;
      vmax = Math.min(vmax, Math.max(0.12, Math.sqrt(2 * SPEC.steerDec * Math.max(0, toLock))));
      const want = cmd * vmax;
      const acc = (Math.abs(want) > Math.abs(this.steerVel || 0) && Math.sign(want) === Math.sign(this.steerVel || want) ? 2.6 : 7) * dt;
      this.steerVel = (this.steerVel || 0) + clamp(want - (this.steerVel || 0), -acc, acc);
      const next = clamp(this.steer + this.steerVel * dt, -SPEC.maxSteer, SPEC.maxSteer);
      if (next === this.steer) this.steerVel = 0;   // en butée
      this.steer = next;
      // Initiation : le volant revient vite au centre quand la touche est relâchée
      if (Math.abs(cmd) < 0.05) this.steer = this.steer * Math.exp(-this.steerReturn(dt) * (input.easy && !input.padSteer ? 4 : 1) * dt);
    } else {
    const target = clamp(input.steer, -1, 1) * SPEC.maxSteer;
    const ds = target - this.steer;
    if (!input.pad) {
      // volant tactile ou pupitre : la direction suit la main
      this.steerVel = 0;
      const rate = SPEC.steerBackRate * (input.analogSteer ? 2.2 : 1) * dt;
      this.steer += clamp(ds, -rate, rate);
    } else {
      // manette (Initiation : position du manche = position du volant) : le manche passe d'une butée à
      // l'autre en un instant ; le volant suit à la vitesse d'une main, plus lentement en roulant (un
      // braquage brusque en roulant renverse le chariot). Courbe en S : il accélère, puis ralentit en
      // approchant de la position voulue (au retour au centre aussi, sans arrêt sec).
      const back = Math.abs(target) < Math.abs(this.steer);
      const vmax = SPEC.steerMaxRate * (back ? this.backBoost() : 0.9) / (1 + Math.abs(this.v) / 2.5);
      const want = Math.sign(ds) * Math.min(vmax, Math.sqrt(2 * SPEC.steerDec * Math.abs(ds)));
      const acc = SPEC.steerAcc * dt;
      this.steerVel = (this.steerVel || 0) + clamp(want - (this.steerVel || 0), -acc * 2, acc);
      const next = this.steer + this.steerVel * dt;
      if (Math.sign(target - next) !== Math.sign(ds) || Math.abs(ds) < 1e-4) { this.steer = target; this.steerVel = 0; }
      else this.steer = next;
    }
    }
    // cariste (clavier, manette, pupitre, tactile, RV) : volant à 1,25 tour/s au plus, retour au centre compris.
    // Les démonstrations scriptées (sans rateSteer) gardent leur rythme.
    if (input.rateSteer !== undefined) {
      const lim = SPEC.steerMaxRate * (Math.abs(this.steer) < Math.abs(steer0) ? this.backBoost() : 1) * dt;   // retour au centre : un peu plus vite
      if (Math.abs(this.steer - steer0) > lim) { this.steer = steer0 + Math.sign(this.steer - steer0) * lim; if (this.steerVel) this.steerVel = clamp(this.steerVel, -lim / dt, lim / dt); }
    }
    this.vLast = this.v;

    // Plancher sous le chariot : adhérence et résistance au roulement des pneus pleins
    const floor = (world && world.floorAt) ? world.floorAt(this.x, this.z) : null;
    const mu = floor ? floor.mu : 0.8, rollC = floor ? floor.roll : DRIVE.roll;
    if (floor && floor !== this.floor) {
      const prevF = this.floor;
      this.floor = floor;
      if (prevF && this.time > 0.5) this.emit('floor', { floor });
    }

    // Traction
    let throttle = this.engineOn ? clamp(input.throttle, -1, 1) : 0;
    // Initiation : fourches engagées à fond, le chariot n'avance plus (arrêt automatique avant de pousser)
    if (this.noFwd && throttle > 0) throttle = 0;
    // pédale d'approche lente (inching) : elle débraye en partie. Le chariot avance très lentement
    // même avec l'accélérateur enfoncé ; l'hydraulique garde toute sa vitesse. En fin de course, elle freine.
    const inch = clamp(input.inch || 0, 0, 1);
    throttle *= 1 - 0.85 * inch;
    if (this.parkBrake && Math.abs(input.throttle) > 0.1) {
      if (this.time - this.blockedMsgT > 3) { this.emit('hint', { text: 'Frein de stationnement serré : desserrez-le (P).' }); this.blockedMsgT = this.time; }
      throttle = 0;
    } else if (!this.engineOn && Math.abs(input.throttle) > 0.1) {
      if (this.time - this.blockedMsgT > 3) { this.emit('hint', { text: 'Moteur arrêté : démarrez-le (M).' }); this.blockedMsgT = this.time; }
    }
    // Bilan des forces longitudinales : a = (traction − résistances) / masse, + gravité dans la pente
    const loadMass = this.carried ? this.carried.mass : 0;
    const M = SPEC.emptyMass + loadMass;
    // le moteur ne répond pas instantanément : l'effort suit l'accélérateur avec un petit délai
    const tau = Math.abs(throttle) > Math.abs(this.thrEff || 0) ? DRIVE.tauUp : DRIVE.tauDown;
    this.thrEff = (this.thrEff || 0) + (throttle - (this.thrEff || 0)) * (1 - Math.exp(-dt / tau));
    if (!this.engineOn || this.parkBrake) this.thrEff = 0;
    const te = this.thrEff, v0 = this.v;
    let F = 0;
    if (Math.abs(te) > 0.02) {
      if (v0 * te < 0 && Math.abs(v0) > 0.05) {
        F = Math.sign(te) * DRIVE.plug * Math.abs(te);                   // inversion du sens : freine
      } else {
        // limite : manette (gâchettes) et niveau Initiation (this.vLimit) ; sinon la vitesse maximale du chariot
        const VP = this.demoPhys ? DEMO_PHYS : SPEC;
        const vmax = Math.min(te > 0 ? VP.vMaxFwd : VP.vMaxRev, input.vCap || 99, this.vLimit || 99);
        const Fmax = Math.min(DRIVE.force, DRIVE.power / Math.max(0.5, Math.abs(v0)));   // limité en puissance
        const gov = clamp((vmax - Math.abs(v0)) / 0.2, 0, 1);            // régulateur de vitesse maximale
        // reptation (convertisseur de couple) : un petit effort dès qu'on touche l'accélérateur, puis proportionnel
        F = Math.sign(te) * (0.12 + 0.88 * Math.abs(te)) * Fmax * gov;
      }
    }
    // composante de la gravité le long de la pente (fait rouler le chariot vers le bas)
    const gSlope = -PHYS.g * Math.sin(this.slope || 0) * 0.85;
    let a = F / M + gSlope;
    // résistances (roulement + frein moteur) : elles s'opposent au mouvement sans jamais l'inverser
    // la motricité est limitée par l'adhérence des roues motrices (avant), qui portent la majeure partie du poids
    const aTrac = mu * PHYS.g * 0.75;
    if (Math.abs(F / M) > aTrac) { a = Math.sign(F) * aTrac + gSlope; this.wheelSpin = true; } else this.wheelSpin = false;
    // pneus pleins : plus la charge est lourde, plus le caoutchouc s'écrase et plus il résiste au roulement
    const crr = rollC * (1 + DRIVE.rollLoad * loadMass / 2000);
    // frein moteur : seulement moteur en marche et accélérateur relâché ; il croît avec la vitesse
    const offThr = Math.abs(te) < 0.05 && this.engineOn;
    const DP = this.demoPhys ? DEMO_PHYS : DRIVE;
    const Fres = crr * M * PHYS.g + DRIVE.driveline + (offThr ? DP.engineBrake + DP.drag * Math.abs(v0) : DP.drag * 0.25 * Math.abs(v0));
    const aRes = Fres / M;
    if (Math.abs(v0) > 0.01) a -= Math.sign(v0) * Math.min(aRes, Math.abs(v0) / dt + Math.abs(a));
    else if (Math.abs(a) <= crr * PHYS.g + DRIVE.driveline / M) a = -v0 / dt;   // à l'arrêt : roulement et frottements retiennent
    else a -= Math.sign(a) * (crr * PHYS.g + DRIVE.driveline / M);
    // l'effort de freinage monte en ≈ 0,15 s (circuit hydraulique, pied du cariste) : pas de choc instantané
    const bIn = clamp(Math.max(input.brake || 0, inch > 0.85 ? (inch - 0.85) / 0.15 : 0), 0, 1);
    this.brakeEff = (this.brakeEff || 0) + (bIn - (this.brakeEff || 0)) * (1 - Math.exp(-dt / (bIn > (this.brakeEff || 0) ? 0.15 : 0.05)));
    if (this.brakeEff < 0.005) this.brakeEff = 0;
    if (this.brakeEff > 0 || this.parkBrake) {
      let ab = (this.parkBrake ? DRIVE.park : DRIVE.brake * this.brakeEff) / M;
      // au-delà de l'adhérence, les roues se bloquent et glissent : la décélération plafonne à ≈ mu × g
      const aGrip = mu * PHYS.g * 0.9;
      this.skid = ab > aGrip && Math.abs(v0) > 0.3;
      if (this.skid) {
        ab = aGrip * 0.85;   // une roue bloquée freine moins qu'une roue qui roule à la limite
        if (this.time - (this.skidMsgT || -9) > 4) { this.skidMsgT = this.time; this.emit('skid', { speed: Math.abs(v0) }); }
      }
      a = -Math.sign(v0) * Math.min(Math.abs(v0) / dt, ab);
      if (Math.abs(v0) < 0.02) a = 0;   // le frein retient le chariot immobile dans la pente
    }
    const prevV = this.v;
    this.v = clamp(this.v + a * dt, -(this.demoPhys ? DEMO_PHYS : SPEC).vMaxRev, (this.demoPhys ? DEMO_PHYS : SPEC).vMaxFwd);
    if (Math.sign(prevV) !== Math.sign(this.v) && Math.abs(throttle) < 0.02 && Math.abs(gSlope) < 0.05) this.v = 0;
    this.decel = (prevV - this.v) / dt * Math.sign(prevV || 1);
    this.prevVForAcc = prevV;

    // Mât : levée et inclinaison
    this.updateMast(dt, input, world);

    // Déplacement
    this.yawRate = this.v * Math.tan(this.steer) / SPEC.wheelbase;
    // adhérence des pneus : l'accélération latérale ne peut dépasser ≈ 0,8 g (au-delà, les roues dérapent)
    const maxYaw = mu * PHYS.g / Math.max(0.3, Math.abs(this.v));
    if (Math.abs(this.yawRate) > maxYaw) this.yawRate = Math.sign(this.yawRate) * maxYaw;
    if (Math.abs(this.v) > 1e-4) {
      const nh = this.h + this.yawRate * dt;
      const mh = (this.h + nh) / 2;
      const pose = { x: this.x + Math.sin(mh) * this.v * dt, z: this.z + Math.cos(mh) * this.v * dt, h: nh };
      const dragged = this.dragEngaged(pose, world);
      const res = this.collide(pose, this.forkY, this.tilt, world);
      let blocked = false;
      const pushed = new Map();   // palette → résultat de la poussée (une seule fois par image)
      const pushedPose = new Map();   // palette poussée → sa pose d'avant (remise en place si le chariot bute)
      // Sortie libre : si aucune pièce n'entre plus profondément dans un obstacle (on recule, on glisse le
      // long de la palette, on se dégage), le mouvement est permis. Les fourches ne restent jamais « collées ».
      const free = res.hits.length > 0 && this.escapes(res, world);
      for (const hit of (free ? res.hits.filter((h) => h.obs.kind === 'cone') : res.hits)) {
        const o = hit.obs;
        if (o.kind === 'cone') {
          if (o.ref.knocked) continue;   // un cône touché par deux pièces dans la même image : compté une fois
          world.knockCone(o.ref, Math.sin(this.h) * Math.sign(this.v), Math.cos(this.h) * Math.sign(this.v));
          this.emit('cone', { cone: o.ref });
          continue;
        }
        if (o.kind === 'pedestrian') {
          this.emit('pedestrian_hit', { ped: o.ref, speed: Math.abs(this.v) });
          blocked = true;
          continue;
        }
        blocked = true;
        if (hit.spread && o.ref && Math.abs(this.v) < 0.8) {
          // pointe d'une fourche contre le bois de la palette : le chariot pousse la palette sur le sol
          if (o.kind === 'pallet') {
            if (!pushed.has(o.ref)) { pushedPose.set(o.ref, { x: o.ref.x, z: o.ref.z, h: o.ref.h }); pushed.set(o.ref, this.pushPallet(o.ref, hit, pose, world, dt)); }
            if (pushed.get(o.ref)) { blocked = false; continue; }
          }
          // contact lent d'une fourche contre un longeron : conseil, pas de collision notée
          const st = hit.obs.ref.stringers, ctr = (st[st.length - 1] + st[st.length - 2]) / 2;
          this.emitBlocked('hint', `Les fourches butent sur un longeron de la palette : reculez, puis ${ctr > this.forkX ? 'écartez' : 'rapprochez'} les fourches avec le 3e levier (positionneur).`);
          continue;
        }
        // palette posée au sol : le chariot la pousse (frottement palette–sol) au lieu de buter dessus
        if (o.kind === 'pallet' && o.ref) {
          if (!pushed.has(o.ref)) { pushedPose.set(o.ref, { x: o.ref.x, z: o.ref.z, h: o.ref.h }); pushed.set(o.ref, this.pushPallet(o.ref, hit, pose, world, dt)); }
          if (pushed.get(o.ref)) { blocked = false; continue; }
        }
        if (this.time - this.lastCollisionT > 1.0) {
          this.lastCollisionT = this.time;
          this.emit('collision', { obs: o, part: hit.part.name, speed: Math.abs(this.v), advice: o.kind === 'pallet' ? this.palletAdvice(pose, o.ref, hit.part.name) : null });
        }
      }
      // une palette poussée ne bloque pas, mais un autre obstacle touché dans la même image, oui
      if (pushed.size && res.hits.some((h) => h.obs.kind !== 'pallet' && h.obs.kind !== 'cone' && !(h.spread && Math.abs(this.v) < 0.8))) blocked = true;
      if (blocked) {
        for (const [q, o] of [...dragged, ...pushedPose]) { q.x = o.x; q.z = o.z; q.h = o.h; world.syncPallet(q); }
        // choc à plus de ~8 km/h sans ceinture : le cariste continue sur sa lancée et est éjecté
        if (!this.belt && Math.abs(this.v) >= EJECT_SPEED) this.ejectDriver(this.v > 0 ? 'front' : 'back');
        // choc : les pneus et le châssis renvoient un peu le chariot (léger rebond) ; la charge, elle,
        // continue sur sa lancée et glisse sur les fourches si le choc est franc
        const vHit = this.v;
        if (Math.abs(vHit) > 0.05) this.hitT = this.time;   // choc : l'accélération de cette image n'est pas un freinage
        // contact amorti : les pneus pleins et le mât se compriment, puis le chariot recule de quelques
        // centimètres et se stabilise (ressort amorti, ≈ 0,4 s) au lieu de s'arrêter net
        if (Math.abs(vHit) > 0.03 && this.time - (this.contactT || -9) > 0.25) {
          this.recoilV = (this.recoilV || 0) - clamp(vHit, -2.5, 2.5) * 0.22;
          this.contactT = this.time; this.contactV = Math.abs(vHit);
        }
        this.v = Math.abs(vHit) > 0.4 ? -Math.sign(vHit) * Math.min(0.35, 0.15 * Math.abs(vHit)) : 0;
        this.thrEff = 0;
        if (this.carried && vHit > 0.6) this.slideVel = (this.slideVel || 0) + (vHit - 0.6) * 0.5;
        this.impact = Math.min(1, Math.abs(vHit) / 2.5);   // secousse de la caméra (cabine)
      } else {
        this.x = pose.x; this.z = pose.z; this.h = pose.h;
        this.engaged = new Set([...res.pockets.keys()]);
      }
    }

    // ressort amorti du contact (déplacement visuel le long de l'axe du chariot, en mètres)
    if (this.recoil || this.recoilV) {
      this.recoil = this.recoil || 0; this.recoilV = this.recoilV || 0;
      this.recoilV += (-130 * this.recoil - 15 * this.recoilV) * dt;
      this.recoil += this.recoilV * dt;
      if (Math.abs(this.recoil) < 1e-4 && Math.abs(this.recoilV) < 1e-3) { this.recoil = 0; this.recoilV = 0; }
    }
    this.followGround(world);
    if (this.fall) { this.syncMesh(); return; }
    // accélération longitudinale réelle (limitée : un choc est amorti par les pneus et le châssis)
    this.accLong = clamp((this.v - this.prevVForAcc) / dt, -15, 15);
    this.updateSway(dt);
    this.updateStability(dt, world);
    this.updateCarried(dt, world);
    this.syncMesh();
  }

  // Positionneur de fourches (3e levier) : écarte ou rapproche les deux fourches.
  // Les fourches ne traversent pas les blocs d'une palette ; régler l'écartement avec une charge
  // engagée ou portée est une faute (le positionneur ne sert pas à serrer la charge).
  updateSpread(dt, input, world) {
    const s = this.engineOn ? clamp(input.spread || 0, -1, 1) : 0;
    this.spreading = 0;
    if (Math.abs(s) < 0.05) return;
    const nX = clamp(this.forkX + s * SPEC.spreadRate * (input.fine ? 0.4 : 1) * dt, SPEC.forkXMin, SPEC.forkXMax);
    if (nX === this.forkX) return;
    const old = this.forkX;
    this.forkX = nX;
    if (world && !this.carried) {
      const res = this.collide({ x: this.x, z: this.z, h: this.h }, this.forkY, this.tilt, world);
      if (res.hits.some((h) => h.part.name === 'fork')) {
        this.forkX = old;
        this.emitBlocked('hint', 'Les fourches touchent un bloc de la palette : reculez pour les dégager avant de régler l\'écartement.');
        return;
      }
    }
    // palette sur les fourches : chaque fourche reste dans son ouverture, entre deux longerons (bois de 6 cm ;
    // fourche de 12 cm). Elle ne peut pas traverser un longeron ni sortir de la palette.
    if (this.carried) {
      const p = this.carried, L = this.carriedLocal || { lx: 0, dh: 0 }, st = p.stringers || PALLET.STRINGERS, gap = 0.03 + 0.06 - 0.002;
      const worst = (fx) => Math.min(...[-1, 1].map((sd) => { const c = (sd * fx - L.lx) * Math.cos(L.dh || 0); return Math.min(...st.map((sx) => Math.abs(c - sx))); }));
      const wNew = worst(nX), wOld = worst(old);
      if (wNew < gap && wNew < wOld) {
        this.forkX = old;
        this.spreading = 0;
        this.emitBlocked('hint', 'Les fourches touchent les longerons de la palette : l\'écartement ne change pas sous charge. Déposez la palette, reculez, puis réglez l\'écartement.');
        return;
      }
    }
    this.spreading = Math.sign(s);
    if (this.carried || (this.engaged && this.engaged.size)) {
      this.emitBlocked('spread_load', 'Écartement réglé sous charge : réglez l\'écartement à vide, avant d\'engager les fourches dans la palette.');
      this.spreading = Math.sign(s);
    }
  }

  updateMast(dt, input, world) {
    this.watchMiss();
    const lift = this.engineOn ? clamp(input.lift, -1, 1) : 0;
    const tiltIn = this.engineOn ? clamp(input.tilt, -1, 1) : 0;
    if (Math.abs(lift) > 0.05) this.liftHold += dt; else this.liftHold = 0;
    const ramp = input.analogLift ? 1 : clamp(0.25 + this.liftHold * 1.0, 0.25, 1);
    const fine = input.fine ? 0.3 : 1;
    const heavy = this.carried ? 1 - 0.4 * this.carried.mass / 2000 : 1;
    let dy = 0;
    if (lift > 0.05) dy = SPEC.liftUp * lift * ramp * fine * heavy * dt;
    else if (lift < -0.05) dy = SPEC.liftDown * lift * ramp * fine * dt;
    // Initiation (« index de hauteur ») : la levée ralentit près des hauteurs utiles (ouvertures de la
    // palette visée, dessus des lisses) ; this.liftTargets est fourni par l'application
    if (dy && this.liftTargets && this.liftTargets.length) {
      const near = Math.min(...this.liftTargets.map((h) => Math.abs(this.forkY - h)));
      if (near < 0.07) dy *= 0.3;
    }
    let dTilt = tiltIn * SPEC.tiltRate * (input.fine ? 0.4 : 1) * dt;
    this.updateSpread(dt, input, world);
    this.lifting = dy !== 0 ? Math.sign(dy) : 0;
    // Fourches au plus bas, mât incliné vers l'arrière : les pointes restent levées, la palette n'est
    // pas posée (elle suivrait le chariot en reculant). On le dit, sinon l'apprenant se croit bloqué.
    if (this.carried && this.forkY <= 0.002 && this.tilt > 0.01 && (dy < 0 || this.v < -0.05)) {
      this.emitBlocked('hint', 'La palette n\'est pas posée : le mât est incliné vers l\'arrière. Inclinez-le vers l\'avant (G) jusqu\'à l\'horizontale pour déposer la palette.');
    }
    if (dy === 0 && dTilt === 0) return;

    let nY = clamp(this.forkY + dy, 0, SPEC.maxFork);
    let nT = clamp(this.tilt + dTilt, SPEC.tiltMin, SPEC.tiltMax);
    if (nY === this.forkY && nT === this.tilt) { this.lifting = 0; return; }
    const pose = { x: this.x, z: this.z, h: this.h };

    // Prise d'une palette : les fourches remontent contre le plancher de la palette
    // (en levant, ou en inclinant vers l'arrière : les pointes soulèvent alors le plancher)
    if (!this.carried && (nY > this.forkY || nT > this.tilt)) {
      const cur = this.collide(pose, this.forkY, this.tilt, world);
      for (const [p, n] of cur.pockets) {
        const top = this.forkTopMaxUnder(nY, nT, worldToLocal(this.x, this.z, this.h, p.x, p.z).z - 0.5);
        if (top > p.baseY + PALLET.POCKET_TOP) {
          if (n < 2) continue;
          const ins = this.insertion(pose, p);
          if (ins < 0.85) {
            this.emitBlocked('bad_engage', 'Les fourches ne sont pas engagées à fond : avancez jusqu\'au dosseret.');
            return;
          }
          if (p.mass > capacityAt(nY) && !this.ignoreCapacity) {
            this.emitBlocked('overload', `La charge de ${p.mass} kg dépasse la capacité de ${capacityAt(nY)} kg. Déposez-la.`);
            return;
          }
          const l = worldToLocal(this.x, this.z, this.h, p.x, p.z);
          this.carried = p;
          p.carried = true;
          this.carriedLocal = { lx: l.x, lz: l.z, dh: angleDiffMod180(p.h, this.h) };
          this.liftRef = p.baseY;   // hauteur de repos de la palette (sol ou tablette)
          this.loadSlide = 0; this.slideVel = 0;
          this.emit('picked', { pallet: p, insertion: ins });
          break;
        }
      }
    }

    if (this.carried && nY > this.forkY && this.carried.mass > capacityAt(nY) && !this.ignoreCapacity) {
      nY = this.forkY;
      this.emitBlocked('overload', `La charge de ${this.carried.mass} kg dépasse la capacité de ${capacityAt(nY + 0.01)} kg au-delà de 3,0 m. Descendez-la.`);
      if (nT === this.tilt) return;
    }

    // Charge en appui sur un bord (fourches inclinées) : on indique comment la poser à plat
    if (this.carried && this.loadPivoting && dy < 0) {
      this.emitBlocked('hint', 'La palette touche par un bord : mettez les fourches à l\'horizontale pour la poser à plat.');
    }

    // Dépose : la charge touche une surface d'appui
    let placed = null;
    if (this.carried && (nY < this.forkY || nT !== this.tilt)) {
      const p = this.carried;
      const L = this.carriedLocal;
      // palette légèrement inclinée (≤ 3°) qui touche déjà l'appui par un bord : elle se pose à plat
      if (this.loadPivoting && nY < this.forkY && Math.abs(nT) <= DEPOSIT_TILT && this.placeOnSupport(world, nT)) return;
      const c = localToWorld(this.x, this.z, this.h, L.lx, L.lz + this.loadSlide);
      const obb = makeOBB(c.x, c.z, (p.w || PALLET.W) / 2, PALLET.D / 2, this.h + L.dh);
      const support = world.supportHeight(obb, p.baseY + PALLET.D / 2 * Math.abs(Math.sin(this.tilt)) + 0.02, p);
      // la palette est posée quand le point le plus haut des fourches sous elle est descendu
      // au niveau du plancher d'une palette à plat sur l'appui (sinon elle pivote sur un bord)
      const miss = world.rackBeamMiss ? world.rackBeamMiss(obb, support) : null;
      if (miss && this.forkTopMaxUnder(nY, nT, Math.max(LOAD_MIN_REL, L.lz - 0.5)) <= support + PALLET.POCKET_TOP + 0.002) {
        // une seule lisse sous la palette : elle n'est pas posée à plat. On la relâche : elle tombe où la
        // physique la mène (de travers sur la lisse, dans le palettier ou dans l'allée) et les fourches
        // restent libres de descendre. Une chute au sol compte comme une chute de charge.
        const note = miss === 'back'
          ? 'La palette repose seulement sur la lisse avant : elle est mal posée et peut tomber dans le palettier. Reculez pour retirer les fourches. La prochaine fois, avancez jusqu\'à ce que la palette soit au-dessus des deux lisses avant de descendre.'
          : 'La palette repose seulement sur la lisse du fond : elle est mal posée et peut tomber dans l\'allée. Reculez pour retirer les fourches. La prochaine fois, placez la palette au-dessus des deux lisses, sans trop l\'enfoncer.';
        // consigne courte (« À faire maintenant ») ; l'explication complète va dans la liste des messages
        this.blockNote = miss === 'back'
          ? 'La palette repose seulement sur la lisse avant. Reculez pour retirer les fourches.'
          : 'La palette repose seulement sur la lisse du fond. Reculez pour retirer les fourches.';
        this.blockNoteT = this.time;
        // explication complète dans la liste des messages, toujours (pas filtrée comme un simple conseil)
        this.lifting = 0; this.blockedMsgT = this.time;
        this.emit('hint', { text: note, force: true });
        this.releaseLoad(world, null, true);
      } else if (this.forkTopMaxUnder(nY, nT, Math.max(LOAD_MIN_REL, L.lz - 0.5)) <= support + PALLET.POCKET_TOP + 0.002) {
        p.baseY = support;
        p.carried = false;
        p.tilt = 0;
        p.x = c.x; p.z = c.z; p.h = this.h + L.dh;
        world.syncPallet(p);
        placed = p;
        this.carried = null;
        this.carriedLocal = null;
        this.loadSlide = 0; this.slideVel = 0; this.loadPivoting = false;
        this.engaged.add(p);
      }
    }

    const res = this.collide(pose, nY, nT, world);
    // palette engagée à fond : le mât ou le tablier qui l'effleure ne bloque pas la levée (la palette
    // s'appuie contre le dosseret, c'est normal) ; seules les fourches comptent pour cette palette
    const engagedNow = new Set([...this.engaged, ...res.pockets.keys()]);
    const hits = res.hits.filter(h => h.obs.kind !== 'cone' && !(h.obs.kind === 'pallet' && h.part.name !== 'fork' && engagedNow.has(h.obs.ref)));
    if (!hits.some((h) => h.obs.kind === 'rack')) this.mastRackT = null;
    if (hits.length) {
      if (placed) {
        // annule la dépose
        placed.carried = true;
        this.carried = placed;
        const l = worldToLocal(this.x, this.z, this.h, placed.x, placed.z);
        this.carriedLocal = { lx: l.x, lz: l.z, dh: angleDiffMod180(placed.h, this.h) };
        this.loadSlide = 0;
      }
      const o = hits[0].obs;
      const what = hits[0].part.name === 'load' ? 'La charge touche' : hits[0].part.name === 'fork' ? 'Les fourches touchent' : 'Le mât touche';
      if (o.kind === 'pallet' && hits[0].part.name === 'fork' && nT !== this.tilt && this.engaged.size === 0) {
        this.emitBlocked('mast_blocked', 'Fourches inclinées : mettez-les à l\'horizontale pour engager la palette.');
      } else if (o.kind === 'pallet' && engagedNow.has(o.ref)) {
        this.emitBlocked('mast_blocked', `${what} ${o.label}. Reculez de quelques centimètres, puis levez.`);
      } else {
        this.emitBlocked('mast_blocked', `${what} : ${o.label}.`);
      }
      // contact du mât ou des fourches avec le palettier pendant la levée, chariot arrêté : un seul
      // événement par contact (vitesse verticale réelle), pas un nouveau choc toutes les 1,5 s
      if (o.kind === 'rack' && Math.abs(dy) > 0 && this.mastRackT == null) {
        this.mastRackT = this.time;
        this.emit('collision', { obs: o, part: hits[0].part.name, speed: Math.abs(dy) / Math.max(dt, 1e-3), mast: true });
      }
      return;
    }
    this.forkY = nY;
    this.tilt = nT;
    this.engaged = new Set([...res.pockets.keys()]);
    if (placed) this.emit('placed', { pallet: placed });
  }

  // Hauteur du sol sous les roues : pente de la rampe, ou chute si une roue n'est plus appuyée
  followGround(world) {
    if (!world || !world.groundAt) return;
    const L = SPEC.wheelbase;
    const pts = [[-0.47, 0], [0.47, 0], [0, -L]].map(([lx, lz]) => localToWorld(this.x, this.z, this.h, lx, lz));
    // relief du plancher sous chaque roue (joints de carrelage, ondulations d'un sol usé)
    const g = pts.map((p) => world.groundAt(p.x, p.z) + (world.bumpAt ? world.bumpAt(p.x, p.z) : 0));
    const cur = this.y || 0;
    const drop = g.map((v) => cur - v);
    if (drop[0] > 0.4 || drop[1] > 0.4 || drop[2] > 0.4) {
      const front = Math.max(drop[0], drop[1]) > drop[2];
      this.startFall(front ? 1 : -1, Math.min(...g));
      return;
    }
    const gf = (g[0] + g[1]) / 2;
    const dy = gf - (this.y || 0);
    this.y = gf;
    this.slope = Math.atan2(gf - g[2], L);
    // dévers : une roue avant plus haute que l'autre fait pencher le chariot (le centre de gravité se
    // déplace vers le côté bas, ce qui réduit la stabilité latérale de ce côté)
    this.bank = Math.atan2(g[1] - g[0], 2 * 0.47);
    // vibration ressentie (cabine, charge) : variation rapide du niveau sous l'essieu avant
    this.vib = Math.min(1, (this.vib || 0) * 0.9 + Math.abs(dy) * 40);
  }

  // Silhouette de côté du chariot (repère du chariot : z avant, y haut), par tranches de 3 cm :
  // dessous et dessus de toutes les pièces visibles (roues, châssis, mât, fourches, protège-conducteur)
  sideProfile(extra = []) {
    const dz = 0.03, z0 = -2.6, n = Math.ceil(5.2 / dz);
    const lo = new Array(n).fill(Infinity), hi = new Array(n).fill(-Infinity);
    this.root.updateMatrixWorld(true);
    for (const e of extra) e.updateMatrixWorld(true);
    const inv = this.root.matrixWorld.clone().invert(), M = new THREE.Matrix4(), v = new THREE.Vector3();
    const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    const scan = (o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || !shown(o)) return;
      if (o.material && o.material.transparent) return;            // vitres, repères projetés au sol
      M.multiplyMatrices(inv, o.matrixWorld);
      const pos = o.geometry.attributes.position, ix = o.geometry.index;
      const P = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(M); P[2 * i] = v.y; P[2 * i + 1] = v.z; }
      const put = (z, y) => {
        const k = Math.floor((z - z0) / dz);
        if (k < 0 || k >= n) return;
        if (y < lo[k]) lo[k] = y;
        if (y > hi[k]) hi[k] = y;
      };
      // arêtes des triangles échantillonnées (une grande face n'a des sommets qu'à ses coins)
      const edge = (a, b) => {
        const ya = P[2 * a], za = P[2 * a + 1], yb = P[2 * b], zb = P[2 * b + 1];
        const m = Math.max(1, Math.ceil(Math.abs(zb - za) / (dz / 2)));
        for (let j = 0; j <= m; j++) put(za + (zb - za) * j / m, ya + (yb - ya) * j / m);
      };
      const nt = ix ? ix.count : pos.count;
      for (let t = 0; t + 2 < nt; t += 3) {
        const a = ix ? ix.getX(t) : t, b = ix ? ix.getX(t + 1) : t + 1, c = ix ? ix.getX(t + 2) : t + 2;
        edge(a, b); edge(b, c); edge(c, a);
      }
    };
    this.root.traverse(scan);
    for (const e of extra) e.traverse(scan);
    return { z0, dz, lo, hi };
  }

  // Perte d'appui au bord du quai (ou d'une plateforme) : le chariot devient un corps rigide qui
  // tombe et pivote sur l'arête réelle du décor (PlaneFall), dans le plan vertical de son axe.
  // La charge reste sur les fourches (son poids compte) pendant la chute ; elle les quitte une fois le
  // chariot immobile.
  startFall(dir, ground) {
    this.pitch = 0; this.roll = 0; this.rock = 0; this.recoil = 0; this.recoilV = 0; this.bank = 0;
    this.fall = { dir, vy: 0, ground, landed: false, frame: { x0: this.x, z0: this.z, ux: Math.sin(this.h), uz: Math.cos(this.h) } };
    this.syncMesh();
    this.updateCarried();
    this.fall.body = this.fallBody({ s: 0, y: this.y || 0, th: this.slope || 0 });
    this.emit('dock_fall', { dir, speed: Math.abs(this.v) });
  }

  // Corps rigide de la chute : silhouette, centre de gravité et inertie du chariot et de sa charge
  fallBody(pose) {
    const world = this.lastWorld, F = this.fall.frame, ground = this.fall.ground;
    const load = this.loadInfo();
    if (load) load.m = this.carried.mass;   // toute la charge pèse sur les fourches
    const mp = massProps(this.forkY, load, { tilt: this.tilt });
    let I = 0;
    for (const q of mp.parts) I += q.m * ((q.z - mp.zc) ** 2 + (q.h - mp.hc) ** 2 + 0.3 * 0.3);
    const body = new PlaneFall({
      prof: this.sideProfile(this.carried ? [this.carried.mesh] : []), cg: [mp.zc, mp.hc], mass: mp.m, inertia: I,
      pose, vs: this.v, wheels: [[0, 0.31], [-SPEC.wheelbase, 0.26]],
      terrain: () => {
        // grille fixe (1 cm) : l'arête du quai ne se déplace pas d'un pas à l'autre
        const ds = 0.01, c = Math.round(body.cs / ds) * ds;
        return world && world.fallSection ? world.fallSection(F.x0, F.z0, F.ux, F.uz, c - 4.5, c + 4.5, ds)
          : { s0: c - 4.5, ds, H: new Float32Array(900).fill(ground), rects: [] };
      },
    });
    return body;
  }

  updateFall(dt, world) {
    const f = this.fall, b = f.body;
    if (!f.landed) {
      b.step(dt);
      // choc : premier contact rapide (fourches ou mât qui touchent le sol de la cour, châssis sur l'arête)
      for (const sp of b.impacts) if (sp > 1 && !f.hit) { f.hit = true; this.emit('impact', { speed: sp * 1.5 }); }
      b.impacts.length = 0;
      const P = b.pose(), F = f.frame;
      this.x = F.x0 + F.ux * P.s; this.z = F.z0 + F.uz * P.s;
      this.y = P.y; this.slope = P.th;
      this.v = b.vs * Math.cos(P.th) + b.vy * Math.sin(P.th);
      this.syncMesh();
      if (b.asleep) {
        // chariot immobile : la charge quitte les fourches et tombe seule (palette posée sur le sol de la cour)
        f.landed = true; this.v = 0;
        if (!f.hit) { f.hit = true; this.emit('impact', { speed: 1 }); }
        if (this.carried && world) { this.updateCarried(); this.releaseLoad(world); }
      }
    }
    this.syncMesh();
    if (this.carried) this.updateCarried();
  }

  emitBlocked(type, text) {
    this.lifting = 0;
    if (this.time - this.blockedMsgT > 2.0) {
      this.blockedMsgT = this.time;
      this.emit(type, { text });
    }
  }

  // Charge sur les fourches : suit le chariot (y compris quand il bascule) et peut glisser
  updateCarried(dt = 0, world = null) {
    if (!this.carried) return;
    const p = this.carried, L = this.carriedLocal;
    this.updateLoadSlide(dt, world);
    if (p.unstable && dt > 0 && world) {
      this.updateUnstable(dt);
      if (p.unstable.drop) { p.unstable.drop = false; this.releaseLoad(world, p.unstable.push); return; }
    }
    const lz = L.lz + this.loadSlide;
    const c = localToWorld(this.x, this.z, this.h, L.lx, lz);
    p.x = c.x; p.z = c.z; p.h = this.h + L.dh;
    // La charge est posée SUR les fourches, dans le repère du tablier : elle suit exactement
    // la hauteur et l'inclinaison des fourches (le plancher reste au-dessus de l'acier).
    const cp = this.carriagePose();
    const rel = Math.max(LOAD_MIN_REL, lz - 0.5);   // distance talon des fourches → centre de la palette
    p.baseY = (this.y || 0) + cp.y + LOAD_Y * Math.cos(cp.tilt) + rel * Math.sin(cp.tilt);
    p.tilt = this.tilt * Math.cos(L.dh);
    if (world) this.lastWorld = world;
    const pivot = this.loadPivot(p, cp, rel, L);
    this.loadPivoting = !!pivot;
    // Le chariot recule, palette appuyée par un bord : elle reste sur son appui seulement si le cariste la
    // dépose (fourches à l'horizontale ou inclinées vers l'avant : les pointes sortent de la palette).
    // Mât incliné vers l'arrière, c'est le talon de la palette qui frotte au sol : les pointes la retiennent,
    // elle suit le chariot (jamais posée ni lâchée sans que le cariste la dépose).
    if (pivot && world && this.v < -0.02) {
      if (this.tilt <= DEPOSIT_TILT) {
        if (this.placeOnSupport(world, this.tilt) || this.placeOnSupport(world, this.tilt, true)) return;
        this.releaseLoad(world, null, true);
        return;
      }
      this.emitBlocked('hint', 'La palette frotte au sol : le mât est incliné vers l\'arrière. Levez un peu les fourches (R).');
    }
    // Charge qui dépasse le bout des fourches : quand son centre de gravité passe au-delà des pointes,
    // elle bascule (nez vers le bas) en pivotant sur l'arête des pointes, tout en continuant de glisser.
    if (this.tipFor !== p) { this.tipFor = p; this.loadPitch = 0; this.loadPitchVel = 0; }
    const tipTh = pivot ? 0 : this.updateLoadTip(dt, p, rel, cp);
    // transformation complète : repère du chariot (avec roulis / tangage) × tablier × position sur les fourches
    this.root.updateMatrixWorld(true);
    const carr = new THREE.Matrix4().compose(
      new THREE.Vector3(0, cp.y, cp.z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(-cp.tilt, 0, 0)),
      new THREE.Vector3(1, 1, 1));
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(L.lx, LOAD_Y, rel),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(p.swayP || 0, L.dh, (p.swayR || 0) + (this.lsway || 0), 'YXZ')),
      new THREE.Vector3(1, 1, 1));
    const build = (th) => {
      if (pivot) return new THREE.Matrix4().multiplyMatrices(this.bodyGroup.matrixWorld, pivot);
      const mm = new THREE.Matrix4().multiplyMatrices(this.bodyGroup.matrixWorld, carr);
      if (th > 0) {
        // rotation autour de l'arête des pointes (repère du tablier : dessus des fourches, bout des fourches)
        const P = new THREE.Vector3(0, SPEC.forkThick, this.tipEdgeZ ?? SPEC.forkLen);   // arête d'appui (dessus des fourches = dessous du plateau)
        mm.multiply(new THREE.Matrix4().makeTranslation(P.x, P.y, P.z))
          .multiply(new THREE.Matrix4().makeRotationX(th))
          .multiply(new THREE.Matrix4().makeTranslation(-P.x, -P.y, -P.z));
      }
      return mm.multiply(local);
    };
    let m = build(tipTh);
    // Le sol (ou la lisse) arrête la palette : elle ne passe jamais au travers. Coin le plus bas du dessous
    // de la palette ; s'il descend sous l'appui, la bascule s'arrête au contact (le nez touche le sol), puis,
    // au besoin, la palette est remontée sur l'appui.
    const W2 = (p.w || PALLET.W) / 2, D2 = PALLET.D / 2, v3 = new THREE.Vector3();
    const lowOf = (mm) => { let y = Infinity; for (const sx of [-1, 1]) for (const sz of [-1, 1]) y = Math.min(y, v3.set(sx * W2, 0, sz * D2).applyMatrix4(mm).y); return y; };
    const W0 = world || this.lastWorld;
    let low = lowOf(m);
    const sup = W0 && W0.supportHeight ? W0.supportHeight(makeOBB(p.x, p.z, W2, D2, p.h), Math.max(low, p.baseY) + 0.05, p) : (this.y || 0);
    if (low < sup - 0.002) {
      if (tipTh > 0) {
        let lo = 0, hi = tipTh;
        for (let k = 0; k < 12; k++) { const t = (lo + hi) / 2; if (lowOf(build(t)) >= sup) lo = t; else hi = t; }
        this.loadPitch = lo; this.loadPitchVel = 0;
        m = build(lo); low = lowOf(m);
        if (!this.floorHitT || this.time - this.floorHitT > 1.5) { this.floorHitT = this.time; this.emitBlocked('hint', 'La charge touche le sol : levez un peu les fourches (R) et inclinez le mât vers l\'arrière (T).'); }
      }
      if (low < sup - 0.002) m.premultiply(new THREE.Matrix4().makeTranslation(0, sup - low, 0));
    }
    const pos = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    m.decompose(pos, q, sc);
    p.mesh.position.copy(pos);
    p.mesh.quaternion.copy(q);
    // vitesses de la charge (pour la lâcher avec la bonne inertie)
    if (this.loadPrev && dt > 0) {
      this.loadVel.copy(pos).sub(this.loadPrev.pos).divideScalar(dt);
      const dq = q.clone().multiply(this.loadPrev.q.clone().invert());
      if (dq.w < 0) { dq.x = -dq.x; dq.y = -dq.y; dq.z = -dq.z; dq.w = -dq.w; }
      this.loadAngVel.set(dq.x, dq.y, dq.z).multiplyScalar(2 / dt);
    }
    this.loadPrev = { pos, q };
    // la charge quitte les fourches : renversement latéral, ou après avoir basculé sur les pointes
    // (nez au sol, ou arrière de la palette au-delà des pointes : plus aucun appui)
    const backPast = rel - PALLET.D / 2 > SPEC.forkLen - 0.02;
    let noseDown = false;
    if (tipTh > 0.02 && world) {
      const W = p.w || PALLET.W, Hh = p.height;
      for (const cx of [-W / 2, W / 2]) for (const cy of [0, Hh]) for (const cz of [-PALLET.D / 2, PALLET.D / 2]) {
        const c = new THREE.Vector3(cx, cy, cz).applyMatrix4(m);
        if (c.y <= world.surfaceBelow(c.x, c.z, c.y + 0.05, p) + 0.003) { noseDown = true; break; }
      }
    }
    if (world && (this.roll > 0.3 || backPast || noseDown || tipTh > 1.2)) this.releaseLoad(world);
  }

  // Points de contact du dessus des fourches (monde), tous les 10 cm du talon à la pointe, sur l'axe
  // de chaque fourche : une charge lâchée peut s'y appuyer ou y pivoter au lieu de passer au travers.
  forkContactPoints() {
    const cp = this.carriagePose();
    this.root.updateMatrixWorld(true);
    const M = new THREE.Matrix4().multiplyMatrices(this.bodyGroup.matrixWorld, new THREE.Matrix4().compose(
      new THREE.Vector3(0, cp.y, cp.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(-cp.tilt, 0, 0)), new THREE.Vector3(1, 1, 1)));
    const pts = [];
    for (const sx of [-this.forkX, this.forkX]) {
      for (let d = 0; d <= SPEC.forkLen + 1e-6; d += 0.1) {
        const pt = new THREE.Vector3(sx, SPEC.forkThick, d).applyMatrix4(M);
        pt.pocket = PALLET.POCKET_TOP;   // la fourche touche le dessous du plateau, dans l'ouverture de la palette
        pts.push(pt);
      }
    }
    return pts;
  }

  // Balancement du chariot sous l'effet des accélérations (freinage, départ, inversion du sens) :
  //  - tangage du châssis sur ses pneus : ressort amorti, moment = masse totale × accélération × hauteur
  //    du centre de gravité combiné ;
  //  - flexion du mât (porte-à-faux) : moment = masse portée × accélération × hauteur de la charge.
  //    Plus la charge est haute et lourde, plus le mât fléchit et plus il oscille lentement après l'arrêt.
  updateSway(dt) {
    if (!dt) return;
    const aF = clamp(-(this.accLong || 0), -8, 8);             // > 0 : inertie vers l'avant (freinage, départ en marche arrière)
    const mp = this.mp, M = mp ? mp.m : SPEC.emptyMass + PHYS.carriage.m, hc = mp ? mp.hc : PHYS.truck.h;
    // pas de suspension : pneus pleins très rigides, amortissement critique (aucune oscillation visible)
    const Kc = 8.0e6, Jc = M * (0.36 + hc * hc), Cc = 2 * 1.0 * Math.sqrt(Kc * Jc);
    this.rockVel += (M * aF * hc - Kc * this.rock - Cc * this.rockVel) / Jc * dt;
    this.rock = clamp(this.rock + this.rockVel * dt, -0.006, 0.006);
    const li = this.carried;
    const mL = (li ? li.mass : 0) + PHYS.carriage.m;
    const hM = Math.max(0.3, this.forkY + (li ? (li.height > 0.25 ? 0.15 + (li.height - 0.15) * 0.5 : 0.075) : PHYS.carriage.dh));
    // flexion du mât : rigide et bien amortie (léger mouvement de la charge, sans rebond)
    const Km = 1.2e6, Jm = mL * hM * hM + 60, Cm = 2 * 0.7 * Math.sqrt(Km * Jm);
    const acc = (mL * aF * hM - Km * this.sway - Cm * this.swayVel) / Jm;
    this.swayAcc = acc;
    this.swayVel += acc * dt;
    this.sway = clamp(this.sway + this.swayVel * dt, -0.025, 0.025);
    // balancement latéral en virage : la force centrifuge penche la charge vers l'extérieur du virage,
    // d'autant plus qu'elle est haute ; elle se balance encore un peu à la sortie du virage
    const aL = clamp(this.latAccSigned || 0, -6, 6);
    const target = li ? (aL / PHYS.g) * (0.03 + 0.02 * hM) : 0;
    const wL = 6, zL = 0.3;
    this.lswayVel = (this.lswayVel || 0) + (wL * wL * (target - (this.lsway || 0)) - 2 * zL * wL * (this.lswayVel || 0)) * dt;
    this.lsway = clamp((this.lsway || 0) + this.lswayVel * dt, -0.06, 0.06);
  }

  // Basculement de la charge sur l'arête des pointes des fourches. Retourne l'angle (rad, nez vers le bas).
  // Moment de la gravité (et de l'inertie au freinage) autour de l'arête ÷ moment d'inertie de la
  // charge autour de cette arête (théorème de Huygens) : θ'' = (g·z' + a·y') ÷ (I_cdg/m + r²).
  updateLoadTip(dt, p, rel, cp) {
    if (!dt) return this.loadPitch || 0;
    const comY = p.height > 0.25 ? 0.15 + (p.height - 0.15) * 0.5 : 0.075;
    // arête de pivot : l'appui le plus avancé sous la palette (bout des fourches, ou avant de la palette
    // si elle ne dépasse pas les pointes)
    const pz = Math.min(SPEC.forkLen, rel + PALLET.D / 2);
    this.tipEdgeZ = pz;
    const rx = rel - pz;                         // centre de gravité au-delà de l'arête (> 0) ou en deçà (< 0)
    const ry = comY - PALLET.POCKET_TOP;          // hauteur du centre de gravité au-dessus de l'arête (dessous du plateau)
    let th = this.loadPitch || 0, w = this.loadPitchVel || 0;
    const psi = th - cp.tilt + (this.pitch || 0) + (this.rock || 0) - (this.slope || 0);   // inclinaison réelle, nez vers le bas
    const zArm = rx * Math.cos(psi) + ry * Math.sin(psi);                 // bras de levier horizontal
    const yArm = ry * Math.cos(psi) - rx * Math.sin(psi);                 // hauteur du centre de gravité au-dessus de l'arête
    // inertie ressentie par la charge : décélération du chariot + balancement du mât à la hauteur de la charge
    const hLoad = this.forkY + comY;
    const aF = clamp(-(this.accLong || 0) - hLoad * (this.swayAcc || 0), -15, 15);
    const D = PALLET.D, H = Math.max(0.15, p.height || 0.15);
    const Ipiv = (D * D + H * H) / 12 + rx * rx + ry * ry;
    // moment du poids (retient la charge si son centre de gravité est en deçà de l'arête) + moment de
    // l'inertie à la hauteur du centre de gravité (la pousse vers l'avant) : si la somme est positive, elle pivote
    const torque = PHYS.g * zArm + aF * yArm;
    if (th <= 0 && torque <= 0) { this.loadPitch = 0; this.loadPitchVel = 0; return 0; }
    w += torque / Ipiv * dt;
    th += w * dt;
    if (th <= 0) { th = 0; w = 0; }              // la charge revient à plat sur les fourches
    this.loadPitch = th; this.loadPitchVel = w;
    return th;
  }

  // Fourches inclinées près de l'appui : la palette touche d'abord par un bord (côté mât si
  // inclinées vers l'arrière, côté pointes si vers l'avant) et pivote sur ce bord en restant
  // appuyée sur les fourches, au lieu de s'enfoncer dans le sol. Retourne la matrice (repère
  // du châssis) de la palette dans ce cas, sinon null.
  loadPivot(p, cp, rel, L) {
    const world = this.lastWorld;
    const v = cp.tilt;
    if (!world || Math.abs(v) < 1e-4) return null;
    const c = localToWorld(this.x, this.z, this.h, L.lx, L.lz + this.loadSlide);
    const half = PALLET.D / 2;
    const support = world.supportHeight(makeOBB(c.x, c.z, (p.w || PALLET.W) / 2, half, this.h + L.dh), p.baseY + half * Math.abs(Math.sin(v)) + 0.02, p);
    const gy = this.y || 0;
    const low = v > 0 ? -1 : 1;                       // bord le plus bas : côté mât (-1) ou côté pointes (+1)
    const lowestY = p.baseY + low * half * Math.sin(v);
    if (lowestY >= support) return null;
    // point d'appui sur les fourches : l'extrémité opposée des fourches sous la palette
    const dPin = rel + low * half;
    const dC = clamp(rel - low * half, 0, SPEC.forkLen);
    const yC = this.forkTopAt(this.forkY, this.tilt, dC) - PALLET.POCKET_TOP;   // dessous de la palette au contact
    const phi = Math.atan2((yC - support) * -low, Math.abs(dC - dPin));        // inclinaison de la palette (même sens que v)
    if (Math.sign(phi) !== Math.sign(v)) return null;
    const zPin = cp.z + dPin * Math.cos(v);
    const zc = zPin - low * half * Math.cos(phi);
    const yc = support - gy - low * half * Math.sin(phi);
    p.baseY = Math.max(support, p.baseY);
    return new THREE.Matrix4().compose(
      new THREE.Vector3(L.lx, yc, zc),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(-phi + (p.swayP || 0), L.dh, (p.swayR || 0) + (this.lsway || 0), 'YXZ')),
      new THREE.Vector3(1, 1, 1));
  }

  // Glissement de la palette sur les fourches (frottement de Coulomb)
  updateLoadSlide(dt, world = null) {
    if (!dt || !this.carried) return;
    const g = PHYS.g, mu = PHYS.muLoad;
    const t = this.tilt - (this.sway || 0) - (this.rock || 0);   // > 0 = inclinaison arrière (retient la charge)
    const L = this.carried, hl = this.forkY + (L.height > 0.25 ? 0.15 + (L.height - 0.15) * 0.5 : 0.075);
    const aF = clamp(-this.accLong - hl * (this.swayAcc || 0), -15, 15);    // inertie qui pousse la charge vers l'avant
    const drive = aF * Math.cos(t) + g * Math.sin(this.pitch - (this.slope || 0) - t + (this.loadPitch || 0));
    const grip = mu * g * Math.cos(t);
    if (this.slideVel <= 0 && this.loadSlide <= 0 && drive <= grip) { this.slideVel = 0; this.loadSlide = 0; return; }
    let acc = drive - Math.sign(this.slideVel || 1) * grip * 0.9;
    this.slideVel += acc * dt;
    if (this.slideVel < 0 && this.loadSlide <= 0) this.slideVel = 0;
    const prev = this.loadSlide;
    this.loadSlide = Math.max(0, this.loadSlide + this.slideVel * dt);
    // la charge qui glisse vers l'avant bute sur ce qui est devant elle (lisse, montant, mur, autre palette) :
    // elle s'arrête au contact, elle ne passe jamais au travers (demande 87)
    if (world && this.loadSlide > prev && this.loadHits(world)) { this.loadSlide = prev; this.slideVel = 0; }
    if (this.slideVel > 0.4 && !this.slideWarned) { this.slideWarned = true; this.emit('load_slide', {}); }
  }

  // Vrai si la charge portée (à sa place sur les fourches, glissement compris) touche un obstacle fixe
  // ou une autre palette. Même règle que collide() : un appui sous la charge n'est pas un choc.
  loadHits(world) {
    const ld = this.parts({ x: this.x, z: this.z, h: this.h }, this.forkY, this.tilt).find((q) => q.name === 'load');
    if (!ld) return false;
    for (const o of world.getObstacles(this.carried)) {
      if (o.kind === 'pedestrian' || o.kind === 'cone') continue;
      if (!yOverlap(ld.y0, ld.y1, o.y0, o.y1) || o.y1 <= this.carried.baseY + 0.01) continue;
      if (obbOverlap(ld.obb, o.obb)) return true;
    }
    return false;
  }

  // Charge instable (empilage haut, non filmé) : oscille et tombe si l'accélération latérale
  // (virage) ou longitudinale (freinage, accélération brusque) dépasse sa tenue.
  updateUnstable(dt) {
    const p = this.carried, U = p.unstable;
    const lat = (this.latAccSigned || 0) / U.lat;
    const lon = (this.accLong || 0) / U.lon;
    const k = Math.min(1, dt * 6);
    p.swayR = (p.swayR || 0) + (Math.max(-1.6, Math.min(1.6, lat)) * 0.045 - (p.swayR || 0)) * k;
    p.swayP = (p.swayP || 0) + (Math.max(-1.6, Math.min(1.6, -lon)) * 0.04 - (p.swayP || 0)) * k;
    const s = Math.max(Math.abs(lat), Math.abs(lon));
    this.unstableLevel = s;
    if (s > 0.7) this.emit('load_wobble', { s });
    U.over = s > 1 ? U.over + dt : Math.max(0, U.over - dt * 0.6);
    if (U.over > 0.35) {
      const right = new THREE.Vector3(-Math.cos(this.h), 0, Math.sin(this.h));
      const fwd = new THREE.Vector3(Math.sin(this.h), 0, Math.cos(this.h));
      U.push = Math.abs(lat) >= Math.abs(lon) ? right.multiplyScalar(-Math.sign(lat) * 0.9) : fwd.multiplyScalar(Math.sign(-lon || 1) * 0.9);
      U.drop = true;
    }
  }

  // quiet : palette relâchée sur une seule lisse ; la chute n'est notée que si elle finit au sol (watchMiss)
  // Dépose d'une palette qui touche son appui par un bord, fourches un peu inclinées : elle se pose à plat
  // à l'endroit où elle est sur les fourches (glissement compris) ; les fourches descendent juste sous le
  // plancher de la palette pour rester libres. Refusée si les fourches toucheraient alors quelque chose.
  placeOnSupport(world, tilt, force = false) {
    const p = this.carried, L = this.carriedLocal;
    if (!p || !world) return false;
    const lz = L.lz + this.loadSlide, rel = Math.max(LOAD_MIN_REL, lz - 0.5);
    const c = localToWorld(this.x, this.z, this.h, L.lx, lz);
    const support = world.supportHeight(makeOBB(c.x, c.z, (p.w || PALLET.W) / 2, PALLET.D / 2, this.h + L.dh), p.baseY + PALLET.D / 2 * Math.abs(Math.sin(tilt)) + 0.05, p);
    const want = support + PALLET.POCKET_TOP - 0.004;
    let y = this.forkY;
    if (!force) for (let k = 0; k < 3; k++) { const ex = this.forkTopMaxUnder(y, tilt, rel) - want; if (ex > 0) y = Math.max(0, y - ex); }
    // force : le chariot recule, la palette reste sur l'appui même si les fourches touchent encore son plancher
    if (!force && this.forkTopMaxUnder(y, tilt, rel) > support + PALLET.POCKET_TOP + 0.002) return false;
    const saved = { x: p.x, z: p.z, h: p.h, baseY: p.baseY, tilt: p.tilt };
    p.baseY = support; p.carried = false; p.tilt = 0;
    p.x = c.x; p.z = c.z; p.h = this.h + L.dh;
    world.syncPallet(p);
    const res = this.collide({ x: this.x, z: this.z, h: this.h }, y, tilt, world);
    const hits = res.hits.filter((h) => h.obs.kind !== 'cone' && !(h.obs.kind === 'pallet' && h.obs.ref === p && (force || h.part.name !== 'fork')));
    if (hits.length) {
      Object.assign(p, saved); p.carried = true;
      world.syncPallet(p);
      return false;
    }
    this.carried = null; this.carriedLocal = null;
    this.loadSlide = 0; this.slideVel = 0; this.loadPivoting = false;
    this.loadPitch = 0; this.loadPitchVel = 0; this.tipFor = null; this.loadPrev = null;
    this.forkY = y; this.tilt = tilt;
    this.engaged = new Set([p, ...res.pockets.keys()]);
    this.emit('placed', { pallet: p });
    return true;
  }

  // Posture du cariste (vue extérieure). Au neutre, à l'arrêt : tête immobile, regard devant. Il ne bouge que
  // pour une raison visible, sans sortir du gabarit du chariot (la ceinture le retient) :
  // - pendant la levée d'une charge au-dessus des yeux : penché du côté choisi (peekSide), il suit la
  //   palette des yeux jusqu'à la bonne hauteur (et 1,5 s après) ;
  // - en virage, en roulant : penché du côté intérieur, tant que le volant est tourné ;
  // - en roulant avec une charge qui cache la vue (dessus au-dessus des épaules) : penché d'un côté pour voir devant ;
  // - le chariot passe près d'un objet (this.glance, calculé par l'application) : coup d'œil d'environ 1 s
  //   de ce côté, puis retour.
  // Retourne { lean, yaw, mode } : lean > 0 = penché à gauche ; yaw > 0 = tête tournée à gauche.
  updatePosture(dt, loadHigh) {
    const P = this.posture || (this.posture = { mode: '', t: 0, lean: 0, yaw: 0, liftT: 0, bLean: 0, bYaw: 0 });
    const v = this.v || 0, st = this.steer || 0, side = this.peekSide || 1;
    if (Math.abs(this.lifting || 0) > 0.05) P.liftT = 1.5; else P.liftT = Math.max(0, P.liftT - dt);
    const ld = this.carried, gy = this.y || 0;
    const blocks = !!ld && (ld.baseY || 0) + (ld.height || 0.15) > gy + 1.55;
    let mode = '';
    if (this.lookAmt > 0.3 || this.tipping) mode = '';
    else if (loadHigh && Math.abs(v) < 0.4 && P.liftT > 0) mode = 'lift';
    else if (v > 0.3 && Math.abs(st) > 0.35) mode = 'turn';
    else if (v > 0.3 && blocks) mode = 'load';
    if (mode !== P.mode) { P.mode = mode; P.t = 0; }
    P.t += dt;
    let lean = 0, yaw = 0;
    if (mode === 'lift') { lean = 0.42 * side; yaw = 0.3 * side; }
    else if (mode === 'turn') { const s = Math.sign(st); lean = 0.25 * s; yaw = 0.45 * s; }
    else if (mode === 'load') { lean = 0.22 * side; yaw = 0.15 * side; }
    const k = Math.min(1, dt * 3);
    P.bLean += (lean - P.bLean) * k;
    P.bYaw += (yaw - P.bYaw) * k;
    // coup d'œil : déjà adouci (montée et retour en 0,3 s), il remplace la posture de base pendant ≈ 1 s
    const g = this.lookAmt > 0.3 || this.tipping ? 0 : clamp(this.glance || 0, -1, 1), ag = Math.abs(g);
    P.lean = P.bLean * (1 - ag) + 0.32 * g;
    P.yaw = P.bYaw * (1 - ag) + 0.6 * g;
    return P;
  }

  releaseLoad(world, push = null, quiet = false) {
    const p = this.carried;
    if (!p) return;
    p.swayR = 0; p.swayP = 0; this.unstableLevel = 0;
    if (push) this.loadVel.add(push);
    const comY = p.height > 0.25 ? 0.15 + (p.height - 0.15) * 0.5 : 0.075;
    const com = new THREE.Vector3(0, comY, 0);
    const body = new RigidBox({
      mass: p.mass,
      size: new THREE.Vector3(p.w || PALLET.W, p.height, PALLET.D),
      com,
      position: com.clone().applyQuaternion(p.mesh.quaternion).add(p.mesh.position),
      quaternion: p.mesh.quaternion,
      velocity: this.loadVel.clone().add(new THREE.Vector3(Math.sin(this.h), 0, Math.cos(this.h)).multiplyScalar(this.slideVel)),
      angularVelocity: this.loadAngVel.clone(),
    });
    this.carried = null; this.carriedLocal = null; p.carried = false;
    this.loadSlide = 0; this.slideVel = 0; this.loadPrev = null; this.loadPivoting = false;
    this.loadPitch = 0; this.loadPitchVel = 0; this.tipFor = null;
    this.engaged = new Set();
    body.pointObstacles = () => this.forkContactPoints();
    world.addFalling(p, body);
    if (quiet) this.missDrop = { p, h: p.baseY };
    else this.emit('load_fall', { pallet: p, height: p.baseY });
  }

  // palette relâchée sur une seule lisse : si elle finit au sol, c'est une chute de charge
  watchMiss() {
    const m = this.missDrop;
    if (!m || m.p.falling) return;
    this.missDrop = null;
    if (m.p.fallen && m.p.baseY < 0.3) this.emit('load_fall', { pallet: m.p, height: m.h });
  }

  // Centre de gravité de la charge dans le repère du chariot : position sur les fourches (glissement
  // compris), hauteur, décalage latéral, et déplacement dû à l'inclinaison et à la flexion du mât
  // (une charge haute inclinée vers l'avant avance devant l'essieu).
  loadInfo() {
    if (!this.carried) return null;
    const p = this.carried, L = this.carriedLocal;
    const comY = p.height > 0.25 ? 0.15 + (p.height - 0.15) * 0.5 : 0.075;
    const cp = this.carriagePose();
    const rel = Math.max(LOAD_MIN_REL, L.lz + this.loadSlide - 0.5);   // distance talon des fourches → centre de la palette
    const Y = LOAD_Y + comY, c = Math.cos(cp.tilt), s = Math.sin(cp.tilt);
    // transfert de masse : tant que la palette repose sur son appui, son poids reste sur l'appui ; il passe
    // progressivement sur le chariot pendant les 3 premiers centimètres de levée (on le voit au tableau de bord)
    const lifted = this.liftRef == null ? 1 : clamp(((p.baseY || 0) - this.liftRef) / 0.03, 0, 1);
    return { m: p.mass * lifted, h: cp.y + Y * c + rel * s, z: cp.z - Y * s + rel * c, x: L.lx || 0 };
  }

  // Géométrie du renversement latéral, à partir des sommets réels du modèle (cariste exclu) :
  // - pivot : point d'appui au sol le plus à l'extérieur du côté de la chute (roue braquée comprise)
  // - groundRoll : angle auquel la première pièce (protège-conducteur, roue…) touche le sol
  tipGeometry(side) {
    const sgn = side > 0 ? -1 : 1;                 // côté de la chute : -x si side > 0
    this.root.updateMatrixWorld(true);
    const inv = this.bodyGroup.matrixWorld.clone().invert();
    const rel = new THREE.Matrix4(), v = new THREE.Vector3();
    const pts = [];
    this.bodyGroup.traverseVisible((o) => {
      if (!o.isMesh || !o.geometry.attributes.position) return;
      for (let p = o; p && p !== this.bodyGroup; p = p.parent) if (p === this.driver) return;
      rel.multiplyMatrices(inv, o.matrixWorld);
      const pos = o.geometry.attributes.position;
      const step = Math.max(1, Math.floor(pos.count / 400));
      for (let i = 0; i < pos.count; i += step) {
        v.fromBufferAttribute(pos, i).applyMatrix4(rel);
        pts.push(v.x * sgn, v.y);                    // (écart latéral vers la chute, hauteur)
      }
    });
    let lat = SPEC.bodyHalfW;
    for (let i = 0; i < pts.length; i += 2) if (pts[i + 1] < 0.06) lat = Math.max(lat, pts[i]);
    let groundRoll = 1.5;
    for (let i = 0; i < pts.length; i += 2) {
      const u = pts[i] - lat, h = pts[i + 1];
      if (u > 0.005 && h > 0.06) groundRoll = Math.min(groundRoll, Math.atan2(h, u));
    }
    return { ex: lat * sgn, groundRoll: clamp(groundRoll, 0.5, 1.5) };
  }

  // Stabilité et basculements calculés à partir du centre de gravité combiné (voir physics.js)
  updateStability(dt, world) {
    const mp = this.mp = massProps(this.forkY, this.loadInfo(), { tilt: this.tilt - (this.sway || 0) });
    // centrifuge (≈ v²/R) + composante de la pesanteur due au dévers du sol
    const aLat = this.v * this.yawRate + PHYS.g * Math.sin(this.bank || 0);
    // limite du côté vers lequel le chariot pencherait (une charge décalée rend ce côté moins stable)
    const sideNow = aLat >= 0 ? 1 : -1;
    const dSide = (sd) => Math.max(0.02, sd > 0 ? mp.dMinus : mp.dPlus);
    // essieu arrière en butée : distance au côté roue avant – roue arrière, diminuée du déplacement
    // du centre de gravité pendant la première inclinaison (jusqu'à la butée)
    const stop = PHYS.axleStop;
    const dQuad = (sd) => Math.max(0.02, (sd > 0 ? mp.qMinus : mp.qPlus) - mp.hc * Math.sin(stop));
    this.aLatLimit = mp.aLatFor(this.roll > 0 ? this.tipSide : sideNow);          // une roue avant se soulève
    this.aTipLimit = PHYS.g * dQuad(this.roll > 0 ? this.tipSide : sideNow) / mp.hc;   // renversement
    this.latAcc = Math.abs(aLat);
    this.latAccSigned = aLat;
    const aFwd = clamp(-this.accLong * Math.sign(this.v || 1) * Math.sign(this.v || 1), -15, 15);
    const aF = -this.accLong - PHYS.g * Math.sin(this.slope || 0); // inertie + pente (nez vers le bas)
    this.fwdRatio = forwardTipRatio(mp, aF);
    this.aFwd = aF;
    // jauge : 100 % = renversement ; une roue avant se soulève déjà vers aLatLimit / aTipLimit
    this.liftRatio = this.latAcc / this.aLatLimit;
    this.stability = Math.max(this.latAcc / this.aTipLimit, this.fwdRatio);
    // pour les règles et les alertes : basculement latéral (virage) et vers l'avant (freinage) séparés ;
    // l'impulsion d'un choc (≈ 0,6 s) n'est pas un freinage brusque
    this.latRatio = this.latAcc / this.aTipLimit;
    this.fwdRatioRule = this.time - (this.hitT ?? -9) < 0.6 ? 0 : this.fwdRatio;

    // --- basculement latéral (autour d'un côté du triangle de stabilité)
    if (this.pitch <= 0 && !this.noTip) {
      if (this.roll <= 0) {
        const side = aLat >= 0 ? 1 : -1;     // virage à gauche -> bascule à droite
        if (pivotAccel(0, dSide(side), mp.hc, Math.abs(aLat)) > 0) {
          this.tipSide = side;
          const tg = this.tipGeometry(side);
          const ex = tg.ex;
          this.groundRoll = tg.groundRoll;
          this.rollGroup.position.set(ex, 0, 0);
          this.bodyGroup.position.set(-ex, 0, 0);
          this.roll = 1e-4; this.rollVel = 0;
        }
      }
      if (this.roll > 0) {
        const a = aLat * this.tipSide;
        // 1) inclinaison sur le triangle (essieu libre), jusqu'à la butée de l'essieu arrière ;
        // 2) au-delà : bascule autour du côté roue avant – roue arrière (quadrilatère)
        const acc1 = pivotAccel(Math.min(this.roll, stop), dSide(this.tipSide), mp.hc, a);
        let acc;
        if (this.roll < stop) acc = acc1;
        else {
          const acc2 = pivotAccel(this.roll - stop, dQuad(this.tipSide), mp.hc, a);
          if (this.roll <= stop + 1e-4 && acc2 <= 0 && this.rollVel <= 0) {
            // appuyé sur la butée : il y reste tant que la force centrifuge le tient penché, sinon il revient
            acc = acc1 > 0 ? 0 : acc1;
            if (acc1 > 0) this.rollVel = 0;
          } else acc = acc2;
        }
        const before = this.roll;
        this.rollVel += acc * dt;
        this.roll += this.rollVel * dt;
        // arrivée sur la butée : la roue arrière extérieure et les pneus amortissent le choc
        if (before < stop && this.roll >= stop && this.rollVel > 0) {
          const acc2 = pivotAccel(0, dQuad(this.tipSide), mp.hc, a);
          this.rollVel *= 0.35;
          if (acc2 <= 0 && this.rollVel < 0.25) { this.roll = stop; this.rollVel = 0; }
        }
        const ground = this.groundRoll ?? 1.42;   // angle où une pièce touche le sol
        if (this.roll >= ground) {
          this.roll = ground;
          if (Math.abs(this.rollVel) > 0.3) this.emit('impact', { speed: this.rollVel * 2.2 });
          this.rollVel = Math.abs(this.rollVel) > 0.4 ? -0.2 * this.rollVel : 0;
        }
        if (this.roll <= 0) {
          if (this.rollVel < -0.4) this.emit('impact', { speed: -this.rollVel * 0.5 });
          this.roll = 0; this.rollVel = 0; this.liftWarned = false;
          this.rollGroup.position.set(0, 0, 0); this.bodyGroup.position.set(0, 0, 0);
        }
        if (this.roll > 0.025 && !this.liftWarned) { this.liftWarned = true; this.emit('wheel_lift', { roll: this.roll }); }
        const noReturn = stop + Math.atan2(dQuad(this.tipSide), mp.hc);
        if (!this.tipping && this.roll > noReturn) {
          this.tipping = true;
          this.emit('tip', { side: this.tipSide, speed: Math.abs(this.v), aLat: this.latAcc, aLim: this.aLatLimit });
          if (!this.belt) this.ejectDriver('side');
        }
      }
    }

    // --- basculement vers l'avant (autour de l'essieu avant)
    if (this.roll <= 0) {
      const d = -mp.zc;   // distance du CdG derrière l'essieu avant (> 0 = stable)
      // limite : les pointes des fourches ou le dessous de la charge touchent le sol
      const pts = [[this.forkY, SPEC.forkHeelZ + SPEC.forkLen]];
      if (this.carried) pts.push([Math.max(0, this.carried.baseY), this.carriedLocal.lz + this.loadSlide + PALLET.D / 2]);
      let maxPitch = 0.6;
      for (const [y, z] of pts) maxPitch = Math.min(maxPitch, Math.atan2(Math.max(0, y), z));
      const acc = pivotAccel(this.pitch, d, mp.hc, aF);
      if (this.pitch > 0 || acc > 0) {
        this.pitchVel += acc * dt;
        this.pitch += this.pitchVel * dt;
        if (this.pitch >= maxPitch) {
          if (this.pitchVel > 0.3) this.emit('impact', { speed: this.pitchVel * 1.5 });
          this.pitch = maxPitch; this.pitchVel = Math.min(0, this.pitchVel);
        }
        if (this.pitch <= 0) {
          if (this.pitchVel < -0.4) this.emit('impact', { speed: -this.pitchVel });
          this.pitch = 0; this.pitchVel = 0; this.fwdWarned = false;
        }
        if (this.pitch > 0.03 && !this.fwdWarned) { this.fwdWarned = true; this.emit('forward_tip', { pitch: this.pitch }); }
      }
    }
  }

  get speedKmh() { return Math.abs(this.v) * 3.6; }
  get refPoint() { return localToWorld(this.x, this.z, this.h, 0, -0.7); }
}
