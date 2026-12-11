// Audit mobile : chaque page du simulateur sur téléphone (iPhone 13), en portrait et en paysage.
// Vérifie qu'aucun élément ne dépasse de l'écran à l'horizontale, que rien ne défile de côté (page, zones qui
// défilent) et qu'il n'y a pas d'erreur JavaScript ;
// enregistre une capture de chaque page (dossier en argument, par défaut tests/captures).
// Usage : npm run build, puis npm run test:mobile (nécessite Playwright et Chromium).
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const out = path.resolve(process.argv[2] || path.join(__dirname, 'captures'));
fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const report = [];
  let fail = 0;
  for (const [name, dev] of [['portrait', devices['iPhone 13']], ['paysage', devices['iPhone 13 landscape']]]) {
    const c = await b.newContext({ ...dev, deviceScaleFactor: 1 });
    const p = await c.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url, { timeout: 180000 });
    await p.waitForTimeout(1200);
    const pages = {
      accueil: () => p.evaluate(() => window.app.selectTab('home')),
      securite: () => p.evaluate(() => { window.app.selectTab('theory'); window.app.showTheorySlide(2); }),
      chariot: () => p.evaluate(() => window.app.selectTab('discover')),
      chariotPiece: () => p.evaluate(() => { window.app.explorer.step(1); }),
      demos: () => p.evaluate(() => { window.app.explorer.exit('demo'); }),
      demoFilm: () => p.evaluate(() => { document.querySelector('[data-demo="1"]').click(); }),
      demoFin: () => p.evaluate(() => { const a = window.app; a.endDemo(); }),
      quizListe: () => p.evaluate(() => { const a = window.app; a.quitDemo(); a.selectTab('synth'); }),
      quiz: () => p.evaluate(() => { document.querySelector('#tab-synth [data-act="quiz-review"]').click(); }),
      synthese: () => p.evaluate(() => { const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('synth'); }),
      conduiteListe: () => p.evaluate(() => window.app.selectTab('ex')),
      fiche: () => p.evaluate(() => { window.app.settings.inspection = true; document.querySelector(`[data-ex="${window.app.EXERCISES.findIndex((e) => e.id === 'gerbage')}"]`).click(); }),
      inspection: () => p.evaluate(() => { const s = document.querySelector('#insp-submit'); if (s) s.click(); }),
      conduite: () => p.evaluate(() => { const a = window.app; a.settings.inspection = false; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('ex'); document.querySelector(`[data-ex="${a.EXERCISES.findIndex((e) => e.id === 'gerbage')}"]`).click(); document.querySelector('#brief-go').click(); }),
      procedure: () => p.evaluate(() => { const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('synth'); document.querySelector('[data-proc="0"]').click(); }),
      outils: () => p.evaluate(() => { const a = window.app; a.closeProcedure(); a.selectTab('help'); }),
      menuSections: () => p.evaluate(() => { window.app.selectTab('home'); document.querySelector('#m-tabbar [data-tb="cours"]').click(); }),
      options: () => p.evaluate(() => { document.querySelector('[data-nav-close]').click(); document.querySelector('#m-tabbar [data-tb="more"]').click(); }),
    };
    for (const [k, go] of Object.entries(pages)) {
      try { await go(); } catch (e) { report.push(`${name} ${k} : ERREUR ${e.message.split('\n')[0]}`); fail++; continue; }
      await p.waitForTimeout(700);
      const info = await p.evaluate(() => {
        const W = window.innerWidth;
        // conduite en portrait : l'avis « Tournez votre appareil » couvre l'écran, rien d'autre à vérifier
        const rh = document.querySelector('#rotate-hint');
        if (rh && getComputedStyle(rh).display !== 'none') return { wide: [], pan: [], covered: true };
        const wide = [];
        // défilement de côté (iPhone : la page « glisse » à l'horizontale) : la page, ou une zone qui défile,
        // est plus large que l'écran. Seules les bandes de vignettes prévues pour ça défilent à l'horizontale.
        const pan = [];
        const se = document.scrollingElement;
        if (se.scrollWidth > W + 1) pan.push(`page(${se.scrollWidth}>${W})`);
        for (const el of document.querySelectorAll('body *')) {
          if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || el.closest('.sec-strip, [data-hscroll]')) continue;
          const scroller = /(auto|scroll)/.test(cs.overflowX) || el.classList.contains('menu-main') || el.classList.contains('screen');
          if (scroller && el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) pan.push(`${el.id ? '#' + el.id : '.' + String(el.className).split(' ')[0]}(${el.scrollWidth}>${el.clientWidth})`);
        }
        for (const el of document.querySelectorAll('body *')) {
          if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
          if (getComputedStyle(el).visibility === 'hidden') continue;
          const r = el.getBoundingClientRect();
          if (r.width < 4 || r.height < 4) continue;
          if (r.right > W + 2 || r.left < -2) {
            // ignore ce qui est dans un conteneur qui défile ou masque à l'horizontale (vignettes)
            let q = el.parentElement, clipped = false;
            while (q) { const cs = getComputedStyle(q); if (/(auto|scroll|hidden)/.test(cs.overflowX) && q.scrollWidth > q.clientWidth + 2) { clipped = true; break; } q = q.parentElement; }
            if (!clipped) wide.push((el.id ? '#' + el.id : el.className ? '.' + String(el.className).split(' ')[0] : el.tagName) + `[${Math.round(r.left)}..${Math.round(r.right)}]`);
          }
        }
        return { wide: [...new Set(wide)].slice(0, 6), pan: [...new Set(pan)].slice(0, 6) };
      });
      if (info.pan && info.pan.length) { fail++; report.push(`${name} ${k} : DÉFILE DE CÔTÉ ${info.pan.join(' ')}`); }
      if (info.wide.length) { fail++; report.push(`${name} ${k} : DÉPASSE ${info.wide.join(' ')}`); }
      else report.push(`${name} ${k} : ok${info.covered ? ' (avis de rotation)' : ''}`);
      await p.screenshot({ path: path.join(out, `${name}-${k}.png`) });
    }
    if (errs.length) { fail++; report.push(`${name} erreurs JavaScript : ${errs.slice(0, 3).join(' | ')}`); }
    await c.close();
  }
  console.log(report.join('\n'));
  console.log(fail ? `\n${fail} problème(s) — captures : ${out}` : `\nAucun problème — captures : ${out}`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
