// Films et images de la formation, rendus par outils/rendre.mjs (jamais chargés par le participant).
import { creerScene, placer, THREE } from './scene.js';
import { Forklift } from '../../../../src/forklift.js';
import { suivre, VOIE_Z, DEBUT_VIRAGE_X } from './trajet.js';
import { viser, droite, arret, repos, marcher, borner, retenirCap, Phase } from './conduite.js';
import { DEMOS } from '../../../../src/demos.js';
import { bayInfo, DOCK, RAMP, PLATFORM } from '../../../../src/world.js';
import { textTexture } from '../../../../src/textures.js';
import { PIECES, POSE_PIECE, centre, vuePiece, eclairer } from './pieces.js';
import { equilibre, transparent } from './equilibre.js';
import { fissure, huile, cale, etiquette, crochet, calesRemorque, CROCHET, CALE_REMORQUE } from './defauts.js';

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
  klaxon: (s) => ({ pos: pres(s.chariot, -1.0, 2.25, -0.25), vers: pres(s.chariot, 0.05, 1.55, -0.6), angle: 50 }),
  fourches: (s) => ({ pos: pres(s.chariot, 1.7, 1.15, 2.9), vers: pres(s.chariot, 0, 0.35, 0.8), angle: 42 }),
  cle: (s) => ({ pos: pres(s.chariot, -1.0, 2.2, -0.2), vers: pres(s.chariot, -0.12, 1.42, -0.25), angle: 42 }),
  frein: (s) => ({ pos: pres(s.chariot, 1.2, 1.95, -0.9), vers: pres(s.chariot, 0.32, 1.3, -0.35), angle: 48 }),
  dos: (s) => ({ pos: pres(s.chariot, 1.9, 2.6, -4.6), vers: pres(s.chariot, 0, 1.0, 1.4), angle: 46 }),
};
const glisse = (a, b, k) => ({ pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k), vers: a.vers.map((v, i) => v + (b.vers[i] - v) * k), angle: a.angle + (b.angle - a.angle) * k });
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
// Gestes visibles : la main quitte sa prise et va sur une commande. k de 0 (prise normale) à 1 (main sur la commande)
const MAINS = { gauche: 'spinner', droite: 'liftKnob' };
function main(s, cote, objet, k, [x, y, z] = [0, 0, 0]) {
  const f = s.chariot, nom = MAINS[cote];
  s.mains ||= {};
  const m = s.mains[cote] ||= { prise: f[nom], relais: new THREE.Object3D() };
  if (!m.relais.parent) f.bodyGroup.add(m.relais);
  // la clé est plus loin que la longueur du bras : l'épaule avance un peu, comme quand on se penche
  const bras = f.arms.find((x) => (cote === 'gauche') === (x.sx > 0));
  m.epaule ??= bras.shoulder.z; bras.shoulder.z = m.epaule + (objet === f.key ? 0.14 * k : 0);
  f.root.updateMatrixWorld(true);
  const a = m.prise.getWorldPosition(new THREE.Vector3()), b = objet.localToWorld(new THREE.Vector3(x, y, z));
  m.relais.position.copy(f.bodyGroup.worldToLocal(a.lerp(b, k)));
  f[nom] = m.relais;
}
function lacher(s) { for (const [cote, m] of Object.entries(s.mains || {})) { s.chariot[MAINS[cote]] = m.prise; s.chariot.arms.find((x) => (cote === 'gauche') === (x.sx > 0)).shoulder.z = m.epaule; m.relais.removeFromParent(); } s.mains = null; }
// aller (de t0 à t0 + 0,7 s), tenir, revenir (0,6 s) : le rythme d'une main
const geste = (t, t0, t1) => borner(Math.min((t - t0) / 0.7, (t1 - t) / 0.6), 0, 1) ** 2 * (3 - 2 * borner(Math.min((t - t0) / 0.7, (t1 - t) / 0.6), 0, 1));
const FREIN_MAIN = [0, 0.2, 0], CLE = [0, 0.09, 0];
// Personne debout dans le repère du chariot, tournée vers un point de ce repère
function personne(s, [lx, lz], [vx, vz]) {
  const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0), q = pres(s.chariot, lx, 0, lz);
  p.scripted = true; p.x = q[0]; p.z = q[2];
  p.mesh.position.set(p.x, 0, p.z);
  tourner(s, p, vx, vz);
  return p;
}
function tourner(s, p, vx, vz) { const r = pres(s.chariot, vx, 0, vz); p.h = Math.atan2(r[0] - p.x, r[2] - p.z); p.mesh.rotation.y = p.h; }
// regarder de près : la tête se penche, le bras montre la pièce (k de 0 à 1)
function regarder(p, k) { p.fig.head.rotation.x = 0.55 * k; p.arms[0].rotation.x = -0.75 * k; }
const PARC = { x: -22, z: -9.6, h: 0 };
const INSPECTION = { x: -14, z: -9.5, h: 0.5 };
const bouger = (t, d, a, b) => { const u = borner(t / d, 0, 1), k = u * u * (3 - 2 * u); return a + (b - a) * k; };

// Un plan = { id (nommé dans le contenu), d (s), debut (nouvelle scène), conduite, chaque, camera, net (coupe sans fondu) }
// Dehors, au pied du quai : le crochet de retenue et les roues de la remorque
const DEHORS = { pos: [26.0, -0.1, -20.9], vers: [22.2, -0.75, -21.75], angle: 42 };
// Dans l'entrepôt, devant la porte : le voyant de près, puis le niveleur
const VOYANT = { pos: [22.7, 1.85, -17.2], vers: [22.9, 1.35, -19.9], angle: 40 }, NIVELEUR = { pos: [23.7, 2.2, -17.5], vers: [21.8, 0.15, -20.2], angle: 48 };
function attendreQuai(s, niveleur) { vide(s, { x: QUAI_X, z: -14.4, h: PI }, { quai: { trailer: true, locked: false, leveler: niveleur ? 1 : 0, tractor: true } }); porter(s); }
const FILMS = {
  inspection: [
    { id: 'fourches', d: 6.0, debut: (s) => { inspecter(s); s.personne = personne(s, [1.8, 2.7], [0.4, 1.3]); },
      chaque: (s, dt) => { const p = s.personne, q = pres(s.chariot, 1.25, 0, 2.0); if (s.t > 0.3 && marcher(p, q[0], q[2], 0.9, dt)) { tourner(s, p, 0.2, 0.9); s.arrivee ??= s.t; regarder(p, bouger(s.t - s.arrivee, 0.9, 0, 1)); } },
      camera: (s) => (s.t < 3.6 ? { pos: pres(s.chariot, bouger(s.t, 3.6, -1.6, -1.9), 1.7, bouger(s.t, 3.6, 4.9, 4.4)), vers: pres(s.chariot, 0.75, 0.8, 1.0), angle: 45 } : { pos: pres(s.chariot, -0.75, bouger(s.t - 3.6, 2.4, 1.1, 1.7), 2.5), vers: pres(s.chariot, 0, bouger(s.t - 3.6, 2.4, 0.45, 1.5), 0.45), angle: 42 }) },
    { id: 'pneus', d: 5.0, net: true, debut: (s) => { inspecter(s); s.personne = personne(s, [1.6, -2.0], [1.5, 0]); },
      chaque: (s, dt) => { const p = s.personne, q = pres(s.chariot, 1.4, 0, -0.75); if (marcher(p, q[0], q[2], 0.9, dt)) { tourner(s, p, 0.6, 0); s.arrivee ??= s.t; regarder(p, bouger(s.t - s.arrivee, 0.8, 0, 1)); } },
      camera: (s) => (s.t < 2.8 ? { pos: pres(s.chariot, bouger(s.t, 2.8, 3.3, 3.1), 1.4, 2.3), vers: pres(s.chariot, 0.85, 0.8, -0.3), angle: 44 } : { pos: pres(s.chariot, bouger(s.t - 2.8, 2.2, 1.9, 1.7), 0.75, 0.9), vers: pres(s.chariot, 0.5, 0.36, 0), angle: 40 }) },
    { id: 'fissure', d: 3.6, net: true, debut: (s) => { inspecter(s); s.defaut = fissure(s.chariot); },
      camera: (s) => ({ pos: pres(s.chariot, 0.75, 0.55, bouger(s.t, 3, 2.6, 1.5)), vers: pres(s.chariot, 0.24, 0.12, 0.5), angle: 32 }) },
    { id: 'chute', d: 4.0, net: true, debut: (s) => { vide(s, INSPECTION, { fourches: 0.75, incl: 0 }); s.palette = porter(s, { loadH: 0.8 }, 0.75); s.defaut = fissure(s.chariot); }, conduite: () => arret(), chaque: briser,
      camera: (s) => ({ pos: pres(s.chariot, 3.5, 1.5, 3.4), vers: pres(s.chariot, 0.2, 0.65, 0.9), angle: 44 }) },
    { id: 'signaler', d: 3.8, net: true, debut: (s) => { inspecter(s); s.defaut = fissure(s.chariot); s.personne = personne(s, [1.5, 1.7], [2.7, 1.9]); s.responsable = personne(s, [2.75, 1.9], [1.5, 1.7]); },
      chaque: (s) => { const k = bouger(s.t - 0.5, 0.8, 0, 1); s.personne.arms[0].rotation.set(-1.1 * k, 0, -0.9 * k); s.responsable.fig.head.rotation.set(0.25 * k, 0.5 * k, 0); s.personne.fig.head.rotation.y = 0.15 * Math.sin(s.t * 2); },
      camera: (s) => ({ pos: pres(s.chariot, 1.9, 1.8, 6.0), vers: pres(s.chariot, 1.3, 0.9, 0.8), angle: 42 }) },
    { id: 'arret', d: 3.6, net: true, debut: (s) => { inspecter(s); s.defaut = fissure(s.chariot); s.etiquette = etiquette(s.chariot); },
      camera: (s) => ({ pos: pres(s.chariot, bouger(s.t, 3.6, 1.0, 0.6), 1.75, bouger(s.t, 3.6, 4.6, 4.0)), vers: pres(s.chariot, 0, 1.0, 0), angle: 42 }) },
  ],
  depart: [
    { id: 'boucler', d: 4.4, debut: (s) => vide(s, { x: -24, z: VOIE_Z, h: PI / 2 }, { ceinture: false, moteur: false, frein: true }),
      conduite: () => repos(), chaque: (s) => { const k = borner((s.t - 0.6) / 2.4, 0, 1); s.chariot.beltReach = k; s.chariot.belt = k >= 0.65; }, camera: P.ceinture },
    { id: 'demarrer', d: 3.0, conduite: () => repos(), chaque: (s) => { const f = s.chariot; f.engineOn = s.t > 1.3; main(s, 'droite', f.key, geste(s.t, 0.2, 2.7), CLE); }, camera: P.cle },
    // il tourne la tête et regarde derrière, desserre le frein, puis part
    { id: 'regarder', d: 7.0, conduite: (s) => (s.t > 4.8 ? droite(s.chariot, 0, VOIE_Z, PI / 2, 1.3) : repos()),
      chaque: (s) => { const f = s.chariot; f.driverLook = s.t > 0.8 && s.t < 2.8 ? 1 : 0; f.headYaw = 1.2 * bouger(s.t - 0.8, 0.6, 0, 1) * (1 - bouger(s.t - 2.6, 0.5, 0, 1)); f.parkBrake = s.t < 4.4; main(s, 'gauche', f.parkLever, geste(s.t, 3.2, 4.9), FREIN_MAIN); },
      camera: (s) => glisse({ pos: [-23.4, 2.35, 2.5], vers: [-24.6, 1.45, -1.0], angle: 44 }, { pos: [-19.8, 2.5, 3.6], vers: [-22.6, 1.0, -1.0], angle: 48 }, bouger(s.t - 4.3, 1.4, 0, 1)) },
    { id: 'sans', d: 4.2, net: true, debut: (s) => { lacher(s); basculer(s, -24.2, false); }, conduite: (s) => brusque(s.chariot), camera: (s) => glisse(P.ceinture(s), FACE(s.chariot), bouger(s.t - 2.2, 1.1, 0, 1)) },
    { id: 'ejecte', d: 4.2, net: true, conduite: (s) => brusque(s.chariot), camera: () => ({ ...CHUTE(), vers: [-13.1, 0.6, 1.9], angle: 47 }) },
    { id: 'attache', d: 6.0, net: true, debut: (s) => basculer(s, -18, true), conduite: (s) => brusque(s.chariot), camera: (s) => (s.t < 1.5 ? P.ceinture(s) : { pos: [-18.4, 2.6, 6.2], vers: [bouger(s.t - 2.5, 2, -13.2, -12.3), 0.8, bouger(s.t - 2.5, 2, 1.2, 2.0)], angle: bouger(s.t - 3, 2, 46, 32) }) },
    { id: 'toujours', d: 4.2, net: true, debut: (s) => vide(s, { x: -24, z: VOIE_Z, h: PI / 2 }, { ceinture: false, moteur: false, frein: true }),
      conduite: () => repos(), chaque: (s) => { const k = borner((s.t - 0.4) / 2.2, 0, 1); s.chariot.beltReach = k; s.chariot.belt = k >= 0.65; }, camera: P.ceinture },
  ],
  virage: [
    { id: 'ralentir', d: 4.6, debut: (s) => { vide(s, { x: -21.4, z: VOIE_Z, h: PI / 2 }); s.chariot.v = 2.4; }, conduite: (s) => suivre(s.chariot, s.chariot.x < -18 ? 2.4 : 1.1), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'tourner', d: 5, conduite: (s) => suivre(s.chariot, 1.1), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'vite', d: 2.9, net: true, debut: (s) => basculer(s, -22, true), conduite: (s) => brusque(s.chariot), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'renverse', d: 3.4, conduite: (s) => brusque(s.chariot), camera: (s) => FACE(s.chariot), suivi: 3.5 },
    { id: 'encore', d: 4.4, net: true, debut: (s) => { vide(s, { x: -21, z: VOIE_Z, h: PI / 2 }); s.chariot.v = 2.4; }, conduite: (s) => suivre(s.chariot, s.chariot.x < -18 ? 2.4 : 1.1), camera: (s) => DERRIERE(s.chariot), suivi: 3.5 },
    { id: 'stable', d: 6.0, conduite: (s) => suivre(s.chariot, 1.1), camera: (s) => DERRIERE(s.chariot), suivi: 3.5 },
  ],
  charge: [
    { id: 'engager', d: 4.6, debut: (s) => { vide(s, { x: -14, z: -14.6, h: 0 }, { fourches: 0.05, incl: 0 }); s.palette = s.monde.addPallet({ id: 'P1', x: -14, z: -12.2, h: 0, mass: 500 }); },
      conduite: (s) => (s.chariot.insertion(s.chariot, s.palette) < 0.985 ? droite(s.chariot, -14, 0, 0, 0.42) : arret()), camera: (s) => ({ pos: [-10.9, 1.1, -12.1], vers: [-14, 0.6, -13.1], angle: 50 }) },
    { id: 'basse', d: 5.2, conduite: (s) => (s.t < 1.2 ? arret({ lift: s.chariot.forkY < 0.14 ? 0.4 : 0, tilt: s.t > 0.4 ? 1 : 0 }) : droite(s.chariot, -14, 0, 0, 1.0)), camera: (s) => ({ pos: [-10.4, 1.5, -10.4], vers: [-14, 0.6, borner(s.chariot.z + 0.3, -13.6, -9)], angle: 48 }), suivi: 4 },
    { id: 'haute', d: 4.0, net: true, debut: (s) => { transport(s, -18.7, 1.75); s.personne = attendre(s, -14.2, -6.3); }, conduite: (s) => droite(s.chariot, -14, 0, 0, 2.3), camera: ALLEE, suivi: 3 },
    { id: 'freine', d: 6.4, conduite: (s) => (s.chariot.z < -12.2 ? droite(s.chariot, -14, 0, 0, 2.3) : arret({ brake: 0.8 })), chaque: verser, camera: ALLEE, suivi: 3 },
    { id: 'eloigner', d: 4.4, net: true, debut: (s) => { lacher(s); transport(s, -10.7, 0.15, 0); s.personne = attendre(s, -14.2, -6.3); }, conduite: () => arret(),
      chaque: (s, dt) => { if (s.t > 0.5) ecarter(s, dt); }, camera: ALLEE, suivi: 3 },
    { id: 'doucement', d: 5.0, conduite: (s) => droite(s.chariot, -14, 0, 0, borner((-7.7 - s.chariot.z) * 0.8, 0, 1.1)), chaque: ecarter, camera: ALLEE, suivi: 3 },
  ],
  pietons: [
    { id: 'approcher', d: 4.4, debut: demo('pieton', 'good', 4.2), camera: fixe([-14.6, 2.8, 4.4], [-3.0, 0.9, 4.8], 40) },
    { id: 'klaxonner', d: 3.0, chaque: (s) => main(s, 'gauche', s.chariot.hornBtn, geste(s.t, 0.6, 2.6), [0, 0.03, 0]), camera: P.klaxon },
    { id: 'vite', d: 3.2, net: true, debut: (s) => { lacher(s); demo('pieton', 'bad', 5.8)(s); }, camera: fixe([-15.5, 5.2, 9.4], [-7.0, 0.6, 3.6], 46) },
    { id: 'heurt', d: 2.6, camera: fixe([-15.5, 5.2, 9.4], [-7.6, 0.6, 3.8], 46) },
    { id: 'ceder', d: 4.2, net: true, debut: demo('pieton', 'good', 11.0), camera: fixe([-15.5, 3.5, 9.5], [-8, 0.8, 4], 46) },
    { id: 'repartir', d: 3.4, camera: fixe([-15.5, 3.5, 9.5], [-8, 0.8, 4], 46) },
  ],
  pente: [
    { id: 'monter', d: 5.0, debut: (s) => { vide(s, { x: 13.2, z: RAMPE_Z, h: PI / 2 }); porter(s); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, 1.5), camera: PENTE_BAS, suivi: 3 },
    { id: 'descendre', d: 5.0, net: true, debut: (s) => { vide(s, { x: 22.4, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, -1.3), camera: PENTE, suivi: 3 },
    { id: 'bas', d: 2.9, net: true, debut: (s) => { vide(s, { x: 23.6, z: RAMPE_Z, h: -PI / 2 }, { incl: 0 }); s.palette = porter(s, { loadH: 0.9 }); s.chariot.v = 2.2; }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, -PI / 2, 2.4), camera: PENTE, suivi: 3 },
    { id: 'glisse', d: 3.4, conduite: () => arret({ brake: 0.85 }), chaque: glisser, camera: PENTE, suivi: 3 },
    { id: 'recule', d: 4.6, net: true, debut: (s) => { vide(s, { x: 21.4, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); }, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, -1.2), camera: PENTE_BAS, suivi: 3 },
    { id: 'droit', d: 4.0, conduite: (s) => droite(s.chariot, 0, RAMPE_Z, PI / 2, -1.2), camera: PENTE_BAS, suivi: 3 },
  ],
  quai: [
    // le crochet monte contre le pare-chocs ; le voyant passe au vert ; le niveleur se déploie
    { id: 'retenue', d: 4.0, debut: (s) => { attendreQuai(s, false); s.ajouts = [crochet(s.scene)]; }, conduite: () => arret(), chaque: (s) => s.ajouts[0].monter(bouger(s.t - 0.9, 1.5, 0, 1)), camera: () => ({ ...DEHORS, vers: [22.2, -0.75, -21.15] }) },
    { id: 'voyant', d: 6.0, net: true, debut: (s) => { attendreQuai(s, false); s.monde.dock.offset = 0.24; fosse(s); }, conduite: () => arret(),
      chaque: (s) => { const q = s.monde.dock; q.locked = s.t > 1.2; if (s.t > 2.4 && !q.levTarget) s.monde.dockToggleLeveler(); }, camera: (s) => glisse(VOYANT, NIVELEUR, bouger(s.t - 1.9, 1.0, 0, 1)) },
    { id: 'entrer', d: 5.4, debut: demo('remorque', 'good', 6.4), camera: fixe([25.7, 2.6, -13.9], [21.1, 0.7, -18.6], 50) },
    { id: 'rouge', d: 5.4, net: true, debut: demo('remorque', 'bad', 7.0), chaque: (s) => { s.monde.dock.locked = false; }, camera: (s) => (s.t < 2.0 ? VOYANT : { pos: [25.4, 2.4, -14.6], vers: [22.0, 0.6, -20], angle: 46 }) },
    { id: 'chute', d: 4.6, net: true, debut: demo('remorque', 'bad', 12.0), chaque: retenirChute, camera: (s) => (s.creux > 0.3 ? { pos: [27.0, 1.7, -22.6], vers: [21.5, 0.0, -21.2], angle: 54 } : { pos: [25.4, 2.4, -14.6], vers: [22.0, 0.6, -20], angle: 46 }) },
    { id: 'vert', d: 4.4, net: true, debut: (s) => { attendreQuai(s, true); s.monde.dock.locked = false; }, conduite: () => arret(), chaque: (s) => { s.monde.dock.locked = s.t > 1.8; }, camera: () => VOYANT },
    { id: 'lentement', d: 5.0, net: true, debut: demo('remorque', 'good', 7.4), camera: fixe([25.7, 2.6, -13.9], [21.1, 0.7, -18.6], 50) },
  ],
  stationnement: [
    { id: 'abaisser', d: 5.0, debut: (s) => vide(s, { x: -22, z: -9.6, h: PI }, { fourches: 0.35 }),
      conduite: (s) => (s.chariot.z > -10.8 ? droite(s.chariot, -22, 0, PI, Math.min(1.0, 0.3 + (s.chariot.z + 10.8))) : arret({ lift: s.t > 2.6 ? -0.35 : 0, tilt: s.t > 2.6 && s.chariot.tilt > 0.002 ? -1 : 0 })),
      camera: (s) => ({ pos: [-18.7, 1.2, -14.8], vers: [-21.9, 0.55, -11.7], angle: 44 }) },
    { id: 'freiner', d: 5.2, net: true, conduite: () => arret({ lift: -0.6, tilt: 0 }), chaque: (s) => { s.chariot.forkY = Math.max(0, s.chariot.forkY - 0.01); const f = s.chariot; if (s.t > 1.5) f.parkBrake = true; if (s.t > 3.5) f.engineOn = false; main(s, 'gauche', f.parkLever, geste(s.t, 0.4, 2.4), FREIN_MAIN); main(s, 'droite', f.key, geste(s.t, 2.3, 5.2), CLE); }, camera: (s) => (s.t < 2.5 ? P.frein(s) : P.cle(s)) },
    { id: 'desserre', d: 5.0, net: true, debut: (s) => { lacher(s); vide(s, { x: 20.2, z: RAMPE_Z, h: PI / 2 }, { moteur: false, fourches: 0.1 }); s.chariot.driver.visible = false; },
      conduite: () => repos(), chaque: rouler, camera: (s) => (s.t < 2.0 ? P.frein(s) : PENTE_BAS(s)), suivi: 3 },
    { id: 'roule', d: 3.6, conduite: () => repos(), chaque: rouler, camera: PENTE_BAS, suivi: 3 },
    { id: 'plat', d: 4.4, net: true, debut: (s) => { vide(s, { x: -22, z: -10.8, h: PI }, { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, conduite: () => repos(),
      camera: (s) => ({ pos: [bouger(s.t, 4.4, -17.4, -18.2), 2.4, bouger(s.t, 4.4, -15.6, -15.0)], vers: [-22, 0.6, -11.4], angle: 44 }) },
  ],
};
// Chariot arrêté pour l'inspection, sans cariste, fourches au sol
function inspecter(s) { s.chariot.forkGroups[1].rotation.x = 0; vide(s, INSPECTION, { ceinture: false, moteur: false, frein: true, fourches: 0, incl: 0 }); s.chariot.driver.visible = false; s.arrivee = undefined; }
// la fourche fissurée cède à 1,2 s : la charge perd son appui de ce côté, roule sur l'autre fourche et tombe
const CHUTE_CHARGE = [[0, 0, 0.82, 0], [0.45, 0.2, 0.72, 0.5], [0.8, 0.72, 0.62, 1.1], [1.0, 1.0, 0.5, PI / 2]];   // t, vers la gauche, hauteur, roulis
function briser(s) {
  const f = s.chariot, p = s.palette, u = borner((s.t - 1.2) / 0.35, 0, 1);
  f.forkGroups[1].rotation.x = 1.0 * u * u;
  if (s.t < 1.35) return;
  if (p.carried) { p.carried = false; f.carried = null; f.carriedLocal = null; }
  const t = Math.min(s.t - 1.35, 1), k = Math.max(1, CHUTE_CHARGE.findIndex((c) => c[0] >= t)), A = CHUTE_CHARGE[k - 1], B = CHUTE_CHARGE[k], v = (t - A[0]) / (B[0] - A[0]);
  const [, lx, y, roulis] = A.map((c, i) => c + (B[i] - c) * v), q = pres(f, lx, y, 1.13);
  p.mesh.position.set(...q); p.mesh.rotation.set(0, f.h, -roulis, 'YXZ');
}
function PENTE(s) { const x = borner(s.chariot.x, 15, 21); return { pos: [x - 2.0, 2.9, 4.75], vers: [x + 0.2, 0.75, RAMPE_Z], angle: 56 }; }
// La charge voyage vers l'emplacement où un travailleur l'attend
function ALLEE(s) {
  // le travailleur rejoint son allée : le chariot, la charge et lui restent ensemble dans l'image
  if (s.plan?.id === 'eloigner' || s.plan?.id === 'doucement') return { pos: [-5.7, 2.7, -5.2], vers: [-14, 1.1, -7.3], angle: 52 };
  const z = borner(s.chariot.z + 2.6, -15.6, -8.1); return { pos: [-6.6, 2.7, z + 2.2], vers: [-14, 1.15, z], angle: 52 };
}
function transport(s, z, haut, v = 2.3) { vide(s, { x: -14, z, h: 0 }); s.palette = porter(s, { loadH: 0.9 }, haut); s.chariot.v = v; }
function attendre(s, x, z) { const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.scripted = true; p.x = x; p.z = z; p.h = PI; p.mesh.position.set(x, 0, z); p.mesh.rotation.y = PI; return p; }
// le travailleur rejoint l'allée des piétons, puis se retourne vers le chariot
function ecarter(s, dt) { const p = s.personne; if (marcher(p, -15.6, -4.0, 1.2, dt)) { p.h += (2.4 - p.h) * Math.min(1, 4 * dt); p.mesh.rotation.y = p.h; } }
// Freinage, charge haute : le chariot ralentit plus vite que la charge, qui glisse, dépasse le bout des fourches, pique et tombe.
// Le travailleur recule ; le cariste serre le frein, arrête le moteur et regarde le travailleur.
function verser(s, dt) {
  const f = s.chariot, p = s.palette, m = p.mesh;
  if (p.carried && f.v < 2.1 && s.plan.id === 'freine') {
    p.carried = false; f.carried = null; f.carriedLocal = null;
    p.baseY = 6;   // sa trajectoire est tracée ici : elle n'arrête pas le chariot
    s.chute = { z: m.position.z, y: m.position.y, y0: m.position.y, v: f.v, vy: 0, a: 0, w: 0, t: 0 };
  }
  const c = s.chute;
  if (!c || p.carried) return;
  c.t += dt;
  const devant = c.z - f.z - 1.6;                       // la charge a dépassé le bout des fourches de tant
  if (c.y > 0.62 || c.a < PI / 2) {
    if (devant < 0.05) c.v = Math.max(0.75, c.v - 1.3 * dt);
    else { c.w = Math.min(2.6, c.w + 5 * dt); c.a = Math.min(PI / 2, c.a + c.w * dt); if (c.a > 0.35) { c.vy += 9.8 * dt; c.y = Math.max(0.6 * Math.sin(c.a), c.y - c.vy * dt); } }
    c.z += c.v * dt;
  }
  m.position.set(m.position.x, c.y, c.z); m.rotation.set(c.a, 0, 0);
  if (c.t > 0.3) {
    const q = s.personne, u = borner((c.t - 0.45) / 1.5, 0, 1);
    marcher(q, -14.8, -4.6, 1.5, dt); q.h = PI - 0.1; q.mesh.rotation.y = q.h;
    if (u < 1) for (const b of q.arms) b.rotation.x = -1.3 * Math.sin(PI * u);
  }
  if (s.t > 2.6) { main(s, 'gauche', f.parkLever, geste(s.t, 2.7, 4.6), FREIN_MAIN); if (s.t > 3.7) f.parkBrake = true; main(s, 'droite', f.key, geste(s.t, 4.2, 6.3), CLE); if (s.t > 5.4) f.engineOn = false; }
}
function PENTE_BAS(s) { const x = borner(s.chariot.x, 9, 21); return { pos: [x - 2.0, 2.9, 4.75], vers: [x + 0.2, 0.75, RAMPE_Z], angle: 56 }; }
// la charge, du côté du bas, glisse des fourches au freinage : une seule glissade, puis elle repose sur la rampe
const PENTE_RAMPE = RAMP.h / (RAMP.x1 - RAMP.x0), solRampe = (x) => borner((x - RAMP.x0) * PENTE_RAMPE, 0, RAMP.h);
function glisser(s, dt) {
  const f = s.chariot, p = s.palette, m = p.mesh;
  if (p.carried && s.t > 0.3) {
    p.carried = false; f.carried = null; f.carriedLocal = null;
    p.baseY = 6;   // sa trajectoire est tracée ici : elle n'arrête pas le chariot
    s.glissade = { x: m.position.x, v: Math.abs(f.v), ecart: f.x - m.position.x, haut: m.position.y - solRampe(m.position.x), q: m.quaternion.clone() };
  }
  const g = s.glissade;
  if (!g || p.carried) return;
  g.v = Math.max(0, g.v - 1.1 * dt);
  g.x -= g.v * dt;
  // les fourches portent la charge jusqu'à leur bout ; elle descend ensuite sur la rampe, l'avant d'abord
  const sorti = borner((f.x - g.x - g.ecart - 0.3) / 0.6, 0, 1), k = sorti * sorti * (3 - 2 * sorti);
  m.position.set(g.x, solRampe(g.x) + g.haut * (1 - k), m.position.z);
  m.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.09 * Math.sin(Math.PI * sorti)).multiply(g.q);
}
// le camion s'arrête : le chariot reste coincé, basculé entre le quai et la remorque
function penche(f) { const e = f.bodyGroup.matrixWorld.elements; return Math.abs(Math.asin(borner(e[9] / Math.hypot(e[8], e[9], e[10]), -1, 1))); }
function retenirChute(s) {
  const i = penche(s.chariot);
  if (i > (s.creux || 0)) s.creux = i;
  else if (s.creux > 0.3) s.phase.fige = true;
}
// chariot sans cariste, frein desserré : il descend la rampe
function rouler(s, dt) {
  const f = s.chariot;
  s.vr = s.t < 2.4 && s.plan.id === 'desserre' ? 0 : (s.vr || 0) + (f.x > RAMP.x0 ? 0.6 : -0.7) * dt;
  s.vr = Math.max(0, s.vr);
  f.v = -s.vr;
}
// allure constante, trop grande ; le cariste tourne tard et à fond, à la vitesse d'une main : la physique renverse le chariot
// (rythme réel, remarque du propriétaire : au plus 10 km/h et 1,7 tour de volant par seconde, vérifié par tests/films.mjs)
// Marche arrière : le cariste est déjà tourné et regarde derrière le chariot
const enArriere = (fl) => { fl.driverLook = 1; fl.lookAmt = 1; fl.headYaw = 1.45; };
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

// Porte de sortie et extincteur au mur, dégagés
function sortie(scene, x = -26.4) {
  const g = new THREE.Group(), boite = (l, h, p, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, h, p), new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 })); m.position.set(x, y, z); g.add(m); };
  boite(1.25, 2.25, 0.08, 0x5a6068, 0, 1.12, 0); boite(1.05, 2.1, 0.1, 0x2b7399, 0, 1.05, 0.01); boite(0.7, 0.07, 0.08, 0xd5dade, 0, 1.02, 0.09);
  const corps = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.5, 18), new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.5 }));
  corps.position.set(1.9, 1.0, 0.14); g.add(corps); boite(0.1, 0.12, 0.1, 0x1c1c1c, 1.9, 1.3, 0.14);
  g.position.set(x, 0, -19.75); scene.add(g);
  const fin = [panneau(scene, 'SORTIE', [x, 2.55, -19.7], 0, { bg: '#0b6b3a', color: '#fff', border: '#fff' }), panneau(scene, 'EXTINCTEUR', [x + 1.9, 1.75, -19.7], 0, { bg: '#c62828', color: '#fff', border: '#fff', font: 'bold 74px sans-serif' })];
  return () => { g.removeFromParent(); fin.forEach((f) => f()); };
}
function panneau(scene, texte, [x, y, z], h, style) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.32), new THREE.MeshBasicMaterial({ map: textTexture(texte, { w: 512, h: 205, bg: '#ffffff', color: '#111', font: 'bold 120px sans-serif', border: '#da3a42', ...style }) }));
  m.position.set(x, y, z); m.rotation.y = h; scene.add(m);
  return () => m.removeFromParent();
}

// ---------------------------------------------------------------- Images fixes
// points : endroits [x, z] ou [x, y, z] projetés à l'écran pour les repères
// Sol uni, clair : l'image montre seulement la machine
function studio(s) {
  const uni = new THREE.Mesh(new THREE.CircleGeometry(40, 48), new THREE.MeshStandardMaterial({ color: 0xdfe5ea, roughness: 0.95 }));
  uni.rotation.x = -PI / 2; uni.position.set(s.chariot.x, 0.012, s.chariot.z); uni.receiveShadow = true;
  const fond = s.scene.background;
  s.scene.add(uni); s.monde.root.visible = false; s.scene.background = new THREE.Color(0xdfe5ea); s.scene.fog = null;
  (s.ajouts ||= []).push(() => { uni.removeFromParent(); s.monde.root.visible = true; s.scene.background = fond; });
}
// Autres chariots de la même image (comparaison) ; ils disparaissent avec elle
function autre(s, pose, reglages, charge) {
  const avant = new Set(s.scene.children), f = new Forklift(s.scene);
  f.blueSpotRear.material.visible = false;
  placer(f, pose); Object.assign(f, { tilt: 0, headYaw: 0, ...reglages });
  if (charge) { const q = s.monde.addPallet({ id: 'P2', x: 0, z: 0, mass: 500, loadH: 0.9, ...charge }); f.attach(q, f.forkY); f.updateCarried(); }
  f.syncMesh();
  (s.ajouts ||= []).push(() => { for (const o of [...s.scene.children]) if (!avant.has(o) && (o === f.root || o.isLight || o === f.blueSpotRear)) o.removeFromParent(); f.root.removeFromParent(); });
  return f;
}
// La plaque de capacité, agrandie dans un coin de l'image : on la lit sans changer de vue
function plaqueAgrandie(s) {
  const g = new THREE.Group(), t = document.createElement('canvas'), l = 0.86, h = 0.4; t.width = 1032; t.height = 480;
  const x = t.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1032, 480); x.fillStyle = '#1e516d'; x.fillRect(0, 0, 1032, 130);
  x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.font = 'bold 74px sans-serif'; x.fillText('Capacité', 40, 68);
  x.fillStyle = '#12161c'; ['Jusqu\u2019à 3 m', 'Plus haut'].forEach((a, i) => { x.font = '68px sans-serif'; x.fillText(a, 40, 215 + i * 160); }); x.font = 'bold 80px sans-serif'; x.textAlign = 'right'; ['2 000 kg', '1 200 kg'].forEach((a, i) => x.fillText(a, 1000, 215 + i * 160));
  x.fillRect(40, 292, 952, 4);
  const image = new THREE.CanvasTexture(t); image.colorSpace = THREE.SRGBColorSpace;
  const carre = (w, k, mat, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, k), mat); o.position.z = z; o.renderOrder = 20 + z * 100; g.add(o); };
  carre(l + 0.03, h + 0.03, new THREE.MeshBasicMaterial({ color: 0x1e516d, depthTest: false, transparent: true, toneMapped: false }), 0);
  carre(l, h, new THREE.MeshBasicMaterial({ map: image, depthTest: false, transparent: true, toneMapped: false }), 0.01);
  s.incruste = g;
}
// Plancher de remorque percé : planches manquantes, bords cassés
function planchePercee(s) {
  const f = new THREE.Shape(), bord = [[-0.42, -0.3], [-0.1, -0.36], [0.05, -0.27], [0.4, -0.33], [0.36, -0.05], [0.45, 0.12], [0.33, 0.34], [0.02, 0.27], [-0.14, 0.37], [-0.44, 0.3], [-0.36, 0.05]];
  bord.forEach(([x, y], i) => f[i ? 'lineTo' : 'moveTo'](x, y));
  const g = new THREE.Group(), plan = (e, c, y) => { const o = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshBasicMaterial({ color: c })); o.rotation.x = -PI / 2; o.scale.setScalar(e); o.position.y = y; g.add(o); };
  plan(1.09, 0xd9b27c, 0.012); plan(1, 0x0b0d10, 0.016);
  for (const [x, z, a] of [[-0.28, 0.1, 0.25], [0.24, -0.12, -0.2]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.5), new THREE.MeshStandardMaterial({ color: 0xb98a52, roughness: 0.9 })); b.position.set(x, 0.0, z); b.rotation.set(0.5, a, 0.12); g.add(b); }
  g.position.set(QUAI_X, 0.004, -22.6); s.scene.add(g);
  (s.ajouts ||= []).push(() => g.removeFromParent());
}
// Le vide entre le quai et la remorque, dans l'ombre
function fosse(s) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.6), new THREE.MeshBasicMaterial({ color: 0x07090c }));
  m.rotation.x = -PI / 2; m.position.set(QUAI_X, -0.06, DOCK.wallZ - 0.3); s.scene.add(m);
  (s.ajouts ||= []).push(() => m.removeFromParent());
}
const ESSAI = { x: -14, z: -10, h: 0.35 };
const VUES = {
  couverture: { prep: (s) => { vide(s, { x: -15.2, z: VOIE_Z, h: PI / 2 }); palettiers(s); porter(s); }, camera: (s) => ({ pos: pres(s.chariot, 4.9, 1.7, 2.6), vers: pres(s.chariot, 0.0, 1.02, 0.1), angle: 41 }) },
  'question-pieces': { prep: (s) => { vide(s, { x: -14, z: -12, h: 0 }, { incl: 0 }); porter(s, { mass: 1000 }); studio(s); }, camera: (s) => ({ pos: pres(s.chariot, 6.0, 1.7, 0.2), vers: pres(s.chariot, 0, 1.02, -0.25), angle: 42 }),
    points: (s) => ({ A: [pres(s.chariot, 0.5, 0.85, -1.75)], B: [pres(s.chariot, 0.5, 1.3, 0.62)], C: [pres(s.chariot, 0.45, 2.2, -0.75)] }) },
  'question-equilibre': { prep: (s) => { vide(s, { x: -14, z: -10, h: 0.5 }, { incl: 0 }); porter(s, { mass: 1000 }, 2.3); autre(s, { x: -10.6, z: -11.8, h: 0.5 }, { forkY: 0.15 }, { mass: 1000 }); studio(s); }, pos: [-8.4, 2.4, -2.6], vers: [-12.15, 1.6, -10.4], angle: 39,
    points: (s) => ({ A: [pres(s.chariot, 0, 0.05, 2.35)], B: [[-9.45, 0.05, -9.75]] }) },
  'equilibre-centre': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -9, h: 0 }, { incl: 0 }); const q = equilibre(s); q.montrer('basse', true); s.ajouts = [() => q.retirer()]; }, pos: [-9.9, 3.9, -13.0], vers: [-14, 0.75, -9.4], angle: 42 },
  'inspection-essai': { prep: (s) => { vide(s, ESSAI, { ceinture: false, frein: true, fourches: 0, incl: 0 }); s.chariot.driver.visible = false; }, camera: (s) => ({ pos: pres(s.chariot, 0.1, 1.98, -1.0), vers: pres(s.chariot, 0.02, 0.98, -0.12), angle: 72 }),
    points: (s) => ({ r1: [mondeDe(s.chariot.pedals['pedale-frein'])], r2: [mondeDe(s.chariot.spinner)], r3: [mondeDe(s.chariot.hornBtn)] }) },
  'depart-regarder': { prep: (s) => { vide(s, { x: -14, z: -9, h: PI }); enArriere(s.chariot); personne(s, [0.7, -4.4], [-3, -4.4]); }, camera: (s) => ({ pos: pres(s.chariot, 3.9, 2.1, 1.5), vers: pres(s.chariot, 0.25, 0.95, -1.9), angle: 48 }) },
  'depart-seul': { prep: (s) => { vide(s, ESSAI); const p = personne(s, [1.9, 0.0], [0, -0.6]); p.arms[0].rotation.x = -0.9; s.chariot.headYaw = 0.9; main(s, 'gauche', s.chariot.bodyGroup, 1, [0.62, 1.95, -0.35]); s.chariot.syncMesh(); }, camera: (s) => ({ pos: pres(s.chariot, 3.6, 2.1, 3.1), vers: pres(s.chariot, 0.85, 1.12, -0.25), angle: 40 }) },
  'virage-arriere': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -9, h: 0.5 }); s.chariot.steer = -0.9; s.chariot.syncMesh(); personne(s, [2.1, -2.2], [0, -1.2]); }, camera: (s) => ({ pos: pres(s.chariot, 1.6, 6.4, -4.6), vers: pres(s.chariot, 0.45, 0.3, -0.9), angle: 42 }),
    points: (s) => ({ arriere: [[0.55, -1.75], [0.95, -1.95], [1.35, -2.0], [1.75, -1.95]].map(([x, z]) => pres(s.chariot, x, 0.6, z)) }) },
  'charge-engagee': { prep: (s) => { vide(s, { x: -14, z: -13.4, h: 0 }, { incl: 0, fourches: 0.05 }); const p = s.monde.addPallet({ id: 'P1', x: -14, z: -12.27, h: 0, mass: 500 }); s.chariot.attach(p, 0.06, true); s.chariot.updateCarried(); s.chariot.syncMesh(); }, camera: (s) => ({ pos: pres(s.chariot, 3.6, 1.7, 4.0), vers: pres(s.chariot, 0, 0.95, 0.2), angle: 42 }) },
  'question-stationnement': { sansPlafond: true, prep: (s) => { const bas = { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }; vide(s, { x: -22, z: -10.7, h: 0 }, bas); s.chariot.driver.visible = false;
      for (const [x, z, h, fourche] of [[-26.0, -12.2, 0.25, 1.1], [-17.6, -17.2, 0.25, 0]]) { const f = autre(s, { x, z, h }, { forkY: fourche, parkBrake: true, engineOn: false }); f.driver.visible = false; }
      s.ajouts.push(sortie(s.scene, -18.4)); }, pos: [-20.0, 4.2, -2.6], vers: [-21.7, 0.9, -13.0], angle: 48,
    points: () => ({ A: [[-26.0, 2.9, -12.4]], B: [[-22, 2.9, -10.9]], C: [[-17.6, 2.9, -17.4]] }) },
  'verif-hauteur': { prep: (s) => { const i = bayInfo('B', 0, 0); vide(s, { x: i.x, z: i.z + (i.face === 0 ? 1 : -1) * 0, h: 0 }, { incl: 0 }); s.monde.clearExercise(); const h = i.face === 0 ? PI : 0, k = i.face === 0 ? 1 : -1; placer(s.chariot, { x: i.x, z: (k > 0 ? i.maxZ : i.minZ) + k * 1.75, h }); porter(s, { mass: 1700, load: 'blocks', loadH: 0.9 }); s.ajouts = [panneau(s.scene, '1 700 kg', pres(s.chariot, 0.64, 0.75, 1.2), h + PI / 2)]; plaqueAgrandie(s); }, camera: (s) => ({ pos: pres(s.chariot, 6.0, 2.0, -1.2), vers: pres(s.chariot, 0.3, 1.75, 0.75), angle: 52 }) },
  'verif-personne': { prep: (s) => { vide(s, { x: -14, z: -9, h: 0 }, { fourches: 0.1, incl: 0 }); const p = personne(s, [1.0, 2.0], [0.1, 1.0]); p.arms[0].rotation.x = -0.75; p.arms[1].rotation.x = -2.5; }, camera: (s) => ({ pos: pres(s.chariot, 3.6, 1.9, 4.2), vers: pres(s.chariot, 0.35, 1.05, 0.6), angle: 42 }) },
  'verif-virage': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -11, h: 0 }); personne(s, [1.75, -1.5], [1.75, 6]); }, camera: (s) => ({ pos: pres(s.chariot, 0.9, 5.2, -6.4), vers: pres(s.chariot, 0, 0.3, 1.1), angle: 44 }),
    points: (s) => ({ virage: [[-1.05, 1.5], [-1.1, 2.1], [-1.4, 2.7], [-2.1, 3.1], [-3.0, 3.2]].map(([x, z]) => pres(s.chariot, x, 0.02, z)) }) },
  'inspection-devie': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -14.5, h: 0 }, { fourches: 0.1 }); }, camera: (s) => ({ pos: pres(s.chariot, -1.4, 8.0, -3.4), vers: pres(s.chariot, 0.8, 0.2, 1.7), angle: 44 }),
    points: (s) => ({ devie: [[0.1, 2.0], [0.25, 2.9], [0.7, 3.7], [1.5, 4.3], [2.5, 4.6]].map(([x, z]) => pres(s.chariot, x, 0.02, z)) }) },
  'verif-frein': { prep: (s) => { vide(s, ESSAI, { ceinture: false }); s.chariot.driver.visible = false; const l = []; s.chariot.pedals['pedale-frein'].traverse((o) => { if (o.isMesh) { l.push([o, o.material]); o.material = o.material.clone(); o.material.color.set(0x5fb0dd); } }); s.ajouts = [() => l.forEach(([o, m]) => { o.material = m; })]; }, camera: (s) => vuePiece(s.chariot, 'pedales', { zoom: 0.95 }) },
  'verif-vide': { prep: (s) => { vide(s, { x: 22.6, z: RAMPE_Z, h: PI / 2 }); placer(s.chariot, { x: 24.4, z: RAMPE_Z, h: PI }); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, sansPlafond: true, pos: [17.6, 4.3, 4.6], vers: [22.4, 0.9, RAMPE_Z], angle: 50 },
  'verif-plancher': { prep: (s) => { VUES['quai-fiche'].prep(s); s.chariot.root.visible = false; (s.ajouts ||= []).push(() => { s.chariot.root.visible = true; }); planchePercee(s); }, pos: [21.6, 2.0, -18.3], vers: [21.6, 0.25, -22.4], angle: 48 },
  accueil: { prep: (s) => { vide(s, { x: -15.5, z: VOIE_Z, h: PI / 2 }); palettiers(s); porter(s, { id: 'P7' }); }, pos: [-9.2, 2.2, -4.0], vers: [-14.9, 1.0, -0.6], angle: 46 },
  'inspection-fiche': { prep: (s) => { vide(s, INSPECTION, { ceinture: false, moteur: false, frein: true, fourches: 0, incl: 0 }); s.chariot.driver.visible = false; }, camera: (s) => ({ pos: pres(s.chariot, 2.9, 1.7, 4.2), vers: pres(s.chariot, 0, 0.75, 0.2), angle: 44 }),
    points: (s) => ({ r1: [pres(s.chariot, 0.1, 1.0, 0.55)], r2: [pres(s.chariot, 0.75, 0.45, 0.0)], r3: [pres(s.chariot, 0.55, 0.02, 1.25)], r4: [pres(s.chariot, -0.1, 1.45, -0.1)] }) },
  'inspection-signaler': { prep: (s) => { VUES['inspection-fiche'].prep(s); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); const q = pres(s.chariot, 1.35, 0, 1.75), r = pres(s.chariot, 0.25, 0, 0.75); p.h = Math.atan2(r[0] - q[0], r[2] - q[2]); p.mesh.position.set(q[0], 0, q[2]); p.mesh.rotation.y = p.h; p.arms[1].rotation.x = -0.75; p.fig.head.rotation.x = 0.4; s.defaut = fissure(s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 0.6, 1.9, 6.4), vers: pres(s.chariot, 1.0, 0.85, 0.6), angle: 40 }) },
  'inspection-fissure': { prep: (s) => { VUES['inspection-fiche'].prep(s); s.defaut = fissure(s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 0.75, 0.5, 1.6), vers: pres(s.chariot, 0.24, 0.14, 0.5), angle: 34 }) },
  'inspection-huile': { prep: (s) => { VUES['inspection-fiche'].prep(s); s.defaut = huile(s.scene, s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 4.1, 2.0, 2.9), vers: pres(s.chariot, 0, 0.6, 0.0), angle: 44 }),
    points: (s) => ({ r1: [pres(s.chariot, 0.1, 1.0, 0.55)], r2: [pres(s.chariot, 0.75, 0.45, 0.0)], r3: [pres(s.chariot, 0.95, 0.02, 1.15)], r4: [centre(s.chariot, 'plaque').toArray()] }) },
  'depart-formation': { prep: (s) => { vide(s, { x: -14, z: -10, h: 0.35 }); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); const q = pres(s.chariot, 1.7, 0, -1.3), r = pres(s.chariot, 0, 0, -0.5); p.h = Math.atan2(r[0] - q[0], r[2] - q[2]); p.mesh.position.set(q[0], 0, q[2]); p.mesh.rotation.y = p.h; p.arms[0].rotation.x = -1.0; }, camera: (s) => ({ pos: pres(s.chariot, 4.0, 2.1, 2.6), vers: pres(s.chariot, 0.7, 1.15, -0.3), angle: 42 }) },
  'depart-ceinture': { prep: (s) => vide(s, { x: -14, z: -10, h: 0.35 }), camera: (s) => ({ ...P.ceinture(s) }), points: (s) => ({ r1: [pres(s.chariot, 0.0, 1.38, -0.85)] }) },
  'depart-bascule': { prep: (s) => { basculer(s, -16, true); for (let k = 0; k < 1200 && s.chariot.roll < 0.75; k++) { s.chariot.update(1 / 120, brusque(s.chariot), s.monde); retenirCap(s.chariot); } }, camera: (s) => ({ ...CHUTE(), vers: [s.chariot.x, 1.0, s.chariot.z], angle: 24 }) },
  'depart-sans': { prep: (s) => vide(s, { x: -14, z: -10, h: 0.35 }, { ceinture: false }), camera: (s) => P.ceinture(s) },
  fiche: { sansPlafond: true, prep: (s) => vide(s, { x: -16.9, z: VOIE_Z, h: PI / 2 }), pos: [-6.6, 6.8, -7.8], vers: [-13.7, 0.2, 0.4], angle: 47,
    points: () => ({ ligne: [[-15.2, VOIE_Z], [-13.1, VOIE_Z]], virage: [[-13.1, VOIE_Z], [-12.2, -0.92], [-11.2, -0.45], [-10.5, 0.4], [-10.2, 1.5], [-10.2, 3.6]], r1: [[-13.9, -2.1]], r2: [[-10.0, -1.3]] }) },
  approche: { prep: (s) => vide(s, { x: -16.4, z: VOIE_Z, h: PI / 2 }), pos: [-22.2, 3.4, 0.4], vers: [-12.4, 0.5, 0.0], angle: 52,
    points: () => ({ virage: [[-13.6, VOIE_Z], [-12.8, VOIE_Z], [-11.4, -0.5], [-10.5, 0.4], [-10.2, 1.6], [-10.2, 4.2]] }) },
  endroit: { sansPlafond: true, prep: (s) => vide(s, { x: -19.4, z: VOIE_Z, h: PI / 2 }), pos: [-6.0, 10.2, -9.4], vers: [-14.4, 0, 0.9], angle: 47,
    points: () => ({ trajet: [[-17.6, VOIE_Z], [-13.0, VOIE_Z], [-12.0, -0.88], [-11.1, -0.35], [-10.5, 0.5], [-10.2, 1.6], [-10.2, 5.8]], A: [[-15.4, VOIE_Z]], B: [[-11.1, -0.35]], C: [[-10.2, 4.0]] }) },
  'virage-triangle': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -10, h: PI / 2 }, { incl: 0 }); s.ajouts = [transparent(s.chariot)]; studio(s); }, camera: (s) => ({ pos: pres(s.chariot, 2.9, 4.3, 1.5), vers: pres(s.chariot, 0, 0.25, -0.65), angle: 36 }),
    points: (s) => { const a = pres(s.chariot, 0.5, 0.02, 0), b = pres(s.chariot, -0.5, 0.02, 0), c = pres(s.chariot, 0, 0.02, -1.6); return { triangle: [a, b, c, a], r1: [a, b], r2: [c] }; } },
  'equilibre-levier': { prep: (s) => { vide(s, { x: -14, z: -12, h: 0 }, { incl: 0 }); porter(s, { mass: 1000 }); }, camera: (s) => ({ pos: pres(s.chariot, 6.4, 1.5, -0.4), vers: pres(s.chariot, 0, 0.95, -0.45), angle: 44 }),
    points: (s) => ({ r1: [pres(s.chariot, 0.5, 0.75, 1.15)], r2: [pres(s.chariot, 0.5, 0.95, -1.95)], r3: [pres(s.chariot, 0.5, 0.1, 0.0)], A: [pres(s.chariot, 0.5, 0.95, -1.95)], B: [pres(s.chariot, 0.3, 2.15, -0.5)], C: [pres(s.chariot, 0.5, 0.33, 0.0)] }) },
  'virage-poids': { sansPlafond: true, prep: (s) => { vide(s, { x: -14, z: -9, h: 0 }, { incl: 0 }); const q = equilibre(s); q.montrer('virage', true); s.ajouts = [() => q.retirer()]; s.sol = q.sol(); }, pos: [-8.6, 4.2, -13.2], vers: [-13.9, 0.95, -9.1], angle: 42,
    points: (s) => ({ r1: [s.sol] }) },
  'charge-plaque': { prep: (s) => vide(s, { x: -14, z: -10, h: 0.35 }), camera: (s) => vuePiece(s.chariot, 'plaque', { zoom: 0.62 }) },
  'charge-engager': { prep: (s) => { vide(s, { x: -14, z: -13.4, h: 0 }, { incl: 0, fourches: 0.05 }); const p = s.monde.addPallet({ id: 'P1', x: -14, z: -12.27, h: 0, mass: 500 }); s.chariot.attach(p, 0.06, true); s.chariot.updateCarried(); s.chariot.syncMesh(); }, pos: [-9.6, 1.5, -11.4], vers: [-14, 0.85, -13.0], angle: 42,
    points: (s) => ({ r1: [pres(s.chariot, 0.5, 1.12, 0.6)], r2: [pres(s.chariot, 0.5, 1.15, 1.35)] }) },
  'charge-basse': { prep: (s) => { vide(s, { x: -14, z: -9.2, h: 0 }); porter(s); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.mesh.position.set(-15.4, 0, -4.0); p.mesh.rotation.y = 2.8; }, pos: [-9.2, 2.3, -2.0], vers: [-14.6, 0.75, -6.7], angle: 50,
    points: (s) => ({ r1: [pres(s.chariot, 0.55, 0.1, 1.0)], r2: [[-15.0, 1.2, -4.3]], r3: [pres(s.chariot, 0.4, 1.75, 0.3)] }) },
  'charge-haute': { prep: (s) => { vide(s, { x: -14, z: -12.4, h: 0 }); porter(s, {}, 2.0); }, pos: [-19.4, 2.2, -8.6], vers: [-14, 1.5, -11.9], angle: 48 },
  'charge-lourde': { prep: (s) => { vide(s, { x: -14, z: -13.6, h: 0 }, { incl: 0, fourches: 0.05 }); s.monde.addPallet({ id: '3 000 kg', x: -14, z: -11.2, h: 0, mass: 3000, load: 'blocks', loadH: 0.8 }); s.ajouts = [panneau(s.scene, '3 000 kg', [-13.3, 0.6, -11.2], PI / 2)]; }, pos: [-9.9, 1.8, -9.4], vers: [-14, 0.8, -12.2], angle: 44 },
  'pietons-intersection': { prep: (s) => { vide(s, { x: -3.4, z: 5, h: -PI / 2 }); palettiers(s); const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.mesh.position.set(-9.6, 0, 1.2); p.mesh.rotation.y = 0; }, sansPlafond: true, pos: [-15.4, 7.2, 10.4], vers: [-7.4, 0.3, 3.8], angle: 44,
    points: () => ({ trajet: [[-5.6, 5], [-7.9, 5]], pieton: [[-9.8, 2.1], [-10.0, 7.4]], r1: [[-5.6, 6.0]], r2: [[-7.3, 6.0]], r3: [[-8.6, 5]] }) },
  'pietons-cabine': { prep: (s) => { vide(s, { x: -1.2, z: 5, h: -PI / 2 }); palettiers(s); s.chariot.driver.visible = false; const p = s.monde.addPedestrian([[0, 0], [0, 0]], 0); p.mesh.position.set(-5.4, 0, 6.1); p.mesh.rotation.y = 0; }, camera: (s) => ({ pos: pres(s.chariot, 0.62, 2.05, -0.5), vers: pres(s.chariot, 0.75, 1.15, 4), angle: 56 }) },
  'pietons-recul': { prep: (s) => { vide(s, { x: -14, z: -9, h: PI }); porter(s, { loadH: 1.9 }); enArriere(s.chariot); }, camera: (s) => ({ pos: pres(s.chariot, 4.0, 2.0, -3.3), vers: pres(s.chariot, 0.1, 1.0, -1.1), angle: 48 }),
    points: (s) => ({ recul: [pres(s.chariot, 0.3, 0.02, -2.15), pres(s.chariot, 0.3, 0.02, -2.75)], r1: [pres(s.chariot, 0, 2.05, -1.6)] }) },
  'pietons-charge': { prep: (s) => { vide(s, { x: -14, z: -13, h: 0 }); porter(s, { loadH: 1.9 }); personne(s, [-2.2, 4.6], [2, 5]); personne(s, [2.3, 7.4], [-2, 7]); }, camera: (s) => ({ pos: pres(s.chariot, 1.7, 2.35, -3.4), vers: pres(s.chariot, -0.1, 1.35, 1.2), angle: 46 }) },
  'pente-fiche': { prep: (s) => { vide(s, { x: 17.6, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [14.2, 2.9, 3.6], vers: [18.0, 0.7, RAMPE_Z], angle: 48,
    points: () => ({ haut: [[17.2, 2.75, RAMPE_Z], [20.4, 2.99, RAMPE_Z]], bas: [[18.2, 0.3, RAMP.z0 - 0.35], [15.7, 0.12, RAMP.z0 - 0.35]], r1: [[16.75, 2.72, RAMPE_Z]], r2: [[18.65, 0.33, RAMP.z0 - 0.35]] }) },
  'pente-droit': { sansPlafond: true, prep: (s) => { vide(s, { x: 16.6, z: RAMPE_Z, h: PI / 2 }); porter(s); enArriere(s.chariot); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [10.2, 5.4, 6.2], vers: [18.2, 0.4, 10.4], angle: 44,
    points: () => ({ droit: [[18.6, 0.36, RAMPE_Z], [22.6, 0.62, RAMPE_Z]] }) },
  'pente-vide': { prep: (s) => { vide(s, { x: 17.6, z: RAMPE_Z, h: -PI / 2 }); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [14.8, 2.9, 3.6], vers: [18.0, 0.7, RAMPE_Z], angle: 48,
    points: () => ({ bas: [[18.6, 2.86, RAMPE_Z], [15.4, 2.62, RAMPE_Z]], haut: [[16.4, 0.16, RAMP.z0 - 0.35], [19.0, 0.36, RAMP.z0 - 0.35]], r1: [[19.05, 2.9, RAMPE_Z]], r2: [[15.95, 0.13, RAMP.z0 - 0.35]] }) },
  'pente-haut': { prep: (s) => { vide(s, { x: 23.6, z: RAMPE_Z, h: PI }); porter(s); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); }, pos: [17.0, 3.4, 4.0], vers: [21.8, 0.8, RAMPE_Z], angle: 46 },
  'quai-fiche': { prep: (s) => { s.monde.clearExercise(); vide(s, { x: QUAI_X, z: -15.6, h: PI }, { quai: { trailer: true, locked: true, leveler: 1 } }); }, pos: [24.2, 2.6, -14.2], vers: [22.0, 0.7, -20.0], angle: 50,
    points: () => ({ r1: [[23.4, 1.97, -19.95]], r3: [[21.5, 0.02, -19.9]], r4: [[21.5, 0.02, -23.2]] }) },
  'quai-niveleur': { prep: (s) => { s.monde.clearExercise(); vide(s, { x: QUAI_X, z: -15.6, h: PI }, { quai: { trailer: true, locked: true, leveler: 0, offset: 0.24 } }); fosse(s); s.chariot.root.visible = false; (s.ajouts ||= []).push(() => { s.chariot.root.visible = true; }); }, pos: [22.2, 2.9, -16.3], vers: [22.2, 0.7, -20.6], angle: 50 },
  'quai-retenue': { prep: (s) => { VUES['quai-fiche'].prep(s); s.ajouts = [crochet(s.scene), calesRemorque(s.scene)]; }, ...DEHORS,
    points: () => ({ r1: [[CROCHET[0] + 0.42, CROCHET[1] + 0.25, CROCHET[2]]], r2: [[CALE_REMORQUE[0] + 0.3, CALE_REMORQUE[1] - 0.05, CALE_REMORQUE[2] + 0.35]] }) },
  'quai-rouge': { prep: (s) => { s.monde.clearExercise(); vide(s, { x: QUAI_X, z: -15.6, h: PI }, { quai: { trailer: true, locked: false, leveler: 0 } }); }, pos: [22.6, 1.9, -16.4], vers: [22.9, 1.2, -20.0], angle: 44 },
  'stationnement-fiche': { prep: (s) => { vide(s, { x: -22, z: -10.8, h: PI }, { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, pos: [-26.3, 2.3, -14.6], vers: [-22.2, 0.8, -11.3], angle: 46,
    points: (s) => ({ r1: [pres(s.chariot, 0.55, 0.12, 1.2)], r2: [mondeDe(s.chariot.parkLever)], r3: [pres(s.chariot, 0.58, 0.95, -1.15)] }) },
  'stationnement-libre': { prep: (s) => { vide(s, { x: -22, z: -10.8, h: PI }, { fourches: 0, incl: 0, frein: true, moteur: false, ceinture: false }); s.chariot.driver.visible = false; s.ajouts = [sortie(s.scene)]; }, sansPlafond: true, pos: [-15.4, 4.2, -5.4], vers: [-23.4, 0.7, -13.4], angle: 50 },
  'stationnement-pente': { prep: (s) => { vide(s, { x: 17.6, z: RAMPE_Z, h: PI / 2 }, { frein: true, moteur: false }); for (let k = 0; k < 40; k++) s.chariot.update(1 / 120, arret(), s.monde); s.chariot.driver.visible = false; }, pos: [14.8, 2.4, 4.0], vers: [17.8, 0.6, RAMPE_Z], angle: 46 },
  'stationnement-cales': { prep: (s) => { VUES['stationnement-pente'].prep(s); s.defaut = cale(s.scene, s.chariot); }, pos: [13.6, 1.9, 5.2], vers: [17.4, 0.5, RAMPE_Z], angle: 40,
    points: (s) => ({ r2: [pres(s.chariot, 1.15, 0.12, -1.95)] }) },
  'stationnement-leve': { prep: (s) => { vide(s, { x: -22, z: -10.8, h: PI }, { fourches: 0.7, incl: 0, moteur: false, ceinture: false }); s.chariot.driver.visible = false; }, pos: [-17.2, 2.0, -14.2], vers: [-21.8, 0.75, -10.3], angle: 44 },
};

export function ouvrir(canvas) {
  const s = creerScene(canvas, { ratio: 1 });
  const { rendu, scene, camera, monde, chariot } = s;
  chariot.on((t, d) => s.phase?.evenement(t, d));
  const fond = scene.background, brume = scene.fog;
  const cam = { pos: new THREE.Vector3(), vers: new THREE.Vector3(), angle: 46 };
  const poser = (c) => { camera.position.copy(c.pos); camera.fov = c.angle; camera.updateProjectionMatrix(); camera.lookAt(c.vers); };
  const V = (c) => ({ pos: new THREE.Vector3(...c.pos), vers: new THREE.Vector3(...c.vers), angle: c.angle });
  const neuf = () => { lacher(s); chariot.forkGroups[1].rotation.x = 0; s.etiquette?.(); s.etiquette = null; s.defaut?.(); s.defaut = null; for (const f of s.ajouts || []) f(); s.ajouts = null; s.phase = null; s.creux = 0; s.palette = null; s.vr = 0; chariot.driver.visible = true; scene.background = fond; scene.fog = brume; monde.root.visible = true; for (const m of monde.ceilingMats) m.visible = true; };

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
        if (s.phase) { if (!p.fige && !s.phase.fige) s.phase.avancer(dt); } else {
          if (p.conduite) { const n2 = Math.max(1, Math.round(dt / PAS)), e = p.conduite(s); for (let k = 0; k < n2; k++) { chariot.update(dt / n2, e, monde); retenirCap(chariot); } }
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
      if (s.incruste) {   // coin supérieur droit de l'image
        const d = 1.6, hh = Math.tan(camera.fov * deg / 2) * d, ww = hh * camera.aspect, g = s.incruste;
        const b = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3());
        g.position.set(ww * 0.66 - b.x / 2, hh - b.y / 2 - 0.2, -d); camera.add(g); scene.add(camera);
      }
      rendu.render(scene, camera);
      s.incruste?.removeFromParent(); s.incruste = null;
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
