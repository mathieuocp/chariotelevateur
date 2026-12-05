// Correcteur de mise en page : détecte, dans les pages du menu et les fenêtres (inspection, quiz…),
//  1) les éléments frères qui se chevauchent (cartes, boutons, vignettes) ;
//  2) les boutons ou titres dont le texte dépasse de leur boîte (texte coupé ou qui déborde) ;
//  3) les boutons qui sortent de leur carte ;
//  4) le défilement horizontal d'une fenêtre ou d'une page.
// Tailles : petite fenêtre de navigateur (1261×632), portable, téléviseur, iPad à la verticale.
// Usage : npm run build, puis npm run test:debordements.
const { chromium, devices } = require('playwright');
const SIZES = [[1261, 632], [1366, 768], [1920, 1080], 'iPad (gen 7)'];

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const out = [], errs = [];
  for (const size of SIZES) {
    const ctx = typeof size === 'string' ? await b.newContext({ ...devices[size], deviceScaleFactor: 1 }) : await b.newContext({ viewport: { width: size[0], height: size[1] } });
    const label = typeof size === 'string' ? size : `${size[0]}x${size[1]}`;
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('file://' + process.cwd() + '/index.html', { timeout: 180000 }); await p.waitForTimeout(1000);
    const menu = (tab) => p.evaluate((tab) => { const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab(tab); }, tab);
    const pages = {
      accueil: () => menu('home'),
      'sécurité': () => menu('theory'),
      'démonstrations': () => menu('demo'),
      'révision': () => menu('synth'),
      conduite: () => menu('ex'),
      outils: () => menu('help'),
      'quiz': () => p.evaluate(() => { const a = window.app; a.selectTab('synth'); document.querySelector('#tab-synth [data-act="quiz-review"]').click(); }),
      'inspection 1': () => p.evaluate(() => { const a = window.app; document.querySelector('#qz-close')?.click(); a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('ex'); a.settings.inspection = true; document.querySelector('[data-ex="0"]').click(); }),
      'inspection 2': () => p.evaluate(() => document.querySelector('#insp-submit').click()),
      'inspection 3': () => p.evaluate(() => { document.querySelectorAll('#inspection .choice button:first-child').forEach((x) => x.click()); document.querySelector('#insp-submit').click(); }),
      'inspection 4': () => p.evaluate(() => { document.querySelectorAll('#inspection .choice button:first-child').forEach((x) => x.click()); document.querySelector('#insp-submit').click(); }),
    };
    for (const [name, go] of Object.entries(pages)) {
      try { await go(); } catch (e) { out.push(`${label} ${name} : impossible d'ouvrir la page (${e.message.split('\n')[0]})`); continue; }
      await p.waitForTimeout(600);
      const hits = await p.evaluate(() => {
        const vis = (e) => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none' && e.offsetParent !== null; };
        const name = (e) => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.classList[0] ? '.' + e.classList[0] : '')) + (e.textContent.trim() ? ` « ${e.textContent.trim().replace(/\s+/g, ' ').slice(0, 28)} »` : '');
        // la fenêtre ouverte (modale) a priorité ; sinon la page active du menu
        const modal = [...document.querySelectorAll('.modal')].filter(vis).pop();
        const root = modal || document.querySelector('#menu .tab.active');
        if (!root) return [];
        const r = [];
        // 4) défilement horizontal
        for (const e of [root, modal && modal.parentElement, document.querySelector('.menu-main')].filter(Boolean)) {
          if (vis(e) && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'hidden') r.push(`défilement horizontal dans ${name(e).split(' ')[0]} (${e.scrollWidth - e.clientWidth} px)`);
        }
        // 1) éléments frères qui se chevauchent
        const items = [...root.querySelectorAll('button, .card, .ic, .sec-thumb, .gold, .vcard, .path li, .choice')].filter(vis);
        const groups = new Map();
        for (const e of items) { const k = e.parentElement; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(e); }
        for (const g of groups.values()) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
          const A = g[i].getBoundingClientRect(), B = g[j].getBoundingClientRect();
          const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left), oy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
          if (ox > 2 && oy > 2) r.push(`chevauchement : ${name(g[i])} ↔ ${name(g[j])}`);
        }
        // 2) texte qui dépasse de sa boîte ; 3) bouton qui sort de sa carte
        for (const e of root.querySelectorAll('button, h1, h2, h3, .ic-face > b, .p-step')) {
          if (!vis(e)) continue;
          if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'auto') r.push(`texte qui dépasse : ${name(e)} (${e.scrollWidth - e.clientWidth} px)`);
          const card = e.tagName === 'BUTTON' && e.parentElement.closest('.ic, .card, .gold, .vcard');
          if (card && vis(card)) { const c = card.getBoundingClientRect(), x = e.getBoundingClientRect(); if (x.right > c.right + 2 || x.left < c.left - 2) r.push(`bouton hors de sa carte : ${name(e)}`); }
        }
        return [...new Set(r)].slice(0, 8);
      });
      if (hits.length) out.push(`${label} ${name} : ${hits.join(' ; ')}`);
    }
    await ctx.close();
  }
  console.log(out.length ? out.join('\n') : 'Aucun débordement ni chevauchement dans les pages et les fenêtres.');
  if (errs.length) console.log('Erreurs JavaScript :', errs.slice(0, 5));
  await b.close();
  process.exit(out.length || errs.length ? 1 : 0);
})();
