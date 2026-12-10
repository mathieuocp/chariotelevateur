// npm run test:orientation — Vérifie l'orientation : gauche / droite, avant / arrière, dans le modèle 3D,
// les caméras, les commandes, les aides à la conduite et les textes peints au sol.
// Repère : +z local = avant (fourches), +x local = GAUCHE du cariste (Three.js, main droite, y vers le haut).
// Captures : tests/captures/orientation-*.png
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? 'OK  ' : 'ÉCHEC'} ${name}${detail ? ' — ' + detail : ''}`); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  p.on('pageerror', (e) => console.log('ERR', e.message));
  // manette simulée (remplie plus loin) : navigator.getGamepads est lu par src/gamepad.js
  await p.addInitScript(() => { window.__pad = null; navigator.getGamepads = () => (window.__pad ? [window.__pad] : []); });
  await p.goto('file://' + ROOT + '/index.html', { timeout: 180000 });
  await p.waitForFunction('window.app && window.app.fl');

  // ---------------------------------------------------------------- 1. Catalogue des pièces : vues
  await p.evaluate(() => { const a = window.app; a.settings.student = false; a.selectTab('discover'); });
  await p.waitForTimeout(1200);
  await p.evaluate(() => window.app.explorer.select(0));
  await p.waitForTimeout(400);
  for (const v of ['face', 'arriere', 'cote', 'iso']) {
    await p.evaluate((v) => { const x = window.app.explorer, o = window.app.orbit; x.setView(v); x.snap = true; x.cam.yaw = o.yaw; x.cam.pitch = o.pitch; x.cam.dist = o.dist; }, v);
    await p.waitForTimeout(700);
    const r = await p.evaluate(() => {
      const a = window.app, fl = a.fl, c = a.camera.position;
      // position de la caméra dans le repère du chariot
      const dx = c.x - fl.x, dz = c.z - fl.z, co = Math.cos(fl.h), s = Math.sin(fl.h);
      const lx = dx * co - dz * s, lz = dx * s + dz * co;
      // pointe des fourches et contrepoids projetés à l'écran
      const V = c.constructor;
      const proj = (x, z) => { const w = new V(fl.x + x * co + z * s, 0.5, fl.z - x * s + z * co); const d = w.distanceTo(c); w.project(a.camera); return { sx: w.x, d }; };
      return { lx, lz, fork: proj(0, 2.2), cw: proj(0, -2.0), left: proj(0.6, 0), label: document.querySelector('#xp-view [data-view].on').textContent };
    });
    if (v === 'face') check('Vue « Face » : caméra devant, fourches plus proches que le contrepoids', r.lz > 3 && r.fork.d < r.cw.d, `caméra z local ${r.lz.toFixed(1)} m`);
    if (v === 'arriere') check('Vue « Arrière » : caméra derrière, contrepoids plus proche que les fourches', r.lz < -3 && r.cw.d < r.fork.d, `caméra z local ${r.lz.toFixed(1)} m`);
    if (v === 'cote') {
      check('Vue « Côté gauche » : caméra du côté gauche du cariste (+x)', r.lx > 3, `caméra x local ${r.lx.toFixed(1)} m`);
      check('Vue « Côté gauche » : fourches à gauche de l\'écran (avant du chariot)', r.fork.sx < r.cw.sx);
      check('Bouton de la vue nommé « Côté gauche »', /gauche/i.test(r.label), r.label);
    }
    await p.screenshot({ path: `${OUT}/orientation-piece-${v}.png` });
  }

  // ---------------------------------------------------------------- 2. Conduite (entrepôt)
  await p.evaluate(() => {
    const a = window.app;
    a.settings.inspection = false;
    a.explorer.exit();
    document.querySelector('[data-ex="3"]').click();
    a.startExercise();
    a.world.clearExercise();
    // physique figée : le test fait avancer le chariot lui-même (pas fixe, sans dépendre des images)
    const fl = a.fl;
    fl._upd = fl._upd || fl.update.bind(fl);
    fl.update = () => fl.syncMesh();
    window.__pose = (x, z, h) => { fl.reset({ x, z, h }); fl.engineOn = true; fl.parkBrake = false; fl.belt = true; fl.syncMesh(); };
    window.__in = (o) => Object.assign({ throttle: 0, steer: 0, lift: 0, tilt: 0, spread: 0, brake: 0, inch: 0, horn: false, lookBack: false, fine: false, analogSteer: true, rateSteer: false }, o);
    window.__run = (sec, o) => { const n = Math.round(sec * 120); for (let i = 0; i < n; i++) fl._upd(1 / 120, window.__in(o), a.world); };
    window.__l2w = (lx, lz) => ({ x: fl.x + lx * Math.cos(fl.h) + lz * Math.sin(fl.h), z: fl.z - lx * Math.sin(fl.h) + lz * Math.cos(fl.h) });
    window.__w2l = (wx, wz) => { const dx = wx - fl.x, dz = wz - fl.z, c = Math.cos(fl.h), s = Math.sin(fl.h); return { x: dx * c - dz * s, z: dx * s + dz * c }; };
    window.__ndc = (x, y, z) => { const v = a.camera.position.clone().set(x, y, z).project(a.camera); return { x: v.x, y: v.y, front: v.z < 1 }; };
  });
  const H0 = 0.7;   // cap quelconque (pas un multiple de 90°) : un signe inversé se voit
  const X0 = -16, Z0 = -17;

  // 2a. modèle : pièces placées du bon côté
  const parts = await p.evaluate(({ X0, Z0, H0 }) => {
    window.__pose(X0, Z0, H0);
    const fl = window.app.fl, V = window.app.camera.position.constructor;
    const side = (o) => { const w = o.getWorldPosition(new V()); return window.__w2l(w.x, w.z).x; };
    return { levers: side(fl.levers[0]), park: side(fl.parkLever), dir: side(fl.dirLever), reel: side(fl.hoseReel) };
  }, { X0, Z0, H0 });
  check('Modèle : leviers hydrauliques à droite du cariste (x < 0)', parts.levers < -0.2, parts.levers.toFixed(2));
  check('Modèle : frein de stationnement à gauche (x > 0)', parts.park > 0.2, parts.park.toFixed(2));
  check('Modèle : enrouleur du positionneur à gauche du mât (x > 0)', parts.reel > 0.2, parts.reel.toFixed(2));

  // 2b. caméras : un repère à gauche du chariot est à gauche de l'écran
  await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app;
    window.__pose(X0, Z0, H0);
    const L = window.__l2w(1.6, 6), R = window.__l2w(-1.6, 6);
    a.world.addPallet({ id: 'G', x: L.x, z: L.z, h: H0, mass: 500 });
    a.world.addPallet({ id: 'D', x: R.x, z: R.z, h: H0, mass: 500, load: 'drums', loadH: 0.85 });
  }, { X0, Z0, H0 });
  for (const id of ['cab', 'pursuit', 'operator']) {
    await p.evaluate((id) => { const a = window.app; a.camIdx = a.camList().indexOf(id); a.camYaw = 0; a.curYaw = 0; a.camSnap = true; a.orbit.yaw = 0.6; a.orbit.pitch = 0.9; }, id);
    await p.waitForTimeout(900);
    const r = await p.evaluate(() => { const a = window.app, g = a.world.pallets.find((q) => q.id === 'G'), d = a.world.pallets.find((q) => q.id === 'D'); return { g: window.__ndc(g.x, 0.6, g.z), d: window.__ndc(d.x, 0.6, d.z) }; });
    check(`Caméra ${id} : palette G (cartons, à gauche du chariot) à gauche de l'écran, palette D (barils bleus) à droite`, r.g.x < r.d.x && r.g.front && r.d.front, `x écran ${r.g.x.toFixed(2)} / ${r.d.x.toFixed(2)}`);
    await p.screenshot({ path: `${OUT}/orientation-camera-${id}.png` });
  }
  await p.evaluate(() => { window.app.camIdx = window.app.camList().indexOf('cab'); window.app.camSnap = true; });

  // 2c. direction : la commande « gauche » fait tourner le chariot vers la gauche du cariste
  const steer = await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app, inp = a.input;
    const out = {};
    // clavier
    inp.keys.add('KeyA'); out.keyA = inp.get().steer; inp.keys.delete('KeyA');
    inp.keys.add('ArrowLeft'); out.arrowL = inp.get().steer; inp.keys.delete('ArrowLeft');
    inp.keys.add('KeyD'); out.keyD = inp.get().steer; inp.keys.delete('KeyD');
    // manette : manche gauche = volant, manche droit = fourches ; pavé directionnel ← (bouton 14)
    const pad = (axes, pressed) => ({ id: 'Xbox test (STANDARD GAMEPAD)', mapping: 'standard', connected: true, axes, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: pressed.includes(i), value: pressed.includes(i) ? 1 : 0 })) });
    window.__pad = pad([-1, 0, 0, 0], []); out.padL = (inp.pollPad() || {}).steer;
    window.__pad = pad([0, 0, 1, 0], []); out.padTiltR = (inp.pollPad() || {}).tilt;
    window.__pad = pad([0, 0, 0, 1], []); out.padLiftUp = (inp.pollPad() || {}).lift;
    window.__pad = pad([0, 0, 0, 0], [14]); out.padDL = (inp.pollPad() || {}).spread;
    window.__pad = null;
    // casque de RV : manche gauche à gauche ; manche droit à droite ; B + manche droit à gauche
    const vr = a.vr;
    if (vr && vr.readPad) {
      const g = (axes, pressed = []) => ({ axes, buttons: Array.from({ length: 6 }, (_, i) => ({ pressed: pressed.includes(i), value: pressed.includes(i) ? 1 : 0 })) });
      const sess = vr.session;
      const rd = (L, R) => { vr.session = { inputSources: [{ handedness: 'left', gamepad: L }, { handedness: 'right', gamepad: R }] }; const prev = vr.prev; vr.prev = {}; const r = vr.readPad(); vr.prev = prev; return r; };
      out.vrL = rd(g([0, 0, -1, 0]), g([0, 0, 0, 0])).steer;
      out.vrTiltR = rd(g([0, 0, 0, 0]), g([0, 0, 1, 0])).tilt;
      out.vrSpreadL = rd(g([0, 0, 0, 0]), g([0, 0, -1, 0], [5])).spread;
      vr.session = sess;
    }
    // physique : marche avant, volant à gauche
    window.__pose(X0, Z0, H0);
    window.__run(2.5, { throttle: 0.5, steer: 1 });
    const fl = a.fl;
    out.dh = fl.h - H0;
    const dx = fl.x - X0, dz = fl.z - Z0, c = Math.cos(H0), s = Math.sin(H0);
    out.latMove = dx * c - dz * s;      // déplacement latéral dans le repère de départ (+ = gauche)
    out.fwdMove = dx * s + dz * c;
    out.steerVal = fl.steer;
    // roues arrière : pour tourner à gauche, elles pointent vers la droite (rotation.y < 0)
    out.rearYaw = fl.rearPivots.map((q) => q.rotation.y);
    // jauge du tableau de bord
    a.updateSteerGauge(); a.updateHud();
    out.gauge = document.querySelector('#dd-wheel-g').getAttribute('transform');
    out.rw = document.querySelector('#dd-rw').textContent;
    out.rwT = document.querySelector('#dd-rear .rw').getAttribute('transform');
    return out;
  }, { X0, Z0, H0 });
  check('Clavier : A et ← = braquer à gauche (+), D = à droite (−)', steer.keyA > 0 && steer.arrowL > 0 && steer.keyD < 0);
  check('Manette : manche gauche à gauche = braquer à gauche', steer.padL > 0, String(steer.padL));
  check('Manette : manche droit à droite = incliner vers l\'arrière (+)', steer.padTiltR > 0, String(steer.padTiltR));
  check('Manette : manche droit tiré vers soi = lever (+)', steer.padLiftUp > 0, String(steer.padLiftUp));
  check('Manette : pavé directionnel ← = écarter les fourches (+)', steer.padDL > 0, String(steer.padDL));
  if (steer.vrL !== undefined) {
    check('RV : manche gauche à gauche = braquer à gauche', steer.vrL > 0, String(steer.vrL));
    check('RV : manche droit à droite = incliner vers l\'arrière, comme la manette', steer.vrTiltR > 0, String(steer.vrTiltR));
    check('RV : B + manche droit à gauche = écarter, comme le pavé ←', steer.vrSpreadL > 0, String(steer.vrSpreadL));
  }
  check('Physique : volant à gauche en marche avant = le chariot tourne et se déplace vers la gauche', steer.dh > 0.2 && steer.latMove > 0.3 && steer.fwdMove > 0, `cap +${(steer.dh * 57.3).toFixed(0)}°, latéral ${steer.latMove.toFixed(2)} m`);
  check('Roues arrière : virage à gauche = roues pointées vers la droite', steer.rearYaw.every((y) => y < 0), steer.rearYaw.map((y) => y.toFixed(2)).join(' / '));
  check('Jauge du volant : virage à gauche = rotation antihoraire', /rotate\(-/.test(steer.gauge), steer.gauge);
  check('Jauge des roues arrière : dessin et texte pointent vers la droite', /rotate\((?!-)/.test(steer.rwT) && /→/.test(steer.rw), `${steer.rw} · ${steer.rwT}`);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${OUT}/orientation-virage-gauche.png` });

  // 2d. volant 3D : sens de rotation vu du siège (normale du volant tournée vers le cariste)
  const wheel = await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app, fl = a.fl, V = a.camera.position.constructor;
    window.__pose(X0, Z0, H0);
    const at = (st) => { fl.steer = st; fl.syncMesh(); fl.root.updateMatrixWorld(true); return fl.spinner.getWorldPosition(new V()).sub(fl.steeringWheel.getWorldPosition(new V())); };
    const r0 = at(0), r1 = at(0.02);
    const n = new V(0, 0, 1).transformDirection(fl.steeringWheel.matrixWorld);
    const eye = fl.cabAnchor.getWorldPosition(new V()).sub(fl.steeringWheel.getWorldPosition(new V()));
    fl.steer = 0; fl.syncMesh();
    return { ccw: r0.clone().cross(r1).dot(n), facing: n.dot(eye) };
  }, { X0, Z0, H0 });
  check('Volant 3D : braquage à gauche = rotation antihoraire vue du siège', wheel.facing > 0 && wheel.ccw > 0, `normale·œil ${wheel.facing.toFixed(2)}, sens ${wheel.ccw.toExponential(1)}`);

  // 2e. positionneur : Y / pavé ← écartent les fourches (écartement visible plus grand)
  const spread = await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app, fl = a.fl, inp = a.input;
    window.__pose(X0, Z0, H0);
    inp.keys.add('KeyY'); const y = inp.get().spread; inp.keys.delete('KeyY');
    inp.keys.add('KeyU'); const u = inp.get().spread; inp.keys.delete('KeyU');
    const x0 = fl.forkX;
    window.__run(0.6, { spread: y });
    const x1 = fl.forkX;
    return { y, u, x0, x1 };
  }, { X0, Z0, H0 });
  check('Positionneur : Y = écarter (fourches plus écartées), U = rapprocher', spread.y > 0 && spread.u < 0 && spread.x1 > spread.x0, `${spread.x0.toFixed(2)} → ${spread.x1.toFixed(2)} m`);
  const labels = await p.evaluate(() => {
    const t = [...document.querySelectorAll('table.keys tr')].map((r) => r.textContent.replace(/\s+/g, ' ')).find((s) => /Pavé directionnel/.test(s) && /Écarter/.test(s));
    return t || '';
  });
  check('Aide-mémoire de la manette : « Pavé directionnel ← · → : Écarter · Rapprocher »', /← · →/.test(labels), labels);

  // 2f. aide à l'approche : palette décalée à gauche → « à gauche ←», et braquer à gauche réduit l'écart
  const appr = await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app;
    a.world.clearExercise();
    window.__pose(X0, Z0, H0);
    const P = window.__l2w(0.25, 3.9);
    a.world.addPallet({ id: 'A', x: P.x, z: P.z, h: H0, mass: 500 });
    a.updateApproach();
    const chips = document.querySelector('#ap-chips').textContent;
    const pal = a.world.pallets.find((q) => q.id === 'A');
    const l0 = window.__w2l(pal.x, pal.z).x;
    window.__run(1.2, { throttle: 0.25, steer: 0.6 });
    const l1 = window.__w2l(pal.x, pal.z).x;
    window.__pose(X0, Z0, H0);
    a.updateApproach();
    return { chips, l0, l1 };
  }, { X0, Z0, H0 });
  check('Aide à l\'approche : palette à gauche → « Centrage · à gauche » avec ←', /à gauche/.test(appr.chips) && /←/.test(appr.chips), appr.chips);
  check('Aide à l\'approche : braquer à gauche réduit l\'écart (on va vers la palette)', Math.abs(appr.l1) < Math.abs(appr.l0), `${appr.l0.toFixed(2)} → ${appr.l1.toFixed(2)} m`);
  await p.waitForTimeout(800);
  const apView = await p.evaluate(() => {
    const a = window.app, c = a.aidCam, pal = a.world.pallets.find((q) => q.id === 'A');
    if (!c) return null;
    const fl = a.fl, ax = window.__l2w(0, 4);
    const v = c.position.clone().set(pal.x, 0.1, pal.z).project(c), w = c.position.clone().set(ax.x, 0.1, ax.z).project(c);
    return { pal: v.x, axis: w.x };
  });
  if (apView) check('Vue des fourches (aide) : la palette décalée à gauche est à gauche de l\'axe', apView.pal < apView.axis, `${apView.pal.toFixed(2)} < ${apView.axis.toFixed(2)}`);
  await p.screenshot({ path: `${OUT}/orientation-approche-gauche.png` });

  // 2g. consigne du volant au sol (guide.js) : la suivre aligne le chariot sur la palette
  for (const [lat, ang] of [[0.9, 0], [-0.9, 0], [0.4, -0.25], [-0.5, 0.3]]) {
    const r = await p.evaluate(({ X0, Z0, H0, lat, ang }) => {
      const a = window.app, fl = a.fl;
      a.world.clearExercise();
      window.__pose(X0, Z0, H0);
      const P = window.__l2w(0, 8.5);
      a.world.addPallet({ id: 'B', x: P.x, z: P.z, h: H0, mass: 500 });
      const S = window.__l2w(lat, 0);
      window.__pose(S.x, S.z, H0 + ang);
      const seen = new Set();
      let back = false, wheel = 0, first = '';
      for (let i = 0; i < 600; i++) {
        a.floorGuide.update(1 / 30, fl, { x: P.x, z: P.z }, a.world);
        const h = a.floorGuide.hint || '';
        if (/gauche/.test(h)) seen.add('g');
        if (/droite/.test(h)) seen.add('d');
        if (/Reculez/.test(h)) { back = true; break; }
        if (/Aligné/.test(h)) break;
        // le cariste tourne le volant un peu dans le sens demandé, puis le garde en position
        if (i === 0) first = /gauche/.test(h) ? 'g' : /droite/.test(h) ? 'd' : '';
        wheel = Math.max(-1, Math.min(1, wheel + (/gauche/.test(h) ? 0.03 : /droite/.test(h) ? -0.03 : 0)));
        const inp = window.__in({ throttle: 0.15, steer: wheel });
        for (let k = 0; k < 4; k++) fl._upd(1 / 120, inp, a.world);
      }
      const c = Math.cos(H0), s = Math.sin(H0);
      const off = (fl.x - P.x) * c - (fl.z - P.z) * s;
      return { off, dh: fl.h - H0, back, first, seen: [...seen].join(''), hint: a.floorGuide.hint };
    }, { X0, Z0, H0, lat, ang });
    // axe de la palette à droite du chariot (départ à gauche) → première consigne : tourner à droite
    if (ang === 0) check(`Consigne du volant : axe de la palette à ${lat > 0 ? 'droite' : 'gauche'} → « Tournez le volant vers la ${lat > 0 ? 'droite' : 'gauche'} »`, r.first === (lat > 0 ? 'd' : 'g'), r.first);
    check(`Consigne du volant (départ ${lat > 0 ? 'à gauche' : 'à droite'} de l'axe, ${Math.round(ang * 57.3)}°) : en la suivant, le chariot rejoint l'axe`,
      !r.back && Math.abs(r.off) < 0.12 && Math.abs(r.dh) < 0.1, `écart ${r.off.toFixed(2)} m, angle ${(r.dh * 57.3).toFixed(1)}°, consignes ${r.seen}, fin « ${r.hint} »`);
  }

  // 2h. plan : un objet à gauche du chariot est à gauche sur le plan (chariot en haut et nord en haut)
  await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app;
    a.world.clearExercise();
    window.__pose(X0, Z0, H0);
    const L = window.__l2w(4, 0);
    a.world.addPallet({ id: 'M', x: L.x, z: L.z, h: H0, mass: 500 });
  }, { X0, Z0, H0 });
  for (const mode of ['heading', 'north']) {
    await p.evaluate((m) => { const a = window.app; a.setMapMode(m); a.drawMinimap(); }, mode);
    const r = await p.evaluate(() => {
      const a = window.app, c = document.querySelector('#minimap');
      if (!c || c.offsetParent === null) return null;
      a.drawMinimap();
      const g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data;
      let sx = 0, sy = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 0xc4) < 6 && Math.abs(d[i + 1] - 0x9a) < 6 && Math.abs(d[i + 2] - 0x63) < 6) { const k = i / 4; sx += k % c.width; sy += Math.floor(k / c.width); n++; }
      // chariot : jaune #f5b800
      let fx = 0, fy = 0, m = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 0xf5) < 8 && Math.abs(d[i + 1] - 0xb8) < 8 && d[i + 2] < 20) { const k = i / 4; fx += k % c.width; fy += Math.floor(k / c.width); m++; }
      return n && m ? { px: sx / n, py: sy / n, fx: fx / m, fy: fy / m, h: a.fl.h } : null;
    });
    if (!r) { check(`Plan (${mode}) : visible`, false); continue; }
    if (mode === 'heading') check('Plan « chariot en haut » : objet à gauche du chariot = à gauche sur le plan', r.px < r.fx - 5 && Math.abs(r.py - r.fy) < Math.abs(r.px - r.fx), `palette (${r.px.toFixed(0)}, ${r.py.toFixed(0)}) · chariot (${r.fx.toFixed(0)}, ${r.fy.toFixed(0)})`);
    else {
      // nord en haut : la gauche du chariot (cap 0,7 rad) est la direction (cos h, −sin h) du monde ; +x monde = gauche du plan, +z = haut
      const ex = -Math.cos(r.h), ey = Math.sin(r.h);   // direction attendue à l'écran (x vers la droite, y vers le bas)
      const vx = r.px - r.fx, vy = r.py - r.fy, L = Math.hypot(vx, vy);
      check('Plan « nord en haut » : objet à gauche du chariot dans la bonne direction', (vx * ex + vy * ey) / L > 0.9, `cos = ${((vx * ex + vy * ey) / L).toFixed(2)}`);
    }
    await p.screenshot({ path: `${OUT}/orientation-plan-${mode}.png` });
  }
  await p.evaluate(() => window.app.setMapMode('heading'));

  // 2i. triangle d'équilibre : en virage à gauche, la charge passe sur la roue avant DROITE (à droite de l'écran)
  const bal = await p.evaluate(({ X0, Z0, H0 }) => {
    const a = window.app, fl = a.fl;
    a.world.clearExercise();
    window.__pose(X0, Z0, H0);
    window.__run(1.5, { throttle: 0.7 });
    window.__run(0.8, { throttle: 0.7, steer: 0.5 });
    return { lat: fl.latAccSigned, xc: fl.mp.xc, hc: fl.mp.hc };
  }, { X0, Z0, H0 });
  // point effectif du dessin : xe = xc − hc·a/g ; écran x = ox − xe·ts → à droite si xe < 0
  const xe = bal.xc - bal.hc * bal.lat / 9.81;
  check('Équilibre : virage à gauche = accélération latérale positive, point d\'appui vers la droite de l\'écran', bal.lat > 0 && xe < 0, `a = ${bal.lat.toFixed(2)} m/s², xe = ${xe.toFixed(3)} m`);
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${OUT}/orientation-equilibre-virage-gauche.png` });

  // ---------------------------------------------------------------- 3. Terrain d'essai : textes au sol et afficheur de vitesse
  // le Terrain d'essai n'est plus dans la liste des défis : ouvert directement
  const tIdx = await p.evaluate(() => { const i = window.app.EXERCISES.findIndex((e) => e.id === 'terrain'); return i >= 0 ? i : null; });
  if (tIdx !== null) {
    await p.evaluate((i) => {
      const a = window.app;
      a.openExercise(a.EXERCISES[i]);
      a.fl.update = a.fl._upd;
      a.startExercise();
      a.fl.update = () => a.fl.syncMesh();
    }, tIdx);
    await p.waitForTimeout(600);
    const tx = await p.evaluate(() => {
      const a = window.app, cam = a.camera, out = [];
      const V = cam.position.constructor;
      a.world.terrain.group.traverse((m) => {
        if (!m.userData || !m.userData.groundText) return;
        const { text, h } = m.userData.groundText;
        m.updateMatrixWorld(true);
        const w = m.geometry.parameters.width, ht = m.geometry.parameters.height;
        const c = m.getWorldPosition(new V());
        // conducteur qui s'approche dans la direction h, à 6 m, yeux à 2 m
        cam.position.set(c.x - Math.sin(h) * 6, 2, c.z - Math.cos(h) * 6);
        cam.lookAt(c.x, 0, c.z); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
        const pr = (lx, ly) => new V(lx, ly, 0).applyMatrix4(m.matrixWorld).project(cam);
        const tl = pr(-w / 2, ht / 2), tr = pr(w / 2, ht / 2), bl = pr(-w / 2, -ht / 2);
        out.push({ text, lr: tr.x > tl.x, up: tl.y > bl.y });
      });
      // lignes peintes (rubans) : la face visible regarde vers le haut (sinon elles sont invisibles)
      let ribbons = 0, down = 0;
      a.world.terrain.group.traverse((m) => {
        if (!m.userData || !m.userData.ribbon) return;
        ribbons++;
        const P = m.geometry.attributes.position.array, I = m.geometry.index.array;
        for (let t = 0; t < I.length; t += 3) {
          const [i0, i1, i2] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3];
          const ux = P[i1] - P[i0], uz = P[i1 + 2] - P[i0 + 2], vx = P[i2] - P[i0], vz = P[i2 + 2] - P[i0 + 2];
          if (uz * vx - ux * vz <= 0) { down++; break; }   // composante y de u × v
        }
      });
      // afficheur de vitesse : sa face regarde le conducteur qui roule vers +z (normale vers −z)
      const f = a.world.terrain.group.getObjectByName('radar-face');
      let radar = null;
      if (f) { f.updateMatrixWorld(true); const n = new V(0, 0, 1).transformDirection(f.matrixWorld); radar = n.z; }
      return { out, radar, ribbons, down };
    });
    for (const t of tx.out) check(`Terrain : « ${t.text} » se lit à l'endroit en arrivant (ni miroir, ni à l'envers)`, t.lr && t.up);
    check('Terrain : lignes peintes au sol tournées vers le haut (visibles)', tx.ribbons > 10 && tx.down === 0, `${tx.ribbons} rubans, ${tx.down} à l'envers`);
    check('Terrain : l\'afficheur de vitesse fait face au conducteur qui arrive (vers +z)', tx.radar !== null && tx.radar < -0.9, `normale z = ${tx.radar}`);
    // captures depuis la cabine : ligne de départ du couloir de freinage, puis le slalom
    // captures en vue Accompagnée, derrière le chariot (on regarde dans le sens de la marche)
    for (const [nm, pose] of [['freinez', { x: 22, z: -4, h: 0 }], ['freinage', { x: 22, z: -20.5, h: 0 }], ['ligne', { x: -8, z: -21.5, h: 0 }], ['slalom', { x: -29, z: 0.5, h: Math.PI / 2 }]]) {
      await p.evaluate((pose) => { const a = window.app; window.__pose(pose.x, pose.z, pose.h); a.camIdx = a.camList().indexOf('operator'); a.camSnap = true; }, pose);
      await p.waitForTimeout(1200);
      await p.screenshot({ path: `${OUT}/orientation-terrain-${nm}.png` });
    }
  } else check('Terrain d\'essai trouvé', false);

  await b.close();
  const bad = results.filter((r) => !r.ok);
  console.log(`\n${results.length - bad.length} / ${results.length} vérifications d'orientation réussies.`);
  if (bad.length) process.exit(1);
})();
