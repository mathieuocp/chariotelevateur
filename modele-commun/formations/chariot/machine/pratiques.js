// Les pratiques de la formation. Chaque pratique est décrite, jamais programmée au cas par cas :
//   commandes : commandes montrées et permises ; depart(c) : mise en place ; aide(c) : repères au sol (quand l'aide paraît)
//   etapes : [{ id, fait(c), action }] dans l'ordre ; action = commande mise en évidence
//   suivre(c, entree, dt) : mesures internes (jamais affichées) ; arrivee(c) : fin de l'essai
//   erreur(c) : geste à montrer dès que l'erreur se produit
//   gestes(c, cause) : gestes à améliorer, le plus important d'abord ; camera(c) : point de vue
// c = { chariot, monde, m (mesures), etape }
import { placer, THREE } from './scene.js';
import { VOIE_Z, ALLEE_X, DEPART, DEBUT_VIRAGE_X, ARRIVEE_Z, PORTES, DEMI_PORTE, ZONE_FREINAGE, TRAJET } from './trajet.js';
import { fissure, huile } from './defauts.js';
import { PIECES, vuePiece } from './pieces.js';
import { bayInfo, DOCK, RAMP } from '../../../../src/world.js';

const PI = Math.PI;
export const RAMPE_Z = (RAMP.z0 + RAMP.z1) / 2;
export const QUAI_X = (DOCK.x0 + DOCK.x1) / 2;
export const CHARGE = { x: -14, depart: -6.4, palette: -10.6, zone: { x0: -15.1, x1: -12.9, z0: -16.2, z1: -13.6 } };
export const INTERSECTION = { z: 5, attente: [-7.4, -0.4], fin: [-10.2, 10] };

// Seuils internes, à valider par le formateur. Aucun ne s'affiche.
const S = {
  virage: 0.5,        // force latérale ÷ celle qui soulève une roue
  rayon: 2.5, freinVirage: 0.3,
  haute: 0.45,        // fourches trop hautes pour rouler (m)
  intersection: 1.6, quai: 1.3, pente: 1.9,   // allure « lente » (m/s)
};
const vite = (c, s) => Math.abs(c.chariot.v) > s;
const dehors = (c, x0, x1, z0, z1) => c.chariot.x < x0 || c.chariot.x > x1 || c.chariot.z < z0 || c.chariot.z > z1;

// ------------------------------------------------------------------ Repères au sol
const matiere = (couleur, opacity) => new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
export function chevrons(x, z, h, longueur, n) {
  const g = new THREE.Group(), f = new THREE.Shape(), e = 0.42, l = 1.15;
  f.moveTo(0, -l); f.lineTo(e, -l); f.lineTo(e + 0.55, 0); f.lineTo(e, l); f.lineTo(0, l); f.lineTo(0.55, 0);
  const m0 = matiere(0xf2c200, 0.55);
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.ShapeGeometry(f), m0);
    m.rotation.x = -PI / 2;
    m.position.set((longueur * i) / n, 0.015, 0);
    m.renderOrder = 2;
    g.add(m);
  }
  g.position.set(x, 0, z); g.rotation.y = h - PI / 2;
  return g;
}
export function fleche(trajet, y = 0.014) {
  const L = 0.16, p = [], faces = [], [hx, hz] = typeof y === 'function' ? [0, 0] : [0, 0];
  const haut = (x, z) => (typeof y === 'function' ? y(x, z) : y) + hx + hz;
  let nx = 0, nz = 0, dx = 0, dz = 0;
  trajet.forEach(([x, z], i) => {
    const a = trajet[Math.max(0, i - 1)], b = trajet[Math.min(trajet.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    dx = (b[0] - a[0]) / d; dz = (b[1] - a[1]) / d; nx = -dz; nz = dx;
    p.push(x + nx * L, haut(x, z), z + nz * L, x - nx * L, haut(x, z), z - nz * L);
    if (i) { const k = 2 * i; faces.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  });
  const [x, z] = trajet.at(-1), k = p.length / 3, bx = x + dx * 0.9, bz = z + dz * 0.9;
  p.push(x + nx * 0.45, haut(x, z), z + nz * 0.45, x - nx * 0.45, haut(x, z), z - nz * 0.45, bx, haut(bx, bz), bz);
  faces.push(k, k + 1, k + 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setIndex(faces);
  const m = new THREE.Mesh(g, matiere(0x4590b7, 0.75));
  m.renderOrder = 2;
  return m;
}
export const palettiers = (monde) => {
  for (const [r, b, n] of [['B', 0, 0], ['B', 0, 1], ['A', 0, 0], ['A', 0, 1], ['B', 1, 0], ['A', 1, 0]]) {
    const i = bayInfo(r, b, n);
    monde.addPallet({ id: '—', x: i.x, z: i.z, h: r === 'A' ? 0 : PI, baseY: i.y, mass: 500, loadH: 1.1 });
  }
};
const porter = (c, options) => {
  const p = c.monde.addPallet({ id: 'P1', x: 0, z: 0, mass: 500, loadH: 0.9, ...options });
  c.chariot.attach(p, 0.15);
  c.chariot.updateCarried();
  c.palette = p;
};
const rampe = (x) => 0.02 + RAMP.h * Math.max(0, Math.min(1, (x - RAMP.x0) / (RAMP.x1 - RAMP.x0)));

// ------------------------------------------------------------------ Points de vue
const pres = (f, lx, y, lz) => [f.x + lx * Math.cos(f.h) + lz * Math.sin(f.h), (f.y || 0) + y, f.z - lx * Math.sin(f.h) + lz * Math.cos(f.h)];
export const VUES = {
  derriere: (c) => ({ pos: pres(c.chariot, 1.9, 4.6, -5.4), vers: pres(c.chariot, 0, 0.3, 3.2) }),
  // dans l'axe d'une allée : la caméra reste entre les palettiers
  allee: (c) => ({ pos: pres(c.chariot, 0.5, 4.6, -5.4), vers: pres(c.chariot, 0, 0.3, 3.2) }),
  // de côté : la hauteur des fourches se voit
  charge: (c) => ({ pos: pres(c.chariot, 3.4, 2.9, -3.9), vers: pres(c.chariot, 0, 0.35, 1.9) }),
  quai: (c) => ({ pos: pres(c.chariot, -2.7, 3.5, -5.0), vers: pres(c.chariot, 0.2, 0.7, 3.6) }),
  poste: (c) => ({ pos: pres(c.chariot, 2.5, 2.6, 1.0), vers: pres(c.chariot, 0, 1.25, -0.7), angle: 46 }),
  cote: (c) => ({ pos: pres(c.chariot, -5.4, 2.6, 2.4), vers: pres(c.chariot, 0, 0.7, 0.1), angle: 50 }),
};

// ------------------------------------------------------------------ Pratiques
const CONDUIRE = ['avancer', 'freiner', 'tourner'], DEUX_SENS = ['reculer', ...CONDUIRE];

export const PRATIQUES = {
  // Quatre points à regarder ; à chaque point, « En bon état » ou « À signaler »
  inspection: {
    inspection: true,
    defauts: ['fourches', 'sol'],
    points: ['fourches', 'pneus', 'sol', 'plaque'],
    depart(c) {
      placer(c.chariot, { x: -14, z: -9.5, h: 0.5 });
      Object.assign(c.chariot, { belt: false, engineOn: false, parkBrake: true, forkY: 0, tilt: 0 });
      c.chariot.driver.visible = false;
      c.chariot.syncMesh();
      const retirer = [huile(c.scene, c.chariot), fissure(c.chariot)];
      c.retirer = () => retirer.forEach((r) => r());
    },
    vue(c, point) {
      const f = c.chariot;
      return {
        fourches: { pos: pres(f, 0.9, 0.95, 2.6), vers: pres(f, 0, 0.18, 0.75), angle: 40 },
        pneus: { pos: pres(f, 2.7, 0.9, 0.2), vers: pres(f, 0.4, 0.42, -0.6), angle: 46 },
        sol: { pos: pres(f, 1.6, 1.7, 3.2), vers: pres(f, 0, 0.1, 0.8), angle: 44 },
        plaque: { ...vuePiece(f, 'plaque', { zoom: 0.72 }) },
      }[point];
    },
  },

  depart: {
    commandes: ['ceinture', 'moteur', 'frein', 'avancer', 'freiner'],
    depart(c) {
      placer(c.chariot, { x: -24, z: VOIE_Z, h: PI / 2 });
      Object.assign(c.chariot, { belt: false, engineOn: false, parkBrake: true });
      c.monde.addTargetZone(-17, -13.6, VOIE_Z - 1.3, VOIE_Z + 1.3, 'ARRIVÉE');
    },
    aide: () => [fleche([[-22, VOIE_Z], [-18, VOIE_Z]])],
    etapes: [
      { id: 'ceinture', action: 'ceinture', fait: (c) => c.chariot.belt },
      { id: 'moteur', action: 'moteur', fait: (c) => c.chariot.engineOn },
      { id: 'frein', action: 'frein', fait: (c) => !c.chariot.parkBrake },
      { id: 'avancer', action: 'avancer', fait: () => false },
    ],
    suivre(c) { if (vite(c, 0.15) && !c.chariot.belt) c.m.ceinture = true; },
    erreur: (c) => c.m.ceinture && !c.chariot.belt && 'ceinture',
    arrivee: (c) => c.chariot.x > -16.6,
    gestes: (c) => (c.m.ceinture ? ['ceinture'] : []),
    camera: (c) => (c.chariot.parkBrake || !c.chariot.engineOn || !c.chariot.belt && !vite(c, 0.1) ? VUES.poste(c) : VUES.derriere(c)),
  },

  virage: {
    commandes: CONDUIRE,
    depart(c) {
      placer(c.chariot, DEPART);
      for (const p of PORTES) for (const d of [-DEMI_PORTE, DEMI_PORTE]) c.monde.addCone(p.x + (p.axe === 'x' ? d : 0), p.z + (p.axe === 'z' ? d : 0));
      Object.assign(c.m, { x: DEPART.x, entree: 0, charge: 0, frein: 0 });
    },
    aide: () => [
      chevrons(ZONE_FREINAGE.x0, VOIE_Z, PI / 2, ZONE_FREINAGE.x1 - ZONE_FREINAGE.x0, 4),
      fleche([[ZONE_FREINAGE.x1 + 0.4, VOIE_Z], ...TRAJET.slice(1, -1), [ALLEE_X, 3.2]]),
    ],
    etapes: [
      { id: 'ralentir', action: 'freiner', fait: (c) => c.chariot.x > DEBUT_VIRAGE_X - 1 },
      { id: 'tourner', action: 'tourner', fait: () => false },
    ],
    suivre(c, entree, dt) {
      const f = c.chariot, v = Math.abs(f.v), seuil = DEBUT_VIRAGE_X - 0.8;
      // entrée du virage : force latérale que la vitesse donnerait sur le trajet prévu (limite de la physique, pas une vitesse choisie)
      if (c.m.x < seuil && f.x >= seuil) c.m.entree = v * v / S.rayon / f.aLatLimit;
      c.m.x = f.x;
      if (f.x > seuil && Math.abs(f.yawRate) > 0.2) {
        c.m.charge = Math.max(c.m.charge, f.liftRatio || 0);
        if (entree.brake > 0.2 && v > 1.2) c.m.frein += dt;
      }
    },
    // trop vite, juste avant le virage : il reste la place pour freiner
    erreur: (c) => (c.chariot.x > DEBUT_VIRAGE_X - 3.2 && c.chariot.x < DEBUT_VIRAGE_X && c.chariot.v ** 2 / S.rayon / c.chariot.aLatLimit > S.virage ? 'ralentir' : c.m.frein > S.freinVirage && 'freiner'),
    arrivee: (c) => c.chariot.z > ARRIVEE_Z && Math.abs(c.chariot.x - ALLEE_X) < 3,
    hors: (c) => dehors(c, -29, -5, -6, 9),
    gestes(c, cause) {
      const m = c.m, g = [];
      if (m.entree > S.virage) g.push('ralentir');
      if (m.frein > S.freinVirage) g.push('freiner');
      if (m.entree <= S.virage && m.charge > S.virage) g.push('tourner');
      if (m.cone || cause === 'obstacle') g.push('cones');
      if (cause === 'renverse' && !g.length) g.push('ralentir');
      return g;
    },
    camera: VUES.derriere,
  },

  charge: {
    commandes: ['lever', 'abaisser', ...DEUX_SENS],
    depart(c) {
      placer(c.chariot, { x: CHARGE.x, z: CHARGE.depart, h: PI });
      Object.assign(c.chariot, { forkY: 0.05, tilt: 0 });
      c.palette = c.monde.addPallet({ id: 'P1', x: CHARGE.x, z: CHARGE.palette, h: 0, mass: 500 });
      const z = CHARGE.zone;
      c.monde.addTargetZone(z.x0, z.x1, z.z0, z.z1, 'DÉPÔT');
      c.m.ins = 0;
    },
    aide: () => [fleche([[CHARGE.x, CHARGE.depart - 1.9], [CHARGE.x, CHARGE.palette + 1.7]])],
    etapes: [
      { id: 'engager', action: 'avancer', fait: (c) => !!c.chariot.carried || c.m.ins > 0.97 },
      { id: 'lever', action: 'lever', fait: (c) => !!c.chariot.carried && c.chariot.forkY > 0.13 },
      { id: 'rouler', action: 'avancer', fait: (c) => c.m.depose || !!c.chariot.carried && dansZone(c.palette) },
      { id: 'deposer', action: 'abaisser', fait: (c) => c.m.depose },
      { id: 'reculer', action: 'reculer', fait: () => false },
    ],
    suivre(c) {
      const f = c.chariot;
      if (!f.carried) c.m.ins = f.insertion(f, c.palette);
      f.noFwd = !f.carried && c.m.ins > 0.985;   // les fourches sont à fond : le chariot ne pousse pas la palette
      if (f.carried && vite(c, 0.25) && f.forkY > S.haute) c.m.haute = true;
    },
    evenement(c, type) {
      if (type === 'bad_engage') c.m.fond = true;
      if (type === 'placed') { c.m.depose = dansZone(c.palette); c.m.horsZone ||= !c.m.depose; }
      if (type === 'picked') c.m.horsZone = false;
      if (type === 'load_fall') c.m.chute = true;
    },
    erreur: (c) => (c.m.haute ? 'basse' : c.m.fond ? 'fond' : c.m.horsZone && 'depot'),
    arrivee: (c) => c.m.depose && !c.chariot.carried && c.m.ins < 0.02,
    hors: (c) => dehors(c, -20, -9, -19, -1),
    gestes(c, cause) {
      const g = [];
      if (c.m.haute || c.m.chute) g.push('basse');
      if (c.m.fond) g.push('fond');
      if (c.m.horsZone || cause === 'obstacle') g.push('depot');
      return g;
    },
    camera: VUES.charge,
  },

  pietons: {
    commandes: ['klaxon', ...CONDUIRE],
    depart(c) {
      placer(c.chariot, { x: 6, z: INTERSECTION.z, h: -PI / 2 });
      palettiers(c.monde);
      const [x, z] = INTERSECTION.attente;
      c.pieton = c.monde.addPedestrian([[x, z], [x, z]], 1.25);
      c.pieton.scripted = true;
      c.monde.addTargetZone(-16.8, -13.6, INTERSECTION.z - 1.4, INTERSECTION.z + 1.4, 'ARRIVÉE');
      Object.assign(c.m, { x: 6, entree: 0 });
    },
    aide: () => [chevrons(-0.6, INTERSECTION.z, -PI / 2, 3.6, 3), fleche([[-5.6, INTERSECTION.z], [-12, INTERSECTION.z]])],
    etapes: [
      { id: 'ralentir', action: 'freiner', fait: (c) => c.chariot.x < 1.5 && !vite(c, S.intersection) },
      { id: 'klaxonner', action: 'klaxon', fait: (c) => c.m.klaxon },
      { id: 'ceder', action: 'freiner', fait: (c) => c.m.passe },
      { id: 'repartir', action: 'avancer', fait: () => false },
    ],
    suivre(c, entree, dt) {
      const f = c.chariot, avant = f.x - 1.9;   // pointe des fourches
      if (!c.pieton.ko) c.monde.updatePedestrian(c.pieton, dt, null);   // la personne marche sans regarder le chariot
      if (f.horn && f.x < 4.5 && f.x > -8) c.m.klaxon = true;
      if (!c.m.parti && avant < -2.6) { c.m.parti = true; c.pieton.path = [INTERSECTION.attente, [-8.6, 2.4], INTERSECTION.fin]; c.pieton.idx = 1; }
      if (c.m.x > -3.4 && f.x <= -3.4) { c.m.vite = vite(c, S.intersection); c.m.muet = !c.m.klaxon; }
      c.m.x = f.x;
      const p = c.pieton;
      if (c.m.parti && p.z > INTERSECTION.z + 1.9) { c.m.passe = true; if (p.idx === 0) p.stopped = true; }
      if (!c.m.passe && c.m.parti && avant < -7.6 && vite(c, 0.2)) c.m.force = true;
    },
    erreur: (c) => (c.m.force ? 'ceder' : c.m.muet ? 'klaxonner' : c.m.vite && 'ralentir'),
    arrivee: (c) => c.chariot.x < -13.4,
    hors: (c) => dehors(c, -29, 14, 1.5, 9),
    gestes(c, cause) {
      const g = [];
      if (cause === 'heurt' || c.m.force) g.push('ceder');
      if (c.m.muet) g.push('klaxonner');
      if (c.m.vite) g.push('ralentir');
      return g.length || cause === 'arrivee' ? g : ['ralentir'];
    },
    camera: VUES.allee,
  },

  pente: {
    commandes: DEUX_SENS,
    depart(c) {
      placer(c.chariot, { x: 9.4, z: RAMPE_Z, h: PI / 2 });
      porter(c);
      c.monde.addTargetZone(24.6, 27.4, RAMPE_Z - 1.3, RAMPE_Z + 1.3, 'EN HAUT').group.position.y = RAMP.h;
    },
    aide: () => [fleche([[12.4, RAMPE_Z], [14, RAMPE_Z], [18, RAMPE_Z], [21, RAMPE_Z]], rampe)],
    etapes: [
      { id: 'monter', action: 'avancer', fait: (c) => c.m.haut },
      { id: 'arreter', action: 'freiner', fait: (c) => c.m.arrete },
      { id: 'descendre', action: 'reculer', fait: () => false },
    ],
    suivre(c) {
      const f = c.chariot;
      // la destination du bas s'affiche quand on y va : son panneau ne cache pas la montée
      if (f.x > 23.2 && !c.m.haut) { c.m.haut = true; c.monde.addTargetZone(8.2, 11, RAMPE_Z - 1.4, RAMPE_Z + 1.4, 'EN BAS'); }
      if (c.m.haut && !vite(c, 0.1)) c.m.arrete = true;
      if (f.x > RAMP.x0 && f.x < RAMP.x1) {
        if (Math.abs(Math.sin(f.h - PI / 2)) > 0.22) c.m.travers = true;
        if (c.m.haut && f.v < -S.pente) c.m.vite = true;
        if (c.m.haut && Math.sin(f.h) < 0) c.m.bas = true;   // la charge est du côté du bas
      }
    },
    erreur: (c) => (c.m.bas ? 'haut' : c.m.travers ? 'droit' : c.m.vite && 'lentement'),
    arrivee: (c) => c.m.haut && c.chariot.x < 10.6,
    hors: (c) => dehors(c, 2, 29, 6, 14.5),
    gestes(c, cause) {
      const g = [];
      if (c.m.bas) g.push('haut');
      if (c.m.travers || cause === 'obstacle' || cause === 'renverse') g.push('droit');
      if (c.m.vite) g.push('lentement');
      return g;
    },
    camera: (c) => (c.m.haut ? VUES.cote(c) : VUES.allee(c)),
  },

  quai: {
    commandes: ['retenue', 'niveleur', ...CONDUIRE],
    depart(c) {
      c.monde.dockReset({ trailer: true, locked: false, leveler: 0 });
      placer(c.chariot, { x: QUAI_X, z: -13.6, h: PI });
    },
    aide: () => [fleche([[QUAI_X, -16.2], [QUAI_X, -18.4]])],
    etapes: [
      { id: 'retenue', action: 'retenue', fait: (c) => c.monde.dock.locked },
      { id: 'niveleur', action: 'niveleur', fait: (c) => c.monde.dock.levTarget && c.monde.dock.leveler > 0.95 },
      { id: 'entrer', action: 'avancer', fait: () => false },
    ],
    suivre(c) {
      const f = c.chariot, d = c.monde.dock;
      if (f.z < -19.2 && vite(c, S.quai)) c.m.vite = true;
      // l'essai s'arrête avant la chute : roues avant au bord du quai
      if (f.z < DOCK.wallZ + 0.35 && !(d.locked && d.leveler > 0.95)) { c.m.retenue = !d.locked; c.m.niveleur = d.leveler <= 0.95; c.finir('danger'); }
    },
    erreur: (c) => c.m.vite && 'lentement',
    arrivee: (c) => c.chariot.z < -25,
    hors: (c) => dehors(c, 14, 29, -34, -6),
    gestes(c, cause) {
      const g = [];
      if (c.m.retenue) g.push('retenue');
      if (c.m.niveleur) g.push('niveleur');
      if (c.m.vite || (cause === 'obstacle' && !g.length)) g.push('lentement');
      return g;
    },
    camera: VUES.quai,
  },

  stationnement: {
    commandes: ['abaisser', 'frein', 'moteur', ...CONDUIRE],
    depart(c) {
      placer(c.chariot, { x: -22, z: -1.6, h: PI });
      Object.assign(c.chariot, { forkY: 0.18, tilt: 0 });
      c.monde.addTargetZone(-23.3, -20.7, -13.4, -8, 'P');
    },
    aide: () => [fleche([[-22, -3.8], [-22, -8.2]])],
    etapes: [
      { id: 'entrer', action: 'avancer', fait: (c) => enPlace(c) && !vite(c, 0.15) },
      { id: 'abaisser', action: 'abaisser', fait: (c) => c.chariot.forkY < 0.02 },
      { id: 'freiner', action: 'frein', fait: (c) => c.chariot.parkBrake },
      { id: 'arreter', action: 'moteur', fait: (c) => !c.chariot.engineOn },
    ],
    // l'essai finit quand le moteur est arrêté : ce qui manque alors devient le geste à améliorer
    arrivee: (c) => !c.chariot.engineOn && !vite(c, 0.05),
    hors: (c) => dehors(c, -29, -12, -18, 4),
    gestes(c) {
      const g = [];
      if (c.chariot.forkY > 0.03) g.push('fourches');
      if (!c.chariot.parkBrake) g.push('frein');
      if (!enPlace(c)) g.push('place');
      return g;
    },
    camera: (c) => (c.etape === 'entrer' && !(enPlace(c) && !vite(c, 0.15)) ? VUES.derriere(c) : VUES.cote(c)),
  },

  // Conduite libre : toutes les commandes, aucune étape, aucune fin
  libre: {
    libre: true,
    commandes: ['ceinture', 'moteur', 'frein', 'klaxon', 'lever', 'abaisser', 'inclinerArriere', 'inclinerAvant', 'retenue', 'niveleur', ...DEUX_SENS],
    depart(c) {
      c.monde.dockReset({ trailer: true, locked: false, leveler: 0 });
      placer(c.chariot, { x: -22, z: -9, h: 0 });
      Object.assign(c.chariot, { belt: false, engineOn: false, parkBrake: true, forkY: 0, tilt: 0 });
      palettiers(c.monde);
      for (const [id, x, z] of [['P1', -10, -12], ['P2', 2, -13], ['P3', 12, -12]]) c.monde.addPallet({ id, x, z, h: 0, mass: 500 });
    },
    etapes: [], arrivee: () => false, gestes: () => [],
    camera: VUES.derriere,
  },
};
function dansZone(p) { const z = CHARGE.zone; return p.x - 0.4 > z.x0 - 0.3 && p.x + 0.4 < z.x1 + 0.3 && p.z - 0.5 > z.z0 - 0.2 && p.z + 0.5 < z.z1 + 0.2; }
function enPlace(c) { const f = c.chariot; return Math.abs(f.x + 22) < 0.95 && f.z < -9 && f.z > -12.6 && Math.abs(Math.sin(f.h)) < 0.25; }
export { PIECES, vuePiece };
