// npm run test:cadrage [taille] — Vue 3D des pièces : pour chaque pièce et chaque taille d'écran, vérifie que
//  - le centre de la pièce tombe au centre de la partie visible de la zone 3D (pas sous un panneau) ;
//  - la pièce occupe une part raisonnable de cette zone (ni minuscule, ni coupée ; vue combinée d'un levier : petite permise) ;
//  - la pièce n'est pas masquée (lancer de rayon fait au cadrage, src/cadrage.js) ;
//  - après une rotation et un zoom, la pièce reste au centre (centre de rotation = pièce).
// Vue d'ensemble : le chariot remplit environ 70–85 % de la zone visible.
// Captures des cas fautifs : tests/captures/cadrage-<taille>-<pièce>.png
const path = require('path');
const { chromium, devices } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const SIZES = [
  ['bureau-1366', { viewport: { width: 1366, height: 768 } }],
  ['tele-1920', { viewport: { width: 1920, height: 1080 } }],
  ['ipad', devices['iPad (gen 7) landscape']],
  ['iphone-l', devices['iPhone 13 landscape']],
  ['iphone-p', devices['iPhone 13']],
];
const only = process.argv[2];

// mesure dans la page : position du centre et taille de la silhouette dans la partie visible
const MEASURE = () => {
  const a = window.app, x = a.explorer, cam = a.camera;
  // mise en page qui vient de changer (panneau qui s'ouvre) : nouveau cadrage, sans attendre la caméra
  x.updateCamera(0); x.finish(); x.updateCamera(0);
  const A = x.area(), R = A.rect, g = x.goal;
  const tgt = g.wholeView || !x.livePart ? g.target : x.livePart.center.clone().add(g.offset);
  const scr = (v) => { const p = v.clone().project(cam); return { x: (p.x * 0.5 + 0.5) * A.W, y: (-p.y * 0.5 + 0.5) * A.H, z: p.z }; };
  const c = scr(tgt);
  let pts;
  if (g.wholeView) { pts = []; a.fl.bodyGroup.traverseVisible((m) => { if (m.isMesh && m.geometry.boundingBox) { const b = m.geometry.boundingBox; for (let k = 0; k < 8; k++) pts.push(b.min.clone().set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld)); } }); }
  else pts = x.livePart.hull;
  let l = 1e9, r = -1e9, t = 1e9, b = -1e9;
  for (const v of pts) { const s = scr(v); if (s.z > 1) continue; l = Math.min(l, s.x); r = Math.max(r, s.x); t = Math.min(t, s.y); b = Math.max(b, s.y); }
  return {
    id: x.idx >= 0 ? x.hl && x.hl.id : 'ensemble', whole: g.wholeView,
    dx: +((c.x - R.cx) / R.w).toFixed(3), dy: +((c.y - R.cy) / R.h).toFixed(3),
    fill: +Math.max((r - l) / R.w, (b - t) / R.h).toFixed(2),
    out: +Math.max(0, (R.l - l) / R.w, (r - R.r) / R.w, (R.t - t) / R.h, (b - R.b) / R.h).toFixed(2),
    seen: g.seen == null ? 1 : +g.seen.toFixed(2), inside: !!g.inside,
    // vue combinée (levier + mât et fourches, demande 164) : le cadre englobe aussi ce que la pièce fait bouger
    combo: !!(x.idx >= 0 && x.hl && (x.constructor.SHOW[x.hl.id] || {}).with),
  };
};

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const bad = [];
  let n = 0;
  await Promise.all(SIZES.filter(([name]) => !only || name === only).map(async ([name, opt]) => {
    const ctx = await b.newContext({ ...opt, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => { bad.push({ size: name, err: e.message }); });
    await p.goto('file://' + ROOT + '/index.html', { timeout: 180000 });
    await p.waitForFunction('window.app && window.app.fl', null, { timeout: 180000 });
    // pas d'invitation au quiz (fenêtre par-dessus la vue) quand toutes les pièces ont été vues
    await p.evaluate(() => { const a = window.app; a.settings.student = false; a.inviteQuiz = () => {}; a.selectTab('discover'); });
    await p.waitForTimeout(1500);
    const fail = async (r, why) => { bad.push({ size: name, why, ...r }); await p.screenshot({ path: `${__dirname}/captures/cadrage-${name}-${r.id}.png` }); };
    // vue d'ensemble
    await p.evaluate(() => { const x = window.app.explorer; x.overview(); x.finish(); });
    await p.waitForTimeout(300);
    let r = await p.evaluate(MEASURE);
    n++;
    // vue d'ensemble : le chariot remplit son cadre (demande du propriétaire : les pointes des fourches peuvent en sortir un peu)
    if (r.fill < 0.66 || r.fill > 0.98 || r.out > 0.02) await fail(r, 'vue d\'ensemble mal cadrée');
    const list = await p.evaluate(() => { const x = window.app.explorer; x.setFilter('all'); return [...document.querySelectorAll('.xp-item')].map((e) => +e.dataset.part); });
    for (const i of list) {
      await p.evaluate((i) => { const a = window.app, x = a.explorer; x.select(i); a.closeQuizInvite(); x.finish(); }, i);
      await p.waitForTimeout(120);
      await p.evaluate(() => window.app.explorer.finish());
      r = await p.evaluate(MEASURE);
      n++;
      const why = [];
      if (Math.abs(r.dx) > 0.08 || Math.abs(r.dy) > 0.08) why.push('pas au centre');
      if (r.fill < (r.combo ? 0.03 : 0.2)) why.push('trop petite');
      if (r.fill > 1.0 && !r.inside) why.push('trop grande');
      if (r.seen < 0.1) why.push('masquée');
      // rotation + zoom : la pièce reste au centre
      const r2 = await p.evaluate(() => { const a = window.app, o = a.orbit; o.yaw += 0.3; o.pitch += 0.1; o.dist *= 0.8; a.explorer.finish(); return null; }).then(() => p.evaluate(MEASURE));
      if (Math.abs(r2.dx) > 0.08 || Math.abs(r2.dy) > 0.08) why.push('quitte le centre après rotation');
      if (why.length) await fail(r, why.join(', '));
      if (process.env.V) console.log(name, JSON.stringify(r));
    }
    await ctx.close();
  }));
  await b.close();
  console.log(`Cadrage des pièces : ${n} vues vérifiées, ${bad.length} fautive(s)`);
  for (const x of bad) console.log(JSON.stringify(x));
  process.exit(bad.length ? 1 : 0);
})();
