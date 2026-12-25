// Films et images de la formation, rendus par outils/rendre.mjs (jamais chargés par le participant).
import { creerScene, placer, THREE } from './scene.js';
import { suivre, VOIE_Z, DEBUT_VIRAGE_X } from './trajet.js';
import { viser, droite, arret, repos, marcher, borner, Phase } from './conduite.js';
import { DEMOS } from '../../../../src/demos.js';
import { bayInfo, DOCK, RAMP, PLATFORM } from '../../../../src/world.js';
import { PIECES, POSE_PIECE, vuePiece, eclairer } from './pieces.js';
import { fissure, huile } from './defauts.js';

const PI = Math.PI, deg = PI / 180;
const RAMPE_Z = (RAMP.z0 + RAMP.z1) / 2;
const QUAI_X = (DOCK.x0 + DOCK.x1) / 2;

// Point dans le repère du chariot : lx = à la gauche du cariste, y = hauteur, lz = vers l'avant
const pres = (fl, lx, y, lz) => [fl.x + lx * Math.cos(fl.h) + lz * Math.sin(fl.h), (fl.y || 0) + y, fl.z - lx * Math.sin(fl.h) + lz * Math.cos(fl.h)];
const mondeDe = (o) => { o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements; return [e[12], e[13], e[14]]; };
// Plans rapprochés, attachés au chariot
const P = {
  ceinture: (s) => ({ pos: pres(s.chariot, -1.0, 2.1, -0.3), vers: pres(s.chariot, 0, 1.25, -0.88), angle: 50 }),
  poste: (s) => ({ pos: pres(s.chariot, 2.0, 2.3, 0.35), vers: pres(s.chariot, 0, 1.3, -0.75), angle: 42 }),
  klaxon: (s) => { const t = mondeDe(s.chariot.driverHead); const p = pres(s.chariot, 2.2, 0, 0.6); return { pos: [p[0], t[1] + 0.35, p[2]], vers: pres(s.chariot, 0, 1.55, -0.6), angle: 38 }; },
  fourches: (s) => ({ pos: pres(s.chariot, 1.7, 1.15, 2.9), vers: pres(s.chariot, 0, 0.35, 0.8), angle: 42 }),
  dos: (s) => ({ pos: pres(s.chariot, 1.9, 2.6, -4.6), vers: pres(s.chariot, 0, 1.0, 1.4), angle: 46 }),
};
const fixe = (pos, vers, angle = 46) => () => ({ pos, vers, angle });

function vide(s, pose, { quai, ceinture = true, moteur = true, frein = false, fourches = 0.12, incl = 3 } = {}) {
  s.monde.clearExercise();
  s.monde.dockReset(quai || {});
  placer(s.chariot, pose);
  Object.assign(s.chariot, { belt: ceinture, engineOn: moteur, parkBrake: frein, forkY: fourches, tilt: incl * deg, demoPhys: true, headYaw: 0 });
  s.chariot.syncMesh();
}
function porter(s, o = {}, haut = 0.15) {
  const p = s.monde.addPallet({ id: 'P1', x: 0, z: 0, mass: 500, loadH: 0.9, ...o });
  s.chariot.attach(p, haut);
  s.chariot.updateCarried();
  s.chariot.syncMesh();
  return p;
}
// phase d'un accident documenté (src/demos.js), avancée jusqu'à « a » secondes
const demo = (id, sorte, a = 0) => (s) => {
  const f = DEMOS.find((d) => d.id === id).phases.find((p) => p.kind === sorte);
  s.chariot.driver.visible = true;
  s.phase = new Phase(f, s.monde, s.chariot, s.scene);
  for (let t = 0; t < a - 1e-6; t += 1 / 60) s.phase.avancer(1 / 60);
};
const palettiers = (s) => {
  for (const [r, b, n] of [['B', 0, 0], ['B', 0, 1], ['A', 0, 0], ['A', 0, 1], ['B', 1, 0], ['A', 1, 0]]) {
    const i = bayInfo(r, b, n);
    s.monde.addPallet({ id: '—', x: i.x, z: i.z, h: r === 'A' ? 0 : PI, baseY: i.y, mass: 500, loadH: 1.1 });
  }
};
const PARC = { x: -22, z: -9.6, h: 0 };
const INSPECTION = { x: -14, z: -9.5, h: 0.5 };
const bouger = (t, d, a, b) => { const u = borner(t / d, 0, 1), k = u * u * (3 - 2 * u); return a + (b - a) * k; };

// Un plan = { id (nommé dans le contenu), d (s), debut (nouvelle scène), conduite, chaque, camera, net (coupe sans fondu) }
const FILMS = {
  inspection: [
    { id: 'fourches', d: 5, debut: (s) => { vide(s, INSPECTION, { ceinture: false, moteur: false, frein: true, fourches: 0, incl: 0 }); s.chariot.driver.visible = false; },
      camera: (s) => ({ pos: pres(s.chariot, bouger(s.t, 5, 2.0, -0.6), bouger(s.t, 5, 0.9, 1.5), 3.4), vers: pres(s.chariot, 0, bouger(s.t, 5, 0.2, 0.9), 0.5), angle: 40 }) },
    { id: 'pneus', d: 4, camera: (s) => ({ pos: pres(s.chariot, bouger(s.t, 4, 2.4, 2.5), 0.8, bouger(s.t, 4, 0.7, -0.6)), vers: pres(s.chariot, 0.4, 0.4, bouger(s.t, 4, 0.1, -1.1)), angle: 42 }) },
    { id: 'fissure', d: 3.6, net: true, debut: (s) => { s.defaut?.(); s.defaut = fissure(s.chariot); },
      camera: (s) => ({ pos: pres(s.chariot, 0.75, 0.55, bouger(s.t, 3, 2.6, 1.5)), vers: pres(s.chariot, 0.24, 0.12, 0.5), angle: 32 }) },
    { id: 'chute', d: 3.6, camera: (s) => ({ pos: pres(s.chariot, 0.6, 0.42, 1.25), vers: pres(s.chariot, 0.24, 0.12, 0.5), angle: 26 }) },
    { id: 'signaler', d: 3.8, net: true, debut: (s) => { const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.scripted = true; const q = pres(s.chariot, 2.6, 0, 1.6); p.x = q[0]; p.z = q[2]; s.personne = p; const r = pres(s.chariot, 0.9, 0, 0.9); p.h = Math.atan2(r[0] - p.x, r[2] - p.z); p.mesh.position.set(p.x, 0, p.z); p.mesh.rotation.y = p.h; p.arms[1].rotation.x = -1.1; },
      camera: (s) => ({ pos: pres(s.chariot, 1.6, 1.9, 6.2), vers: pres(s.chariot, 1.0, 0.8, 0.6), angle: 42 }) },
    { id: 'arret', d: 3.6, camera: (s) => ({ pos: pres(s.chariot, bouger(s.t, 3.6, 1.6, 0.2), 1.9, bouger(s.t, 3.6, 6.2, 7)), vers: pres(s.chariot, 0.7, 0.9, 0), angle: 42 }) },
  ],
  depart: [
    { id: 'boucler', d: 4.4, debut: (s) => vide(s, { x: -24, z: VOIE_Z, h: PI / 2 }, { ceinture: false, moteur: false, frein: true }),
      conduite: () => repos(), chaque: (s) => { const k = borner((s.t - 0.6) / 2.4, 0, 1); s.chariot.beltReach = k; s.chariot.belt = k >= 0.65; }, camera: P.ceinture },
    { id: 'demarrer', d: 4.2, conduite: (s) => (s.t > 1.6 ? droite(s.chariot, 0, VOIE_Z, PI / 2, 1.3) : repos()),
      chaque: (s) => { s.chariot.engineOn = s.t > 0.5; s.chariot.parkBrake = s.t < 1.4; },
      camera: fixe([-16.6, 2.5, -5.4], [-22.6, 1.1, -0.6], 42) },
    { id: 'sans', d: 3.4, net: true, debut: (s) => basculer(s, -22, false), conduite: (s) => brusque(s.chariot), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'ejecte', d: 4.2, net: true, conduite: (s) => brusque(s.chariot), camera: CHUTE },
    { id: 'attache', d: 6.0, net: true, debut: (s) => basculer(s, -18, true), conduite: (s) => brusque(s.chariot), camera: CHUTE },
    { id: 'toujours', d: 4.2, net: true, debut: (s) => vide(s, { x: -24, z: VOIE_Z, h: PI / 2 }, { ceinture: false, moteur: false, frein: true }),
      conduite: () => repos(), chaque: (s) => { const k = borner((s.t - 0.4) / 2.2, 0, 1); s.chariot.beltReach = k; s.chariot.belt = k >= 0.65; }, camera: P.ceinture },
  ],
  virage: [
    { id: 'ralentir', d: 4.6, debut: (s) => { vide(s, { x: -21.4, z: VOIE_Z, h: PI / 2 }); s.chariot.v = 2.4; }, conduite: (s) => suivre(s.chariot, s.chariot.x < -18 ? 2.4 : 1.1), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'tourner', d: 5, conduite: (s) => suivre(s.chariot, 1.1), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'vite', d: 2.9, net: true, debut: (s) => basculer(s, -22, true), conduite: (s) => brusque(s.chariot), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'renverse', d: 3.4, conduite: (s) => brusque(s.chariot), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'encore', d: 4.4, net: true, debut: (s) => { vide(s, { x: -21, z: VOIE_Z, h: PI / 2 }); s.chariot.v = 2.4; }, conduite: (s) => suivre(s.chariot, s.chariot.x < -18 ? 2.4 : 1.1), camera: (s) => DERRIERE(s.chariot), suivi: 3.5 },
    { id: 'stable', d: 4.4, conduite: (s) => suivre(s.chariot, 1.1), camera: (s) => DERRIERE(s.chariot), suivi: 3.5 },
  ],
  charge: [
    { id: 'engager', d: 4.6, debut: (s) => { vide(s, { x: -14, z: -14.6, h: 0 }, { fourches: 0.05, incl: 0 }); s.palette = s.monde.addPallet({ id: 'P1', x: -14, z: -12.2, h: 0, mass: 500 }); },
      conduite: (s) => (s.chariot.insertion(s.chariot, s.palette) < 0.985 ? droite(s.chariot, -14, 0, 0, 0.42) : arret()), camera: (s) => ({ pos: [-10.9, 1.1, -12.1], vers: [-14, 0.5, -13.0], angle: 44 }) },
    { id: 'basse', d: 5.2, conduite: (s) => (s.t < 1.2 ? arret({ lift: s.chariot.forkY < 0.14 ? 0.4 : 0, tilt: s.t > 0.4 ? 1 : 0 }) : droite(s.chariot, -14, 0, 0, 1.0)), camera: (s) => ({ pos: [-10.4, 1.5, -10.4], vers: [-14, 0.6, borner(s.chariot.z + 0.9, -13.6, -9)], angle: 44 }), suivi: 4 },
    { id: 'levee', d: 3.6, net: true, debut: demo('zone-chute', 'bad', 13.0), camera: fixe([17.3, 3.2, -15.7], [20.5, 0.9, -19.9], 44) },
    { id: 'bascule', d: 3.4, camera: fixe([17.0, 3.4, -15.6], [20.4, 0.7, -19.8], 44) },
    { id: 'eloigner', d: 4.2, net: true, debut: demo('zone-chute', 'good', 3.2), camera: fixe([QUAI_X - 2.6, 3.2, -14.4], [QUAI_X - 2.2, 0.9, -19.2], 48) },
    { id: 'sortir', d: 4.8, net: true, debut: demo('zone-chute', 'good', 24.0), camera: fixe([QUAI_X - 2.9, 2.6, -15.9], [QUAI_X - 1.1, 0.7, -19.2], 56) },
  ],
  pietons: [
    { id: 'approcher', d: 4.4, debut: demo('pieton', 'good', 4.2), camera: fixe([-14.6, 2.8, 4.4], [-3.0, 0.9, 4.8], 40) },
    { id: 'klaxonner', d: 3.0, chaque: () => {}, camera: P.klaxon },
    { id: 'vite', d: 3.2, net: true, debut: demo('pieton', 'bad', 5.8), camera: fixe([-15.5, 5.2, 9.4], [-7.0, 0.6, 3.6], 46) },
    { id: 'heurt', d: 2.6, camera: fixe([-15.5, 5.2, 9.4], [-7.6, 0.6, 3.8], 46) },
    { id: 'ceder', d: 4.2, net: true, debut: demo('pieton', 'good', 11.0), camera: fixe([-15.5, 3.5, 9.5], [-8, 0.8, 4], 46) },
    { id: 'repartir', d: 3.4, camera: fixe([-15.5, 3.5, 9.5], [-8, 0.8, 4], 46) },
  ],
  pente: [
    { id: 'monter', d: 5.0, debut: (s) => { vide(s, { x: 13.2, z: RAMPE_Z, h: PI / 2 }); porter(s); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, 1.5), camera: PENTE, suivi: 3 },
    { id: 'descendre', d: 5.0, net: true, debut: (s) => { vide(s, { x: 22.4, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, -1.3), camera: PENTE, suivi: 3 },
    { id: 'bas', d: 3.4, net: true, debut: (s) => { vide(s, { x: 23.6, z: RAMPE_Z, h: -PI / 2 }, { incl: 0 }); s.palette = porter(s, { loadH: 0.9 }); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, -PI / 2, 2.4), camera: PENTE, suivi: 3 },
    { id: 'glisse', d: 3.4, conduite: () => arret({ brake: 0.85 }), chaque: glisser, camera: PENTE, suivi: 3 },
    { id: 'recule', d: 4.6, net: true, debut: (s) => { vide(s, { x: 21.4, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, -1.2), camera: PENTE, suivi: 3 },
    { id: 'droit', d: 4.0, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, -1.2), camera: PENTE, suivi: 3 },
  ],
  quai: [
    { id: 'voyant', d: 4.0, debut: demo('remorque', 'good', 3.0), conduite: null, camera: fixe([22.7, 1.75, -17.2], [23.2, 1.35, -19.9], 36), fige: true },
    { id: 'entrer', d: 5.4, debut: demo('remorque', 'good', 6.4), camera: fixe([25.2, 2.3, -14.6], [21.7, 0.5, -20], 46) },
    { id: 'rouge', d: 3.6, net: true, debut: demo('remorque', 'bad', 9.0), camera: fixe([25.4, 2.4, -14.6], [22.0, 0.6, -20], 46) },
    { id: 'chute', d: 4.6, net: true, debut: demo('remorque', 'bad', 12.0), camera: fixe([25.4, 1.1, -22.0], [21.5, -0.2, -20.7], 52) },
    { id: 'vert', d: 3.6, net: true, debut: demo('remorque', 'good', 3.0), camera: fixe([22.7, 1.75, -17.2], [23.2, 1.35, -19.9], 36), fige: true },
    { id: 'lentement', d: 5.0, debut: demo('remorque', 'good', 7.4), camera: fixe([25.2, 2.3, -14.6], [21.7, 0.5, -20], 46) },
  ],
  stationnement: [
    { id: 'abaisser', d: 4.6, debut: (s) => vide(s, { x: -22, z: -6.6, h: PI }, { fourches: 0.22 }),
      conduite: (s) => (s.chariot.z > -9.6 ? droite(s.chariot, -22, 0, PI, -Math.max(-1.2, -0.4 - (s.chariot.z + 9.6)) * 1) : arret({ lift: -0.6, tilt: s.chariot.tilt > 0.002 ? -1 : 0 })), camera: fixe([-17.6, 1.9, -14.4], [-21.9, 0.6, -10.2], 46) },
    { id: 'freiner', d: 4.4, conduite: () => arret({ lift: -0.6, tilt: 0 }), chaque: (s) => { s.chariot.forkY = Math.max(0, s.chariot.forkY - 0.01); if (s.t > 1.2) s.chariot.parkBrake = true; if (s.t > 2.6) s.chariot.engineOn = false; }, camera: P.poste },
    { id: 'desserre', d: 3.4, net: true, debut: (s) => { vide(s, { x: 20.2, z: RAMPE_Z, h: PI / 2 }, { moteur: false, fourches: 0.1 }); s.chariot.driver.visible = false; }, conduite: () => repos(), chaque: rouler, camera: PENTE, suivi: 3 },
    { id: 'roule', d: 3.6, conduite: () => repos(), chaque: rouler, camera: PENTE, suivi: 3 },
    { id: 'plat', d: 4.4, net: true, debut: (s) => { vide(s, { x: -22, z: -10, h: PI }, { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, conduite: () => repos(),
      camera: (s) => ({ pos: [bouger(s.t, 4.4, -17.4, -18.2), 2.4, bouger(s.t, 4.4, -14.8, -14.2)], vers: [-22, 0.6, -10.6], angle: 44 }) },
  ],
};
function PENTE(s) { const x = borner(s.chariot.x, 15, 21); return { pos: [x - 2.0, 2.9, 4.75], vers: [x + 0.2, 0.75, RAMPE_Z], angle: 56 }; }
// la charge, du côté du bas, glisse des fourches au freinage
function glisser(s, dt) {
  const f = s.chariot, p = s.palette;
  if (p.carried && s.t > 0.35) { f.releaseLoad(s.monde, new THREE.Vector3(Math.sin(f.h), 0, Math.cos(f.h)).multiplyScalar(0.9), true); }
}
// chariot sans cariste, frein desserré : il descend la rampe
function rouler(s, dt) {
  const f = s.chariot;
  s.vr = s.t < 0.05 && s.plan.id === 'desserre' ? 0 : (s.vr || 0) + (f.x > RAMP.x0 ? 0.6 : -0.7) * dt;
  s.vr = Math.max(0, s.vr);
  f.v = -s.vr;
}
// allure constante, trop grande ; le cariste tourne tard et à fond, à la vitesse d'une main : la physique renverse le chariot
// (rythme réel, remarque du propriétaire : au plus 10 km/h et 1,7 tour de volant par seconde, vérifié par tests/films.mjs)
// Marche arrière : le cariste est déjà tourné et regarde derrière le chariot
const enArriere = (fl) => { fl.driverLook = 1; fl.lookAmt = 1; fl.headYaw = 0.75; };
const VITE = 2.72;
const brusque = (fl) => (fl.x < DEBUT_VIRAGE_X - 0.4 ? suivre(fl, VITE)
  : { ...suivre(fl, VITE), steer: -1 });
function basculer(s, x, ceinture) { vide(s, { x, z: VOIE_Z, h: PI / 2 }, { ceinture }); s.chariot.v = VITE; }
function CHUTE() { return { pos: [-8.2, 3.2, 9.6], vers: [-12.8, 0.6, 1.4], angle: 38 }; }
function FACE(fl) { return { pos: [-5.0, 3.3, -5.8], vers: [borner(fl.x + 0.9, -17.5, -11.6), 0.8, fl.z * 0.6], angle: 40 }; }
function DERRIERE(fl) {
  const s = Math.sin(fl.h), c = Math.cos(fl.h);
  return { pos: [fl.x - s * 6 - c * 1.2, 3.3, fl.z - c * 6 + s * 1.2], vers: [fl.x + s * 2.6, 0.8, fl.z + c * 2.6], angle: 48 };
}

// ---------------------------------------------------------------- Images fixes
// points : endroits [x, z] ou [x, y, z] projetés à l'écran pour les repères
const VUES = {
  accueil: { prep: (s) => { vide(s, { x: -15.5, z: VOIE_Z, h: PI / 2 }); palettiers(s); porter(s, { id: 'P7' }); }, pos: [-9.2, 2.2, -4.0], vers: [-14.9, 1.0, -0.6], angle: 46 },
  'inspection-fiche': { prep: (s) => { vide(s, INSPECTION, { ceinture: false, moteur: false, frein: true, fourches: 0, incl: 0 }); s.chariot.driver.visible = false; }, camera: (s) => ({ pos: pres(s.chariot, 2.9, 1.7, 4.2), vers: pres(s.chariot, 0, 0.75, 0.2), angle: 44 }),
    points: (s) => ({ r1: [pres(s.chariot, 0.1, 1.0, 0.55)], r2: [pres(s.chariot, 0.75, 0.45, 0.0)], r3: [pres(s.chariot, -0.55, 0.02, 1.0)] }) },
  'inspection-signaler': { prep: (s) => { VUES['inspection-fiche'].prep(s); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); const q = pres(s.chariot, 2.3, 0, 1.9), r = pres(s.chariot, 0.3, 0, 0.7); p.h = Math.atan2(r[0] - q[0], r[2] - q[2]); p.mesh.position.set(q[0], 0, q[2]); p.mesh.rotation.y = p.h; p.arms[1].rotation.x = -1.15; s.defaut = fissure(s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 0.6, 1.9, 6.4), vers: pres(s.chariot, 1.0, 0.85, 0.6), angle: 40 }) },
  'inspection-fissure': { prep: (s) => { VUES['inspection-fiche'].prep(s); s.defaut = fissure(s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 0.75, 0.5, 1.6), vers: pres(s.chariot, 0.24, 0.14, 0.5), angle: 34 }) },
  'inspection-huile': { prep: (s) => { VUES['inspection-fiche'].prep(s); s.defaut = huile(s.scene, s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 2.9, 1.9, 4.0), vers: pres(s.chariot, 0, 0.6, 0.0), angle: 44 }),
    points: (s) => ({ A: [pres(s.chariot, 0.05, 1.15, 0.5)], B: [pres(s.chariot, -0.15, 0.02, 1.35)], C: [pres(s.chariot, 0.75, 0.5, -1.5)] }) },
  'depart-formation': { prep: (s) => { vide(s, { x: -14, z: -10, h: 0.35 }); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); const q = pres(s.chariot, 2.1, 0, 0.7), r = pres(s.chariot, 0, 0, -0.6); p.h = Math.atan2(r[0] - q[0], r[2] - q[2]); p.mesh.position.set(q[0], 0, q[2]); p.mesh.rotation.y = p.h; p.arms[0].rotation.x = -1.0; }, camera: (s) => ({ pos: pres(s.chariot, 2.2, 2.0, 5.2), vers: pres(s.chariot, 0.5, 1.05, -0.2), angle: 42 }) },
  'depart-ceinture': { prep: (s) => vide(s, { x: -14, z: -10, h: 0.35 }), camera: (s) => ({ ...P.ceinture(s) }), points: (s) => ({ r1: [pres(s.chariot, 0.0, 1.38, -0.85)] }) },
  'depart-bascule': { prep: (s) => { basculer(s, -16, true); for (let k = 0; k < 1200 && s.chariot.roll < 0.75; k++) s.chariot.update(1 / 120, brusque(s.chariot), s.monde); }, camera: (s) => ({ ...CHUTE(), vers: [s.chariot.x, 1.0, s.chariot.z], angle: 24 }) },
  'depart-sans': { prep: (s) => vide(s, { x: -14, z: -10, h: 0.35 }, { ceinture: false }), camera: (s) => P.ceinture(s) },
  fiche: { sansPlafond: true, prep: (s) => vide(s, { x: -16.9, z: VOIE_Z, h: PI / 2 }), pos: [-6.6, 6.8, -7.8], vers: [-13.7, 0.2, 0.4], angle: 47,
    points: () => ({ ligne: [[-15.2, VOIE_Z], [-13.1, VOIE_Z]], virage: [[-13.1, VOIE_Z], [-12.2, -0.92], [-11.2, -0.45], [-10.5, 0.4], [-10.2, 1.5], [-10.2, 3.6]], r1: [[-13.9, -2.1]], r2: [[-10.0, -1.3]] }) },
  approche: { prep: (s) => vide(s, { x: -16.4, z: VOIE_Z, h: PI / 2 }), pos: [-22.2, 3.4, 0.4], vers: [-12.4, 0.5, 0.0], angle: 52,
    points: () => ({ virage: [[-13.6, VOIE_Z], [-12.8, VOIE_Z], [-11.4, -0.5], [-10.5, 0.4], [-10.2, 1.6], [-10.2, 4.2]] }) },
  endroit: { sansPlafond: true, prep: (s) => vide(s, { x: -19.4, z: VOIE_Z, h: PI / 2 }), pos: [-6.0, 10.2, -9.4], vers: [-14.4, 0, 0.9], angle: 47,
    points: () => ({ trajet: [[-17.6, VOIE_Z], [-13.0, VOIE_Z], [-12.0, -0.88], [-11.1, -0.35], [-10.5, 0.5], [-10.2, 1.6], [-10.2, 5.8]], A: [[-15.4, VOIE_Z]], B: [[-11.1, -0.35]], C: [[-10.2, 4.0]] }) },
  'virage-triangle': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -10, h: PI / 2 }, { incl: 0 }); }, camera: (s) => ({ pos: pres(s.chariot, 4.4, 3.6, 2.2), vers: pres(s.chariot, 0, 0.6, -0.4), angle: 44 }),
    points: (s) => { const a = pres(s.chariot, 0.5, 0.02, 0), b = pres(s.chariot, -0.5, 0.02, 0), c = pres(s.chariot, 0, 0.02, -1.6); return { triangle: [a, b, c, a], r1: [a], r1b: [b], r2: [c] }; } },
  'charge-plaque': { prep: (s) => vide(s, { x: -14, z: -10, h: 0.35 }), camera: (s) => vuePiece(s.chariot, 'plaque', { zoom: 0.62 }) },
  'charge-engager': { prep: (s) => { vide(s, { x: -14, z: -13.4, h: 0 }, { incl: 0, fourches: 0.05 }); const p = s.monde.addPallet({ id: 'P1', x: -14, z: -12.27, h: 0, mass: 500 }); s.chariot.attach(p, 0.06, true); s.chariot.updateCarried(); s.chariot.syncMesh(); }, pos: [-9.6, 1.5, -11.4], vers: [-14, 0.85, -13.0], angle: 42,
    points: (s) => ({ r1: [pres(s.chariot, 0.5, 0.75, 0.62)], r2: [pres(s.chariot, 0.5, 1.15, 1.35)] }) },
  'charge-basse': { prep: (s) => { vide(s, { x: -14, z: -12.4, h: 0 }); porter(s); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.mesh.position.set(-16.4, 0, -8.6); p.mesh.rotation.y = 2.4; }, pos: [-8.6, 2.0, -8.0], vers: [-14.4, 0.8, -10.8], angle: 46,
    points: (s) => ({ r1: [pres(s.chariot, 0.55, 0.1, 1.0)], r2: [[-16.0, 1.0, -8.0]] }) },
  'charge-haute': { prep: (s) => { vide(s, { x: -14, z: -12.4, h: 0 }); porter(s, {}, 2.0); }, pos: [-19.4, 2.2, -8.6], vers: [-14, 1.5, -11.9], angle: 48 },
  'charge-lourde': { prep: (s) => { vide(s, { x: -14, z: -13.6, h: 0 }, { incl: 0, fourches: 0.05 }); s.monde.addPallet({ id: '3 000 kg', x: -14, z: -11.2, h: 0, mass: 3000, load: 'blocks', loadH: 0.8 }); }, pos: [-9.9, 1.8, -9.4], vers: [-14, 0.8, -12.2], angle: 44 },
  'pietons-intersection': { prep: (s) => { vide(s, { x: -3.4, z: 5, h: -PI / 2 }); palettiers(s); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.mesh.position.set(-9.6, 0, 1.2); p.mesh.rotation.y = 0; }, sansPlafond: true, pos: [-15.4, 7.2, 10.4], vers: [-7.4, 0.3, 3.8], angle: 44,
    points: () => ({ trajet: [[-5.6, 5], [-13.2, 5]], pieton: [[-9.8, 2.1], [-10.0, 7.4]], r1: [[-5.9, 3.7]], r2: [[-7.7, 6.0]], r3: [[-9.0, 1.2]] }) },
  'pietons-cabine': { prep: (s) => { vide(s, { x: 0.5, z: 5, h: -PI / 2 }); palettiers(s); s.chariot.driver.visible = false; }, camera: (s) => ({ pos: pres(s.chariot, 0.0, 1.98, -0.86), vers: pres(s.chariot, 0, 1.45, 5), angle: 62 }) },
  'pietons-recul': { prep: (s) => { vide(s, { x: -14, z: -9, h: PI }); porter(s, { loadH: 1.9 }); enArriere(s.chariot); }, pos: [-17.6, 2.6, -4.4], vers: [-14, 1.1, -9.0], angle: 46,
    points: (s) => ({ recul: [pres(s.chariot, 0, 0.02, -2.2), pres(s.chariot, 0, 0.02, -4.6)], r1: [pres(s.chariot, 0, 2.6, -0.8)] }) },
  'pietons-charge': { prep: (s) => { vide(s, { x: -14, z: -13, h: 0 }); porter(s, { loadH: 1.9 }); s.chariot.driver.visible = false; }, camera: (s) => ({ pos: pres(s.chariot, 0.0, 1.98, -0.86), vers: pres(s.chariot, 0, 1.5, 5), angle: 62 }) },
  'pente-fiche': { prep: (s) => { vide(s, { x: 17.6, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [14.2, 2.9, 3.6], vers: [18.0, 0.7, RAMPE_Z], angle: 48,
    points: () => ({ haut: [[17.2, 2.75, RAMPE_Z], [20.4, 2.99, RAMPE_Z]], bas: [[16.4, 0.18, RAMP.z0 - 0.35], [14.0, 0.0, RAMP.z0 - 0.35]] }) },
  'pente-droit': { sansPlafond: true, prep: (s) => { vide(s, { x: 16.6, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [10.2, 5.4, 6.2], vers: [18.2, 0.4, 10.4], angle: 44,
    points: () => ({ droit: [[18.6, 0.36, RAMPE_Z], [22.6, 0.62, RAMPE_Z]] }) },
  'pente-vide': { prep: (s) => { vide(s, { x: 17.6, z: RAMPE_Z, h: -PI / 2 }); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [14.8, 2.9, 3.6], vers: [18.0, 0.7, RAMPE_Z], angle: 48 },
  'pente-haut': { prep: (s) => { vide(s, { x: 23.6, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [17.0, 3.4, 4.0], vers: [21.8, 0.8, RAMPE_Z], angle: 46 },
  'quai-fiche': { prep: (s) => { s.monde.clearExercise(); vide(s, { x: QUAI_X, z: -15.6, h: PI }, { quai: { trailer: true, locked: true, leveler: 1 } }); }, pos: [24.2, 2.6, -14.2], vers: [22.0, 0.7, -20.0], angle: 50,
    points: () => ({ r1: [[23.4, 2.15, -19.95]], r2: [[20.35, 0.5, -20.45]], r3: [[21.5, 0.02, -19.9]] }) },
  'quai-rouge': { prep: (s) => { s.monde.clearExercise(); vide(s, { x: QUAI_X, z: -15.6, h: PI }, { quai: { trailer: true, locked: false, leveler: 0 } }); }, pos: [22.6, 1.9, -16.4], vers: [22.9, 1.2, -20.0], angle: 44 },
  'stationnement-fiche': { prep: (s) => { vide(s, { x: -22, z: -10, h: PI }, { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, pos: [-17.2, 2.0, -14.2], vers: [-21.8, 0.75, -10.3], angle: 44,
    points: (s) => ({ r1: [pres(s.chariot, 0.55, 0.12, 1.2)], r2: [pres(s.chariot, 0.45, 1.45, -0.35)], r3: [pres(s.chariot, 0, 1.62, -0.15)] }) },
  'stationnement-libre': { prep: (s) => { vide(s, { x: -22, z: -10, h: PI }, { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, sansPlafond: true, pos: [-14.6, 5.6, -3.2], vers: [-23.4, 0.4, -10.6], angle: 48 },
  'stationnement-pente': { prep: (s) => { vide(s, { x: 17.6, z: RAMPE_Z, h: PI / 2 }, { frein: true, moteur: false }); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); s.chariot.driver.visible = false; }, pos: [14.8, 2.4, 4.0], vers: [17.8, 0.6, RAMPE_Z], angle: 46 },
  'stationnement-leve': { prep: (s) => { vide(s, { x: -22, z: -10, h: PI }, { fourches: 0.7, incl: 0, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, pos: [-17.2, 2.0, -14.2], vers: [-21.8, 0.75, -10.3], angle: 44 },
};

export function ouvrir(canvas) {
  const s = creerScene(canvas, { ratio: 1 });
  const { rendu, scene, camera, monde, chariot } = s;
  chariot.on((t, d) => s.phase?.evenement(t, d));
  const fond = scene.background, brume = scene.fog;
  const cam = { pos: new THREE.Vector3(), vers: new THREE.Vector3(), angle: 46 };
  const poser = (c) => { camera.position.copy(c.pos); camera.fov = c.angle; camera.updateProjectionMatrix(); camera.lookAt(c.vers); };
  const V = (c) => ({ pos: new THREE.Vector3(...c.pos), vers: new THREE.Vector3(...c.vers), angle: c.angle });
  const neuf = () => { s.defaut?.(); s.defaut = null; s.phase = null; s.palette = null; s.vr = 0; chariot.driver.visible = true; scene.background = fond; scene.fog = brume; monde.root.visible = true; for (const m of monde.ceilingMats) m.visible = true; };

  let film = null, ip = -1, fait = 0, avant = null;
  const PAS = 1 / 120;
  const cadrer = (p, dt, coupe) => {
    const but = V(p.camera(s));
    if (coupe) { cam.pos.copy(but.pos); cam.vers.copy(but.vers); cam.angle = but.angle; avant = null; poser(cam); return; }
    if (p.suivi) { const k = 1 - Math.exp(-p.suivi * dt); cam.pos.lerp(but.pos, k); cam.vers.lerp(but.vers, k); cam.angle += (but.angle - cam.angle) * k; poser(cam); return; }
    const u = avant ? borner(s.t / 0.9, 0, 1) : 1, k = u * u * (3 - 2 * u);
    cam.pos.lerpVectors(avant ? avant.pos : but.pos, but.pos, k); cam.vers.lerpVectors(avant ? avant.vers : but.vers, but.vers, k);
    cam.angle = avant ? avant.angle + (but.angle - avant.angle) * k : but.angle;
    poser(cam);
  };
  const api = {
    s, taille(l, h) { rendu.setSize(l, h, false); camera.aspect = l / h; camera.updateProjectionMatrix(); },
    films: Object.fromEntries(Object.entries(FILMS).map(([k, l]) => { let t = 0; return [k, l.map((p) => ({ id: p.id, de: +t.toFixed(2), a: +(t += p.d).toFixed(2) }))]; })),
    choisir(id) { film = FILMS[id]; ip = -1; neuf(); },
    // à appeler dans l'ordre du temps : la physique avance à pas fixe
    image(t) {
      let n = 0, debut = 0;
      while (n < film.length - 1 && t >= debut + film[n].d - 1e-6) debut += film[n++].d;
      const p = film[n], nouveau = n !== ip;
      let coupe = false;
      if (nouveau) {
        coupe = ip < 0 || !!p.net;
        avant = { pos: cam.pos.clone(), vers: cam.vers.clone(), angle: cam.angle };
        ip = n; s.plan = p; s.t = 0; fait = 0;
        if (p.debut) { const d = s.defaut; if (p.id !== 'fissure' && p.id !== 'signaler') neuf(); else s.defaut = d; p.debut(s); }
        cadrer(p, 0, coupe);
      }
      while (fait < t - debut - 1e-9) {
        const dt = Math.min(1 / 60, t - debut - fait);
        fait += dt; s.t = fait;
        if (s.phase) { if (!p.fige) s.phase.avancer(dt); } else {
          if (p.conduite) { const n2 = Math.max(1, Math.round(dt / PAS)), e = p.conduite(s); for (let k = 0; k < n2; k++) chariot.update(dt / n2, e, monde); }
          monde.update(dt, chariot);
        }
        p.chaque?.(s, dt);
        chariot.syncMesh();
        cadrer(p, dt, false);
      }
      rendu.render(scene, camera);
      return { t, volant: chariot.steer, penche: chariot.tipping, x: chariot.x, y: chariot.y, z: chariot.z, v: chariot.v, fourche: chariot.forkY, roulis: chariot.roll, perdu: monde.pallets.some((q) => !Number.isFinite(q.mesh.position.y)) };
    },
    vue(id) {
      neuf();
      if (id.startsWith('piece-')) return api.piece(id.slice(6));
      const v = VUES[id];
      v.prep(s);
      chariot.syncMesh();
      for (const m of monde.ceilingMats) m.visible = !v.sansPlafond;   // vue plongeante : les poutres cachent le sol
      poser(V(v.camera ? v.camera(s) : v));
      rendu.render(scene, camera);
      camera.updateMatrixWorld();
      const points = {};
      for (const [k, liste] of Object.entries(v.points?.(s) || {})) {
        points[k] = liste.map((q) => { const w = new THREE.Vector3(q[0], q.length > 2 ? q[1] : 0, q.at(-1)).project(camera); return [Math.round((w.x + 1) * 600), Math.round((1 - w.y) * 450)]; });
      }
      return points;
    },
    piece(id) {
      vide(s, POSE_PIECE, { ceinture: id === 'ceinture', fourches: 0.1, incl: 0 });
      chariot.driver.visible = false;
      monde.root.visible = false;
      scene.background = new THREE.Color(0xdfe5ea); scene.fog = null;
      const eteindre = eclairer(chariot, id);
      poser(V(vuePiece(chariot, id)));
      rendu.render(scene, camera);
      eteindre();
      return {};
    },
    vues: [...Object.keys(VUES), ...Object.keys(PIECES).map((k) => `piece-${k}`)],
  };
  return api;
}
window.Film = { ouvrir };
