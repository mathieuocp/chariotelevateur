import * as THREE from 'three';
import { PARTS, PART_CATS } from './parts.js';
import { SPEC } from './forklift.js';
import { clamp, lerp } from './geom.js';

// ---------------------------------------------------------------------------
// Mode « Découvrir le chariot » : visite guidée 3D pièce par pièce.
// ---------------------------------------------------------------------------

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const deg = Math.PI / 180;
const POSE = { x: -4, z: -11, h: 0.5 };
// Arrière-plan sombre pendant l'exploration : le chariot jaune ressort mieux que sur l'entrepôt clair
const XP_BG = 0x1d242d;
const HL_COLOR = 0xffb000;
// Durée de l'animation de chaque pièce : 2 cycles, puis arrêt (bouton « Revoir l'animation »)
const ANIM_DUR = {
  lift: 4 * Math.PI / 0.8, tilt: 4 * Math.PI / 1.1, steer: 4 * Math.PI, horn: 3.6, belt: 6, key: 6,
  'pedal-acc': 2 * Math.PI, 'pedal-brake': 2 * Math.PI, 'pedal-inch': 2 * Math.PI, dir: 9.6, park: 6,
  'lever-lift': 4 * Math.PI / 0.8, 'lever-tilt': 4 * Math.PI / 1.1, 'lever-aux': 4 * Math.PI / 1.5,
  beacon: 5, spot: 5, alarm: 3.6,
};

function fade(o) {
  const mt = o.material;
  o.userData.fadeOrig = { opacity: mt.opacity, transparent: mt.transparent, depthWrite: mt.depthWrite };
  mt.transparent = true; mt.opacity = Math.min(mt.opacity, 0.14); mt.depthWrite = false; mt.needsUpdate = true;
}
function unfade(o) {
  const f = o.userData.fadeOrig;
  if (!f) return;
  Object.assign(o.material, f);
  o.material.needsUpdate = true;
  delete o.userData.fadeOrig;
}

export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = 0;
    this.t = 0;
    this.cam = { target: new THREE.Vector3(), yaw: 0, pitch: 0.4, dist: 5 };
    // Mise en évidence de la pièce : contour (visible à travers les autres pièces) + teinte lumineuse
    this.lineMat = new THREE.LineBasicMaterial({ color: HL_COLOR, depthTest: false, transparent: true, opacity: 0.9 });
    this.hl = null;
    this.hlVisible = false;
    this.buildList();
    this.ray = new THREE.Raycaster();
    this.ray.params.Line.threshold = 0.01;
  }

  buildList() {
    let html = '';
    for (const cat of PART_CATS) {
      html += `<div class="xp-cat">${esc(cat)}</div>`;
      PARTS.forEach((p, i) => { if (p.cat === cat) html += `<button class="xp-item" data-part="${i}">${esc(p.name)}</button>`; });
    }
    $('#xp-list').innerHTML = html;
    $('#xp-list').addEventListener('click', (e) => {
      const b = e.target.closest('[data-part]');
      if (b) this.select(+b.dataset.part);
    });
  }

  start(partId, quiz = false) {
    const app = this.app, fl = app.fl;
    this.quiz = null;
    document.body.classList.toggle('xp-quiz', quiz);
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
    sc.fog = new THREE.Fog(XP_BG, 6, 20);
    const i = Math.max(0, PARTS.findIndex((p) => p.id === partId));
    this.snap = true;
    this.select(i);
  }

  exit() {
    const app = this.app;
    document.body.classList.remove('xp-quiz');
    this.quiz = null;
    $('#xp-label').style.display = '';
    $('#explore').classList.add('hidden');
    this.hlVisible = false;
    this.setHighlight(null);
    this.isolateMaterials(false);
    if (this.savedBg) { app.scene.background = this.savedBg.bg; app.scene.fog = this.savedBg.fog; this.savedBg = null; }
    app.camera.clearViewOffset();
    app.camera.updateProjectionMatrix();
    app.fl.controlsOverride = false;
    app.mode = 'menu';
    app.resetIdle();
    app.showScreen('#menu');
    app.selectTab('discover');
  }

  // Matériaux propres à chaque pièce pendant l'exploration (pour pouvoir rendre
  // transparentes celles qui cachent la pièce étudiée), restaurés à la sortie.
  isolateMaterials(on) {
    this.app.fl.root.traverse((o) => {
      if (!o.isMesh) return;
      if (on && !o.userData.origMat) { o.userData.origMat = o.material; o.material = o.material.clone(); }
      else if (!on && o.userData.origMat) { o.material.dispose(); o.material = o.userData.origMat; delete o.userData.origMat; }
    });
    this.faded = new Set();
  }

  // Met en évidence les maillages d'une pièce (id) ; null = retire la mise en évidence
  setHighlight(id) {
    if (this.hl) {
      for (const { mesh, emissive, intensity } of this.hl.meshes) { mesh.material.emissive.copy(emissive); mesh.material.emissiveIntensity = intensity; }
      for (const l of this.hl.lines) { l.parent.remove(l); l.geometry.dispose(); }
      this.hl = null;
    }
    if (!id) return;
    const hl = { id, meshes: [], lines: [] };
    for (const obj of this.app.fl.partObjs[id] || []) {
      obj.traverse((o) => {
        if (!o.isMesh) return;
        if (o.material.emissive) hl.meshes.push({ mesh: o, emissive: o.material.emissive.clone(), intensity: o.material.emissiveIntensity });
        // pièces très arrondies (volant, tores…) : un contour d'arêtes ferait une toile d'araignée, la teinte suffit
        const g = o.geometry;
        const tris = (g.index ? g.index.count : g.attributes.position.count) / 3;
        if (tris > 200) return;
        const line = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), this.lineMat);
        line.renderOrder = 999;
        line.raycast = () => {};
        o.add(line);
        hl.lines.push(line);
      });
    }
    this.hl = hl;
  }

  // Teinte : 2 pulsations à la sélection, puis une lueur fixe et discrète
  updateHighlight() {
    if (!this.hl) return;
    const t = (performance.now() - this.hlT0) / 1000;
    const k = t < 1.6 ? 0.12 + 0.5 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 0.8)) : 0.22;
    for (const { mesh } of this.hl.meshes) { mesh.material.emissive.setHex(HL_COLOR); mesh.material.emissiveIntensity = k; }
    for (const l of this.hl.lines) l.visible = this.hlVisible;
  }

  // Rend semi-transparentes les pièces situées entre la caméra et la pièce étudiée
  updateOcclusion() {
    const fl = this.app.fl, cam = this.app.camera;
    const id = PARTS[this.idx].id;
    const targets = [];
    const b = this.lastBox;
    if (!b) return;
    const sz = b.getSize(new THREE.Vector3());
    // grosses pièces (châssis, mât…) : pas de transparence, elles sont déjà bien visibles
    if (sz.x * sz.y * sz.z > 0.9) {
      for (const o of this.faded) unfade(o);
      this.faded = new Set();
      return;
    }
    const c = b.getCenter(new THREE.Vector3());
    targets.push(c);
    for (const sx of [-0.35, 0.35]) for (const sy of [-0.35, 0.35]) for (const sz of [-0.35, 0.35]) {
      targets.push(new THREE.Vector3(c.x + (b.max.x - b.min.x) * sx, c.y + (b.max.y - b.min.y) * sy, c.z + (b.max.z - b.min.z) * sz));
    }
    const hide = new Set();
    for (const t of targets) {
      const dir = t.clone().sub(cam.position);
      const dist = dir.length();
      this.ray.set(cam.position, dir.normalize());
      this.ray.far = dist - 0.02;
      for (const h of this.ray.intersectObject(fl.root, true)) {
        const o = h.object;
        if (!o.isMesh || !o.visible || o.userData.part === id) continue;
        hide.add(o);
      }
    }
    this.ray.far = Infinity;
    for (const o of this.faded) if (!hide.has(o)) unfade(o);
    for (const o of hide) if (!this.faded.has(o)) fade(o);
    this.faded = hide;
  }

  restPose() {
    const fl = this.app.fl;
    fl.forkY = 0; fl.tilt = 0; fl.steer = 0; fl.engineOn = false; fl.horn = false;
    fl.belt = false; fl.showSpots = false; fl.lifting = 0;
    for (const p of Object.values(fl.pedals)) p.rotation.x = 0;
    for (const l of fl.levers) l.rotation.x = -0.3;
    fl.dirLever.rotation.y = 0;
    fl.parkLever.rotation.x = -0.5;
    fl.key.rotation.z = 0;
  }

  select(i) {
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
    $('#xp-cat').textContent = p.cat;
    $('#xp-name').textContent = p.name;
    $('#xp-desc').textContent = p.desc;
    $('#xp-sim').innerHTML = p.sim ? `<b>🎮 Dans le simulateur :</b> ${esc(p.sim)}` : '';
    $('#xp-sim').classList.toggle('hidden', !p.sim);
    $('#xp-safety').innerHTML = `<b>⚠ Sécurité :</b> ${esc(p.safety)}`;
    $('#xp-count').textContent = `${this.idx + 1} / ${n}`;
    const ab = $('#xp-anim');
    ab.classList.toggle('hidden', !p.anim);
    ab.textContent = '⏸ Arrêter l\'animation';
    $('#xp-label').textContent = p.name;
    document.querySelectorAll('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    const act = document.querySelector('.xp-item.active');
    if (act) act.scrollIntoView({ block: 'nearest' });
  }

  // ------------------------------------------------------------ Activité notée
  startQuiz(n = 10) {
    const pool = PARTS.map((p, i) => i).sort(() => Math.random() - 0.5).slice(0, n);
    this.start(PARTS[pool[0]].id, true);
    this.quiz = { pool, k: 0, good: 0, errors: [], t0: performance.now() };
    this.showQuestion();
  }

  showQuestion() {
    const Q = this.quiz;
    const i = Q.pool[Q.k];
    this.snap = true;
    this.select(i);
    $('#xp-label').textContent = '?';
    const p = PARTS[i];
    // 3 mauvaises réponses, de préférence de la même famille de pièces
    const same = PARTS.filter((x) => x !== p && x.cat === p.cat).sort(() => Math.random() - 0.5);
    const other = PARTS.filter((x) => x !== p && x.cat !== p.cat).sort(() => Math.random() - 0.5);
    const opts = [p, ...[...same, ...other].slice(0, 3)].sort(() => Math.random() - 0.5);
    Q.answered = false;
    $('#xq-body').innerHTML = `<div class="xq-head">Activité notée · Question ${Q.k + 1} / ${Q.pool.length} · Score : ${Q.good}</div>
      <h2>Quelle est la pièce mise en évidence ?</h2>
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
    if (ok) Q.good++; else Q.errors.push({ label: `« ${PARTS[j].name} » au lieu de « ${p.name} »`, pts: Math.round(100 / Q.pool.length), t: 0, detail: '' });
    $('#xq-body').querySelectorAll('[data-xq]').forEach((b) => {
      if (+b.dataset.xq === i) b.classList.add('right');
      b.disabled = true;
    });
    if (!ok) btn.classList.add('wrong');
    $('#xp-label').textContent = p.name;
    const last = Q.k + 1 >= Q.pool.length;
    $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse !</b>' : `<b class="bad">C'était : ${esc(p.name)}.</b>`} ${esc(p.desc)}</div>
      <div class="xp-nav"><button class="primary" id="xq-next">${last ? 'Voir mon résultat' : 'Question suivante ▶'}</button></div>`;
    $('#xq-next').addEventListener('click', () => { Q.k++; if (Q.k >= Q.pool.length) this.finishQuiz(); else this.showQuestion(); });
    $('#xq-next').focus();
  }

  finishQuiz() {
    const Q = this.quiz;
    const app = this.app;
    const score = Math.round((Q.good / Q.pool.length) * 100);
    const passed = score >= app.settings.pass;
    app.saveResult({ type: 'identification', activityId: 'identification', name: app.settings.name || '(sans nom)', activity: 'Identification des pièces',
      date: new Date().toISOString(), duration: Math.round((performance.now() - Q.t0) / 1000), score, passed, steps: `${Q.good}/${Q.pool.length}`, infractions: Q.errors });
    this.hlVisible = false;
    this.setHighlight(null);
    $('#xq-body').innerHTML = `<div class="xq-head">Activité notée · Identification des pièces</div>
      <h2>Résultat</h2>
      <div class="rep-score">${score}<small style="font-size:18px">/100</small></div>
      <div class="verdict ${passed ? 'pass' : 'fail'}">${passed ? 'RÉUSSI' : 'À REPRENDRE'}</div>
      <p>${Q.good} bonne(s) réponse(s) sur ${Q.pool.length}.</p>
      ${Q.errors.length ? `<p class="note">Erreurs : ${Q.errors.map((e) => esc(e.label)).join(' · ')}</p>` : ''}
      ${app.saveReminderHtml()}
      <div class="xp-nav"><button id="xq-again">↻ Recommencer</button><button class="primary" data-act="xp-back">Retour au menu</button></div>`;
    $('#xq-again').addEventListener('click', () => this.startQuiz());
    this.quiz = null;
  }

  toggleAnim() {
    this.animOn = !this.animOn;
    if (!this.animOn) this.restPose();
    this.t = 0;
    $('#xp-anim').textContent = this.animOn ? '⏸ Arrêter l\'animation' : '▶ Revoir l\'animation';
  }

  animate(dt) {
    const fl = this.app.fl, p = PARTS[this.idx];
    if (!this.animOn || !p.anim) return;
    const t = (this.t += dt);
    if (t >= (ANIM_DUR[p.anim] || 6)) {
      this.animOn = false;
      this.restPose();
      $('#xp-anim').textContent = '▶ Revoir l\'animation';
      return;
    }
    const wave = 0.5 - 0.5 * Math.cos(t * 2);
    switch (p.anim) {
      case 'lift': fl.forkY = 1.25 * (1 - Math.cos(t * 0.8)); break;
      case 'tilt': fl.tilt = Math.sin(t * 1.1) > 0 ? Math.sin(t * 1.1) * SPEC.tiltMax : Math.sin(t * 1.1) * -SPEC.tiltMin; break;
      case 'steer': fl.steer = Math.sin(t * 1.0) * SPEC.maxSteer; break;
      case 'horn': fl.horn = (t % 1.8) < 0.5; break;
      case 'belt': fl.belt = (t % 3) < 1.5; break;
      case 'key': fl.key.rotation.z = (t % 3) < 1.5 ? -1.2 : 0; fl.engineOn = (t % 3) < 1.5; break;
      case 'pedal-acc': fl.pedals['pedale-acc'].rotation.x = 0.3 * wave; break;
      case 'pedal-brake': fl.pedals['pedale-frein'].rotation.x = 0.3 * wave; break;
      case 'pedal-inch': fl.pedals['pedale-approche'].rotation.x = 0.3 * wave; break;
      case 'dir': fl.dirLever.rotation.y = [-0.35, 0, 0.35, 0][Math.floor(t / 1.2) % 4]; break;
      case 'park': fl.parkLever.rotation.x = (t % 3) < 1.5 ? -0.5 : 0.3; break;
      case 'lever-lift': fl.levers[0].rotation.x = -0.3 - 0.35 * Math.sin(t * 0.8); fl.forkY = 1.0 * (1 - Math.cos(t * 0.8)); break;
      case 'lever-tilt': fl.levers[1].rotation.x = -0.3 - 0.35 * Math.cos(t * 1.1); fl.tilt = Math.sin(t * 1.1) * 6 * deg; break;
      case 'lever-aux': fl.levers[2].rotation.x = -0.3 - 0.3 * Math.sin(t * 1.5); break;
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
    const objs = fl.partObjs[PARTS[this.idx].id] || [];
    const b = new THREE.Box3();
    fl.root.updateMatrixWorld(true);
    for (const o of objs) b.expandByObject(o);
    if (b.isEmpty()) return;
    this.lastBox = b.clone();
    const c = b.getCenter(new THREE.Vector3());
    if (this.snap) { this.cam.target.copy(c); this.snap = false; this.cam.yaw = this.app.orbit.yaw; this.cam.pitch = this.app.orbit.pitch; this.cam.dist = this.app.orbit.dist; }
    else this.cam.target.lerp(c, Math.min(1, dt * 4));
    // étiquette flottante au-dessus de la pièce
    if (!this.hlVisible) { $('#xp-label').style.display = 'none'; return; }
    const top = new THREE.Vector3(c.x, b.max.y + 0.05, c.z).project(this.app.camera);
    const lab = $('#xp-label');
    lab.style.left = `${(top.x * 0.5 + 0.5) * window.innerWidth}px`;
    lab.style.top = `${(-top.y * 0.5 + 0.5) * window.innerHeight}px`;
    lab.style.display = top.z < 1 ? 'block' : 'none';
  }

  updateCamera(dt) {
    const o = this.app.orbit, c = this.cam, cam = this.app.camera;
    const k = Math.min(1, dt * 4);
    let dy = o.yaw - c.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    c.yaw += dy * k; c.pitch = lerp(c.pitch, o.pitch, k); c.dist = lerp(c.dist, o.dist, k);
    const t = c.target;
    cam.position.set(
      t.x + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist,
      Math.max(0.15, t.y + Math.sin(c.pitch) * c.dist),
      t.z + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist,
    );
    cam.lookAt(t);
    cam.fov = 50;
    // le brouillard sombre suit le zoom : le chariot reste net, l'entrepôt s'estompe derrière
    const fog = this.app.scene.fog;
    if (fog && this.savedBg) { fog.near = c.dist + 2.5; fog.far = c.dist + 14; }
    // décale l'image pour centrer la pièce dans la zone libre entre la liste et la fiche
    const W = window.innerWidth, H = window.innerHeight;
    const side = document.querySelector('#xp-side').getBoundingClientRect();
    const card = document.querySelector('#xp-card').getBoundingClientRect();
    if (W > 800 && card.left > side.right) {
      const cx = (side.right + card.left) / 2;
      cam.setViewOffset(W, H, W / 2 - cx, 0, W, H);
    } else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    this.updateOcclusion();
  }

  pick(clientX, clientY) {
    if (document.body.classList.contains('xp-quiz')) return;
    const v = new THREE.Vector2((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.ray.setFromCamera(v, this.app.camera);
    const hits = this.ray.intersectObject(this.app.fl.root, true);
    for (const h of hits) {
      let o = h.object;
      if (!o.visible || (this.faded && this.faded.has(o))) continue;
      const id = o.userData.part;
      if (id) { const i = PARTS.findIndex((p) => p.id === id); if (i >= 0) { this.select(i); return; } }
    }
  }
}

export function clampExplore(orbit) {
  orbit.pitch = clamp(orbit.pitch, -0.2, 1.5);
  orbit.dist = clamp(orbit.dist, 0.8, 12);
}
