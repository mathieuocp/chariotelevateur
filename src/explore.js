import { icon } from './icons.js';
import * as THREE from 'three';
import { PARTS, PART_CATS, INTRO, CATALOG_HINT } from './parts.js';
import { CAT_ILLUS as CAT_ART } from './illustrations.js';   // dessins des catégories (style des vignettes Sécurité)

import { partVoice, touchVoice } from './course.js';
import { SPEC, LEVER_REST, LEVER_TRAVEL } from './forklift.js';
import { clamp } from './geom.js';
import { freeRect, applyFreeRect, viewTangents, objectPoints, frameView, bestView, yawCandidates, orbitPosition, CameraMove } from './cadrage.js';

// texte d'une fiche : échappé, **mots clés** en gras
const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

// ---------------------------------------------------------------------------
// Mode « Découvrir le chariot » : présentation 3D pièce par pièce.
// ---------------------------------------------------------------------------

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const deg = Math.PI / 180;
const POSE = { x: -4, z: -11, h: 0.5 };
// Arrière-plan sombre pendant l'exploration : le chariot jaune ressort mieux que sur l'entrepôt clair
const XP_BG = 0xf6f5f1;   // papier : le chariot est présenté comme sur une page de manuel
const XP_BG_NUIT = 0x1a2029;   // apparence Nuit : fond foncé (app/theme-nuit.css)
const HL_COLOR = 0xffb000;
// Durée de l'animation de chaque pièce : 2 cycles à l'arrivée sur la pièce, puis arrêt (pour la revoir : pièce suivante, puis précédente)
const ANIM_DUR = {
  lift: 12.4, tilt: 4 * Math.PI / 1.1, steer: 4 * Math.PI, horn: 3.6, belt: 6, key: 6,
  'pedal-acc': 2 * Math.PI, 'pedal-brake': 2 * Math.PI, 'pedal-inch': 2 * Math.PI, dir: 9.6, park: 6,
  'lever-lift': 12.4, 'lever-tilt': 4 * Math.PI / 1.1, 'lever-aux': 4 * Math.PI / 0.9, spread: 4 * Math.PI / 0.9,
  beacon: 5, spot: 5, alarm: 3.6,
};

// Transparence des pièces qui cachent la pièce étudiée : seulement en vue rapprochée
// (hystérésis pour ne pas clignoter à la limite), avec un fondu progressif.
const OCC_ON = 3.0, OCC_OFF = 3.5;   // distance caméra → pièce (m)
const FADE_A = 0.14;                 // opacité d'une pièce estompée
const FADE_SPEED = 4;                // vitesse du fondu (1/s)

function fade(o) {
  if (o.userData.fadeOrig) return;
  const mt = o.material;
  o.userData.fadeOrig = { opacity: mt.opacity, transparent: mt.transparent, depthWrite: mt.depthWrite };
  o.userData.fadeK = 0;              // 0 = opaque, 1 = estompée
  mt.transparent = true; mt.depthWrite = false; mt.needsUpdate = true;
}
function unfade(o) {
  const f = o.userData.fadeOrig;
  if (!f) return;
  Object.assign(o.material, f);
  o.material.needsUpdate = true;
  delete o.userData.fadeOrig;
  delete o.userData.fadeK;
}
// avance le fondu ; retourne true quand une pièce qui s'éclaircit est redevenue opaque
function stepFade(o, target, dt) {
  const f = o.userData.fadeOrig;
  if (!f) return target === 0;
  const k = o.userData.fadeK + Math.sign(target - o.userData.fadeK) * Math.min(Math.abs(target - o.userData.fadeK), FADE_SPEED * dt);
  o.userData.fadeK = k;
  o.material.opacity = f.opacity + (Math.min(f.opacity, FADE_A) - f.opacity) * k;
  if (target === 0 && k <= 0) { unfade(o); return true; }
  return false;
}

// Cycle de levée pour les animations : monte jusqu'en haut, pause, redescend par paliers (pause à chaque
// palier), pause au sol, puis recommence. dir : +1 en montée, -1 en descente, 0 à l'arrêt (position du levier).
const LIFT_KEYS = [[0, 0], [3.2, 1], [5.2, 1], [6.4, 0.66], [7.4, 0.66], [8.6, 0.33], [9.6, 0.33], [10.8, 0], [12.4, 0]];
function liftCycle(t, top) {
  const T = LIFT_KEYS[LIFT_KEYS.length - 1][0], u = t % T;
  for (let k = 1; k < LIFT_KEYS.length; k++) {
    const [t0, a] = LIFT_KEYS[k - 1], [t1, b] = LIFT_KEYS[k];
    if (u <= t1) {
      const x = (u - t0) / (t1 - t0), e = x * x * (3 - 2 * x);
      return { y: top * (a + (b - a) * e), dir: Math.sign(b - a) };
    }
  }
  return { y: 0, dir: 0 };
}

// ---------------------------------------------------------------------------
// Vue de chaque pièce « comme un humain la regarde » (voir src/cadrage.js) :
//  - out : pièce vue de l'extérieur. Angle d'approche en degrés autour du chariot (0 = devant, 90 = côté
//    gauche du conducteur, 180 = arrière, -90 = côté droit), h = hauteur des yeux (1,6 m debout ;
//    plus haut pour les pièces hautes), ou pitch = angle au-dessus de l'horizon (degrés).
//  - cab : pièce vue de l'intérieur du poste de conduite. Positions des yeux essayées dans l'ordre
//    (EYES, repère du chariot) ; on garde la première d'où la pièce n'est pas cachée.
//  - fill : part de la zone 3D visible occupée par la pièce (petite pièce ≈ 0,45, grosse ≈ 0,6).
//  - need : part de la pièce qui doit être vue sans obstacle (défaut 0,75 ; moins pour une paire de roues).
// ---------------------------------------------------------------------------
const EYES = {
  eye: [0, 2.0, -0.95],       // conducteur assis
  shL: [0.2, 2.06, -1.15],    // derrière l'épaule gauche
  shR: [-0.2, 2.06, -1.15],   // derrière l'épaule droite
  leanL: [0.15, 1.85, -0.7],  // penché en avant, à gauche
  leanR: [-0.12, 1.9, -0.7],  // penché en avant, à droite
  door: [0.78, 1.95, -0.3],   // debout sur le marchepied, à l'entrée du poste
  doorHigh: [0.72, 2.1, -0.4],
};
const PEDALS = { cab: ['door', 'leanL', 'eye'], fill: 0.45 };
const LEVERS = { cab: ['shR', 'eye', 'leanR'], fill: 0.5 };
// leviers hydrauliques (demande 164) : vue de l'extérieur, derrière l'épaule droite du cariste, un peu en hauteur ;
// le cadre réunit le levier et ce qu'il fait bouger (mât et fourches, ou fourches et positionneur)
const LEVER_FX = (withParts, fill) => ({ out: 300, pitch: 35, fill, with: withParts, need: 0.2 });
const SHOW = {
  chassis: { out: 35, h: 2.6, fill: 0.5 },
  contrepoids: { out: 200, h: 1.7 },
  capot: { out: 150, h: 2.5 },
  propane: { out: 200, h: 2.2 },
  'roues-av': { out: 60, h: 1.3, fill: 0.55, need: 0.3 },
  'roues-ar': { out: 140, h: 1.0, fill: 0.5, need: 0.1 },
  mat: { out: 25, h: 2.4, fill: 0.62, need: 0.4 },
  'verin-levee': { out: 15, h: 2.0, fill: 0.55 },
  chaines: { out: 20, h: 2.0, fill: 0.55 },
  'verins-incl': { cab: ['door', 'doorHigh'], fill: 0.45 },
  tablier: { out: 15, h: 1.5 },
  dosseret: { out: 20, h: 1.7 },
  positionneur: { out: 25, h: 1.7, fill: 0.55 },
  fourches: { out: 35, h: 1.6, fill: 0.55 },
  protege: { out: 45, h: 3.2, fill: 0.6 },
  marchepied: { out: 100, h: 1.6 },
  siege: { cab: ['door', 'doorHigh'] },
  ceinture: { cab: ['door', 'doorHigh'] },
  volant: { cab: ['eye', 'shL', 'shR'] },
  klaxon: { cab: ['eye', 'shL', 'shR'], fill: 0.45 },
  tableau: { cab: ['eye', 'shR', 'shL'], fill: 0.6 },
  plaque: { cab: ['eye', 'shL', 'door'] },
  cle: { cab: ['shR', 'eye', 'leanR'], fill: 0.35 },
  'pedale-acc': PEDALS, 'pedale-frein': PEDALS, 'pedale-approche': PEDALS,
  inverseur: { cab: ['eye', 'shL', 'shR'], fill: 0.45 },
  'frein-park': { cab: ['shL', 'eye', 'door'] },
  'levier-levee': LEVER_FX(['tablier', 'fourches'], 0.75), 'levier-incl': LEVER_FX(['tablier', 'fourches'], 0.58), 'levier-aux': LEVER_FX(['positionneur', 'fourches'], 0.88),
  gyrophare: { out: 200, h: 3.0, fill: 0.35 },
  feux: { out: 30, h: 2.4, fill: 0.62, need: 0.4 },
  alarme: { out: 160, h: 2.1, fill: 0.3 },
  extincteur: { out: 250, h: 1.9, fill: 0.35 },
  'point-bleu': { out: 100, pitch: 40, fill: 0.7 },
};
// vues du chariot entier (vue d'ensemble = isométrique : trois quarts avant, un peu plongeante)
const WHOLE = { iso: [35, 16], cote: [90, 6], face: [0, 8], arriere: [180, 10] };
const WHOLE_FILL = 0.95;   // chariot entier : il remplit le cadre (les pointes des fourches peuvent en sortir un peu)
const FOV = 50;
const areaKey = (A) => [A.W, A.H, A.rect.l, A.rect.t, A.rect.w, A.rect.h].map(Math.round).join(',');

const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = 0;
    this.t = 0;
    // état de la caméra affiché (cam) et but (goal) ; app.orbit = angles et distance voulus (souris, doigts)
    this.cam = { target: new THREE.Vector3(), yaw: 0, pitch: 0.4, dist: 5 };
    this.move = new CameraMove();
    this.goal = null;
    this.lim = null;
    // Mise en évidence de la pièce : contour lumineux autour de sa silhouette + teinte qui brille
    this.hl = null;
    this.hlVisible = false;
    // pièces déjà consultées (cochées dans la liste, mémorisé sur ce poste)
    this.seen = new Set((app.store && app.store.get('partsSeen', [])) || []);
    this.buildList();
    this.ray = new THREE.Raycaster();
    this.ray.params.Line.threshold = 0.01;
  }

  // Liste des pièces : mode d'emploi en 3 étapes, filtre « ★ Pièces clés / Toutes » (on commence par
  // les pièces clés), une section par catégorie avec son compte, une coche sur chaque pièce vue.
  buildList() {
    const nKey = PARTS.filter((p) => p.key).length;
    // numéro de référence de chaque pièce dans le catalogue (ordre des catégories, puis de la liste)
    this.ref = new Map();
    let rn = 0;
    for (const cat of PART_CATS) PARTS.forEach((p, i) => { if (p.cat === cat) this.ref.set(i, String(++rn).padStart(2, '0')); });
    this.filter = this.filter || (this.app.store && this.app.store.get('partsFilter', 'key')) || 'key';
    let html = `<div class="xp-guide">
      <p class="xp-goal"></p>
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>clés</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le chariot.</li><li>Lisez ensuite sa <b>fonction</b> et sa <b>bonne pratique</b>.</li></ol>
      <span class="req" data-req="discover" hidden></span></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Pièces clés <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    for (const cat of PART_CATS) {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.cat === cat);
      html += `<section class="xp-sec${items.some(([p]) => p.key) ? ' has-key' : ''}" data-cat="${esc(cat)}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      // ★ : pièce clé (à connaître absolument ; le quiz des pièces porte sur elles)
      for (const [p, i] of items) html += `<button class="xp-item${p.key ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.key ? '<span class="star" title="Pièce clé">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.name)}</span><span class="xp-ck" aria-label="vue">${icon('check')}</span></button>`;
      html += '</section>';
    }
    $('#xp-list').innerHTML = html;
    document.querySelectorAll('#xp-view [data-view]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.setView(b.dataset.view); }));
    $('#xp-list').addEventListener('click', (e) => {
      const f = e.target.closest('[data-filter]');
      if (f) { this.setFilter(f.dataset.filter); return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.hush(); }
    });
    this.setFilter(this.filter, true);
    this.buildTop();
  }

  // Catalogue : barre du haut. Rangée 1 : une tuile par catégorie (dessin, nom, pièces vues), la catégorie
  // choisie soulignée en bleu ; à droite, progression, filtre « Pièces clés / Toutes » et remise à zéro.
  // Rangée 2 : les pièces de la catégorie, côte à côte ; cliquer sur un nom montre la pièce.
  buildTop() {
    const top = $('#xp-top');
    if (!top) return;
    const nKey = PARTS.filter((p) => p.key).length;
    top.querySelector('.xt-cats').innerHTML = PART_CATS.map((c, k) => `<button class="xt-cat" role="tab" data-cat="${k}"><span class="xt-pic">${CAT_ART[k] || ''}</span><span class="xt-word">${esc(c)}</span><span class="xt-n"></span></button>`).join('')
      + `<button class="xt-cat xt-qz" data-act="xq-start" title="Quiz : une pièce s'allume, choisissez son nom parmi 4 noms"><span class="xt-pic"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="xt-word">Quiz</span></button>`;
    // option « toutes les pièces » (par défaut : les pièces clés) : en bas à gauche, dans le bandeau du bas
    top.querySelector('.xt-side')?.remove();
    const side = document.createElement('div');
    side.className = 'xt-side';
    side.innerHTML = `<label class="xt-all"><input type="checkbox" id="xt-all"${this.filter === 'all' ? ' checked' : ''}><span>Afficher toutes les pièces</span><small>(${PARTS.length} au lieu de ${nKey} pièces clés)</small></label>`;
    side.querySelector('input').addEventListener('change', (e) => this.setFilter(e.target.checked ? 'all' : 'key'));
    this.sideEl = side;
    top.addEventListener('click', (e) => {
      const f = e.target.closest('[data-filter]');
      if (f) { this.setFilter(f.dataset.filter); return; }
      const c = e.target.closest('[data-cat]');
      if (c) { const o = this.order().filter((i) => PARTS[i].cat === PART_CATS[+c.dataset.cat]); if (o.length) { this.select(o[0]); this.hush(); } else { this.topCat = +c.dataset.cat; this.syncTop(); } return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.hush(); }
    });
    this.syncTop();
  }

  syncTop() {
    const top = $('#xp-top');
    if (!top) return;
    const cur = this.idx >= 0 ? PART_CATS.indexOf(PARTS[this.idx].cat) : (this.topCat ?? 0);
    this.topCat = cur;
    top.querySelectorAll('.xt-cat[data-cat]').forEach((b) => {
      const k = +b.dataset.cat, items = PARTS.filter((p) => p.cat === PART_CATS[k] && (this.filter !== 'key' || p.key));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      b.classList.toggle('on', k === cur);
      b.setAttribute('aria-selected', String(k === cur));
      b.classList.toggle('done', n === items.length && n > 0);
      b.querySelector('.xt-n').textContent = `${n} / ${items.length}`;
    });
    const list = PARTS.map((p, i) => [p, i]).filter(([p]) => p.cat === PART_CATS[cur] && (this.filter !== 'key' || p.key));
    top.querySelector('.xt-parts').innerHTML = list.map(([p, i]) => `<button class="xt-part${i === this.idx ? ' on' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}" aria-pressed="${i === this.idx}">${p.key ? '<span class="star" title="Pièce clé">★</span>' : ''}<span class="xp-ref">${this.ref.get(i)}</span>${esc(p.name)}<span class="xp-ck" aria-hidden="true">${icon('check')}</span></button>`).join('')
      + `<span class="xt-quiz"><button data-act="xq-start" title="Une pièce s'allume. Choisissez son nom parmi 4 noms.">${icon('help')} Quiz : nommer la pièce</button><button data-act="xq-touch" title="Le nom de la pièce s'affiche. Touchez la pièce sur le chariot.">${icon('target')} Quiz 3D : trouver la pièce</button></span>`;
    const key = PARTS.filter((p) => p.key), seenKey = key.filter((p) => this.seen.has(p.id)).length;
    const t = $('#xt-prog-txt'), bar = $('#xt-bar');
    if (t) t.innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> pièces clés vues<br>${this.seen.size} / ${PARTS.length} pièces en tout`;
    if (bar) bar.style.width = `${(seenKey / key.length) * 100}%`;
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent && this.app.store) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    document.querySelectorAll('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const all = document.getElementById('xt-all');
    if (all) all.checked = f === 'all';
    // pièce affichée masquée par le filtre : on passe à la première pièce visible
    if (!silent && this.order().indexOf(this.idx) < 0) this.select(this.order()[0]);
    this.syncProgress();
  }

  // ordre de parcours (Précédente / Suivante) : celui de la liste, selon le filtre
  order() {
    const out = [];
    for (const cat of PART_CATS) PARTS.forEach((p, i) => { if (p.cat === cat && (this.filter !== 'key' || p.key)) out.push(i); });
    return out;
  }

  step(d) {
    const o = this.order(), k = o.indexOf(this.idx);
    this.select(k < 0 ? (d > 0 ? o[0] : o[o.length - 1]) : o[((k + d) % o.length + o.length) % o.length]);
    this.hush();
  }

  syncProgress() {
    const key = PARTS.filter((p) => p.key), seenKey = key.filter((p) => this.seen.has(p.id)).length;
    const t = $('#xp-prog-txt'), bar = $('#xp-bar');
    if (t) t.innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> pièces clés vues<br>${this.seen.size} / ${PARTS.length} pièces en tout`;
    if (bar) bar.style.width = `${(seenKey / key.length) * 100}%`;
    document.querySelectorAll('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.cat === sec.dataset.cat && (this.filter !== 'key' || p.key));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      if (el) { el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0); }
    });
    const o = this.order(), k = o.indexOf(this.idx);
    const c = $('#xp-count');
    if (c) c.textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
    this.syncTop();
  }

  start(partId, quiz = false) {
    if (this.app.ensure3D) this.app.ensure3D();
    const app = this.app, fl = app.fl;
    this.quiz = null;
    document.body.classList.toggle('xp-quiz', quiz);
    this.returnTab = quiz ? 'discover' : (this.app.currentTab || 'home');
    app.mode = 'explore';
    app.world.clearExercise();
    fl.reset(POSE);
    fl.controlsOverride = true;
    app.showScreen(null);
    app.input.enabled = false;
    $('#hud').classList.add('hidden');
    $('#explore').classList.remove('hidden');
    this.hlVisible = true;
    this.isolateMaterials(true);
    const sc = app.scene;
    if (!this.savedBg) this.savedBg = { bg: sc.background, fog: sc.fog };
    sc.background = new THREE.Color(document.body.classList.contains('theme-nuit') ? XP_BG_NUIT : XP_BG);
    sc.fog = null;
    // Chariot seul, comme une illustration de manuel : ni décor, ni plateau ; seulement une ombre légère au sol
    // Déjà ouvert (quiz des pièces lancé depuis la vue 3D, retour de section) : garder la liste d'origine,
    // sinon le décor déjà caché ne serait jamais réaffiché à la sortie (entrepôt vide en conduite).
    if (!this.hiddenWorld) this.hiddenWorld = [app.world.root, app.world.exGroup].filter((g) => g && g.visible);
    for (const g of this.hiddenWorld) g.visible = false;
    if (!this.stage) {
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.14 }));
      shadow.rotation.x = -Math.PI / 2;
      shadow.receiveShadow = true;
      this.stage = new THREE.Group();
      this.stage.add(shadow);
      app.scene.add(this.stage);
    }
    this.stage.position.set(POSE.x, 0.001, POSE.z);
    this.stage.visible = true;
    this.snap = true;
    // sans pièce demandée : vue d'ensemble du chariot, de face, aucune pièce choisie
    if (!partId && !quiz) { this.overview(); return; }
    let i = Math.max(0, PARTS.findIndex((p) => p.id === partId));
    // filtre « pièces clés » : on commence par la première pièce clé
    if (!quiz && this.filter === 'key' && !PARTS[i].key) i = this.order()[0];
    this.select(i);
  }

  exit(tab = null) {
    const app = this.app;
    app.closeQuizInvite();
    document.body.classList.remove('xp-quiz');
    this.quiz = null;
    $('#xp-label').style.display = '';
    $('#explore').classList.add('hidden');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    this.hlVisible = false;
    this.setHighlight(null);
    this.isolateMaterials(false);
    if (this.savedBg) { app.scene.background = this.savedBg.bg; app.scene.fog = this.savedBg.fog; this.savedBg = null; }
    for (const g of this.hiddenWorld || []) g.visible = true;
    this.hiddenWorld = null;
    if (this.stage) this.stage.visible = false;
    app.camera.clearViewOffset();
    app.camera.updateProjectionMatrix();
    app.fl.controlsOverride = false;
    app.mode = 'menu';
    app.resetIdle();
    app.showScreen('#menu');
    app.selectTab(tab || this.returnTab || 'home');
  }

  // Matériaux propres à chaque pièce pendant l'exploration (pour pouvoir rendre
  // transparentes celles qui cachent la pièce étudiée), restaurés à la sortie.
  isolateMaterials(on) {
    if (this.faded) for (const o of this.faded) unfade(o);   // avant de rendre les matériaux d'origine
    this.app.fl.root.traverse((o) => {
      if (!o.isMesh) return;
      if (on && !o.userData.origMat) { o.userData.origMat = o.material; o.material = o.material.clone(); }
      else if (!on && o.userData.origMat) { o.material.dispose(); o.material = o.userData.origMat; delete o.userData.origMat; }
    });
    this.faded = new Set();
    this.sticky = null; this.stickyIdx = -1;   // pièces estompées pour la fiche : remises à zéro
    this.fadeHit = new Map();   // pièce → instant où elle a caché la pièce étudiée pour la dernière fois
    this.occNear = false;
  }

  // Met en évidence les maillages d'une pièce (id) ; null = retire la mise en évidence
  setHighlight(id) {
    if (this.hl) {
      for (const { mesh, emissive, intensity } of this.hl.meshes) { mesh.material.emissive.copy(emissive); mesh.material.emissiveIntensity = intensity; }
      for (const l of this.hl.lines) { l.parent.remove(l); l.material.dispose(); }
      this.hl = null;
    }
    if (this.arrow) { this.arrow.parent.remove(this.arrow); this.arrow = null; }
    if (!id) return;
    const hl = { id, meshes: [], lines: [] };
    const meshes = [];
    for (const obj of this.app.fl.partObjs[id] || []) obj.traverse((o) => { if (o.isMesh) meshes.push(o); });
    for (const o of meshes) {
      if (o.material.emissive) hl.meshes.push({ mesh: o, emissive: o.material.emissive.clone(), intensity: o.material.emissiveIntensity });
        // contour : copie de la pièce, un peu gonflée, dont on ne voit que le bord (faces arrière)
        const g = o.geometry;
        if (!g.boundingBox) g.computeBoundingBox();
        const shell = new THREE.Mesh(g, outlineMaterial(g.boundingBox.getCenter(new THREE.Vector3())));
        shell.raycast = () => {};
        shell.userData.noFrame = true;
        o.add(shell);
        hl.lines.push(shell);
    }
    this.hl = hl;
    if (this.quiz && !this.quiz.touch) this.addArrow(id);
  }

  // Flèche jaune au-dessus de la pièce à identifier (quiz) : toujours visible, elle monte et descend
  addArrow(id) {
    const box = new THREE.Box3();
    for (const obj of this.app.fl.partObjs[id] || []) box.expandByObject(obj);
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
    const mat = new THREE.MeshBasicMaterial({ color: HL_COLOR, depthTest: false, transparent: true, opacity: 0.95 });
    const edge = new THREE.MeshBasicMaterial({ color: 0x16191c, depthTest: false, transparent: true, opacity: 0.9 });
    const g = new THREE.Group();
    const s = 1;   // taille réelle réglée à chaque image selon la distance de la caméra
    const head = new THREE.Mesh(new THREE.ConeGeometry(s * 0.55, s * 0.9, 20), mat);
    head.rotation.x = Math.PI; head.position.y = s * 0.45;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.18, s * 0.18, s * 1.1, 14), mat);
    shaft.position.y = s * 0.9 + s * 0.55;
    const ring = new THREE.Mesh(new THREE.ConeGeometry(s * 0.62, s * 1.0, 20), edge);
    ring.rotation.x = Math.PI; ring.position.y = s * 0.45; ring.scale.set(1, 1, 1);
    for (const m of [ring, head, shaft]) { m.renderOrder = 1000; m.raycast = () => {}; m.userData.noFrame = true; g.add(m); }
    ring.renderOrder = 999;
    g.position.set(c.x, box.max.y + 0.03, c.z);
    g.userData.y0 = g.position.y;
    this.app.scene.add(g);
    this.arrow = g;
  }

  // Teinte : 2 pulsations à la sélection, puis une lueur fixe et discrète
  updateHighlight() {
    if (!this.hl) return;
    const t = (performance.now() - this.hlT0) / 1000;
    // quiz : la pièce à identifier pulse tant que la question n'est pas répondue (bien visible de loin)
    const quizPulse = this.quiz && !this.quiz.touch && !this.quiz.answered;
    const k = quizPulse ? 0.35 + 0.5 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 1.1))
      : t < 1.6 ? 0.12 + 0.5 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 0.8)) : 0.22;
    if (this.arrow) {
      // même taille apparente de près comme de loin (≈ 4 % de la distance), posée au-dessus de la pièce
      const a = this.arrow, sc = THREE.MathUtils.clamp(this.app.camera.position.distanceTo(a.position) * 0.04, 0.04, 0.35);
      a.scale.setScalar(sc);
      a.position.y = a.userData.y0 + sc * 0.35 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 1.1));
    }
    for (const { mesh } of this.hl.meshes) { mesh.material.emissive.setHex(HL_COLOR); mesh.material.emissiveIntensity = k; }
    // épaisseur du contour : à peu près constante à l'écran (≈ 0,5 % de la distance de la caméra)
    const camPos = this.app.camera.position, wp = new THREE.Vector3(), ws = new THREE.Vector3();
    for (const l of this.hl.lines) {
      l.visible = this.hlVisible;
      if (!l.visible) continue;
      l.parent.getWorldPosition(wp); l.parent.getWorldScale(ws);
      const u = l.material.uniforms;
      u.w.value = camPos.distanceTo(wp) * 0.006 / Math.max(1e-3, Math.max(ws.x, ws.y, ws.z));
      u.a.value = 0.65 + 0.35 * Math.min(1, k / 0.6);
    }
  }

  // Rend semi-transparentes les pièces situées entre la caméra et la pièce étudiée.
  // Une pièce estompée le reste tant que la vue (sélection, angle, distance) ne change pas :
  // l'animation seule (fourches qui montent…) ne la fait pas clignoter.
  updateOcclusion(dt = 0.016) {
    const fl = this.app.fl, cam = this.app.camera, o = this.app.orbit;
    if (this.idx < 0) { for (const f of this.faded) if (stepFade(f, 0, dt)) this.faded.delete(f); return; }
    const id = PARTS[this.idx].id;
    const now = performance.now() / 1000;
    // Une pièce estompée pour la pièce étudiée reste estompée pendant toute la fiche (même quand
    // l'animation déplace la pièce ou recadre la vue) : pas de clignotement. Elle redevient opaque à la
    // fiche suivante, ou si l'apprenant tourne la vue lui-même.
    if (this.idx !== this.stickyIdx || !this.sticky) { this.sticky = new Set(); this.stickyIdx = this.idx; }
    if (this.userMoved()) this.sticky.clear();
    const relax = () => { for (const f of this.faded) if (stepFade(f, this.sticky.has(f) ? 1 : 0, dt) && !this.sticky.has(f)) this.faded.delete(f); };
    const viewKey = `${this.idx}|${o.yaw.toFixed(2)}|${o.pitch.toFixed(2)}|${o.dist.toFixed(2)}`;
    if (viewKey !== this.viewKey) {
      if (this.idx !== this.occIdx) { this.occIdx = this.idx; this.occNear = false; }   // nouvelle pièce : on repart du seuil
      this.viewKey = viewKey; this.viewChangedT = now;
    }
    const targets = [];
    const b = this.lastBox;
    // vue choisie sans obstacle (lancer de rayon au cadrage) : rien à estomper, sauf si l'utilisateur tourne
    if (this.goal && this.goal.seen >= 0.6 && !this.userMoved()) { relax(); return; }
    const d = o.dist;   // distance visée (pas l'interpolée, qui hérite de la pièce précédente)
    this.occNear = this.occNear ? d < OCC_OFF : d < OCC_ON;
    const sz = b ? b.getSize(new THREE.Vector3()) : null;
    // vue éloignée, ou grosse pièce (châssis, mât…) déjà bien visible : pas de transparence
    if (!b || !this.occNear || sz.x * sz.y * sz.z > 0.9) { relax(); return; }
    // Points visés : le centre de chaque morceau réel de la pièce (marche, poignée, supports…),
    // pas des points de la boîte englobante qui peuvent tomber dans le vide ou dans le châssis
    for (const obj of fl.partObjs[id] || []) {
      obj.traverse((m) => {
        if (m.isMesh && m.visible && targets.length < 16) targets.push(new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()));
      });
    }
    if (!targets.length) targets.push(b.getCenter(new THREE.Vector3()));
    // Une pièce devient transparente seulement si elle cache au moins la moitié de ces points :
    // elle masque vraiment la pièce étudiée (et pas seulement un coin)
    const counts = new Map();
    for (const t of targets) {
      const dir = t.clone().sub(cam.position);
      const dist = dir.length();
      this.ray.set(cam.position, dir.normalize());
      this.ray.far = dist - 0.02;
      const seen = new Set();
      for (const h of this.ray.intersectObject(fl.root, true)) {
        const o = h.object;
        if (!o.isMesh || !o.visible || o.userData.part === id || seen.has(o)) continue;
        seen.add(o);
        counts.set(o, (counts.get(o) || 0) + 1);
      }
    }
    const need = Math.max(1, Math.ceil(targets.length / 2));
    const hit = new Set([...counts].filter(([, n]) => n >= need).map(([m]) => m));
    this.ray.far = Infinity;
    for (const m of hit) { this.fadeHit.set(m, now); this.sticky.add(m); if (!this.faded.has(m)) { fade(m); this.faded.add(m); } }
    for (const m of this.faded) {
      const last = this.fadeHit.get(m) ?? -1;
      // ne redevient opaque que si la vue a changé depuis qu'elle cachait la pièce
      const release = !hit.has(m) && !this.sticky.has(m) && this.viewChangedT > last && now - last > 0.4;
      if (stepFade(m, release ? 0 : 1, dt)) { this.faded.delete(m); this.fadeHit.delete(m); }
    }
  }

  restPose() {
    const fl = this.app.fl;
    fl.forkY = 0; fl.tilt = 0; fl.steer = 0; fl.engineOn = false; fl.horn = false;
    fl.belt = false; fl.showSpots = false; fl.lifting = 0;
    for (const p of Object.values(fl.pedals)) p.rotation.x = 0;
    for (const l of fl.levers) l.rotation.x = LEVER_REST;
    fl.dirLever.rotation.y = 0;
    fl.parkLever.rotation.x = -0.5;
    fl.key.rotation.y = 0;
  }

  // Catalogue (grand écran) : fiche technique à côté du chariot encadré, plutôt que la fiche dans la liste
  catalog() {
    return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000;
  }

  // Angle de vue du catalogue : gros plan sur la pièce (angle conseillé) ou chariot entier
  setView(mode) {
    const fl = this.app.fl, o = this.app.orbit, p = PARTS[this.idx];
    if (mode === 'proche' && !p) mode = 'iso';
    this.viewMode = mode;
    this.reframe(true);
    document.querySelectorAll('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === mode));
  }

  // Disposition du catalogue : index des pièces | fiche + chariot encadré, sécurité en bas sur toute la largeur
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    const was = this.wasCatalog;
    this.wasCatalog = on;
    if (!on) {
      // fenêtre réduite sous 1000 px (ou quiz) : on retire la disposition du catalogue (positions en ligne)
      // et on refait la fiche de la pièce dans la liste
      this.placeHead();
      if (was) {
        ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot', '#xp-top'].forEach((sel) => { const e = $(sel); if (e) ['left', 'top', 'width', 'height'].forEach((k) => e.style.removeProperty(k)); });
        this.layoutKey = null;
        if (this.app.mode === 'explore' && !this.quiz) { if (this.idx >= 0) this.select(this.idx); else this.syncProgress(); }
      }
      return;
    }
    if (was === false && !this.quiz) requestAnimationFrame(() => { if (this.idx >= 0) this.select(this.idx); else { this.setView('iso'); this.fillSheet(); this.syncProgress(); } });
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const k = this.app.uiScale || 1;
    const key = `${W}x${H}x${navR}x${k}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    // mêmes marges que les autres pages (menu-main : 48 px à gauche et à droite, 22 px en haut, 18 px en bas,
    // × taille du texte) : le titre est au même endroit quand on change de page
    const mx = Math.round(48 * k), mt = Math.round(22 * k), mb = Math.round(18 * k);
    const x1 = navR + mx, rest = W - x1 - mx;
    const put = (sel, l, t, w, h) => { const e = $(sel); if (e) Object.assign(e.style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` }); };
    // barre du haut : agrandie avec le texte (zoom), donc placée en unités de la page agrandie
    // en-tête de la section (numéro, titre, objectif), puis la barre des catégories
    const head = $('#xp-head');
    head.classList.toggle('one-line', H / k < 600);   // fenêtre basse : titre et objectif sur une ligne
    Object.assign(head.style, { left: `${x1 / k}px`, top: `${mt / k}px`, width: `${rest / k}px` });
    const headH = Math.round(head.getBoundingClientRect().height);
    const top = $('#xp-top');
    Object.assign(top.style, { left: `${x1 / k}px`, top: `${(mt + headH + g) / k}px`, width: `${rest / k}px`, height: 'auto' });
    const barH = Math.round(top.getBoundingClientRect().height);
    const y1 = mt + headH + g + g + barH, avail = H - y1 - mb;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, upH = Math.round((avail - g) * 0.68);
    put('#xp-sheet', x1, y1, sheetW, upH);
    put('#xp-view', x1 + sheetW + g, y1, viewW, upH);
    put('#xp-foot', x1, y1 + upH + g, rest, avail - upH - g);
    requestAnimationFrame(() => this.fitSheet());
    if (document.fonts) document.fonts.ready.then(() => this.fitSheet());
  }

  // Hors catalogue (téléphone, fenêtre étroite) : l'en-tête de la section en haut de la zone 3D, à gauche
  // du panneau des pièces quand celui-ci est à droite
  placeHead() {
    const head = $('#xp-head');
    if (!head) return;
    const k = this.app.uiScale || 1, W = window.innerWidth;
    const nav = $('#side-nav'), nr = nav && nav.offsetParent !== null ? nav.getBoundingClientRect() : null;
    const l = nr && nr.height > window.innerHeight * 0.5 ? Math.round(nr.right) : 0;
    const R = $('#xp-right'), rr = R && R.offsetParent !== null ? R.getBoundingClientRect() : null;
    const r = rr && rr.left > W * 0.4 && rr.top < window.innerHeight * 0.5 ? Math.round(rr.left) : W;
    const t = nr && nr.height <= window.innerHeight * 0.5 && nr.top < 4 ? Math.round(nr.bottom) : 0;
    head.classList.remove('one-line');
    Object.assign(head.style, { left: `${l / k}px`, top: `${t / k}px`, width: `${Math.max(120, r - l) / k}px` });
  }

  // Fiche technique de la pièce (ou présentation du chariot) et bandeau « Bonne pratique »
  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    if (!sh || !ft) return;
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><div class="xs-pn"><button data-act="xp-prev" aria-label="Pièce précédente">${icon('back')} Précédente</button><span>${esc($('#xp-count') ? $('#xp-count').textContent : '')}</span><button data-act="xp-next" class="primary" aria-label="Pièce suivante">Suivante ${icon('forward')}</button></div>
</div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le chariot élévateur à contrepoids</h2>${INTRO.slice(0, 3).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${INTRO.slice(3).map((t) => `<p>${md(t)}</p>`).join('')}<p>${md(CATALOG_HINT)}</p></div>${nav}</div>`;
      this.placeSide();
      this.fitSheet();
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(p.cat)}${p.key ? ' · <span class="star">★</span> Pièce clé' : ''}</div>
      <h2>${esc(p.name)}</h2>
      <h4>Fonction</h4><p>${md(p.desc)}</p>`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>Bonne pratique</h4><p>${md(p.safety)}</p></div>${nav}</div>`;
    this.placeSide();
    this.fitSheet();
  }

  // Résultats (pièces vues) et filtre « Pièces clés / Toutes » : premier bloc du bandeau du bas
  placeSide() {
    const row = $('#xp-foot .xs-row');
    if (row && this.sideEl) row.prepend(this.sideEl);
  }

  // Fiche et bandeau du bas : tout le texte visible, sans ascenseur (le texte réduit juste assez, au plus
  // jusqu'à 65 % de sa taille de lecture)
  fitSheet() {
    if (!document.body.classList.contains('xp-catalog')) return;
    for (const el of [$('#xp-sheet'), $('#xp-foot')]) {
      if (!el) continue;
      el.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize);
      // dépasse : le bas du texte (blocs de texte, même dans une colonne intérieure) passe sous le cadre
      const over = () => {
        if (el.scrollHeight > el.clientHeight + 1) return true;
        const lim = el.getBoundingClientRect().bottom - parseFloat(getComputedStyle(el).paddingBottom) * 0.5;
        return [...el.querySelectorAll('p, h2, h4, .xs-text')].some((x) => x.scrollHeight > x.clientHeight + 1 || x.getBoundingClientRect().bottom > lim + 1);
      };
      if (!over()) continue;
      // A+ : le texte agrandi ne revient jamais sous la taille du palier précédent (au besoin, le cadre défile)
      const k = this.app.uiScale || 1, zGrow = k > 1 ? (1 + (k - 1) * 0.8) / k : 0;
      let lo = base * Math.max(0.65, zGrow), hi = base;
      if (zGrow) { el.style.fontSize = lo + 'px'; if (over()) { const nv0 = el.querySelector('.xs-nav'); if (nv0) nv0.style.fontSize = (base * 0.8) + 'px'; continue; } }
      for (let n = 0; n < 7; n++) { const m = (lo + hi) / 2; el.style.fontSize = m + 'px'; if (over()) hi = m; else lo = m; }
      el.style.fontSize = lo + 'px';
      // boutons Précédente / Suivante : taille normale (seul le texte réduit)
      const nv = el.querySelector('.xs-nav');
      if (nv) nv.style.fontSize = (base * 0.8) + 'px';
    }
  }


  // Vue d'ensemble : aucune pièce choisie, tout le chariot vu de face (un peu de trois quarts)
  overview() {
    this.idx = -1;
    this.settle = null;
    this.restPose();
    this.t = 0;
    this.animOn = false;
    this.setHighlight(null);
    this.viewMode = 'iso';
    this.reframe(true);
    $('#xp-label').style.display = 'none';
    document.querySelectorAll('.xp-detail').forEach((d) => d.remove());
    document.querySelectorAll('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.setView('iso'); this.fillSheet(); }
    else document.querySelectorAll('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === 'iso'));
  }

  select(i) {
    this.settle = null;
    const n = PARTS.length;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx];
    this.restPose();
    this.t = 0;
    this.animOn = !!p.anim;
    this.setHighlight(p.id);
    this.hlT0 = performance.now();
    this.viewMode = 'proche';
    this.reframe(true);
    $('#xp-label').textContent = p.name;
    // fiche de la pièce : sous son nom, dans la liste (à quoi elle sert + sécurité, même taille de texte)
    document.querySelectorAll('.xp-detail').forEach((d) => d.remove());
    document.querySelectorAll('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!this.quiz && !document.body.classList.contains('xp-quiz')) this.markSeen(p);
    const act = document.querySelector('.xp-item.active');
    if (this.catalog()) {
      // catalogue : la pièce de près, vue comme un humain la regarde (autres angles : chariot entier)
      this.syncProgress();
      this.setView('proche');
      this.fillSheet();
      if (act) requestAnimationFrame(() => act.scrollIntoView({ block: 'nearest' }));
      return;
    }
    if (act) {
      const d = document.createElement('div');
      d.className = 'xp-detail';
      d.innerHTML = `<h4>À quoi ça sert</h4><p>${md(p.desc)}</p><div class="xp-safe"><h4>Bonne pratique</h4><p>${md(p.safety)}</p></div>`;
      act.after(d);
      // téléphone : le nom de la pièce monte en haut du panneau, la fiche se lit dessous en faisant défiler
      if (document.body.classList.contains('mobile')) requestAnimationFrame(() => act.scrollIntoView({ block: 'start', behavior: 'smooth' }));
      else requestAnimationFrame(() => { act.scrollIntoView({ block: 'nearest' }); d.scrollIntoView({ block: 'end' }); });   // l'encadré « Bonne pratique » entier, avec son bord du bas
    }
    this.syncProgress();
  }

  // Pièce consultée : cochée dans la liste ; quand toutes les pièces ont été vues, le quiz est proposé
  markSeen(p) {
    if (this.seen.has(p.id)) return;
    this.seen.add(p.id);
    if (this.app.store) this.app.store.set('partsSeen', [...this.seen]);
    if (this.app.settings && this.app.settings.student && this.app.syncSteps) this.app.syncSteps();
    else if (this.app.syncProg) this.app.syncProg();
    const b = document.querySelector(`.xp-item[data-part="${PARTS.indexOf(p)}"]`);
    if (b) b.classList.add('seen');
    this.syncProgress();
    if (p.key && PARTS.every((x) => !x.key || this.seen.has(x.id))) setTimeout(() => { if (this.app.mode === 'explore' && !this.quiz) this.app.inviteQuiz(document.querySelector('#explore'), 'xq-start', 'discover'); }, 1200);
  }

  resetSeen() {
    this.seen.clear();
    if (this.app.store) this.app.store.set('partsSeen', []);
    document.querySelectorAll('.xp-item.seen').forEach((b) => b.classList.remove('seen'));
    this.syncProgress();
  }

  // Texte de la narration de la pièce choisie (fenêtre « Texte de la narration »)
  narrText() {
    const p = PARTS[this.idx];
    return p ? { h: p.name || p.t || 'Pièce', p: [partVoice(p)] } : null;
  }

  // Nouvelle pièce choisie : la voix de la pièce précédente se tait, puis, si la narration est active,
  // la voix lit la pièce affichée (nom, rôle, bonne pratique)
  hush() {
    if (this.quiz) return;
    if (this.app.narrator.current) this.app.narrator.stop();
    this.say();
  }

  // Narration de la pièce choisie (nom, rôle, bonne pratique), si la narration est active
  say() {
    if (this.quiz) return;
    const p = PARTS[this.idx];
    if (!p) return;   // vue d'ensemble : aucune pièce choisie
    this.app.speakPage(partVoice(p));
  }

  // ------------------------------------------------------------ Activité notée
  // touch : « Touchez la pièce » (au tableau interactif) au lieu de choisir le nom de la pièce allumée
  startQuiz(n = 10, touch = false) {
    this.app.narrator.stop();   // un quiz commence : la narration se tait
    if (this.app.ensure3D) this.app.ensure3D();
    const pool = PARTS.map((p, i) => (p.key ? i : -1)).filter((i) => i >= 0).sort(() => Math.random() - 0.5).slice(0, n);
    this.start(PARTS[pool[0]].id, true);
    this.quiz = { pool, k: 0, good: 0, errors: [], t0: performance.now(), touch };
    this.showQuestion();
  }

  showQuestion() {
    const Q = this.quiz;
    const i = Q.pool[Q.k];
    this.snap = true;
    if (Q.touch) {
      // vue d'ensemble, rien d'allumé : c'est à l'élève de trouver la pièce sur le chariot
      this.overview();
      $('#xp-label').textContent = '';
      Q.answered = false;
      $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Pointage : ${Q.good}` : ''}</div>
        <h2>Touchez la pièce&nbsp;: <span class="xq-target">${esc(PARTS[i].name)}</span></h2>
        <p class="note">Touchez-la directement sur le chariot. ${(document.body.classList.contains('touch') || document.body.classList.contains('mobile') || matchMedia('(pointer: coarse)').matches) ? 'Glissez un doigt pour tourner autour du chariot, et pincez avec deux doigts pour zoomer.' : 'Glissez pour tourner autour du chariot, et utilisez la molette pour zoomer.'}</p>
        <div class="xp-nav"><button id="xq-skip">Je ne sais pas</button></div>
        <div id="xq-fb"></div>`;
      $('#xq-skip').addEventListener('click', () => this.answer(-1, null));
      this.app.speakPage(touchVoice(PARTS[i]));
      return;
    }
    this.select(i);
    $('#xp-label').textContent = '?';
    const p = PARTS[i];
    // 3 mauvaises réponses, de préférence de la même famille de pièces
    const same = PARTS.filter((x) => x !== p && x.cat === p.cat).sort(() => Math.random() - 0.5);
    const other = PARTS.filter((x) => x !== p && x.cat !== p.cat).sort(() => Math.random() - 0.5);
    const opts = [p, ...[...same, ...other].slice(0, 3)].sort(() => Math.random() - 0.5);
    Q.answered = false;
    $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Pointage : ${Q.good}` : ''}</div>
      <h2>Quelle est cette pièce ?</h2>
      <p class="note">${(document.body.classList.contains('touch') || document.body.classList.contains('mobile') || matchMedia('(pointer: coarse)').matches) ? 'Tournez autour du chariot (glisser un doigt) et zoomez (pincer) pour bien l’observer.' : 'Tournez autour du chariot (glisser) et zoomez (molette) pour bien l’observer.'}</p>
      <div class="xq-opts">${opts.map((o) => `<button data-xq="${PARTS.indexOf(o)}">${esc(o.name)}</button>`).join('')}</div>
      <div id="xq-fb"></div>`;
    $('#xq-body').querySelectorAll('[data-xq]').forEach((b) => b.addEventListener('click', () => this.answer(+b.dataset.xq, b)));
  }

  answer(j, btn) {
    const Q = this.quiz;
    if (!Q || Q.answered) return;
    Q.answered = true;
    const i = Q.pool[Q.k];
    const p = PARTS[i];
    const ok = j === i;
    if (ok) Q.good++; else Q.errors.push({ label: j >= 0 ? `« ${PARTS[j].name} » au lieu de « ${p.name} »` : `« ${p.name} » non trouvée`, pts: Math.round(100 / Q.pool.length), t: 0, detail: '' });
    if (Q.touch) { this.select(i); const sk = $('#xq-skip'); if (sk) sk.remove(); } // on montre la bonne pièce
    $('#xq-body').querySelectorAll('[data-xq]').forEach((b) => {
      if (+b.dataset.xq === i) b.classList.add('right');
      b.disabled = true;
    });
    if (!ok && btn) btn.classList.add('wrong');
    const xo = $('#xq-body .xq-opts'); if (xo) xo.classList.add('answered');
    $('#xp-label').textContent = p.name;
    const last = Q.k + 1 >= Q.pool.length;
    const miss = Q.touch && !ok ? (j >= 0 ? `Vous avez touché : ${esc(PARTS[j].name)}. ` : '') + `Elle s'allume maintenant sur le chariot.` : `La pièce était : ${esc(p.name)}.`;
    $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">${miss}</b>`} ${md(p.desc)}</div>
      <div class="xp-nav"><button class="primary" id="xq-next">${last ? 'Voir mon résultat' : `Question suivante ${icon('forward')}`}</button></div>`;
    $('#xq-next').addEventListener('click', () => { Q.k++; if (Q.k >= Q.pool.length) this.finishQuiz(); else this.showQuestion(); });
    $('#xq-next').focus();
  }

  finishQuiz() {
    const Q = this.quiz;
    // évaluation formative (demande 275) : aucun seuil, le quiz terminé valide la section ; pointage : mode Individuel seulement (276)
    const ok = true;
    this.app.progressSet('partsQuiz');
    const app = this.app, exp = app.settings.student && app.settings.level === 'experimente';
    const nx = ok ? (exp ? (app.unlocked('ex') ? { tab: 'ex', title: 'la conduite' } : null) : app.nextSection('discover')) : null;
    this.hlVisible = false;
    this.setHighlight(null);
    $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Identification des pièces</div>
      <h2>Quiz terminé</h2>
      ${this.app.settings.student ? `<div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>` : ''}
      ${Q.errors.length ? `<p class="note">À revoir : ${Q.errors.map((e) => esc(e.label)).join(' · ')}</p>` : '<p class="good">Vous avez reconnu toutes les pièces.</p>'}
      <div class="xp-nav"><button id="xq-again">${icon('replay')} Recommencer</button>${nx ? `<button data-act="xp-back">Retour aux pièces</button><button class="primary" id="xq-nextsec">Section suivante : ${esc(nx.title)} ${icon('forward')}</button>` : `<button class="primary" data-act="xp-back">Retour aux pièces</button>`}</div>`;
    if (nx) $('#xq-nextsec').addEventListener('click', () => { this.quiz = null; this.app.selectTab(nx.tab); });
    const touch = Q.touch;
    const n = Q.pool.length;
    $('#xq-again').addEventListener('click', () => this.startQuiz(n, touch));
    this.quiz = null;
  }

  animate(dt) {
    const fl = this.app.fl, p = PARTS[this.idx];
    // retour en douceur après la fin d'une animation (fourches, mât, roues)
    if (this.settle && !this.animOn) {
      const k = this.settle;
      k.t = Math.min(1, k.t + dt / 0.9);
      const e = 1 - (1 - k.t) * (1 - k.t) * (1 - k.t);
      fl.forkY = k.forkY * (1 - e); fl.tilt = k.tilt * (1 - e); fl.steer = k.steer * (1 - e);
      fl.forkX = SPEC.forkX + ((k.forkX ?? SPEC.forkX) - SPEC.forkX) * (1 - e); fl.syncForkSpread();
      if (k.t >= 1) this.settle = null;
      return;
    }
    if (!p || !this.animOn || !p.anim) return;
    const t = (this.t += dt);
    if (t >= (ANIM_DUR[p.anim] || 6)) {
      this.animOn = false;
      this.settle = { t: 0, forkY: fl.forkY, tilt: fl.tilt, steer: fl.steer, forkX: fl.forkX };
      this.restPose();
      Object.assign(fl, { forkY: this.settle.forkY, tilt: this.settle.tilt, steer: this.settle.steer });
      return;
    }
    const wave = 0.5 - 0.5 * Math.cos(t * 2);
    switch (p.anim) {
      case 'lift': { const c = liftCycle(t, 2.5); fl.forkY = c.y; fl.levers[0].rotation.x = LEVER_REST - LEVER_TRAVEL * c.dir; break; }
      case 'tilt': fl.forkY = 0.3; fl.tilt = Math.sin(t * 1.1) > 0 ? Math.sin(t * 1.1) * SPEC.tiltMax : Math.sin(t * 1.1) * -SPEC.tiltMin; fl.levers[1].rotation.x = LEVER_REST - LEVER_TRAVEL * Math.cos(t * 1.1); break;
      case 'steer': fl.steer = Math.sin(t * 1.0) * SPEC.maxSteer; break;
      case 'horn': fl.horn = (t % 1.8) < 0.5; break;
      case 'belt': fl.belt = (t % 3) < 1.5; break;
      case 'key': fl.key.rotation.y = (t % 3) < 1.5 ? -1.2 : 0; fl.engineOn = (t % 3) < 1.5; break;
      case 'pedal-acc': fl.pedals['pedale-acc'].rotation.x = 0.3 * wave; break;
      case 'pedal-brake': fl.pedals['pedale-frein'].rotation.x = 0.3 * wave; break;
      case 'pedal-inch': fl.pedals['pedale-approche'].rotation.x = 0.3 * wave; break;
      case 'dir': fl.dirLever.rotation.y = [-0.35, 0, 0.35, 0][Math.floor(t / 1.2) % 4]; break;
      case 'park': fl.parkLever.rotation.x = (t % 3) < 1.5 ? -0.5 : 0.3; break;
      case 'lever-lift': { const c = liftCycle(t, 2.0); fl.forkY = c.y; fl.levers[0].rotation.x = LEVER_REST - LEVER_TRAVEL * c.dir; break; }
      case 'lever-tilt': fl.forkY = 0.3; fl.levers[1].rotation.x = LEVER_REST - LEVER_TRAVEL * Math.cos(t * 1.1); fl.tilt = Math.sin(t * 1.1) > 0 ? Math.sin(t * 1.1) * SPEC.tiltMax : Math.sin(t * 1.1) * -SPEC.tiltMin; break;
      case 'lever-aux': case 'spread': {
        // positionneur : les fourches s'écartent (levier poussé) puis se rapprochent (levier tiré)
        const s = Math.sin(t * 0.9);
        fl.forkX = SPEC.forkX + (s > 0 ? s * (SPEC.forkXMax - SPEC.forkX) : s * (SPEC.forkX - SPEC.forkXMin));
        fl.levers[2].rotation.x = LEVER_REST + LEVER_TRAVEL * Math.sign(Math.cos(t * 0.9)) * (Math.abs(Math.cos(t * 0.9)) > 0.15 ? 1 : 0);
        fl.syncForkSpread();
        break;
      }
      case 'beacon': fl.engineOn = true; break;
      case 'spot': fl.showSpots = true; break;
      case 'alarm':
        if (Math.floor(t / 0.45) !== this.beepN) { this.beepN = Math.floor(t / 0.45); if (this.beepN % 2 === 0) this.app.sfx.tone(1100, 0.25, 'sine', 0.08); }
        break;
    }
  }

  update(dt) {
    const fl = this.app.fl;
    fl.time += dt;
    this.animate(dt);
    fl.syncMesh();
    fl.driver.visible = false;
    this.updateHighlight();
    this.layoutCatalog();
    fl.root.updateMatrixWorld(true);
    // pièce choisie, à sa position du moment (elle peut monter avec les fourches) : centre de rotation,
    // étiquette, transparence des pièces devant
    const id = this.idx >= 0 ? PARTS[this.idx].id : null;
    const part = id ? objectPoints(fl.partObjs[id] || [], fl.root, id === 'point-bleu') : null;
    this.livePart = part;
    this.lastBox = part ? new THREE.Box3().setFromPoints(part.points) : null;
    this.syncWholeBtn();
    // étiquette flottante au-dessus de la pièce
    const lab = $('#xp-label');
    if (!this.hlVisible || !part) { lab.style.display = 'none'; return; }
    const lc = part.center, lb = this.lastBox;
    const top = new THREE.Vector3(lc.x, lb.max.y + 0.05, lc.z).project(this.app.camera);
    // catalogue : l'image n'occupe que le cadre du chariot
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    lab.style.left = `${fr.left + (top.x * 0.5 + 0.5) * fr.width}px`;
    // l'étiquette reste dans la partie visible (pas sous la barre du haut pour une pièce haute)
    const minY = this.areaNow ? this.areaNow.rect.t + 34 : 0;
    lab.style.top = `${fr.top + Math.max(minY, (-top.y * 0.5 + 0.5) * fr.height)}px`;
    lab.style.display = top.z < 1 && Math.abs(top.x) < 1 && Math.abs(top.y) < 1 ? 'block' : 'none';
  }

  // Partie visible de la zone 3D (sans la navigation, le panneau des pièces, la barre d'onglets du
  // téléphone ; dans le catalogue, sans la barre des angles de vue ni la consigne du bas).
  area() {
    if (document.body.classList.contains('xp-catalog')) {
      const v = $('#xp-view'), r = v.getBoundingClientRect();
      return { W: Math.max(1, r.width), H: Math.max(1, r.height), rect: freeRect(r, [v.querySelector('.xv-views'), v.querySelector('.xv-hint')]) };
    }
    const W = window.innerWidth, H = window.innerHeight;
    return { W, H, rect: freeRect({ l: 0, t: 0, r: W, b: H }, ['#side-nav', '#xp-right', '#m-tabbar', '#xp-head'].map((q) => $(q))) };
  }

  // Calcule la vue voulue (src/cadrage.js) : chariot entier ou pièce choisie, vue comme un humain la
  // regarde. animate : transition douce depuis la vue actuelle (sinon la caméra suit simplement).
  reframe(animate = false) {
    const app = this.app, fl = app.fl, o = app.orbit;
    if (!fl) return;
    fl.root.updateMatrixWorld(true);
    const A = this.area();
    this.areaKey = areaKey(A);
    const tg = viewTangents({ fov: FOV }, A.H, A.rect);
    const p = this.idx >= 0 ? PARTS[this.idx] : null;
    const whole = !p || (this.viewMode && this.viewMode !== 'proche');
    let g;
    if (whole) {
      const w = WHOLE[this.viewMode] || WHOLE.iso;
      const body = objectPoints([fl.bodyGroup || fl.root], fl.root);
      if (!body) return;
      g = frameView({ part: body, ...tg, fill: WHOLE_FILL, yaw: fl.h + w[0] * deg, pitch: w[1] * deg });
      this.lim = { minDist: 1.2, maxDist: Math.max(g.dist * 1.8, 12) };
    } else {
      const sp = SHOW[p.id] || { out: p.view[0], pitch: p.view[1] };
      const part = objectPoints([...(fl.partObjs[p.id] || []), ...(sp.with || []).flatMap((w) => fl.partObjs[w] || [])], fl.root, p.id === 'point-bleu');
      if (!part) return;
      const base = { part, ...tg, fill: sp.fill || 0.5 };
      const own = (m) => m.userData.part === p.id;
      let cands, outside = null;
      if (sp.cab) cands = sp.cab.map((k) => ({ inside: { eye: new THREE.Vector3(...EYES[k]).applyMatrix4(fl.root.matrixWorld) } }));
      else {
        cands = yawCandidates(fl.h + sp.out * deg, sp.pitch != null ? { pitch: sp.pitch * deg } : { eyeHeight: sp.h ?? 1.6 });
        // caméra extérieure : jamais à l'intérieur de la carrosserie
        const inv = fl.root.matrixWorld.clone().invert(), l = new THREE.Vector3();
        outside = (pos) => { l.copy(pos).applyMatrix4(inv); return Math.abs(l.x) < 0.7 && l.y < 2.35 && l.z > -2.2 && l.z < 0.6; };
      }
      g = bestView(cands, { base, root: fl.root, own, outside, need: sp.need ?? (part.radius > 0.7 ? 0.5 : 0.75) });
      g.offset = g.target.clone().sub(part.center);
      this.livePart = part;   // recentrage de la silhouette (suit la pièce qui bouge)
      if (g.inside) this.lim = { yaw0: g.yaw, yaw: 0.7, pitch: [g.pitch - 0.45, Math.min(1.45, g.pitch + 0.45)], minDist: g.minDist, maxDist: g.maxDist };
      else this.lim = { minDist: g.minDist, maxDist: Math.max(g.dist * 3, 5) };
    }
    g.wholeView = whole;
    this.goal = g;
    o.yaw = g.yaw; o.pitch = g.pitch; o.dist = g.dist;
    if (this.snap) { this.snap = false; this.move.active = false; this.finish(); }
    else if (animate) this.move.start(this.cam, 0.8);
  }

  // l'utilisateur a tourné ou zoomé depuis le cadrage
  userMoved() {
    const g = this.goal, o = this.app.orbit;
    return !!g && (Math.abs(o.yaw - g.yaw) > 0.05 || Math.abs(o.pitch - g.pitch) > 0.05 || Math.abs(o.dist - g.dist) > 0.05 * g.dist);
  }

  // fin immédiate de la transition (tests, captures)
  finish() {
    this.move.active = false;
    const o = this.app.orbit, c = this.cam, g = this.goal;
    c.yaw = o.yaw; c.pitch = o.pitch; c.dist = o.dist;
    if (g) c.target.copy(g.wholeView || !this.livePart ? g.target : this.livePart.center.clone().add(g.offset));
  }

  // Bouton « Vue d'ensemble » / « Voir la pièce » (hors catalogue), en bas à gauche de la zone 3D visible
  syncWholeBtn() {
    const b = $('#xp-whole');
    if (!b) return;
    const show = this.idx >= 0 && !document.body.classList.contains('xp-catalog') && !this.quiz;
    b.hidden = !show;
    if (!show) return;
    const whole = this.viewMode && this.viewMode !== 'proche';
    const k = whole ? 'part' : 'whole';
    if (b.dataset.k !== k) {
      b.dataset.k = k;
      b.innerHTML = whole ? `${icon('target')} Voir la pièce` : `${icon('truck')} Vue d'ensemble`;
    }
  }

  toggleWhole() {
    if (this.idx < 0) return;
    this.viewMode = this.viewMode && this.viewMode !== 'proche' ? 'proche' : 'iso';
    this.reframe(true);
    document.querySelectorAll('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === this.viewMode));
  }

  // Ligne d'aide du bas (glisser = tourner…) : masquée si elle n'a pas la place entre le menu et le panneau
  // de droite, ou si elle touche « Vue d'ensemble » ou les boutons du quiz (petit écran)
  fitHelp() {
    const h = $('#xp-help');
    if (!h) return;
    const key = `${innerWidth}x${innerHeight}x${this.app.uiScale}x${h.textContent.length}x${document.body.className}`;
    if (key === this.helpKey) return;
    this.helpKey = key;
    h.style.visibility = '';
    const r = h.getBoundingClientRect();
    if (!r.width) return;
    const hit = (s) => [...document.querySelectorAll(s)].some((e) => { if (e.offsetParent === null) return false; const q = e.getBoundingClientRect(); return q.width > 0 && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top; });
    if (r.left < 0 || r.right > innerWidth || hit('#side-nav, #xp-right, #xp-whole, #xp-sheet, #xp-foot, #narr-ctl')) h.style.visibility = 'hidden';
  }

  updateCamera(dt) {
    const app = this.app, o = app.orbit, c = this.cam, cam = app.camera;
    const A = this.areaNow = this.area();
    if (!this.goal || areaKey(A) !== this.areaKey) this.reframe(false);
    const g = this.goal;
    if (g) {
      const tgt = g.wholeView || !this.livePart ? g.target : this.livePart.center.clone().add(g.offset);
      const to = { target: tgt, yaw: o.yaw, pitch: o.pitch, dist: o.dist };
      if (this.move.active) this.move.step(dt, to, c);
      else {
        // souris, doigts : la caméra suit en douceur
        const k = 1 - Math.exp(-dt * 12);
        let dy = o.yaw - c.yaw;
        while (dy > Math.PI) dy -= 2 * Math.PI;
        while (dy < -Math.PI) dy += 2 * Math.PI;
        c.yaw += dy * k; c.pitch += (o.pitch - c.pitch) * k; c.dist += (o.dist - c.dist) * k;
        c.target.lerp(tgt, k);
      }
    }
    orbitPosition(c.target, c.yaw, c.pitch, c.dist, cam.position);
    if (cam.position.y < 0.1) cam.position.y = 0.1;
    cam.fov = FOV;
    cam.lookAt(c.target);
    // le point visé (centre de la pièce) au centre de la partie visible de la zone 3D
    applyFreeRect(cam, A.W, A.H, A.rect);
    cam.updateMatrixWorld();
    const b = $('#xp-whole');
    if (b && !b.hidden) {
      b.style.left = `${Math.round(A.rect.l + 10)}px`; b.style.top = `${Math.round(A.rect.b - 10 - b.offsetHeight)}px`;
      // zone 3D trop étroite (petit écran agrandi) : le bouton ne passe pas sur le panneau de droite
      const R = $('#xp-right'), q = b.getBoundingClientRect(), rr = R && R.offsetParent !== null ? R.getBoundingClientRect() : null;
      b.style.visibility = rr && q.right > rr.left && q.bottom > rr.top && q.top < rr.bottom ? 'hidden' : '';
    }
    this.fitHelp();
    this.updateOcclusion(dt);
  }

  pick(clientX, clientY) {
    const touchQ = this.quiz && this.quiz.touch && !this.quiz.answered;
    if (document.body.classList.contains('xp-quiz') && !touchQ) return;
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    const v = new THREE.Vector2(((clientX - fr.left) / fr.width) * 2 - 1, -((clientY - fr.top) / fr.height) * 2 + 1);
    this.ray.setFromCamera(v, this.app.camera);
    const hits = this.ray.intersectObject(this.app.fl.root, true);
    for (const h of hits) {
      let o = h.object;
      if (!o.visible || (this.faded && this.faded.has(o))) continue;
      const id = o.userData.part;
      if (id) { const i = PARTS.findIndex((p) => p.id === id); if (i >= 0) { if (touchQ) { this.answer(i, null); return; } this.select(i); this.hush(); return; } }
    }
    // clic à côté du chariot : on désélectionne et on revient à la vue d'ensemble
    if (!touchQ && !this.quiz && this.idx >= 0) { this.app.narrator.stop(); this.overview(); }
  }
}

// Limites de la caméra autour de la pièce : distance selon la taille de la pièce ; en cabine, angles
// limités pour ne pas sortir à travers le toit ou les montants.
// table des vues accessible aux tests (tests/cadrage-pieces.js)
Explorer.SHOW = SHOW;

export function clampExplore(orbit, lim) {
  if (lim && lim.yaw) {
    let d = orbit.yaw - lim.yaw0;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    orbit.yaw = lim.yaw0 + clamp(d, -lim.yaw, lim.yaw);
  }
  orbit.pitch = clamp(orbit.pitch, lim && lim.pitch ? lim.pitch[0] : -0.2, lim && lim.pitch ? lim.pitch[1] : 1.5);
  orbit.dist = clamp(orbit.dist, lim ? lim.minDist : 0.8, lim ? lim.maxDist : 12);
}

// Contour lumineux d'une pièce : la géométrie est gonflée vers l'extérieur de sa boîte (w, en unités de
// la pièce) et seules les faces arrière sont dessinées : la pièce elle-même cache l'intérieur, il ne reste
// qu'un liseré autour de sa silhouette.
function outlineMaterial(center) {
  return new THREE.ShaderMaterial({
    uniforms: { c: { value: center }, w: { value: 0.01 }, col: { value: new THREE.Color(HL_COLOR) }, a: { value: 1 } },
    vertexShader: 'uniform vec3 c; uniform float w; void main() { vec3 p = position + sign(position - c) * w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform vec3 col; uniform float a; void main() { gl_FragColor = vec4(col * a, 1.0); }',
    side: THREE.BackSide,
  });
}
