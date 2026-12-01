import * as THREE from 'three';
import { bayInfo } from './world.js';
import { localToWorld } from './geom.js';

// ---------------------------------------------------------------------------
// Démonstrations automatisées de situations dangereuses.
// Chaque démonstration présente une MAUVAISE pratique puis la BONNE pratique.
// Scénarios inspirés de types d'accidents rapportés dans des enquêtes de la
// CNESST (renversement sans ceinture, piéton dans un angle mort, etc.).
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

// Éjection du cariste sans ceinture : il est projeté par l'ouverture latérale du poste, en arc
// au-dessus du châssis, et retombe couché sur le côté, au sol, à côté du chariot (là où le
// protège-conducteur se rabat). Trajectoire calculée d'avance : il ne traverse ni le chariot ni le sol.
function ejectDriver(ctx) {
  const { fl, scene } = ctx;
  const d = fl.driver;
  const wp = new THREE.Vector3();
  d.getWorldPosition(wp);
  const q0 = new THREE.Quaternion();
  d.getWorldQuaternion(q0);
  scene.add(d);
  d.position.copy(wp);
  d.quaternion.copy(q0);
  fl.relaxArms && fl.relaxArms();
  const dir = fl.tipSide > 0 ? -1 : 1;                       // côté de la chute (repère du chariot)
  // couché sur le côté, tête vers l'extérieur
  const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, fl.h, -dir * Math.PI / 2, 'YXZ'));
  // hauteur de l'origine pour que le point le plus bas touche le sol
  d.position.set(0, 0, 0); d.quaternion.copy(q1); d.updateMatrixWorld(true);
  const lowY = new THREE.Box3().setFromObject(d).min.y;
  d.position.copy(wp); d.quaternion.copy(q0); d.updateMatrixWorld(true);
  const fwd = localToWorld(0, 0, fl.h, 0, 1);                // vecteur avant du chariot (au départ)
  const along = (wp.x - fl.x) * fwd.x + (wp.z - fl.z) * fwd.z;  // position du siège le long du chariot
  ctx.state.eject = { t: 0, T: 0.75, start: wp.clone(), q0, dir, arc: 0.55, along, lateral: 2.0, y: -lowY + 0.005 };
}

function updateEject(ctx, dt) {
  const e = ctx.state.eject;
  if (!e) return;
  const d = ctx.fl.driver;
  e.t = Math.min(e.T, e.t + dt);
  const u = e.t / e.T;
  // point d'arrivée : à côté du poste de conduite, recalculé à chaque image car le chariot
  // peut encore glisser et pivoter pendant la chute
  const fl = ctx.fl;
  const side = localToWorld(0, 0, fl.h, e.dir, 0), fwd = localToWorld(0, 0, fl.h, 0, 1);
  const end = new THREE.Vector3(fl.x + fwd.x * e.along + side.x * e.lateral, e.y, fl.z + fwd.z * e.along + side.z * e.lateral);
  d.position.lerpVectors(e.start, end, u);
  d.position.y += 4 * e.arc * u * (1 - u);                  // arc au-dessus du châssis
  const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, fl.h, -e.dir * Math.PI / 2, 'YXZ'));   // couché sur le côté
  d.quaternion.slerpQuaternions(e.q0, q1, Math.min(1, u * 1.15));
}

export function fallingLoad(ctx, p, dir, speed = 3) {
  ctx.state.fall = { p, vx: Math.sin(dir) * speed, vz: Math.cos(dir) * speed, vy: 0, rot: 0 };
}

export function updateFall(ctx, dt) {
  const f = ctx.state.fall;
  if (!f) return;
  const m = f.p.mesh;
  if (m.position.y > 0.001) {
    f.vy -= 9.8 * dt;
    m.position.x += f.vx * dt; m.position.z += f.vz * dt;
    m.position.y = Math.max(0, m.position.y + f.vy * dt);
    f.rot = Math.min(1.45, f.rot + dt * 2.6);
    m.rotation.x = f.rot;
    f.p.x = m.position.x; f.p.z = m.position.z; f.p.baseY = m.position.y;
    if (m.position.y === 0) { f.vx = f.vz = 0; ctx.sfx && ctx.sfx.thud(1); }
  }
}

export const DEMOS = [
  {
    id: 'renversement',
    title: 'Renversement latéral en virage',
    icon: '⚠️',
    summary: 'Virage rapide avec une charge levée, cariste sans ceinture.',
    lesson: [
      'La vitesse en virage et la hauteur de la charge réduisent fortement la stabilité latérale.',
      'Le centre de gravité sort du triangle de stabilité : le chariot bascule en moins d\'une seconde.',
      'Sans ceinture, le cariste est projeté et peut être écrasé par le protège-conducteur — c\'est la cause de nombreux décès.',
      'En cas de renversement : NE PAS SAUTER. Rester attaché, tenir le volant, se pencher du côté opposé à la chute.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Mauvaise pratique',
        setup(ctx) {
          base(ctx, { x: -24, z: -12, h: Math.PI / 2 }, { belt: false });
          const p = ctx.world.addPallet({ id: 'D1', x: 0, z: 0, mass: 800 });
          ctx.fl.attach(p, 2.0);
        },
        cam: { mode: 'follow', offset: [-4.5, 4, -6] },
        replayCam: { mode: 'fixed', pos: [-12.5, 3.2, -5.5], look: [-17.5, 1.0, -12.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Situation : le cariste n\'a PAS attaché sa ceinture et circule avec une charge de 800 kg levée à 2 m.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.8, in: { throttle: 1 }, cap: 'Charge levée à 2 m, vitesse ≈ 11 km/h, ceinture NON attachée…' },
          { d: 3.0, slow: 0.3, in: { throttle: 0.6, steer: 1 }, cap: 'Virage serré sans ralentir : le centre de gravité sort du triangle de stabilité.',
            every(ctx) {
              if (ctx.fl.tipping && !ctx.state.ejected) {
                ctx.state.ejected = true;
                ejectDriver(ctx);
                ctx.sfx && ctx.sfx.thud(1);
              }
            } },
          { d: 4, in: {}, cap: 'Sans ceinture, le cariste est éjecté… et le protège-conducteur retombe sur lui.', cam: { mode: 'orbit', r: 7, h: 3, speed: 0.2 } },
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
          { d: 3, intro: true, in: {}, cap: 'Même situation, bonnes pratiques : ceinture attachée, charge basse (≈ 15 cm) inclinée vers l\'arrière.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.8, in: { speed: 1.6 }, cap: 'Ceinture attachée, charge basse (≈ 15 cm) inclinée vers l\'arrière.', cam: { mode: 'follow', offset: [-4.5, 4, -6] } },
          { d: 1.2, in: { speed: 0.6 }, cap: 'On ralentit AVANT le virage…' },
          { d: 4.5, in: { speed: 0.7, steer: 1 }, cap: '… puis on tourne lentement : le chariot reste stable.' },
        ],
      },
    ],
  },
  {
    id: 'pieton',
    title: 'Piéton dans un angle mort à l\'intersection',
    icon: '🚶',
    summary: 'Sortie d\'allée rapide sans klaxonner : un piéton surgit derrière le palettier.',
    lesson: [
      'Les bouts d\'allées, les palettiers chargés et le mât créent des angles morts.',
      'À chaque intersection : ralentir, klaxonner, regarder, et établir un contact visuel avec le piéton.',
      'Le piéton a la priorité. Utiliser les allées piétonnes et les traverses prévues.',
      'Plusieurs accidents mortels au Québec impliquent un piéton non vu par le cariste.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Mauvaise pratique',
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
          { d: 4.5, intro: true, in: {}, cap: 'Situation : le chariot (à droite) va sortir de l\'allée. Un piéton (à gauche, en orange) arrive derrière le palettier chargé.' },
          { d: 2.0, in: { throttle: 1 }, cap: 'Vue du cariste : il sort de l\'allée à ≈ 11 km/h sans klaxonner…', cam: { mode: 'cab' } },
          { d: 4.0, in: { throttle: 1 }, cap: 'Le palettier chargé cache le piéton qui arrive de côté.', slowIf: (ctx) => ctx.fl.x < -3.5,
            every(ctx, dt) {
              const { fl, state } = ctx;
              const p = state.ped;
              if (state.hit) return;
              const tipX = fl.x - 1.6;
              const t = Math.max(0.15, (tipX - p.x) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3.0, Math.max(0.9, (5 - p.z) / t));
              if (fl.x < 1.5) walkTo(p, -10.2, 8, speed, dt);
            } },
          { id: 'impact', d: 4.5, in: { brake: 1 }, cap: 'Collision : le cariste n\'a vu le piéton qu\'au dernier moment.', cam: { mode: 'fixed', pos: [-14, 4, 0], look: [-10, 0.8, 5] } },
        ],
        onEvent(ctx, type, d) {
          if (type === 'pedestrian_hit' && !ctx.state.hit) {
            ctx.state.hit = true;
            ctx.world.knockPedestrian(d.ped);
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
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va sortir de l\'allée, un piéton arrive derrière le palettier.' },
          { d: 5.5, in: { speed: 1.8 }, cap: 'Approche de l\'intersection à vitesse modérée.', cam: { mode: 'follow', offset: [1.5, 3.5, -7] } },
          { d: 2.5, in: { speed: 0.6 }, cap: 'On ralentit fortement et on klaxonne avant la zone « KLAXON ».',
            at(ctx) { ctx.horn(1.0); },
            every(ctx, dt) { walkTo(ctx.state.ped, -10.2, 3.0, 1.1, dt); } },
          { d: 4.0, in: { brake: 1 }, cap: 'Le piéton entend le klaxon et s\'arrête : contact visuel, on lui cède le passage.', cam: { mode: 'fixed', pos: [-15.5, 3.5, 9.5], look: [-8, 0.8, 4] },
            every(ctx, dt) { if (ctx.time > 1.2) walkTo(ctx.state.ped, -10.2, 9.5, 1.2, dt); } },
          { d: 3.5, in: { speed: 1.0 }, cap: 'Une fois la voie libre, on repart prudemment.',
            every(ctx, dt) { walkTo(ctx.state.ped, -10.2, 11, 1.2, dt); } },
        ],
      },
    ],
  },
  {
    id: 'charge-haute',
    title: 'Freinage brusque avec charge haute',
    icon: '📦',
    summary: 'Déplacement avec la charge levée et non inclinée, puis freinage d\'urgence.',
    lesson: [
      'Une charge haute élève le centre de gravité : au freinage, elle bascule vers l\'avant.',
      'Une charge non inclinée vers l\'arrière n\'est pas retenue par le dosseret.',
      'Circuler charge basse (≈ 10–15 cm), mât incliné vers l\'arrière, et anticiper les arrêts.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Mauvaise pratique',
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
          { d: 4, intro: true, in: {}, cap: 'Situation : charge de 600 kg levée à 2,6 m, mât incliné vers l\'avant (charge non retenue par le dosseret).', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 3.0, in: { throttle: 1 }, cap: 'Le cariste roule vite avec la charge haute…' },
          { id: 'impact', d: 3.2, slow: 0.35, in: { brake: 1 }, cap: 'Freinage brusque : l\'inertie dépasse le frottement, la charge glisse sur les fourches et tombe.',
            cam: { mode: 'fixed', pos: [-14.0, 2.6, -7.5], look: [-15.8, 1.2, -14.5] } },
          { id: 'impact', d: 2.5, in: {}, cam: { mode: 'fixed', pos: [-14.0, 2.6, -7.5], look: [-15.8, 1.2, -14.5] }, cap: 'Résultat : 600 kg tombés de 2,6 m devant le chariot. Toute personne à cet endroit aurait été écrasée.' },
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
          { d: 3, intro: true, in: {}, cap: 'Même charge, bonnes pratiques : charge basse (≈ 15 cm) et mât incliné vers l\'arrière.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 3.0, in: { speed: 2.0 }, cam: { mode: 'fixed', pos: [-15, 4, -7.5], look: [-19.5, 1.2, -14.5] }, cap: 'Charge basse, mât incliné vers l\'arrière : centre de gravité bas.' },
          { d: 3.0, in: { brake: 0.5 }, cap: 'Freinage progressif et anticipé : la charge reste en place.' },
        ],
      },
    ],
  },
  {
    id: 'surcharge',
    title: 'Surcharge : basculement vers l\'avant',
    icon: '🏋️',
    summary: 'Levage d\'une charge qui dépasse la capacité nominale.',
    lesson: [
      'La capacité nominale (plaque de capacité) est donnée pour un centre de charge précis (ici 600 mm).',
      'Au-delà, le centre de gravité passe devant l\'essieu avant : les roues arrière décollent, plus de direction ni de freinage efficace.',
      'Ne jamais ajouter de contrepoids ni de personnes à l\'arrière pour « compenser ».',
    ],
    phases: [
      {
        kind: 'bad', label: 'Mauvaise pratique',
        setup(ctx) {
          base(ctx, { x: -14, z: -12, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'S1', x: 0, z: 0, mass: 2900, load: 'blocks', loadH: 0.9 });
          ctx.fl.attach(p, 0.07);
          ctx.fl.ignoreCapacity = true;
        },
        cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] },
        replayCam: { mode: 'fixed', pos: [-12.5, 2.2, -18], look: [-13, 1, -12] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Situation : palette de 2900 kg sur les fourches ; capacité du chariot : 2000 kg.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cap: 'Palette de 2900 kg ; capacité du chariot : 2000 kg.' },
          { d: 4.0, in: { lift: 1 }, cap: 'Le cariste lève quand même : le moment de la charge dépasse celui du contrepoids…', slowIf: (ctx) => ctx.fl.pitch > 0.01 },
          { d: 3.0, slow: 0.35, in: {}, cap: 'Les roues arrière décollent et le chariot bascule vers l\'avant ; la charge glisse des fourches et le chariot retombe lourdement : perte de contrôle totale.' },
        ],
      },
      {
        kind: 'good', label: 'Bonne pratique',
        setup(ctx) {
          base(ctx, { x: -14, z: -12, h: Math.PI / 2 });
          const p = ctx.world.addPallet({ id: 'S2', x: 0, z: 0, mass: 900 });
          ctx.fl.attach(p, 0.07);
        },
        cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] },
        segments: [
          { d: 3, intro: true, in: {}, cap: 'Bonne pratique : on choisit une charge dans la capacité du chariot.', cam: { mode: 'orbit', r: 8, h: 3.8 } },
          { d: 2.0, in: {}, cam: { mode: 'fixed', pos: [-12, 2.5, -5], look: [-13, 1, -12] }, cap: 'On vérifie la masse de la charge et la plaque de capacité : 900 kg ≤ 2000 kg.' },
          { d: 3.5, in: { lift: 0.6 }, cap: 'Levée progressive, chariot immobile : aucun problème de stabilité.' },
        ],
      },
    ],
  },
  {
    id: 'recul',
    title: 'Marche arrière sans regarder',
    icon: '↩️',
    summary: 'Recul rapide en regardant vers l\'avant : un travailleur passe derrière.',
    lesson: [
      'En marche arrière, toujours regarder dans le sens du déplacement (tourner la tête et le torse).',
      'L\'alarme de recul et le point bleu aident, mais ne remplacent pas la vigilance.',
      'Reculer lentement et s\'arrêter si un piéton s\'approche.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Mauvaise pratique',
        setup(ctx) {
          base(ctx, { x: 0, z: -8, h: 0 });
          const p = ctx.world.addPedestrian([[-6, -14], [-6, -14]], 0);
          p.scripted = true;
          ctx.state.ped = p;
        },
        cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
        replayCam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
        segments: [
          { d: 4, intro: true, in: {}, cap: 'Situation : le chariot va reculer. Un travailleur (en orange, à gauche) va passer derrière lui.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 1.5, in: {}, cap: 'Vue du cariste : il recule… en regardant vers l\'avant.', cam: { mode: 'cab' } },
          { d: 4.0, in: { throttle: -1 }, cap: 'Il ne voit pas le travailleur qui passe derrière le chariot.', slowIf: (ctx) => ctx.fl.z < -9.3, cam: { mode: 'fixed', pos: [7, 7, -5], look: [0, 0, -11] },
            every(ctx, dt) {
              const { fl, state } = ctx;
              if (state.hit) return;
              const rearZ = fl.z - 2.15;
              const t = Math.max(0.15, (rearZ - (-12.5)) / Math.max(0.5, Math.abs(fl.v)));
              const speed = Math.min(3, Math.max(0.9, (0 - state.ped.x) / t));
              walkTo(state.ped, 6, -12.4, speed, dt);
            } },
          { id: 'impact', d: 4.5, in: { brake: 1 }, cap: 'Impact par l\'arrière : le contrepoids pèse plusieurs tonnes.', cam: { mode: 'fixed', pos: [6, 4, -17], look: [0, 0.5, -12] } },
        ],
        onEvent(ctx, type, d) {
          if (type === 'pedestrian_hit' && !ctx.state.hit) {
            ctx.state.hit = true;
            ctx.world.knockPedestrian(d.ped);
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
          { d: 3, intro: true, in: {}, cap: 'Même situation : le chariot va reculer, un travailleur va passer derrière.', cam: { mode: 'fixed', pos: [6, 5.5, -4], look: [-2.5, 0.6, -11.5] } },
          { d: 2.0, in: {}, cap: 'Vue du cariste : il se retourne et regarde dans le sens du déplacement.', cam: { mode: 'cab', back: true } },
          { d: 2.2, in: { speed: -0.7 }, cap: 'Recul lent ; alarme de recul et point bleu actifs.', cam: { mode: 'fixed', pos: [7, 3, -16], look: [0, 0.6, -11.5] },
            every(ctx, dt) { walkTo(ctx.state.ped, -3, -13.2, 1.1, dt); } },
          { d: 3.5, in: { brake: 1 }, cap: 'Un travailleur approche : arrêt complet, on le laisse passer.',
            every(ctx, dt) { if (ctx.time > 0.8) walkTo(ctx.state.ped, 3.5, -13.2, 1.4, dt); } },
          { d: 2.5, in: { speed: -0.7 }, cap: 'Voie libre : on reprend lentement.',
            every(ctx, dt) { walkTo(ctx.state.ped, 4.5, -12.6, 1.4, dt); } },
        ],
      },
    ],
  },
  {
    id: 'remorque',
    title: 'Remorque qui part du quai',
    icon: '🚚',
    summary: 'Remorque non immobilisée : le camion démarre pendant que le chariot entre.',
    lesson: [
      'Une remorque non retenue peut partir avec le camion, ou avancer à chaque freinage du chariot : l\'espace entre le quai et la remorque s\'ouvre et le chariot y tombe.',
      'Avant d\'entrer : retenue de remorque engagée (ou roues calées) et voyant VERT au poste de quai ; niveleur bien appuyé sur le plancher de la remorque.',
      'Vérifier aussi le plancher de la remorque (état, capacité), l\'éclairage et la hauteur libre avant d\'y entrer.',
      'Plusieurs accidents graves au Québec sont survenus de cette façon : le chariot est tombé entre le quai et la remorque.',
    ],
    phases: [
      {
        kind: 'bad', label: 'Mauvaise pratique',
        setup(ctx) {
          base(ctx, { x: 21.5, z: -14.5, h: Math.PI }, { dock: { trailer: true, locked: false, leveler: 1, tractor: true } });
          const p = ctx.world.addPallet({ id: 'D7', x: 0, z: 0, mass: 700 });
          ctx.fl.attach(p, 0.15);
          ctx.fl.tilt = 4 * deg;
        },
        cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] },
        segments: [
          { d: 4.5, intro: true, in: {}, cap: 'Situation : la remorque est à quai, le camion est attelé. La retenue n\'est PAS engagée : voyant ROUGE au poste de quai.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 7, in: { speed: 0.9 }, cap: 'Le cariste entre quand même dans la remorque…', slowIf: (ctx) => ctx.fl.z < -19.2,
            cam: { mode: 'follow', offset: [1.2, 2.8, -5.5] },
            every(ctx) {
              const { fl, world, state } = ctx;
              if (fl.z < -19.0 && !state.pulled) { state.pulled = true; world.dock.pull = 1.4; }
            } },
          { d: 4, in: { speed: 0.5 }, slow: 0.4, cam: { mode: 'fixed', pos: [27, 1.4, -24.5], look: [21.5, -0.2, -19.8] }, cap: 'Le camionneur, croyant le chargement terminé, démarre : la lèvre du niveleur n\'est plus appuyée et le chariot tombe dans l\'espace.' },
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
          { d: 3, intro: true, in: {}, cap: 'Même situation, mais la retenue de remorque est engagée : voyant VERT, la remorque ne peut pas partir.', cam: { mode: 'fixed', pos: [25.5, 2.6, -13], look: [21.5, 0.6, -19.5] } },
          { d: 8.5, in: { speed: 0.9 }, cap: 'Le cariste entre lentement, fourches basses, sur le niveleur bien appuyé.', cam: { mode: 'follow', offset: [1.0, 2.8, -6] } },
          { d: 2.2, in: { lift: -0.6, tilt: -0.5 }, cap: 'Il dépose la palette au fond de la remorque.' },
          { d: 7.5, in: { speed: -0.9 }, cap: 'Il ressort en marche arrière. Le camion ne pourra partir qu\'après le relèvement du niveleur et la libération de la retenue.' },
        ],
      },
    ],
  },
];

export function updateDemoFx(ctx, dt) {
  updateEject(ctx, dt);
  updateFall(ctx, dt);
}
