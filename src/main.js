import * as THREE from 'three';
import { World, ZONES, RACK, START_POSE, DOCK, RAMP, PLATFORM } from './world.js';
import { PROCEDURES } from './procedures.js';
import { Forklift, capacityAt } from './forklift.js';
import { Safety, RULES } from './rules.js';
import { EXERCISES, startPedestrians } from './exercises.js';
import { DEMOS, updateDemoFx } from './demos.js';
import { Input } from './input.js';
import { Sfx } from './audio.js';
import { PadNav } from './padnav.js';
import { Explorer, clampExplore } from './explore.js';
import { PARTS, PART_CATS, INTRO } from './parts.js';
import { VERSION } from './version.js';
import { PHYS, massProps, forwardTipRatio } from './physics.js';
import { Records, download, readFiles, slug, csvLine, normName, POSTE_FORMAT } from './records.js';
import { PupitreUI } from './pupitre-ui.js';
import { CHECKLIST, QUIZ, THEORY } from './data.js';
import { localToWorld, clamp, lerp } from './geom.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// En-tête des rapports imprimables : logo adapté au thème à l'écran, logo foncé à l'impression (papier blanc)
const LOGOS_HTML = `<div class="rep-logos">
  <img class="logo-pavillon screen-only on-dark" src="assets/logo-pavillon-avenir.png" alt="Pavillon de l'Avenir — Centre de formation professionnelle">
  <img class="logo-pavillon screen-only on-light" src="assets/logo-pavillon-avenir-fonce.png" alt="Pavillon de l'Avenir — Centre de formation professionnelle">
  <img class="logo-pavillon print-only" src="assets/logo-pavillon-avenir-fonce.png" alt="Pavillon de l'Avenir — Centre de formation professionnelle">
  <span class="logo-css-wrap"><img class="logo-css" src="assets/logo-css-kamouraska-riviere-du-loup.png" alt="Centre de services scolaire de Kamouraska–Rivière-du-Loup — Québec"></span>
</div>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtTime = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ----------------------------------------------------------- Stockage local
const store = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
};

const CAMS = [
  { id: 'cab', label: 'Cabine' },
  { id: 'chase', label: 'Extérieure' },
  { id: 'fork', label: 'Fourches' },
  { id: 'top', label: 'Dessus' },
];

class App {
  constructor() {
    this.settings = Object.assign({ inspection: true, sound: true, quality: 'high', touch: false, pass: 75, name: '', theme: 'light', scale: 'auto' }, store.get('settings', {}));
    this.mode = 'menu';
    this.camIdx = 0;
    this.camYaw = 0; this.camPitch = -0.12;
    this.orbit = { yaw: 0.6, pitch: 0.9, dist: 16 };
    this.elapsed = 0;
    this.lastHud = 0;
    this.initRenderer();
    this.world = new World(this.scene);
    this.fl = new Forklift(this.scene);
    this.fl.reset(START_POSE);
    this.sfx = new Sfx();
    this.sfx.setMuted(!this.settings.sound);
    this.input = new Input();
    this.safety = new Safety(this.world, this.fl, (t, lvl, why) => this.toast(t, lvl, why));
    this.fl.on((type, d) => this.onFlEvent(type, d));
    this.input.onAction((a) => this.action(a));
    this.input.bindTouch($('#hud'));
    this.padnav = new PadNav(this);
    this.explorer = new Explorer(this);
    this.world.onImpact = (s) => this.sfx.thud(Math.min(1, 0.25 + s / 5));
    this.world.onDockEvent = (type) => {
      if (type === 'trailer_moved' && this.mode === 'play') this.safety.penalty('trailer_moved');
    };
    this.records = new Records();
    this.pupUI = new PupitreUI(this);
    window.addEventListener('beforeunload', (e) => {
      if (this.settings.name && this.records.unexported(this.settings.name).length) { e.preventDefault(); e.returnValue = ''; }
    });
    this.bindUI();
    this.applyTouch();
    this.applyLook();
    window.addEventListener('resize', () => { if (this.settings.scale === 'auto') this.applyLook(); });
    this.buildMenu();
    this.clock = new THREE.Clock();
    $('#loading').classList.add('hidden');
    this.showSlide(0);
    this.showWelcome();
    this.loop();
  }

  // ------------------------------------------------------------- Rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio, this.settings.quality === 'low' ? 1 : 2));
    r.setSize(window.innerWidth, window.innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.3;   // entrepôt bien éclairé (lisible sur un téléviseur)
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0xc9d3dd);
    s.fog = new THREE.Fog(0xc9d3dd, 50, 120);
    s.add(new THREE.HemisphereLight(0xffffff, 0x8a9098, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(14, 30, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -34; sc.right = 34; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 80;
    sun.shadow.bias = -0.0005;
    s.add(sun);
    this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.05, 200);
    this.camera.position.set(-10, 14, -24);
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      r.setSize(window.innerWidth, window.innerHeight);
    });
    // Regard à la souris
    const el = r.domElement;
    let drag = null;
    let downAt = null;
    el.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; downAt = { x: e.clientX, y: e.clientY }; });
    window.addEventListener('pointerup', (e) => {
      if (downAt && this.mode === 'explore' && e.target === el && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 6) this.explorer.pick(e.clientX, e.clientY);
      drag = null; downAt = null;
    });
    el.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
      const cam = CAMS[this.camIdx].id;
      if (this.mode === 'explore') {
        this.orbit.yaw -= dx * 0.006;
        this.orbit.pitch += dy * 0.004;
        clampExplore(this.orbit);
      } else if (cam === 'top' || cam === 'chase') {
        this.orbit.yaw -= dx * 0.006;
        this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.004, 0.15, 1.45);
      } else {
        this.camYaw = clamp(this.camYaw - dx * 0.005, -2.6, 2.6);
        this.camPitch = clamp(this.camPitch - dy * 0.004, -1.0, 0.8);
      }
    });
    el.addEventListener('dblclick', () => { this.camYaw = 0; this.camPitch = -0.12; });
    el.addEventListener('wheel', (e) => {
      this.orbit.dist = this.orbit.dist * (e.deltaY > 0 ? 1.1 : 0.9);
      if (this.mode === 'explore') clampExplore(this.orbit); else this.orbit.dist = clamp(this.orbit.dist, 5, 45);
    }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (this.mode !== 'explore') return;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this.explorer.select(this.explorer.idx + 1);
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.explorer.select(this.explorer.idx - 1);
      if (e.code === 'Escape') this.explorer.exit();
      if (e.code === 'Space') { e.preventDefault(); this.explorer.toggleAnim(); }
    });
  }

  updateCamera(dt, lookBack) {
    const cam = this.camera, fl = this.fl;
    if (this.mode === 'explore') { this.explorer.updateCamera(dt); return; }
    let mode = CAMS[this.camIdx].id;
    let back = lookBack;
    if (this.mode === 'menu' || this.mode === 'inspection' || this.mode === 'brief') {
      const t = performance.now() / 1000 * 0.05;
      cam.position.set(Math.cos(t) * 30, 16, -3 + Math.sin(t) * 22);
      cam.lookAt(0, 0, -2);
      cam.fov = 55; cam.updateProjectionMatrix();
      fl.driver.visible = true;
      return;
    }
    if (this.mode === 'proc' && this.proc) {
      const c = this.proc.cam, k = Math.min(1, dt * 2.5);
      cam.position.lerp(new THREE.Vector3(...c.pos), k);
      this.procLook = (this.procLook || new THREE.Vector3(...c.look)).lerp(new THREE.Vector3(...c.look), k);
      cam.lookAt(this.procLook);
      cam.fov = 55;
      // la scène est décalée vers la gauche pour rester visible à côté du panneau
      const W = innerWidth, H = innerHeight, off = W > 760 ? Math.min(260, W * 0.2) : 0;
      if (off) cam.setViewOffset(W, H, off, 0, W, H); else cam.clearViewOffset();
      cam.updateProjectionMatrix();
      fl.driver.visible = false;
      return;
    }
    if (this.mode === 'demo' && this.demoCam) {
      const c = this.demoCam;
      const k = this.camSnap ? 1 : Math.min(1, dt * 3);
      if (c.mode === 'cab') this.camSnap = false;
      if (c.mode === 'orbit') {
        // balayage lent autour du chariot, toujours du côté intérieur du bâtiment (jamais dans un mur)
        if (this.orbitBase === undefined) this.orbitBase = Math.atan2(0 - fl.x, -3 - fl.z);
        const yaw = this.orbitBase + Math.sin(this.demoT * (c.speed ?? 0.3)) * 0.8;
        const r = c.r || 8;
        const px = clamp(fl.x + Math.sin(yaw) * r, -29, 29), pz = clamp(fl.z + Math.cos(yaw) * r, -19.3, 13.3);
        cam.position.lerp(new THREE.Vector3(px, c.h || 4, pz), k);
        cam.lookAt(fl.x, 1.1, fl.z);
        cam.fov = 55; cam.updateProjectionMatrix();
        fl.driver.visible = true;
        this.camSnap = false;
        return;
      }
      if (c.mode === 'fixed') {
        cam.position.lerp(new THREE.Vector3(...c.pos), k);
        this.camSnap = false;
        cam.lookAt(...c.look);
        cam.fov = 55; cam.updateProjectionMatrix();
        fl.driver.visible = true;
        return;
      }
      if (c.mode === 'follow') {
        const p = localToWorld(fl.x, fl.z, this.demoHeading, c.offset[0], c.offset[2]);
        // toujours à l'intérieur du bâtiment (sinon on ne voit que le mur)
        const px = clamp(p.x, -29, 29), pz = clamp(p.z, -19.3, 13.3);
        cam.position.lerp(new THREE.Vector3(px, c.offset[1], pz), this.camSnap ? 1 : Math.min(1, dt * 2.5));
        this.camSnap = false;
        cam.lookAt(fl.x, 1.2, fl.z);
        cam.fov = 55; cam.updateProjectionMatrix();
        fl.driver.visible = true;
        return;
      }
      mode = 'cab';
      back = !!c.back;
    }
    fl.driver.visible = mode !== 'cab';
    if (mode === 'cab') {
      const p = new THREE.Vector3();
      fl.cabAnchor.getWorldPosition(p);
      const yawTarget = back ? Math.PI * 0.92 : this.camYaw;
      this.curYaw = lerp(this.curYaw ?? 0, yawTarget, Math.min(1, dt * 8));
      const yaw = fl.h + this.curYaw;
      const pitch = back ? -0.15 : this.camPitch;
      cam.position.copy(p);
      const d = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
      if (fl.tipping) cam.position.y = Math.max(0.6, p.y);
      cam.lookAt(p.clone().add(d));
      cam.fov = 75;
    } else if (mode === 'chase') {
      const yaw = fl.h + Math.PI + (back ? Math.PI : 0) + (this.orbit.yaw - 0.6) * 0.5;
      const dist = 7.5, hgt = 3.6;
      const target = new THREE.Vector3(fl.x + Math.sin(yaw) * dist, hgt, fl.z + Math.cos(yaw) * dist);
      cam.position.lerp(target, Math.min(1, dt * 4));
      const look = localToWorld(fl.x, fl.z, fl.h, 0, 1.0);
      cam.lookAt(look.x, 1.2 + fl.forkY * 0.3, look.z);
      cam.fov = 60;
    } else if (mode === 'fork') {
      const p = new THREE.Vector3();
      fl.forkCamAnchor.getWorldPosition(p);
      cam.position.copy(p);
      const yaw = fl.h + this.camYaw * 0.3;
      const pitch = -0.08 + this.camPitch * 0.3;
      cam.lookAt(p.x + Math.sin(yaw) * Math.cos(pitch), p.y + Math.sin(pitch), p.z + Math.cos(yaw) * Math.cos(pitch));
      cam.fov = 70;
    } else {
      const o = this.orbit;
      cam.position.set(fl.x + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist, Math.sin(o.pitch) * o.dist, fl.z + Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist);
      cam.lookAt(fl.x, 0.8, fl.z);
      cam.fov = 55;
    }
    cam.updateProjectionMatrix();
  }

  // ------------------------------------------------------------- Boucle
  loop() {
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(0.05, this.clock.getDelta());
    let lookBack = false;
    this.padnav.poll(dt);
    if (this.mode === 'play') {
      const inp = this.input.get();
      lookBack = inp.lookBack;
      this.applyPupitreStates(inp);
      this.fl.horn = inp.horn;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      for (let i = 0; i < steps; i++) {
        if (inp.horn) this.fl.lastHorn = this.fl.time;
        this.fl.update(dt / steps, inp, this.world);
      }
      this.world.update(dt, this.fl);
      this.safety.update(dt);
      this.elapsed += dt;
      this.updateSteps();
      if (this.safety.failed && !this.failT) this.failT = this.elapsed;
      if (this.failT && this.elapsed - this.failT > 3.5) this.finish();
      if (this.safety.warn && this.fl.stability > 0.6 && Math.floor(this.elapsed * 4) % 2 === 0) {
        if (!this.alarmT || this.elapsed - this.alarmT > 0.5) { this.alarmT = this.elapsed; this.sfx.alarm(); }
      }
    } else if (this.mode === 'demo') {
      this.updateDemo(dt);
    } else if (this.mode === 'explore') {
      this.explorer.update(dt);
    } else if (this.mode === 'menu') {
      this.world.update(dt, null);
      if ($('#tab-help').classList.contains('active')) this.pupUI.update();
    }
    this.sfx.update({ engineOn: this.fl.engineOn && (this.mode === 'play' || this.mode === 'demo'), v: this.fl.v, lifting: this.fl.lifting, horn: this.fl.horn && (this.mode === 'play' || this.mode === 'demo' || this.mode === 'explore') }, performance.now() / 1000);
    this.updateCamera(dt, lookBack);
    if (this.mode === 'play' || this.mode === 'demo') this.updateHud();
    this.renderer.render(this.scene, this.camera);
  }

  // ------------------------------------------------------------- Actions
  action(a) {
    this.sfx.init();
    const fl = this.fl;
    if (a === 'mute') { this.settings.sound = !this.settings.sound; this.sfx.setMuted(!this.settings.sound); this.saveSettings(); this.syncSettingsUI(); return; }
    if (this.mode === 'pause' && a === 'pause') { this.resume(); return; }
    if (a === 'controls') { if (this.mode === 'play') this.toggleControls(); return; }
    if (this.mode !== 'play') return;
    switch (a) {
      case 'belt': fl.belt = !fl.belt; this.toast(fl.belt ? 'Ceinture attachée' : 'Ceinture détachée', fl.belt ? 'good' : 'info'); break;
      case 'engine':
        if (!fl.engineOn && !fl.parkBrake) this.toast('Conseil : serrez le frein de stationnement avant de démarrer.', 'info');
        fl.engineOn = !fl.engineOn;
        if (!fl.engineOn) fl.v = Math.sign(fl.v) * Math.min(Math.abs(fl.v), 0.5);
        break;
      case 'park':
        if (!fl.parkBrake && Math.abs(fl.v) > 0.5) { this.toast('Immobilisez le chariot avant de serrer le frein de stationnement.', 'info'); break; }
        fl.parkBrake = !fl.parkBrake; break;
      case 'camera':
        this.camIdx = (this.camIdx + 1) % CAMS.length;
        this.camYaw = 0; this.camPitch = -0.12;
        $('#cam-label').textContent = CAMS[this.camIdx].label;
        break;
      case 'pause': this.pause(); break;
      case 'dock-lock':
      case 'dock-level': {
        const w = this.world, P = DOCK.panel;
        if (Math.hypot(fl.x - P.x, fl.z - (P.z + 2)) > 6) { this.toast('Commande du quai : approchez-vous du poste de commande du quai 1.', 'info'); break; }
        if (Math.abs(fl.v) > 0.1) { this.toast('Immobilisez d\'abord le chariot pour utiliser le poste de quai.', 'info'); break; }
        if (a === 'dock-lock') this.toast(w.dockToggleLock() ? 'Retenue de remorque engagée : voyant VERT, entrée permise.' : 'Retenue de remorque libérée : voyant ROUGE.', 'good');
        else if (!w.dock.trailer) this.toast('Aucune remorque à quai.', 'info');
        else this.toast(w.dockToggleLeveler() ? 'Niveleur : la lèvre se déploie sur la remorque.' : 'Niveleur : la lèvre se replie.', 'good');
        break;
      }
    }
  }

  // Le pupitre a des commandes à position fixe (clé, boucle de ceinture, levier de frein) :
  // on recopie leur état quand il change (le clavier reste utilisable entre-temps).
  applyPupitreStates(inp) {
    const fl = this.fl;
    if (!inp.abs) { this.pupAbs = null; return; }
    const p = this.pupAbs || {};
    const a = inp.abs;
    if (a.belt !== p.belt) { fl.belt = a.belt; if (p.belt !== undefined) this.toast(a.belt ? 'Ceinture attachée' : 'Ceinture détachée', a.belt ? 'good' : 'info'); }
    if (a.engine !== p.engine) { if (a.engine && !fl.engineOn && !fl.parkBrake && p.engine !== undefined) this.toast('Conseil : serrez le frein de stationnement avant de démarrer.', 'info'); fl.engineOn = a.engine; }
    if (a.park !== p.park) {
      if (a.park && Math.abs(fl.v) > 0.5) this.toast('Frein de stationnement serré en roulant !', 'bad');
      fl.parkBrake = a.park;
    }
    if (inp.gear === 'N' && inp.accelPedal > 0.3 && fl.engineOn && !this.gearHintT) {
      this.toast('Inverseur au neutre : choisissez marche avant ou arrière.', 'info');
      this.gearHintT = setTimeout(() => { this.gearHintT = null; }, 4000);
    }
    this.gear = inp.gear;
    this.pupAbs = { ...a };
  }

  onFlEvent(type, d) {
    if (type === 'impact') this.sfx.thud(Math.min(1, 0.3 + d.speed / 4));
    if (this.mode === 'demo') {
      const ph = this.demoPhase;
      if (ph && ph.onEvent) ph.onEvent(this.demoCtx, type, d);
      return;
    }
    if (this.mode !== 'play') return;
    if (type === 'collision' || type === 'cone' || type === 'pedestrian_hit') this.sfx.thud(Math.min(1, (d.speed || 0.4) / 2 + 0.3));
    if (type === 'tip' || type === 'ejected') this.sfx.thud(1);
  }

  toast(text, level = 'info', why) {
    if (this.mode !== 'play') return;
    if (level === 'bad' || level === 'critical') this.sfx.buzz();
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast ' + level;
    el.innerHTML = esc(text) + (why ? `<small>${esc(why)}</small>` : '');
    box.prepend(el);
    while (box.children.length > 5) box.lastChild.remove();
    setTimeout(() => el.remove(), level === 'info' ? 3500 : 7000);
  }

  // ------------------------------------------------------------- Exercices
  prepareExercise(ex) {
    this.ex = ex;
    if (this.settings.inspection) this.showInspection();
    else this.showBrief();
  }

  showInspection() {
    this.mode = 'inspection';
    this.showScreen('#inspection');
    const defect = Math.random() < 0.55 ? CHECKLIST[Math.floor(Math.random() * CHECKLIST.length)].id : null;
    this.insp = { defect, answers: {} };
    let html = '', cat = '';
    for (const it of CHECKLIST) {
      if (it.cat !== cat) { cat = it.cat; html += `<div class="insp-cat">${esc(cat)}</div>`; }
      html += `<div class="insp-row" data-id="${it.id}"><div><b>${esc(it.label)}</b><div class="obs">Observation : ${esc(it.id === defect ? it.bad : it.ok)}</div></div>
        <div class="choice"><button data-v="ok">✔ Conforme</button><button data-v="bad">✖ Non conforme</button></div></div>`;
    }
    $('#insp-list').innerHTML = html;
    $('#insp-result').classList.add('hidden');
    $('#insp-submit').textContent = 'Valider l\'inspection';
    $('#insp-submit').disabled = false;
    this.insp.done = false;
    $$('#insp-list .insp-row').forEach((row) => {
      row.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        if (this.insp.done) return;
        this.insp.answers[row.dataset.id] = b.dataset.v;
        row.querySelectorAll('button').forEach((x) => x.classList.remove('sel-ok', 'sel-bad'));
        b.classList.add(b.dataset.v === 'ok' ? 'sel-ok' : 'sel-bad');
      }));
    });
  }

  submitInspection() {
    const I = this.insp;
    if (I.done) { this.showBrief(); return; }
    const missing = CHECKLIST.filter((c) => !I.answers[c.id]);
    if (missing.length) {
      const r = $('#insp-result');
      r.classList.remove('hidden');
      r.innerHTML = `<b class="bad">Inspection incomplète :</b> ${missing.length} point(s) non vérifié(s).`;
      return;
    }
    I.done = true;
    I.penalties = [];
    let msg = '';
    for (const c of CHECKLIST) {
      const row = $(`.insp-row[data-id="${c.id}"]`);
      const isBad = c.id === I.defect;
      const said = I.answers[c.id];
      if (isBad && said === 'ok') { row.classList.add('wrong'); I.penalties.push({ code: 'inspection_missed', detail: c.label }); }
      else if (!isBad && said === 'bad') { row.classList.add('wrong'); I.penalties.push({ code: 'inspection_false', detail: c.label }); }
      else if (isBad) row.classList.add('right');
    }
    const def = CHECKLIST.find((c) => c.id === I.defect);
    if (def && I.answers[def.id] === 'bad') {
      msg = `<b class="good">✔ Bonne détection :</b> « ${esc(def.bad)} »<br>Le chariot est <b>retiré du service</b>, étiqueté « HORS SERVICE » et la défectuosité est signalée au superviseur. Un autre chariot, conforme, vous est attribué pour l'exercice.`;
    } else if (def) {
      msg = `<b class="bad">✖ Défectuosité non détectée :</b> « ${esc(def.bad)} »<br>Ce chariot n'aurait pas dû être utilisé. Pénalité de ${RULES.inspection_missed.pts} points. Pour l'exercice, un chariot conforme vous est attribué.`;
    } else {
      msg = '<b class="good">✔ Aucune défectuosité ce jour.</b> Le chariot peut être utilisé.';
    }
    const fp = I.penalties.filter((p) => p.code === 'inspection_false').length;
    if (fp) msg += `<br><span class="note">${fp} élément(s) conforme(s) signalé(s) à tort (−${fp * RULES.inspection_false.pts}).</span>`;
    const r = $('#insp-result');
    r.classList.remove('hidden');
    r.innerHTML = msg;
    $('#insp-submit').textContent = 'Continuer ▶';
  }

  showBrief() {
    const ex = this.ex;
    this.mode = 'brief';
    this.showScreen('#brief');
    $('#brief-title').textContent = ex.title;
    $('#brief-meta').textContent = `Niveau : ${ex.level} · Durée : ${ex.duration}`;
    $('#brief-text').textContent = ex.brief;
    $('#brief-goals').innerHTML = ex.goals.map((g) => `<li>${esc(g)}</li>`).join('');
    // Pratique libre : l'élève (ou l'enseignant) choisit la situation
    const sit = $('#brief-sit');
    sit.classList.toggle('hidden', !ex.free);
    if (ex.free) {
      const S = this.situation = Object.assign({ dock: 'locked', loads: 'std', peds: 'yes' }, this.situation || {});
      const sel = (id, label, opts) => `<label>${label}<select data-sit="${id}">${opts.map(([v, t]) => `<option value="${v}" ${S[id] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
      sit.innerHTML = `<h3>Situation</h3><div class="sit-grid">
        ${sel('dock', 'Quai 1', [['locked', 'Remorque à quai, retenue engagée'], ['unlocked', 'Remorque à quai, NON retenue'], ['none', 'Aucune remorque (bord de quai)']])}
        ${sel('loads', 'Charges', [['std', 'Palettes standards'], ['long', '+ charge longue (4,2 m)'], ['unstable', '+ charge instable'], ['all', '+ longue et instable']])}
        ${sel('peds', 'Piétons', [['yes', 'Oui'], ['no', 'Non']])}</div>`;
      sit.querySelectorAll('[data-sit]').forEach((s) => s.addEventListener('change', () => { S[s.dataset.sit] = s.value; }));
    }
  }

  startExercise() {
    const ex = this.ex;
    this.sfx.init();
    this.world.clearExercise();
    this.fl.reset(START_POSE);
    this.data = { hint: '' };
    this.fx = { state: {}, sfx: this.sfx };
    this.pupAbs = null;
    this.world.dockReset();
    const situation = ex.free ? (this.situation || {}) : {};
    ex.setup({ world: this.world, fl: this.fl, data: this.data, situation });
    if (ex.pedestrians && situation.peds !== 'no') startPedestrians(this.world);
    this.steps = ex.steps();
    this.stepIdx = 0;
    this.stepStartT = 0;
    this.safety.reset();
    this.safety.active = true;
    if (this.insp && this.insp.penalties) for (const p of this.insp.penalties) this.safety.penalty(p.code, p.detail);
    $('#toasts').innerHTML = '';
    this.elapsed = 0;
    this.failT = 0;
    this.camIdx = 0; this.camYaw = 0; this.camPitch = -0.12; this.curYaw = 0;
    $('#cam-label').textContent = CAMS[0].label;
    this.mode = 'play';
    document.body.classList.remove('demo');
    this.showScreen(null);
    $('#hud').classList.remove('hidden');
    this.runStepStart();
    this.renderControls();
    this.setControlsVisible(store.get('ctrlCard', !document.body.classList.contains('touch')));
  }

  // ------------------------------------------------------------- Aide-mémoire des commandes
  padConnected() {
    if (this.input.pupitre.find()) return 'pupitre';
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    return [...pads].some((p) => p && p.connected);
  }

  renderControls() {
    const pad = this.padConnected();
    this.ctrlPad = pad;
    const K = (...k) => k.map((x) => `<kbd>${x}</kbd>`).join(' ');
    let html;
    if (pad === 'pupitre') {
      html = '<div class="ctrl-start">Pour démarrer : boucler la ceinture → clé sur MARCHE → klaxon → desserrer le frein à main → inverseur sur AVANT → accélérateur</div>' + [
        ['Avancer · Reculer', 'Inverseur + accélérateur'],
        ['Diriger', 'Volant'],
        ['Freiner', 'Pédale de frein'],
        ['Approche lente', 'Pédale de gauche'],
        ['Lever · Descendre', 'Levier rouge'],
        ['Incliner', 'Levier bleu'],
        ['Klaxon', 'Bouton du volant'],
        ['Regarder derrière', 'Bouton « Arrière »'],
        ['Caméra · Précis · Pause', 'Boutons du tableau'],
      ].map(([l, k]) => `<div class="crow"><span>${l}</span><span class="pad">${k}</span></div>`).join('');
    } else if (pad) {
      html = '<div class="ctrl-start">Pour démarrer : X ceinture → Back moteur → A klaxon → RB frein → gâchette D</div>' + [
        ['Avancer · Reculer', 'Gâchette D · G'],
        ['Diriger', 'Stick gauche'],
        ['Frein', 'B (Rond)'],
        ['Lever · Descendre', 'Stick droit ↕'],
        ['Incliner arr. · av.', 'Stick droit ↔'],
        ['Klaxon', 'A (Croix)'],
        ['Regarder derrière', 'LB (L1)'],
        ['Ceinture', 'X (Carré)'],
        ['Moteur', 'Back (Share)'],
        ['Frein de stationnement', 'RB (R1)'],
        ['Caméra', 'Y (Triangle)'],
        ['Quai : niveleur · retenue', 'Croix ↑ · ↓'],
        ['Pause', 'Start (Options)'],
      ].map(([l, k]) => `<div class="crow"><span>${l}</span><span class="pad">${k}</span></div>`).join('');
    } else {
      html = `<div class="ctrl-start">Pour démarrer : ${K('B')} ceinture → ${K('E')} moteur → ${K('H')} klaxon → ${K('P')} frein → ${K('W')}</div>` + [
        ['Avancer', K('W', '↑'), 'KeyW ArrowUp'],
        ['Reculer', K('S', '↓'), 'KeyS ArrowDown'],
        ['Diriger', K('A', 'D') + ' ' + K('←', '→'), 'KeyA KeyD ArrowLeft ArrowRight'],
        ['Frein', K('Espace'), 'Space'],
        ['Lever · Descendre', K('R', 'F'), 'KeyR KeyF PageUp PageDown'],
        ['Incliner arr. · av.', K('T', 'G'), 'KeyT KeyG'],
        ['Mode précis', K('Maj'), 'ShiftLeft ShiftRight'],
        ['Klaxon', K('H'), 'KeyH'],
        ['Regarder derrière', K('V'), 'KeyV'],
        ['Ceinture', K('B'), 'KeyB'],
        ['Moteur', K('E'), 'KeyE'],
        ['Frein de stationnement', K('P'), 'KeyP'],
        ['Caméra', K('C'), 'KeyC'],
        ['Quai : retenue de remorque', K('Q'), 'KeyQ'],
        ['Quai : niveleur', K('N'), 'KeyN'],
        ['Pause', K('Échap'), 'Escape'],
      ].map(([l, k, codes]) => `<div class="crow" data-codes="${codes}"><span>${l}</span><span>${k}</span></div>`).join('');
    }
    $('#ctrl-body').innerHTML = html;
    $('#ctrl-mode').textContent = pad === 'pupitre' ? 'Pupitre' : pad ? 'Manette' : 'Clavier';
    this.ctrlRows = $$('#ctrl-body .crow[data-codes]').map((el) => ({ el, codes: el.dataset.codes.split(' ') }));
  }

  onPadChange() {
    const pad = this.padConnected();
    document.body.classList.toggle('pad', pad);
    if (this.mode === 'play') this.renderControls();
  }

  setControlsVisible(v) {
    this.ctrlVisible = v;
    $('#ctrl-card').classList.toggle('hidden', !v);
    $('#ctrl-btn').classList.toggle('active', v);
  }

  toggleControls() {
    this.setControlsVisible(!this.ctrlVisible);
    store.set('ctrlCard', this.ctrlVisible);
  }

  ctx() { return { world: this.world, fl: this.fl, data: this.data }; }

  runStepStart() {
    const s = this.steps[this.stepIdx];
    if (s && s.onStart) s.onStart(this.ctx());
  }

  updateSteps() {
    if (!this.steps || this.safety.failed) return;
    const s = this.steps[this.stepIdx];
    if (!s) return;
    this.data.hint = '';
    if (s.check(this.ctx())) {
      if (s.onDone) s.onDone(this.ctx());
      this.stepIdx++;
      this.sfx.ding();
      if (this.stepIdx >= this.steps.length) {
        if (this.ex.free) { this.data.hint = 'Pratique libre : Échap → Terminer pour le rapport.'; return; }
        this.completed = true;
        setTimeout(() => this.mode === 'play' && this.finish(), 900);
        return;
      }
      this.runStepStart();
    }
  }

  pause() {
    if (this.mode !== 'play') return;
    this.mode = 'pause';
    this.showScreen('#pause');
  }

  resume() {
    this.mode = 'play';
    this.showScreen(null);
    this.clock.getDelta();
  }

  finish() {
    const ex = this.ex;
    const total = this.steps.length;
    const done = Math.min(this.stepIdx, total);
    const allDone = done >= total;
    const score = this.safety.score;
    const failed = !!this.safety.failed;
    const passed = !failed && (allDone || ex.free) && score >= this.settings.pass;
    const result = {
      type: 'exercice', version: VERSION, name: this.settings.name || '(sans nom)', activityId: ex.id, activity: ex.title, date: new Date().toISOString(),
      duration: Math.round(this.elapsed), score, passed, steps: `${done}/${total}`,
      infractions: this.safety.items.map((i) => ({ label: i.label, pts: i.pts, t: Math.round(i.t), detail: i.detail })),
    };
    this.saveResult(result);
    this.mode = 'report';
    this.fl.engineOn = false;
    this.safety.active = false;
    this.showScreen('#report');
    const rows = this.safety.items.map((i) => `<tr><td>${fmtTime(i.t)}</td><td><b>${esc(i.label)}</b>${i.detail ? ' — ' + esc(i.detail) : ''}<div class="rep-why">${esc(i.why)}</div></td><td>−${i.pts}</td></tr>`).join('');
    const reason = failed ? `Faute critique : ${esc(this.safety.failed.label)}` : !allDone && !ex.free ? 'Exercice non complété' : score < this.settings.pass ? `Score inférieur au seuil (${this.settings.pass})` : '';
    $('#report-body').innerHTML = `${LOGOS_HTML}
      <div class="rep-head">
        <div>
          <h2 style="margin:0">Rapport d'exercice</h2>
          <div>${esc(ex.title)}</div>
          <div class="note">Élève : <b>${esc(result.name)}</b> · ${new Date().toLocaleString('fr-CA')} · Durée : ${fmtTime(this.elapsed)} · Étapes : ${result.steps}</div>
        </div>
        <div style="text-align:right">
          <div class="rep-score">${score}<small style="font-size:18px">/100</small></div>
          <div class="verdict ${passed ? 'pass' : 'fail'}">${passed ? 'RÉUSSI' : 'À REPRENDRE'}</div>
          ${reason ? `<div class="note">${reason}</div>` : ''}
        </div>
      </div>
      <h3>Infractions et erreurs (${this.safety.items.length})</h3>
      ${rows ? `<table class="rep-table"><tr><th>Temps</th><th>Description</th><th>Points</th></tr>${rows}</table>` : '<p class="good">Aucune infraction. Excellent travail !</p>'}
      ${failed && this.safety.failed.code === 'tip' ? '<p class="note"><b>Rappel :</b> en cas de renversement, ne sautez pas. Restez attaché, tenez fermement le volant et penchez-vous du côté opposé à la chute.</p>' : ''}
      <div class="sign"><div>Signature de l'élève</div><div>Signature de l'instructeur</div></div>
      <p class="note">Outil d'apprentissage complémentaire — ne remplace pas l'évaluation pratique supervisée (RSST art. 256.3). Simulateur v${VERSION}.</p>
      ${this.saveReminderHtml()}`;
    $('#report [data-act="restart"]').classList.remove('hidden');
  }

  // Rappel d'exportation affiché après chaque activité
  saveReminderHtml() {
    const name = this.settings.name;
    const n = name ? this.records.unexported(name).length : 0;
    if (!name) {
      return `<div class="save-box noprint"><b>⚠ Aucun nom d'élève.</b> Ce résultat est enregistré sous « (sans nom) ». Inscris ton nom dans le menu principal avant ta prochaine activité pour pouvoir exporter ton dossier de suivi.</div>`;
    }
    return `<div class="save-box noprint"><b>💾 Ce résultat est enregistré seulement dans ce navigateur, sur ce poste.</b>
      ${n} résultat(s) pas encore exporté(s). Exporte ton dossier de suivi avant de partir : à la prochaine séance, tu l'importeras pour continuer et ajouter de nouveaux essais.
      <div class="save-actions"><button class="primary" data-act="export-dossier">💾 Exporter mon dossier de suivi</button></div></div>`;
  }

  saveResult(r) {
    this.records.add(r);
    this.renderTracking();
    this.buildExerciseCards();
  }

  // ------------------------------------------------------------- Suivi des résultats
  activities() {
    return [
      ...EXERCISES.map((e) => ({ id: e.id, title: e.title, kind: 'Exercice' })),
      { id: 'identification', title: 'Identification des pièces', kind: 'Activité' },
      ...PROCEDURES.map((p) => ({ id: 'proc-' + p.id, title: 'Procédure : ' + p.title, kind: 'Procédure' })),
      { id: 'quiz', title: 'Quiz théorique', kind: 'Quiz' },
      ...DEMOS.map((d) => ({ id: 'demo-' + d.id, title: 'Démo : ' + d.title, kind: 'Démonstration' })),
    ];
  }

  needName() {
    if (normName(this.settings.name)) return false;
    this.showWelcome();
    return true;
  }

  exportDossier() {
    if (this.needName()) return;
    const name = normName(this.settings.name);
    const file = this.records.buildFile(name);
    if (!file.attempts.length) { alert('Aucun résultat à exporter pour « ' + name + ' ».'); return; }
    download(`dossier-chariot-${slug(name)}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(file, null, 1), 'application/json');
    this.records.markExported(name);
    this.renderTracking();
    this.toastMenu(`Dossier exporté (${file.attempts.length} résultat(s)). Garde ce fichier : tu l'importeras à la prochaine séance.`);
  }

  async importDossier(files) {
    const out = [];
    for (const f of await readFiles(files)) {
      if (f.error) { out.push(`✖ ${f.name} : ${f.error}`); continue; }
      try {
        const cur = normName(this.settings.name);
        if (cur && f.data.student && normName(f.data.student).toLowerCase() !== cur.toLowerCase()
          && !confirm(`Ce dossier appartient à « ${f.data.student} ». Continuer en tant que « ${f.data.student} » ?`)) continue;
        const r = this.records.importStudent(f.data);
        this.settings.name = r.student; $('#student').value = r.student; this.saveSettings();
        out.push(`✔ ${f.name} : ${r.added} nouveau(x) résultat(s) ajouté(s) sur ${r.total}${r.status === 'modified' ? ' — ⚠ le fichier semble avoir été modifié à la main' : ''}`);
      } catch (e) { out.push(`✖ ${f.name} : ${e.message}`); }
    }
    this.renderTracking();
    this.buildExerciseCards();
    alert(out.join('\n') || 'Aucun fichier importé.');
  }

  async importClass(files) {
    const out = [];
    for (const f of await readFiles(files)) {
      if (f.error) { out.push(`✖ ${f.name} : ${f.error}`); continue; }
      const list = f.data && f.data.format === POSTE_FORMAT && Array.isArray(f.data.students) ? f.data.students : [f.data];
      for (const d of list) {
        try { const e = this.records.importClass(d); out.push(`✔ ${e.student} (${e.attempts.length} résultat(s))${e.status === 'modified' ? ' ⚠ modifié' : ''}`); }
        catch (e) { out.push(`✖ ${f.name} : ${e.message}`); }
      }
    }
    this.renderTracking();
    alert(out.join('\n') || 'Aucun fichier importé.');
  }

  // Sauvegarde de tous les élèves du poste dans un seul fichier
  backupPoste() {
    const file = this.records.buildPoste();
    if (!file.students.length) { alert('Aucun résultat d\'élève (avec un nom) sur ce poste.'); return; }
    download(`poste-chariot-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(file, null, 1), 'application/json');
    this.toastMenu(`Sauvegarde du poste téléchargée (${file.students.length} élève(s)). Gardez ce fichier en lieu sûr.`);
  }

  async restorePoste(files) {
    const out = [];
    for (const f of await readFiles(files)) {
      if (f.error) { out.push(`✖ ${f.name} : ${f.error}`); continue; }
      const list = f.data && f.data.format === POSTE_FORMAT && Array.isArray(f.data.students) ? f.data.students : [f.data];
      for (const d of list) {
        try { const r = this.records.importStudent(d); out.push(`✔ ${r.student} : ${r.added} résultat(s) ajouté(s) sur ${r.total}${r.status === 'modified' ? ' — ⚠ modifié' : ''}`); }
        catch (e) { out.push(`✖ ${f.name} : ${e.message}`); }
      }
    }
    this.renderTracking();
    this.buildExerciseCards();
    alert(out.join('\n') || 'Aucun fichier importé.');
  }

  toastMenu(text) {
    const el = $('#menu-toast');
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(this.menuToastT);
    this.menuToastT = setTimeout(() => el.classList.add('hidden'), 6000);
  }

  statusLabel(s) {
    return s.passed ? '<span class="good">✔ Réussi</span>' : s.tries ? '<span class="warn">En cours</span>' : '<span class="note">Pas commencé</span>';
  }

  summaryTable(attempts) {
    const rows = this.records.summary(attempts, this.activities()).map((s) => `<tr><td>${esc(s.title)}</td><td>${s.tries}</td>
      <td>${s.best ?? '—'}</td><td>${s.last ?? '—'}</td><td>${s.kind === 'Démonstration' ? (s.tries ? '<span class="good">✔ Vue</span>' : '<span class="note">Pas vue</span>') : this.statusLabel(s)}</td></tr>`).join('');
    return `<table class="hist-table"><tr><th>Activité</th><th>Essais</th><th>Meilleur score</th><th>Dernier score</th><th>Statut</th></tr>${rows}</table>`;
  }

  attemptsTable(attempts, withName = false) {
    if (!attempts.length) return '<p class="note">Aucun résultat.</p>';
    return `<table class="hist-table"><tr><th>Date</th>${withName ? '<th>Élève</th>' : ''}<th>Activité</th><th>Score</th><th>Résultat</th><th>Durée</th><th>Erreurs</th></tr>
      ${attempts.map((r) => `<tr><td>${new Date(r.date).toLocaleString('fr-CA')}</td>${withName ? `<td>${esc(r.name)}</td>` : ''}<td>${esc(r.activity)}</td><td>${r.score ?? '—'}</td>
      <td class="${r.passed ? 'good' : 'bad'}">${r.type === 'demo' ? 'Vue' : r.passed ? 'Réussi' : 'À reprendre'}</td><td>${r.duration ? fmtTime(r.duration) : '—'}</td>
      <td>${(r.infractions || []).length ? `<details><summary>${r.infractions.length}</summary>${r.infractions.map((i) => `${esc(i.label)} (−${i.pts})`).join('<br>')}</details>` : '0'}</td></tr>`).join('')}</table>`;
  }

  // Tableau de progression d'un groupe d'élèves (poste ou dossiers importés)
  classTableHtml(list, act, empty) {
    const exIds = EXERCISES.filter((e) => !e.free).map((e) => e.id);
    return !list.length ? `<p class="note">${empty}</p>` : `<table class="hist-table"><tr><th>Élève</th><th>Exercices réussis</th><th>Quiz (meilleur)</th><th>Démos vues</th><th>Essais</th><th>Dernière activité</th><th>Fichier</th><th></th></tr>
      ${list.map((d, i) => {
        const sum = this.records.summary(d.attempts, this.activities());
        const exOk = sum.filter((s) => exIds.includes(s.id) && s.passed).length;
        const quiz = sum.find((s) => s.id === 'quiz');
        const demos = sum.filter((s) => s.kind === 'Démonstration' && s.tries).length;
        const last = d.attempts.reduce((m, r) => (r.date > m ? r.date : m), '');
        return `<tr><td><b>${esc(d.student)}</b></td><td>${exOk} / ${exIds.length}</td><td>${quiz.best ?? '—'}</td><td>${demos} / ${DEMOS.length}</td><td>${d.attempts.length}</td>
          <td>${last ? new Date(last).toLocaleDateString('fr-CA') : '—'}</td><td>${d.status === 'ok' ? '<span class="good">✔ intact</span>' : '<span class="bad" title="Le contenu ne correspond plus à son empreinte : il a peut-être été modifié à la main.">⚠ modifié</span>'}</td>
          <td><button class="mini" data-act="${act}" data-i="${i}">Rapport</button></td></tr>`;
      }).join('')}</table>`;
  }

  renderTracking() {
    const name = normName(this.settings.name);
    const ns = $('#name-status');
    if (ns) {
      ns.innerHTML = name ? `✔ Nom inscrit : <b>${esc(name)}</b>. Pense à exporter ton dossier à la fin de la séance (onglet « Mes résultats et suivi »).` : '⚠ Aucun nom inscrit pour l\'instant.';
      ns.className = 'name-status ' + (name ? 'good' : 'bad');
      $('#name-box').classList.toggle('done', !!name);
    }
    const mine = name ? this.records.forStudent(name) : [];
    const n = name ? this.records.unexported(name).length : 0;
    const badge = $('#save-badge');
    badge.classList.toggle('hidden', !n);
    badge.innerHTML = `💾 ${n} résultat(s) non exporté(s) — <u>Exporter mon dossier</u>`;
    $('#trk-status').innerHTML = !name
      ? '<b class="bad">Inscris ton nom en haut du menu pour activer ton dossier de suivi.</b>'
      : `Élève : <b>${esc(name)}</b> · ${mine.length} résultat(s) sur ce poste · ${n ? `<b class="bad">${n} non exporté(s)</b>` : '<span class="good">tout est exporté ✔</span>'}`;
    $('#trk-summary').innerHTML = name ? this.summaryTable(mine) : '';
    $('#trk-attempts').innerHTML = name ? this.attemptsTable(mine) : '';
    const others = this.records.list.filter((r) => !name || normName(r.name).toLowerCase() !== name.toLowerCase());
    $('#trk-others').innerHTML = others.length ? `<details><summary>Autres résultats enregistrés sur ce poste (${others.length})</summary>${this.attemptsTable(others, true)}</details>` : '';
    // Espace enseignant
    const cls = this.records.cls;
    $('#cls-table').innerHTML = this.classTableHtml(cls, 'cls-report', 'Aucun dossier importé.');
    $('#poste-table').innerHTML = this.classTableHtml(this.records.localStudents(), 'poste-report', 'Aucun résultat enregistré sur ce poste pour l\'instant.');
  }

  progressReportHtml(name, attempts, status) {
    return `${LOGOS_HTML}<div class="rep-head"><div><h2 style="margin:0">Rapport de progression</h2><div>Simulateur de chariot élévateur</div>
        <div class="note">Élève : <b>${esc(name)}</b> · Imprimé le ${new Date().toLocaleString('fr-CA')} · ${attempts.length} résultat(s) · v${VERSION}
        ${status === 'modified' ? ' · <b class="bad">⚠ dossier possiblement modifié à la main</b>' : ''}</div></div></div>
      <h3>Synthèse par activité</h3>${this.summaryTable(attempts)}
      <h3>Détail des essais</h3>${this.attemptsTable(attempts.slice().sort((a, b) => (a.date < b.date ? 1 : -1)))}
      <div class="sign"><div>Signature de l'élève</div><div>Signature de l'instructeur</div></div>
      <p class="note">Outil d'apprentissage complémentaire — ne remplace pas l'évaluation pratique supervisée (RSST art. 256.3).</p>`;
  }

  showPrintable(html) {
    this.mode = 'report';
    this.showScreen('#report');
    $('#report-body').innerHTML = html;
    $('#report [data-act="restart"]').classList.add('hidden');
    $$('#report-body details').forEach((d) => { d.open = true; });
  }

  classCsv(detail, source = 'classe') {
    const cls = source === 'poste' ? this.records.localStudents() : this.records.cls;
    if (!cls.length) { alert(source === 'poste' ? 'Aucun résultat sur ce poste.' : 'Importez d\'abord les dossiers des élèves.'); return; }
    let lines;
    if (detail) {
      lines = [csvLine(['Élève', 'Date', 'Activité', 'Score', 'Résultat', 'Durée (s)', 'Étapes', 'Erreurs', 'Version', 'Fichier'])];
      for (const d of cls) for (const r of d.attempts) lines.push(csvLine([d.student, r.date, r.activity, r.score, r.type === 'demo' ? 'Vue' : r.passed ? 'Réussi' : 'À reprendre', r.duration, r.steps, (r.infractions || []).map((i) => `${i.label} (-${i.pts})`).join(' | '), r.version, d.status === 'ok' ? 'intact' : 'modifié']));
    } else {
      const acts = this.activities();
      lines = [csvLine(['Élève', ...acts.map((a) => a.title + ' (meilleur)'), ...acts.map((a) => a.title + ' (essais)'), 'Fichier'])];
      for (const d of cls) {
        const s = this.records.summary(d.attempts, acts);
        lines.push(csvLine([d.student, ...s.map((x) => (x.kind === 'Démonstration' ? (x.tries ? 'vue' : '') : x.best ?? '')), ...s.map((x) => x.tries), d.status === 'ok' ? 'intact' : 'modifié']));
      }
    }
    download(`${source === 'poste' ? 'poste' : 'classe'}-chariot-${detail ? 'detail' : 'synthese'}-${new Date().toISOString().slice(0, 10)}.csv`, '\ufeff' + lines.join('\n'), 'text/csv;charset=utf-8');
  }

  // ------------------------------------------------------------- Démos
  startDemo(demo) {
    this.sfx.init();
    this.demo = demo;
    this.demoPhaseIdx = 0;
    this.mode = 'demo';
    document.body.classList.add('demo');
    this.showScreen(null);
    $('#hud').classList.remove('hidden');
    $('#demo-cap').classList.remove('hidden');
    this.safety.active = false;
    // Chaque mauvaise pratique est jouée deux fois : vitesse normale, puis reprise au ralenti
    this.demoRuns = [];
    demo.phases.forEach((ph, i) => {
      this.demoRuns.push({ i, replay: false });
      if (ph.kind === 'bad') this.demoRuns.push({ i, replay: true });
    });
    this.runIdx = 0;
    this.startRun(0);
  }

  startRun(r) {
    this.runIdx = r;
    const run = this.demoRuns[r];
    this.startDemoPhase(run.i, run.replay);
  }

  nextRun() {
    if (this.runIdx + 1 < this.demoRuns.length) this.startRun(this.runIdx + 1);
    else this.endDemo();
  }

  startDemoPhase(i, replay = false) {
    const ph = this.demoPhase = this.demo.phases[i];
    this.demoPhaseIdx = i;
    this.demoReplay = replay;
    this.demoScale = replay ? 0.4 : 1;
    this.demoWaitText = null;
    const ctx = this.demoCtx = {
      world: this.world, fl: this.fl, scene: this.scene, sfx: this.sfx, state: {}, time: 0,
      jump: (k) => {
        this.segIdx = typeof k === 'string' ? ph.segments.findIndex((s) => s.id === k) : k;
        this.segT = 0; this.enterSeg();
      },
      horn: (d) => { this.hornUntil = this.demoT + d; },
    };
    this.demoT = 0;
    this.hornUntil = 0;
    ph.setup(ctx);
    this.demoHeading = this.fl.h;
    this.demoCam = replay && ph.replayCam ? ph.replayCam : ph.cam;
    this.curYaw = 0;
    this.camSnap = true;
    this.orbitBase = undefined;
    this.segIdx = 0; this.segT = 0;
    const b = $('#demo-badge');
    b.textContent = replay ? '🔁 Reprise au ralenti' : ph.label;
    b.className = 'badge ' + ph.kind;
    this.enterSeg();
    this.updateCamera(0.016, false); // caméra en place AVANT tout mouvement
  }

  enterSeg() {
    const ph = this.demoPhase;
    while (this.demoReplay && ph.segments[this.segIdx] && ph.segments[this.segIdx].intro) this.segIdx++;
    const seg = ph.segments[this.segIdx];
    if (!seg) return;
    this.demoCtx.time = 0;
    // Caméra du segment : celle du segment s'il en a une ; sinon la dernière caméra d'un segment
    // non introductif, ou celle de la scène. La caméra d'introduction ne vaut que pour l'intro.
    let cam;
    if (this.demoReplay && ph.replayCam) cam = seg.id === 'impact' && seg.cam ? seg.cam : ph.replayCam;
    else {
      if (this.segIdx === 0 || this.segCamFrom !== ph) { this.segCam = null; this.segCamFrom = ph; }
      if (seg.cam && !seg.intro) this.segCam = seg.cam;
      cam = seg.cam || this.segCam || ph.cam;
    }
    if (cam !== this.demoCam) { this.demoCam = cam; this.camSnap = true; this.orbitBase = undefined; }
    $('#demo-text').textContent = (this.demoReplay ? '🔁 ' : '') + (seg.cap || '');
    if (seg.at) seg.at(this.demoCtx);
  }

  updateDemo(dtReal) {
    const ph = this.demoPhase;
    if (!ph) return;
    const seg = ph.segments[this.segIdx];
    let scale = this.demoScale;
    if (seg && seg.slow) scale = Math.min(scale, seg.slow);
    if (seg && seg.slowIf && seg.slowIf(this.demoCtx)) scale = Math.min(scale, seg.slowScale || 0.3);
    if (!seg) scale = 1;
    const dt = dtReal * scale;
    const slowEl = $('#demo-slow');
    slowEl.classList.toggle('hidden', scale > 0.99);
    if (scale < 0.99) slowEl.textContent = `⏱ Ralenti ×${String(scale).replace('.', ',')}`;
    this.demoT += dt;
    if (seg) {
      const I = seg.in || {};
      const fl = this.fl;
      let throttle = I.throttle || 0;
      if (I.speed !== undefined) throttle = clamp((I.speed - fl.v) * 1.5, -1, 1);
      const inp = { throttle, steer: I.steer || 0, brake: I.brake || 0, lift: I.lift || 0, tilt: I.tilt || 0, analogSteer: false, analogLift: true };
      fl.horn = this.demoT < this.hornUntil;
      if (fl.horn) fl.lastHorn = fl.time;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      for (let i = 0; i < steps; i++) fl.update(dt / steps, inp, this.world);
      this.demoCtx.time += dt;
      if (seg.every) seg.every(this.demoCtx, dt);
      this.segT += dt;
      if (this.segT >= seg.d && this.demoPhase === ph && ph.segments[this.segIdx] === seg) {
        this.segIdx++; this.segT = 0;
        if (this.segIdx < ph.segments.length) this.enterSeg();
      }
    } else {
      this.segT += dt;
      if (!this.demoWaitText) {
        const next = this.demoRuns[this.runIdx + 1];
        this.demoWaitText = !next ? 'Fin de la démonstration.' : next.replay ? 'Revoyons la scène AU RALENTI, sous un autre angle, pour bien observer l\'erreur…' : 'Voyons maintenant la BONNE PRATIQUE…';
        $('#demo-text').textContent = this.demoWaitText;
      }
      if (this.segT > 2.2) this.nextRun();
    }
    this.world.update(dt, this.fl);
    updateDemoFx(this.demoCtx, dt);
  }


  endDemo() {
    this.mode = 'demo-end';
    this.fl.engineOn = false;
    this.fl.horn = false;
    $('#demo-cap').classList.add('hidden');
    $('#hud').classList.add('hidden');
    const d = this.demo;
    this.saveResult({ type: 'demo', version: VERSION, activityId: 'demo-' + d.id, name: this.settings.name || '(sans nom)', activity: 'Démo : ' + d.title, date: new Date().toISOString(), duration: 0, score: null, passed: true, steps: 'vue', infractions: [] });
    $('#demo-end-body').innerHTML = `<h2>${d.icon} ${esc(d.title)}</h2><h4>À retenir</h4><ul>${d.lesson.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="note">Discutez de ce scénario en groupe : quels gestes auraient évité l'accident ? Quelles mesures l'employeur peut-il prendre (aménagement, signalisation, politique) ?</p>`;
    this.showScreen('#demo-end');
  }

  quitDemo() {
    this.mode = 'menu';
    document.body.classList.remove('demo');
    $('#demo-cap').classList.add('hidden');
    $('#hud').classList.add('hidden');
    this.resetIdle();
    this.showScreen('#menu');
    this.selectTab('demo');
  }

  resetIdle() {
    this.world.clearExercise();
    this.world.dockReset();
    this.fl.reset(START_POSE);
    this.fl.driver.visible = true;
  }

  // ------------------------------------------------------------- Procédures guidées
  startProcedure(pr) {
    const st = this.world.stations[pr.station];
    this.world.clearExercise();
    this.world.dockReset();
    this.fl.reset(st.pose);
    this.fl.engineOn = false; this.fl.parkBrake = true;
    if (pr.station === 'lift') {
      // le chariot porte la plateforme de travail, fourches au sol
      this.fl.reset({ x: -14.5, z: 10.6 - 1.2, h: 0 });
    }
    const opts = [...pr.steps.map((s, i) => ({ ...s, i, kind: 'step' })), ...pr.traps.map((s, i) => ({ ...s, i, kind: 'trap' }))]
      .sort(() => Math.random() - 0.5);
    this.proc = { pr, cam: st.cam, opts, done: [], traps: new Set(), order: 0, trapErr: 0, t0: performance.now(), fb: { cls: 'info', html: esc(pr.intro) } };
    this.procLook = null;
    this.mode = 'proc';
    this.showScreen('#proc');
    this.renderProcedure();
  }

  renderProcedure() {
    const P = this.proc, pr = P.pr;
    const score = Math.max(0, 100 - P.order * 5 - P.trapErr * 15);
    const finished = P.done.length === pr.steps.length;
    const body = $('#proc-body');
    const seq = P.done.map((i) => `<li>${esc(pr.steps[i].t)}</li>`).join('');
    if (finished) {
      const passed = score >= this.settings.pass && P.trapErr === 0;
      if (!P.saved) {
        P.saved = true;
        const infractions = [...P.traps].map((i) => ({ label: 'Geste dangereux : ' + pr.traps[i].t, pts: 15 }));
        if (P.order) infractions.push({ label: `Étape(s) hors séquence (${P.order})`, pts: P.order * 5 });
        this.saveResult({ type: 'proc', version: VERSION, activityId: 'proc-' + pr.id, name: this.settings.name || '(sans nom)', activity: 'Procédure : ' + pr.title, date: new Date().toISOString(), duration: Math.round((performance.now() - P.t0) / 1000), score, passed, steps: `${pr.steps.length}/${pr.steps.length}`, infractions });
      }
      body.innerHTML = `<div class="proc-head"><h2>${pr.icon} ${esc(pr.title)}</h2><span class="proc-score">${score}/100</span></div>
        <div class="verdict ${passed ? 'pass' : 'fail'}">${passed ? 'RÉUSSI' : 'À REPRENDRE'}</div>
        <p>${P.order} étape(s) choisie(s) hors séquence · ${P.trapErr} geste(s) dangereux choisi(s)${P.trapErr ? ' (un geste dangereux entraîne la reprise)' : ''}.</p>
        <div class="proc-sub">Procédure complète</div><ol class="proc-seq">${seq}</ol>
        ${this.saveReminderHtml()}
        <div class="modal-actions"><button id="pr-again">Recommencer</button><button id="pr-close" class="primary">Menu</button></div>`;
      $('#pr-again').onclick = () => this.startProcedure(pr);
      $('#pr-close').onclick = () => this.closeProcedure();
      return;
    }
    const left = P.opts.filter((o) => !(o.kind === 'step' && P.done.includes(o.i)));
    body.innerHTML = `<div class="proc-head"><h2>${pr.icon} ${esc(pr.title)}</h2><span class="proc-score">${score}/100</span></div>
      <div class="proc-fb ${P.fb.cls}">${P.fb.html}</div>
      ${seq ? `<div class="proc-sub">Étapes réalisées (${P.done.length} / ${pr.steps.length})</div><ol class="proc-seq">${seq}</ol>` : ''}
      <div class="proc-sub">Choisissez la prochaine étape</div>
      <div class="proc-opts">${left.map((o) => `<button data-k="${o.kind}" data-i="${o.i}" class="${o.kind === 'trap' && P.traps.has(o.i) ? 'trap-hit' : ''}" ${o.kind === 'trap' && P.traps.has(o.i) ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
      <div class="modal-actions"><button id="pr-quit">Quitter</button></div>`;
    $('#pr-quit').onclick = () => this.closeProcedure();
    body.querySelectorAll('.proc-opts button').forEach((b) => b.addEventListener('click', () => this.chooseProcedure(b.dataset.k, +b.dataset.i)));
  }

  chooseProcedure(kind, i) {
    const P = this.proc, pr = P.pr;
    if (kind === 'trap') {
      P.traps.add(i); P.trapErr++;
      this.sfx.thud && this.sfx.thud(0.4);
      P.fb = { cls: 'bad', html: `<b class="bad">Geste dangereux (−15).</b> ${esc(pr.traps[i].why)}` };
    } else {
      const s = pr.steps[i];
      const minRank = Math.min(...pr.steps.filter((_, j) => !P.done.includes(j)).map((x) => x.r));
      if (s.r === minRank) {
        P.done.push(i);
        P.fb = { cls: 'good', html: `<b class="good">Bonne étape.</b> ${esc(s.why)}` };
      } else {
        P.order++;
        P.fb = { cls: 'bad', html: '<b class="bad">Pas encore (−5).</b> Une autre étape doit être faite avant celle-ci. Relisez la situation : qu\'est-ce qui vient d\'abord ?' };
      }
    }
    this.renderProcedure();
  }

  closeProcedure() {
    this.proc = null;
    this.camera.clearViewOffset();
    this.resetIdle();
    this.mode = 'menu';
    this.showScreen('#menu');
  }

  // ------------------------------------------------------------- Quiz
  startQuiz() {
    this.mode = 'quiz';
    const qs = [...QUIZ].sort(() => Math.random() - 0.5).slice(0, 10).map((q) => {
      const order = q.a.map((_, i) => i).sort(() => Math.random() - 0.5);
      return { ...q, order };
    });
    this.quiz = { qs, i: 0, good: 0, answers: [] };
    this.showScreen('#quiz');
    this.renderQuiz();
  }

  renderQuiz() {
    const Q = this.quiz;
    const body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      const pct = Math.round((Q.good / Q.qs.length) * 100);
      const passed = pct >= this.settings.pass;
      this.saveResult({ type: 'quiz', version: VERSION, activityId: 'quiz', name: this.settings.name || '(sans nom)', activity: 'Quiz théorique', date: new Date().toISOString(), duration: 0, score: pct, passed, steps: `${Q.good}/${Q.qs.length}`, infractions: [] });
      body.innerHTML = `<h2>Résultat du quiz</h2><div class="rep-score">${pct}<small style="font-size:18px">%</small></div>
        <div class="verdict ${passed ? 'pass' : 'fail'}">${passed ? 'RÉUSSI' : 'À REPRENDRE'}</div>
        <p>${Q.good} bonne(s) réponse(s) sur ${Q.qs.length}.</p>
        ${this.saveReminderHtml()}
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Menu</button></div>`;
      $('#qz-again').onclick = () => this.startQuiz();
      $('#qz-close').onclick = () => { this.mode = 'menu'; this.showScreen('#menu'); };
      return;
    }
    const q = Q.qs[Q.i];
    body.innerHTML = `<div class="note">Question ${Q.i + 1} / ${Q.qs.length}</div><div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-a">${q.order.map((k) => `<button data-k="${k}">${esc(q.a[k])}</button>`).join('')}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante ▶</button></div>`;
    $('#qz-quit').onclick = () => { this.mode = 'menu'; this.showScreen('#menu'); };
    body.querySelectorAll('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.i) return;
      Q.answered = Q.i;
      const k = +b.dataset.k;
      const ok = k === q.c;
      if (ok) Q.good++;
      body.querySelectorAll('.quiz-a button').forEach((x) => { if (+x.dataset.k === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Mauvaise réponse.</b> '}${esc(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }

  // ------------------------------------------------------------- HUD
  updateHud() {
    const fl = this.fl;
    const now = performance.now();
    $('#g-stab').style.width = `${Math.min(100, fl.stability * 100)}%`;
    $('#g-stab').style.background = fl.stability > 0.85 ? 'var(--bad)' : fl.stability > 0.6 ? 'var(--accent)' : 'var(--good)';
    $('#g-stab-txt').textContent = `· lat. ${fl.latAcc.toFixed(1)}/${fl.aLatLimit.toFixed(1)} m/s² · avant ${Math.round((fl.fwdRatio || 0) * 100)} %`;
    const warn = $('#warn');
    const w = this.mode === 'play' ? this.safety.warn : null;
    warn.classList.toggle('hidden', !w);
    if (w) warn.textContent = '⚠ ' + w;
    if (now - this.lastHud < 90) { this.drawMinimap(); return; }
    this.lastHud = now;
    $('#g-speed').textContent = fl.speedKmh.toFixed(1);
    const dir = $('#g-dir');
    // avec le pupitre, on affiche la position de l'inverseur ; sinon le sens du déplacement
    const d = this.pupAbs && this.gear ? this.gear : fl.v > 0.05 ? 'AV' : fl.v < -0.05 ? 'AR' : 'N';
    dir.textContent = d;
    dir.className = 'dir ' + (d === 'AV' ? 'f' : d === 'AR' ? 'r' : '');
    $('#g-fork').textContent = `${fl.forkY.toFixed(2)} m`;
    $('#g-tilt').textContent = `${(fl.tilt * 180 / Math.PI).toFixed(1)}° ${fl.tilt > 0.005 ? '↶' : fl.tilt < -0.005 ? '↷' : '—'}`;
    const cap = capacityAt(fl.forkY);
    $('#g-load').innerHTML = fl.carried ? `<span class="${fl.carried.mass > cap ? 'bad' : ''}">${fl.carried.mass} kg</span>` : '—';
    $('#g-forkbar').style.height = `${Math.max(2, (fl.forkY / 4.5) * 100)}%`;
    $('#st-belt').classList.toggle('on', fl.belt);
    $('#st-engine').classList.toggle('on', fl.engineOn);
    $('#st-park').classList.toggle('on', !fl.parkBrake);
    $('#st-park').textContent = fl.parkBrake ? '🅿️ Frein serré' : '🅿️ Frein libre';
    if (this.mode === 'play') {
      $('#score').textContent = this.safety.score;
      $('#timer').textContent = fmtTime(this.elapsed);
      const s = this.steps[this.stepIdx];
      $('#ex-title').textContent = this.ex.title;
      $('#step-count').textContent = this.ex.free ? '' : `Étape ${Math.min(this.stepIdx + 1, this.steps.length)} / ${this.steps.length}`;
      $('#step-text').textContent = s ? s.text : (this.ex.free ? 'Pratique libre' : 'Exercice terminé !');
      $('#step-hint').textContent = this.data.hint || '';
      $('#step-bar').style.width = `${(this.stepIdx / this.steps.length) * 100}%`;
    }
    this.drawMinimap();
    if (this.ctrlVisible && this.mode === 'play') {
      if (this.padConnected() !== this.ctrlPad) this.renderControls();
      for (const r of this.ctrlRows || []) r.el.classList.toggle('on', r.codes.some((c) => this.input.keys.has(c)));
    }
  }

  drawMinimap() {
    const c = $('#minimap');
    if (!c || c.offsetParent === null) return;
    const g = c.getContext('2d');
    const W = c.width, H = c.height;
    const k = W / 240;
    const sx = W / 62, sz = H / 36;
    const X = (x) => (x + 31) * sx, Z = (z) => (15 - z) * sz;
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#2a333d';
    g.fillRect(X(-30), Z(14), 60 * sx, 34 * sz);
    const rect = (r, col) => { g.fillStyle = col; g.fillRect(X(r.minX), Z(r.maxZ), (r.maxX - r.minX) * sx, (r.maxZ - r.minZ) * sz); };
    rect(ZONES.walkway, '#2e9e4f');
    ZONES.horn.forEach((h) => rect(h, 'rgba(242,194,0,.5)'));
    rect(ZONES.parking, 'rgba(242,194,0,.25)');
    for (const r of Object.values(RACK.rows)) rect({ minX: RACK.x0, maxX: RACK.x0 + RACK.bays * RACK.bayW, minZ: Math.min(r.zFront, r.zBack), maxZ: Math.max(r.zFront, r.zBack) }, '#1f4fa8');
    rect({ minX: 18, maxX: 20.5, minZ: -16, maxZ: -4.6 }, '#777');
    if (this.world.dock && this.world.dock.trailer) { const r = this.world.trailerRearZ(); rect({ minX: DOCK.x0, maxX: DOCK.x1, minZ: r - 12, maxZ: r }, '#cfd4da'); }
    rect({ minX: RAMP.x0, maxX: RAMP.x1, minZ: RAMP.z0, maxZ: RAMP.z1 }, '#8a8f96');
    rect({ minX: PLATFORM.x0, maxX: PLATFORM.x1, minZ: PLATFORM.z0, maxZ: PLATFORM.z1 }, '#a7acb3');
    if (this.data && this.data.zone && this.data.zone.minX !== undefined) rect(this.data.zone, 'rgba(46,204,113,.6)');
    if (this.data && this.data.bay) rect(this.data.bay, 'rgba(46,204,113,.8)');
    if (this.data && this.data.cps) {
      const cur = this.steps && this.steps[this.stepIdx];
      for (const cp of this.data.cps) {
        g.fillStyle = cp.ring.material.color.getStyle();
        g.beginPath(); g.arc(X(cp.x), Z(cp.z), (cp.ring.material.color.getHex() === 0xf1c40f ? 4.5 : 2.5) * k, 0, Math.PI * 2); g.fill();
      }
    }
    for (const p of this.world.pallets) {
      g.fillStyle = '#c49a63';
      if (p.w) { const s = Math.abs(X(1) - X(0)); g.save(); g.translate(X(p.x), Z(p.z)); g.rotate(p.h); g.fillRect(-p.w / 2 * s, -2 * k, p.w * s, 4 * k); g.restore(); }
      else g.fillRect(X(p.x) - 2 * k, Z(p.z) - 2 * k, 4 * k, 4 * k);
    }
    for (const p of this.world.pedestrians) { g.fillStyle = '#ff7a00'; g.beginPath(); g.arc(X(p.x), Z(p.z), 2.8 * k, 0, Math.PI * 2); g.fill(); }
    const fl = this.fl;
    g.save();
    g.translate(X(fl.x), Z(fl.z));
    g.rotate(fl.h);
    g.fillStyle = '#f5b800';
    g.scale(k, k);
    g.strokeStyle = '#111'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, -7); g.lineTo(4.5, 5); g.lineTo(-4.5, 5); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }

  // ------------------------------------------------------------- Interface
  showScreen(sel) {
    $$('.screen').forEach((s) => s.classList.add('hidden'));
    if (sel) $(sel).classList.remove('hidden');
    if (sel) this.renderWho();
    if (sel && sel !== '#pause') $('#hud').classList.add('hidden');
    this.input.enabled = !sel;
  }

  // Encadré « Élève : … — Pas toi ? » au début des activités notées (poste partagé)
  renderWho() {
    const name = normName(this.settings.name);
    $$('.who-box').forEach((el) => {
      el.innerHTML = name
        ? `<span>👤 Élève : <b>${esc(name)}</b></span><button class="mini" data-act="who-change">Pas toi ? Changer d'élève</button>`
        : '<span class="bad">⚠ Aucun nom inscrit : ce résultat ne sera rattaché à aucun élève.</span><button class="mini" data-act="who-change">Inscrire mon nom</button>';
    });
  }

  // Passe à l'élève suivant sur ce poste : les résultats du précédent restent enregistrés ici
  switchStudent() {
    const name = normName(this.settings.name);
    if (name) {
      const n = this.records.unexported(name).length;
      if (!confirm(`Changer d'élève ?\n\nLes résultats de « ${name} » restent enregistrés sur ce poste : l'enseignant les retrouve dans « Mes résultats et suivi » → Espace enseignant.${n ? `\n\n${n} résultat(s) n'ont pas encore été exportés dans le dossier personnel de cet élève.` : ''}`)) return;
    }
    this.settings.name = '';
    this.saveSettings();
    $('#student').value = '';
    this.renderTracking();
    this.buildExerciseCards();
    this.showWelcome();
  }

  // Fenêtre « Qui es-tu ? » : au démarrage et à chaque changement d'élève
  showWelcome() {
    this.mode = 'menu';
    this.showScreen('#menu');
    const prev = normName(this.settings.name);
    const box = $('#welcome-prev');
    box.classList.toggle('hidden', !prev);
    box.innerHTML = prev ? `Dernier élève sur ce poste : <b>${esc(prev)}</b>. <button class="mini" data-act="welcome-same">C'est moi, continuer</button>` : '';
    const inp = $('#welcome-name');
    inp.value = '';
    $('#welcome').classList.remove('hidden');
    setTimeout(() => inp.focus(), 50);
  }

  welcomeOk() {
    const name = normName($('#welcome-name').value);
    if (!name) { this.welcomeSkip(); return; }
    this.settings.name = name;
    this.saveSettings();
    $('#student').value = name;
    this.renderTracking();
    this.buildExerciseCards();
    $('#welcome').classList.add('hidden');
    this.toastMenu(`Bonjour ${name} ! Ta progression est enregistrée à ton nom.`);
  }

  welcomeSkip() {
    this.settings.name = '';
    this.saveSettings();
    $('#student').value = '';
    this.renderTracking();
    this.buildExerciseCards();
    $('#welcome').classList.add('hidden');
  }

  // Présentation de l'accueil : un écran à la fois
  showSlide(i) {
    const slides = $$('#slides .slide');
    if (!slides.length) return;
    this.slideIdx = (i + slides.length) % slides.length;
    slides.forEach((el, k) => el.classList.toggle('active', k === this.slideIdx));
    $('#slide-dots').innerHTML = slides.map((_, k) => `<button class="dot${k === this.slideIdx ? ' on' : ''}" data-act="slide-go" data-i="${k}" aria-label="Écran ${k + 1}"></button>`).join('');
  }

  selectTab(t) {
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
  }

  bindUI() {
    $$('.tabs button[data-tab]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.tab)));
    document.body.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      this.sfx.init();
      const a = b.dataset.act;
      switch (a) {
        case 'camera': case 'mute': case 'pause': case 'controls': this.action(a); break;
        case 'resume': this.resume(); break;
        case 'restart': this.startExercise(); break;
        case 'finish': this.finish(); break;
        case 'menu': this.mode = 'menu'; this.resetIdle(); this.showScreen('#menu'); break;
        case 'print': window.print(); break;
        case 'demo-skip':
          this.nextRun();
          break;
        case 'demo-quit': this.quitDemo(); break;
        case 'xp-start': this.explorer.start(b.dataset.part); break;
        case 'xq-start': this.explorer.startQuiz(10); break;
        case 'export-dossier': this.exportDossier(); break;
        case 'import-dossier': $('#file-student').click(); break;
        case 'progress-report': if (!this.needName()) this.showPrintable(this.progressReportHtml(normName(this.settings.name), this.records.forStudent(this.settings.name))); break;
        case 'import-class': $('#file-class').click(); break;
        case 'cls-report': { const d = this.records.cls[+b.dataset.i]; this.showPrintable(this.progressReportHtml(d.student, d.attempts, d.status)); break; }
        case 'cls-csv': this.classCsv(false); break;
        case 'cls-csv-detail': this.classCsv(true); break;
        case 'cls-print': this.showPrintable(this.records.cls.map((d) => this.progressReportHtml(d.student, d.attempts, d.status)).join('<div class="page-break"></div>') || '<p>Aucun dossier importé.</p>'); break;
        case 'cls-clear': if (confirm('Retirer tous les dossiers importés de l\'espace enseignant (les fichiers des élèves ne sont pas touchés) ?')) { this.records.clearClass(); this.renderTracking(); } break;
        case 'goto-hist': this.selectTab('hist'); break;
        case 'focus-name': { const s = $('#student'); s.scrollIntoView({ block: 'center' }); s.focus(); s.classList.add('flash'); setTimeout(() => s.classList.remove('flash'), 1500); break; }
        case 'xp-back': this.explorer.exit(); break;
        case 'xp-prev': this.explorer.select(this.explorer.idx - 1); break;
        case 'xp-next': this.explorer.select(this.explorer.idx + 1); break;
        case 'xp-anim': this.explorer.toggleAnim(); break;
        case 'demo-replay': this.startDemo(this.demo); break;
        case 'demo-menu': this.quitDemo(); break;
        case 'fullscreen': this.toggleFullscreen(); break;
        case 'switch-student': this.switchStudent(); break;
        case 'welcome': this.showWelcome(); break;
        case 'welcome-ok': this.welcomeOk(); break;
        case 'welcome-skip': this.welcomeSkip(); break;
        case 'welcome-same': $('#welcome').classList.add('hidden'); break;
        case 'slide-next': this.showSlide(this.slideIdx + 1); break;
        case 'slide-prev': this.showSlide(this.slideIdx - 1); break;
        case 'slide-go': this.showSlide(+b.dataset.i); break;
        case 'goto-tab': this.selectTab(b.dataset.tab); break;
        case 'who-change': this.resetIdle(); this.switchStudent(); break;
        case 'poste-backup': this.backupPoste(); break;
        case 'poste-restore': $('#file-poste').click(); break;
        case 'poste-csv': this.classCsv(false, 'poste'); break;
        case 'poste-csv-detail': this.classCsv(true, 'poste'); break;
        case 'poste-report': { const d = this.records.localStudents()[+b.dataset.i]; if (d) this.showPrintable(this.progressReportHtml(d.student, d.attempts, d.status)); break; }
        case 'poste-print': this.showPrintable(this.records.localStudents().map((d) => this.progressReportHtml(d.student, d.attempts, d.status)).join('<div class="page-break"></div>') || '<p>Aucun résultat sur ce poste.</p>'); break;
      }
    });
    $('#insp-submit').addEventListener('click', () => this.submitInspection());
    $('#insp-cancel').addEventListener('click', () => { this.mode = 'menu'; this.showScreen('#menu'); });
    $('#brief-go').addEventListener('click', () => this.startExercise());
    $('#brief-back').addEventListener('click', () => { this.mode = 'menu'; this.showScreen('#menu'); });
    $('#quiz-start').addEventListener('click', () => this.startQuiz());
    const st = $('#student');
    st.value = this.settings.name;
    st.addEventListener('input', () => { this.settings.name = st.value.trim(); this.saveSettings(); this.renderTracking(); this.buildExerciseCards(); });
    $('#opt-inspection').addEventListener('change', (e) => { this.settings.inspection = e.target.checked; this.saveSettings(); });
    $('#opt-sound').addEventListener('change', (e) => { this.settings.sound = e.target.checked; this.sfx.setMuted(!e.target.checked); this.saveSettings(); this.syncSettingsUI(); });
    $('#opt-touch').addEventListener('change', (e) => { this.settings.touch = e.target.checked; this.saveSettings(); this.applyTouch(); });
    $('#opt-scale').addEventListener('change', (e) => { this.settings.scale = e.target.value; this.saveSettings(); this.applyLook(); });
    $('#opt-theme').addEventListener('change', (e) => { this.settings.theme = e.target.value; this.saveSettings(); this.applyLook(); });
    $('#opt-quality').addEventListener('change', (e) => { this.settings.quality = e.target.value; this.saveSettings(); this.applyQuality(); });
    $('#opt-pass').addEventListener('change', (e) => { this.settings.pass = clamp(+e.target.value || 75, 0, 100); this.saveSettings(); });
    $('#hist-csv').addEventListener('click', () => this.exportCsv());
    $('#hist-clear').addEventListener('click', () => {
      const n = this.records.list.filter((r) => !this.records.exported.has(r.id)).length;
      if (confirm(`Effacer TOUS les résultats enregistrés sur ce poste ?${n ? `\n\n⚠ ${n} résultat(s) n'ont jamais été exportés et seront perdus.` : ''}`)) { this.records.clearLocal(); this.renderTracking(); this.buildExerciseCards(); }
    });
    $('#file-student').addEventListener('change', (e) => { this.importDossier(e.target.files); e.target.value = ''; });
    $('#file-class').addEventListener('change', (e) => { this.importClass(e.target.files); e.target.value = ''; });
    $('#file-poste').addEventListener('change', (e) => { this.restorePoste(e.target.files); e.target.value = ''; });
    $('#save-badge').addEventListener('click', () => this.exportDossier());
    $('#welcome-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); this.welcomeOk(); } });
    this.syncSettingsUI();
  }

  syncSettingsUI() {
    $('#opt-inspection').checked = this.settings.inspection;
    $('#opt-sound').checked = this.settings.sound;
    $('#opt-touch').checked = this.settings.touch;
    $('#opt-quality').value = this.settings.quality;
    $('#opt-scale').value = this.settings.scale;
    $('#opt-theme').value = this.settings.theme;
    $('#opt-pass').value = this.settings.pass;
    $('#mute-btn').textContent = this.settings.sound ? '🔊' : '🔇';
  }

  saveSettings() { store.set('settings', this.settings); }

  // Thème (clair / sombre) et taille de l'interface. En automatique, l'interface grossit sur
  // les grands écrans 16:9 (téléviseur interactif) pour rester lisible de loin.
  applyLook() {
    document.body.classList.toggle('theme-dark', this.settings.theme === 'dark');
    let k = parseFloat(this.settings.scale);
    if (!(k > 0)) k = window.innerWidth >= 2400 ? 1.5 : window.innerWidth >= 1800 ? 1.15 : 1;
    document.documentElement.style.setProperty('--ui-scale', k);
    document.body.classList.toggle('big-ui', k > 1.01);
  }

  toggleFullscreen() {
    const doc = document;
    if (doc.fullscreenElement) { if (doc.exitFullscreen) doc.exitFullscreen(); }
    else if (doc.documentElement.requestFullscreen) doc.documentElement.requestFullscreen().catch(() => {});
  }

  applyTouch() {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('touch', this.settings.touch || coarse);
  }

  applyQuality() {
    const low = this.settings.quality === 'low';
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, low ? 1 : 2));
    this.renderer.shadowMap.enabled = !low;
    this.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
  }

  buildDiscover() {
    let html = `<div class="disc-intro"><h2>Qu'est-ce qu'un chariot élévateur ?</h2>${INTRO.map((p) => `<p>${esc(p)}</p>`).join('')}
      <div class="disc-actions">
        <button class="primary big" data-act="xp-start" data-part="chassis">🔍 Explorer le chariot en 3D, pièce par pièce</button>
        <button class="big" data-act="xq-start">🎯 Activité notée : identifier 10 pièces</button>
      </div>
      <p class="note">Dans l'exploration : cliquez sur une pièce ou choisissez-la dans la liste · glisser = tourner autour · molette = zoom · ← → = pièce précédente / suivante.</p></div>
      <h2>Nomenclature des pièces</h2>`;
    for (const cat of PART_CATS) {
      html += `<h3 class="disc-cat">${esc(cat)}</h3><div class="disc-grid">`;
      for (const p of PARTS.filter((x) => x.cat === cat)) {
        html += `<div class="disc-item"><div class="disc-head"><b>${esc(p.name)}</b><button class="mini" data-act="xp-start" data-part="${p.id}">Voir en 3D</button></div><p>${esc(p.desc)}</p>${p.sim ? `<p class="disc-sim">🎮 ${esc(p.sim)}</p>` : ''}</div>`;
      }
      html += '</div>';
    }
    $('#discover').innerHTML = html;
  }

  buildMenu() {
    this.buildDiscover();
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    this.buildExerciseCards();
    $('#demo-list').innerHTML = DEMOS.map((d, i) => `<div class="card"><h3>${d.icon} ${esc(d.title)}</h3><div class="meta">${esc(d.summary)}</div>
      <ul>${d.lesson.slice(0, 2).map((l) => `<li>${esc(l)}</li>`).join('')}</ul><button class="primary" data-demo="${i}">▶ Voir la démonstration</button></div>`).join('');
    $$('[data-demo]').forEach((b) => b.addEventListener('click', () => this.startDemo(DEMOS[+b.dataset.demo])));
    $('#theory').innerHTML = '<div class="th-cols">' + THEORY.map((s) => `<section class="th-sec"><h3>${esc(s.t)}</h3><ul>${s.p.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>`).join('') + '</div>'
      + `<h3>Barème du simulateur</h3><table class="rules-table">${Object.values(RULES).map((r) => `<tr><td><b>${esc(r.label)}</b><div class="rep-why">${esc(r.why)}</div></td><td>${r.critical ? '<b class="bad">Échec</b>' : '−' + r.pts}</td></tr>`).join('')}</table>`;
    this.renderTracking();
    this.buildStabilityCalc();
  }

  // Calculateur de stabilité (onglet Théorie) : mêmes équations que le simulateur
  buildStabilityCalc() {
    const box = document.createElement('div');
    box.className = 'calc';
    box.innerHTML = `<h3>Calculateur de stabilité</h3>
      <p class="note">Mêmes équations que le simulateur. Chariot de 3 900 kg (dont tablier 300 kg), centre de gravité à vide à 0,70 m de haut et 0,85 m derrière l'essieu avant ; charge au centre de charge de 600 mm (0,6 m devant le talon des fourches).</p>
      <div class="calc-in">
        <label>Masse de la charge (kg)<input type="number" id="c-m" value="800" min="0" max="3500" step="50"></label>
        <label>Hauteur des fourches (m)<input type="number" id="c-h" value="0.15" min="0" max="4.5" step="0.05"></label>
        <label>Vitesse (km/h)<input type="number" id="c-v" value="8" min="0" max="15" step="0.5"></label>
        <label>Rayon du virage (m)<input type="number" id="c-r" value="3" min="0.5" max="30" step="0.5"></label>
        <label>Freinage (m/s²)<input type="number" id="c-a" value="2" min="0" max="6" step="0.5"></label>
      </div>
      <div id="c-out"></div>`;
    $('#theory').appendChild(box);
    const calc = () => {
      const m = +$('#c-m').value || 0, h = +$('#c-h').value || 0, kmh = +$('#c-v').value || 0, R = Math.max(0.5, +$('#c-r').value || 1), a = +$('#c-a').value || 0;
      const load = m > 0 ? { m, h: h - 0.07 + 0.15 + 0.45, z: 0.5 + 0.6 } : null;
      const mp = massProps(h, load);
      const v = kmh / 3.6, aLat = v * v / R, ratio = aLat / mp.aLatLimit;
      const vmax = Math.sqrt(mp.aLatLimit * R) * 3.6;
      const fwd0 = forwardTipRatio(mp, 0), fwd = forwardTipRatio(mp, a);
      const pct = (x) => `${Math.round(x * 100)} %`;
      const verdict = (x) => (x >= 1 ? '<b class="bad">BASCULEMENT</b>' : x > 0.8 ? '<b class="warn">Limite</b>' : '<b class="good">Stable</b>');
      $('#c-out').innerHTML = `<table class="rules-table">
        <tr><td>Masse totale (chariot + charge)</td><td>${Math.round(mp.m)} kg</td></tr>
        <tr><td>Hauteur du centre de gravité combiné</td><td>${mp.hc.toFixed(2)} m</td></tr>
        <tr><td>Distance du centre de gravité au côté du triangle de stabilité</td><td>${(mp.dLat * 100).toFixed(0)} cm</td></tr>
        <tr><td><b>Latéral</b> — accélération limite a = g × d ÷ h</td><td>${mp.aLatLimit.toFixed(2)} m/s²</td></tr>
        <tr><td>Accélération centrifuge dans ce virage a = v² ÷ R</td><td>${aLat.toFixed(2)} m/s² (${pct(ratio)}) ${verdict(ratio)}</td></tr>
        <tr><td>Vitesse maximale dans ce virage avant renversement</td><td><b>${vmax.toFixed(1)} km/h</b></td></tr>
        <tr><td><b>Vers l'avant</b> — moment de la charge ÷ moment du contrepoids, à l'arrêt</td><td>${pct(fwd0)} ${verdict(fwd0)}</td></tr>
        <tr><td>Même rapport pendant un freinage de ${a} m/s²</td><td>${pct(fwd)} ${verdict(fwd)}</td></tr>
      </table>
      <p class="note">Essayez : levez la charge à 3 m (la vitesse maximale en virage chute), ou mettez 2 900 kg (le chariot bascule vers l'avant même à l'arrêt). Valeurs pédagogiques : la vraie stabilité dépend du modèle de chariot, des pneus et du sol.</p>`;
    };
    box.querySelectorAll('input').forEach((i) => i.addEventListener('input', calc));
    calc();
  }

  buildExerciseCards() {
    const hist = this.settings.name ? this.records.forStudent(this.settings.name) : [];
    $('#ex-list').innerHTML = EXERCISES.map((ex, i) => {
      const mine = hist.filter((h) => h.activityId === ex.id || h.activity === ex.title);
      const best = mine.reduce((m, h) => Math.max(m, h.score ?? -1), -1);
      return `<div class="card"><h3>${esc(ex.title)}</h3><div class="meta"><span class="tag">${esc(ex.level)}</span><span class="tag">${esc(ex.duration)}</span>${ex.pedestrians ? '<span class="tag">piétons</span>' : ''}</div>
        <ul>${ex.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>${best >= 0 ? `<div class="best">${mine.some((h) => h.passed) ? '✔ Réussi · ' : ''}Meilleur score : ${best}/100 · ${mine.length} essai(s)</div>` : ''}
        <button class="primary" data-ex="${i}">Commencer</button></div>`;
    }).join('');
    $$('[data-ex]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.prepareExercise(EXERCISES[+b.dataset.ex]); }));
    $('#proc-list').innerHTML = PROCEDURES.map((pr, i) => {
      const mine = hist.filter((h) => h.activityId === 'proc-' + pr.id);
      const best = mine.reduce((m, h) => Math.max(m, h.score ?? -1), -1);
      return `<div class="card"><h3>${pr.icon} ${esc(pr.title)}</h3><div class="meta"><span class="tag">Procédure</span><span class="tag">${esc(pr.duration)}</span><span class="tag">${pr.steps.length} étapes</span></div>
        <p>${esc(pr.intro)}</p>${best >= 0 ? `<div class="best">${mine.some((h) => h.passed) ? '✔ Réussi · ' : ''}Meilleur score : ${best}/100 · ${mine.length} essai(s)</div>` : ''}
        <button class="primary" data-proc="${i}">Commencer</button></div>`;
    }).join('');
    $$('[data-proc]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.startProcedure(PROCEDURES[+b.dataset.proc]); }));
  }

  exportCsv() {
    const h = this.records.list;
    const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
    const lines = [['Date', 'Élève', 'Activité', 'Score', 'Résultat', 'Durée (s)', 'Étapes', 'Infractions'].map(q).join(';')];
    for (const r of h) lines.push([r.date, r.name, r.activity, r.score ?? '', r.type === 'demo' ? 'Vue' : r.passed ? 'Réussi' : 'À reprendre', r.duration, r.steps, (r.infractions || []).map((i) => `${i.label} (-${i.pts})`).join(' | ')].map(q).join(';'));
    const blob = new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `resultats-chariot-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : impossible de démarrer le simulateur (WebGL requis). ' + e.message;
  }
});
