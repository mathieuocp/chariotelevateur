import { bayInfo } from './world.js';
import { localToWorld } from './geom.js';

// ---------------------------------------------------------------------------
// Démonstrations tirées d'exemples vécus (types d'accidents rapportés dans des enquêtes de la CNESST).
// Consignes du propriétaire : .claude/skills/formation-ecran/SKILL.md, § 3 bis.
//
// Séquence d'une situation (src/main.js, startDemo) :
//   1. présentation (le film démarre pendant que le narrateur dit le titre et « presente ») ;
//   2. « Observons la situation. » : conduite risquée à vitesse réelle, en entier, en silence ;
//   3. moments charnières : arrêts sur image (« stops ») avec un repère rouge sur l'élément qui montre que
//      le danger approche, dans l'ordre de la chaîne de causes ; le dernier arrêt nomme la conséquence.
//      replay: true  = action rapide : reprise à vitesse réelle, avec les arrêts sur image ;
//      replay: false = action lente : pas de reprise, les arrêts se font pendant le premier passage ;
//   4. bonnes pratiques de conduite : la même situation faite correctement, légendes dites ;
//   5. à retenir : « retenir » (une phrase), sur l'image de la bonne pratique, puis l'écran de fin.
//
// Arrêt sur image : { t | seg + after | when, target, say, kind }
//   t      : secondes depuis le début de l'action (après le segment de présentation « intro ») ;
//   seg    : id d'un segment ; after : secondes depuis le début de ce segment ;
//   when   : (ctx) => vrai quand l'arrêt doit se faire (événement physique : bascule, roues qui décollent) ;
//   target : élément de l'interface ('belt' ceinture, 'speed' compteur, 'steer' volant, 'equilibre'
//            tableau Équilibre, 'forks' hauteur des fourches, 'mast' vue du mât, 'plate' plaque de capacité)
//            ou point 3D : (ctx) => objet 3D (centre de sa boîte) | [x, y, z] (piéton, charge, roue, remorque…) ;
//   kind   : 'consequence' pour le dernier arrêt (badge « Conséquence »).
// equilibre: false : le tableau Équilibre n'est pas affiché dans le film (piéton, remorque).
// Ton : positif, impersonnel (« Observons… », « nous »), une idée par phrase ; jamais « ralenti ».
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

export const DEMOS = [
  {
    id: 'renversement',
    title: 'Renversement latéral en virage',
    icon: '⚠️',
    summary: 'Virage rapide avec une charge levée, cariste sans ceinture.',
    presente: 'Un cariste transporte une charge levée et prend un virage.',
    replay: true,
    stops: [
      { t: 0.2, target: 'belt', say: 'Dans la situation que nous venons d\'observer, le cariste n\'est pas attaché.' },
      { t: 0.4, target: 'forks', say: 'La charge est levée à 2 m. Le centre de gravité est haut.' },
      { t: 2.7, target: 'speed', say: 'Le cariste arrive trop vite dans le virage.' },
      { t: 3.3, target: 'steer', say: 'Il tourne le volant trop vite.' },
      { when: (c) => c.fl.stability >= 1, target: 'equilibre', say: 'Le centre de gravité sort du triangle de stabilité.' },
      { when: (c) => c.fl.roll > 0.45, target: BODY, say: 'Le chariot bascule sur le côté.' },
      { seg: 'after', after: 0.4, target: (c) => c.fl.driver, kind: 'consequence', say: 'Conséquence : sans ceinture, le cariste est éjecté. Il risque des blessures graves.' },
    ],
    retenir: 'Ralentissez avant le virage, puis tournez progressivement.',
    lesson: [
      'Le cariste a pris le virage trop vite et a tourné brusquement. Ces 2 gestes ont causé le renversement.',
      'La stabilité en virage diminue rapidement avec la vitesse, même à une vitesse qui semble modérée. Ralentissez avant le virage. Ensuite, tournez progressivement.',
      'Une charge levée élève le centre de gravité et augmente le risque. Le chariot peut basculer en moins d\'une seconde.',
      'Sans ceinture, le cariste est projeté hors du poste de conduite. Le protège-conducteur peut alors l\'écraser. La ceinture prévient ces blessures, souvent mortelles.',
      'Si le chariot se renverse, ne sautez pas. Restez attaché, tenez fermement le volant et penchez-vous du côté opposé à la chute.',
    ],
    phases: [
      {
        kind: 'bad',
        setup(ctx) {
          base(ctx, { x: -24, z: -12, h: Math.PI / 2 }, { belt: false });
          const p = ctx.world.addPallet({ id: 'D1', x: 0, z: 0, mass: 800 });
          ctx.fl.attach(p, 2.0);
          ctx.state.p = p;   // charge tombée : gardée dans le cadre du film
        },
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        replayCam: { mode: 'fixed', pos: [-12.5, 3.2, -5.5], look: [-17.5, 1.0, -12.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Le cariste transporte une charge de 800 kg, levée à 2 m.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.8, in: { throttle: 1 }, cap: 'Il accélère vers le virage.', replayCam: { mode: 'follow', offset: [-4.5, 4, -6] } },
          { d: 3.0, in: { throttle: 0.6, steer: 1 }, cap: 'Il tourne dans le virage.',
            every(ctx) {
              if (ctx.fl.tipping && !ctx.state.ejected) {
                ctx.state.ejected = true;   // l'éjection elle-même est gérée par le chariot (ceinture non attachée)
                ctx.state.tipT = ctx.time;
                ctx.sfx && ctx.sfx.thud(1);
              }
              // la chute est finie : on passe tout de suite à la suite (pas de temps mort)
              if (ctx.state.tipT !== undefined && ctx.time - ctx.state.tipT > 1.6) ctx.jump('after');
            } },
          { id: 'after', d: 1.6, in: {}, cap: 'Le chariot se renverse.', cam: { mode: 'orbit', r: 7, h: 3, speed: 0.2 }, replayCam: { mode: 'fixed', pos: [-15.2, 3.4, -18.6], look: [-19.8, 0.5, -15.2] } },
        ],
      },
      {
        kind: 'good',
        setup(ctx) {
          base(ctx, { x: -24, z: -12, h: Math.PI / 2 }, { belt: true });
          const p = ctx.world.addPallet({ id: 'D1', x: 0, z: 0, mass: 800 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 5 * deg;
        },
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même trajet et même charge. Le cariste porte sa ceinture. La charge est basse et inclinée vers l\'arrière.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.8, in: { speed: 1.6 }, cap: 'Il roule lentement et ralentit avant le virage.', cam: { mode: 'follow', offset: [-4.5, 4, -6] } },
          { d: 1.2, in: { speed: 0.6 } },
          { d: 4.5, in: { speed: 0.7, steer: 1 }, cap: 'Puis il tourne progressivement. Le chariot reste stable.' },
        ],
      },
    ],
  },
  {
    id: 'pieton',
    equilibre: false,   // tableau Équilibre caché dans le film (sans objet pour cette situation)
    title: 'Piéton dans l\'angle mort',
    icon: 'person',
    summary: 'Sortie d\'allée rapide sans klaxonner : un piéton surgit derrière le palettier.',
    presente: 'Un cariste sort d\'une allée pendant qu\'un piéton arrive de côté.',
    replay: true,
    stops: [
      // ordre : ce que le cariste ne voit pas (dès l'entrée dans l'allée), puis le klaxon, puis la vitesse
      { t: 1.0, target: PED, say: 'Dans la situation que nous venons d\'observer, le palettier cache le piéton. Le cariste ne peut pas le voir.' },
      { t: 2.8, target: () => [-8.6, 0.05, 4.5], say: 'Le cariste ne klaxonne pas avant l\'intersection.' },
      { t: 4.2, target: 'speed', say: 'Il arrive trop vite : il sort de l\'allée à 11 km/h.' },
      { seg: 'impact', after: 0.3, target: PED, kind: 'consequence', say: 'Conséquence : le chariot frappe le piéton. Le cariste n\'a pas le temps de freiner.' },
    ],
    retenir: 'À chaque intersection, ralentissez, klaxonnez et regardez.',
    lesson: [
      'Les bouts d\'allées, les palettiers chargés et le mât créent des angles morts. Ces angles morts cachent les piétons.',
      'À chaque intersection, ralentissez, klaxonnez et regardez. Établissez un contact visuel avec le piéton.',
      'Le piéton a toujours la priorité. Les allées piétonnes et les traverses séparent les piétons des chariots.',
      'Au Québec, plusieurs décès sont survenus quand un cariste n\'avait pas vu un piéton. Ces gestes préviennent ce risque.',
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
          { d: 4.5, intro: true, in: {}, cap: 'Le chariot va sortir de l\'allée. Un piéton en orange arrive de côté.' },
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
          { id: 'impact', d: 2.0, in: { brake: 1 }, cap: 'Le chariot frappe le piéton.', cam: { mode: 'fixed', pos: [-14, 4, 0], look: [-10, 0.8, 5] } },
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
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va sortir de l\'allée, et un piéton arrive derrière le palettier.' },
          { d: 5.5, in: { speed: 1.8 }, cap: 'Le cariste approche de l\'intersection à vitesse modérée.', cam: { mode: 'follow', offset: [1.5, 3.5, -7] },
            every(ctx, dt) { walkTo(ctx.state.ped, -9.0, -0.4, 0.4, dt); } },
          { d: 2.5, in: { speed: 0.6 }, cap: 'Il ralentit et klaxonne avant l\'intersection.',
            at(ctx) { ctx.horn(1.0); },
            every(ctx, dt) { walkTo(ctx.state.ped, -10.2, 3.0, 1.1, dt); } },
          { d: 4.0, in: { brake: 1 }, cap: 'Le piéton s\'arrête. Le cariste établit un contact visuel et cède le passage.', cam: { mode: 'fixed', pos: [-15.5, 3.5, 9.5], look: [-8, 0.8, 4] },
            every(ctx, dt) { if (ctx.time > 1.2) walkTo(ctx.state.ped, -10.2, 9.5, 1.2, dt); } },
          { d: 3.5, in: { speed: 1.0 }, cap: 'La voie est libre. Le cariste repart prudemment.',
            every(ctx, dt) { walkTo(ctx.state.ped, -10.2, 11, 1.2, dt); } },
        ],
      },
    ],
  },
  {
    id: 'charge-haute',
    title: 'Freinage, charge haute',
    icon: 'box',
    summary: 'Déplacement avec la charge levée et non inclinée, puis freinage d\'urgence.',
    presente: 'Un cariste circule avec une charge levée à 2,6 m.',
    replay: true,
    stops: [
      { t: 0.2, target: 'forks', say: 'Dans la situation que nous venons d\'observer, la charge est levée à 2,6 m.' },
      { t: 0.4, target: 'mast', say: 'Le mât est incliné vers l\'avant. Le dosseret ne retient pas la charge.' },
      { t: 2.8, target: 'speed', say: 'Le cariste roule vite avec la charge haute.' },
      { t: 3.25, target: 'equilibre', say: 'Il freine brusquement. La charge est projetée vers l\'avant.' },
      { t: 4.6, target: LOAD, kind: 'consequence', say: 'Conséquence : la charge de 600 kg tombe de 2,6 m. Une personne à cet endroit peut être gravement blessée.' },
    ],
    retenir: 'Circulez avec la charge basse et le mât incliné vers l\'arrière.',
    lesson: [
      'Une charge haute élève le centre de gravité. Au freinage, la charge est projetée vers l\'avant.',
      'Si la charge n\'est pas inclinée vers l\'arrière, le dosseret ne retient pas la charge. La charge glisse alors facilement des fourches.',
      'Circulez avec la charge basse, entre 10 et 15 cm du sol, et le mât incliné vers l\'arrière. Prévoyez vos arrêts.',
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
          { d: 3, intro: true, in: {}, cap: 'Même charge et même trajet. La charge est basse, et le mât est incliné vers l\'arrière.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 3.0, in: { speed: 2.0 }, cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] }, cap: 'Le centre de gravité reste bas.' },
          { d: 3.0, in: { brake: 0.5 }, cap: 'Le cariste prévoit l\'arrêt et freine progressivement. La charge reste en place.' },
        ],
      },
    ],
  },
  {
    id: 'surcharge',
    title: 'Surcharge',
    icon: 'load',
    summary: 'Levage d\'une charge qui dépasse la capacité nominale.',
    presente: 'Un cariste doit lever une palette de 2 900 kg.',
    replay: false,   // action lente : arrêts sur image pendant le premier passage
    stops: [
      { t: 0.6, target: 'plate', say: 'La plaque de capacité indique 2 000 kg. La charge pèse 2 900 kg.' },
      { t: 3.2, target: 'equilibre', say: 'Pendant la levée, la barre Avant monte. Le chariot devient instable.' },
      { when: (c) => c.fl.pitch > 0.12, target: REAR, say: 'Les roues arrière décollent. Le volant ne dirige plus le chariot.' },
      { t: 6.6, target: BODY, kind: 'consequence', say: 'Conséquence : la charge glisse des fourches, et le chariot retombe lourdement.' },
    ],
    retenir: 'Avant de lever, comparez la masse de la charge à la plaque de capacité.',
    lesson: [
      'La capacité nominale est inscrite sur la plaque de capacité. Cette capacité est valide pour un centre de charge précis, ici 600 mm.',
      'Au-delà de cette capacité, le centre de gravité passe devant l\'essieu avant. Les roues arrière décollent, et le cariste perd la direction et le freinage.',
      'Si une charge est trop lourde, n\'ajoutez jamais de contrepoids. Ne faites jamais monter une personne à l\'arrière pour compenser.',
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
          { d: 4, intro: true, in: {}, cap: 'Une palette de 2 900 kg est au sol. Les fourches sont sous la palette.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cap: 'Le cariste ne consulte pas la plaque de capacité.' },
          { d: 4.0, in: { lift: 1 }, cap: 'Il lève la charge.' },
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
          { d: 3, intro: true, in: {}, cap: 'Même tâche, avec une charge dans la capacité du chariot.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] }, cap: 'Le cariste compare la masse de la charge à la plaque de capacité : 900 kg, pour une capacité de 2 000 kg.' },
          { d: 3.5, in: { lift: 0.6 }, cap: 'Le cariste lève la charge progressivement, sans rouler. Le chariot reste stable.' },
        ],
      },
    ],
  },
  {
    id: 'recul',
    equilibre: false,   // tableau Équilibre caché dans le film (sans objet pour cette situation)
    title: 'Marche arrière sans regarder',
    icon: 'uturn',
    summary: 'Recul rapide avec le regard vers l\'avant, alors qu\'un piéton passe derrière.',
    presente: 'Un cariste recule pendant qu\'un piéton passe derrière le chariot.',
    replay: true,
    stops: [
      { t: 0.5, target: (c) => c.fl.driver, say: 'Dans la situation que nous venons d\'observer, le cariste regarde vers l\'avant.' },
      { t: 3.0, target: 'speed', say: 'Il recule trop vite.' },
      { t: 3.4, target: PED, say: 'Le piéton passe derrière le chariot, dans l\'angle mort.' },
      { seg: 'impact', after: 0.3, target: PED, kind: 'consequence', say: 'Conséquence : l\'arrière du chariot frappe le piéton. Le chariot pèse plus de 3 tonnes.' },
    ],
    retenir: 'En marche arrière, regardez dans le sens du déplacement.',
    lesson: [
      'En marche arrière, le cariste doit regarder dans le sens du déplacement. Il tourne la tête et le torse vers l\'arrière.',
      'L\'alarme de recul et le point bleu avertissent les piétons. Mais ils ne remplacent pas l\'attention du cariste.',
      'Reculez lentement. Si un piéton s\'approche, arrêtez-vous.',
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
          { d: 4, intro: true, in: {}, cap: 'Le chariot va reculer. Un piéton en orange va passer derrière le chariot.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 1.5, in: {}, cap: 'Vue du cariste : il regarde vers l\'avant.', cam: { mode: 'cab' }, at(ctx) { ctx.fl.driverLook = 0; } },
          { d: 4.0, in: { throttle: -1 }, cap: 'Il recule.', cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
            every(ctx, dt) {
              const { fl, state } = ctx;
              if (state.hit) return;
              const rearZ = fl.z - 2.05;
              const t = Math.max(0.15, (rearZ - (-12.5)) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3, Math.max(0.9, (0 - state.ped.x) / t));
              walkTo(state.ped, 6, -12.4, speed, dt);
            } },
          { id: 'impact', d: 2.0, in: { brake: 1 }, cap: 'L\'arrière du chariot frappe le piéton.', cam: { mode: 'fixed', pos: [6, 4, -17], look: [0, 0.5, -12] } },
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
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va reculer, et un piéton va passer derrière.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 2.0, in: {}, cap: 'Vue du cariste : il se tourne et regarde dans le sens du déplacement.', cam: { mode: 'cab', back: true }, at(ctx) { ctx.fl.driverLook = 1; } },
          { d: 2.2, in: { speed: -0.7 }, cap: 'Il recule lentement. L\'alarme de recul et le point bleu avertissent les piétons.', cam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
            every(ctx, dt) { walkTo(ctx.state.ped, -3, -13.2, 1.1, dt); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Un piéton approche. Le cariste s\'arrête et laisse passer le piéton.',
            every(ctx, dt) { if (ctx.time > 0.8) walkTo(ctx.state.ped, 3.5, -13.2, 1.4, dt); } },
          { d: 2.5, in: { speed: -0.7 }, cap: 'La voie est libre. Le cariste reprend lentement sa manœuvre.',
            every(ctx, dt) { walkTo(ctx.state.ped, 3.0, -10.8, 1.4, dt); } },
        ],
      },
    ],
  },
  {
    id: 'remorque',
    equilibre: false,   // tableau Équilibre caché dans le film (sans objet pour cette situation)
    title: 'Remorque non retenue',
    icon: 'truck',
    summary: 'Remorque non immobilisée : le camion démarre pendant que le chariot entre.',
    presente: 'Un cariste entre dans une remorque à quai, avec le camion attelé.',
    replay: true,
    stops: [
      { t: 0.3, target: (c) => c.world.lightRed, say: 'Dans la situation que nous venons d\'observer, le voyant du quai est rouge.' },
      { t: 0.5, target: () => [21.5, 0.05, -20.3], say: 'La retenue de remorque n\'est pas engagée.' },
      { t: 4.0, target: LOAD, say: 'Le cariste entre quand même dans la remorque.' },
      { t: 7.4, target: (c) => [21.5, 0, (-20.3 + c.world.trailerRearZ()) / 2], say: 'Le camionneur démarre. La remorque s\'éloigne du quai.' },
      { t: 9.6, target: BODY, kind: 'consequence', say: 'Conséquence : le chariot tombe entre le quai et la remorque.' },
    ],
    retenir: 'Avant d\'entrer, vérifiez que la remorque est retenue et que le voyant du quai est vert.',
    lesson: [
      'Une remorque non retenue peut partir avec le camion ou avancer à chaque freinage du chariot. L\'espace entre le quai et la remorque s\'ouvre, et le chariot peut tomber.',
      'Avant d\'entrer, vérifiez que la retenue de remorque est engagée ou que les roues sont calées. Vérifiez aussi que le voyant du quai est vert et que le niveleur de quai repose sur le plancher.',
      'Avant d\'entrer, vérifiez aussi l\'état et la capacité du plancher de la remorque, l\'éclairage et la hauteur libre.',
      'Au Québec, plusieurs événements graves sont survenus de cette façon. Le chariot est tombé entre le quai et la remorque.',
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
          { d: 4.5, intro: true, in: {}, cap: 'La remorque est à quai, et le camion est attelé.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 7, in: { speed: 0.9 }, cap: 'Le cariste entre dans la remorque.',
            cam: { mode: 'follow', offset: [1.2, 2.8, -5.5] },
            // reprise : vue fixe du quai (voyant, bord du quai, remorque qui s'éloigne)
            replayCam: { mode: 'fixed', pos: [25.2, 2.5, -14], look: [21.5, 0.3, -20.2] },
            every(ctx) {
              const { fl, world, state } = ctx;
              if (fl.z < -19.0 && !state.pulled) { state.pulled = true; world.dock.pull = 1.4; }
            } },
          { d: 4, in: { speed: 0.5 }, cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] }, cap: 'Le camion démarre. Le chariot tombe.',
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
          { d: 3, intro: true, in: {}, cap: 'Même situation, mais la retenue de remorque est engagée. Le voyant est vert, et la remorque ne peut pas partir.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 8.5, in: { speed: 0.9 }, cap: 'Le cariste entre lentement, avec les fourches basses, sur le niveleur de quai bien appuyé.', cam: { mode: 'follow', offset: [1.0, 2.8, -6] } },
          { d: 2.2, in: { lift: -0.6, tilt: -0.5 }, cap: 'Il dépose la palette au fond de la remorque.' },
          { d: 7.5, in: { speed: -0.9 }, cap: 'Il sort en marche arrière. Le camion peut partir seulement si le niveleur de quai est relevé et si la retenue est libérée.' },
        ],
      },
    ],
  },
];
