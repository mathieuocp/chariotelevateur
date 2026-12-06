import { ZONES, START_POSE, bayInfo, DOCK, RAMP, PLATFORM } from './world.js';
import { START as T_START, SLALOM, UTURN, LOADPAD, BASE_RACK, BASE_TRUCK } from './terrain.js';

// ---------------------------------------------------------------------------
// Exercices pratiques. Chaque exercice : setup(ctx) puis une suite d'étapes
// validées automatiquement (check). ctx = { world, fl, data }.
// ---------------------------------------------------------------------------

const deg = Math.PI / 180;

// Destination de l'étape, affichée sur le plan de l'entrepôt : { x, z, label }
const center = (r) => ({ x: (r.minX + r.maxX) / 2, z: (r.minZ + r.maxZ) / 2 });
const toPallet = (key) => ({ data }) => { const p = data[key]; return p && !p.carried ? { x: p.x, z: p.z, label: p.id } : null; };
const toZone = (key, label) => ({ data }) => data[key] ? { ...center(data[key]), label } : null;
const toBay = (key, label) => ({ data }) => data[key] ? { x: data[key].x, z: data[key].z, y: data[key].y, label } : null;
const toPoint = (x, z, label) => () => ({ x, z, label });

const START_STEPS = [
  { text: 'Attachez votre ceinture de sécurité (B)', check: ({ fl }) => fl.belt },
  { text: 'Démarrez le moteur (E)', check: ({ fl }) => fl.engineOn },
  { text: 'Klaxonnez avant de démarrer (H)', check: ({ fl }) => fl.time - fl.lastHorn < 0.5 },
  { text: 'Desserrez le frein de stationnement (P)', check: ({ fl }) => !fl.parkBrake },
];

const PARK_STEPS = [
  { text: 'Retournez au stationnement « P »', dest: () => ({ ...center(ZONES.parking), label: 'P' }), check: ({ world, fl }) => { const r = fl.refPoint; return world.inRect(ZONES.parking, r.x, r.z) && Math.abs(fl.v) < 0.1; } },
  { text: 'Posez les fourches au sol (F) et inclinez le mât vers l\'avant (G)', check: ({ fl }) => fl.forkY < 0.02 && fl.tilt < -1 * deg && !fl.carried },
  { text: 'Serrez le frein de stationnement (P)', check: ({ fl }) => fl.parkBrake },
  { text: 'Arrêtez le moteur (E)', check: ({ fl }) => !fl.engineOn && fl.parkBrake },
];

function checkpoints(points, opts = {}) {
  return points.map((p, i) => ({
    text: opts.text ? opts.text(i, points.length) : `Passez par le point ${i + 1} sur ${points.length}`,
    dest: ({ data }) => { const cp = data.cps[data.cpOffset + i]; return cp ? { x: cp.x, z: cp.z, label: String(cp.n ?? i + 1) } : null; },
    onStart: ({ data, world }) => {
      data.cps.forEach((c, j) => world.setCheckpointState(c, j < data.cpOffset + i ? 'done' : j === data.cpOffset + i ? 'active' : 'idle'));
    },
    check: ({ data, fl }) => {
      const cp = data.cps[data.cpOffset + i];
      const r = fl.refPoint;
      const ok = Math.hypot(r.x - cp.x, r.z - cp.z) < 1.5 && (!opts.reverse || fl.v < -0.05) ;
      if (ok && opts.reverse === undefined) return true;
      if (ok) return true;
      if (opts.reverse && Math.hypot(r.x - cp.x, r.z - cp.z) < 1.5 && fl.v > 0.05) data.hint = 'Passez ce point en marche arrière. Regardez dans le sens du déplacement (V).';
      return false;
    },
    onDone: ({ data, world }) => { world.setCheckpointState(data.cps[data.cpOffset + i], 'done'); if (i === points.length - 1) data.cpOffset += points.length; },
  }));
}

// Parcours de base : une seule étape pour préparer le chariot, une seule pour le laisser en sécurité
const READY = { text: 'Attachez la ceinture (B). Démarrez le moteur (E). Desserrez le frein de stationnement (P).', check: ({ fl }) => fl.belt && fl.engineOn && !fl.parkBrake };
const SAFE_STOP = { text: 'Arrêtez le chariot. Posez les fourches au sol (F). Serrez le frein de stationnement (P).', check: ({ fl }) => fl.forkY < 0.05 && !fl.carried && fl.parkBrake && Math.abs(fl.v) < 0.1 };
const LIFT_LOW = (key, id) => ({ text: `Levez ${id} d'environ 10 cm (R). Inclinez le mât vers l'arrière (T).`, check: ({ fl, data }) => fl.carried === data[key] && data[key].baseY > 0.05 && fl.tilt > 1 * deg });
const PICK = (key, id) => ({ text: `Engagez les fourches à fond sous la palette ${id}`, dest: toPallet(key), check: ({ fl, data }) => fl.carried === data[key] || (fl.engaged.has(data[key]) && fl.insertion(fl, data[key]) > 0.85) });
// palette posée sur un support à la hauteur y, centre dans le rectangle r (tolérances larges)
function palletOn(p, r, y) { return palletIn(p, r) && Math.abs(p.baseY - y) < 0.05; }

function palletIn(p, r) { return p && !p.carried && !p.fallen && !p.falling && p.x >= r.minX && p.x <= r.maxX && p.z >= r.minZ && p.z <= r.maxZ; }
function palletInBay(p, bay) {
  return p && !p.carried && !p.fallen && !p.falling && Math.abs(p.baseY - bay.y) < 0.03 && p.x > bay.minX + 0.3 && p.x < bay.maxX - 0.3 && p.z > bay.minZ - 0.15 && p.z < bay.maxZ + 0.15;
}
function forksClear(fl, p) { return !fl.carried && !fl.engaged.has(p) && Math.abs(fl.v) < 0.5; }

export const EXERCISES = [
  {
    id: 'prise-en-main',
    title: 'Prise en main',
    level: 'Débutant',
    duration: '5–8 min',
    goals: ['Appliquer la procédure de démarrage', 'Maîtriser la direction par les roues arrière', 'Klaxonner à l\'approche des intersections', 'Traverser l\'allée piétonne avec prudence', 'Appliquer la procédure de stationnement'],
    brief: 'Suivez le parcours balisé. Les points sont bleus et le point à atteindre est jaune. Les roues arrière dirigent le chariot. Dans un virage, l\'arrière du chariot se déporte donc vers l\'extérieur. Les zones jaunes « KLAXON » marquent la sortie des allées. Avant l\'intersection, ralentissez et klaxonnez.',
    pedestrians: false,
    setup({ world, data }) {
      const pts = [[-16, -7], [-4, -11], [8, -8], [13, -1], [11.5, 4.5], [0, 5], [-13, 5], [-14, -1], [-22, -6]];
      data.cps = pts.map((p, i) => world.addCheckpoint(p[0], p[1], i + 1));
      data.cpOffset = 0;
    },
    steps() {
      const pts = 9;
      return [...START_STEPS, ...checkpoints(new Array(pts).fill(0)), ...PARK_STEPS];
    },
  },
  {
    id: 'slalom',
    title: 'Slalom',
    level: 'Débutant',
    duration: '5–8 min',
    goals: ['Maîtriser le gabarit du chariot', 'Reculer et regarder dans le sens du déplacement (V)', 'Contourner les cônes sans les renverser'],
    brief: 'Contournez les cônes en slalom, en marche avant, jusqu\'au dernier point. Ensuite, revenez en marche arrière par les points R1 à R5. En marche arrière, regardez dans le sens du déplacement. Pour tourner la tête vers l\'arrière, maintenez la commande « Arrière » (V).',
    pedestrians: false,
    setup({ world, data }) {
      // rangée de cônes à z = −12 : les points du sud restent à 3,5 m des colonnes (−6 ; −17,5) et du mur
      const xs = [-15, -10, -5, 0, 5];
      xs.forEach(x => world.addCone(x, -12));
      const fwd = [[-18, -12], [-12.5, -9.8], [-7.5, -14.2], [-2.5, -9.8], [2.5, -14.2], [9, -12]];
      const back = [[2.5, -9.8], [-2.5, -14.2], [-7.5, -9.8], [-12.5, -14.2], [-18, -12]];
      data.cps = [...fwd, ...back].map((p, i) => world.addCheckpoint(p[0], p[1], i < fwd.length ? i + 1 : `R${i - fwd.length + 1}`));
      data.cpOffset = 0;
    },
    steps() {
      return [
        ...START_STEPS,
        ...checkpoints(new Array(6).fill(0), { text: (i, n) => `Slalom avant : point ${i + 1} sur ${n}` }),
        ...checkpoints(new Array(5).fill(0), { reverse: true, text: (i, n) => `Retour en marche arrière : point R${i + 1} sur ${n}` }),
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'sol',
    title: 'Manutention au sol',
    level: 'Débutant',
    duration: '6–10 min',
    goals: ['Aborder la palette dans son axe', 'Engager les fourches à plat et à fond', 'Transporter la charge basse, mât incliné vers l\'arrière', 'Déposer la charge avec précision'],
    brief: 'Prenez la palette P1 et déposez-la dans la zone verte. Approchez-vous dans l\'axe de la palette, fourches à plat au ras du sol. Engagez les fourches à fond. Avant de circuler, levez la charge d\'environ 10 à 15 cm (R). Ensuite, inclinez le mât vers l\'arrière (T). Ainsi, la charge reste appuyée contre le dosseret. Un piéton circule dans l\'allée piétonne.',
    pedestrians: true,
    setup({ world, data }) {
      data.p1 = world.addPallet({ id: 'P1', x: -12, z: -10.5, h: 0, mass: 650 });
      data.zone = world.addTargetZone(1, 3.2, -11.8, -9.0, 'ZONE DE DÉPÔT');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Engagez les fourches à fond sous la palette P1', dest: toPallet('p1'), check: ({ fl, data }) => fl.engaged.has(data.p1) && fl.insertion(fl, data.p1) > 0.9 },
        { text: 'Levez P1 de 10 à 15 cm (R)', check: ({ fl, data }) => fl.carried === data.p1 && data.p1.baseY > 0.06 },
        { text: 'Inclinez le mât vers l\'arrière (T)', check: ({ fl }) => fl.carried && fl.tilt > 2 * deg },
        { text: 'Transportez P1 et déposez-la dans la zone verte', dest: toZone('zone', 'Dépôt'), check: ({ data }) => palletIn(data.p1, data.zone) && data.p1.baseY < 0.01 },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.p1) },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'gerbage',
    title: 'Gerbage',
    level: 'Intermédiaire',
    duration: '8–12 min',
    goals: ['Se placer perpendiculairement au palettier', 'Lever la charge seulement à l\'arrêt', 'Poser la palette sur les lisses sans choc', 'Redescendre les fourches avant de circuler'],
    brief: 'Prenez la palette P2 et rangez-la à l\'emplacement A3, niveau 2. Les lisses de ce niveau sont à 1,5 m. Arrêtez-vous devant l\'emplacement. Levez la charge au-dessus des lisses. Ensuite, avancez lentement. Mettez les fourches à l\'horizontale. Descendez les fourches jusqu\'à ce que la palette repose sur les lisses. Reculez. Avant de circuler, redescendez les fourches. Pour aligner les fourches, utilisez la caméra des fourches (C).',
    pedestrians: true,
    setup({ world, data }) {
      data.p2 = world.addPallet({ id: 'P2', x: -2.5, z: -10.5, h: 0, mass: 820 });
      data.bay = world.addBayHighlight('A', 2, 1, 'A3 – niv. 2');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Prenez la palette P2', dest: toPallet('p2'), check: ({ fl, data }) => fl.carried === data.p2 },
        { text: 'Allez devant l\'emplacement A3, dans l\'allée de 5,8 m', dest: ({ data }) => ({ x: data.bay.x, z: 4.7, label: 'A3' }), check: ({ fl, data }) => Math.abs(fl.x - data.bay.x) < 1.2 && fl.z > 2.5 && fl.z < 7.0 },
        { text: 'Déposez P2 sur les lisses de l\'emplacement A3, niveau 2', dest: toBay('bay', 'A3'), check: ({ data }) => palletInBay(data.p2, data.bay) },
        { text: 'Reculez, puis redescendez les fourches près du sol', check: ({ fl, data }) => forksClear(fl, data.p2) && fl.forkY < 0.3 },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'camion',
    title: 'Chargement du camion',
    level: 'Intermédiaire',
    duration: '10–14 min',
    goals: ['Retirer une palette d\'un palettier', 'Redescendre la charge avant de circuler', 'Charger un camion à plateau par le côté'],
    brief: 'Retirez la palette P3 de l\'emplacement B4, niveau 2, du côté sud de l\'allée. Redescendez la charge à 10 à 15 cm du sol. Ensuite, déposez la palette sur le plateau du camion, à l\'est. Le plateau est à 1,3 m de hauteur. Des cales de roue immobilisent le camion.',
    pedestrians: true,
    setup({ world, data }) {
      const b = bayInfo('B', 3, 1);
      data.p3 = world.addPallet({ id: 'P3', x: b.x, z: b.z, h: Math.PI, baseY: b.y, mass: 740, load: 'drums', loadH: 0.85 });
      data.bayB = world.addBayHighlight('B', 3, 1, 'B4 – niv. 2');
      data.zone = { minX: 18, maxX: 20.5, minZ: -16, maxZ: -6.5 };
      data.zoneVis = world.addTargetZone(18, 20.5, -12.5, -9.5, 'PLATEAU');
      data.zoneVis.group.position.y = 1.3;
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Retirez P3 de l\'emplacement B4, niveau 2', dest: toBay('bayB', 'B4'), check: ({ fl, data }) => fl.carried === data.p3 },
        { text: 'Reculez et redescendez la charge à 10 à 15 cm du sol (F)', check: ({ fl, data }) => fl.carried === data.p3 && data.p3.baseY < 0.3 && fl.z > 1.5 + 1.2 },
        { text: 'Déposez P3 sur le plateau du camion', dest: toPoint(19.25, -11, 'Camion'), check: ({ data }) => palletIn(data.p3, data.zone) && Math.abs(data.p3.baseY - 1.3) < 0.03 },
        { text: 'Reculez et redescendez les fourches (F)', check: ({ fl, data }) => forksClear(fl, data.p3) && fl.forkY < 0.3 },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'capacite',
    title: 'Charge lourde',
    level: 'Avancé',
    duration: '8–12 min',
    goals: ['Lire la plaque de capacité', 'Choisir une charge admissible', 'Gerber une charge à 3,0 m'],
    goal: 'Rangez la bonne palette au niveau 3 de l\'emplacement A2. Lisez d\'abord la plaque de capacité.',
    brief: 'L\'activité a 2 palettes : PA, de 1 700 kg, et PB, de 800 kg. Une seule palette peut aller au niveau 3 de l\'emplacement A2. Les lisses de ce niveau sont à 3,0 m. Pour choisir la palette, lisez la plaque de capacité dans le panneau État du chariot. Une charge haute réduit la stabilité du chariot. Manœuvrez doucement.',
    pedestrians: true,
    setup({ world, data }) {
      data.pa = world.addPallet({ id: 'PA', x: -10, z: -10.5, h: 0, mass: 1700, load: 'blocks', loadH: 0.7 });
      data.pb = world.addPallet({ id: 'PB', x: -6.5, z: -10.5, h: 0, mass: 800 });
      data.bay = world.addBayHighlight('A', 1, 2, 'A2 – niv. 3');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Lisez la plaque de capacité. Prenez la palette que vous pouvez lever à 3,0 m : PA ou PB', dest: ({ data }) => ({ x: (data.pa.x + data.pb.x) / 2, z: data.pa.z, label: 'PA ou PB' }), targets: ({ data }) => [data.pa, data.pb], check: ({ fl, data }) => { if (fl.carried === data.pa) data.hint = 'Au-delà de 3,0 m, la capacité est de 1 200 kg. PA pèse 1 700 kg. Reposez PA. Prenez PB.'; return fl.carried === data.pb; } },
        { text: 'Rangez la palette à l\'emplacement A2, niveau 3, à 3,0 m', dest: toBay('bay', 'A2'), check: ({ data }) => palletInBay(data.pb, data.bay) },
        { text: 'Reculez, puis redescendez les fourches près du sol', check: ({ fl, data }) => forksClear(fl, data.pb) && fl.forkY < 0.3 },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'quai',
    title: 'Quai et remorque',
    level: 'Avancé',
    optional: true,
    duration: '10–15 min',
    goals: ['Engager la retenue de remorque jusqu\'au voyant vert', 'Déployer le niveleur de quai', 'Charger une remorque sans heurter les parois', 'Libérer le quai dans le bon ordre'],
    brief: 'Chargez les palettes Q1 et Q2 dans la remorque du quai 1, sur le mur sud-est. Si la remorque n\'est pas retenue, elle s\'éloigne du quai quand vous freinez à l\'intérieur. Le chariot peut alors tomber entre le quai et la remorque. Arrêtez-vous au poste de commande. Engagez la retenue de remorque (Q) et attendez le voyant vert. Ensuite, déployez le niveleur de quai (N). Entrez lentement, fourches basses. À la fin, ressortez de la remorque. Relevez le niveleur de quai. Ensuite, libérez la remorque.',
    pedestrians: true,
    setup({ world, data }) {
      world.dockReset({ trailer: true, locked: false, leveler: 0 });
      data.q1 = world.addPallet({ id: 'Q1', x: 24.6, z: -11, h: Math.PI, mass: 700 });
      data.q2 = world.addPallet({ id: 'Q2', x: 27.2, z: -11, h: Math.PI, mass: 650, load: 'drums', loadH: 0.85, color: 0x2e86c1 });
      const r = DOCK.wallZ - DOCK.gap;
      data.z1 = world.addTargetZone(DOCK.inX0 + 0.15, DOCK.inX1 - 0.15, r - 11.9, r - 9.6, 'FOND');
      data.z2 = world.addTargetZone(DOCK.inX0 + 0.15, DOCK.inX1 - 0.15, r - 9.4, r - 7.3, 'Q2');
      data.zone = data.z1;
    },
    steps() {
      const P = DOCK.panel;
      return [
        ...START_STEPS,
        { text: 'Arrêtez-vous dans la zone hachurée, près du poste de commande du quai 1', dest: toPoint(21.5, -16.5, 'Quai 1'), check: ({ fl }) => Math.hypot(fl.x - 21.5, fl.z + 16.5) < 3.5 && Math.abs(fl.v) < 0.1 },
        { text: 'Engagez la retenue de remorque (Q) et attendez le voyant vert', check: ({ world }) => world.dock.locked },
        { text: 'Déployez le niveleur de quai sur la remorque (N)', check: ({ world }) => world.dock.leveler > 0.95 },
        { text: 'Chargez la palette Q1 dans la zone verte « FOND » de la remorque', dest: ({ data, fl }) => (fl.carried === data.q1 ? { ...center(data.z1), label: 'FOND' } : toPallet('q1')({ data })), onStart: ({ data }) => { data.zone = data.z1; }, check: ({ data }) => palletIn(data.q1, data.z1) && data.q1.baseY < 0.02 },
        { text: 'Chargez la palette Q2 devant Q1, dans la zone « Q2 »', dest: ({ data, fl }) => (fl.carried === data.q2 ? { ...center(data.z2), label: 'Q2' } : toPallet('q2')({ data })), onStart: ({ data }) => { data.zone = data.z2; }, check: ({ data }) => palletIn(data.q2, data.z2) && data.q2.baseY < 0.02 },
        { text: 'Ressortez de la remorque, fourches basses', check: ({ fl }) => fl.z > -18.3 && !fl.carried && fl.forkY < 0.3 },
        { text: 'Relevez le niveleur de quai (N), puis libérez la remorque (Q)', check: ({ world }) => world.dock.levTarget === 0 && world.dock.leveler < 0.05 && !world.dock.locked },
        ...PARK_STEPS,
      ];
      void P;
    },
  },
  {
    id: 'rampe',
    title: 'Pente et rampe',
    level: 'Avancé',
    optional: true,
    duration: '10–15 min',
    goals: ['Garder la charge du côté du haut de la pente', 'Monter en marche avant avec une charge', 'Descendre en marche arrière avec une charge', 'Circuler en ligne droite dans la pente'],
    goal: 'Montez la rampe avec la charge, puis redescendez-la, en ligne droite et lentement.',
    brief: 'La rampe au nord-est a une pente de 7,5 %. Elle mène à une plateforme. Avec une charge, gardez la charge du côté du haut de la pente. Montez en marche avant. Descendez en marche arrière. Circulez lentement et en ligne droite. Ne tournez jamais dans la pente. Si vous relâchez l\'accélérateur, le chariot roule seul vers le bas. Soyez prêt à freiner.',
    pedestrians: false,
    setup({ world, data }) {
      const zc = (RAMP.z0 + RAMP.z1) / 2;
      data.r1 = world.addPallet({ id: 'R1', x: 9.6, z: zc, h: Math.PI / 2, mass: 750 });
      data.r2 = world.addPallet({ id: 'R2', x: 28.4, z: 8.4, h: Math.PI / 2, baseY: PLATFORM.h, mass: 600, load: 'blocks', loadH: 0.6 });
      data.zp = world.addTargetZone(24.2, 26.4, 11.6, 13.4, 'PLATEFORME');
      data.zp.group.position.y = PLATFORM.h;
      data.zf = world.addTargetZone(10.6, 12.8, zc - 1.0, zc + 1.0, 'DÉPÔT');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Prenez la palette R1, à l\'ouest de la rampe', dest: toPallet('r1'), check: ({ fl, data }) => fl.carried === data.r1 },
        { text: 'Montez la rampe en ligne droite, en marche avant, charge du côté du haut', dest: toZone('zp', 'Plateforme'), onStart: ({ data }) => { data.zone = data.zp; }, check: ({ fl, data }) => fl.carried === data.r1 && fl.y > PLATFORM.h - 0.02 },
        { text: 'Déposez R1 dans la zone verte de la plateforme', dest: toZone('zp', 'Plateforme'), check: ({ data }) => palletIn(data.r1, data.zp) && Math.abs(data.r1.baseY - PLATFORM.h) < 0.03 },
        { text: 'Prenez la palette R2 sur la plateforme, fourches vers l\'est', dest: toPallet('r2'), check: ({ fl, data }) => fl.carried === data.r2 },
        { text: 'Descendez la rampe en marche arrière, charge du côté du haut', dest: toZone('zf', 'Dépôt'), onStart: ({ data }) => { data.zone = data.zf; }, check: ({ fl, data }) => fl.carried === data.r2 && fl.x < RAMP.x0 - 0.5 && fl.y < 0.02 },
        { text: 'Déposez R2 dans la zone verte au bas de la rampe', dest: toZone('zf', 'Dépôt'), check: ({ data }) => palletIn(data.r2, data.zf) && data.r2.baseY < 0.02 },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.r2) },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'charges',
    title: 'Charges longues',
    hidden: true,   // retiré de la liste : 4 défis par catégorie (gardé pour les tests et l'ordre des images)
    level: 'Avancé',
    optional: true,
    duration: '10–15 min',
    goals: ['Évaluer la charge avant de la soulever', 'Tenir compte du gabarit d\'une charge longue de 4,2 m', 'Manœuvrer en douceur avec une charge instable', 'Freiner et tourner progressivement'],
    goal: 'Transportez la charge longue LG et la pile haute IN sans accrochage et sans chute.',
    brief: 'L\'activité a 2 charges particulières. LG est une botte de madriers de 4,2 m, beaucoup plus large que le chariot. Des drapeaux rouges marquent ses extrémités. Dans les virages, surveillez ces extrémités. Passez au centre de la porte de cônes. IN est une pile haute de cartons, sans film étirable. Un virage trop rapide ou un freinage brusque fait tomber IN. Roulez lentement, fourches basses et mât incliné vers l\'arrière. Freinez progressivement. Au travail, refaites ou arrimez une charge instable avant de la déplacer.',
    pedestrians: false,
    setup({ world, data }) {
      data.lg = world.addPallet({ id: 'LG', x: -11, z: -10.5, h: 0, mass: 480, load: 'long', loadH: 0.45, len: 4.2 });
      data.inst = world.addPallet({ id: 'IN', x: -4.5, z: -10.5, h: 0, mass: 380, load: 'unstable', loadH: 1.5, unstable: { lat: 1.0, lon: 2.0 } });
      // porte de cônes : 5,4 m entre les cônes intérieurs
      for (const z of [-13.4, -13.9, -7.6, -7.1]) world.addCone(2.2, z);
      data.zl = world.addTargetZone(6.0, 8.0, -12.9, -8.1, 'LG');
      data.zi = world.addTargetZone(11.5, 13.7, -12.0, -9.3, 'IN');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Prenez la charge longue LG en son centre, fourches engagées à fond', dest: toPallet('lg'), check: ({ fl, data }) => fl.carried === data.lg },
        { text: 'Passez la porte de cônes sans toucher les cônes, puis déposez LG dans la zone « LG »', dest: toZone('zl', 'LG'), onStart: ({ data }) => { data.zone = data.zl; }, check: ({ data }) => palletIn(data.lg, data.zl) && data.lg.baseY < 0.02 },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.lg) },
        { text: 'Prenez la charge instable IN, mât incliné vers l\'arrière', dest: toPallet('inst'), check: ({ fl, data }) => fl.carried === data.inst },
        { text: 'Déposez IN en douceur dans la zone « IN »', dest: toZone('zi', 'IN'), onStart: ({ data }) => { data.zone = data.zi; }, check: ({ data }) => palletIn(data.inst, data.zi) && data.inst.baseY < 0.02 },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.inst) },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'allee-etroite',
    title: 'Allée étroite (4,4 m)',
    level: 'Avancé',
    duration: '8–12 min',
    goals: ['Entrer droit dans une allée de 4,4 m', 'Tourner à 90° sans toucher le palettier opposé', 'Déposer la charge avec précision au niveau 2', 'Ressortir en marche arrière et regarder derrière'],
    brief: 'Rangez la palette P6 à l\'emplacement C3, niveau 2, dans l\'allée étroite au nord. Les lisses de ce niveau sont à 1,5 m. L\'allée a 4,4 m entre les palettiers A et C. Le chariot a juste assez de place pour tourner à 90°. Entrez lentement au centre de l\'allée. Braquez à fond au bon moment. Ensuite, alignez le chariot droit devant l\'emplacement. Dans le virage, l\'arrière du chariot se déporte vers l\'extérieur. Surveillez le palettier A derrière vous.',
    pedestrians: true,
    setup({ world, data }) {
      data.p6 = world.addPallet({ id: 'P6', x: -4, z: -10.5, h: 0, mass: 650 });
      data.bay = world.addBayHighlight('C', 2, 1, 'C3 – niv. 2');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Prenez la palette P6', dest: toPallet('p6'), check: ({ fl, data }) => fl.carried === data.p6 },
        { text: 'Placez-vous devant l\'emplacement C3, dans l\'allée étroite de 4,4 m', dest: ({ data }) => ({ x: data.bay.x, z: 10.7, label: 'C3' }), check: ({ fl, data }) => Math.abs(fl.x - data.bay.x) < 1.2 && fl.z > 8.8 && fl.z < 12.7 },
        { text: 'Déposez P6 sur les lisses de l\'emplacement C3, niveau 2', dest: toBay('bay', 'C3'), check: ({ data }) => palletInBay(data.p6, data.bay) },
        { text: 'Reculez, puis redescendez les fourches près du sol', check: ({ fl, data }) => forksClear(fl, data.p6) && fl.forkY < 0.3 },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'positionneur',
    title: 'Palettes hors standard',
    level: 'Intermédiaire',
    duration: '8–12 min',
    goals: ['Repérer les longerons avant d\'engager les fourches', 'Écarter et rapprocher les fourches avec le positionneur (3e levier)', 'Régler l\'écartement à vide, jamais sous charge', 'Centrer les fourches dans les ouvertures pour stabiliser la charge'],
    goal: 'Réglez l\'écartement des fourches, puis prenez la palette large PL et la palette étroite PE.',
    brief: 'Avec l\'écartement habituel de 48 cm, les fourches ne peuvent pas prendre ces 2 palettes. PL est une palette large de 1,4 m, à 4 longerons. Ses ouvertures sont loin de l\'axe : écartez les fourches. PE est une palette étroite de 0,7 m. Ses ouvertures sont près de l\'axe : rapprochez les fourches. Arrêtez-vous avant la palette. Repérez les longerons. Réglez l\'écartement avec le 3e levier, le levier vert. Ensuite, engagez les fourches lentement. Réglez toujours l\'écartement à vide, jamais avec une charge sur les fourches.',
    pedestrians: false,
    setup({ world, data }) {
      data.pl = world.addPallet({ id: 'PL', x: -10, z: -10.5, h: 0, mass: 700, width: 1.4, stringers: [-0.67, -0.2, 0.2, 0.67], loadH: 0.8 });
      data.pe = world.addPallet({ id: 'PE', x: -4.5, z: -10.5, h: 0, mass: 300, width: 0.7, stringers: [-0.32, 0, 0.32], loadH: 0.8 });
      data.zl = world.addTargetZone(6.0, 8.6, -12.9, -8.1, 'PL');
      data.ze = world.addTargetZone(11.5, 13.7, -12.0, -9.3, 'PE');
    },
    steps() {
      return [
        ...START_STEPS,
        { text: 'Devant la palette large PL, écartez les fourches avec le 3e levier (Y)', dest: toPallet('pl'), check: ({ fl }) => fl.forkX >= 0.3 },
        { text: 'Prenez la palette PL, fourches engagées à fond', dest: toPallet('pl'), check: ({ fl, data }) => fl.carried === data.pl },
        { text: 'Déposez PL dans la zone « PL »', dest: toZone('zl', 'PL'), onStart: ({ data }) => { data.zone = data.zl; }, check: ({ data }) => palletIn(data.pl, data.zl) && data.pl.baseY < 0.02 },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.pl) },
        { text: 'Devant la palette étroite PE, rapprochez les fourches avec le 3e levier (U)', dest: toPallet('pe'), check: ({ fl }) => fl.forkX <= 0.21 },
        { text: 'Prenez la palette PE, fourches engagées à fond', dest: toPallet('pe'), check: ({ fl, data }) => fl.carried === data.pe },
        { text: 'Déposez PE dans la zone « PE »', dest: toZone('ze', 'PE'), onStart: ({ data }) => { data.zone = data.ze; }, check: ({ data }) => palletIn(data.pe, data.ze) && data.pe.baseY < 0.02 },
        { text: 'Reculez, puis remettez les fourches à l\'écartement habituel', check: ({ fl, data }) => forksClear(fl, data.pe) && Math.abs(fl.forkX - 0.24) < 0.04 },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'libre',
    title: 'Conduite libre',
    level: 'Tous',
    duration: 'Libre',
    goals: ['S\'exercer sans consigne imposée', 'Appliquer toutes les règles vérifiées par le simulateur'],
    brief: 'Exercez-vous librement avec les palettes au sol, le palettier, le camion et les piétons. Le simulateur relève chaque faute. Pour obtenir votre bilan, choisissez Terminer, en haut à droite.',
    pedestrians: true,
    free: true,
    setup({ world, situation = {} }) {
      world.setFloor(situation.floor || 'beton');
      if (situation.dock === 'none') world.dockReset({ trailer: false, locked: false, leveler: 0 });
      else world.dockReset({ trailer: true, locked: situation.dock !== 'unlocked', leveler: 0 });
      if (situation.loads === 'long' || situation.loads === 'all') world.addPallet({ id: 'LG', x: 6, z: -10.5, h: 0, mass: 480, load: 'long', loadH: 0.45, len: 4.2 });
      if (situation.loads === 'unstable' || situation.loads === 'all') world.addPallet({ id: 'IN', x: 1.5, z: -10.5, h: 0, mass: 380, load: 'unstable', loadH: 1.5, unstable: { lat: 1.0, lon: 2.0 } });
      world.addPallet({ id: 'L1', x: -12, z: -10.5, mass: 500 });
      world.addPallet({ id: 'L2', x: -9, z: -10.5, mass: 900, load: 'drums', loadH: 0.85, color: 0x27ae60 });
      world.addPallet({ id: 'L3', x: -6, z: -10.5, mass: 1500, load: 'blocks', loadH: 0.6 });
      const b = bayInfo('A', 4, 1);
      world.addPallet({ id: 'L4', x: b.x, z: b.z, h: 0, baseY: b.y, mass: 700 });
      const c = bayInfo('B', 1, 2);
      world.addPallet({ id: 'L5', x: c.x, z: c.z, h: Math.PI, baseY: c.y, mass: 600 });
      [[-15, -15.5], [-10, -15.5], [-5, -15.5]].forEach(p => world.addCone(p[0], p[1]));
    },
    steps() { return [...START_STEPS]; },
  },
  {
    id: 'planchers',
    title: 'Types de plancher',
    level: 'Intermédiaire',
    duration: '8–12 min',
    goals: ['Reconnaître un sol glissant, un carrelage et un sol inégal', 'Adapter le freinage à l\'adhérence', 'Traverser un sol inégal lentement, la charge basse'],
    goal: 'Roulez sur 3 types de plancher sans faire glisser les roues, puis déposez P1 dans la zone verte.',
    brief: 'L\'activité a 3 types de plancher. Sur l\'époxy lustré et poussiéreux, l\'adhérence est faible. Sur le carrelage, les joints font vibrer le chariot. Sur le béton usé et inégal, le chariot penche. Arrêtez-vous sur le point 1 sans faire glisser les roues. Ensuite, roulez sur le carrelage jusqu\'au point 2. Transportez la palette P1 sur le sol inégal jusqu\'à la zone verte. Le dévers du sol déplace le centre de gravité : surveillez la jauge d\'équilibre.',
    pedestrians: false,
    floorZones: true,
    setup({ world, data }) {
      world.addFloorZone('epoxy', -19.5, -13, -16, -9.6, 'ÉPOXY LUSTRÉ');
      world.addFloorZone('carrelage', -12.5, -5.5, -16, -9.6, 'CARRELAGE');
      world.addFloorZone('inegal', -4, 3.6, -12.8, -5.2, 'SOL INÉGAL');
      data.cps = [world.addCheckpoint(-14.6, -12.8, 1), world.addCheckpoint(-6.6, -12.8, 2)];
      data.cpOffset = 0;
      data.p1 = world.addPallet({ id: 'P1', x: -9, z: -7.6, h: 0, mass: 700 });
      data.zone = world.addTargetZone(5.2, 7.4, -9.4, -6.6, 'ZONE DE DÉPÔT');
    },
    steps() {
      const cp = (i) => ({ data }) => { const c = data.cps[i]; return c ? { x: c.x, z: c.z, label: String(i + 1) } : null; };
      const at = (fl, c, r = 1.5) => Math.hypot(fl.refPoint.x - c.x, fl.refPoint.z - c.z) < r;
      return [
        ...START_STEPS,
        { text: 'Époxy : freinez progressivement et arrêtez-vous sur le point 1', dest: cp(0),
          onStart: ({ data, world }) => world.setCheckpointState(data.cps[0], 'active'),
          check: ({ fl, data }) => at(fl, data.cps[0]) && Math.abs(fl.v) < 0.05,
          onDone: ({ data, world }) => world.setCheckpointState(data.cps[0], 'done') },
        { text: 'Carrelage : roulez jusqu\'au point 2 à vitesse modérée', dest: cp(1),
          onStart: ({ data, world }) => world.setCheckpointState(data.cps[1], 'active'),
          check: ({ fl, data }) => at(fl, data.cps[1]),
          onDone: ({ data, world }) => world.setCheckpointState(data.cps[1], 'done') },
        { text: 'Engagez les fourches à fond sous la palette P1', dest: toPallet('p1'), check: ({ fl, data }) => fl.engaged.has(data.p1) && fl.insertion(fl, data.p1) > 0.9 },
        { text: 'Levez P1 de 10 à 15 cm (R) et inclinez le mât vers l\'arrière (T)', check: ({ fl, data }) => fl.carried === data.p1 && data.p1.baseY > 0.06 && fl.tilt > 2 * deg },
        { text: 'Sol inégal : roulez lentement et déposez P1 dans la zone verte', dest: toZone('zone', 'Dépôt'), check: ({ data }) => palletIn(data.p1, data.zone) && data.p1.baseY < 0.01 },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.p1) },
        ...PARK_STEPS,
      ];
    },
  },
  {
    id: 'terrain',
    title: 'Terrain d\'essai',
    level: 'Débutant',
    duration: 'Libre',
    goals: ['Sentir la vitesse et voir la distance d\'arrêt', 'Suivre une ligne : les roues arrière dirigent le chariot', 'Faire un demi-tour dans un espace réduit', 'Voir le transfert de masse dans un virage, à vide et avec une charge'],
    goal: 'Faites les ateliers du terrain d\'essai, dans l\'ordre de votre choix.',
    brief: 'Terrain extérieur, sans palettier et sans piéton. Aucun point n\'est retiré : le simulateur affiche les règles comme des conseils. Essayez les ateliers dans l\'ordre de votre choix. 1 Ligne : suivez la ligne jaune en huit. 2 Slalom : contournez les cônes. 3 Demi-tour : tournez dans la boîte sans sortir des lignes. 4 Freinage : roulez dans le couloir, puis freinez à la ligne rouge ; le simulateur mesure la distance d\'arrêt. 5 Charge : levez la palette, puis tournez lentement et regardez le triangle d\'équilibre. La bande au sol devant le chariot montre la distance nécessaire pour vous arrêter à votre vitesse.',
    pedestrians: false,
    free: true,
    open: true,
    noScore: true,
    start: T_START,
    setup({ world, data }) {
      world.dockReset({ trailer: false, locked: false, leveler: 0 });
      SLALOM.xs.forEach((x) => world.addCone(x, SLALOM.z));
      for (const [x, z] of [[UTURN.minX, UTURN.minZ], [UTURN.maxX, UTURN.minZ], [UTURN.minX, UTURN.maxZ], [UTURN.maxX, UTURN.maxZ]]) world.addCone(x, z);
      const P = LOADPAD.pallet;
      data.c1 = world.addPallet({ id: 'C1', x: P.x, z: P.z, h: P.h, mass: 1100, load: 'blocks', loadH: 0.8 });
    },
    steps() {
      return [...START_STEPS, { text: 'Choisissez un atelier : 1 Ligne · 2 Slalom · 3 Demi-tour · 4 Freinage · 5 Charge', check: () => false }];
    },
  },
  // -------------------------------------------------------------------------
  // Parcours de base : 5 manœuvres essentielles (CACES R489, grilles CSA B335 / ASP, RTITB), de la plus
  // simple à la plus complète. Terrain extérieur, beaucoup d'espace, sans piéton ; l'exercice 5 se fait
  // dans l'entrepôt. Les fautes mineures s'affichent comme des conseils ; les fautes graves sont notées.
  // -------------------------------------------------------------------------
  {
    id: 'base-1',
    basic: 1,
    title: 'Première palette',
    level: 'Débutant',
    duration: '3–5 min',
    goals: ['Approcher la palette dans son axe', 'Engager les fourches à fond', 'Transporter la charge basse', 'Déposer la palette dans une zone'],
    goal: 'Prenez la palette P1 et déposez-la dans le grand carré vert.',
    brief: 'La palette P1 est droit devant le chariot. Prenez-la et déposez-la dans le grand carré vert, 6 m plus loin. L\'espace est grand et aucun piéton ne circule. Avancez lentement. Avant de lever la palette, engagez les fourches à fond. Pendant le déplacement, gardez la charge à environ 10 cm du sol.',
    pedestrians: false,
    open: true,
    noScore: true,
    start: { x: 10, z: -20, h: 0 },
    setup({ world, data }) {
      world.dockReset({ trailer: false, locked: false, leveler: 0 });
      data.p1 = world.addPallet({ id: 'P1', x: 10, z: -14.5, h: 0, mass: 500 });
      data.zone = world.addTargetZone(8, 12, -8.5, -4.5, 'DÉPÔT');
    },
    steps() {
      return [
        READY,
        PICK('p1', 'P1'),
        LIFT_LOW('p1', 'P1'),
        { text: 'Avancez. Déposez P1 dans le carré vert (F).', dest: toZone('zone', 'Dépôt'), check: ({ data }) => palletOn(data.p1, data.zone, 0) },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.p1) },
        SAFE_STOP,
      ];
    },
  },
  {
    id: 'base-2',
    basic: 2,
    title: 'Reculer et tourner avec la charge',
    level: 'Débutant',
    duration: '4–6 min',
    goals: ['Reculer avec une charge et regarder vers l\'arrière (V)', 'Tourner lentement, la charge basse', 'Déposer la palette dans une zone'],
    goal: 'Prenez la palette P2, reculez jusqu\'au point R, puis déposez P2 dans la zone verte.',
    brief: 'Prenez la palette P2. Ensuite, reculez jusqu\'au point R. En marche arrière, regardez dans le sens du déplacement : maintenez la commande « Arrière » (V). Ensuite, tournez à droite et déposez P2 dans la zone verte. Dans un virage, l\'arrière du chariot se déporte vers l\'extérieur. Tournez lentement, la charge basse.',
    pedestrians: false,
    open: true,
    noScore: true,
    start: { x: 10, z: -20, h: 0 },
    setup({ world, data }) {
      world.dockReset({ trailer: false, locked: false, leveler: 0 });
      data.p2 = world.addPallet({ id: 'P2', x: 10, z: -13.5, h: 0, mass: 650, load: 'drums', loadH: 0.85, color: 0x27ae60 });
      data.cps = [world.addCheckpoint(10, -19, 'R')];
      data.cpOffset = 0;
      data.zone = world.addTargetZone(14, 18.5, -19, -13.5, 'DÉPÔT');
    },
    steps() {
      return [
        READY,
        PICK('p2', 'P2'),
        LIFT_LOW('p2', 'P2'),
        ...checkpoints([0], { reverse: true, text: () => 'Reculez avec P2 jusqu\'au point R. Regardez vers l\'arrière (V).' }),
        { text: 'Tournez à droite. Déposez P2 dans la zone verte (F).', dest: toZone('zone', 'Dépôt'), check: ({ data }) => palletOn(data.p2, data.zone, 0) },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.p2) },
        SAFE_STOP,
      ];
    },
  },
  {
    id: 'base-3',
    basic: 3,
    title: 'Premier palettier',
    level: 'Débutant',
    duration: '5–8 min',
    goals: ['S\'arrêter devant le palettier avant de lever', 'Lever la charge seulement à l\'arrêt', 'Poser la palette sur les lisses sans choc', 'Redescendre les fourches avant de circuler'],
    goal: 'Prenez la palette P3 et posez-la sur les lisses du palettier.',
    brief: 'Le palettier a une seule travée. Les lisses sont à 1,2 m. Prenez la palette P3 et posez-la sur les lisses. Arrêtez-vous à la ligne blanche, devant le palettier. À l\'arrêt, levez la palette plus haut que les lisses. Ensuite, avancez lentement. Mettez les fourches à l\'horizontale. Descendez la palette sur les lisses. Reculez. Avant de circuler, redescendez les fourches. Pour voir les fourches de près, utilisez la caméra des fourches (C).',
    pedestrians: false,
    open: true,
    noScore: true,
    start: { x: 12, z: 3, h: 0 },
    setup({ world, data }) {
      world.dockReset({ trailer: false, locked: false, leveler: 0 });
      const R = BASE_RACK;
      data.p3 = world.addPallet({ id: 'P3', x: (R.x0 + R.x1) / 2, z: 9, h: 0, mass: 600 });
      data.rack = { minX: R.x0 + 0.3, maxX: R.x1 - 0.3, minZ: R.zFront - 0.2, maxZ: R.zBack + 0.2 };
      data.bay = data.rack;
      data.rackVis = world.addTargetZone(R.x0 + 0.15, R.x1 - 0.15, R.zFront, R.zBack, 'LISSES 1,2 m');
      data.rackVis.group.position.y = R.level;
    },
    steps() {
      const R = BASE_RACK, x = (R.x0 + R.x1) / 2;
      return [
        READY,
        PICK('p3', 'P3'),
        LIFT_LOW('p3', 'P3'),
        { text: 'Roulez jusqu\'à la ligne blanche. Arrêtez-vous devant le palettier.', dest: toPoint(x, R.zFront - 3.2, 'Arrêt'),
          check: ({ fl, data }) => fl.carried === data.p3 && Math.abs(fl.x - x) < 1.0 && fl.z > R.zFront - 4.6 && fl.z < R.zFront - 1.75 && Math.abs(fl.v) < 0.1 },
        { text: 'À l\'arrêt, levez P3 plus haut que les lisses, à environ 1,3 m (R)', check: ({ fl, data }) => fl.carried === data.p3 && data.p3.baseY > R.level + 0.06 },
        { text: 'Avancez lentement. Descendez P3 sur les lisses (F).', dest: () => ({ x, z: (R.zFront + R.zBack) / 2, y: R.level, ux: 0, uz: 1, half: (R.zBack - R.zFront) / 2, label: 'Lisses' }),
          check: ({ data }) => palletOn(data.p3, data.rack, R.level) },
        { text: 'Reculez. Ensuite, descendez les fourches près du sol (F).', check: ({ fl, data }) => forksClear(fl, data.p3) && fl.forkY < 0.3 },
        SAFE_STOP,
      ];
    },
  },
  {
    id: 'base-4',
    basic: 4,
    title: 'Charger un camion',
    hidden: true,   // retiré de la liste : 4 défis par catégorie (gardé pour les tests et l'ordre des images)
    level: 'Débutant',
    duration: '5–8 min',
    goals: ['Vérifier que le camion est immobilisé (cales de roue)', 'Approcher le plateau perpendiculairement', 'Lever la charge à l\'arrêt, puis la poser sur le plateau', 'Reculer, puis redescendre les fourches'],
    brief: 'Chargez la palette P4 sur le plateau du camion, par le côté. Le plateau est à 1,3 m. Des cales de roue immobilisent le camion. Prenez P4. Tournez à droite vers le camion. Arrêtez-vous à environ 2 m du plateau, face au plateau. À l\'arrêt, levez la palette plus haut que le plateau. Avancez lentement. Descendez la palette sur le plateau. Reculez, puis redescendez les fourches.',
    pedestrians: false,
    open: true,
    noScore: true,
    start: { x: 8, z: -6, h: 0 },
    setup({ world, data }) {
      world.dockReset({ trailer: false, locked: false, leveler: 0 });
      const T = BASE_TRUCK;
      data.p4 = world.addPallet({ id: 'P4', x: 8, z: 0.5, h: 0, mass: 700, load: 'blocks', loadH: 0.7 });
      data.bed = { minX: T.minX + 0.1, maxX: T.maxX - 0.1, minZ: T.minZ + 0.6, maxZ: T.maxZ - 0.6 };
      data.zone = data.bed;
      data.bedVis = world.addTargetZone(T.minX + 0.1, T.maxX - 0.1, T.minZ + 0.6, T.maxZ - 0.6, 'PLATEAU 1,3 m');
      data.bedVis.group.position.y = T.y;
    },
    steps() {
      const T = BASE_TRUCK, cz = (T.minZ + T.maxZ) / 2;
      return [
        READY,
        PICK('p4', 'P4'),
        LIFT_LOW('p4', 'P4'),
        { text: 'Tournez à droite. Arrêtez-vous face au plateau, à environ 2 m.', dest: toPoint(T.minX - 3.6, cz, 'Camion'),
          check: ({ fl, data }) => fl.carried === data.p4 && Math.abs(Math.sin(fl.h) - 1) < 0.06 && fl.x > T.minX - 5.5 && fl.x < T.minX - 1.75 && fl.z > T.minZ + 0.6 && fl.z < T.maxZ - 0.6 && Math.abs(fl.v) < 0.1 },
        { text: 'À l\'arrêt, levez P4 plus haut que le plateau, à environ 1,4 m (R)', check: ({ fl, data }) => fl.carried === data.p4 && data.p4.baseY > T.y + 0.06 },
        { text: 'Avancez lentement. Descendez P4 sur le plateau (F).', dest: ({ fl }) => ({ x: (T.minX + T.maxX) / 2, z: Math.max(T.minZ + 1, Math.min(T.maxZ - 1, fl.z)), y: T.y, ux: 1, uz: 0, half: (T.maxX - T.minX) / 2, label: 'Plateau' }),
          check: ({ data }) => palletOn(data.p4, data.bed, T.y) },
        { text: 'Reculez. Ensuite, descendez les fourches près du sol (F).', check: ({ fl, data }) => forksClear(fl, data.p4) && fl.forkY < 0.3 },
        SAFE_STOP,
      ];
    },
  },
  {
    id: 'base-5',
    basic: 5,
    title: 'Ranger dans l\'entrepôt',
    level: 'Débutant',
    duration: '8–12 min',
    goals: ['Traverser l\'allée piétonne à angle droit, lentement', 'Klaxonner avant d\'entrer dans une allée', 'Tourner à 90° dans l\'allée large', 'Ranger la palette au sol, dans le palettier', 'Stationner le chariot'],
    goal: 'Rangez la palette P5 à l\'emplacement A3, niveau 1, puis stationnez au « P ».',
    brief: 'Cet exercice se fait dans l\'entrepôt. Des piétons circulent. Prenez la palette P5. Traversez l\'allée piétonne à angle droit. Avant d\'entrer dans l\'allée large, ralentissez et klaxonnez (H). Rangez P5 au sol, à l\'emplacement A3, niveau 1. Dans le virage, l\'arrière du chariot se déporte vers l\'extérieur. Ensuite, retournez au stationnement « P ».',
    pedestrians: true,
    noScore: true,
    setup({ world, data }) {
      data.p5 = world.addPallet({ id: 'P5', x: -13, z: -6.8, h: Math.PI / 2, mass: 600 });
      data.bay = world.addBayHighlight('A', 2, 0, 'A3 – niv. 1');
    },
    steps() {
      return [
        ...START_STEPS,
        PICK('p5', 'P5'),
        LIFT_LOW('p5', 'P5'),
        { text: 'Entrez dans l\'allée large. Arrêtez-vous devant l\'emplacement A3.', dest: ({ data }) => ({ x: data.bay.x, z: 4.5, label: 'A3' }), check: ({ fl, data }) => fl.carried === data.p5 && Math.abs(fl.x - data.bay.x) < 1.5 && fl.z > 2.3 && fl.z < 6.5 },
        { text: 'Déposez P5 au sol, à l\'emplacement A3 (F)', dest: toBay('bay', 'A3'), check: ({ data }) => palletInBay(data.p5, data.bay) },
        { text: 'Reculez pour dégager les fourches', check: ({ fl, data }) => forksClear(fl, data.p5) },
        PARK_STEPS[0],
        { text: 'Posez les fourches au sol (F). Serrez le frein de stationnement (P). Arrêtez le moteur (E).', check: ({ fl }) => fl.forkY < 0.05 && !fl.carried && fl.parkBrake && !fl.engineOn },
      ];
    },
  },
];

export function startPedestrians(world) {
  world.addPedestrian([[-26, -4.0], [14, -4.0]], 1.05);
  const p2 = world.addPedestrian([[11.5, -1.5], [11.5, 8], [13.5, 8], [13.5, -1.5]], 0.9, 0xf1c40f);
  p2.pause = 2;
}

export { START_POSE };
