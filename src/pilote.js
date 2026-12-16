// Démonstration d'une mission (bouton « Démonstration » du briefing, après l'inspection) : un pilote
// automatique conduit le vrai chariot dans la vraie activité. Les étapes se valident comme pour l'apprenant ;
// de courtes phrases (cap) expliquent les gestes importants. Seulement les tâches de la mission.
// Rythme (demande 118) : la phrase s'affiche et se dit, le chariot repart après une courte respiration (LEAD) ;
// la voix explique le geste pendant qu'il se fait. Une phrase attend seulement la fin de la précédente.
//
// Plan : liste d'actions, jouées dans l'ordre (voir DEMO_PLANS) :
//   { cap: 'phrase', target: '#sélecteur' }  explication (cadre de l'interface éclairé), dite pendant la suite
//     say : ce que la voix dit (commentaire du bon geste, demande 124) ; kb : même phrase, touches du clavier nommées
//   { act: 'belt' | 'engine' | 'park' }      geste au poste (comme la touche)
//   { horn: s }                               klaxon pendant s secondes
//   { lift: y } · { tilt: degrés }            fourches (hauteur en m) · inclinaison du mât
//   { path: [[x, z], …], v, rev, pt }         suivre un trajet (v en m/s ; rev : marche arrière ;
//                                             pt : point du chariot qui suit le trajet, 'load' = la charge)
//   { engage: 'clé' }                         avancer lentement dans l'axe de la palette jusqu'à l'engagement complet
//   { back: m }                               reculer en ligne droite de m mètres
//   { stop: true } · { wait: s }
import { SPEC } from './forklift.js';
import { bayInfo, ZONES } from './world.js';
import { BASE_RACK, TURN } from './terrain.js';

const deg = Math.PI / 180;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fwd = (h) => [Math.sin(h), Math.cos(h)];

// ------------------------------------------------------------------ Plans des missions
const START = [
  { cap: 'Il attache sa ceinture, démarre et desserre le frein.', say: 'Le cariste attache sa ceinture, démarre le moteur et desserre le frein. Il donne un coup de klaxon, puis il part.', kb: 'Le cariste attache sa ceinture, touche B. Il démarre le moteur, touche M, et desserre le frein, touche P. Il donne un coup de klaxon, touche K, puis il part.', target: '#hud-dash' },
  { act: 'belt' }, { wait: 1.6 }, { act: 'engine' }, { wait: 0.5 }, { horn: 0.5 }, { act: 'park' }, { wait: 0.3 },
];
const PICK = (key) => [
  { approach: key },
  { cap: 'Il s\'aligne sur la palette, fourches à plat.', say: 'Il s\'arrête bien en face de la palette, fourches à plat. Il avance lentement, tout droit, jusqu\'au fond des ouvertures, sans pousser la palette.', kb: 'Il s\'arrête bien en face de la palette, fourches à plat. Il avance lentement, flèche du haut, tout droit, jusqu\'au fond des ouvertures, sans pousser la palette.' },
  { engage: key },
  { stop: true },
  { cap: 'Il lève de 10 à 15 cm, puis incline le mât vers l\'arrière.', say: 'Le chariot reste immobile. Il fait un geste à la fois : il lève la palette de 10 à 15 centimètres, puis il incline le mât vers l\'arrière.', kb: 'Le chariot reste immobile. Il fait un geste à la fois. Il lève la palette de 10 à 15 centimètres, touche R, puis il incline le mât vers l\'arrière, touche T.', target: '#hud-bl' },
  { lift: 0.13 }, { tilt: 4 },
];
const LOWER = [{ stop: true }, { tilt: 0 }, { lift: 0 }];
const SAFE_STOP = (engine) => [
  { stop: true },
  { cap: 'Il pose les fourches au sol et serre le frein' + (engine ? ', puis arrête le moteur.' : '.'),
    say: 'Pour finir, il pose les fourches au sol, à plat, et serre le frein de stationnement.' + (engine ? ' Il arrête le moteur.' : '') + ' Cette conduite respecte les règles.',
    kb: 'Pour finir, il descend les fourches au sol, touche F, puis il les met à plat, touche G. Il serre le frein de stationnement, touche P.' + (engine ? ' Il arrête le moteur, touche M.' : '') + ' Cette conduite respecte les règles.' },
  { lift: 0 }, { tilt: -2 }, { act: 'park' }, ...(engine ? [{ wait: 0.4 }, { act: 'engine' }] : []), { wait: 0.3 },
];

export const DEMO_PLANS = {
  'base-1': ({ data }) => {
    const z = data.zone, cx = (z.minX + z.maxX) / 2, cz = (z.minZ + z.maxZ) / 2;
    return [
      ...START, ...PICK('p1'),
      { cap: 'Il roule lentement, charge basse.', say: 'Il circule avec la charge basse, à vitesse lente. Il regarde dans le sens où il roule.' },
      { path: [[cx, cz]], v: 1.1, pt: 'load' },
      ...LOWER,
      { cap: 'Il recule en ligne droite.', say: 'Chariot arrêté, il pose la palette au sol. Il recule en ligne droite, en regardant derrière lui.', kb: 'Chariot arrêté, il pose la palette au sol. Il recule en ligne droite, flèche du bas, en regardant derrière lui.' },
      { back: 1.8 },
      ...SAFE_STOP(false),
    ];
  },
  'base-2': ({ data }) => {
    const z = data.zone, cx = (z.minX + z.maxX) / 2, cz = (z.minZ + z.maxZ) / 2, R = data.cps[0];
    return [
      ...START, ...PICK('p2'),
      { cap: 'En marche arrière, il regarde derrière.', say: 'Avant de reculer, il donne un coup de klaxon. Il se tourne et regarde derrière lui pendant toute la marche arrière.', target: '#hud-steps' },
      { horn: 0.5 },
      { path: [[R.x, R.z - 0.8]], v: 0.8, rev: true, pt: 'ref' },
      { stop: true },
      { cap: 'Il tourne lentement : l\'arrière se déporte.', say: 'Il tourne lentement. L\'arrière du chariot se déporte vers l\'extérieur du virage : il garde de l\'espace de ce côté.' },
      { path: [[R.x + 0.6, cz - 1.2], [R.x + 2.2, cz], [cx, cz]], v: 0.8, pt: 'load' },
      ...LOWER,
      { back: 1.8 },
      ...SAFE_STOP(false),
    ];
  },
  'base-4': () => {
    const [g1, g2, g3] = TURN.gates, Z = TURN.zone, cx = (Z.minX + Z.maxX) / 2, cz = (Z.minZ + Z.maxZ) / 2;
    return [
      ...START, ...PICK('p4'),
      { cap: 'Il roule lentement, charge basse.', say: 'Il circule avec la charge basse, à vitesse lente. Il regarde dans le sens où il roule.' },
      { path: [[g1.x, g1.z]], v: 1.0, pt: 'ref' },
      { stop: true },
      { cap: 'Il ralentit et regarde à gauche.', say: 'Avant le virage, il ralentit. Il regarde à gauche, là où il va tourner.' },
      { path: [[g1.x + 0.4, g1.z + 1.4], [g1.x + 1.5, g2.z - 0.4], [g2.x - 1, g2.z], [g2.x + 0.5, g2.z]], v: 0.7, pt: 'ref' },
      { stop: true },
      { cap: 'Il regarde à droite et tourne doucement.', say: 'Au virage suivant, il ralentit et regarde à droite. Il tourne doucement : l\'arrière se déporte vers l\'extérieur.' },
      { path: [[g2.x + 1.5, g2.z + 0.2], [g3.x - 0.4, g2.z + 1.5], [g3.x, g3.z - 1], [g3.x, g3.z + 0.3]], v: 0.7, pt: 'ref' },
      { path: [[cx, cz]], v: 0.6, pt: 'load', tol: 0.15 },
      ...LOWER,
      { back: 1.8 },
      ...SAFE_STOP(false),
    ];
  },
  'base-3': ({ data }) => {
    const R = BASE_RACK, x = (R.x0 + R.x1) / 2, zr = (R.zFront + R.zBack) / 2;
    return [
      ...START, ...PICK('p3'),
      { cap: 'Il s\'arrête à la ligne blanche, puis il lève.', say: 'Il roule avec la charge basse jusqu\'à la ligne blanche, et il s\'arrête. Il lève la charge seulement à l\'arrêt.' },
      { path: [[x, R.zFront - 3.2]], v: 1.1, pt: 'body' },
      { stop: true },
      { cap: 'Il lève plus haut que les lisses.', say: 'Chariot immobile, il lève la palette un peu plus haut que les lisses.', kb: 'Chariot immobile, il lève la palette un peu plus haut que les lisses, touche R.', target: '#hud-bl' },
      { lift: R.level + 0.14 },
      { tilt: 0 },
      { cap: 'Fourches à plat, il avance lentement.', say: 'Il remet les fourches à plat. Il avance ensuite très lentement, jusqu\'à ce que la palette couvre les 2 lisses.' },
      { path: [[x, zr]], v: 0.4, pt: 'load', tol: 0.12 },
      { stop: true },
      { lift: R.level - 0.12 },
      { cap: 'Il recule, puis il descend les fourches.', say: 'La palette repose sur les lisses. Il recule tout droit, puis il descend les fourches, chariot arrêté.' },
      { back: 2.2 },
      { lift: 0.1 },
      ...SAFE_STOP(false),
    ];
  },
  'base-5': () => {
    const b = bayInfo('A', 2, 0), P = ZONES.parking, px = (P.minX + P.maxX) / 2;
    return [
      ...START, ...PICK('p5'),
      { back: 1.5 },
      { cap: 'Il traverse l\'allée piétonne à angle droit, puis klaxonne.', say: 'Il traverse l\'allée des piétons à angle droit, lentement. Avant d\'entrer dans l\'allée large, il donne un coup de klaxon.' },
      { path: [[-13.6, -5.4], [-13.3, -2.5], [-12.6, 2.4], [-9.5, 3.4], [b.x - 2.4, 3.5], [b.x, 5.2]], v: 1.0, pt: 'body', hornAt: [2], align: 0 },
      { stop: true },
      { cap: 'Il s\'aligne sur A3 et pose la palette.', say: 'Il s\'aligne bien en face de l\'emplacement A3. Il avance lentement, puis il pose la palette au sol.' },
      { path: [[b.x, b.z]], v: 0.45, pt: 'load', tol: 0.12 },
      ...LOWER,
      { back: 1.2 },
      { cap: 'Il retourne au stationnement « P ».', say: 'Il recule pour sortir de l\'emplacement, puis il retourne au stationnement, les fourches basses.' },
      { path: [[b.x + 2.4, 3.5]], v: 0.7, rev: true, pt: 'body' },
      { stop: true },
      { path: [[b.x - 3, 3.4], [-12.4, 3.0], [-13.4, -0.5], [-13.8, -5.5], [-18, -7], [px, -9.4], [px, -10.8]], v: 1.2, pt: 'body', hornAt: [2] },
      ...SAFE_STOP(true),
    ];
  },
};

export const hasDemo = (ex) => !!(ex && DEMO_PLANS[ex.id]);
export const pilotTexts = () => {
  const fake = { data: { zone: { minX: 0, maxX: 1, minZ: 0, maxZ: 1 }, cps: [{ x: 0, z: 0 }], p5: { x: 0 } } };
  return [...new Set(Object.values(DEMO_PLANS).flatMap((f) => f(fake).filter((a) => a.cap).flatMap((a) => [a.cap, a.say, a.kb].filter(Boolean))))];
};

// ------------------------------------------------------------------ Pilote
export class Pilot {
  constructor(app) {
    this.app = app;
    this.plan = DEMO_PLANS[app.ex.id]({ data: app.data, fl: app.fl, world: app.world });
    this.i = -1; this.done = false; this.hornT = 0;
    this.next();
  }

  next() {
    this.i++; this.t = 0; this.sub = 0; this.idx = 0; this.hornIdx = -1; this.still = 0; this.stall = 0; this.prev = undefined;
    this.a = this.plan[this.i];
    if (!this.a) { this.done = true; return; }
    const a = this.a, fl = this.app.fl;
    if (a.cap) { this.shown = false; this.showCap(); return; }
    if (a.act) {
      // ceinture qu'on boucle : gros plan sur la boucle (demande 262), le temps de la voir attachée
      if (a.act === 'belt' && !fl.belt && this.app.director) this.app.director.startShot('belt');
      // geste au poste : l'application ignore les commandes de la personne pendant la démonstration (demande 119)
      this.app.autoActing = true;
      try { this.app.action(a.act); } finally { this.app.autoActing = false; }
      return this.next();
    }
    if (a.back) { const [fx, fz] = fwd(fl.h); this.a = { ...a, line: [fl.x, fl.z, fl.x - fx * a.back, fl.z - fz * a.back] }; }
    if (a.approach) {
      // point à 3 m devant la palette, dans son axe, du côté du chariot
      const p = this.app.data[a.approach], [dx, dz] = fwd(p.h);
      const s = (fl.x - p.x) * dx + (fl.z - p.z) * dz < 0 ? -1 : 1;
      this.a = { ...a, path: [[p.x + s * dx * 3.6, p.z + s * dz * 3.6]], v: 0.9, pt: 'body', align: Math.atan2(-s * dx, -s * dz) };
    }
  }

  // phrase affichée dès que la précédente est finie (voix ou temps de lecture)
  showCap() {
    if (this.shown || this.app.autoBusy()) return;
    this.app.autoCaption(this.a);
    this.shown = true; this.t = 0;
  }

  // Continuer (appelé par l'application) : la démonstration enchaîne sans attendre
  release() { if (this.a && this.a.cap && this.shown) this.next(); }

  // la valeur commandée ne bouge plus depuis 0,4 s (butée, palette posée) ; eps : vitesse minimale par seconde
  stalled(v, dt, eps) {
    this.stall = this.prev !== undefined && Math.abs(v - this.prev) < eps * dt ? this.stall + dt : 0;
    this.prev = v;
    return this.stall > 0.4;
  }

  // point du chariot qui suit le trajet
  point(pt) {
    const fl = this.app.fl;
    if (pt === 'load' && fl.carried) return [fl.carried.x, fl.carried.z];
    if (pt === 'ref') { const r = fl.refPoint; return [r.x, r.z]; }
    return [fl.x, fl.z];
  }

  // commande de vitesse : accélérateur ou frein selon l'écart à la vitesse visée (v < 0 : marche arrière)
  speed(inp, vt) {
    const v = this.app.fl.v, err = vt - v;
    if (Math.abs(vt) < 0.01) { inp.brake = Math.abs(v) > 0.02 ? 0.8 : 0.3; inp.throttle = 0; return; }
    if (Math.sign(v) !== Math.sign(vt) && Math.abs(v) > 0.05) { inp.brake = 0.7; return; }
    inp.throttle = clamp(err * 1.6 + Math.sign(vt) * 0.15, -1, 1);
    if (Math.sign(inp.throttle) !== Math.sign(vt)) { inp.throttle = 0; inp.brake = clamp(Math.abs(err) * 0.8, 0, 0.6); }
  }

  // direction : cap visé (sens du déplacement) → angle du volant (roues arrière directrices)
  steerTo(inp, hd, rev) {
    const fl = this.app.fl, h = rev ? fl.h + Math.PI : fl.h;
    const err = wrap(hd - h);
    inp.steer = clamp(err * 1.6, -1, 1) * (rev ? -1 : 1) * Pilot.SIGN;
  }

  input(dt) {
    const fl = this.app.fl;
    const inp = { throttle: 0, steer: 0, brake: 0, lift: 0, tilt: 0, spread: 0, horn: false, lookBack: false, analogSteer: false, analogLift: true };
    this.app.autoBusy();   // efface la phrase finie
    if (this.done) { inp.brake = 1; return inp; }
    const a = this.a;
    this.t += dt;
    if (this.hornT > 0) { this.hornT -= dt; inp.horn = true; }
    if (a.cap) {
      inp.brake = 1;
      this.showCap();
      if (this.shown && this.t >= (a.lead !== undefined ? a.lead : Pilot.LEAD)) this.next();
      return inp;
    }
    if (a.wait !== undefined) { inp.brake = 1; if (this.t >= a.wait) this.next(); return inp; }
    if (a.horn && !a.path) { this.hornT = a.horn; inp.horn = true; this.next(); return inp; }
    if (a.stop) { this.speed(inp, 0); if (Math.abs(fl.v) < 0.03 && this.t > 0.2) this.next(); return inp; }
    if (a.lift !== undefined) {
      const e = a.lift - fl.forkY;
      inp.brake = 1;
      // fourches arrêtées (palette posée sur les lisses, fourches encore dans les ouvertures) : on passe à la suite
      // au lieu d'attendre 12 s (demande 118)
      inp.lift = Math.abs(e) < 0.006 || this.t > 12 || this.stalled(fl.forkY, dt, 0.01) ? 0 : clamp(e * 8, -1, 1) || 0;
      if (Math.abs(inp.lift) < 0.25 && inp.lift) inp.lift = Math.sign(inp.lift) * 0.25;
      if (!inp.lift) this.next();
      return inp;
    }
    if (a.tilt !== undefined) {
      const e = a.tilt * deg - fl.tilt;
      inp.brake = 1;
      inp.tilt = Math.abs(e) < 0.4 * deg || this.t > 6 || this.stalled(fl.tilt, dt, 0.2 * deg) ? 0 : clamp(e * 12, -1, 1);
      if (Math.abs(inp.tilt) < 0.4 && inp.tilt) inp.tilt = Math.sign(inp.tilt) * 0.4;
      if (!inp.tilt) this.next();
      return inp;
    }
    if (a.engage) {
      const p = this.app.data[a.engage], [dx, dz] = fwd(p.h);
      // suivre l'axe de la palette (sens du chariot)
      const s = Math.cos(wrap(fl.h - p.h)) > 0 ? 1 : -1, hd = Math.atan2(s * dx, s * dz);
      const lat = (fl.x - p.x) * dz - (fl.z - p.z) * dx;   // écart latéral à l'axe
      this.steerTo(inp, hd + clamp(lat * 0.8 * s, -0.5, 0.5), false);
      const inside = fl.engaged.has(p);
      this.speed(inp, inside ? 0.35 : 0.6);
      // engagées à fond : 0,9 m (l'aide du niveau Initiation arrête l'avance à ce seuil : fl.noFwd)
      if (fl.carried === p || (inside && (fl.insertion(fl, p) > 0.9 || fl.noFwd)) || this.t > 15) this.next();
      return inp;
    }
    if (a.line) {
      // recul en ligne droite
      const [x0, z0, x1, z1] = a.line, L = Math.hypot(x1 - x0, z1 - z0);
      const done = ((fl.x - x0) * (x1 - x0) + (fl.z - z0) * (z1 - z0)) / L >= L;
      inp.lookBack = true;
      if (done || this.t > 15) { this.next(); return inp; }
      this.steerTo(inp, Math.atan2(x1 - x0, z1 - z0), true);
      this.speed(inp, -0.6);
      return inp;
    }
    if (a.path) {
      if (a.horn && this.t < a.horn) inp.horn = true;
      const pts = a.path, [px, pz] = this.point(a.pt);
      // prochain point (on passe au suivant à 1,2 m, sauf le dernier)
      while (this.idx < pts.length - 1 && Math.hypot(pts[this.idx][0] - px, pts[this.idx][1] - pz) < 1.4) this.idx++;
      if (a.hornAt && a.hornAt.includes(this.idx) && this.hornIdx !== this.idx) { this.hornIdx = this.idx; this.hornT = 0.8; }
      const [tx, tz] = pts[this.idx], d = Math.hypot(tx - px, tz - pz);
      const last = this.idx === pts.length - 1;
      inp.lookBack = !!a.rev;
      // arrivé : le point est atteint ou dépassé
      const h = a.rev ? fl.h + Math.PI : fl.h, [hx, hz] = fwd(h);
      const ahead = (tx - px) * hx + (tz - pz) * hz;
      // immobile depuis 3 s (obstacle, braquage à fond) : on passe à la suite plutôt que de rester bloqué
      this.still = Math.abs(fl.v) < 0.03 ? (this.still || 0) + dt : 0;
      if (last && (d < (a.tol || 0.35) || ahead < 0.02 || this.still > 3) && this.t > 0.3) {
        if (a.align === undefined || !a.approach) { this.next(); return inp; }
        // approche d'une palette : on finit aligné sur son axe
        this.a = { ...a, path: null, alignOnly: true };
        return inp;
      }
      let hd = Math.atan2(tx - px, tz - pz);
      // approche d'une palette : on arrive dans son axe (le cap visé se tourne vers l'axe à l'approche)
      if (a.align !== undefined && last && d < 3) hd = a.align + clamp(wrap(hd - a.align) * clamp(d / 3, 0, 1) * 1.6, -1.2, 1.2);
      this.steerTo(inp, hd, a.rev);
      let vt = (a.v || 1) * clamp(last ? d / 1.6 + 0.25 : 1, 0.2, 1) * (Math.abs(wrap(hd - h)) > 0.6 ? 0.6 : 1);
      // comme le cariste : au pas près d'un piéton (lentement, sans valeur chiffrée : demande 161) ; klaxon avant une intersection
      const w = this.app.world;
      if (w.pedestrians.some((q) => Math.hypot(q.x - fl.x, q.z - fl.z) < 6)) vt = Math.min(vt, 0.85);
      if (!w.open && fl.time - fl.lastHorn > 3 && this.hornT <= 0) {
        const r = fl.refPoint, ax = r.x + hx * 2.5, az = r.z + hz * 2.5;
        if (ZONES.horn.some((z) => w.inRect(z, ax, az) && !w.inRect(z, r.x, r.z))) { this.hornT = 0.6; inp.horn = true; }
      }
      this.speed(inp, a.rev ? -vt : vt);
      return inp;
    }
    if (a.alignOnly) { this.next(); return inp; }
    this.next();
    return inp;
  }
}
// respiration entre une phrase et le geste qu'elle annonce (s)
Pilot.LEAD = 0.5;
// sens du volant : +1 si une commande positive fait tourner le chariot vers la gauche (cap qui augmente)
Pilot.SIGN = 1;
export { SPEC };
