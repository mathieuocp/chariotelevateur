import { bayInfo, DOCK } from './world.js';
import { clamp } from './geom.js';

// ---------------------------------------------------------------------------
// Démonstrations tirées d'accidents réels documentés (nouvelle règle du propriétaire, déc. 2026) : chaque film reproduit un
// accident comme il a été vécu et cite sa source (source : affichée dans le texte du film et sur l'écran de fin). Un rapport
// d'enquête de la CNESST : « Cas réel : rapport d'enquête EN…, CNESST » ; sinon, la revue Prévention au travail (CSST et
// IRSST, hiver 2014-2015, docs/sources/dc600_202_144web.txt, pages du PDF) : « Statistiques et cas : … ». Aucun numéro de
// rapport inventé ; un détail de mise en scène n'est jamais présenté comme un fait du rapport.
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
// Film « Ralentir, klaxonner, regarder » : spectateur à l'ouest de l'intersection, dans l'axe de l'allée : le chariot vient vers lui
const PED_FRONT = { mode: 'fixed', pos: [-15.0, 2.8, 4.4], look: [-2.0, 1.0, 4.8] };
// Film « Remorque retenue, voyant vert » : spectateur sur le quai, à l'est de la porte (voyant, bord du quai, remorque)
const DOCK_SIDE = { mode: 'fixed', pos: [25.2, 2.5, -14], look: [21.5, 0.3, -20.2] };
// même film : spectateur dans la cour, à l'est, contre la face du quai : la remorque qui part, l'espace qui s'ouvre, la chute
// même film, bonne version : spectateur au fond de la remorque, dans le coin (à la gauche du cariste qui arrive), tourné vers
// la porte : le chariot arrive de face, la palette est posée devant la paroi avant, le quai reste loin derrière
const TRAILER_IN = { mode: 'fixed', pos: [22.55, 2.3, -32.35], look: [21.3, 0.3, -28.0] };
const DOCK_GAP_SHOT = { pos: [25.4, 0.7, -21.3], look: [21.5, -0.4, -20.9], fov: 55 };
// Le camion démarre quand le chariot est entré dans la remorque (cas réel : le chauffeur avance la semi-remorque pendant le
// chargement) : les roues avant et la charge sont dans la remorque, les roues arrière sur le niveleur. Départ progressif
// du camion (accélération de 1,2 m/s², jusqu'à 1,5 m/s) ; le cariste freine 0,5 s plus tard. La lèvre du niveleur perd son
// appui et l'espace s'ouvre sous les roues arrière.
const TRUCK_GO_Z = -22.1;
function truckGo(ctx, dt) {
  const { fl, world, state } = ctx;
  if (!state.pulled && fl.z < TRUCK_GO_Z) { state.pulled = true; state.pullT = 0; }
  if (state.pulled) { state.pullT += dt; world.dock.pull = Math.min(1.5, 1.2 * state.pullT); }
}
// Bonne version : la palette va au fond de la remorque, contre la paroi avant (plancher : de z = -20,5 à -32,5 ; centre de la
// palette porté à 1,13 m devant l'essieu avant). Le cariste roule au pas dans la remorque, s'arrête, puis pose la palette.
const NOSE_Z = -30.35;                                    // essieu avant à l'arrêt : palette à 0,3 m de la paroi avant
function toNose(c) {
  const rest = c.fl.z - NOSE_Z;
  if (!c.state.down && rest > 0.1) return { speed: Math.min(1.3, Math.max(0.3, rest * 0.9)) };
  c.state.down = true;
  return { speed: 0, lift: -0.6, tilt: -0.5 };
}
const PED = (c) => c.state.ped.mesh;                                               // piéton (centre de sa silhouette, même renversé)
const BODY = (c) => [c.fl.x, 1.1, c.fl.z];                                         // chariot

// Gros plans (demande 283). Repère du chariot : lx = gauche du cariste, lz = avant, y = hauteur.
const wp = (o) => { o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements; return [e[12], e[13], e[14]]; };
const off = (c, p, lx, dy, lz) => { const sn = Math.sin(c.fl.h), co = Math.cos(c.fl.h); return [p[0] + lx * co + lz * sn, p[1] + dy, p[2] - lx * sn + lz * co]; };
const FL = (lx, y, lz) => (c) => off(c, [c.fl.x, c.fl.y || 0, c.fl.z], lx, y, lz);
const HEAD = (c) => off(c, wp(c.fl.driverHead), 0, 0.08, 0.02);                    // visage du cariste
const PEDH = (c) => { const m = c.state.ped.mesh; return [m.position.x, 1.55, m.position.z]; };   // tête du piéton
const PLAN = {
  // ceinture : en hauteur, du côté des leviers (lx < 0) ; les cuisses, les brins et la main qui prend la languette
  belt: { pos: FL(-0.95, 2.0, -0.45), look: FL(0, 1.25, -0.88), fov: 50 },
  // visage du cariste, de face, entre le volant et le toit : il regarde devant lui, vers la caméra (champ de 42° : le buste et
  // le volant restent dans le cadre du film en 1/3 – 2/3, pas seulement la tête)
  face: { pos: (c) => off(c, HEAD(c), 0.45, 0.02, 0.9), look: HEAD, fov: 42 },
  // visage du cariste, de trois quarts arrière (côté molette) : il se tourne vers l'arrière, vers la caméra
  faceBack: { pos: (c) => off(c, HEAD(c), 1.0, 0.05, -0.75), look: HEAD, fov: 42 },
  // volant et mains, de l'avant gauche (spectateur devant le chariot, à côté du mât) : on voit le volant tourner
  wheelFront: { pos: (c) => off(c, wp(c.fl.steeringWheel), 1.6, 1.0, 1.1), look: (c) => off(c, wp(c.fl.steeringWheel), 0, 0.05, 0), fov: 42 },
  // klaxon (bouton au centre du volant), de plus loin que l'ancien gros plan du volant (demande du propriétaire, 20 déc. 2026) :
  // le cariste en buste, la main sur le klaxon, de l'avant gauche
  horn: { pos: (c) => off(c, HEAD(c), 2.4, 0.5, 1.4), look: (c) => off(c, wp(c.fl.steeringWheel), 0, 0.15, 0), fov: 32 },
  // même plan, de côté (aire de préparation : palettes gerbées devant et sur les côtés du chariot)
  hornSide: { pos: (c) => off(c, HEAD(c), 1.9, 0.45, -0.3), look: (c) => off(c, wp(c.fl.steeringWheel), 0, 0.15, 0), fov: 36 },
};
// Film « Ralentir avant le virage » (demande du propriétaire, 20 déc. 2026) : le chariot arrive de l'ouest sur la voie de
// circulation (au nord de l'allée piétonne), tourne à DROITE pour entrer dans l'allée transversale (le long du bout des
// palettiers), puis à GAUCHE pour entrer dans l'allée de 5,8 m (entre les rangées B et A), où l'attend une palette.
// Sens mesuré : le chariot avance vers +z quand h = 0 ; la gauche du cariste est +x (voir off() et lx) ; h qui augmente =
// virage à gauche (indicateur du volant « ← »). Voie vers l'est : h = 90° ; allée transversale vers le nord : h = 0 (virage à
// droite) ; allée de 5,8 m vers l'est : h = 90° (virage à gauche).
const LANE_Z = -1.0;                                      // voie de circulation, au nord du panneau MAX 8 km/h (z = -2,2)
const AISLE_X = -10.2;                                    // allée transversale (bout des palettiers)
const AISLE_START = { x: -24.0, z: LANE_Z, h: Math.PI / 2 };
// trajet : la voie vers l'est, le virage à droite (rayon 2,5 m), l'allée transversale vers le nord ; la bonne version
// continue par le virage à gauche (rayon 2,4 m) et l'allée de 5,8 m, vers l'est
const R1 = 2.5, R2 = 2.4, Z2 = 2.6;
// arc de cercle de centre (cx, cz), du cap h0 au cap h1 (points [x, z]) : virage à gauche si h1 > h0 (centre à gauche)
const arc = (cx, cz, r, h0, h1, n = 9) => Array.from({ length: n + 1 }, (_, i) => {
  const h = h0 + (h1 - h0) * i / n, s = h1 > h0 ? -1 : 1;
  return [cx + s * r * Math.cos(h), cz - s * r * Math.sin(h)];
});
const ROUTE_RIGHT = [[AISLE_START.x, LANE_Z], ...arc(AISLE_X - R1, LANE_Z + R1, R1, Math.PI / 2, 0), [AISLE_X, 9]];
const ROUTE_GOOD = [[AISLE_START.x, LANE_Z], ...arc(AISLE_X - R1, LANE_Z + R1, R1, Math.PI / 2, 0), [AISLE_X, Z2],
  ...arc(AISLE_X + R2, Z2, R2, 0, Math.PI / 2), [6, Z2 + R2]];
// Suit un trajet (points [x, z]) à la vitesse v : vise le point du trajet situé « look » m plus loin que le point le plus
// proche (poursuite pure, voir aim)
function follow(c, pts, v, look = 2.4, extra) {
  const fl = c.fl;
  let best = Infinity, bi = 0, bt = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
    const t = clamp(((fl.x - ax) * dx + (fl.z - az) * dz) / L2, 0, 1), d = Math.hypot(ax + dx * t - fl.x, az + dz * t - fl.z);
    if (d < best) { best = d; bi = i; bt = t; }
  }
  let i = bi, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * bt, z = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * bt, rest = look;
  while (i < pts.length - 1) {
    const [bx, bz] = pts[i + 1], d = Math.hypot(bx - x, bz - z);
    if (d >= rest) { x += (bx - x) * rest / d; z += (bz - z) * rest / d; break; }
    rest -= d; x = bx; z = bz; i++;
  }
  return aim(c, x, z, v, extra);
}
// Caméras (spectateur, jamais derrière le cariste). Présentation : au bord de la voie, devant le chariot, du côté gauche du
// cariste ; arrivée : au bout de la rangée A, face au chariot qui roule sur la voie puis tourne vers la caméra ; virage à
// gauche : dans l'allée de 5,8 m, face au chariot qui s'y engage trop vite ; après la chute : de l'est, dans l'allée.
const AISLE_WIDE = { mode: 'fixed', pos: [-15.8, 2.6, 0.8], look: [-24.0, 1.0, -1.2] };
const AISLE_FRONT = { mode: 'fixed', pos: [-9.0, 3.0, 6.8], look: [-16.0, 0.9, -1.0] };
const AISLE_MOUTH = { mode: 'fixed', pos: [-1.8, 2.7, 5.8], look: [-9.6, 0.9, 2.8] };
const AISLE_FALL = { mode: 'fixed', pos: [0.6, 2.6, 4.6], look: [-5.6, 0.4, 6.0] };
// bonne version : vitesse réduite sur la voie (6,5 km/h, sous la limite de 8 km/h), 3,6 km/h dans le virage à droite, 1,8 km/h
// en approchant de l'allée (klaxon), 3,2 km/h dans le virage à gauche
const goodV = (c) => (c.fl.x < -17 ? 1.8 : c.fl.z < 0.9 ? 1.0 : c.fl.z < Z2 ? 0.5 : 0.9);
// bonne version : virage à gauche, de l'intérieur de l'allée (le chariot tourne et entre vers la caméra)
const AISLE_IN = { pos: [-2.6, 2.5, 3.4], look: [-9.4, 0.8, 3.6], fov: 50 };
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

// Film « Garder la zone de chute libre » : cas réel EN004492 (CNESST, Montréal, 13 décembre 2025). En vidant un conteneur,
// une pile de portes de 910 kg se coince, puis bascule des fourches levées à 1,35 m et écrase un travailleur qui se trouve
// dans la zone de chute. Seuls ces faits viennent du rapport. Mise en scène (détails neutres) : le conteneur est au quai 1
// (la remorque prend l'aspect d'un conteneur sur châssis : world.setTrailerLook) ; la pile, sur une palette longue, est en
// travers des fourches ; elle accroche l'entrée du conteneur ; le travailleur aide le cariste, à côté de la charge.
// Méthode sécuritaire (sources) : personne sous la partie élevée du chariot ni près de la charge (Prévention au travail,
// hiver 2014-2015, p. 11, d'après ASME B56.1, 5.2.7 ; CSTC, art. 3.10.4, par. 4) ; pile stable, corrigée avant le transport
// (même revue, p. 14) ; circuler fourches baissées (p. 11). La façon de dégager une charge coincée : décision de l'employeur.
const CX = (DOCK.x0 + DOCK.x1) / 2;              // axe du conteneur
const PILE_Z = -20.85;                             // pile à l'entrée du conteneur (plancher du conteneur : z < -20,5)
const PILE_LZ = 1.0;                               // centre de la pile devant le chariot, fourches engagées à fond
const CONT_POSE = { x: CX, z: PILE_Z + PILE_LZ, h: Math.PI };
const WORKER = [CX - 1.8, -19.55];                // le travailleur, à gauche de l'entrée (à la gauche du cariste)
const WORKER_AWAY = [CX - 4.6, -18.6];             // bonne version : à l'écart, hors de la zone de chute
function contScene(ctx, straps) {
  const { world, fl } = ctx;
  const o = world.addDoorPile({ mass: 910, straps });
  ctx.state.p = o;   // cadrage du film : la pile reste dans l'image (demoFraming)
  ctx.state.pile = { o, mode: 'held', lx: 0, lz: PILE_LZ, dh: 0, roll: 0, x: CX, y: 0, z: PILE_Z, h: Math.PI };
  fl.forkY = 0.03; fl.tilt = 0;
  const ped = world.addPedestrian([WORKER, WORKER], 0);
  ped.scripted = true;
  ped.x = WORKER[0]; ped.z = WORKER[1]; ped.h = Math.PI / 2;   // tourné vers la pile (est)
  ctx.state.ped = ped;
  guide(ped, true);
  pilePlace(ctx);
}
// le travailleur guide la pile : bras tendus vers elle (à l'arrêt)
function guide(p, on) {
  p.mesh.position.set(p.x, 0, p.z); p.mesh.rotation.y = p.h;
  p.legs[0].rotation.x = p.legs[1].rotation.x = 0;
  p.arms[0].rotation.x = p.arms[1].rotation.x = on ? -0.75 : 0;
}
// Pile sur les fourches (mode 'held' : décalage lx, lz, dh dans le repère du chariot, roulis) ou posée (mode 'floor')
function pilePlace(c) {
  const P = c.state.pile;
  if (!P || P.mode === 'drop') return;
  if (P.mode === 'held') {
    const fl = c.fl, w = off(c, [fl.x, 0, fl.z], P.lx, 0, P.lz);
    P.x = w[0]; P.z = w[2]; P.h = fl.h + P.dh;
    P.y = (fl.y || 0) + Math.max(0, fl.forkY - 0.075);
  }
  const m = P.o.mesh;
  m.position.set(P.x, P.y, P.z);
  m.rotation.set(0, P.h, P.roll || 0, 'YXZ');
}
// La pile quitte les fourches (chute réglée d'avance : la même à chaque lecture, retour en arrière compris). En travers des
// fourches et déportée vers la gauche du cariste, elle pivote sur la fourche gauche, glisse, tombe d'abord sur son bout
// gauche, puis se rabat sur le côté, sur le travailleur. Repère : u = vers la gauche de la pile, y = hauteur du centre de
// gravité de la pile, th = roulis (négatif : le bout gauche descend).
function pileDrop(c) {
  const P = c.state.pile;
  P.mode = 'drop';
  P.base = { x: P.x, z: P.z, h: P.h, y: P.y };
}
const FALL_KEYS = (y0, hh) => {
  // pivot : arête de la fourche gauche, 12 cm au-dessus du dessous de la palette ; centre de gravité à 2 cm à gauche
  const rot = (u, y, t) => [u * Math.cos(t) - y * Math.sin(t), u * Math.sin(t) + y * Math.cos(t)];
  const r1 = rot(0.02, hh - 0.12, -0.75);
  return [
    [0, 0, y0 + hh, 0],
    [0.45, -0.02 + r1[0], y0 + 0.12 + r1[1], -0.75],
    [0.85, 1.05, 1.18, -1.15],   // le bout gauche touche le sol
    [1.25, 1.33, 0.69, 0.12],    // la pile se rabat ; son bout gauche repose sur les jambes du travailleur
    [1.4, 1.35, 0.71, 0.1],
  ];
};
function pileFall(c) {
  const P = c.state.pile, B = P.base, hh = P.o.height / 2;
  if (!B) return;
  const K = FALL_KEYS(B.y, hh), t = Math.min(c.time, 1.4);
  let k = 0;
  while (k < K.length - 2 && t > K[k + 1][0]) k++;
  const a = K[k], b = K[k + 1], f = clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
  const e = k === 0 ? f * f : k === 1 ? f * (1.4 - 0.4 * f) : k === 2 ? f * f : f;   // bascule et rabat accélérés
  const u = a[1] + (b[1] - a[1]) * e, yc = a[2] + (b[2] - a[2]) * e, th = a[3] + (b[3] - a[3]) * e;
  P.theta = th;
  const lx = Math.cos(B.h), lz = -Math.sin(B.h), du = u + hh * Math.sin(th);
  const m = P.o.mesh;
  m.position.set(B.x + lx * du, yc - hh * Math.cos(th), B.z + lz * du);
  m.rotation.set(0, B.h, th, 'YXZ');
  if (!P.thud && t >= 0.85) { P.thud = true; c.sfx && c.sfx.thud(1); }
}
// la pile (en chute) atteint le travailleur : il est renversé, la pile tombe sur lui
// la pile atteint le travailleur : il tombe sur le dos, la pile se rabat sur ses jambes (chute réglée d'avance, comme la pile)
function crushWatch(c) {
  const s = c.state, ped = s.ped;
  pileFall(c);
  if (c.time < 0.75) return;
  if (!s.hit) { s.hit = true; ped.stopped = true; ped.x0 = ped.x; c.sfx && c.sfx.thud(0.8); }
  const k = clamp((c.time - 0.75) / 0.45, 0, 1), e = k * k;
  ped.x = ped.x0 - 0.3 * e;
  ped.mesh.rotation.set(-(Math.PI / 2 - 0.1) * e, Math.PI / 2, 0, 'YXZ');
  ped.mesh.position.set(ped.x, 0, ped.z);
  ped.arms[0].rotation.x = ped.arms[1].rotation.x = -0.75 - 1.6 * e;
  ped.arms[0].rotation.z = -0.35 * e; ped.arms[1].rotation.z = 0.35 * e;
  ped.legs[0].rotation.x = ped.legs[1].rotation.x = 0;
}
const PILE = (c) => c.state.pile.o.mesh;
const CONT_WIDE = { mode: 'fixed', pos: [17.5, 3.4, -15.5], look: [20.8, 0.9, -20.1] };
const CONT_FALL = { mode: 'fixed', pos: [17.0, 3.4, -15.6], look: [20.2, 0.7, -19.8] };   // la pile tombe, le travailleur
const CONT_NEAR = { mode: 'fixed', pos: [17.9, 3.0, -16.4], look: [20.7, 1.0, -20.0] };
// gros plans : le travailleur à côté de la pile ; l'entrée du conteneur (pile coincée) ; les fourches levées et le travailleur
const SH_WORKER = { pos: [CX - 3.1, 2.4, -17.0], look: [CX - 1.3, 1.0, -20.0], fov: 40 };
const SH_JAM = { pos: [CX - 2.5, 2.6, -17.6], look: [CX - 0.9, 0.8, -20.4], fov: 52 };
const SH_FORKS = { pos: [CX - 3.5, 2.8, -16.8], look: [CX - 0.7, 1.2, -20.0], fov: 42 };
// bonne version
const SH_AWAY = { pos: [CX - 2.0, 3.0, -15.0], look: [CX - 2.0, 0.9, -19.3], fov: 48 };
const SH_STRAP = { pos: [CX - 1.3, 3.4, -19.6], look: [CX - 0.8, 0.9, -21.0], fov: 46 };
const SH_LOW = { pos: [CX - 2.2, 1.7, -17.9], look: [CX - 0.3, 0.4, -20.9], fov: 46 };   // de côté, par la porte : fourches et bas de la pile
const SH_ALIGN = { pos: [CX - 3.5, 3.2, -16.8], look: [CX - 0.2, 0.4, -20.2], fov: 46 };
const SH_EXIT = { pos: [CX - 2.9, 3.6, -14.6], look: [CX - 1.7, 0.8, -19.2], fov: 54 };
// la pile accroche l'entrée du conteneur après « at » m de recul : son bout gauche reste en place, elle pivote sur les fourches
function pullWatch(c, at, yaw, fy) {
  const s = c.state, P = s.pile, fl = c.fl;
  if (fl.forkY > fy) fl.forkY = fy;
  if (s.zs == null) s.zs = fl.z;
  if (!s.caught && fl.z - s.zs >= at) { s.caught = true; s.z0 = fl.z; }
  if (s.caught) { const d = Math.max(0, fl.z - s.z0); P.lz = PILE_LZ + d * 0.5; P.dh = -Math.min(yaw, d * 1.2); }
  pilePlace(c);
}
// inclinaison de la pile (rad) : 0 = à plat
function face(p, x, z) { p.h = Math.atan2(x - p.x, z - p.z); p.mesh.rotation.y = p.h; }
// le cariste tourne la tête vers un point
function headTo(c, pt, dt) {
  const fl = c.fl, want = clamp(wrapA(Math.atan2(pt[0] - fl.x, pt[2] - fl.z) - fl.h), -1.2, 1.2);
  fl.headYaw = (fl.headYaw || 0) + (want - (fl.headYaw || 0)) * Math.min(1, dt * 4);
}
// bonne version : le chariot revient dans l'axe de la pile posée, fourches engagées à fond
function alignIn(c) {
  const P = c.state.pile, fl = c.fl, sn = Math.sin(P.h), co = Math.cos(P.h);
  const ahead = (P.x - fl.x) * sn + (P.z - fl.z) * co;   // distance au centre de la pile, dans l'axe de la pile
  if (ahead <= PILE_LZ + 0.01) return { brake: 1 };
  // vise un point loin devant, dans l'axe de la pile : le chariot se remet dans cet axe en avançant
  return aim(c, P.x + sn * 4, P.z + co * 4, Math.min(0.35, 0.1 + 0.5 * (ahead - PILE_LZ)));
}

// Ordre d'importance (demandes 264 et 265) : le cas le plus grave d'abord (renversement latéral, 1re cause de décès, PAT p. 11 ;
// heurt d'un piéton, 2e cause, PAT p. 9 ; chute du quai, PAT p. 11), puis les autres. Images des cartes : assets/cartes/demo-N.jpg (N = rang).
// Film retiré (déc. 2026) : « Respecter la plaque de capacité » (aucun accident réel documenté dans les sources).
export const DEMOS = [
  {
    id: 'renversement',
    title: 'Ralentir avant le virage',
    risk: 'renversement latéral',
    icon: '⚠️',
    source: 'Statistiques et cas : Prévention au travail, hiver 2014-2015, p. 10-11 (cas de Granby, 2013)',
    summary: 'Le chariot entre dans une allée sans ralentir, et la ceinture n\'est pas attachée.',
    // Mise en scène (demande du propriétaire, 20 déc. 2026) : le chariot roule à vide sur la voie de circulation, tourne à
    // droite dans l'allée transversale (le long du bout des palettiers), puis à gauche dans l'allée de 5,8 m (entre les rangées
    // B et A), où l'attend une palette. Version à risque : il s'engage dans l'allée transversale en accélérant, puis prend le
    // virage à gauche à ≈ 11 km/h en tournant le volant vite et à fond : le chariot vide se renverse sur son côté droit, à
    // l'entrée de l'allée. Bonne version : même trajet, vitesse réduite, virages progressifs, aucune roue ne se soulève.
    reprise: { de: 7.5, a: 11.4 },
    stops: [
      { t: 0.2, target: 'belt', shot: PLAN.belt, say: 'La ceinture n\'est pas attachée.' },
      { t: 7.5, target: 'speed', say: 'Le cariste arrive au virage trop vite, sans ralentir.' },
      { t: 7.95, target: 'steer', shot: PLAN.wheelFront, say: 'Il tourne le volant vite et à fond vers la gauche pour entrer dans l\'allée.' },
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
        cam: AISLE_FRONT,
        replayCam: AISLE_MOUTH,
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Le cariste va chercher une palette dans une allée des palettiers. Il est pressé.', cam: AISLE_WIDE },
          // voie, puis virage à droite sans ralentir ; dans l'allée transversale, il accélère (il s'enligne trop vite)
          { id: 'run', d: 12, cam: AISLE_FRONT, in: (c) => follow(c, ROUTE_RIGHT, c.fl.h > 0.15 ? 2.8 : 4), cap: 'Il roule vite sur la voie, puis tourne à droite le long des palettiers.',
            every(ctx) { if (ctx.fl.h < 0.3 && !ctx.state.horned) ctx.horn(0.5); if (ctx.fl.z >= 2.4) ctx.jump('turn'); } },
          { id: 'turn', d: 0.8, in: { throttle: 0.6, steer: 1, fastSteer: true }, cap: 'Il accélère, puis tourne brusquement à gauche pour entrer dans l\'allée.', every: tipWatch, cam: AISLE_MOUTH },
          { d: 2.5, in: { throttle: 0.2, steer: 0.3 }, every: tipWatch },
          { id: 'after', d: 1.6, in: {}, cap: 'Le chariot se renverse.', cam: AISLE_FALL, replayCam: AISLE_FALL },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, AISLE_START, { belt: false });
          aisleScene(ctx.world);
        },
        cam: AISLE_FRONT,
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même trajet : le cariste va chercher la même palette.', cam: AISLE_WIDE },
          { d: 3.3, in: {}, cap: 'Le cariste attache sa ceinture.', shot: PLAN.belt,
            // le geste commence quand le gros plan est en place (fondu de 0,9 s)
            every(ctx) { const k = Math.max(0, Math.min(1, (ctx.time - 0.9) / 2.2)); ctx.fl.beltReach = k; ctx.fl.belt = k >= 0.65; } },
          { d: 5.7, in: (c) => follow(c, ROUTE_GOOD, goodV(c), 1.6) },
          { d: 7.6, in: (c) => follow(c, ROUTE_GOOD, goodV(c), 1.6), cap: 'Il ralentit avant le virage, puis tourne progressivement à droite.', shot: PLAN.wheelFront },
          { d: 3.4, in: (c) => follow(c, ROUTE_GOOD, goodV(c), 1.6), cap: 'Il garde une vitesse réduite et klaxonne avant l\'allée.', shot: PLAN.horn,
            every(ctx) { if (ctx.time > 1.0 && !ctx.state.honked) { ctx.state.honked = true; ctx.horn(0.8); } } },
          { d: 5, in: (c) => follow(c, ROUTE_GOOD, goodV(c), 1.6), cap: 'Il tourne progressivement à gauche et entre dans l\'allée. Le chariot reste stable.', shot: AISLE_IN },
          { d: 3.0, in: (c) => follow(c, ROUTE_GOOD, goodV(c), 1.6), shot: AISLE_IN },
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
    source: 'Statistiques : Prévention au travail, hiver 2014-2015, p. 9',
    summary: 'Le chariot sort d\'une allée, et un piéton est caché derrière le palettier.',
    reprise: { de: 2.8, a: 6.5 },
    stops: [
      // ordre : ce que le cariste ne voit pas (dès l'entrée dans l'allée), puis le klaxon, puis la vitesse
      { t: 1.0, target: PED, shot: { cab: true, pos: (c) => off(c, HEAD(c), 0, 0, 0.12), look: (c) => [c.state.ped.mesh.position.x, 1.1, c.state.ped.mesh.position.z], fov: 55 }, say: 'Le palettier cache le piéton : le cariste ne peut pas le voir.' },
      { t: 2.8, target: (c) => c.fl.hornBtn, shot: PLAN.horn, say: 'Le cariste arrive à l\'intersection sans klaxonner.' },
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
          { d: 5.5, in: { speed: 1.8 }, cap: 'Le cariste approche de l\'intersection à vitesse modérée.', cam: PED_FRONT, shot: 'large',
            every(ctx, dt) { walkTo(ctx.state.ped, -9.0, -0.4, 0.4, dt); } },
          { d: 2.5, in: { speed: 0.6 }, cap: 'Il ralentit et klaxonne avant l\'intersection.', shot: PLAN.horn,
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
    source: 'Statistiques : Prévention au travail, hiver 2014-2015, p. 9',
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
          { d: 1.8, in: {}, cap: 'Il klaxonne pour avertir les personnes proches.', shot: PLAN.hornSide,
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
    source: 'Statistiques et cas : Prévention au travail, hiver 2014-2015, p. 11 (cas du 10 février 2011)',
    summary: 'Le chariot entre dans une remorque sans retenue, et le camion démarre.',
    reprise: { de: 7.4, a: 11.8 },
    stops: [
      { t: 0.3, target: (c) => c.world.lightRed, shot: { pos: [23.25, 1.62, -18.75], look: [23.4, 1.42, -19.9], fov: 34 }, say: 'Le voyant du quai est rouge : la remorque n\'est pas retenue. Le cariste avance quand même.' },
      { t: 8.6, target: (c) => [21.5, 0, (-20.3 + c.world.trailerRearZ()) / 2], shot: { pos: [23.1, 2.9, -18.9], look: [21.6, -0.3, -20.8], fov: 50 }, say: 'Le camionneur démarre et la remorque s\'éloigne du quai.' },
      { t: 9.9, target: (c) => c.fl.bodyGroup, shot: DOCK_GAP_SHOT, kind: 'consequence', say: 'Le chariot tombe entre le quai et la remorque.' },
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
          base(ctx, { x: 21.5, z: -16.5, h: Math.PI }, { dock: { trailer: true, locked: false, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.state.p = p;
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 4.5, intro: true, in: {}, cap: 'La remorque est à quai et le camion est attelé.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 7.8, in: { speed: 0.9 }, cap: 'Le cariste entre dans la remorque.',
            cam: DOCK_SIDE,
            // reprise : vue fixe du quai (voyant, bord du quai, remorque qui s'éloigne)
            replayCam: DOCK_SIDE,
            every: truckGo },
          { d: 5, in: (c) => (c.state.pulled && c.state.pullT > 0.5 ? { brake: 1 } : { speed: 0.9 }), every: truckGo, cam: DOCK_SIDE, replayCam: DOCK_SIDE,
            // la remorque part (vue du quai, par la porte), puis la chute, de la cour (la paroi ne cache plus le chariot)
            shot: { ...DOCK_GAP_SHOT, de: 0.9, a: 5 },
            cap: 'Le camion démarre. Le chariot tombe dans l\'espace ouvert.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: 21.5, z: -15.5, h: Math.PI }, { dock: { trailer: true, locked: true, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.state.p = p;   // la palette posée au fond reste dans le cadre pendant la sortie
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation, avec la remorque immobilisée.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 2.4, in: {}, cap: 'Avant d\'avancer, le cariste vérifie que le voyant du quai est vert : la remorque est retenue.', shot: { pos: [23.25, 1.62, -18.75], look: [23.4, 1.42, -19.9], fov: 34 } },
          { d: 8.0, in: { speed: 0.9 }, cap: 'Le cariste entre lentement, fourches basses, sur le niveleur bien appuyé.', cam: DOCK_SIDE,
            shot: { pos: [24.0, 1.3, -18.0], look: [21.6, 0.15, -19.8], fov: 46, de: 3.6, a: 7.4 } },
          { d: 10.5, in: toNose, cap: 'Il dépose la palette au fond de la remorque.', cam: TRAILER_IN, shot: 'large' },
          { d: 9.5, in: { speed: -1.3 }, cam: TRAILER_IN, at(ctx) { ctx.fl.driverLook = 1; },   // il regarde vers l'arrière, où il recule
            cap: 'Il sort en marche arrière. Le camion peut repartir seulement une fois le niveleur relevé et la retenue libérée.', shot: 'large' },
        ],
      },
    ],
  },
  {
    id: 'zone-chute',
    equilibre: false,   // tableau Équilibre caché : la pile n'est pas une charge portée par la physique du chariot
    title: 'Garder la zone de chute libre',
    risk: 'écrasement par la chute de la charge',
    icon: 'box',
    source: 'Cas réel : rapport d\'enquête EN004492, CNESST (Montréal, 13 décembre 2025)',
    summary: 'En vidant un conteneur, le cariste lève une pile de portes coincée. Elle bascule des fourches sur le travailleur qui l\'aide.',
    // Faits du rapport : conteneur vidé, pile de portes de 910 kg coincée, bascule des fourches levées à 1,35 m, travailleur
    // écrasé dans la zone de chute. Le reste est de la mise en scène (voir CX, plus haut).
    reprise: { de: 6.6, a: 11.6 },
    stops: [
      { t: 0.3, target: PED, shot: SH_WORKER, say: 'Le travailleur aide le cariste. Il se tient à côté de la pile, dans la zone où elle peut tomber.' },
      { when: (c) => c.state.caught && c.fl.v < 0.05, target: (c) => off(c, [c.state.pile.x, 0, c.state.pile.z], 1.0, 0.7, 0), shot: SH_JAM, say: 'La pile de portes de 910 kg se coince dans le conteneur.' },
      { when: (c) => c.fl.forkY >= 1.33, target: 'forks', shot: SH_FORKS, say: 'Pour dégager la pile, le cariste lève les fourches jusqu\'à 1,35 m. Le travailleur reste à côté.' },
      { when: (c) => c.state.pile.mode === 'drop' && c.state.pile.theta < -0.35, target: PILE, shot: 'large', say: 'La pile bascule des fourches.' },
      { seg: 'fall', after: 1.6, target: PED, kind: 'consequence', say: 'La pile tombe sur le travailleur et l\'écrase.' },
    ],
    retenir: 'Avant de lever une charge, assurez-vous que personne ne se trouve dans la zone de chute.',
    lesson: [
      'Le cas réel : en vidant un conteneur, une pile de portes de 910 kg s\'est coincée. Elle a basculé des fourches levées à 1,35 m et a écrasé un travailleur qui se trouvait dans la zone de chute.',
      'Gardez toute personne hors de la zone sous la charge et autour d\'elle. Une charge levée peut tomber des fourches.',
      'Si la charge se coince, arrêtez la manœuvre, sans forcer ni lever : une charge forcée peut basculer. L\'employeur fixe la méthode pour la dégager.',
      'Une pile instable se corrige avant le transport. Au besoin, attachez-la : elle reste ainsi en place sur les fourches. Circulez ensuite fourches basses.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, CONT_POSE, { dock: { trailer: true, locked: true, leveler: 1, container: true } });
          contScene(ctx, false);
        },
        cam: CONT_WIDE,
        replayCam: CONT_NEAR,
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Un conteneur est à quai. Le cariste en sort des piles de portes sur palette. Un travailleur l\'aide, à côté de la charge.',
            every: pilePlace },
          { d: 1.0, in: (c) => (c.fl.forkY < 0.3 ? { lift: 0.8 } : {}), cap: 'Le cariste soulève une pile de portes de 910 kg.',
            every(ctx) { if (ctx.fl.forkY > 0.3) ctx.fl.forkY = 0.3; pilePlace(ctx); } },
          { id: 'pull', d: 3.2, in: (c) => (c.state.caught && c.fl.z - c.state.z0 > 0.16 ? { brake: 1 } : { speed: -0.35 }),
            cap: 'Il recule pour sortir la pile du conteneur. La pile se coince.', every: (c) => pullWatch(c, 0.5, 0.12, 0.3) },
          { id: 'force', d: 3.0, in: (c) => (c.fl.forkY < 1.35 ? { lift: 1 } : {}), cap: 'Le cariste lève les fourches pour dégager la pile.',
            every(ctx, dt) {
              const fl = ctx.fl, P = ctx.state.pile;
              if (fl.forkY > 1.35) fl.forkY = 1.35;
              if (!P.free) {
                P.roll = -Math.min(0.12, (fl.forkY - 0.3) * 0.3);   // le bout accroché reste plus bas
                if (fl.forkY > 1.25) { P.free = true; P.ft = 0; P.r0 = P.roll; P.lz0 = P.lz; }
              } else {
                // la pile se décroche d'un coup : elle se replace sur les fourches, déportée vers la gauche du cariste
                P.ft += dt;
                const k = Math.min(1, P.ft / 0.4);
                P.roll = P.r0 * (1 - k) + 0.04 * Math.sin(k * Math.PI);
                P.lx = 0.32 * k; P.lz = P.lz0 + (PILE_LZ + 0.05 - P.lz0) * k;
              }
              pilePlace(ctx);
            } },
          { id: 'back', d: 4, in: { speed: -0.5 }, cap: 'Il recule avec la pile levée à 1,35 m.',
            every(ctx) {
              const s = ctx.state;
              if (s.zb == null) s.zb = ctx.fl.z;
              pilePlace(ctx);
              if (ctx.fl.z - s.zb > 0.85) { pileDrop(ctx); ctx.jump('fall'); }
            } },
          { id: 'fall', d: 3.0, in: { brake: 1 }, cap: 'La pile bascule des fourches et tombe sur le travailleur.', every: crushWatch,
            cam: CONT_FALL, replayCam: CONT_FALL },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, CONT_POSE, { dock: { trailer: true, locked: true, leveler: 1, container: true } });
          contScene(ctx, true);
        },
        cam: CONT_WIDE,
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même tâche : le cariste vide le même conteneur, avec l\'aide du même travailleur.', every: pilePlace },
          { d: 4.2, in: {}, cap: 'Avant de lever la pile, le travailleur s\'éloigne de la charge, hors de la zone de chute.', shot: SH_AWAY,
            every(ctx, dt) {
              const p = ctx.state.ped;
              if (ctx.time > 0.5 && walkTo(p, WORKER_AWAY[0], WORKER_AWAY[1], 1.3, dt)) face(p, ctx.fl.x, ctx.fl.z);
              headTo(ctx, [p.x, 1.5, p.z], dt);
            } },
          { d: 2.6, in: {}, cap: 'La pile est attachée à sa palette : elle reste stable sur les fourches.', shot: SH_STRAP,
            every(ctx, dt) { ctx.fl.headYaw *= Math.max(0, 1 - dt * 4); } },
          { d: 1.6, in: (c) => (c.fl.forkY < 0.15 ? { lift: 0.6 } : {}), cap: 'Le cariste soulève la pile de quelques centimètres seulement.', shot: SH_LOW,
            every(ctx) { if (ctx.fl.forkY > 0.15) ctx.fl.forkY = 0.15; pilePlace(ctx); } },
          { id: 'pull', d: 2.8, in: (c) => (c.state.caught && c.fl.z - c.state.z0 > 0.05 ? { brake: 1 } : { speed: -0.3 }),
            cap: 'Il recule lentement. La pile se coince : il s\'arrête aussitôt, sans forcer.', shot: SH_JAM,
            every: (c) => pullWatch(c, 0.45, 0.09, 0.15) },
          { d: 2.2, in: (c) => (c.fl.forkY > 0.03 ? { lift: -0.6 } : {}), cap: 'Il ne lève pas la pile pour la dégager : il la redépose au sol.', shot: SH_LOW,
            every: pilePlace },
          { id: 'out', d: 3.4, in: (c) => (c.fl.z - c.state.zo < 0.9 ? { speed: -0.35 } : { brake: 1 }), cap: 'Il retire les fourches, puis replace le chariot bien droit devant la pile.', shot: SH_ALIGN,
            at(ctx) { const P = ctx.state.pile; P.mode = 'floor'; P.y = 0; ctx.state.zo = ctx.fl.z; } },
          { id: 'align', d: 4.0, in: (c) => alignIn(c), shot: SH_ALIGN },
          { d: 6.5, in: (c) => (c.fl.forkY < 0.15 ? { lift: 0.6 } : c.fl.z - c.state.ze < 2.0 ? { speed: -0.35 } : { brake: 1 }),
            cap: 'Il sort lentement la pile, fourches basses. Le travailleur reste à l\'écart.', shot: SH_EXIT,
            at(ctx) {
              const P = ctx.state.pile, fl = ctx.fl, dx = P.x - fl.x, dz = P.z - fl.z, sn = Math.sin(fl.h), co = Math.cos(fl.h);
              Object.assign(P, { mode: 'held', lx: dx * co - dz * sn, lz: dx * sn + dz * co, dh: P.h - fl.h, roll: 0 });
              ctx.state.ze = fl.z;
            },
            every(ctx) { if (ctx.fl.forkY > 0.15) ctx.fl.forkY = 0.15; pilePlace(ctx); } },
        ],
      },
    ],
  },
];
