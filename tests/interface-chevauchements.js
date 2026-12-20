// Vérifie que les panneaux de l'interface ne se touchent pas et ne se chevauchent pas (écart minimal 6 px),
// en conduite (avec notifications et avertissement), en démonstration, en procédure guidée et dans la vue 3D
// du chariot, sur 5 tailles d'écran (de 1280×720 au téléviseur 2560×1440) et sur iPad (tactile, à l'horizontale
// et à la verticale).
// Usage : npm run build, puis npm run test:interface (nécessite Playwright et Chromium).
const { chromium, devices } = require('playwright');
const SIZES = [[1280, 720], [1366, 768], [1600, 900], [1920, 1080], [2560, 1440], 'iPad (gen 7) landscape', 'iPad Pro 11 landscape', 'iPad (gen 7)'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const out = []; const errs = [];
  // TEST_SHARD="1/2" : seulement une taille sur deux (deux machines en parallèle sur GitHub)
  const [k, n] = (process.env.TEST_SHARD || '1/1').split('/').map(Number);
  for (const size of SIZES.filter((_, i) => i % n === k - 1)) {
    // tablette : émulation de l'appareil (écran tactile), sinon fenêtre de poste de travail
    const ctx = typeof size === 'string' ? await b.newContext({ ...devices[size], deviceScaleFactor: 1 }) : await b.newContext({ viewport: { width: size[0], height: size[1] } });
    const [W, H] = typeof size === 'string' ? [devices[size].viewport.width, devices[size].viewport.height] : size;
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + process.cwd() + '/index.html', { timeout: 180000 }); await p.waitForTimeout(1000);
    const scenarios = {
      conduite: async () => { await p.evaluate(() => { const a = window.app; a.settings.inspection = false; a.selectTab('ex'); document.querySelector('[data-ex="3"]').click(); document.querySelector('#brief-go').click(); });
        await p.waitForTimeout(300);
        await p.evaluate(() => { const a = window.app; a.toast('Ralentissez : intersection, klaxonnez.', 'warn', 'Explication du message affiché pour le test.'); a.toast('Deuxième message', 'info');
          const w = document.querySelector('#warn'); w.classList.remove('hidden'); w.textContent = '⚠ Charge haute : risque de renversement';
          // aide à l'approche : chariot arrêté devant une palette
          const q = a.world.pallets.find((x) => !x.carried && x.baseY < 0.05);
          if (q) { const fl = a.fl; fl.h = q.h; fl.x = q.x - Math.sin(q.h) * 3.6; fl.z = q.z - Math.cos(q.h) * 3.6; fl.v = 0; } }); },
      // demande 281 : à une nouvelle destination, la caméra ne bouge pas (pas de plan « Objectif ») ; message avec
      // pictogramme, cible du plan qui pulse plus fort (destCue), consigne en cours mise en évidence (.dest-new)
      'nouvelle destination': async () => { const r = await p.evaluate(() => { const a = window.app; a.director.endShot && a.director.endShot();
          document.querySelector('#toasts').innerHTML = '';   // un message plus important affiché garde sa place (toast)
          const sig0 = a.objSig(); let n = 0;
          while (a.objSig() === sig0 && n++ < 30 && a.steps[a.stepIdx]) { a.steps[a.stepIdx].check = () => true; a.updateSteps(); }
          const t = [...document.querySelectorAll('#toasts .toast')].find((e) => /Prochaine destination/.test(e.textContent));
          const bad = [];
          if (a.objSig() === sig0) bad.push('aucune nouvelle destination');
          if (a.director.shot || a.objCue) bad.push('plan de caméra à la nouvelle destination');
          if (!t || !t.querySelector('svg.toast-ico')) bad.push('message « Prochaine destination » sans pictogramme');
          if (!document.querySelector('#hud-steps .comm-now.dest-new')) bad.push('consigne non mise en évidence');
          if (!(a.destCue > performance.now())) bad.push('cible du plan sans pulsation renforcée');
          return bad; });
        if (r.length) out.push(`${typeof size === 'string' ? size : W + 'x' + H} nouvelle destination : ${r.join(' ; ')}`); },
      'démo': async () => { await p.evaluate(() => { const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('demo'); document.querySelector('[data-demo="2"]').click(); }); },
      'procédure': async () => { await p.evaluate(() => { const a = window.app; a.quitDemo(); a.selectTab('synth'); document.querySelector('[data-proc="0"]').click(); }); },
      'vue 3D': async () => { await p.evaluate(() => { const a = window.app; a.closeProcedure(); a.selectTab('discover'); }); },
    };
    for (const [name, go] of Object.entries(scenarios)) {
      await go(); await p.waitForTimeout(900);
      const res = await p.evaluate(() => {
        const sel = ['#side-nav', '#demo-strip', '#hud-tl', '#ctrl-card', '#hud-steps', '#hud-tr', '#hud-bl', '#hud-bl .forkbar', '#map-panel', '#demo-cap', '#demo-side', '#demo-film', '#hud-dash', '#warn', '#toasts > *', '#proc .proc-panel', '#touch .tw', '#touch .tc', '#xp-right', '#xp-help', '#xp-label', '#approach'];
        const boxes = [];
        for (const s of sel) document.querySelectorAll(s).forEach((e) => {
          const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
          if (r.width < 2 || r.height < 2 || e.offsetParent === null && cs.position !== 'fixed' || cs.visibility === 'hidden' || cs.display === 'none') return;
          boxes.push({ s, e, l: r.left, t: r.top, r: r.right, b: r.bottom });
        });
        const hits = [];
        const gap = 6;   // écart minimal souhaité entre deux panneaux
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
          const A = boxes[i], B = boxes[j];
          if (A.s === '#toasts > *' && B.s === '#toasts > *') continue;   // notifications empilées dans la même colonne
          if (A.e.contains(B.e) || B.e.contains(A.e)) continue;   // messages rangés dans le bloc Communication
          if ([A.s, B.s].includes('#demo-film') && ['#hud-bl', '#hud-dash', '#hud-bl .forkbar'].some((x) => [A.s, B.s].includes(x))) continue;   // démonstration : panneaux dans le film
          if ((A.s === '#hud-bl' && B.s === '#hud-bl .forkbar') || (B.s === '#hud-bl' && A.s === '#hud-bl .forkbar')) continue;
          const dx = Math.max(B.l - A.r, A.l - B.r), dy = Math.max(B.t - A.b, A.t - B.b);
          if (dx < gap && dy < gap) hits.push(`${A.s} ↔ ${B.s} (${dx < 0 && dy < 0 ? 'chevauche' : 'se touchent'})`);
        }
        return hits;
      });
      if (res.length) out.push(`${typeof size === 'string' ? size : W + 'x' + H} ${name} : ${res.join(' ; ')}`);
    }
    // Sécurité en quatre groupes (20 déc. 2026) : titres, courts quiz, 9 fiches ; chaque court quiz se termine
    const grp = await p.evaluate(() => {
      const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('theory');
      const r = { h: document.querySelectorAll('#theory .sec-grp-h').length, t: document.querySelectorAll('#theory .sec-thumb[data-slide]').length, q: [] };
      for (const g of [1, 2, 3, 4]) {
        document.querySelector(`#theory .sec-grp-quiz[data-grp="${g}"]`).click();
        r.q.push(a.quiz && a.quiz.qs ? a.quiz.qs.length : 0);
        a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('theory');
      }
      return r;
    });
    if (grp.h !== 4 || grp.t !== 9 || grp.q.some((n) => n < 1 || n > 4)) out.push(`${typeof size === 'string' ? size : W + 'x' + H} Sécurité en groupes : ${JSON.stringify(grp)}`);
    // Mode participant (tablette ou téléphone à la verticale) : un seul point visible, le dessin au-dessus du texte ;
    // à l'horizontale (format formateur), tous les points de la fiche restent visibles
    const part = await p.evaluate(() => {
      const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('theory'); a.showTheorySlide(1);
      const vis = () => [...document.querySelectorAll('#sec-slide .sec-text [data-pt]')].filter((e) => e.offsetParent !== null).map((e) => +e.dataset.pt);
      const fig = document.querySelector('#sec-slide .th-fig'), txt = document.querySelector('#sec-slide .sec-text');
      const r = { n: document.querySelectorAll('#sec-slide .sec-text [data-pt]').length, v0: vis(), above: !!fig && fig.getBoundingClientRect().bottom <= txt.getBoundingClientRect().top + 1 };
      a.theoryStep(1); r.v1 = vis(); return r;
    });
    const portrait = H > W && W <= 1000;
    if (portrait ? (part.v0.join() !== '0' || part.v1.join() !== '1' || !part.above) : part.v0.length !== part.n) out.push(`${typeof size === 'string' ? size : W + 'x' + H} mode participant : ${JSON.stringify(part)}`);
    await ctx.close();
  }
  console.log(out.length ? out.join('\n') : 'Aucun contact entre les panneaux.');
  if (errs.length) console.log('Erreurs JavaScript :', errs);
  await b.close();
  process.exit(out.length || errs.length ? 1 : 0);
})();
