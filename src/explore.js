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

export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = 0;
    this.t = 0;
    this.cam = { target: new THREE.Vector3(), yaw: 0, pitch: 0.4, dist: 5 };
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.box = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xffd400, transparent: true, opacity: 0.16, depthTest: false, depthWrite: false }));
    this.edges = new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), new THREE.LineBasicMaterial({ color: 0xffd400, depthTest: false, transparent: true }));
    this.box.renderOrder = this.edges.renderOrder = 999;
    this.box.visible = this.edges.visible = false;
    app.scene.add(this.box, this.edges);
    this.buildList();
    this.ray = new THREE.Raycaster();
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

  start(partId) {
    const app = this.app, fl = app.fl;
    app.mode = 'explore';
    app.world.clearExercise();
    fl.reset(POSE);
    fl.controlsOverride = true;
    app.showScreen(null);
    app.input.enabled = false;
    $('#hud').classList.add('hidden');
    $('#explore').classList.remove('hidden');
    this.box.visible = this.edges.visible = true;
    const i = Math.max(0, PARTS.findIndex((p) => p.id === partId));
    this.snap = true;
    this.select(i);
  }

  exit() {
    const app = this.app;
    $('#explore').classList.add('hidden');
    this.box.visible = this.edges.visible = false;
    app.fl.controlsOverride = false;
    app.mode = 'menu';
    app.resetIdle();
    app.showScreen('#menu');
    app.selectTab('discover');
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

  toggleAnim() {
    this.animOn = !this.animOn;
    if (!this.animOn) this.restPose();
    this.t = 0;
    $('#xp-anim').textContent = this.animOn ? '⏸ Arrêter l\'animation' : '▶ Voir en action';
  }

  animate(dt) {
    const fl = this.app.fl, p = PARTS[this.idx];
    if (!this.animOn || !p.anim) return;
    const t = (this.t += dt);
    const wave = 0.5 - 0.5 * Math.cos(t * 2);
    switch (p.anim) {
      case 'lift': fl.forkY = 1.25 * (1 - Math.cos(t * 0.8)); break;
      case 'tilt': fl.tilt = Math.sin(t * 1.1) > 0 ? Math.sin(t * 1.1) * SPEC.tiltMax : Math.sin(t * 1.1) * -SPEC.tiltMin; break;
      case 'steer': fl.steer = Math.sin(t * 1.0) * SPEC.maxSteer; break;
      case 'horn': fl.horn = (t % 1.8) < 0.5; break;
      case 'belt': fl.belt = (t % 3) < 1.5; break;
      case 'key': fl.key.rotation.z = (t % 3) < 1.5 ? -1.2 : 0; fl.engineOn = (t % 3) < 1.5; break;
      case 'pedal-acc': fl.pedals['pedale-acc'].rotation.x = -0.35 * wave; break;
      case 'pedal-brake': fl.pedals['pedale-frein'].rotation.x = -0.35 * wave; break;
      case 'pedal-inch': fl.pedals['pedale-approche'].rotation.x = -0.35 * wave; break;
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
    // boîte de surbrillance autour de la pièce
    const objs = fl.partObjs[PARTS[this.idx].id] || [];
    const b = new THREE.Box3();
    fl.root.updateMatrixWorld(true);
    for (const o of objs) b.expandByObject(o);
    if (b.isEmpty()) return;
    const size = b.getSize(new THREE.Vector3()).addScalar(0.06);
    const c = b.getCenter(new THREE.Vector3());
    this.box.position.copy(c); this.box.scale.copy(size);
    this.edges.position.copy(c); this.edges.scale.copy(size);
    const pulse = 0.12 + 0.08 * Math.sin(performance.now() / 250);
    this.box.material.opacity = pulse;
    if (this.snap) { this.cam.target.copy(c); this.snap = false; this.cam.yaw = this.app.orbit.yaw; this.cam.pitch = this.app.orbit.pitch; this.cam.dist = this.app.orbit.dist; }
    else this.cam.target.lerp(c, Math.min(1, dt * 4));
    // étiquette flottante au-dessus de la pièce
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
    cam.fov = 50; cam.updateProjectionMatrix();
  }

  pick(clientX, clientY) {
    const v = new THREE.Vector2((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.ray.setFromCamera(v, this.app.camera);
    const hits = this.ray.intersectObject(this.app.fl.root, true);
    for (const h of hits) {
      let o = h.object;
      if (!o.visible) continue;
      const id = o.userData.part;
      if (id) { const i = PARTS.findIndex((p) => p.id === id); if (i >= 0) { this.select(i); return; } }
    }
  }
}

export function clampExplore(orbit) {
  orbit.pitch = clamp(orbit.pitch, -0.2, 1.5);
  orbit.dist = clamp(orbit.dist, 0.8, 12);
}
