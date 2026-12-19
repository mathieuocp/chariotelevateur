import { bayInfo } from './world.js';
import { localToWorld } from './geom.js';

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
    summary: 'Le chariot recule pendant qu\'un piéton passe derrière lui.',
    reprise: { de: 3.0, a: 5.2 },
    stops: [
      { t: 0.5, target: (c) => c.fl.driverHead, shot: PLAN.face, say: 'Le cariste regarde vers l\'avant pendant qu\'il recule.' },
      { t: 3.0, target: 'speed', say: 'Il recule trop vite.' },
      { t: 3.4, target: PED, shot: { pos: FL(3.4, 2.7, 0.4), look: (c) => { const h = HEAD(c), p = PEDH(c); return [(h[0] + p[0]) / 2, 1.2, (h[2] + p[2]) / 2]; }, fov: 46 }, say: 'Le piéton passe derrière le chariot, hors du champ de vision du cariste.' },
      { seg: 'impact', after: 0.3, target: PED, kind: 'consequence', say: 'L\'arrière du chariot heurte le piéton.' },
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
          base(ctx, { x: 0, z: -8, h: 0 });
          const p = ctx.world.addPedestrian([[-6, -14], [-6, -14]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
        replayCam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Le chariot va reculer. Un employé en veste orange se rend à pied au quai de chargement.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 1.5, in: {}, cap: 'Le cariste regarde vers l\'avant.', shot: PLAN.face, at(ctx) { ctx.fl.driverLook = 0; } },
          { d: 4.0, in: { throttle: -1 }, cap: 'Il recule en regardant vers l\'avant.', cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] }, shot: { ...PLAN.face, a: 1.4 },
            every(ctx, dt) {
              const { fl, state } = ctx;
              if (state.hit) return;
              const rearZ = fl.z - 2.05;
              const t = Math.max(0.15, (rearZ - (-12.5)) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3, Math.max(0.9, (0 - state.ped.x) / t));
              walkTo(state.ped, 6, -12.4, speed, dt);
            } },
          { id: 'impact', d: 2.0, in: { brake: 1 }, cap: 'L\'arrière du chariot heurte le piéton.', cam: { mode: 'fixed', pos: [6, 4, -17], look: [0, 0.5, -12] } },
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
          base(ctx, { x: 0, z: -8, h: 0 });
          const p = ctx.world.addPedestrian([[-6, -14], [-6, -14]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va reculer pendant que l\'employé se rend au quai.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 2.2, in: {}, cap: 'Le cariste se tourne et regarde dans le sens du déplacement.', shot: PLAN.faceBack, at(ctx) { ctx.fl.driverLook = 0; }, every(ctx) { if (ctx.time > 0.6) ctx.fl.driverLook = 1; } },
          { d: 2.2, in: { speed: -0.7 }, cap: 'Il recule lentement. L\'alarme de recul et le point bleu signalent sa manœuvre.', cam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
            shot: { pos: FL(2.6, 2.5, -0.6), look: FL(0, 0.2, -4.2), fov: 48 },
            every(ctx, dt) { walkTo(ctx.state.ped, -3, -13.2, 1.1, dt); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Un piéton approche. Le cariste s\'arrête et lui cède le passage.', shot: 'large',
            every(ctx, dt) { if (ctx.time > 0.8) walkTo(ctx.state.ped, 3.5, -13.2, 1.4, dt); } },
          { d: 2.5, in: { speed: -0.7 }, cap: 'La voie est libre. Le cariste reprend lentement sa manœuvre.', shot: 'large',
            every(ctx, dt) { walkTo(ctx.state.ped, 3.0, -10.8, 1.4, dt); } },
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
    summary: 'Le cariste lève une charge qui dépasse la capacité nominale.',
    reprise: { de: 2.4, a: 7.2 },
    stops: [
      { t: 0.6, target: 'plate', shot: PLAN.plate, say: 'La plaque indique une capacité de 2 000 kg, alors que la charge pèse 2 900 kg.' },
      { t: 3.2, target: 'equilibre', say: 'Pendant la levée, le point du centre de gravité atteint l\'avant du triangle de stabilité.' },
      { when: (c) => c.fl.pitch > 0.12, target: REAR, shot: PLAN.rear, say: 'Les roues arrière décollent du sol : le volant ne dirige plus le chariot.' },
      { t: 6.6, target: BODY, kind: 'consequence', say: 'La charge glisse des fourches et le chariot retombe lourdement.' },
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
          base(ctx, { x: -14, z: -12, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'S1', x: 0, z: 0, mass: 2900, load: 'blocks', loadH: 0.9 });
          // palette posée au sol, fourches engagées dessous : le poids passe sur le chariot quand il lève
          ctx.fl.attach(p, 0.0, true);
          ctx.fl.ignoreCapacity = true;
          ctx.state.p = p;
        },
        cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Une palette de 2 900 kg est au sol. Les fourches sont engagées dessous.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cap: 'La plaque de capacité n\'est pas consultée.' },
          { d: 4.0, in: { lift: 1 }, cap: 'Le cariste lève la charge.' },
          { d: 3.0, in: {}, cap: 'Le chariot bascule vers l\'avant.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: -14, z: -12, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'S2', x: 0, z: 0, mass: 900 });
          ctx.fl.attach(p, 0.0, true);
        },
        cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même tâche, avec une charge qui respecte la capacité du chariot.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.6, in: {}, cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] }, cap: 'Le cariste consulte la plaque : la charge pèse 900 kg, et la capacité est de 2 000 kg.', shot: PLAN.plate },
          { d: 3.5, in: { lift: 0.6 }, cap: 'Il lève la charge progressivement, à l\'arrêt. Le chariot reste stable.', shot: SIDE(-1) },
        ],
      },
    ],
  },
  {
    id: 'charge-haute',
    title: 'Charge basse, freinage en douceur',
    risk: 'chute de la charge',
    icon: 'box',
    summary: 'Le chariot roule avec la charge levée et le mât vers l\'avant, puis freine brusquement.',
    reprise: { de: 2.8, a: 5.4 },
    stops: [
      { t: 0.2, target: 'forks', shot: SIDE(-1), say: 'La charge est levée à 2,6 m.' },
      { t: 0.4, target: 'mast', shot: MAST(-1), say: 'Le mât est incliné vers l\'avant : le dosseret ne retient pas la charge.' },
      { t: 2.8, target: 'speed', say: 'Le cariste roule vite avec la charge haute.' },
      { t: 3.25, target: 'equilibre', shot: MAST(-1), say: 'Il freine brusquement : la charge glisse vers l\'avant.' },
      { t: 4.6, target: LOAD, kind: 'consequence', say: 'La charge de 600 kg tombe de 2,6 m dans la zone de circulation.' },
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
          base(ctx, { x: -24, z: -14.5, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'D3', x: 0, z: 0, mass: 600, loadH: 1.1 });
          ctx.fl.attach(p, 2.6);
          ctx.fl.tilt = -4 * deg;
          ctx.state.p = p;
        },
        cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] },
        // reprise : on suit le chariot de côté, puis vue rapprochée qui inclut le point de chute
        replayCam: { mode: 'follow', offset: [-5.5, 2.4, 1.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Une charge de 600 kg est levée à 2,6 m. Le mât est incliné vers l\'avant.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 3.0, in: { throttle: 1 }, cap: 'Le cariste roule avec la charge haute.' },
          { id: 'impact', d: 3.2, in: { brake: 1 }, cap: 'Il freine brusquement.',
            cam: { mode: 'fixed', pos: [-14.0, 2.6, -7.5], look: [-15.8, 1.2, -14.5] } },
          { id: 'impact', d: 1.0, in: {}, cam: { mode: 'fixed', pos: [-14.0, 2.6, -7.5], look: [-15.8, 1.2, -14.5] }, cap: 'La charge tombe devant le chariot.' },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: -24, z: -14.5, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'D3', x: 0, z: 0, mass: 600, loadH: 1.1 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 6 * deg;
        },
        cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même charge et même trajet.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.4, in: {}, cap: 'La charge est basse, et le mât est incliné vers l\'arrière.', shot: MAST(-1) },
          { d: 3.0, in: { speed: 2.0 }, cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] }, cap: 'Le centre de gravité reste bas.', shot: 'large' },
          { d: 3.0, in: { brake: 0.5 }, cap: 'Le cariste anticipe l\'arrêt et freine progressivement. La charge reste bien en place.', shot: MAST(-1) },
        ],
      },
    ],
  },
];
