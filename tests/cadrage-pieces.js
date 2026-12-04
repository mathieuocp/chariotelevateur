// npm run test:cadrage [taille] — Vérifie, pour chaque pièce et chaque taille d'écran, que la pièce (et le chariot) sont dans le cadre de la vue 3D.
const { chromium, devices } = require('playwright');
const ROOT = require('path').resolve(__dirname, '..');
const SIZES = [
  ['bureau-1920', { viewport: { width: 1920, height: 1080 } }],
  ['bureau-1366', { viewport: { width: 1366, height: 768 } }],
  ['tele-3840', { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 }],
  ['ipad', devices['iPad (gen 7) landscape']],
  ['ipad-p', devices['iPad (gen 7)']],
  ['iphone', devices['iPhone 13']],
  ['iphone-l', devices['iPhone 13 landscape']],
];
const only = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const bad = [];
  await Promise.all(SIZES.filter(([name]) => !only || name === only).map(async ([name, opt]) => {
    const p = await b.newPage(opt);
    p.on('pageerror', (e) => console.log(name, 'ERR', e.message));
    await p.goto('file://' + ROOT + '/index.html');
    await p.waitForFunction('window.app && window.app.fl');
    await p.evaluate(() => { const a = window.app; a.settings.student = false; a.selectTab('discover'); });
    await p.waitForTimeout(1200);
    const n = await p.evaluate(() => document.querySelectorAll('.xp-item').length);
    for (let i = 0; i < n; i++) {
      await p.evaluate((i) => window.app.explorer.select(i), i);
      await p.waitForTimeout(400);
      // pose finale : on saute l'interpolation (le rendu sans carte graphique est lent)
      await p.evaluate(() => { const x = window.app.explorer, o = window.app.orbit; x.snap = true; x.cam.yaw = o.yaw; x.cam.pitch = o.pitch; x.cam.dist = o.dist; });
      await p.waitForTimeout(500);
      await p.evaluate(() => { const x = window.app.explorer, o = window.app.orbit; x.cam.yaw = o.yaw; x.cam.pitch = o.pitch; x.cam.dist = o.dist; if (x.lastBox) x.cam.target.copy(x.lastBox.getCenter(x.cam.target.clone())); x.fitCur = null; });
      await p.waitForTimeout(400);
      const r = await p.evaluate(() => {
        const a = window.app, x = a.explorer, fl = a.fl, cam = a.camera;
        const T = cam.position.constructor, B = new (fl.root.position.constructor)().constructor;
        const W = innerWidth, H = innerHeight;
        let frame;
        const cat = document.body.classList.contains('xp-catalog');
        if (cat) { const v = document.querySelector('#xp-view').getBoundingClientRect(); frame = { l: v.left, t: v.top, r: v.right, b: v.bottom }; }
        else {
          frame = { l: 0, t: 0, r: W, b: H };
          const nav = document.querySelector('#side-nav');
          if (nav && nav.offsetParent !== null) { const q = nav.getBoundingClientRect(); if (W > 800) frame.l = q.right; else frame.t = q.bottom; }
          const pane = document.querySelector('#xp-right');
          const q = pane && pane.offsetParent !== null ? pane.getBoundingClientRect() : null;
          if (q && q.width > 0) { if (q.top > H * 0.35 && q.left < W * 0.3) frame.b = Math.min(frame.b, q.top); else frame.r = Math.min(frame.r, q.left); }
        }
        const scr = cat ? frame : { l: 0, t: 0, r: W, b: H };
        const rectOf = (objs) => {
          let l = 1e9, t = 1e9, rr = -1e9, bb = -1e9, any = false;
          const v = new T();
          for (const o of objs) o.traverse((m) => {
            if (!m.isMesh || !m.visible || !m.geometry) return;
            if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
            const g = m.geometry.boundingBox;
            for (let k = 0; k < 8; k++) {
              v.set(k & 1 ? g.max.x : g.min.x, k & 2 ? g.max.y : g.min.y, k & 4 ? g.max.z : g.min.z).applyMatrix4(m.matrixWorld);
              const d = v.clone().sub(cam.position);
              v.project(cam);
              if (v.z > 1) continue;
              const sx = scr.l + (v.x * 0.5 + 0.5) * (scr.r - scr.l), sy = scr.t + (-v.y * 0.5 + 0.5) * (scr.b - scr.t);
              l = Math.min(l, sx); rr = Math.max(rr, sx); t = Math.min(t, sy); bb = Math.max(bb, sy); any = true;
            }
          });
          return any ? { l, t, r: rr, b: bb } : null;
        };
        const frac = (q) => {
          if (!q) return 0;
          const A = Math.max(1, (q.r - q.l) * (q.b - q.t));
          const w = Math.max(0, Math.min(q.r, frame.r) - Math.max(q.l, frame.l)), h = Math.max(0, Math.min(q.b, frame.b) - Math.max(q.t, frame.t));
          return w * h / A;
        };
        const id = x.hl && x.hl.id;
        fl.root.updateMatrixWorld(true);
        const part = rectOf(fl.partObjs[id] || []);
        const truck = rectOf([fl.bodyGroup || fl.root]);
        return { id, cat, mode: x.viewMode, part: +frac(part).toFixed(2), truck: +frac(truck).toFixed(2), name: document.querySelector('#xp-label').textContent };
      });
      const flag = r.part < 0.85;
      if (flag) { bad.push({ size: name, i, ...r }); await p.screenshot({ path: `${__dirname}/captures/cadrage-${name}-${i}.png` }); }
      if (process.env.V) console.log(name, i, JSON.stringify(r));
    }
    await p.close();
  }));
  console.log('FAUTIFS', bad.length);
  for (const x of bad) console.log(JSON.stringify(x));
  await b.close();
})();
