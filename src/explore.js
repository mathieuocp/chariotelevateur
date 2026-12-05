import { icon } from './icons.js';
import * as THREE from 'three';
import { PARTS, PART_CATS, INTRO } from './parts.js';
import { partVoice, touchVoice } from './course.js';
import { SPEC, LEVER_REST, LEVER_TRAVEL } from './forklift.js';
import { clamp, lerp } from './geom.js';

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
const HL_COLOR = 0xffb000;
// Durée de l'animation de chaque pièce : 2 cycles, puis arrêt (bouton « Revoir l'animation »)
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

const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = 0;
    this.t = 0;
    this.cam = { target: new THREE.Vector3(), yaw: 0, pitch: 0.4, dist: 5 };
    // Mise en évidence de la pièce : contour lumineux autour de sa silhouette + teinte qui brille
    this.hl = null;
    this.hlVisible = false;
    // pièces déjà consultées (cochées dans la liste, mémorisé sur ce poste)
    this.seen = new Set((app.store && app.store.get('partsSeen', [])) || []);
    this.buildList();
    this.ray = new THREE.Raycaster();
    this.ray.params.Line.threshold = 0.01;
  }

  // Liste des pièces : mode d'emploi en 3 étapes, filtre « ★ Essentielles / Toutes » (on commence par
  // les essentielles), une section par catégorie avec son compte, une coche sur chaque pièce vue.
  buildList() {
    const nKey = PARTS.filter((p) => p.key).length;
    // numéro de référence de chaque pièce dans le catalogue (ordre des catégories, puis de la liste)
    this.ref = new Map();
    let rn = 0;
    for (const cat of PART_CATS) PARTS.forEach((p, i) => { if (p.cat === cat) this.ref.set(i, String(++rn).padStart(2, '0')); });
    this.filter = this.filter || (this.app.store && this.app.store.get('partsFilter', 'key')) || 'key';
    let html = `<div class="xp-guide">
      <p class="xp-goal"></p>
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>essentielles</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le chariot.</li><li>Lisez <b>à quoi elle sert</b> et sa <b>règle de sécurité</b>.</li></ol>
      <span class="req" data-req="discover" hidden></span></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Essentielles <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    for (const cat of PART_CATS) {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.cat === cat);
      html += `<section class="xp-sec${items.some(([p]) => p.key) ? ' has-key' : ''}" data-cat="${esc(cat)}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      // ★ : pièce essentielle (à connaître absolument ; le quiz des pièces porte sur elles)
      for (const [p, i] of items) html += `<button class="xp-item${p.key ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.key ? '<span class="star" title="Pièce essentielle">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.name)}</span><span class="xp-ck" aria-label="vue">${icon('check')}</span></button>`;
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
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent && this.app.store) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    document.querySelectorAll('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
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
    if (t) t.innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> essentielles vues · ${this.seen.size} / ${PARTS.length} en tout`;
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
    sc.background = new THREE.Color(XP_BG);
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
    // filtre « essentielles » : on commence par la première pièce essentielle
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
    for (const m of [ring, head, shaft]) { m.renderOrder = 1000; m.raycast = () => {}; g.add(m); }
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
    const viewKey = `${this.idx}|${o.yaw.toFixed(2)}|${o.pitch.toFixed(2)}|${o.dist.toFixed(2)}`;
    if (viewKey !== this.viewKey) {
      if (this.idx !== this.occIdx) { this.occIdx = this.idx; this.occNear = false; }   // nouvelle pièce : on repart du seuil
      this.viewKey = viewKey; this.viewChangedT = now;
    }
    const targets = [];
    const b = this.lastBox;
    const d = o.dist;   // distance visée (pas l'interpolée, qui hérite de la pièce précédente)
    this.occNear = this.occNear ? d < OCC_OFF : d < OCC_ON;
    const sz = b ? b.getSize(new THREE.Vector3()) : null;
    // vue éloignée, ou grosse pièce (châssis, mât…) déjà bien visible : pas de transparence
    if (!b || !this.occNear || sz.x * sz.y * sz.z > 0.9) {
      for (const f of this.faded) if (stepFade(f, 0, dt)) this.faded.delete(f);
      this.fadeHit.clear();
      return;
    }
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
    for (const m of hit) { this.fadeHit.set(m, now); if (!this.faded.has(m)) { fade(m); this.faded.add(m); } }
    for (const m of this.faded) {
      const last = this.fadeHit.get(m) ?? -1;
      // ne redevient opaque que si la vue a changé depuis qu'elle cachait la pièce
      const release = !hit.has(m) && this.viewChangedT > last && now - last > 0.4;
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
    const V = { iso: [40, 26, 5.4], cote: [90, 6, 5.6], face: [0, 8, 5.4], arriere: [180, 10, 5.4] };
    if (mode === 'proche') { o.yaw = fl.h + p.view[0] * deg; o.pitch = p.view[1] * deg; o.dist = p.view[2]; }
    else { const v = V[mode]; o.yaw = fl.h + v[0] * deg; o.pitch = v[1] * deg; o.dist = v[2]; }
    this.presetDist = o.dist;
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
      if (was) {
        ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot'].forEach((sel) => { const e = $(sel); if (e) ['left', 'top', 'width', 'height'].forEach((k) => e.style.removeProperty(k)); });
        this.layoutKey = null;
        if (this.app.mode === 'explore' && !this.quiz) { if (this.idx >= 0) this.select(this.idx); else this.syncProgress(); }
      }
      return;
    }
    if (was === false && !this.quiz) requestAnimationFrame(() => { if (this.idx >= 0) this.select(this.idx); else { this.setView('iso'); this.fillSheet(); this.syncProgress(); } });
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const key = `${W}x${H}x${navR}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const x0 = navR + g, listW = clamp(W * 0.19, 290, 380), x1 = x0 + listW + g, rest = W - x1 - g;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, topH = Math.round((H - 3 * g) * 0.74);
    const put = (sel, l, t, w, h) => { const e = $(sel); if (e) Object.assign(e.style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` }); };
    put('#xp-right', x0, g, listW, H - 2 * g);
    put('#xp-sheet', x1, g, sheetW, topH);
    put('#xp-view', x1 + sheetW + g, g, viewW, topH);
    put('#xp-foot', x1, 2 * g + topH, rest, H - 3 * g - topH);
  }

  // Fiche technique de la pièce (ou présentation du chariot) et bandeau de sécurité
  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    if (!sh || !ft) return;
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><button data-act="xp-prev">${icon('back')} Précédente</button><span>${esc($('#xp-count') ? $('#xp-count').textContent : '')}</span><button data-act="xp-next" class="primary">Suivante ${icon('forward')}</button></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le chariot élévateur à contrepoids</h2>${INTRO.slice(0, 2).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${INTRO.slice(2).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une pièce dans l'index. La pièce s'éclaire sur le chariot.</p></div>${nav}</div>`;
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(p.cat)}${p.key ? ' · <span class="star">★</span> Pièce essentielle' : ''}</div>
      <h2>${esc(p.name)}</h2>
      <h4>Fonction</h4><p>${md(p.desc)}</p>
      ${p.sim ? `<h4>Commande au simulateur</h4><p class="xs-sim">${md(p.sim)}</p>` : ''}
      ${p.anim ? `<button data-act="xp-anim" id="xp-anim">${this.animOn ? `${icon('pause')} Arrêter l'animation` : `${icon('play')} Voir l'animation`}</button>` : ''}`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.safety)}</p></div>${nav}</div>`;
  }

  // Vue d'ensemble : aucune pièce choisie, tout le chariot vu de face (un peu de trois quarts)
  overview() {
    this.idx = -1;
    this.settle = null;
    this.restPose();
    this.t = 0;
    this.animOn = false;
    this.setHighlight(null);
    const fl = this.app.fl;
    this.app.orbit.yaw = fl.h + 22 * deg;
    this.app.orbit.pitch = 14 * deg;
    this.app.orbit.dist = 7.2;
    $('#xp-label').style.display = 'none';
    document.querySelectorAll('.xp-detail').forEach((d) => d.remove());
    document.querySelectorAll('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.setView('iso'); this.fillSheet(); }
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
    const fl = this.app.fl;
    this.app.orbit.yaw = fl.h + p.view[0] * deg;
    this.app.orbit.pitch = p.view[1] * deg;
    this.app.orbit.dist = p.view[2];
    this.presetDist = p.view[2];
    $('#xp-label').textContent = p.name;
    // fiche de la pièce : sous son nom, dans la liste (à quoi elle sert + sécurité, même taille de texte)
    document.querySelectorAll('.xp-detail').forEach((d) => d.remove());
    document.querySelectorAll('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!this.quiz && !document.body.classList.contains('xp-quiz')) this.markSeen(p);
    const act = document.querySelector('.xp-item.active');
    if (this.catalog()) {
      // catalogue : chariot entier en isométrique, sauf pour les petites pièces (gros plan)
      this.syncProgress();
      let size = 1;
      const b = new THREE.Box3();
      fl.root.updateMatrixWorld(true);
      for (const o of fl.partObjs[p.id] || []) b.expandByObject(o);
      if (!b.isEmpty()) { const s = b.getSize(new THREE.Vector3()); size = Math.max(s.x, s.y, s.z); }
      this.setView(size < 0.45 ? 'proche' : (this.viewMode && this.viewMode !== 'proche' ? this.viewMode : 'iso'));
      this.fillSheet();
      if (act) requestAnimationFrame(() => act.scrollIntoView({ block: 'nearest' }));
      return;
    }
    if (act) {
      const d = document.createElement('div');
      d.className = 'xp-detail';
      d.innerHTML = `<h4>À quoi ça sert</h4><p>${md(p.desc)}</p><div class="xp-safe"><h4>⚠ Sécurité</h4><p>${md(p.safety)}</p></div>`
        + (p.anim ? `<button data-act="xp-anim" id="xp-anim">${icon('pause')} Arrêter l'animation</button>` : '');
      act.after(d);
      // téléphone : le nom de la pièce monte en haut du panneau, la fiche se lit dessous en faisant défiler
      if (document.body.classList.contains('mobile')) requestAnimationFrame(() => act.scrollIntoView({ block: 'start', behavior: 'smooth' }));
      else requestAnimationFrame(() => { act.scrollIntoView({ block: 'nearest' }); d.scrollIntoView({ block: 'nearest' }); });
    }
    this.syncProgress();
  }

  // Pièce consultée : cochée dans la liste ; quand toutes les pièces ont été vues, le quiz est proposé
  markSeen(p) {
    if (this.seen.has(p.id)) return;
    this.seen.add(p.id);
    if (this.app.store) this.app.store.set('partsSeen', [...this.seen]);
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

  // Nouvelle pièce choisie : la voix ne démarre pas toute seule (on clique souvent juste pour voir le nom).
  // Si la voix lisait la pièce précédente, elle se tait. Le bouton lecture de la narration lit la pièce affichée.
  hush() {
    if (this.quiz) return;
    if (this.app.narrator.current) this.app.narrator.stop();
  }

  // Narration de la pièce choisie (nom, rôle, règle de sécurité), si la narration est active
  say() {
    if (this.quiz) return;
    const p = PARTS[this.idx];
    if (!p) return;   // vue d'ensemble : aucune pièce choisie
    this.app.speakPage(partVoice(p));
  }

  // ------------------------------------------------------------ Activité notée
  // touch : « Touchez la pièce » (au tableau interactif) au lieu de choisir le nom de la pièce allumée
  startQuiz(n = 10, touch = false) {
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
      const ov = PARTS.findIndex((x) => x.id === 'chassis');
      this.select(ov >= 0 ? ov : 0);
      this.setHighlight(null);
      $('#xp-label').textContent = '';
      Q.answered = false;
      $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length} · Score : ${Q.good}</div>
        <h2>Touchez la pièce&nbsp;: <span class="xq-target">${esc(PARTS[i].name)}</span></h2>
        <p class="note">Touchez-la directement sur le chariot. Glisser = tourner autour, molette = zoom.</p>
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
    $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length} · Score : ${Q.good}</div>
      <h2>Quelle est cette pièce ?</h2>
      <p class="note">Tournez autour du chariot (glisser) et zoomez (molette) pour bien l'observer.</p>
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
    const miss = Q.touch && !ok ? (j >= 0 ? `Vous avez touché : ${esc(PARTS[j].name)}. ` : '') + `La voici, allumée sur le chariot.` : `C'était : ${esc(p.name)}.`;
    $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse !</b>' : `<b class="bad">${miss}</b>`} ${md(p.desc)}</div>
      <div class="xp-nav"><button class="primary" id="xq-next">${last ? 'Voir mon résultat' : `Question suivante ${icon('forward')}`}</button></div>`;
    $('#xq-next').addEventListener('click', () => { Q.k++; if (Q.k >= Q.pool.length) this.finishQuiz(); else this.showQuestion(); });
    $('#xq-next').focus();
  }

  finishQuiz() {
    const Q = this.quiz;
    if (Q.good / Q.pool.length >= 0.8) this.app.progressSet('partsQuiz');
    this.hlVisible = false;
    this.setHighlight(null);
    $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz' : 'Quiz en classe'} · Identification des pièces</div>
      <h2>${this.app.settings.student ? 'Votre résultat' : 'Résultat de la classe'}</h2>
      <div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>
      ${Q.errors.length ? `<p class="note">À revoir : ${Q.errors.map((e) => esc(e.label)).join(' · ')}</p>` : '<p class="good">Toutes les pièces ont été reconnues !</p>'}
      <div class="xp-nav"><button id="xq-again">${icon('replay')} Recommencer</button><button class="primary" data-act="xp-back">Retour aux pièces</button></div>`;
    const touch = Q.touch;
    $('#xq-again').addEventListener('click', () => this.startQuiz(10, touch));
    this.quiz = null;
  }

  toggleAnim() {
    this.settle = null;
    this.animOn = !this.animOn;
    if (!this.animOn) this.restPose();
    this.t = 0;
    if ($('#xp-anim')) $('#xp-anim').innerHTML = this.animOn ? `${icon('pause')} Arrêter l'animation` : `${icon('play')} Revoir l'animation`;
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
      if ($('#xp-anim')) $('#xp-anim').innerHTML = `${icon('play')} Revoir l'animation`;
      return;
    }
    const wave = 0.5 - 0.5 * Math.cos(t * 2);
    switch (p.anim) {
      case 'lift': fl.forkY = liftCycle(t, 2.5).y; break;
      case 'tilt': fl.forkY = 0.3; fl.tilt = Math.sin(t * 1.1) > 0 ? Math.sin(t * 1.1) * SPEC.tiltMax : Math.sin(t * 1.1) * -SPEC.tiltMin; break;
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
      case 'lever-tilt': fl.forkY = 0.3; fl.levers[1].rotation.x = LEVER_REST - LEVER_TRAVEL * Math.cos(t * 1.1); fl.tilt = Math.sin(t * 1.1) * 6 * deg; break;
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
    // boîte englobante de la pièce (cadrage de la caméra, étiquette, transparence des pièces devant)
    const whole = this.idx < 0 || (this.catalog() && this.viewMode && this.viewMode !== 'proche');
    this.layoutCatalog();
    const objs = whole ? [fl.bodyGroup || fl.root] : (fl.partObjs[PARTS[this.idx].id] || []);
    const b = new THREE.Box3();
    fl.root.updateMatrixWorld(true);
    for (const o of objs) b.expandByObject(o);
    if (whole && !b.isEmpty()) { b.min.y = Math.max(0, b.min.y); b.max.y = Math.min(2.4, b.max.y); }
    // chariot entier : la pièce choisie reste aussi dans le cadre (ex. point bleu projeté loin devant le chariot)
    if (whole && this.idx >= 0) for (const o of fl.partObjs[PARTS[this.idx].id] || []) b.expandByObject(o);
    if (b.isEmpty()) return;
    this.lastBox = b.clone();
    const c = b.getCenter(new THREE.Vector3());
    if (this.snap) { this.cam.target.copy(c); this.snap = false; this.cam.yaw = this.app.orbit.yaw; this.cam.pitch = this.app.orbit.pitch; this.cam.dist = this.app.orbit.dist; }
    else this.cam.target.lerp(c, Math.min(1, dt * 4));
    // étiquette flottante au-dessus de la pièce
    if (!this.hlVisible || this.idx < 0) { $('#xp-label').style.display = 'none'; return; }
    let lb = b;
    if (whole) { lb = new THREE.Box3(); for (const o of fl.partObjs[PARTS[this.idx].id] || []) lb.expandByObject(o); if (lb.isEmpty()) lb = b; }
    const lc = lb.getCenter(new THREE.Vector3());
    const top = new THREE.Vector3(lc.x, lb.max.y + 0.05, lc.z).project(this.app.camera);
    const lab = $('#xp-label');
    // catalogue : l'image n'occupe que le cadre du chariot
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    lab.style.left = `${fr.left + (top.x * 0.5 + 0.5) * fr.width}px`;
    lab.style.top = `${fr.top + (-top.y * 0.5 + 0.5) * fr.height}px`;
    lab.style.display = top.z < 1 && Math.abs(top.x) < 1 && Math.abs(top.y) < 1 ? 'block' : 'none';
  }

  updateCamera(dt) {
    const o = this.app.orbit, c = this.cam, cam = this.app.camera;
    const k = Math.min(1, dt * 4);
    let dy = o.yaw - c.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    c.yaw += dy * k; c.pitch = lerp(c.pitch, o.pitch, k); c.dist = lerp(c.dist, o.dist, k);
    const t = c.target;
    const fr = this.freeArea();
    let dist = c.dist * fr.zoom;
    // Recul minimal pour que la boîte de la pièce (ou du chariot) tienne dans la zone libre de l'écran.
    // Seulement tant que l'utilisateur n'a pas changé le zoom lui-même (molette, pincement).
    if (this.lastBox && Math.abs(o.dist - (this.presetDist ?? o.dist)) < 1e-3) {
      const R = this.lastBox.getSize(new THREE.Vector3()).length() / 2;
      const tv = Math.tan(25 * deg), H = window.innerHeight;
      let a, bH;
      if (fr.frame) { const r = $('#xp-view').getBoundingClientRect(); a = tv * r.width / r.height; bH = tv; }
      else { a = tv * fr.fw / H; bH = tv * fr.fh / H; }
      const fit = (R / Math.min(a, bH)) * 1.05 + R * 0.3;
      this.fitCur = this.fitCur == null ? fit : lerp(this.fitCur, fit, k);
      dist = Math.max(dist, this.fitCur);
    } else this.fitCur = null;
    // correction de cadrage (catalogue) : décalage mesuré sur la silhouette projetée de la pièce ou du chariot
    const adj = this.frameAdj || (this.frameAdj = new THREE.Vector3());
    if (!fr.frame || !this.lastBox) adj.set(0, 0, 0);
    if (fr.frame && this.lastBox && this.fitScale && Math.abs(o.dist - (this.presetDist ?? o.dist)) < 1e-3) dist *= this.fitScale;
    const tt = t.clone().add(adj);
    cam.position.set(
      tt.x + Math.sin(c.yaw) * Math.cos(c.pitch) * dist,
      Math.max(0.15, tt.y + Math.sin(c.pitch) * dist),
      tt.z + Math.cos(c.yaw) * Math.cos(c.pitch) * dist,
    );
    cam.lookAt(tt);
    cam.fov = 50;
    // le brouillard sombre suit le zoom : le chariot reste net, l'entrepôt s'estompe derrière
    const fog = this.app.scene.fog;
    if (fog && this.savedBg) { fog.near = c.dist + 2.5; fog.far = c.dist + 14; }
    // décale l'image pour centrer le chariot dans l'espace libre (hors navigation et panneau des pièces)
    const W = window.innerWidth, H = window.innerHeight;
    if (fr.frame) {
      const r = $('#xp-view').getBoundingClientRect();
      cam.aspect = r.width / r.height;
      cam.clearViewOffset();
    } else if (fr.cx !== W / 2 || fr.cy !== H / 2) cam.setViewOffset(W, H, W / 2 - fr.cx, H / 2 - fr.cy, W, H);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    if (fr.frame && this.lastBox) this.centerInFrame(cam, dist, k);
    this.updateOcclusion(dt);
  }

  // Catalogue : le centre de la silhouette (coins de la boîte projetés à l'écran) va au centre de la partie
  // visible du cadre, sous la barre des vues et au-dessus de la consigne « Glisser pour tourner ».
  // Sans zoom choisi par l'utilisateur, la silhouette occupe environ 80 % de cette zone.
  centerInFrame(cam, dist, k) {
    const view = $('#xp-view');
    if (!view) return;
    const r = view.getBoundingClientRect();
    if (r.height < 40) return;
    const bar = view.querySelector('.xv-views'), hint = view.querySelector('.xv-hint');
    const top = bar ? bar.getBoundingClientRect().bottom - r.top + 6 : 0;
    const bot = hint ? r.bottom - hint.getBoundingClientRect().top + 4 : 0;
    const y1 = 1 - 2 * top / r.height, y0 = -1 + 2 * bot / r.height;   // zone utile en coordonnées écran (−1…1)
    const b = this.lastBox, v = new THREE.Vector3();
    let minX = 9, maxX = -9, minY = 9, maxY = -9;
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam);
      if (v.z > 1) return;   // un coin derrière la caméra : pas de correction
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x); minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    const ex = (minX + maxX) / 2, ey = (minY + maxY) / 2 - (y0 + y1) / 2;
    // écart à l'écran → déplacement du point visé dans le plan de l'image (droite et haut de la caméra)
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    const g = Math.min(1, k * 1.5);
    this.frameAdj.addScaledVector(right, ex * dist * th * cam.aspect * g).addScaledVector(up, ey * dist * th * g);
    if (this.frameAdj.length() > 3) this.frameAdj.setLength(3);
    // échelle : silhouette ≈ 80 % de la zone utile
    const s = Math.max((maxX - minX) / 2, (maxY - minY) / (y1 - y0)) / 0.8;
    if (Number.isFinite(s) && s > 0.05) this.fitScale = clampN((this.fitScale || 1) * (1 + (s - 1) * g * 0.6), 0.3, 3);
  }

  // Zone de l'écran laissée libre par la navigation et le panneau des pièces :
  // centre (cx, cy) et recul de la caméra (zoom) pour que le chariot y tienne en entier.
  freeArea() {
    const W = window.innerWidth, H = window.innerHeight;
    if (document.body.classList.contains('xp-catalog')) return { cx: W / 2, cy: H / 2, zoom: 1, frame: true };
    let left = 0, right = W, top = 0, bottom = H;
    const nav = document.querySelector('#side-nav');
    if (nav && nav.offsetParent !== null) {
      const r = nav.getBoundingClientRect();
      if (!document.body.classList.contains('phone-ui')) left = r.right; else top = r.bottom;
    }
    const pane = document.querySelector('#xp-right');
    const p = pane && pane.offsetParent !== null ? pane.getBoundingClientRect() : null;
    if (p && p.width > 0) {
      if (p.top > H * 0.35 && p.left < W * 0.3) bottom = Math.min(bottom, p.top);   // panneau en bas
      else right = Math.min(right, p.left);                                       // panneau à droite
    }
    if (W <= 800 && right === W && bottom === H && top === 0) return { cx: W / 2, cy: H / 2, zoom: 1, fw: W, fh: H };
    const fw = Math.max(80, right - left), fh = Math.max(80, bottom - top);
    // sur grand écran, la zone libre a toute la hauteur : aucun recul ; sur téléphone, on recule
    const need = H / Math.min(fh, fw * 1.25);
    return { cx: (left + right) / 2, cy: (top + bottom) / 2, zoom: Math.min(1.9, Math.max(1, Math.pow(need, 0.75))), fw, fh };
  }

  pick(clientX, clientY) {
    const touchQ = this.quiz && this.quiz.touch && !this.quiz.answered;
    if (document.body.classList.contains('xp-quiz') && !touchQ) return;
    const v = new THREE.Vector2((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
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

export function clampExplore(orbit) {
  orbit.pitch = clamp(orbit.pitch, -0.2, 1.5);
  orbit.dist = clamp(orbit.dist, 0.8, 12);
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
