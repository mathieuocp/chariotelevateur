import * as THREE from 'three';
import { objectPoints, fitCentered, DEG } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : le chariot seul, en 3D, sans entrepôt. La caméra en fait le tour comme un drone (vitesse et
// angle constants). De temps en temps, un mouvement léger, comme un économiseur d'écran : les fourches
// montent puis redescendent, le mât s'incline, les roues arrière tournent, le gyrophare clignote.
// Le rendu utilise le moteur 3D de l'application (une seule carte graphique) dans un coin de l'image,
// puis il est copié dans le cadre de l'accueil. Le cadre garde sa place dès le premier affichage ; le chariot
// apparaît en fondu quand il est prêt. L'image fixe n'est chargée que si la 3D est impossible (fallback).
// Molette ou pincement : zoom avant ou arrière ; double-clic : taille normale.
// Visite guidée (page d'attente, comme un économiseur d'écran) : la plupart du temps le chariot entier, en
// orbite lente ; de temps en temps un plan rapproché (fourches, poste de conduite, arrière), avec un léger
// travelling. Passages de 4 s, départ et arrivée en douceur. Une action de l'apprenant (molette, pincement)
// arrête les plans rapprochés ; la visite reprend après 15 s sans action.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 40;          // s pour un tour complet
const ELEV = 0.3;         // angle de la caméra au-dessus de l'horizon (rad)
const FOV = 30;
const FILL = 0.94;        // part du cadre occupée par le chariot (le plus grand côté)
const ZMIN = 0.6, ZMAX = 2.6;   // zoom permis (molette, pincement)
const FALLBACK_MS = 15000;      // 3D toujours pas prête : image fixe à la place
const deg = Math.PI / 180;

// Visite : plans enchaînés en boucle (durées en s). 'ov' = vue d'ensemble en orbite.
const TOUR = [
  { shot: 'ov', d: 20 },
  { shot: 'forks', d: 9 },
  { shot: 'ov', d: 16 },
  { shot: 'cab', d: 9 },
  { shot: 'ov', d: 16 },
  { shot: 'rear', d: 9 },
];
const BLEND = 4;          // s pour passer d'un plan à l'autre
const IDLE = 15;          // s sans action avant que la visite reprenne
// plans rapprochés : pièces montrées, angle (degrés, + = vers la gauche du chariot vu de l'avant) autour de
// la direction de la pièce, hauteur de la caméra (rad), part du cadre occupée, travelling (degrés sur le plan)
const SHOTS = {
  forks: { parts: ['fourches', 'tablier', 'dosseret', 'positionneur'], from: 'forks', az: -38, elev: 0.28, fill: 0.78, drift: 14 },
  cab: { parts: ['volant', 'siege', 'tableau', 'inverseur', 'frein-park', 'ceinture'], from: 'back', az: 48, elev: 0.62, fill: 0.8, drift: 12 },
  rear: { parts: ['contrepoids', 'propane', 'roues-ar', 'feux'], from: 'back', az: -42, elev: 0.3, fill: 0.8, drift: 14 },
};

const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

// mouvements : valeurs relatives à la position de repos, temps en secondes (départ et arrêt en douceur)
const MOVES = [
  { key: 'forkY', d: 9, keys: [[0, 0], [3.5, 0.9], [5.5, 0.9], [9, 0]] },
  { key: 'tilt', d: 8, keys: [[0, 0], [2.5, 7 * deg], [4.5, 7 * deg], [6.5, -3 * deg], [8, 0]] },
  { key: 'steer', d: 9, keys: [[0, 0], [2.5, 0.9], [4, 0.9], [6.5, -0.9], [7.5, -0.9], [9, 0]] },
  { key: 'beacon', d: 6 },
];

function sample(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
    this.cam.layers.set(LAYER);
    this.angle = 2.2;
    this.next = 3;          // premier mouvement après 3 s
    this.move = null;
    this.order = [0, 2, 1, 3];
    this.n = 0;
    this.ready = false;
    this.failed = false;
    this.zoom = 1;
    this.tourI = 0; this.tourT = 0;   // plan en cours de la visite et temps écoulé dans ce plan
    this.idle = 0;                    // > 0 : l'apprenant vient d'agir, plans rapprochés suspendus
    this.bindZoom();
    setTimeout(() => { const c = this.el(); if (c && !c.parentElement.classList.contains('live')) this.fallback(); }, FALLBACK_MS);
  }

  // 3D impossible (ou trop lente) : l'image fixe du chariot prend le cadre
  fallback() {
    const c = this.el();
    if (!c) return;
    const fig = c.parentElement, img = fig.querySelector('img[data-src]');
    if (img && !img.getAttribute('src')) img.src = img.dataset.src;
    fig.classList.add('fallback');
  }

  setZoom(z) { this.zoom = Math.min(ZMAX, Math.max(ZMIN, z)); this.touched(); }

  // action de l'apprenant : retour en douceur à la vue d'ensemble, visite suspendue IDLE s
  touched() {
    this.idle = IDLE;
    if (TOUR[this.tourI].shot !== 'ov') { this.tourI = (this.tourI + 1) % TOUR.length; this.tourT = 0; }
  }

  // Molette (souris, pavé tactile) et pincement à deux doigts sur le cadre ; un doigt fait défiler la page
  bindZoom() {
    const c = this.el();
    if (!c) return;
    const fig = c.parentElement, pts = new Map();
    let d0 = 0, z0 = 1;
    const live = () => fig.classList.contains('live');
    fig.addEventListener('wheel', (e) => {
      if (!live() || e.ctrlKey && !e.deltaY) return;
      e.preventDefault();
      this.setZoom(this.zoom * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
    }, { passive: false });
    const gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    fig.addEventListener('pointerdown', (e) => {
      if (!live() || e.pointerType === 'mouse') return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { d0 = gap(); z0 = this.zoom; }
    });
    fig.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0 > 10) this.setZoom(z0 * gap() / d0);
    });
    const up = (e) => { pts.delete(e.pointerId); d0 = 0; };
    fig.addEventListener('pointerup', up);
    fig.addEventListener('pointercancel', up);
    fig.addEventListener('dblclick', () => this.setZoom(1));
  }

  el() { return document.getElementById('home-3d'); }

  // Avant la première image : compile les programmes du chariot (sans brouillard ni décor, comme dans
  // update) en arrière-plan quand la carte graphique le permet. L'image fixe reste affichée entre-temps.
  prepare() {
    const a = this.app, r = a.renderer, fl = a.fl;
    this.warm = false;
    let ok = false;
    const done = () => { this.warm = true; };
    try {
      // compilation en parallèle (extension KHR_parallel_shader_compile) : les programmes sont prêts sans bloquer la page
      if (r.compileAsync && !this.failed && r.extensions.has('KHR_parallel_shader_compile')) {
        if (!this.ready) this.setup();
        const sc = a.scene, bg = sc.background, fog = sc.fog;
        sc.background = null; sc.fog = null;
        let p;
        try { p = r.compileAsync(fl.root, this.cam, sc); } finally { sc.background = bg; sc.fog = fog; }
        p.then(done, done);
        ok = true;
      }
    } catch (e) { /* compilation ordinaire, à la première image */ }
    // sinon (ou en cas de silence) : première image un peu plus tard, dans une tâche à part
    setTimeout(done, ok ? 4000 : 700);
  }

  // visible : accueil affiché, onglet du navigateur au premier plan
  active() {
    const a = this.app, c = this.el();
    const tab = document.getElementById('tab-home');
    return !this.failed && a.mode === 'menu' && tab && tab.classList.contains('active') && c && c.parentElement.offsetParent !== null
      && getComputedStyle(c.parentElement).display !== 'none' && !document.hidden
      && !(a.vr && a.vr.active);
  }

  setup() {
    const a = this.app, fl = a.fl;
    fl.root.traverse((o) => o.layers.enable(LAYER));
    a.scene.traverse((o) => { if (o.isLight) o.layers.enable(LAYER); });
    // ombre douce au sol (pas de plancher) : disque dégradé sous le chariot
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, 'rgba(0,0,0,.42)'); grd.addColorStop(0.55, 'rgba(0,0,0,.18)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.layers.set(LAYER);
    a.scene.add(this.shadow);
    this.ready = true;
  }

  // silhouette du chariot au repos (src/cadrage.js) : la caméra tourne autour de son centre
  measure() {
    const fl = this.app.fl;
    fl.root.updateMatrixWorld(true);
    const drv = fl.driver ? fl.driver.visible : null;
    if (fl.driver) fl.driver.visible = false;
    this.part = objectPoints([fl.bodyGroup || fl.root], fl.root);
    if (fl.driver) fl.driver.visible = drv;
    this.center = this.part.center;
    this.fitKey = null;
    this.shotFit = {};
    // axe avant du chariot (vers les fourches), à l'horizontale
    const fk = objectPoints(fl.partObjs && fl.partObjs.fourches || [], null);
    const f = fk ? fk.center.clone().sub(this.center) : new THREE.Vector3(0, 0, 1);
    f.y = 0;
    this.fwd = f.lengthSq() > 1e-4 ? f.normalize() : new THREE.Vector3(0, 0, 1);
    this.key = `${fl.x}|${fl.z}|${fl.h}`;
  }

  // Distance et point visé pour que le chariot remplisse FILL du cadre, quel que soit l'angle du tour
  // (le plus grand recul sur 16 angles : la taille reste la même pendant la rotation).
  fit(aspect) {
    const key = aspect.toFixed(3);
    if (this.fitKey === key) return this.fitV;
    const tv = Math.tan(FOV * DEG / 2), th = tv * aspect;
    let dist = 0, cy = 0;
    for (let k = 0; k < 16; k++) {
      const a = k / 16 * Math.PI * 2;
      const dir = new THREE.Vector3(Math.sin(a) * Math.cos(ELEV), Math.sin(ELEV), Math.cos(a) * Math.cos(ELEV));
      const f = fitCentered(this.part.hull, this.center, dir, th, tv, FILL);
      dist = Math.max(dist, f.dist); cy += f.target.y / 16;
    }
    this.fitKey = key;
    this.fitV = { dist, target: new THREE.Vector3(this.center.x, cy, this.center.z) };
    return this.fitV;
  }

  // Plan rapproché : point visé et position de la caméra (pièce entière, centrée, part fill du cadre)
  shotPose(name, aspect, u) {
    const S = SHOTS[name], fl = this.app.fl;
    const key = `${name}|${aspect.toFixed(3)}`;
    let F = this.shotFit[key];
    if (!F) {
      const objs = [];
      for (const id of S.parts) for (const o of (fl.partObjs && fl.partObjs[id]) || []) objs.push(o);
      const pt = objs.length ? objectPoints(objs, null) : null;
      F = this.shotFit[key] = pt ? { pt } : { pt: null };
    }
    if (!F.pt) return null;
    const base = S.from === 'forks' ? this.fwd.clone() : this.fwd.clone().negate();
    const az = (S.az + (u - 0.5) * S.drift) * deg;
    base.applyAxisAngle(new THREE.Vector3(0, 1, 0), az);
    const dir = new THREE.Vector3(base.x * Math.cos(S.elev), Math.sin(S.elev), base.z * Math.cos(S.elev));
    const tv = Math.tan(FOV * DEG / 2), th = tv * aspect;
    const f = fitCentered(F.pt.hull, F.pt.center, dir, th, tv, S.fill);
    return { pos: f.target.clone().addScaledVector(dir, f.dist), target: f.target };
  }

  // Vue d'ensemble en orbite (taille constante pendant le tour)
  overPose(aspect) {
    const { dist, target: C } = this.fit(aspect);
    const dz = dist / this.zoom;
    return { pos: new THREE.Vector3(C.x + Math.sin(this.angle) * Math.cos(ELEV) * dz, C.y + Math.sin(ELEV) * dz, C.z + Math.cos(this.angle) * Math.cos(ELEV) * dz), target: C.clone() };
  }

  // Position de la caméra à cet instant de la visite (mélange en douceur entre deux plans)
  tourPose(aspect, still) {
    const cur = TOUR[this.tourI], prev = TOUR[(this.tourI + TOUR.length - 1) % TOUR.length];
    const pose = (st, t, d) => (st === 'ov' || still ? null : this.shotPose(st, aspect, Math.min(1, t / d))) || this.overPose(aspect);
    const now = pose(cur.shot, this.tourT, cur.d);
    if (this.tourT >= BLEND || prev.shot === cur.shot) return now;
    const was = pose(prev.shot, prev.d + this.tourT, prev.d + BLEND);
    const k = ease(this.tourT / BLEND);
    return { pos: was.pos.lerp(now.pos, k), target: was.target.lerp(now.target, k) };
  }

  update(dt) {
    if (!this.active()) {
      if (this.rest) this.restore();
      return;
    }
    const a = this.app, fl = a.fl, r = a.renderer;
    if (this.warm === false) return;
    try {
      if (!this.ready) this.setup();
      if (!this.rest) this.rest = { forkY: fl.forkY, tilt: fl.tilt, steer: fl.steer || 0 };
      if (!this.center || this.key !== `${fl.x}|${fl.z}|${fl.h}`) this.measure();
      const still = a.settings.reduceMotion || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (!still) this.angle += dt * (Math.PI * 2 / TURN);
      // visite : plan suivant à la fin du plan en cours ; pas de plan rapproché juste après une action
      if (!still) {
        this.idle = Math.max(0, this.idle - dt);
        this.tourT += dt;
        if (this.tourT >= TOUR[this.tourI].d) {
          this.tourT = 0;
          this.tourI = (this.tourI + 1) % TOUR.length;
          if (this.idle > 0 && TOUR[this.tourI].shot !== 'ov') this.tourI = (this.tourI + 1) % TOUR.length;
        }
      }
      // pas de nouveau mouvement des fourches s'il ne peut pas finir avant le prochain plan rapproché
      const close = TOUR[this.tourI].shot !== 'ov' || this.tourT < BLEND || TOUR[this.tourI].d - this.tourT < 10;
      this.animate(still ? 0 : dt, close);
      // image copiée environ 30 fois par seconde : la rotation est lente, la copie coûte du temps à la carte graphique
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && this.el().parentElement.classList.contains('live')) return;
      this.acc = 0;
      // cadre de l'accueil (taille de l'image qu'il remplace)
      const cv = this.el(), box = cv.getBoundingClientRect();
      const pr = r.getPixelRatio();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      if (h > innerHeight || w > innerWidth) return;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      // caméra : tour du chariot, distance qui le fait tenir dans le cadre
      const cam = this.cam;
      cam.aspect = w / h;
      const P = this.tourPose(cam.aspect, still);
      cam.position.copy(P.pos);
      cam.lookAt(P.target);
      cam.updateProjectionMatrix();
      this.shadow.position.set(fl.x, 0.005, fl.z);
      this.shadow.rotation.z = fl.h;
      this.shadow.scale.set(2.6, 4.2, 1);
      // rendu sans décor : seuls le chariot, son ombre et les lumières (calque dédié) ; fond = couleur de la page
      const sc = a.scene, bg = sc.background, fog = sc.fog;
      const drv = fl.driver ? fl.driver.visible : null;
      if (fl.driver) fl.driver.visible = false;
      sc.background = null; sc.fog = null;
      const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
      r.setClearColor(this.paper(), 1);
      r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
      r.clear();
      // ombres : seul le chariot (calque de l'accueil) les projette et la lumière est fixe ; la carte d'ombre
      // n'est recalculée que si une pièce bouge ou si une autre vue l'a utilisée depuis la dernière image
      const sm = r.shadowMap, au = sm.autoUpdate;
      const pose = `${fl.forkY}|${fl.tilt}|${fl.steer}`;
      sm.autoUpdate = false;
      sm.needsUpdate = this.shadowFrame !== r.info.render.frame || this.shadowPose !== pose;
      r.render(sc, cam);
      sm.autoUpdate = au;
      this.shadowFrame = r.info.render.frame; this.shadowPose = pose;
      r.setScissorTest(false);
      r.setViewport(0, 0, innerWidth, innerHeight);
      r.setClearColor(cc, ca);
      sc.background = bg; sc.fog = fog;
      if (fl.driver) fl.driver.visible = drv;
      const g = cv.getContext('2d');
      const ch = Math.round(h * pr), cw = Math.round(w * pr);
      g.drawImage(r.domElement, 0, r.domElement.height - ch, cw, ch, 0, 0, cw, ch);
      cv.parentElement.classList.add('live');
    } catch (e) {
      console.warn('Accueil 3D indisponible', e);
      this.failed = true;
      const cv = this.el();
      if (cv) cv.parentElement.classList.remove('live');
      this.fallback();
    }
  }

  // couleur du fond de l'accueil (thème clair ou sombre), relue une fois par seconde
  paper() {
    const now = performance.now();
    if (this.paperC && now - this.paperT < 1000) return this.paperC;
    this.paperT = now;
    let el = this.el().parentElement, col = 'rgb(255,255,255)';
    while (el) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) { col = bg; break; }
      el = el.parentElement;
    }
    const m = col.match(/[\d.]+/g) || [255, 255, 255];
    this.paperC = new THREE.Color(`rgb(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])})`);
    return this.paperC;
  }

  // mouvements occasionnels
  animate(dt, close = false) {
    const fl = this.app.fl, R = this.rest;
    if (!dt) { this.apply(R.forkY, R.tilt, R.steer, false); return; }
    if (!this.move && !close) {
      this.next -= dt;
      if (this.next <= 0) { this.move = { m: MOVES[this.order[this.n++ % this.order.length]], t: 0 }; }
    }
    let fy = R.forkY, ti = R.tilt, st = R.steer, beacon = false;
    if (this.move) {
      const { m } = this.move;
      this.move.t += dt;
      const t = this.move.t;
      if (m.key === 'forkY') fy += sample(m.keys, t);
      else if (m.key === 'tilt') ti += sample(m.keys, t);
      else if (m.key === 'steer') st += sample(m.keys, t);
      else beacon = true;
      if (t >= m.d) { this.move = null; this.next = 5 + Math.random() * 5; }
    }
    this.apply(fy, ti, st, beacon);
    fl.time = (fl.time || 0) + dt;
  }

  apply(forkY, tilt, steer, beacon) {
    const fl = this.app.fl;
    fl.forkY = forkY; fl.tilt = tilt; fl.steer = steer;
    fl.syncMesh();
    if (fl.beacon) fl.beacon.material.emissiveIntensity = beacon ? (Math.sin(performance.now() / 1000 * 12) > 0 ? 1.6 : 0.1) : 0;
  }

  // retour à la position de repos quand on quitte l'accueil
  restore() {
    const fl = this.app.fl, R = this.rest;
    this.rest = null;
    this.move = null;
    this.next = 3;
    if (this.app.mode === 'menu' || this.app.mode === 'explore') { this.apply(R.forkY, R.tilt, R.steer, false); }
  }
}
