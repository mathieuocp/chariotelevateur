import * as THREE from 'three';
import { bayInfo } from './world.js';
import { localToWorld } from './geom.js';
import { capacityAt } from './capacity.js';

// ---------------------------------------------------------------------------
// Démonstrations automatisées de situations dangereuses.
// Chaque démonstration présente une MAUVAISE pratique puis la BONNE pratique.
// Scénarios inspirés de types d'accidents rapportés dans des enquêtes de la
// CNESST (renversement sans ceinture, piéton dans un angle mort, etc.).
// ---------------------------------------------------------------------------

const deg = Math.PI / 180;
const kmh = (v) => Math.abs(v) * 3.6;
const fmtKmh = (v) => `${kmh(v).toFixed(kmh(v) < 10 ? 1 : 0).replace('.', ',')} km/h`;
const cm = (y) => `${Math.round(y * 100)} cm`;
// Indicateurs du « point clé » (affichés pendant le film) : ce qui rend la conduite sécuritaire.
// ok : true = bonne pratique, false = danger, null = sans objet pour l'instant.
const W = {
  turnSpeed: (fl) => {
    const turning = Math.abs(fl.steer) > 0.25 && Math.abs(fl.v) > 0.15;
    return { label: 'Vitesse dans le virage', value: turning ? fmtKmh(fl.v) : 'pas de virage', ok: turning ? kmh(fl.v) <= 5 : null };
  },
  loadHeight: (fl) => ({ label: 'Hauteur de la charge', value: cm(fl.forkY), ok: fl.forkY <= 0.3 }),
  belt: (fl) => ({ label: 'Ceinture', value: fl.belt ? 'attachée' : 'non attachée', ok: !!fl.belt }),
}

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

export const DEMOS = [
  {
    id: 'renversement',
    // carte de présentation : description courte de la situation (lue aussi par la narration)
    presente: 'Un cariste sans ceinture aborde un virage trop vite avec une charge levée, et le chariot se renverse.',
    focus: 'Observez la vitesse du chariot et la façon dont il aborde le virage.',
    watch: (fl) => [W.turnSpeed(fl), W.loadHeight(fl), W.belt(fl)],
    title: 'Renversement latéral en virage',
    icon: '⚠️',
    summary: 'Virage rapide avec une charge levée, cariste sans ceinture.',
    lesson: [
      'Le cariste a abordé le virage trop vite et a tourné brusquement : c\'est ce qui a provoqué le renversement.',
      'La stabilité en virage diminue rapidement avec la vitesse, même à une allure qui semble modérée. Ralentissez avant de tourner, puis tournez progressivement.',
      'Une charge levée élève le centre de gravité et accentue le risque : le chariot peut basculer en moins d\'une seconde.',
      'Sans ceinture, le cariste est projeté hors du poste et peut être écrasé par le protège-conducteur. La ceinture prévient ces blessures, souvent mortelles.',
      'En cas de renversement, ne sautez pas : restez attaché, tenez fermement le volant et penchez-vous du côté opposé à la chute.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Pratique à risque',
        setup(ctx) {
          base(ctx, { x: -24, z: -12, h: Math.PI / 2 }, { belt: false });
          const p = ctx.world.addPallet({ id: 'D1', x: 0, z: 0, mass: 800 });
          ctx.fl.attach(p, 2.0);
        },
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        replayCam: { mode: 'fixed', pos: [-12.5, 3.2, -5.5], look: [-17.5, 1.0, -12.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Situation : le cariste n\'a pas attaché sa ceinture et circule avec une charge de 800 kg levée à 2 m.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.8, in: { throttle: 1 }, cap: 'Il accélère jusqu\'à environ 11 km/h, la charge toujours levée…' },
          { d: 3.0, slow: 0.3, in: { throttle: 0.6, steer: 1 }, cap: 'Il tourne serré sans ralentir : le centre de gravité sort du triangle de stabilité.',
            every(ctx) {
              if (ctx.fl.tipping && !ctx.state.ejected) {
                ctx.state.ejected = true;   // l'éjection elle-même est gérée par le chariot (ceinture non attachée)
                ctx.state.tipT = ctx.time;
                ctx.sfx && ctx.sfx.thud(1);
              }
              // la chute est finie : on passe tout de suite à la suite (pas de temps mort)
              if (ctx.state.tipT !== undefined && ctx.time - ctx.state.tipT > 1.6) ctx.jump('after');
            } },
          { id: 'after', d: 2.6, realtime: true, in: {}, cap: 'Sans ceinture, le cariste est éjecté du poste, et le protège-conducteur retombe sur lui.', cam: { mode: 'orbit', r: 7, h: 3, speed: 0.2 } },
        ],
      },
      {
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: -24, z: -12, h: Math.PI / 2 }, { belt: true });
          const p = ctx.world.addPallet({ id: 'D1', x: 0, z: 0, mass: 800 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 5 * deg;
        },
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même trajet et même charge, cette fois avec les bons gestes.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.8, in: { speed: 1.6 }, cap: 'Le cariste porte sa ceinture et garde la charge basse, inclinée vers l\'arrière.', cam: { mode: 'follow', offset: [-4.5, 4, -6] } },
          { d: 1.2, in: { speed: 0.6 }, cap: 'Il ralentit avant le virage…' },
          { d: 4.5, in: { speed: 0.7, steer: 1 }, cap: '… puis il tourne lentement : le chariot reste stable.' },
        ],
      },
    ],
  },
  {
    id: 'pieton',
    // carte de présentation : description courte de la situation (lue aussi par la narration)
    presente: 'Un cariste sort d\'une allée sans ralentir ni klaxonner, alors qu\'un piéton arrive, masqué par le palettier.',
    focus: 'Observez ce que le cariste peut voir au moment de sortir de l\'allée.',
    watch: (fl, world, st) => [
      { label: 'Klaxon avant l\'intersection', value: st.horned ? 'utilisé' : 'pas encore', ok: st.horned ? true : (Math.abs(fl.v) > 1.5 ? false : null) },
      { label: 'Vitesse', value: fmtKmh(fl.v), ok: Math.abs(fl.v) < 0.2 ? null : kmh(fl.v) <= 7 },
    ],
    title: 'Piéton dans l\'angle mort',
    icon: '🚶',
    summary: 'Sortie d\'allée rapide sans klaxonner : un piéton surgit derrière le palettier.',
    lesson: [
      'Les bouts d\'allées, les palettiers chargés et le mât créent des angles morts qui masquent les piétons.',
      'À chaque intersection, ralentissez, klaxonnez et regardez, puis établissez un contact visuel avec le piéton.',
      'Le piéton a toujours la priorité. Les allées piétonnes et les traverses prévues séparent sa circulation de celle des chariots.',
      'Au Québec, plusieurs décès sont survenus lorsqu\'un cariste n\'avait pas vu un piéton : la prévention passe par ces gestes.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Pratique à risque',
        setup(ctx) {
          base(ctx, { x: 4, z: 5, h: -Math.PI / 2 });
          occluders(ctx.world);
          const p = ctx.world.addPedestrian([[-10.2, 0.0], [-10.2, 0.0]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [-15, 8, -3.5], look: [-5, 0, 4.5] },
        replayCam: { mode: 'fixed', pos: [-15.5, 3.5, 9.5], look: [-8, 0.8, 4] },
        segments: [
          { d: 4.5, intro: true, in: {}, cap: 'Situation : le chariot va sortir de l\'allée. Un piéton (en orange) arrive de côté, masqué par le palettier chargé.' },
          { d: 2.0, in: { throttle: 1 }, cap: 'Vue du cariste : il sort de l\'allée à environ 11 km/h sans klaxonner…', cam: { mode: 'cab' } },
          { d: 4.0, in: { throttle: 1 }, cap: 'Le palettier chargé masque le piéton qui arrive de côté.', slowIf: (ctx) => ctx.fl.x < -3.5,
            every(ctx, dt) {
              const { fl, state } = ctx;
              const p = state.ped;
              if (state.hit) return;
              const tipX = fl.x - 1.6;
              const t = Math.max(0.15, (tipX - p.x) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3.0, Math.max(0.9, (5 - p.z) / t));
              if (fl.x < 1.5) walkTo(p, -10.2, 8, speed, dt);
            } },
          { id: 'impact', d: 3.2, in: { brake: 1 }, cap: 'Le cariste n\'aperçoit le piéton qu\'au dernier moment et ne peut plus l\'éviter.', cam: { mode: 'fixed', pos: [-14, 4, 0], look: [-10, 0.8, 5] } },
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
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: 4, z: 5, h: -Math.PI / 2 });
          occluders(ctx.world);
          const p = ctx.world.addPedestrian([[-10.2, 0.0], [-10.2, 0.0]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [-15, 8, -3.5], look: [-5, 0, 4.5] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va sortir de l\'allée et un piéton arrive derrière le palettier.' },
          { d: 5.5, in: { speed: 1.8 }, cap: 'Le cariste approche de l\'intersection à vitesse modérée.', cam: { mode: 'follow', offset: [1.5, 3.5, -7] } },
          { d: 2.5, in: { speed: 0.6 }, cap: 'Il ralentit nettement et klaxonne avant la zone marquée « KLAXON ».',
            at(ctx) { ctx.horn(1.0); },
            every(ctx, dt) { walkTo(ctx.state.ped, -10.2, 3.0, 1.1, dt); } },
          { d: 4.0, in: { brake: 1 }, cap: 'Le piéton entend le klaxon et s\'arrête ; après un contact visuel, le cariste lui cède le passage.', cam: { mode: 'fixed', pos: [-15.5, 3.5, 9.5], look: [-8, 0.8, 4] },
            every(ctx, dt) { if (ctx.time > 1.2) walkTo(ctx.state.ped, -10.2, 9.5, 1.2, dt); } },
          { d: 3.5, in: { speed: 1.0 }, cap: 'Une fois la voie libre, le cariste repart prudemment.',
            every(ctx, dt) { walkTo(ctx.state.ped, -10.2, 11, 1.2, dt); } },
        ],
      },
    ],
  },
  {
    id: 'charge-haute',
    // carte de présentation : description courte de la situation (lue aussi par la narration)
    presente: 'Un cariste circule avec la charge levée et le mât incliné vers l\'avant, puis freine d\'urgence : la charge bascule.',
    focus: 'Observez la hauteur de la charge et la façon dont le cariste freine.',
    watch: (fl) => [W.loadHeight(fl),
      { label: 'Mât', value: fl.tilt > 0.02 ? 'incliné vers l\'arrière' : fl.tilt < -0.02 ? 'incliné vers l\'avant' : 'vertical', ok: fl.tilt > 0.02 },
      { label: 'Vitesse', value: fmtKmh(fl.v), ok: Math.abs(fl.v) < 0.2 ? null : kmh(fl.v) <= 7 },
    ],
    title: 'Freinage, charge haute',
    icon: '📦',
    summary: 'Déplacement avec la charge levée et non inclinée, puis freinage d\'urgence.',
    lesson: [
      'Une charge haute élève le centre de gravité : au freinage, elle est projetée vers l\'avant.',
      'Une charge qui n\'est pas inclinée vers l\'arrière n\'est pas retenue par le dosseret et glisse facilement des fourches.',
      'Circulez avec la charge basse (environ 10 à 15 cm du sol), le mât incliné vers l\'arrière, et anticipez vos arrêts.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Pratique à risque',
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
          { d: 4, intro: true, in: {}, cap: 'Situation : une charge de 600 kg est levée à 2,6 m, mât incliné vers l\'avant ; le dosseret ne la retient pas.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 3.0, in: { throttle: 1 }, cap: 'Le cariste roule rapidement avec la charge haute…' },
          { id: 'impact', d: 3.2, slow: 0.35, in: { brake: 1 }, cap: 'Il freine brusquement : l\'inertie l\'emporte sur le frottement, et la charge glisse des fourches.',
            cam: { mode: 'fixed', pos: [-14.0, 2.6, -7.5], look: [-15.8, 1.2, -14.5] } },
          { id: 'impact', d: 2.5, in: {}, cam: { mode: 'fixed', pos: [-14.0, 2.6, -7.5], look: [-15.8, 1.2, -14.5] }, cap: 'La charge de 600 kg est tombée de 2,6 m devant le chariot, à l\'endroit où un piéton aurait pu se trouver.' },
        ],
      },
      {
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: -24, z: -14.5, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'D3', x: 0, z: 0, mass: 600, loadH: 1.1 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 6 * deg;
        },
        cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même charge et même trajet.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 3.0, in: { speed: 2.0 }, cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] }, cap: 'La charge est basse et le mât incliné vers l\'arrière : le centre de gravité reste bas.' },
          { d: 3.0, in: { brake: 0.5 }, cap: 'Le cariste anticipe l\'arrêt et freine progressivement : la charge reste en place.' },
        ],
      },
    ],
  },
  {
    id: 'surcharge',
    // carte de présentation : description courte de la situation (lue aussi par la narration)
    presente: 'Un cariste lève une charge qui dépasse la capacité inscrite sur la plaque : le chariot bascule vers l\'avant.',
    focus: 'Observez la masse de la charge et comparez-la à la plaque de capacité.',
    watch: (fl) => { const p = fl.carried, cap = capacityAt(fl.forkY); return [
      { label: 'Masse de la charge / capacité', value: p ? `${p.mass} kg / ${cap} kg` : '—', ok: p ? p.mass <= cap : null },
      { label: 'Roues arrière', value: fl.pitch > 0.01 ? 'décollées' : 'au sol', ok: !(fl.pitch > 0.01) },
    ]; },
    title: 'Surcharge',
    icon: '🏋️',
    summary: 'Levage d\'une charge qui dépasse la capacité nominale.',
    lesson: [
      'La capacité nominale, inscrite sur la plaque de capacité, est établie pour un centre de charge précis (ici 600 mm).',
      'Au-delà de cette capacité, le centre de gravité passe devant l\'essieu avant : les roues arrière décollent, et le cariste perd la direction et le freinage.',
      'N\'ajoutez jamais de contrepoids et ne faites jamais monter une personne à l\'arrière pour « compenser » une charge trop lourde.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Pratique à risque',
        setup(ctx) {
          base(ctx, { x: -14, z: -12, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'S1', x: 0, z: 0, mass: 2900, load: 'blocks', loadH: 0.9 });
          // palette posée au sol, fourches engagées dessous : le poids passe sur le chariot quand il lève
          ctx.fl.attach(p, 0.0, true);
          ctx.fl.ignoreCapacity = true;
        },
        cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] },
        replayCam: { mode: 'fixed', pos: [-12.5, 2.2, -18], look: [-13, 1, -12] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Situation : une palette de 2900 kg repose au sol, fourches engagées ; la capacité du chariot est de 2000 kg.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cap: 'Le cariste ne consulte pas la plaque de capacité.' },
          { d: 4.0, in: { lift: 1 }, cap: 'Il lève quand même : le moment de la charge dépasse celui du contrepoids…', slowIf: (ctx) => ctx.fl.pitch > 0.01 },
          { d: 3.0, slow: 0.35, in: {}, cap: 'Les roues arrière décollent et le chariot bascule vers l\'avant ; la charge glisse des fourches, puis le chariot retombe lourdement. Le cariste n\'en a plus aucun contrôle.' },
        ],
      },
      {
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: -14, z: -12, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'S2', x: 0, z: 0, mass: 900 });
          ctx.fl.attach(p, 0.0, true);
        },
        cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même tâche, mais cette fois avec une charge qui respecte la capacité du chariot.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] }, cap: 'Le cariste compare la masse de la charge à la plaque : 900 kg, pour une capacité de 2000 kg.' },
          { d: 3.5, in: { lift: 0.6 }, cap: 'Il lève progressivement, chariot immobile : le chariot reste stable.' },
        ],
      },
    ],
  },
  {
    id: 'recul',
    // carte de présentation : description courte de la situation (lue aussi par la narration)
    presente: 'Un cariste recule rapidement en regardant vers l\'avant, au moment où un travailleur passe derrière le chariot.',
    focus: 'Observez la direction du regard du cariste pendant qu\'il recule.',
    watch: (fl) => [
      { label: 'Regard du cariste en reculant', value: fl.v < -0.1 ? (fl.driverLook ? 'vers l\'arrière' : 'vers l\'avant') : 'à l\'arrêt', ok: fl.v < -0.1 ? !!fl.driverLook : null },
      { label: 'Vitesse en marche arrière', value: fmtKmh(fl.v), ok: fl.v < -0.1 ? kmh(fl.v) <= 5 : null },
    ],
    title: 'Marche arrière sans regarder',
    icon: '↩️',
    summary: 'Recul rapide en regardant vers l\'avant, alors qu\'un travailleur passe derrière.',
    lesson: [
      'En marche arrière, le cariste doit regarder dans le sens du déplacement, en tournant la tête et le torse.',
      'L\'alarme de recul et le point bleu avertissent les piétons, mais ne remplacent pas la vigilance du cariste.',
      'Reculez lentement et arrêtez-vous dès qu\'un piéton s\'approche.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Pratique à risque',
        setup(ctx) {
          base(ctx, { x: 0, z: -8, h: 0 });
          const p = ctx.world.addPedestrian([[-6, -14], [-6, -14]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
        replayCam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Situation : le chariot va reculer, et un travailleur (en orange) va passer derrière lui.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 1.5, in: {}, cap: 'Vue du cariste : il recule en regardant vers l\'avant.', cam: { mode: 'cab' }, at(ctx) { ctx.fl.driverLook = 0; } },
          { d: 4.0, in: { throttle: -1 }, cap: 'Il ne peut pas voir le travailleur qui passe derrière le chariot.', slowIf: (ctx) => ctx.fl.z < -9.3, cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
            every(ctx, dt) {
              const { fl, state } = ctx;
              if (state.hit) return;
              const rearZ = fl.z - 2.05;
              const t = Math.max(0.15, (rearZ - (-12.5)) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3, Math.max(0.9, (0 - state.ped.x) / t));
              walkTo(state.ped, 6, -12.4, speed, dt);
            } },
          { id: 'impact', d: 3.2, in: { brake: 1 }, cap: 'L\'arrière du chariot heurte le travailleur : le contrepoids pèse à lui seul plusieurs tonnes.', cam: { mode: 'fixed', pos: [6, 4, -17], look: [0, 0.5, -12] } },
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
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: 0, z: -8, h: 0 });
          const p = ctx.world.addPedestrian([[-6, -14], [-6, -14]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va reculer et un travailleur va passer derrière.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 2.0, in: {}, cap: 'Vue du cariste : il se retourne et regarde dans le sens du déplacement.', cam: { mode: 'cab', back: true }, at(ctx) { ctx.fl.driverLook = 1; } },
          { d: 2.2, in: { speed: -0.7 }, cap: 'Il recule lentement ; l\'alarme de recul et le point bleu avertissent les piétons.', cam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
            every(ctx, dt) { walkTo(ctx.state.ped, -3, -13.2, 1.1, dt); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Un travailleur approche : le cariste s\'arrête complètement et le laisse passer.',
            every(ctx, dt) { if (ctx.time > 0.8) walkTo(ctx.state.ped, 3.5, -13.2, 1.4, dt); } },
          { d: 2.5, in: { speed: -0.7 }, cap: 'La voie est libre : il reprend lentement sa manœuvre.',
            every(ctx, dt) { walkTo(ctx.state.ped, 3.0, -10.8, 1.4, dt); } },
        ],
      },
    ],
  },
  {
    id: 'remorque',
    // carte de présentation : description courte de la situation (lue aussi par la narration)
    presente: 'Un cariste entre dans une remorque non retenue au moment où le camion démarre.',
    focus: 'Observez la retenue de la remorque et la couleur du voyant du quai.',
    watch: (fl, world) => [
      { label: 'Retenue de la remorque', value: world.dock.locked ? 'engagée · voyant vert' : 'non engagée · voyant rouge', ok: !!world.dock.locked },
      { label: 'Vitesse', value: fmtKmh(fl.v), ok: Math.abs(fl.v) < 0.2 ? null : kmh(fl.v) <= 5 },
    ],
    title: 'Remorque non retenue',
    icon: '🚚',
    summary: 'Remorque non immobilisée : le camion démarre pendant que le chariot entre.',
    lesson: [
      'Une remorque non retenue peut partir avec le camion ou avancer à chaque freinage du chariot : l\'espace entre le quai et la remorque s\'ouvre, et le chariot peut y tomber.',
      'Avant d\'entrer, vérifiez que la retenue de remorque est engagée (ou les roues calées), que le voyant du quai est vert et que le niveleur repose sur le plancher de la remorque.',
      'Vérifiez aussi l\'état et la capacité du plancher de la remorque, l\'éclairage et la hauteur libre avant d\'y entrer.',
      'Au Québec, plusieurs événements graves se sont produits de cette façon : le chariot est tombé entre le quai et la remorque.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Pratique à risque',
        setup(ctx) {
          base(ctx, { x: 21.5, z: -14.5, h: Math.PI }, { dock: { trailer: true, locked: false, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 4.5, intro: true, in: {}, cap: 'Situation : la remorque est à quai et le camion est attelé. La retenue n\'est pas engagée : le voyant du quai est rouge.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 7, in: { speed: 0.9 }, cap: 'Le cariste entre malgré tout dans la remorque…', slowIf: (ctx) => ctx.fl.z < -19.2,
            cam: { mode: 'follow', offset: [1.2, 2.8, -5.5] },
            every(ctx) {
              const { fl, world, state } = ctx;
              if (fl.z < -19.0 && !state.pulled) { state.pulled = true; world.dock.pull = 1.4; }
            } },
          { d: 4, in: { speed: 0.5 }, slow: 0.4, cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] }, cap: 'Croyant le chargement terminé, le camionneur démarre : la lèvre du niveleur perd appui et le chariot tombe dans l\'espace.' },
        ],
      },
      {
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: 21.5, z: -12.5, h: Math.PI }, { dock: { trailer: true, locked: true, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Même situation, mais la retenue est engagée : le voyant est vert et la remorque ne peut pas partir.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 8.5, in: { speed: 0.9 }, cap: 'Le cariste entre lentement, fourches basses, sur le niveleur bien appuyé.', cam: { mode: 'follow', offset: [1.0, 2.8, -6] } },
          { d: 2.2, in: { lift: -0.6, tilt: -0.5 }, cap: 'Il dépose la palette au fond de la remorque.' },
          { d: 7.5, in: { speed: -0.9 }, cap: 'Il ressort en marche arrière. Le camion ne pourra partir qu\'une fois le niveleur relevé et la retenue libérée.' },
        ],
      },
    ],
  },
];

export function updateDemoFx(ctx, dt) {
}
