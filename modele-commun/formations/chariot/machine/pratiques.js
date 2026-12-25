// Les pratiques de la formation. Chaque pratique est décrite, jamais programmée au cas par cas :
//   commandes : commandes montrées et permises ; depart(c) : mise en place ; trajet() : flèches visibles dès le départ
//   etapes : [{ id, fait(c), action, annonce }] dans l'ordre ; action = commande mise en évidence (nom, ou fonction du moment) ;
//     annonce = l'étape se dit même sans aide (la personne vient d'arriver quelque part)
//   retour : une étape défaite revient (sinon, une étape faite reste faite) ; caches(c) : commandes sans effet pour le moment
//   aide(c) : repères au sol de l'étape en cours, quand l'aide paraît
//   alertes : { geste: { si(c, entree), delai, action } } : le geste se montre dès que l'erreur commence ; elle est notée seulement si elle
//     dure plus que le délai (s), ou par c.faute(geste) quand une limite est franchie. L'ordre va du plus important au moins important
//   messages : { nom: si(c, entree) } : renseignements, jamais notés ; corriger : { nom: commande à montrer }
//   conseil(c, cause) : geste montré après un accident sans erreur notée
//   arrivee(c), hors(c) : fin de l'essai ; suivre(c, entree, dt) : mesures internes, jamais affichées ; camera(c) : point de vue
// c = { chariot, monde, m (mesures), etape, fautes, faute(geste), finir(cause) }
import { placer, THREE } from './scene.js';
import { VOIE_Z, ALLEE_X, DEPART, DEBUT_VIRAGE_X, ARRIVEE_Z, PORTES, DEMI_PORTE, ZONE_FREINAGE, TRAJET } from './trajet.js';
import { entaille, plaqueUsee } from './defauts.js';
import { PIECES, vuePiece } from './pieces.js';
import { bayInfo, DOCK, RAMP } from '../../../../src/world.js';

const PI = Math.PI;
export const RAMPE_Z = (RAMP.z0 + RAMP.z1) / 2;
export const QUAI_X = (DOCK.x0 + DOCK.x1) / 2;
export const CHARGE = { x: -14, depart: -6.4, palette: -10.6, zone: { x0: -15.1, x1: -12.9, z0: -16.2, z1: -13.6 } };
const MARCHE = 3.6;   // temps (s) de marche du piéton jusqu'à la voie du chariot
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
  allee: (c) => ({ pos: pres(c.chariot, 0.9, 5.7, -5.3), vers: pres(c.chariot, -0.15, 0.6, 4.0) }),
  // de côté : la hauteur des fourches se voit
  charge: (c) => ({ pos: pres(c.chariot, 3.4, 2.9, -3.9), vers: pres(c.chariot, 0, 0.45, 3.0) }),
  // dans la remorque, la caméra suit par la porte, sous le toit
  quai: (c) => (c.chariot.z < -20 ? { pos: pres(c.chariot, 0.35, 2.45, -4.3), vers: pres(c.chariot, 0, 1.0, 2) } : { pos: pres(c.chariot, -2.7, 3.5, -5.0), vers: pres(c.chariot, 0.2, 0.7, 3.6) }),
  // de plus haut : l'emplacement au sol reste visible devant le chariot
  haute: (c) => ({ pos: pres(c.chariot, 2.7, 5.4, -4.6), vers: pres(c.chariot, -0.2, 0.3, 3.8) }),
  // le cariste regarde derrière lui avant de partir
  autour: (c) => ({ pos: pres(c.chariot, 1.7, 2.9, 2.7), vers: pres(c.chariot, -0.2, 0.9, -3.4), angle: 52 }),
  poste: (c) => ({ pos: pres(c.chariot, 2.9, 2.8, 1.2), vers: pres(c.chariot, 0, 1.6, -0.6), angle: 52 }),
  // du côté libre de la rampe : de l'autre côté, un mur cacherait le chariot
  flanc: (c) => ({ pos: pres(c.chariot, 5.9, 3.6, 2.0), vers: pres(c.chariot, 0, 0.4, -2.6), angle: 58 }),
  cote: (c) => ({ pos: pres(c.chariot, -5.4, 2.6, 2.4), vers: pres(c.chariot, 0, 0.7, 0.1), angle: 50 }),
};

// ------------------------------------------------------------------ Pratiques
const CONDUIRE = ['avancer', 'freiner', 'tourner'], DEUX_SENS = ['reculer', ...CONDUIRE];
const roule = (c) => vite(c, 0.15);
const demarre = (c, e) => Math.abs(e.throttle) > 0.1;
// Commandes de départ oubliées : un rappel, jamais un geste à améliorer
const EN_MARCHE_ACTIONS = { moteur: 'moteur', frein: 'frein' };
const EN_MARCHE = { moteur: (c, e) => demarre(c, e) && !c.chariot.engineOn, frein: (c, e) => demarre(c, e) && c.chariot.engineOn && c.chariot.parkBrake };

export const PRATIQUES = {
  // Quatre points à regarder ; à chaque point, « En bon état » ou « À signaler »
  inspection: {
    inspection: true,
    defauts: ['pneus', 'plaque'],
    points: ['fourches', 'pneus', 'sol', 'plaque'],
    depart(c) {
      placer(c.chariot, { x: -14, z: -9.5, h: 0.5 });
      Object.assign(c.chariot, { belt: false, engineOn: false, parkBrake: true, forkY: 0, tilt: 0 });
      c.chariot.driver.visible = false;
      c.chariot.syncMesh();
      const retirer = [entaille(c.chariot), plaqueUsee(c.chariot)];
      c.retirer = () => retirer.forEach((r) => r());
    },
    vue(c, point) {
      const f = c.chariot;
      return {
        fourches: { pos: pres(f, 1.0, 1.15, 3.0), vers: pres(f, 0, -0.02, 0.95), angle: 42 },
        pneus: { pos: pres(f, 1.9, 0.62, 0.75), vers: pres(f, 0.5, 0.36, 0.02), angle: 40 },
        sol: { pos: pres(f, 2.6, 1.7, 3.0), vers: pres(f, 0.2, 0.1, 0.4), angle: 48 },
        plaque: { ...vuePiece(f, 'plaque', { zoom: 0.72 }) },
      }[point];
    },
  },

  depart: {
    commandes: ['ceinture', 'moteur', 'regarder', 'frein', ...CONDUIRE],
    depart(c) {
      placer(c.chariot, { x: -24, z: VOIE_Z, h: PI / 2 });
      Object.assign(c.chariot, { belt: false, engineOn: false, parkBrake: true });
      c.monde.addTargetZone(-17, -13.6, VOIE_Z - 1.3, VOIE_Z + 1.3, 'ARRIVÉE');
    },
    aide: () => [fleche([[-22, VOIE_Z], [-18, VOIE_Z]])],
    etapes: [
      { id: 'ceinture', action: 'ceinture', fait: (c) => c.chariot.belt },
      { id: 'moteur', action: 'moteur', fait: (c) => c.chariot.engineOn },
      { id: 'regarder', action: 'regarder', fait: (c) => c.m.regarde !== undefined && !regarde(c) },
      { id: 'frein', action: 'frein', fait: (c) => !c.chariot.parkBrake },
      { id: 'avancer', action: 'avancer', fait: () => false },
    ],
    alertes: {
      ceinture: { si: (c) => roule(c) && !c.chariot.belt, delai: 2.5, action: 'ceinture' },
      regarder: { si: (c) => roule(c) && c.m.regarde === undefined, delai: 2.5, action: 'regarder' },
    },
    messages: EN_MARCHE, corriger: EN_MARCHE_ACTIONS,
    arrivee: (c) => c.chariot.x > -16.6,
    hors: (c) => dehors(c, -29, -5, -5, 4),
    camera: (c) => (regarde(c) ? VUES.autour(c) : c.chariot.parkBrake || !c.chariot.engineOn || !c.chariot.belt && !vite(c, 0.1) ? VUES.poste(c) : VUES.derriere(c)),
  },

  virage: {
    commandes: DEUX_SENS,
    depart(c) {
      placer(c.chariot, DEPART);
      for (const p of PORTES) for (const d of [-DEMI_PORTE, DEMI_PORTE]) c.monde.addCone(p.x + (p.axe === 'x' ? d : 0), p.z + (p.axe === 'z' ? d : 0));
      c.monde.addTargetZone(ALLEE_X - 1.4, ALLEE_X + 1.4, ARRIVEE_Z - 0.2, ARRIVEE_Z + 2.6, 'ARRIVÉE');
      Object.assign(c.m, { x: DEPART.x });
    },
    // le trajet se voit dès le départ : la personne sait où tourner
    trajet: () => [fleche([[ZONE_FREINAGE.x1 + 0.4, VOIE_Z], ...TRAJET.slice(1, -1), [ALLEE_X, 3.2]])],
    aide: () => [chevrons(ZONE_FREINAGE.x0, VOIE_Z, PI / 2, ZONE_FREINAGE.x1 - ZONE_FREINAGE.x0, 4)],
    etapes: [
      { id: 'approcher', action: 'avancer', fait: (c) => c.chariot.x > ZONE_FREINAGE.x0 },
      { id: 'ralentir', action: (c) => (poussee(c) > S.virage * 0.8 ? 'freiner' : 'avancer'), fait: (c) => c.chariot.x > DEBUT_VIRAGE_X - 1 },
      { id: 'tourner', action: 'tourner', fait: () => false },
    ],
    alertes: {
      // trop vite, avant le virage : il reste la place pour freiner ; à l'entrée du virage, c'est noté
      ralentir: { si: (c) => c.chariot.x > ZONE_FREINAGE.x0 + 1.5 && c.chariot.x < DEBUT_VIRAGE_X && poussee(c) > S.virage, action: 'freiner' },
      freiner: { si: (c, e) => enVirage(c) && e.brake > 0.2 && Math.abs(c.chariot.v) > 1.2, delai: S.freinVirage },
      tourner: { si: (c) => enVirage(c) && (c.chariot.liftRatio || 0) > S.virage && !c.fautes.has('ralentir'), delai: 0.15 },
      cones: { si: (c) => c.m.cone, delai: 0 },
    },
    corriger: { reculer: 'reculer' },
    messages: { reculer: (c) => c.chariot.x > ALLEE_X + 2 || (c.chariot.x < ALLEE_X - 3.6 && c.chariot.z > 1.6) || c.chariot.z < -3.4 },
    suivre(c) {
      // entrée du virage : force latérale que la vitesse donnerait sur le trajet prévu (limite de la physique, pas une vitesse choisie)
      const f = c.chariot, seuil = DEBUT_VIRAGE_X - 0.8;
      if (c.m.x < seuil && f.x >= seuil && poussee(c) > S.virage) c.faute('ralentir');
      c.m.x = f.x;
    },
    arrivee: (c) => c.chariot.z > ARRIVEE_Z && Math.abs(c.chariot.x - ALLEE_X) < 3,
    hors: (c) => dehors(c, -29, -5, -6, 9),
    conseil: (c, cause) => (cause === 'renverse' ? 'ralentir' : 'cones'),
    camera: VUES.derriere,
  },

  charge: {
    retour: true,
    commandes: ['lever', 'abaisser', 'inclinerArriere', 'inclinerAvant', ...DEUX_SENS],
    depart(c) {
      placer(c.chariot, { x: CHARGE.x, z: CHARGE.depart, h: PI });
      Object.assign(c.chariot, { forkY: 0.05, tilt: 0 });
      c.palette = c.monde.addPallet({ id: 'P1', x: CHARGE.x, z: CHARGE.palette, h: 0, mass: 500 });
      const z = CHARGE.zone;
      c.monde.addTargetZone(z.x0, z.x1, z.z0, z.z1, 'DÉPÔT');
      c.m.ins = 0;
    },
    aide: (c) => ({
      engager: [fleche([[CHARGE.x, CHARGE.depart - 1.9], [CHARGE.x, CHARGE.palette + 1.7]])],
      rouler: [fleche([[CHARGE.x, CHARGE.palette - 1.2], [CHARGE.x, CHARGE.zone.z1 + 0.2]])],
    }[c.etape] || []),
    etapes: [
      { id: 'engager', action: 'avancer', fait: (c) => c.m.depose || !!c.chariot.carried || c.m.ins > 0.97 },
      { id: 'lever', annonce: true, action: 'lever', fait: (c) => c.m.depose || !!c.chariot.carried && (c.chariot.forkY > 0.1 || dansZone(c.palette)) },
      { id: 'incliner', annonce: true, action: 'inclinerArriere', fait: (c) => c.m.depose || c.chariot.tilt > 0.035 || dansZone(c.palette) },
      { id: 'revenir', annonce: true, action: 'reculer', fait: (c) => c.m.depose || !tropLoin(c.palette) },
      { id: 'rouler', annonce: true, action: 'avancer', fait: (c) => c.m.depose || dansZone(c.palette) },
      // d'abord l'arrêt, puis le mât droit, puis la charge au sol
      { id: 'deposer', annonce: true, action: (c) => (vite(c, 0.08) ? 'freiner' : c.chariot.tilt > 0.01 ? 'inclinerAvant' : c.chariot.tilt < -0.03 ? 'inclinerArriere' : 'abaisser'), fait: (c) => c.m.depose },
      { id: 'reculer', annonce: true, action: 'reculer', fait: () => false },
    ],
    suivre(c) {
      const f = c.chariot;
      if (!f.carried) c.m.ins = f.insertion(f, c.palette);
      f.noFwd = !f.carried && c.m.ins > 0.985;   // les fourches sont à fond : le chariot ne pousse pas la palette
      if (c.m.mauvais !== undefined) c.m.mauvais = c.m.mauvais > 0.4 ? undefined : c.m.mauvais + 1 / 120;
    },
    evenement(c, type) {
      if (type === 'bad_engage') c.m.mauvais = 0;
      if (type === 'placed') { c.m.depose = dansZone(c.palette); c.m.horsZone = !c.m.depose; }
      if (type === 'picked') c.m.horsZone = false;
      if (type === 'load_fall') c.faute('basse');
    },
    messages: { approche: (c) => c.etape === 'engager' && c.m.ins < 0.9 && c.chariot.z < CHARGE.palette + 3.2 && vite(c, 1.1) },
    corriger: { approche: 'freiner' },
    alertes: {
      basse: { si: (c) => !!c.chariot.carried && vite(c, 0.25) && c.chariot.forkY > S.haute, delai: 2.5, action: 'abaisser' },
      fond: { si: (c) => c.m.mauvais !== undefined, delai: 2.5, action: 'avancer' },
      depot: { si: (c) => c.m.horsZone, action: 'lever' },   // jamais notée : la charge se reprend
    },
    arrivee: (c) => c.m.depose && !c.chariot.carried && c.m.ins < 0.02,
    hors: (c) => dehors(c, -20, -9, -19, -1),
    conseil: (c) => (c.m.horsZone ? 'depot' : 'obstacle'),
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
      Object.assign(c.m, { x: 6 });
    },
    aide: (c) => (c.etape === 'repartir' ? [fleche([[-5.6, INTERSECTION.z], [-12, INTERSECTION.z]])] : [chevrons(-0.6, INTERSECTION.z, -PI / 2, 3.6, 3)]),
    etapes: [
      { id: 'approcher', action: 'avancer', fait: (c) => c.chariot.x < 3 },
      { id: 'ralentir', action: 'freiner', fait: (c) => !vite(c, S.intersection) },
      { id: 'klaxonner', action: 'klaxon', fait: (c) => c.m.klaxon },
      { id: 'ceder', action: 'freiner', fait: (c) => c.m.passe },
      { id: 'repartir', annonce: true, action: 'avancer', fait: () => false },
    ],
    ordre: ['ralentir', 'klaxonner', 'ceder'],
    alertes: {
      ceder: { si: (c) => c.m.parti && !c.m.passe && c.chariot.x < -2.2 && vite(c, 0.5), action: 'freiner' },
      klaxonner: { si: (c) => !c.m.klaxon && c.chariot.x < -0.4 && c.chariot.x > -3.4, action: 'klaxon' },
      ralentir: { si: (c) => c.chariot.x < 1.2 && c.chariot.x > -3.4 && vite(c, S.intersection), action: 'freiner' },
    },
    suivre(c, entree, dt) {
      const f = c.chariot, avant = f.x - 1.9, p = c.pieton;   // avant : pointe des fourches
      if (!p.ko) c.monde.updatePedestrian(p, dt, null);   // la personne marche sans regarder le chariot
      if (f.horn && f.x < 4.5 && f.x > -8) c.m.klaxon = true;
      // la personne arrive quand le cariste a ralenti et klaxonné ; s'il garde sa vitesse, elle arrive en même temps que lui
      if (!c.m.parti && (c.etape === 'ceder' || avant < -2.6 || vite(c, S.intersection) && f.x < 3 && (avant + 7.4) / Math.abs(f.v) < MARCHE)) { c.m.parti = true; p.path = [INTERSECTION.attente, [-8.6, 2.4], INTERSECTION.fin]; p.idx = 1; }
      if (c.m.x > -3.4 && f.x <= -3.4) { if (vite(c, S.intersection)) c.faute('ralentir'); if (!c.m.klaxon) c.faute('klaxonner'); }
      c.m.x = f.x;
      if (c.m.parti && p.z > INTERSECTION.z + 1.9) { c.m.passe = true; if (p.idx === 0) p.stopped = true; }
      if (!c.m.passe && c.m.parti && avant < -7.6 && vite(c, 0.2)) c.faute('ceder');
    },
    arrivee: (c) => c.chariot.x < -13.4,
    hors: (c) => dehors(c, -29, 14, 1.5, 9),
    conseil: (c, cause) => (cause === 'heurt' ? 'ceder' : 'ralentir'),
    camera: VUES.allee,
  },

  pente: {
    commandes: DEUX_SENS,
    depart(c) {
      placer(c.chariot, { x: 9.4, z: RAMPE_Z, h: PI / 2 });
      porter(c);
      c.monde.addTargetZone(24.6, 27.4, RAMPE_Z - 1.3, RAMPE_Z + 1.3, 'EN HAUT').group.position.y = RAMP.h;
    },
    aide: (c) => (c.etape === 'monter' ? [fleche([[12.4, RAMPE_Z], [14, RAMPE_Z], [18, RAMPE_Z], [21, RAMPE_Z]], rampe)] : c.etape === 'descendre' ? [fleche([[21, RAMPE_Z], [18, RAMPE_Z], [14, RAMPE_Z], [12.4, RAMPE_Z]], rampe)] : []),
    etapes: [
      { id: 'monter', action: 'avancer', fait: (c) => c.m.haut },
      { id: 'arreter', annonce: true, action: 'freiner', fait: (c) => c.m.arrete },
      { id: 'descendre', annonce: true, action: 'reculer', fait: () => false },
    ],
    alertes: {
      haut: { si: (c) => c.m.haut && surRampe(c) && Math.sin(c.chariot.h) < 0, delai: 0.2 },   // la charge est du côté du bas
      droit: { si: (c) => surRampe(c) && Math.abs(Math.sin(c.chariot.h - PI / 2)) > 0.17, delai: 2.5, action: 'tourner' },
      lentement: { si: (c) => c.m.haut && surRampe(c) && c.chariot.v < -S.pente, delai: 2, action: 'freiner' },
    },
    suivre(c) {
      // la destination du bas s'affiche quand on y va : son panneau ne cache pas la montée
      if (c.chariot.x > 23.2 && !c.m.haut) { c.m.haut = true; c.monde.addTargetZone(8.2, 11, RAMPE_Z - 1.4, RAMPE_Z + 1.4, 'EN BAS'); }
      if (c.m.haut && !vite(c, 0.1)) c.m.arrete = true;
    },
    arrivee: (c) => c.m.haut && c.chariot.x < 10.6,
    hors: (c) => dehors(c, 2, 29, 6, 14.5),
    conseil: () => 'droit',
    camera: (c) => (c.m.haut ? VUES.flanc(c) : VUES.allee(c)),
  },

  quai: {
    commandes: ['retenue', 'niveleur', ...DEUX_SENS],
    depart(c) {
      c.monde.dockReset({ trailer: true, locked: false, leveler: 0 });
      placer(c.chariot, { x: QUAI_X, z: -13.6, h: PI });
    },
    aide: (c) => (c.etape === 'entrer' ? [fleche([[QUAI_X, -16.2], [QUAI_X, -18.4]])] : []),
    etapes: [
      { id: 'retenue', action: 'retenue', fait: (c) => c.monde.dock.locked },
      { id: 'niveleur', action: 'niveleur', fait: (c) => c.monde.dock.levTarget && c.monde.dock.leveler > 0.95 },
      { id: 'entrer', annonce: true, action: 'avancer', fait: () => false },
    ],
    alertes: {
      // prévenu avant le bord : il reste la place pour arrêter
      retenue: { si: (c) => !c.monde.dock.locked && c.chariot.z < -15.4 && roule(c), action: 'retenue' },
      niveleur: { si: (c) => c.monde.dock.locked && c.monde.dock.leveler < 0.95 && c.chariot.z < -15.4 && roule(c), action: 'niveleur' },
      lentement: { si: (c) => c.monde.dock.locked && c.monde.dock.leveler > 0.95 && c.chariot.z < -18 && vite(c, S.quai), delai: 1.5, action: 'freiner' },
    },
    suivre(c) {
      const f = c.chariot, d = c.monde.dock;
      // l'essai s'arrête avant la chute : roues avant au bord du quai
      if (f.z < DOCK.wallZ + 0.35 && !(d.locked && d.leveler > 0.95)) { if (!d.locked) c.faute('retenue'); if (d.leveler <= 0.95) c.faute('niveleur'); c.finir('danger'); }
    },
    arrivee: (c) => c.chariot.z < -25,
    hors: (c) => dehors(c, 14, 29, -34, -6),
    conseil: () => 'lentement',
    camera: VUES.quai,
  },

  stationnement: {
    commandes: ['abaisser', 'frein', 'moteur', ...DEUX_SENS],
    depart(c) {
      // hors de l'allée des piétons
      placer(c.chariot, { x: -22, z: -6, h: PI });
      Object.assign(c.chariot, { forkY: 0.18, tilt: 0 });
      c.monde.addTargetZone(-23.3, -20.7, -13.4, -8, 'P');
    },
    aide: (c) => (c.etape === 'entrer' ? [fleche([[-22, -8.6], [-22, -11.4]])] : []),
    etapes: [
      { id: 'entrer', action: (c) => (enPlace(c.chariot) ? 'freiner' : c.chariot.z < -12 ? 'reculer' : 'avancer'), fait: (c) => enPlace(c.chariot) && !vite(c, 0.15) },
      { id: 'abaisser', action: 'abaisser', fait: (c) => c.chariot.forkY < 0.02 },
      { id: 'freiner', action: 'frein', fait: (c) => c.chariot.parkBrake },
      { id: 'arreter', action: 'moteur', fait: (c) => !c.chariot.engineOn },
    ],
    corriger: { approche: 'freiner', arrive: 'freiner', recule: 'reculer' },
    messages: { approche: (c) => c.etape === 'entrer' && c.chariot.z < -8 && c.chariot.z > -11 && vite(c, 1.6), arrive: (c) => c.etape === 'entrer' && enPlace(c.chariot), recule: (c) => c.etape === 'entrer' && c.chariot.z < -12.6 },
    // l'essai finit quand le moteur est arrêté : ce qui manque alors devient le geste à améliorer
    arrivee(c) {
      if (c.chariot.engineOn || vite(c, 0.05)) return false;
      if (!enPlace(c.chariot)) c.faute('place');
      if (c.chariot.forkY > 0.03) c.faute('fourches');
      if (!c.chariot.parkBrake) c.faute('frein');
      return true;
    },
    alertes: {},
    ordre: ['fourches', 'frein', 'place'],
    hors: (c) => dehors(c, -29, -12, -18, 4),
    conseil: () => 'obstacle',
    camera: (c) => (c.etape === 'entrer' ? VUES.haute(c) : VUES.cote(c)),
  },

  // Conduite libre : toutes les commandes, aucune étape, aucune fin
  libre: {
    libre: true,
    commandes: ['ceinture', 'moteur', 'frein', 'klaxon', 'lever', 'abaisser', 'inclinerArriere', 'inclinerAvant', 'retenue', 'niveleur', ...DEUX_SENS],
    depart(c) {
      c.monde.dockReset({ trailer: true, locked: false, leveler: 0 });
      placer(c.chariot, { x: -17.6, z: -7.4, h: 2.75 });
      Object.assign(c.chariot, { belt: false, engineOn: false, parkBrake: true, forkY: 0, tilt: 0 });
      palettiers(c.monde);
      const z0 = CHARGE.zone;
      c.monde.addTargetZone(z0.x0, z0.x1, z0.z0, z0.z1, 'DÉPÔT');
      c.monde.addTargetZone(-23.3, -20.7, -13.4, -8, 'P');
      for (const [id, x, z] of [['P1', -10, -12], ['P2', 2, -13], ['P3', 12, -12]]) c.monde.addPallet({ id, x, z, h: 0, mass: 500 });
    },
    etapes: [], arrivee: () => false,
    // le quai est loin : ses commandes attendent qu'on s'en approche
    caches: (c) => (Math.hypot(c.chariot.x - QUAI_X, c.chariot.z - DOCK.wallZ) < 9 ? '' : 'retenue niveleur'),
    corriger: { ceinture: 'ceinture', ...EN_MARCHE_ACTIONS, quai: 'retenue' },
    messages: {
      ceinture: (c, e) => demarre(c, e) && !c.chariot.belt, ...EN_MARCHE, choc: (c) => c.m.choc,
      quai: (c) => Math.abs(c.chariot.x - QUAI_X) < 3 && c.chariot.z < DOCK.wallZ + 6 && c.chariot.z > DOCK.wallZ && !(c.monde.dock.locked && c.monde.dock.leveler > 0.95),
      // le trajet complet : une palette déposée, puis le chariot stationné
      depose: (c) => c.m.depose, gare: (c) => c.m.gare,
    },
    evenement(c, type) { if (type === 'placed') c.m.depose ||= c.monde.pallets.some((p) => !p.carried && dansZone(p)); },
    suivre(c) { const f = c.chariot; if (c.m.depose && enPlace(f) && f.forkY < 0.03 && f.parkBrake && !f.engineOn) c.m.gare = true; },
    camera: (c) => (c.chariot.z < DOCK.wallZ ? VUES.quai(c) : VUES.derriere(c)),
  },
};
// force latérale que la vitesse actuelle donnerait dans le virage prévu, en part de celle qui soulève une roue
function poussee(c) { return c.chariot.v ** 2 / S.rayon / c.chariot.aLatLimit; }
function enVirage(c) { return c.chariot.x > DEBUT_VIRAGE_X - 0.8 && Math.abs(c.chariot.yawRate) > 0.2; }
function surRampe(c) { return c.chariot.x > RAMP.x0 && c.chariot.x < RAMP.x1; }
function dansZone(p) { const z = CHARGE.zone; return p.x - 0.4 > z.x0 - 0.3 && p.x + 0.4 < z.x1 + 0.3 && p.z - 0.5 > z.z0 - 0.2 && p.z + 0.5 < z.z1 + 0.2; }
// la palette a dépassé la zone, ou passe à côté
function tropLoin(p) { const z = CHARGE.zone; return !dansZone(p) && p.z - 0.5 < (Math.abs(p.x - CHARGE.x) > 0.95 ? z.z1 - 0.5 : z.z0); }
const regarde = (c) => c.m.regarde !== undefined && c.t - c.m.regarde < 1.8;
function enPlace(f) { return Math.abs(f.x + 22) < 0.95 && f.z < -9.9 && f.z > -12.6 && Math.abs(Math.sin(f.h)) < 0.25; }
export { PIECES, vuePiece };
