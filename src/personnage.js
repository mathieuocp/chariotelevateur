// ---------------------------------------------------------------------------
// Personnage commun des formations du Pavillon de l'Avenir (chariot élévateur, pont roulant, chargeur sur
// roues, camion-grue). Fichier copié TEL QUEL dans chaque dépôt (src/personnage.js) et dans
// chariotelevateur/partage/ : le modifier seulement au chariot, puis le recopier partout (demande 214).
// Dépend seulement de three.js. Galerie : chariotelevateur/partage/galerie.html.
//
// Contenu :
//  - makeHardHat(r, couleur) : casque de sécurité de type casquette (CSA Z94.1), centré sur la tête.
//  - addFace(tete, r) : yeux, sourcils, nez, bouche sur une tête sphérique de rayon r.
//  - makeHead(r, options) : tête complète (peau, oreilles, visage, casque), pour les conducteurs assis.
//  - makeTorse(gilet) : buste avec veste haute visibilité (bandes réfléchissantes).
//  - matPerso(cle) : matériaux partagés (peau, chemise, pantalon, bottes).
//  - ROLES : couleurs de la veste et du casque par métier.
//  - class Personnage : personnage debout articulé (hanches, genoux, épaules, coudes, cou), marche,
//    poses (télécommande, signal), main vers un point (atteindre), chute rigide dans le sens de la poussée.
//
// Repère : origine aux pieds, +y vers le haut, le personnage regarde vers +z. Unités : mètres.
// Tête : centre à 1,64 m, rayon 0,12 m (proportions « bonhomme » : tête un peu forte, lisible de loin).
// ---------------------------------------------------------------------------
import * as THREE from 'three';

// Couleurs par métier. La couleur du casque varie selon l'employeur : ces choix servent à reconnaître les rôles.
export const ROLES = {
  pieton: { gilet: 0xff7a00, casque: 0xffffff },
  travailleur: { gilet: 0xff7a00, casque: 0xf2b705 },
  cariste: { gilet: 0xff7a00, casque: 0xffffff },
  conducteur: { gilet: 0xff7a00, casque: 0xffffff },
  operateur: { gilet: 0xf2b705, casque: 0xffffff },
  signaleur: { gilet: 0xc8e62e, casque: 0xff7a00 },
  superviseur: { gilet: 0xc8e62e, casque: 0xffffff },
};

const COUL = { peau: 0xd9a37a, peauFonce: 0xc98f66, chemise: 0x34495e, pantalon: 0x22313f, botte: 0x2a1d12, sombre: 0x1d1f22, levre: 0x8a3a2e, suspension: 0x24272c, molette: 0x3a3f46 };

// ---------------------------------------------------------------- matériaux partagés (un par couleur)
const MATS = new Map();
function mat(key, color, o = {}) {
  if (!MATS.has(key)) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o });
    m.userData.perso = true;      // partagé : les traitements de rendu d'une machine ne doivent pas le modifier
    MATS.set(key, m);
  }
  return MATS.get(key);
}
export function matPerso(cle) {
  const c = COUL[cle];
  if (c == null) throw new Error('matPerso : ' + cle);
  return mat('p-' + cle, c, { roughness: cle === 'peau' ? 0.75 : 0.8 });
}

// ---------------------------------------------------------------- casque de sécurité
// Casque de type casquette, le plus courant au Québec (CSA Z94.1, type 1, classe E) :
//  - coquille : un seul moulage, allongé d'avant en arrière, avec une nervure centrale et un petit rebord
//    (gouttière) ; elle descend un peu plus bas derrière qu'à l'avant ;
//  - visière courte : prolonge la coquille vers l'avant (même pièce, même couleur), légèrement inclinée vers
//    le bas, AU-DESSUS des yeux (jamais une plaque séparée devant le visage) ;
//  - suspension : un espace de 3 cm environ sépare la coquille de la tête ; le bandeau (sombre) serre le tour de
//    la tête, du front jusqu'à l'arrière ; on le voit sous le bord, sur le front et sur les côtés ;
//  - serre-nuque : à l'arrière, sous la coquille, avec sa molette à cliquet qui règle le serrage ;
//  - fentes latérales pour les accessoires (protecteurs auditifs, écran facial).
// r = rayon de la tête ; le groupe est centré sur le centre de la tête, tourné vers +z.
const HAT = new Map();
function hatParts(r) {
  const k = r.toFixed(4);
  if (HAT.has(k)) return HAT.get(k);
  const ax = 1.15 * r, az = 1.25 * r, hy = 0.98 * r;        // demi-axes de la coquille (largeur, longueur, hauteur)
  const shell = new THREE.SphereGeometry(1, 28, 9, 0, Math.PI * 2, 0, Math.PI / 2);
  shell.scale(ax, hy, az);
  // nervure centrale, de l'avant à l'arrière
  const ridge = new THREE.TorusGeometry(1, 0.07, 6, 26, Math.PI);
  ridge.rotateY(Math.PI / 2);
  ridge.scale(r * 1.5, hy * 1.0, az * 1.0);
  // gouttière (rebord) tout autour de la base
  const rim = new THREE.TorusGeometry(1, 0.03, 5, 40);
  rim.rotateX(Math.PI / 2);
  rim.scale(ax * 1.01, r, az * 1.01);
  // visière : secteur avant qui prolonge la base de la coquille (dessus au ras de la base, épaisseur vers le bas)
  const T = 1.2, N = 18, ext = 0.42 * r, pts = [];
  const ell = (t, s) => new THREE.Vector2(ax * s * Math.sin(t), az * s * Math.cos(t));
  for (let i = 0; i <= N; i++) {
    const t = -T + (2 * T * i) / N, e = ext * Math.pow(Math.cos((t / T) * Math.PI / 2), 1.3);
    const n = new THREE.Vector2(Math.sin(t) / ax, Math.cos(t) / az).normalize();
    pts.push(ell(t, 1).addScaledVector(n, e));
  }
  for (let i = N; i >= 0; i--) pts.push(ell(-T + (2 * T * i) / N, 0.9));
  const brim = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.075 * r, bevelEnabled: false, curveSegments: 1 });
  brim.rotateX(Math.PI / 2);     // forme (x, y) → plan (x, z) ; épaisseur vers le bas
  const p = brim.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const q = Math.hypot(p.getX(i) / ax, p.getZ(i) / az);
    if (q > 1) p.setY(i, p.getY(i) - (q - 1) * az * 0.42);   // le bout de la visière descend un peu
  }
  brim.computeVertexNormals();
  // fentes pour accessoires
  const slot = new THREE.BoxGeometry(0.05 * r, 0.1 * r, 0.32 * r);
  // bandeau de la suspension et serre-nuque : un anneau incliné (haut au front, bas à la nuque)
  const d = 0.08 * r, rho = Math.sqrt((1.035 * r) ** 2 - d * d);
  const band = new THREE.CylinderGeometry(rho, rho * 0.985, 0.12 * r, 30, 1, true);
  const knob = new THREE.CylinderGeometry(0.17 * r, 0.17 * r, 0.11 * r, 12);
  knob.rotateX(Math.PI / 2);
  const cradle = new THREE.BoxGeometry(0.62 * r, 0.2 * r, 0.05 * r);
  const parts = { shell, ridge, rim, brim, slot, band, knob, cradle, ax, az, hy, d, rho };
  HAT.set(k, parts);
  return parts;
}

export function makeHardHat(r = 0.12, color = 0xffffff) {
  const P = hatParts(r);
  const shellMat = mat('casque-' + color, color, { roughness: 0.32, metalness: 0.04, side: THREE.DoubleSide });
  const dark = mat('p-suspension', COUL.suspension, { roughness: 0.9, side: THREE.DoubleSide });
  const knobMat = mat('p-molette', COUL.molette, { roughness: 0.55 });
  const g = new THREE.Group();
  g.name = 'casque';
  // coquille : base à 0,30 r au-dessus du centre de la tête, inclinée (avant plus haut que l'arrière)
  const coque = new THREE.Group();
  coque.position.set(0, 0.3 * r, -0.03 * r);
  coque.rotation.x = -0.12;
  g.add(coque);
  for (const geo of [P.shell, P.ridge, P.rim, P.brim]) coque.add(new THREE.Mesh(geo, shellMat));
  for (const s of [-1, 1]) {
    const sl = new THREE.Mesh(P.slot, dark);
    sl.position.set(s * P.ax * 0.985, 0.14 * r, -0.05 * r);
    sl.rotation.z = s * 0.12;
    coque.add(sl);
  }
  // suspension : bandeau (front, côtés) et serre-nuque (arrière), sombres
  const susp = new THREE.Group();
  susp.rotation.x = -0.3;
  susp.position.set(0, P.d * Math.cos(0.3), -P.d * Math.sin(0.3));
  g.add(susp);
  susp.add(new THREE.Mesh(P.band, dark));
  const knob = new THREE.Mesh(P.knob, knobMat);
  knob.position.set(0, -0.01 * r, -P.rho - 0.07 * r);
  const cradle = new THREE.Mesh(P.cradle, dark);
  cradle.position.set(0, 0, -P.rho - 0.02 * r);
  susp.add(knob, cradle);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------------------------------------------------------------- visage, tête
// Visage simple sur une tête sphérique de rayon r centrée à l'origine, tournée vers +z :
// yeux et sourcils sous la visière, nez, bouche. Légèrement enfoncés dans la sphère (rien ne flotte).
const FACE = new Map();
export function addFace(head, r) {
  const k = r.toFixed(4);
  if (!FACE.has(k)) {
    FACE.set(k, {
      eye: new THREE.SphereGeometry(r * 0.1, 8, 6),
      brow: new THREE.BoxGeometry(r * 0.26, r * 0.055, r * 0.06),
      nose: new THREE.ConeGeometry(r * 0.11, r * 0.28, 6).rotateX(Math.PI / 2),
      mouth: new THREE.BoxGeometry(r * 0.38, r * 0.07, r * 0.08),
    });
  }
  const G = FACE.get(k);
  const dark = mat('p-sombre', COUL.sombre, { roughness: 0.5 });
  const surf = (x, y, inset) => Math.sqrt(Math.max(0, r * r - x * x - y * y)) - inset;
  const eyeY = r * 0.08, eyeX = r * 0.33;
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(G.eye, dark);
    eye.position.set(sx * eyeX, eyeY, surf(eyeX, eyeY, r * 0.04));
    const brow = new THREE.Mesh(G.brow, dark);
    brow.position.set(sx * eyeX, r * 0.25, surf(eyeX, r * 0.25, r * 0.02));
    brow.rotation.set(-0.25, sx * 0.35, sx * -0.12);
    head.add(eye, brow);
  }
  const nose = new THREE.Mesh(G.nose, mat('p-peauFonce', COUL.peauFonce, { roughness: 0.8 }));
  nose.position.set(0, -r * 0.12, r * 0.98);
  const mouth = new THREE.Mesh(G.mouth, mat('p-levre', COUL.levre, { roughness: 0.7 }));
  mouth.position.set(0, -r * 0.43, surf(0, r * 0.43, r * 0.01));   // assez sortie pour que la bouche reste entière (tête courbe)
  mouth.rotation.x = 0.44;      // face tournée vers le bas, comme la surface de la tête à cet endroit
  head.add(nose, mouth);
}

// Tête complète : peau, oreilles, visage, casque. Centre du groupe = centre de la tête, regard vers +z.
// options : casque (couleur, ou false pour une tête nue)
export function makeHead(r = 0.12, { casque = 0xffffff } = {}) {
  const g = new THREE.Group();
  g.name = 'tete';
  const skin = matPerso('peau');
  const head = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), skin);
  head.scale.set(0.96, 1.04, 1);
  head.castShadow = true;
  g.add(head);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(r * 0.2, 8, 6), skin);
    ear.scale.set(0.45, 1, 0.7);
    ear.position.set(s * r * 0.95, -r * 0.12, -r * 0.04);
    g.add(ear);
  }
  addFace(g, r);
  if (casque !== false && casque != null) g.add(makeHardHat(r, casque));
  return g;
}

// ---------------------------------------------------------------- buste et veste haute visibilité
// Profil du buste (rayon, hauteur depuis la taille) ; tour de révolution aplati d'avant en arrière.
const TORSE = [[0.16, 0], [0.168, 0.1], [0.18, 0.22], [0.198, 0.34], [0.205, 0.43], [0.188, 0.5], [0.125, 0.548], [0.055, 0.568]];
export const TORSE_H = 0.568, TORSE_PROF = 0.62;
const TEX = new Map();
// Texture de la veste : bande réfléchissante à la taille, deux bandes verticales devant et derrière (bretelles).
// u : 0 = devant, 0,5 = dos ; v : 0 = taille, 1 = haut des épaules.
function vestTexture(color) {
  if (TEX.has(color)) return TEX.get(color);
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#' + color.toString(16).padStart(6, '0');
  x.fillRect(0, 0, 256, 128);
  x.fillStyle = '#e4e8ea';
  const v = (t) => 128 - t * 128;                       // v (0 bas → 1 haut) en pixels (le canevas a l'origine en haut)
  x.fillRect(0, v(0.3), 256, 128 * 0.1);                 // bande de la taille
  for (const u of [0.075, 0.925, 0.425, 0.575]) x.fillRect(u * 256 - 6, 0, 12, v(0.3));   // bretelles devant et dos
  x.fillStyle = 'rgba(0,0,0,0.25)';
  x.fillRect(0, v(0.04), 256, 5);                        // ourlet du bas
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  TEX.set(color, t);
  return t;
}
let TORSE_GEO = null;
export function makeTorse(gilet = 0xff7a00) {
  if (!TORSE_GEO) {
    TORSE_GEO = new THREE.LatheGeometry(TORSE.map(([r, y]) => new THREE.Vector2(r, y)), 20);
    TORSE_GEO.scale(1, 1, TORSE_PROF);
  }
  const map = vestTexture(gilet);
  const m = mat('gilet-' + gilet, 0xffffff, map
    ? { map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.12, roughness: 0.65 }
    : { color: gilet, roughness: 0.65 });
  const mesh = new THREE.Mesh(TORSE_GEO, m);
  mesh.castShadow = true;
  mesh.name = 'torse';
  return mesh;
}

// ---------------------------------------------------------------- personnage debout articulé
const D = { hanche: 0.92, cuisse: 0.43, tibia: 0.41, epaule: 1.43, epauleX: 0.218, bras: 0.29, avantBras: 0.29, tete: 1.625, r: 0.12 };
export const DIM = D;
let LIMBS = null;
function limbGeos() {
  if (LIMBS) return LIMBS;
  const cap = (rad, len) => new THREE.CapsuleGeometry(rad, len, 3, 10);
  LIMBS = {
    cuisse: cap(0.075, D.cuisse - 0.12).translate(0, -D.cuisse / 2, 0),
    tibia: cap(0.062, D.tibia - 0.1).translate(0, -D.tibia / 2, 0),
    botte: cap(0.06, 0.15).rotateX(Math.PI / 2).scale(1.05, 0.8, 1),
    bassin: new THREE.CylinderGeometry(0.152, 0.158, 0.14, 16).scale(1, 1, 0.62),
    bras: cap(0.057, D.bras - 0.09).translate(0, -D.bras / 2, 0),
    avantBras: cap(0.05, D.avantBras - 0.11).translate(0, -D.avantBras / 2 + 0.01, 0),
    main: new THREE.SphereGeometry(0.05, 10, 8).scale(0.8, 1.15, 0.92),
    cou: new THREE.CylinderGeometry(0.052, 0.058, 0.12, 10),
  };
  return LIMBS;
}

export class Personnage {
  // options : role (clé de ROLES), gilet, casque (couleurs ; casque false = tête nue), pantalon, chemise
  constructor({ role = 'pieton', gilet, casque, pantalon = COUL.pantalon, chemise = COUL.chemise } = {}) {
    const R = ROLES[role] || ROLES.pieton;
    this.role = role;
    this.gilet = gilet ?? R.gilet;
    const G = limbGeos();
    const g = this.g = new THREE.Group();
    g.name = 'personnage';
    const pants = mat('pantalon-' + pantalon, pantalon, { roughness: 0.85 });
    const shirt = mat('chemise-' + chemise, chemise, { roughness: 0.8 });
    const boot = matPerso('botte'), skin = matPerso('peau');
    const add = (parent, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
    // jambes : pivot à la hanche (legs), genou (knees) ; botte au bout du tibia
    this.legs = []; this.knees = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(s * 0.092, D.hanche, 0);
      add(hip, G.cuisse, pants);
      const knee = new THREE.Group();
      knee.position.y = -D.cuisse;
      add(knee, G.tibia, pants);
      add(knee, G.botte, boot, 0, -D.tibia + 0.035, 0.045);
      hip.add(knee);
      g.add(hip);
      this.legs.push(hip); this.knees.push(knee);
    }
    add(g, G.bassin, pants, 0, D.hanche - 0.02, 0);
    // buste (veste) et cou
    const torse = this.torse = makeTorse(this.gilet);
    torse.position.y = D.hanche - 0.02;
    g.add(torse);
    add(g, G.cou, skin, 0, D.hanche - 0.02 + TORSE_H + 0.03, -0.005);
    // tête sur un pivot de cou (head) : elle peut tourner (regarder) sans bouger le corps
    const neck = this.head = new THREE.Group();
    neck.position.set(0, D.tete - 0.1, 0);
    const tete = makeHead(D.r, { casque: casque !== undefined ? casque : R.casque });
    tete.position.y = 0.1;
    neck.add(tete);
    g.add(neck);
    // bras : pivot à l'épaule (arms), coude (elbows), main au bout de l'avant-bras
    this.arms = []; this.elbows = []; this.hands = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Group();
      sh.position.set(s * D.epauleX, D.epaule, 0);
      sh.rotation.z = s * 0.07;               // bras légèrement écartés du corps
      add(sh, G.bras, shirt);
      const el = new THREE.Group();
      el.position.y = -D.bras;
      add(el, G.avantBras, shirt);
      const hand = add(el, G.main, skin, 0, -D.avantBras, 0);
      sh.add(el);
      g.add(sh);
      this.arms.push(sh); this.elbows.push(el); this.hands.push(hand);
    }
    this.fallen = 0;
  }

  // Pose de repos (debout, bras le long du corps)
  repos() {
    this.legs.forEach((l) => l.rotation.set(0, 0, 0));
    this.knees.forEach((k) => k.rotation.set(0, 0, 0));
    this.arms.forEach((a, i) => { a.quaternion.identity(); a.rotation.z = (i ? 1 : -1) * 0.07; });
    this.elbows.forEach((e) => e.rotation.set(0, 0, 0));
    this.head.rotation.set(0, 0, 0);
    return this;
  }

  // Marche : phase en radians (augmente avec la distance), amp 0 (immobile) à 1. Renvoie le petit rebond vertical.
  marche(phase, amp = 1) {
    const s = Math.sin(phase), c = Math.cos(phase);
    this.legs[0].rotation.x = s * 0.45 * amp;
    this.legs[1].rotation.x = -s * 0.45 * amp;
    // le genou plie pendant que la jambe revient vers l'avant
    this.knees[0].rotation.x = (Math.max(0, -c) * 0.75 + 0.04) * amp;
    this.knees[1].rotation.x = (Math.max(0, c) * 0.75 + 0.04) * amp;
    this.arms[0].rotation.x = -s * 0.4 * amp;
    this.arms[1].rotation.x = s * 0.4 * amp;
    this.elbows[0].rotation.x = -(0.15 + Math.max(0, s) * 0.3) * amp;
    this.elbows[1].rotation.x = -(0.15 + Math.max(0, -s) * 0.3) * amp;
    return Math.abs(s) * 0.025 * amp;
  }

  // Poses : 'repos', 'telecommande' (boîtier tenu des deux mains devant la taille), 'signal' (bras droit levé)
  pose(nom) {
    this.repos();
    if (nom === 'telecommande') {
      this.atteindre(0, new THREE.Vector3(-0.07, 1.06, 0.3));
      this.atteindre(1, new THREE.Vector3(0.07, 1.06, 0.3));
    } else if (nom === 'signal') {
      this.arms[0].rotation.set(0, 0, -2.75);
      this.elbows[0].rotation.x = -0.15;
    }
    return this;
  }

  // Main i (0 = droite du personnage, côté −x ; 1 = gauche) vers un point, dans le repère du personnage (g).
  // Cinématique à deux segments ; le coude plie vers le bas et vers l'extérieur.
  atteindre(i, cible) {
    const sh = this.arms[i], el = this.elbows[i];
    const S = sh.position, L1 = D.bras, L2 = D.avantBras;
    const v = cible.clone().sub(S);
    const d = THREE.MathUtils.clamp(v.length(), 0.05, L1 + L2 - 0.005);
    const dir = v.normalize();
    // angle à l'épaule (entre l'axe épaule-cible et le bras) et angle au coude
    const a = Math.acos(THREE.MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    const b = Math.acos(THREE.MathUtils.clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    // pôle : le coude va vers le bas et vers l'extérieur
    const pole = new THREE.Vector3((i ? 1 : -1) * 0.6, -1, -0.3);
    const axis = new THREE.Vector3().crossVectors(dir, pole);
    if (axis.lengthSq() < 1e-6) axis.set(1, 0, 0);
    axis.normalize();
    let best = null;
    for (const sg of [1, -1]) {
      const up = dir.clone().applyAxisAngle(axis, sg * a);          // direction du bras
      const yv = up.clone().negate();                               // axe local +y du bras (le bras pend vers −y)
      const xv = axis.clone();                                      // axe de flexion du coude = x local
      const zv = new THREE.Vector3().crossVectors(xv, yv);
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xv, yv, zv));
      for (const eb of [Math.PI - b, b - Math.PI]) {
        sh.quaternion.copy(q);
        el.rotation.set(eb, 0, 0);
        const hand = new THREE.Vector3(0, -L2, 0).applyEuler(el.rotation).add(new THREE.Vector3(0, -L1, 0)).applyQuaternion(q).add(S);
        const err = hand.distanceTo(cible);
        const elbow = new THREE.Vector3(0, -L1, 0).applyQuaternion(q);
        const score = err + (elbow.y > 0 ? 0.2 : 0);                // préférer le coude vers le bas
        if (!best || score < best.score) best = { score, q: q.clone(), eb };
      }
    }
    sh.quaternion.copy(best.q);
    el.rotation.set(best.eb, 0, 0);
    return this;
  }

  // Chute rigide dans le sens de la poussée (pont roulant) : dir = {x, z} dans le monde (ou un nombre : le long
  // de z). Le corps bascule autour des pieds, accélère, puis se couche. Appeler majChute(dt) à chaque image.
  tomber(dir = 1) {
    if (this.fallen) return;
    const v = typeof dir === 'number' ? { x: 0, z: dir } : dir;
    const n = Math.hypot(v.x, v.z) || 1;
    this.fallVec = { x: v.x / n, z: v.z / n };
    this.fallAxis = new THREE.Vector3(this.fallVec.z, 0, -this.fallVec.x);   // haut × sens : le corps bascule vers le sens
    this.yawQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.g.rotation.y);
    this.y0 = this.g.position.y;   // sol sous les pieds (plateau d'un camion, par exemple)
    this.fallen = 0.0001;
  }
  majChute(dt) {
    if (!(this.fallen && this.fallen < 1)) return;
    this.fallen = Math.min(1, this.fallen + dt * 1.6);
    const k = this.fallen * this.fallen;
    this.g.quaternion.setFromAxisAngle(this.fallAxis, k * Math.PI / 2 * 0.97).multiply(this.yawQ);
    this.g.position.y = (this.y0 || 0) + 0.12 * k;
  }
  relever() {
    const ry = this.yawQ ? new THREE.Euler().setFromQuaternion(this.yawQ).y : this.g.rotation.y;
    this.fallen = 0;
    this.g.rotation.set(0, ry, 0);
    this.g.position.y = 0;
    this.repos();
  }
}
