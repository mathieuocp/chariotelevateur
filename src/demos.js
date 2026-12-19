import { bayInfo } from './world.js';
import { localToWorld, clamp } from './geom.js';

// ---------------------------------------------------------------------------
// Démonstrations tirées d'exemples vécus (types d'accidents rapportés dans des enquêtes de la CNESST).
// Consignes du propriétaire : .claude/skills/formation-ecran/SKILL.md, § 3 bis.
//
// Séquence d'une situation (src/main.js, startDemo) :
//   1. présentation (le film démarre pendant que le narrateur dit le numéro, le titre et la légende d'ouverture) ;
//   2. « Observez la situation. » : conduite risquée à vitesse réelle, en entier, en silence ;
//   3. les moments clés (après la transition « La scène reprend aux moments clés. ») : arrêts sur image (« stops ») avec un repère rouge sur l'élément qui montre que
//      le danger approche, dans l'ordre de la chaîne de causes ; le dernier arrêt nomme la conséquence.
//      reprise: { de, a } = reprise à vitesse réelle, avec les arrêts sur image, limitée à la fenêtre utile
//        (demande 213 : pas de scène entière rejouée) : de = premier moment clé, a = fin de la reprise, en
//        secondes depuis le début de l'action. Le lecteur commence 0,4 s avant « de » (contexte) ; les arrêts
//        d'avant (ceinture, hauteur de la charge) se font dès le début de la reprise. Ajouter vitesse: 0.4 pour
//        un ralenti ciblé sur la fenêtre (aucun film n'en a besoin : les arrêts sur image suffisent) ;
//      reprise: false = pas de reprise, les arrêts se font pendant le premier passage ;
//   4. la méthode sécuritaire : la même situation faite correctement, légendes dites ;
//   5. à retenir : « retenir » (une phrase), sur l'image de la bonne pratique, puis l'écran de fin.
//
// Arrêt sur image : { t | seg + after | when, target, say, kind }
//   t      : secondes depuis le début de l'action (après le segment de présentation « intro ») ;
//   seg    : id d'un segment ; after : secondes depuis le début de ce segment ;
//   when   : (ctx) => vrai quand l'arrêt doit se faire (événement physique : bascule, roues qui décollent) ;
//   target : élément de l'interface ('belt' ceinture, 'speed' compteur, 'steer' volant, 'equilibre'
//            tableau Équilibre, 'forks' hauteur des fourches, 'mast' vue du mât, 'plate' plaque de capacité)
//            ou point 3D : (ctx) => objet 3D (centre de sa boîte) | [x, y, z] (piéton, charge, roue, remorque…) ;
//   kind   : 'consequence' pour le dernier arrêt (aucune étiquette affichée ; texte en rouge dans la liste).
// equilibre: false : le tableau Équilibre n'est pas affiché dans le film (piéton, remorque).
//
// Gros plans (demande 283, les quatre formations) : la caméra montre chaque élément nommé.
//   stop.shot : gros plan pendant l'arrêt sur image (version à risque : l'élément manqué, au moment où il est manqué) ;
//   segment.shot : gros plan pendant le segment (bonne version : chaque bon geste au moment où il se fait ; aussi la
//     version à risque au premier passage), fenêtre facultative dans le segment : shot.de, shot.a (secondes).
//   Plan = { pos, look, fov } : pos et look = [x, y, z] du monde, ou (ctx) => [x, y, z] (suit le chariot, le piéton) ;
//   fondu de 0,9 s à l'aller et au retour vers la caméra du segment (src/main.js, applyDemoShot).
//   shot: 'large' = le plan large du segment montre déjà l'élément (choix voulu, vérifié par le test).
//   Les éléments affichés par un instrument (UI : 'speed', 'plate', 'equilibre') ont le repère rouge sur l'instrument.
// Test : tests/demo-narration.js, partie (f) : chaque arrêt et chaque légende de la bonne version a son plan.
// Ton : positif, neutre, phrases complètes au présent (sujet visible : « Le cariste… ») ; jamais « ralenti » ;
// aucune transition d'animateur (voyons, voici, voilà).
// ---------------------------------------------------------------------------

const deg = Math.PI / 180;

function base(ctx, pose, opts = {}) {
  const { world, fl } = ctx;
  world.clearExercise();
  world.dockReset(opts.dock || {});
  fl.reset(pose);
  fl.engineOn = true;
  fl.parkBrake = false;
  fl.belt = opts.belt ?? true;
  fl.headYaw = 0;
  fl.noTip = false;
  fl.ignoreCapacity = false;
}

// Fait marcher un piéton « scripté » (ne s'arrête pas de lui-même)
function walkTo(p, x, z, speed, dt) {
  const dx = x - p.x, dz = z - p.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.05) { p.legs[0].rotation.x = p.legs[1].rotation.x = p.arms[0].rotation.x = p.arms[1].rotation.x = 0; return true; }
  const s = Math.min(d, speed * dt);
  p.x += dx / d * s; p.z += dz / d * s;
  p.h = Math.atan2(dx, dz);
  p.phase += dt * speed * 6;
  const sw = Math.sin(p.phase) * 0.5;
  p.legs[0].rotation.x = sw; p.legs[1].rotation.x = -sw; p.arms[0].rotation.x = -sw * 0.8; p.arms[1].rotation.x = sw * 0.8;
  p.mesh.position.set(p.x, 0, p.z);
  p.mesh.rotation.y = p.h;
  return false;
}

function occluders(world) {
  // palettes stockées en bout de palettier : créent l'angle mort
  for (const [row, bay, lvl] of [['B', 0, 0], ['B', 0, 1], ['A', 0, 0], ['A', 0, 1], ['B', 1, 0], ['A', 1, 0]]) {
    const b = bayInfo(row, bay, lvl);
    world.addPallet({ id: '—', x: b.x, z: b.z, h: row === 'A' ? 0 : Math.PI, baseY: b.y, mass: 500, loadH: 1.1 });
  }
}

// Repères 3D des arrêts sur image
const PED = (c) => c.state.ped.mesh;                                               // piéton (centre de sa silhouette, même renversé)
const BODY = (c) => [c.fl.x, 1.1, c.fl.z];                                         // chariot
const REAR = (c) => { const p = localToWorld(c.fl.x, c.fl.z, c.fl.h, 0, -1.5); return [p.x, 0.55, p.z]; };   // roues arrière
const LOAD = (c) => c.state.p && c.state.p.mesh;                                   // charge (palette)

// Gros plans (demande 283). Repère du chariot : lx = gauche du cariste, lz = avant, y = hauteur.
const wp = (o) => { o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements; return [e[12], e[13], e[14]]; };
const off = (c, p, lx, dy, lz) => { const sn = Math.sin(c.fl.h), co = Math.cos(c.fl.h); return [p[0] + lx * co + lz * sn, p[1] + dy, p[2] - lx * sn + lz * co]; };
const FL = (lx, y, lz) => (c) => off(c, [c.fl.x, c.fl.y || 0, c.fl.z], lx, y, lz);
const HEAD = (c) => off(c, wp(c.fl.driverHead), 0, 0.08, 0.02);                    // visage du cariste
const PEDH = (c) => { const m = c.state.ped.mesh; return [m.position.x, 1.55, m.position.z]; };   // tête du piéton
const PLAN = {
  // ceinture : en hauteur, du côté des leviers (lx < 0) ; les cuisses, les brins et la main qui prend la languette
  belt: { pos: FL(-0.95, 2.0, -0.45), look: FL(0, 1.25, -0.88), fov: 44 },
  // visage du cariste, de face, entre le volant et le toit : il regarde devant lui, vers la caméra
  face: { pos: (c) => off(c, HEAD(c), 0.45, 0.02, 0.9), look: HEAD, fov: 32 },
  // visage du cariste, de trois quarts arrière (côté molette) : il se tourne vers l'arrière, vers la caméra
  faceBack: { pos: (c) => off(c, HEAD(c), 1.0, 0.05, -0.75), look: HEAD, fov: 32 },
  // volant et mains, de haut, à gauche du cariste (bouton du klaxon au centre du volant)
  wheel: { pos: (c) => off(c, wp(c.fl.steeringWheel), 0.55, 0.62, -0.42), look: (c) => wp(c.fl.steeringWheel), fov: 40 },
  // plaque de capacité sur le tableau de bord, vue du siège
  plate: { pos: FL(0.3, 2.0, -0.66), look: FL(0.245, 1.377, -0.12), fov: 30 },
  // roues arrière, au ras du sol, de côté : l'espace sous la roue se voit
  rear: { pos: FL(2.6, 0.3, -1.3), look: FL(0, 0.2, -1.45), fov: 40 },
};
// de côté (s = 1 : à gauche du cariste, -1 : à droite) : hauteur de la charge et inclinaison du mât
const SIDE = (s = 1) => ({ pos: (c) => FL(s * 5.0, 1.2 + 0.3 * c.fl.forkY, 1.0)(c), look: (c) => FL(0, 0.4 + 0.55 * c.fl.forkY, 1.1)(c), fov: 52 });
// mât, dosseret et charge de plus près, de côté, à la hauteur de la charge
const MAST = (s = 1) => ({ pos: (c) => FL(s * 4.2, 0.5 + c.fl.forkY, 1.7)(c), look: (c) => FL(0, 0.5 + c.fl.forkY, 1.8)(c), fov: 44 });

// Film « Ralentir avant le virage » : allée transversale (ouest des palettiers) et allée de 5,8 m entre les rangées B et A.
// Le chariot part arrêté sur la voie principale, juste au nord de l'allée piétonne (le contrepoids ne la touche pas).
const AISLE_START = { x: -10.2, z: -1.3, h: 0 };
// gros plan de la bonne version : depuis l'intérieur de l'allée, vers l'ouest : le chariot tourne et entre vers la caméra
const AISLE_IN = { pos: [-2.6, 2.5, 3.4], look: [-9.4, 0.8, 4.3], fov: 50 };
// caméras de la version à risque : vue d'ensemble (le chariot, le bout des palettiers et l'entrée de l'allée) ; entrée de
// l'allée vue de l'ouest-nord-ouest (le panneau KLAXONNEZ ne cache pas le chariot ; la bascule se voit de profil) ;
// après la chute, de l'est, dans l'allée : le chariot couché et le cariste éjecté, au pied du palettier (sous la 1re lisse)
const AISLE_WIDE = { mode: 'fixed', pos: [-14.2, 4.6, -7.4], look: [-7.8, 0.6, 2.4] };
const AISLE_MOUTH = { mode: 'fixed', pos: [-14.8, 3.4, 6.4], look: [-8.0, 0.8, 4.2] };
const AISLE_FALL = { mode: 'fixed', pos: [0.6, 2.6, 4.6], look: [-5.6, 0.4, 6.0] };
function aisleScene(world) {
  // palettiers chargés à l'entrée de l'allée, et la palette à aller chercher (rangée A, 3e travée, au sol) ; la 2e travée
  // de la rangée A reste vide au sol : c'est là que retombe le cariste éjecté dans la version à risque
  for (const [row, bay, lvl] of [['B', 0, 0], ['B', 0, 1], ['B', 1, 1], ['B', 2, 0], ['A', 0, 1], ['A', 1, 1], ['A', 2, 0], ['A', 3, 1]]) {
    const b = bayInfo(row, bay, lvl);
    world.addPallet({ id: '—', x: b.x, z: b.z, h: row === 'A' ? 0 : Math.PI, baseY: b.y, mass: 500, loadH: 1.1 });
  }
}
// Renversement : l'éjection du cariste est gérée par le chariot (ceinture non attachée) ; la chute finie, on passe
// tout de suite à la suite (pas de temps mort)
function tipWatch(ctx, dt) {
  const s = ctx.state;
  if (ctx.fl.tipping && !s.ejected) { s.ejected = true; s.tipAge = 0; ctx.sfx && ctx.sfx.thud(1); }
  if (s.ejected) { s.tipAge += dt; if (s.tipAge > 1.6) ctx.jump('after'); }
}

// Films vraisemblables (demande 295) : une tâche normale dans le décor de l'entrepôt.
// Conduite suivie : seg.in peut être une fonction du contexte (src/main.js, demoStep). aim() vise le point (x, z) à la
// vitesse v (négative : marche arrière) ; poursuite simple (modèle bicyclette, roues arrière directrices, empattement 1,6 m).
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
function aim(c, x, z, v, extra) {
  const fl = c.fl, rev = v < 0;
  const dx = x - fl.x, dz = z - fl.z, ld = Math.max(1.2, Math.hypot(dx, dz));
  const err = wrapA(Math.atan2(dx, dz) - fl.h - (rev ? Math.PI : 0));
  const d = Math.atan(2 * 1.6 * Math.sin(err) / ld);
  return { speed: v, steer: clamp((rev ? -d : d) / 1.25, -1, 1), ...extra };
}
// Suit la droite qui passe par P dans la direction H (contrôle de Stanley) : cap, puis écart latéral ; marche avant seulement
function track(c, P, H, v, extra) {
  const fl = c.fl, ex = fl.x - P.x, ez = fl.z - P.z;
  const eRight = ex * Math.cos(H) - ez * Math.sin(H);
  const d = 0.8 * wrapA(H - fl.h) - Math.atan(0.7 * eRight / (Math.abs(fl.v) + 0.3));
  return { speed: v, steer: clamp(d / 1.25, -1, 1), ...extra };
}
// Palettes de décor posées au sol (aire de préparation, de réception) : [x, z, h, id, masse, étages]
function floorPallets(world, list) {
  for (const [x, z, h, id, mass, n = 1] of list) {
    for (let k = 0; k < n; k++) world.addPallet({ id, x, z, h, baseY: k * 1.05, mass, loadH: 0.9 });
  }
}

// Film « Regarder dans le sens du déplacement » : aire de préparation au sud de l'entrepôt (entre les colonnes). Le cariste
// vient de prendre une palette de la rangée avant ; il recule vers le nord pour sortir de l'aire. L'employé longe l'aire
// vers l'est, en direction du quai, et passe derrière le chariot.
const PREP = { x: 0, z: -14.6 };                          // palette prise (rangée avant)
const PREP_POSE = { x: 0, z: PREP.z + 1.125, h: Math.PI }; // fourches engagées à fond sous la palette, chariot vers le sud
const PREP_PED_Z = -8.4;                                  // trajet de l'employé (vers l'est)
function prepScene(ctx) {
  const { world, fl } = ctx;
  world.addFloorArea(-3.5, 3.5, -17.0, -13.25, 'PRÉPARATION', 0, 1.9, 2.6);
  floorPallets(world, [[-2.6, -14.6, 0, 'C14', 450], [-1.3, -14.6, 0, 'C15', 520, 2], [1.3, -14.6, 0, 'C17', 480], [2.6, -14.6, 0, 'C18', 610, 2],
    [-2.6, -16.0, 0, 'C21', 500, 2], [-1.3, -16.0, 0, 'C22', 450], [0, -16.0, 0, 'C23', 530, 2], [1.3, -16.0, 0, 'C24', 470], [2.6, -16.0, 0, 'C25', 560]]);
  const p = world.addPallet({ id: 'C16', x: PREP.x, z: PREP.z, h: 0, mass: 540, loadH: 0.9 });
  fl.attach(p, 0.0, true);
  ctx.state.p = p;
  const ped = world.addPedestrian([[-9.6, PREP_PED_Z], [-9.6, PREP_PED_Z]], 0);
  ped.scripted = true;
  ctx.state.ped = ped;
}
// vue d'ensemble, du nord : l'aire de préparation, l'arrière du chariot et le trajet de l'employé
const PREP_WIDE = { mode: 'fixed', pos: [-2.6, 4.6, -0.6], look: [-3.0, 1.3, -11.2] };
// du nord, plus près : l'arrière du chariot et l'employé qui arrive
const PREP_BACK = { mode: 'fixed', pos: [-0.8, 3.0, -2.6], look: [-0.8, 1.3, -10.6] };
// derrière le chariot, dans l'axe : l'arrière du chariot, l'employé qui passe, le visage du cariste (tourné ou non)
const PREP_OVER = { pos: [5.0, 3.4, -5.6], look: [-1.8, 1.5, -9.6], fov: 50 };   // de l'est, derrière le chariot : l'employé et l'arrière
const PREP_REAR = { pos: FL(0.8, 2.5, -7.4), look: FL(0, 1.7, -1.6), fov: 50 };

// Film « Respecter la plaque de capacité » : aire de réception à l'ouest du quai 1 ; deux palettes viennent d'être
// déchargées, étiquettes de masse tournées vers l'allée (nord). Le chariot arrive du nord, entre les deux palettes.
const RECEP = { heavy: { x: 13.35, z: -17.8 }, light: { x: 14.65, z: -17.8 } };
const RECEP_POSE = { x: 14.0, z: -10.6, h: Math.PI };
function recepScene(ctx) {
  const { world } = ctx;
  world.addFloorArea(11.6, 16.6, -19.7, -16.3, 'RÉCEPTION', 0, 14.0, 2.6);
  const heavy = world.addPallet({ id: 'R1', x: RECEP.heavy.x, z: RECEP.heavy.z, mass: 2900, load: 'blocks', loadH: 0.9 });
  const light = world.addPallet({ id: 'R2', x: RECEP.light.x, z: RECEP.light.z, mass: 900, loadH: 0.9 });
  // étiquettes aussi sur les côtés (copies de l'étiquette avant) : lisibles quand le mât cache la face avant
  for (const p of [heavy, light]) {
    const front = p.sprite.children[0], hw = 0.485;
    for (const sx of [1, -1]) {
      const t = front.clone();
      t.position.set(sx * hw, front.position.y, 0);
      t.rotation.set(0, sx * Math.PI / 2, 0);
      p.sprite.add(t);
    }
  }
  ctx.state.heavy = heavy; ctx.state.light = light;
}
// Approche d'une palette au sol : suit l'axe de la palette (x), ralentit, s'arrête fourches engagées à fond
function engage(c, P, vMax = 1.0) {
  const rem = c.fl.z - (P.z + 1.125);   // reste à parcourir jusqu'au dosseret (chariot vers le sud)
  if (rem < 0.03) return { brake: 1 };
  return aim(c, P.x, c.fl.z - 2.0, Math.min(vMax, 0.15 + 0.6 * rem));
}
// étiquette de masse (face nord de la charge) et plan rapproché, vu de l'allée, à hauteur des yeux du cariste
const TAG = (P) => [P.x, 0.6, P.z + 0.6];
const TAG_SHOT = (P) => ({ pos: [P.x + 0.5, 1.7, P.z + 3.0], look: TAG(P), fov: 22 });
// étiquette du côté ouest, vue de l'ouest (version à risque : les fourches sont engagées, le mât cache la face avant)
const TAG_W = (P) => [P.x - 0.49, 0.6, P.z];
const TAG_SHOT_W = (P) => ({ pos: [P.x - 2.6, 1.3, P.z + 1.2], look: TAG_W(P), fov: 26 });
const RECEP_WIDE = { mode: 'fixed', pos: [8.4, 5.2, -8.4], look: [14.2, 0.4, -15.6] };
const RECEP_SIDE = { mode: 'fixed', pos: [8.6, 2.6, -13.2], look: [13.6, 0.9, -16.2] };

// Film « Charge basse, freinage en douceur » : le cariste retire une palette du 2e niveau (lisses à 3,0 m) de la rangée B,
// 1re travée, depuis l'allée de 5,8 m ; il sort de l'allée vers l'ouest, tourne vers le sud dans l'allée transversale, puis
// roule vers la voie principale. Un employé longe l'allée piétonne (z ≈ -4) vers l'est et traverse devant le chariot.
const HIGH_BAY = bayInfo('B', 0, 2);
const HIGH_POSE = { x: HIGH_BAY.x, z: 3.5, h: Math.PI };   // palette sortie du palettier, encore à 3,0 m
const HIGH_PED_Z = -4.0;
const HIGH_X = -10.1;                                       // axe de l'allée transversale
function highScene(ctx, forkY, tilt) {
  const { world, fl } = ctx;
  for (const [row, bay, lvl] of [['B', 0, 0], ['B', 0, 1], ['B', 1, 1], ['B', 1, 2], ['B', 2, 0], ['B', 2, 2], ['A', 0, 1], ['A', 0, 2], ['A', 1, 0], ['A', 1, 2], ['A', 2, 1]]) {
    const b = bayInfo(row, bay, lvl);
    world.addPallet({ id: '—', x: b.x, z: b.z, h: row === 'A' ? 0 : Math.PI, baseY: b.y, mass: 500, loadH: 1.1 });
  }
  const p = world.addPallet({ id: 'B3', x: 0, z: 0, mass: 600, loadH: 1.1 });
  fl.attach(p, forkY);
  fl.tilt = tilt;
  ctx.state.p = p;
  const ped = world.addPedestrian([[-26.6, HIGH_PED_Z], [-26.6, HIGH_PED_Z]], 0);
  ped.scripted = true;
  ctx.state.ped = ped;
}
// sortie de l'allée : recul de 1,2 m, quart de tour à droite (braquage à fond) vers l'ouest, quelques mètres dans l'allée,
// quart de tour à gauche vers le sud au bout du palettier, puis ligne droite dans l'allée transversale (x = HIGH_X)
function highRoute(c, vTurn, vLine) {
  const fl = c.fl, s = c.state, W = 1.5 * Math.PI;
  if (!s.leg) s.leg = 1;
  if (s.leg === 1) { if (fl.z < 4.7) return { speed: -0.5 }; s.leg = 2; }
  if (s.leg === 2) { if (wrapA(fl.h - W) < -0.3) return { speed: vTurn, steer: 1 }; s.leg = 3; s.z3 = fl.z; }
  if (s.leg === 3) { if (fl.x > HIGH_X + 0.75) return aim(c, fl.x - 3.5, s.z3, vTurn); s.leg = 4; }
  if (s.leg === 4) { if (wrapA(fl.h - Math.PI) > 0.5) return { speed: vTurn, steer: -1 }; s.leg = 5; }
  return aim(c, HIGH_X, fl.z - 3.5, Math.abs(wrapA(fl.h - Math.PI)) < 0.3 ? vLine : vTurn);
}
// allure de l'employé : 1,1 m/s, puis, sur la ligne droite, de quoi arriver à 1,5 m de l'axe du chariot quand celui-ci
// atteint zStop (il entre alors dans l'allée piétonne, devant le chariot)
function pedPace(c, zStop) {
  const { fl, state } = c;
  if (state.leg !== 5 || fl.z <= zStop) return 1.1;
  const t = (fl.z - zStop) / Math.max(0.6, fl.v);
  return clamp((HIGH_X - 1.5 - state.ped.x) / t, 0.9, 1.6);
}
// vues : l'allée et le bout du palettier, de l'ouest-nord-ouest ; la traversée de l'allée piétonne, du sud-ouest
const HIGH_WIDE = { mode: 'fixed', pos: [-15.6, 5.6, 9.6], look: [-7.6, 1.4, 2.6] };
const HIGH_CROSS = { mode: 'fixed', pos: [-16.6, 3.6, -8.4], look: [-10.2, 1.2, -1.2] };

// Ordre d'importance (demandes 264 et 265) : le cas le plus grave d'abord (renversement latéral, 1re cause de décès, PAT p. 11 ;
// heurt d'un piéton, 2e cause, PAT p. 9 ; chute du quai, PAT p. 11), puis les autres. Images des cartes : assets/cartes/demo-N.jpg (N = rang).
export const DEMOS = [
  {
    id: 'renversement',
    title: 'Ralentir avant le virage',
    risk: 'renversement latéral',
    icon: '⚠️',
    summary: 'Le chariot entre dans une allée sans ralentir, et la ceinture n\'est pas attachée.',
    // Mise en scène (demande du propriétaire) : le chariot roule à vide dans l'allée transversale, le long du bout des
    // palettiers, puis tourne à droite pour entrer dans l'allée de 5,8 m (entre les rangées B et A) où l'attend une palette.
    // Version à risque : virage pris à ≈ 11 km/h (physique des démos), le chariot vide se renverse sur le côté à l'entrée de
    // l'allée ; bonne version : ≈ 2,5 km/h dans le virage, le chariot entre dans l'allée sans qu'une roue se soulève.
    reprise: { de: 2.9, a: 7.4 },
    stops: [
      { t: 0.2, target: 'belt', shot: PLAN.belt, say: 'La ceinture n\'est pas attachée.' },
      { t: 2.9, target: 'speed', say: 'Le cariste arrive au virage trop vite, sans ralentir.' },
      { t: 3.45, target: 'steer', shot: PLAN.wheel, say: 'Il braque fort pour entrer dans l\'allée.' },
      { when: (c) => c.fl.stability >= 1, target: 'equilibre', say: 'Le centre de gravité sort du triangle de stabilité.' },
      { when: (c) => c.fl.roll > 0.45, target: BODY, shot: 'large', say: 'Le chariot bascule sur le côté.' },
      { seg: 'after', after: 0.4, target: (c) => c.fl.driver, kind: 'consequence', say: 'Sans ceinture, le cariste sort de la zone protégée par le toit.' },
    ],
    retenir: 'Ralentissez avant le virage, puis tournez progressivement.',
    lesson: [
      'Le cariste est entré dans l\'allée sans ralentir et a braqué fort : le chariot s\'est renversé.',
      'Dans un virage, plus le chariot va vite, plus la poussée vers l\'extérieur est forte. Ralentissez avant de tourner, puis braquez progressivement.',
      'Une charge levée fait monter le centre de gravité : le risque de renversement augmente encore.',
      'La ceinture vous retient dans le poste de conduite, sous le protège-conducteur.',
      'Si le chariot bascule, restez assis et attaché, tenez fermement le volant et penchez-vous du côté opposé à la chute.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, AISLE_START, { belt: false });
          aisleScene(ctx.world);
        },
        // de derrière, à gauche : le chariot, puis l'entrée de l'allée devant lui (à droite de l'image)
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        replayCam: { mode: 'fixed', pos: [-14.6, 3.3, -3.2], look: [-9.4, 0.9, 2.6] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Le cariste va chercher une palette dans l\'allée, à droite. Il est pressé.', cam: AISLE_WIDE },
          { d: 3.0, in: { throttle: 1 }, cap: 'Il accélère le long des palettiers.',
            every(ctx) { if (ctx.time > 1.2 && !ctx.state.horned) ctx.horn(0.6); } },
          { d: 1.1, in: { throttle: 0.6, steer: 1 }, cap: 'Il tourne vite pour entrer dans l\'allée.', every: tipWatch, cam: AISLE_MOUTH, replayCam: AISLE_MOUTH },
          { d: 2.5, in: { throttle: 0.3, steer: 0.2 }, every: tipWatch, replayCam: AISLE_MOUTH },
          { id: 'after', d: 1.6, in: {}, cap: 'Le chariot se renverse.', cam: AISLE_FALL, replayCam: AISLE_FALL },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, AISLE_START, { belt: false });
          aisleScene(ctx.world);
        },
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même trajet : le cariste va chercher la même palette.', cam: AISLE_WIDE },
          { d: 3.3, in: {}, cap: 'Le cariste attache sa ceinture.', shot: PLAN.belt,
            // le geste commence quand le gros plan est en place (fondu de 0,9 s)
            every(ctx) { const k = Math.max(0, Math.min(1, (ctx.time - 0.9) / 2.2)); ctx.fl.beltReach = k; ctx.fl.belt = k >= 0.65; } },
          { d: 1.8, in: { speed: 1.6 } },
          { d: 2.6, in: { speed: 0.7 }, cap: 'Il ralentit avant le virage et klaxonne.', shot: { ...PLAN.wheel, de: 0.4 },
            every(ctx) { if (ctx.time > 1.4 && !ctx.state.horned) ctx.horn(0.8); } },
          { d: 2.2, in: { speed: 0.7 } },
          { d: 1.85, in: { speed: 0.7, steer: 1 }, cap: 'Il tourne lentement et entre dans l\'allée. Le chariot reste stable.',
            shot: AISLE_IN },
          { d: 4.0, in: { speed: 0.8 }, shot: AISLE_IN },
        ],
      },
    ],
  },
  {
    id: 'pieton',
    equilibre: false,   // tableau Équilibre caché dans le film (sans objet pour cette situation)
    title: 'Ralentir, klaxonner, regarder',
    risk: 'heurt d\'un piéton (angle mort)',
    icon: 'person',
    summary: 'Le chariot sort d\'une allée, et un piéton est caché derrière le palettier.',
    reprise: { de: 2.8, a: 6.5 },
    stops: [
      // ordre : ce que le cariste ne voit pas (dès l'entrée dans l'allée), puis le klaxon, puis la vitesse
      { t: 1.0, target: PED, shot: { cab: true, pos: (c) => off(c, HEAD(c), 0, 0, 0.12), look: (c) => [c.state.ped.mesh.position.x, 1.1, c.state.ped.mesh.position.z], fov: 55 }, say: 'Le palettier cache le piéton : le cariste ne peut pas le voir.' },
      { t: 2.8, target: (c) => c.fl.hornBtn, shot: PLAN.wheel, say: 'Le cariste arrive à l\'intersection sans klaxonner.' },
      { t: 4.2, target: 'speed', say: 'Il sort de l\'allée trop vite, à 11 km/h.' },
      { seg: 'impact', after: 0.3, target: PED, kind: 'consequence', say: 'Le cariste n\'a pas le temps de freiner, et le chariot heurte le piéton.' },
    ],
    retenir: 'À chaque intersection, ralentissez, klaxonnez et regardez.',
    lesson: [
      'Les bouts d\'allées, les palettiers chargés et le mât créent des angles morts qui cachent les piétons.',
      'À chaque intersection, ralentissez, klaxonnez et regardez. Établissez un contact visuel avec le piéton avant de repartir.',
      'Le piéton a toujours la priorité. Respectez les allées piétonnes et les traverses.',
      'Avec ces gestes, le piéton et le cariste se voient à temps.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: 4, z: 5, h: -Math.PI / 2 });
          occluders(ctx.world);
          const p = ctx.world.addPedestrian([[-7.4, -0.4], [-7.4, -0.4]], 0);   // caché derrière les boîtes du palettier, au bout de l'allée
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [-15, 10, -6], look: [-5, 0, 4.5] },   // plus haut : la poutre du palettier ne cache pas le piéton
        replayCam: { mode: 'fixed', pos: [-15.5, 3.5, 9.5], look: [-8, 0.8, 4] },
        segments: [
          { d: 4.5, intro: true, in: {}, cap: 'Le chariot va sortir de l\'allée. Un employé en veste orange va chercher un outil au mur nord.' },
          { d: 2.0, in: { throttle: 1 }, cap: 'Vue du cariste : il sort de l\'allée.', cam: { mode: 'cab' },
            every(ctx, dt) { walkTo(ctx.state.ped, -9.0, -0.4, 0.9, dt); } },   // le piéton longe le palettier, toujours caché
          { d: 4.0, in: { throttle: 1 }, cap: 'Il arrive à l\'intersection.',
            every(ctx, dt) {
              const { fl, state } = ctx;
              const p = state.ped;
              if (state.hit) return;
              const tipX = fl.x - 1.6;
              const t = Math.max(0.15, (tipX - p.x) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3.0, Math.max(0.9, (5 - p.z) / t));
              if (fl.x < 1.5) walkTo(p, -10.2, 8, speed, dt);
            } },
          { id: 'impact', d: 2.0, in: { brake: 1 }, cap: 'Le chariot heurte le piéton.', cam: { mode: 'fixed', pos: [-14, 4, 0], look: [-10, 0.8, 5] } },
        ],
        onEvent(ctx, type, d) {
          if (type === 'pedestrian_hit' && !ctx.state.hit) {
            ctx.state.hit = true;
            ctx.world.knockPedestrian(d.ped, { x: ctx.fl.x, z: ctx.fl.z, speed: d.speed });
            ctx.fl.frozen = true;
            ctx.sfx && ctx.sfx.thud(1);
            ctx.jump('impact');
          }
        },
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: 4, z: 5, h: -Math.PI / 2 });
          occluders(ctx.world);
          const p = ctx.world.addPedestrian([[-7.4, -0.4], [-7.4, -0.4]], 0);   // caché derrière les boîtes du palettier, au bout de l'allée
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [-15, 10, -6], look: [-5, 0, 4.5] },   // plus haut : la poutre du palettier ne cache pas le piéton
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va sortir de l\'allée pendant que l\'employé passe derrière le palettier.' },
          { d: 5.5, in: { speed: 1.8 }, cap: 'Le cariste approche de l\'intersection à vitesse modérée.', cam: { mode: 'follow', offset: [1.5, 3.5, -7] }, shot: 'large',
            every(ctx, dt) { walkTo(ctx.state.ped, -9.0, -0.4, 0.4, dt); } },
          { d: 2.5, in: { speed: 0.6 }, cap: 'Il ralentit et klaxonne avant l\'intersection.', shot: PLAN.wheel,
            every(ctx, dt) {
              if (ctx.time > 0.9 && !ctx.state.honked) { ctx.state.honked = true; ctx.horn(1.2); }   // le gros plan est en place
              walkTo(ctx.state.ped, -10.2, 3.0, 1.1, dt);
            } },
          { d: 4.0, in: { brake: 1 }, cap: 'Le piéton s\'arrête. Le cariste établit un contact visuel et cède le passage.', cam: { mode: 'fixed', pos: [-15.5, 3.5, 9.5], look: [-8, 0.8, 4] },
            // près du cariste, du côté du piéton : le visage du cariste tourné vers le piéton (vers la caméra)
            shot: { pos: (c) => { const h = PEDH(c), f = HEAD(c), dx = h[0] - f[0], dz = h[2] - f[2], L = Math.hypot(dx, dz) || 1; return [f[0] + dx / L * 1.5 - dz / L * 0.5, f[1] + 0.05, f[2] + dz / L * 1.5 + dx / L * 0.5]; }, look: HEAD, fov: 36, a: 2.8 },
            every(ctx, dt) {
              const fl = ctx.fl, h = PEDH(ctx), dx = h[0] - fl.x, dz = h[2] - fl.z;
              // le cariste tourne la tête vers le piéton (angle par rapport à l'avant du chariot, borné)
              const want = Math.max(-1.2, Math.min(1.2, Math.atan2(dx, dz) - fl.h));
              fl.headYaw = (fl.headYaw || 0) + (want - (fl.headYaw || 0)) * Math.min(1, dt * 4);
              if (ctx.time > 1.2) walkTo(ctx.state.ped, -10.2, 9.5, 1.2, dt);
            } },
          { d: 3.5, in: { speed: 1.0 }, cap: 'La voie est libre. Le cariste repart prudemment.', shot: 'large',
            every(ctx, dt) { ctx.fl.headYaw *= Math.max(0, 1 - dt * 4); walkTo(ctx.state.ped, -10.2, 11, 1.2, dt); } },
        ],
      },
    ],
  },
  {
    id: 'recul',
    equilibre: false,   // tableau Équilibre caché dans le film (sans objet pour cette situation)
    title: 'Regarder dans le sens du déplacement',
    risk: 'heurt d\'un piéton en marche arrière',
    icon: 'uturn',
    summary: 'Le cariste recule pour sortir de l\'aire de préparation sans regarder derrière lui. Un employé passe derrière le chariot.',
    // Mise en scène (demande 295) : le cariste vient de prendre une palette dans l'aire de préparation (rangée avant, palettes
    // gerbées autour) ; il la soulève, puis recule vers le nord pour sortir de l'aire. L'employé se rend à pied au quai, vers l'est.
    reprise: { de: 2.3, a: 5.0 },
    stops: [
      { t: 0.5, target: (c) => c.fl.driverHead, shot: PLAN.face, say: 'Le cariste regarde la palette, devant lui. Il ne vérifie pas derrière le chariot.' },
      { t: 2.3, target: 'speed', say: 'Il recule trop vite.' },
      { t: 2.7, target: PED, shot: PREP_OVER, say: 'L\'employé passe derrière le chariot, hors du champ de vision du cariste.' },
      { seg: 'impact', after: 0.3, target: PED, kind: 'consequence', say: 'L\'arrière du chariot heurte l\'employé.' },
    ],
    retenir: 'En marche arrière, regardez dans le sens du déplacement.',
    lesson: [
      'En marche arrière, tournez la tête et le torse pour regarder dans le sens du déplacement.',
      'L\'alarme de recul et le point bleu avertissent les piétons. Seul votre regard vous montre le piéton derrière le chariot.',
      'Reculez lentement et immobilisez le chariot dès qu\'un piéton s\'approche.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, PREP_POSE);
          prepScene(ctx);
        },
        cam: PREP_WIDE,
        replayCam: PREP_BACK,
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Le cariste prend une palette dans l\'aire de préparation. Un employé se rend à pied au quai de chargement.',
            every(ctx, dt) { walkTo(ctx.state.ped, -6.4, PREP_PED_Z, 0.8, dt); } },
          // la reprise saute la présentation : l'employé est remis où la présentation le laisse
          { d: 1.5, in: { lift: 0.5 }, cap: 'Le cariste soulève la palette. Il regarde devant lui.', shot: PLAN.face,
            at(ctx) { ctx.fl.driverLook = 0; const p = ctx.state.ped; if (p.x < -6.4) { p.x = -6.4; walkTo(p, p.x, p.z, 1, 0); } },
            every(ctx, dt) { if (ctx.fl.forkY > 0.15) ctx.fl.forkY = 0.15; walkTo(ctx.state.ped, -4.9, PREP_PED_Z, 1.0, dt); } },
          { d: 4.0, in: { throttle: -1 }, cap: 'Il recule sans regarder derrière lui.', cam: PREP_BACK, shot: { ...PLAN.face, a: 1.2 },
            every(ctx, dt) {
              const { fl, state } = ctx;
              if (state.hit) return;
              // l'employé arrive derrière le chariot au moment où l'arrière y passe
              const rearZ = fl.z + 2.05;
              const t = Math.max(0.15, (PREP_PED_Z - 0.3 - rearZ) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(2.2, Math.max(0.9, (0 - state.ped.x) / t));
              walkTo(state.ped, 8, PREP_PED_Z, speed, dt);
            } },
          { id: 'impact', d: 2.0, in: { brake: 1 }, cap: 'L\'arrière du chariot heurte l\'employé.', cam: { mode: 'fixed', pos: [5.6, 3.4, -6.2], look: [0, 0.5, -9.6] } },
        ],
        onEvent(ctx, type, d) {
          if (type === 'pedestrian_hit' && !ctx.state.hit) {
            ctx.state.hit = true;
            ctx.world.knockPedestrian(d.ped, { x: ctx.fl.x, z: ctx.fl.z, speed: d.speed });
            ctx.fl.frozen = true;
            ctx.sfx && ctx.sfx.thud(1);
            ctx.jump('impact');
          }
        },
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, PREP_POSE);
          prepScene(ctx);
        },
        cam: PREP_WIDE,
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même tâche : le cariste prend une palette pendant que l\'employé se rend au quai.',
            every(ctx, dt) { walkTo(ctx.state.ped, -7.4, PREP_PED_Z, 0.8, dt); } },
          { d: 2.2, in: { lift: 0.5 }, cap: 'Il soulève la palette. Avant de reculer, il se tourne et regarde derrière le chariot.', shot: PLAN.faceBack,
            at(ctx) { ctx.fl.driverLook = 0; },
            every(ctx, dt) { if (ctx.fl.forkY > 0.15) ctx.fl.forkY = 0.15; if (ctx.time > 0.6) ctx.fl.driverLook = 1; walkTo(ctx.state.ped, -5.6, PREP_PED_Z, 0.8, dt); } },
          { d: 1.8, in: {}, cap: 'Il klaxonne pour avertir les personnes proches.', shot: PLAN.wheel,
            every(ctx, dt) { if (ctx.time > 0.8 && !ctx.state.honked) { ctx.state.honked = true; ctx.horn(0.7); } walkTo(ctx.state.ped, -4.4, PREP_PED_Z, 0.8, dt); } },
          { d: 2.4, in: { speed: -0.6 }, cap: 'Il recule lentement. L\'alarme de recul et le point bleu signalent sa manœuvre.', cam: PREP_BACK,
            shot: { ...PREP_REAR },
            every(ctx, dt) { walkTo(ctx.state.ped, -2.6, PREP_PED_Z, 1.0, dt); } },
          { d: 3.5, in: { brake: 1 }, cap: 'L\'employé approche. Le cariste s\'arrête et lui cède le passage.', shot: 'large',
            every(ctx, dt) { if (ctx.time > 0.8) walkTo(ctx.state.ped, 4.0, PREP_PED_Z, 1.3, dt); } },
          { d: 2.5, in: { speed: -0.6 }, cap: 'La voie est libre. Le cariste reprend lentement sa manœuvre.', shot: 'large',
            every(ctx, dt) { walkTo(ctx.state.ped, 7.0, PREP_PED_Z, 1.3, dt); } },
        ],
      },
    ],
  },
  {
    id: 'remorque',
    equilibre: false,   // tableau Équilibre caché dans le film (sans objet pour cette situation)
    title: 'Remorque retenue, voyant vert',
    risk: 'chute entre le quai et la remorque',
    icon: 'truck',
    summary: 'Le chariot entre dans une remorque sans retenue, et le camion démarre.',
    reprise: { de: 7.0, a: 10.2 },
    stops: [
      { t: 0.3, target: (c) => c.world.lightRed, shot: { pos: [23.25, 1.62, -18.75], look: [23.4, 1.42, -19.9], fov: 34 }, say: 'Le voyant du quai est rouge : la remorque n\'est pas retenue. Le cariste avance quand même.' },
      { t: 7.4, target: (c) => [21.5, 0, (-20.3 + c.world.trailerRearZ()) / 2], shot: { pos: [24.4, 0.6, -22.4], look: [21.6, -0.1, -20.4], fov: 48 }, say: 'Le camionneur démarre et la remorque s\'éloigne du quai.' },
      { t: 9.6, target: BODY, kind: 'consequence', say: 'Le chariot tombe entre le quai et la remorque.' },
    ],
    retenir: 'Avant d\'entrer, vérifiez que la remorque est retenue et que le voyant du quai est vert.',
    lesson: [
      'Une remorque non retenue peut partir avec le camion ou avancer à chaque freinage du chariot. Un espace s\'ouvre alors entre le quai et la remorque.',
      'Avant d\'entrer, vérifiez que la retenue est engagée ou que les roues sont calées. Vérifiez aussi que le voyant est vert et que le niveleur repose solidement sur le plancher.',
      'Contrôlez ensuite l\'état et la capacité du plancher, l\'éclairage et la hauteur libre.',
      'Ces vérifications gardent le chariot sur un plancher stable.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: 21.5, z: -14.5, h: Math.PI }, { dock: { trailer: true, locked: false, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.state.p = p;
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 4.5, intro: true, in: {}, cap: 'La remorque est à quai et le camion est attelé.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 7, in: { speed: 0.9 }, cap: 'Le cariste entre dans la remorque.',
            cam: { mode: 'follow', offset: [1.2, 2.8, -5.5] },
            // reprise : vue fixe du quai (voyant, bord du quai, remorque qui s'éloigne)
            replayCam: { mode: 'fixed', pos: [25.2, 2.5, -14], look: [21.5, 0.3, -20.2] },
            every(ctx) {
              const { fl, world, state } = ctx;
              if (fl.z < -19.0 && !state.pulled) { state.pulled = true; world.dock.pull = 1.4; }
            } },
          { d: 5, in: { speed: 0.5 }, cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] }, cap: 'Le camion démarre. Le chariot tombe dans l\'espace ouvert.',
            // reprise : du quai, la paroi de la remorque ne cache pas le chariot ni l'espace qui s'ouvre
            replayCam: { mode: 'fixed', pos: [25.5, 3.0, -14.5], look: [21.5, 0, -20.5] } },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: 21.5, z: -12.5, h: Math.PI }, { dock: { trailer: true, locked: true, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation, avec la remorque immobilisée.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 2.4, in: {}, cap: 'Avant d\'avancer, le cariste vérifie que le voyant du quai est vert : la remorque est retenue.', shot: { pos: [23.25, 1.62, -18.75], look: [23.4, 1.42, -19.9], fov: 34 } },
          { d: 8.5, in: { speed: 0.9 }, cap: 'Le cariste entre lentement, fourches basses, sur le niveleur bien appuyé.', cam: { mode: 'follow', offset: [1.0, 2.8, -6] },
            shot: { pos: [24.0, 1.3, -18.0], look: [21.6, 0.15, -19.8], fov: 46, de: 5.0, a: 8.2 } },
          { d: 2.2, in: { lift: -0.6, tilt: -0.5 }, cap: 'Il dépose la palette au fond de la remorque.', shot: 'large' },
          { d: 7.5, in: { speed: -0.9 }, cap: 'Il sort en marche arrière. Le camion peut repartir seulement une fois le niveleur relevé et la retenue libérée.', shot: 'large' },
        ],
      },
    ],
  },  {
    id: 'surcharge',
    title: 'Respecter la plaque de capacité',
    risk: 'basculement vers l\'avant',
    icon: 'load',
    summary: 'Dans l\'aire de réception, le cariste prend une palette plus lourde que la capacité du chariot.',
    // Mise en scène (demande 295) : deux palettes déchargées dans l'aire de réception, près du quai, étiquettes de masse
    // lisibles (2 900 kg et 900 kg). Version à risque : le cariste prend la palette de 2 900 kg sans lire l'étiquette ni la
    // plaque, et la lève ; bonne version : il lit l'étiquette et la plaque, laisse la palette lourde et prend celle de 900 kg.
    reprise: { de: 10.2, a: 15.2 },
    stops: [
      { t: 0.8, target: (c) => TAG_W(RECEP.heavy), shot: TAG_SHOT_W(RECEP.heavy), say: 'L\'étiquette indique 2 900 kg. Le cariste ne l\'a pas lue.' },
      { t: 1.4, target: 'plate', shot: PLAN.plate, say: 'La plaque indique une capacité de 2 000 kg : la charge la dépasse.' },
      { when: (c) => c.fl.carried && c.fl.stability >= 1, target: 'equilibre', say: 'Pendant la levée, le point du centre de gravité atteint l\'avant du triangle de stabilité.' },
      { when: (c) => c.fl.pitch > 0.12, target: REAR, shot: PLAN.rear, say: 'Les roues arrière décollent du sol : le volant ne dirige plus le chariot.' },
      { seg: 'after', after: 2.55, target: BODY, kind: 'consequence', say: 'La charge glisse des fourches et le chariot retombe lourdement.' },
    ],
    retenir: 'Avant de lever, comparez la masse de la charge à la plaque de capacité.',
    lesson: [
      'La plaque de capacité indique la charge maximale pour un centre de charge précis, ici 600 mm.',
      'Au-delà de cette limite, le centre de gravité passe devant l\'essieu avant. Les roues arrière, qui dirigent le chariot, décollent du sol : le cariste perd la direction.',
      'Si une charge dépasse la capacité du chariot, utilisez un chariot de plus grande capacité. Gardez le contrepoids d\'origine, sans ajouter de poids ni de personne à l\'arrière.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, RECEP_POSE);
          recepScene(ctx);
          ctx.fl.ignoreCapacity = true;
          ctx.state.p = ctx.state.heavy;
        },
        cam: RECEP_WIDE,
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Deux palettes attendent dans l\'aire de réception, près du quai. Le cariste vient en prendre une.' },
          { d: 8.6, in: (c) => engage(c, RECEP.heavy), cap: 'Il engage les fourches sous la palette de 2 900 kg.', cam: RECEP_SIDE },
          { d: 4.0, in: { lift: 1 }, cap: 'Le cariste lève la charge.' },
          { id: 'after', d: 4.0, in: {}, cap: 'Le chariot bascule vers l\'avant.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, RECEP_POSE);
          recepScene(ctx);
          ctx.state.p = ctx.state.light;
        },
        cam: RECEP_WIDE,
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même tâche : le cariste vient prendre une palette dans l\'aire de réception.' },
          { d: 3.4, in: (c) => (c.fl.z > -11.5 ? { speed: 0.8 } : { brake: 1 }), cap: 'Le cariste s\'arrête devant les palettes et lit les étiquettes : la palette de blocs pèse 2 900 kg.',
            shot: { ...TAG_SHOT(RECEP.heavy), de: 1.2 } },
          { d: 2.8, in: { brake: 1 }, cap: 'Il consulte la plaque : la capacité du chariot est de 2 000 kg. Il laisse cette palette.', shot: PLAN.plate },
          { d: 8.4, in: (c) => engage(c, RECEP.light, 0.9), cap: 'Il prend la palette de 900 kg, sous la capacité du chariot.', cam: RECEP_SIDE,
            shot: { ...TAG_SHOT(RECEP.light), a: 2.6 } },
          { d: 3.5, in: { lift: 0.6 }, cap: 'Il lève la charge progressivement, à l\'arrêt. Le chariot reste stable.', shot: SIDE(1) },
        ],
      },
    ],
  },
  {
    id: 'charge-haute',
    title: 'Charge basse, freinage en douceur',
    risk: 'chute de la charge',
    icon: 'box',
    summary: 'Le cariste sort de l\'allée avec la charge encore levée, puis freine brusquement devant l\'allée piétonne.',
    // Mise en scène (demande 295) : le cariste retire une palette du 2e niveau du palettier (lisses à 3,0 m), sort de l'allée
    // et tourne vers la voie principale sans baisser la charge, le mât incliné vers l'avant. Un employé longe l'allée
    // piétonne et arrive devant lui : le cariste freine fort, la charge glisse et tombe. Bonne version : il baisse la charge et
    // incline le mât vers l'arrière avant de rouler, puis s'arrête en douceur devant l'allée piétonne.
    reprise: { de: 12.6, a: 17.4 },
    stops: [
      { t: 0.2, target: 'forks', shot: SIDE(-1), say: 'Le cariste garde la charge à 3 m pour rouler.' },
      { t: 0.4, target: 'mast', shot: MAST(-1), say: 'Le mât est incliné vers l\'avant : le dosseret ne retient pas la charge.' },
      { t: 12.6, target: 'speed', say: 'Il roule vite avec la charge haute.' },
      { seg: 'impact', after: 0.25, target: 'equilibre', shot: MAST(-1), say: 'Un employé arrive. Le cariste freine brusquement : la charge glisse vers l\'avant.' },
      { seg: 'impact', after: 1.3, target: LOAD, kind: 'consequence', say: 'La charge de 600 kg tombe de près de 3 m, devant l\'employé.' },
    ],
    retenir: 'Circulez avec une charge basse et le mât incliné vers l\'arrière.',
    lesson: [
      'Une charge haute élève le centre de gravité. Au freinage, la charge glisse facilement vers l\'avant.',
      'Le mât incliné vers l\'arrière appuie la charge contre le dosseret. Elle reste alors sur les fourches.',
      'Circulez avec une charge basse, à environ 10 à 15 cm du sol, et le mât incliné vers l\'arrière. Prévoyez vos arrêts pour freiner en douceur.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, HIGH_POSE);
          highScene(ctx, HIGH_BAY.y + 0.05, -4 * deg);
        },
        cam: HIGH_WIDE,
        replayCam: HIGH_CROSS,
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Le cariste vient de retirer une palette de 600 kg du 2e niveau du palettier.' },
          { id: 'drive', d: 14, in: (c) => highRoute(c, 0.8, 3.0), cap: 'Il sort de l\'allée sans baisser la charge.',
            every(ctx, dt) {
              if (ctx.state.leg === 5) ctx.jump('line');
              walkTo(ctx.state.ped, -6, HIGH_PED_Z, pedPace(ctx, -0.6), dt);
            } },
          { id: 'line', d: 6, in: (c) => highRoute(c, 0.8, 3.0), cap: 'Il roule vers la voie principale, la charge toujours haute.', cam: HIGH_CROSS,
            every(ctx, dt) {
              if (ctx.fl.z < -0.6) ctx.jump('impact');
              walkTo(ctx.state.ped, -6, HIGH_PED_Z, pedPace(ctx, -0.6), dt);
            } },
          { id: 'impact', d: 3.0, in: { brake: 1 }, cap: 'Un employé arrive : le cariste freine brusquement.',
            every(ctx, dt) { const p = ctx.state.ped; walkTo(p, p.x, p.z, 1, dt); } },   // l'employé s'arrête net
          { id: 'fall', d: 1.5, in: {}, cap: 'La charge tombe devant le chariot.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, HIGH_POSE);
          highScene(ctx, HIGH_BAY.y + 0.05, -4 * deg);
        },
        cam: HIGH_WIDE,
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même tâche : le cariste vient de retirer la même palette du palettier.' },
          { d: 6.4, in: { lift: -1, tilt: 1 }, cap: 'Avant de rouler, il baisse la charge près du sol et incline le mât vers l\'arrière.',
            shot: { pos: [-11.2, 2.4, 4.6], look: [-6.75, 1.5, 3.0], fov: 44 }, // du bout de l'allée : mât et charge de profil
            every(ctx) { if (ctx.fl.forkY < 0.15) ctx.fl.forkY = 0.15; } },
          { id: 'drive', d: 14, in: (c) => highRoute(c, 0.8, 1.8), cap: 'Il sort de l\'allée, charge basse, à vitesse modérée.', shot: 'large',
            every(ctx, dt) {
              if (ctx.state.leg === 5) ctx.jump('line');
              walkTo(ctx.state.ped, -6, HIGH_PED_Z, pedPace(ctx, 1.0), dt);
            } },
          { id: 'line', d: 6, in: (c) => highRoute(c, 0.8, 1.8), cam: HIGH_CROSS,
            every(ctx, dt) {
              if (ctx.fl.z < 1.0) ctx.jump('stop');
              walkTo(ctx.state.ped, -6, HIGH_PED_Z, pedPace(ctx, 1.0), dt);
            } },
          { id: 'stop', d: 3.6, in: { brake: 0.35 }, cap: 'Un employé arrive. Le cariste s\'arrête en douceur et lui cède le passage.',
            // près du cariste, du côté de l'employé : le cariste tourne la tête vers lui
            shot: { pos: [-15.0, 2.8, -7.4], look: [-10.6, 1.0, -2.2], fov: 40, de: 0.6 },
            every(ctx, dt) {
              const fl = ctx.fl, h = PEDH(ctx), want = Math.max(-1.2, Math.min(1.2, wrapA(Math.atan2(h[0] - fl.x, h[2] - fl.z) - fl.h)));
              fl.headYaw = (fl.headYaw || 0) + (want - (fl.headYaw || 0)) * Math.min(1, dt * 4);
              walkTo(ctx.state.ped, -6, HIGH_PED_Z, 1.2, dt);
            } },
          { d: 3.0, in: { speed: 1.2 }, cap: 'La voie est libre. Le cariste repart, la charge toujours basse.', shot: 'large',
            every(ctx, dt) { ctx.fl.headYaw *= Math.max(0, 1 - dt * 4); walkTo(ctx.state.ped, -3, HIGH_PED_Z, 1.2, dt); } },
        ],
      },
    ],
  },
];
