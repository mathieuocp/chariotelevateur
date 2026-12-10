// Commande de la narration : toujours au même endroit, quelle que soit la page.
// Pour chaque appareil (poste de travail, téléviseur, iPad, iPhone portrait et paysage) et chaque type de page
// (accueil, section Sécurité, vue 3D du chariot, quiz, procédure), on simule une voix qui parle et on vérifie :
// - un seul groupe de boutons visible (#nc-inline), aucune barre flottante en bas (#narr-ctl) ;
// - ordinateur, iPad, téléviseur : dans le bloc d'outils en bas du menu de gauche (#nav-tools), entièrement visible ;
//   téléphone : dans la barre d'application, en haut à droite ;
// - la position verticale est la même sur toutes les pages (écart ≤ 12 px) ;
// - le groupe ne chevauche pas un panneau (pièces du chariot, procédure).
// Usage : npm run build, puis npm run test:narration (nécessite Playwright et Chromium).
const path = require('path');
const { chromium, devices } = require('playwright');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
const SIZES = process.env.SIZES ? JSON.parse(process.env.SIZES) : [[1366, 768], [1920, 1080], 'iPad (gen 7) landscape', 'iPad (gen 7)', 'iPhone 13', 'iPhone 13 landscape', 'iPhone 15 Pro Max landscape'];

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const out = [];
  let fail = 0;
  for (const size of SIZES) {
    const ctx = typeof size === 'string' ? await b.newContext({ ...devices[size], deviceScaleFactor: 1 }) : await b.newContext({ viewport: { width: size[0], height: size[1] } });
    const name = typeof size === 'string' ? size : size.join('x');
    // polices en ligne : pas nécessaires au test (et la page charge plus vite sans réseau)
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url, { timeout: 180000 });
    await p.waitForTimeout(1000);
    const talk = () => p.evaluate(() => { const a = window.app; a.narrator.current = { t: 'essai' }; a.narrator.paused = false; a.syncNarrCtl(); });
    const pages = {
      accueil: () => p.evaluate(() => window.app.selectTab('home')),
      securite: () => p.evaluate(() => window.app.selectTab('theory')),
      chariot: () => p.evaluate(() => window.app.selectTab('discover')),
      quiz: () => p.evaluate(() => { const a = window.app; a.explorer.exit('synth'); document.querySelector('#tab-synth [data-act="quiz-review"]').click(); }),
      procedure: () => p.evaluate(() => { const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('synth'); document.querySelector('[data-proc="0"]').click(); }),
    };
    const tops = [];
    for (const [k, go] of Object.entries(pages)) {
      await go();
      await p.waitForTimeout(500);
      await talk();
      await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const W = innerWidth, H = innerHeight;
        const vis = (e) => { if (!e) return false; const cs = getComputedStyle(e), q = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && q.width > 2 && q.height > 2; };
        const inl = document.querySelector('#nc-inline');
        const pill = document.querySelector('#narr-ctl');
        const res = { problems: [] };
        if (vis(pill)) res.problems.push('barre flottante #narr-ctl visible');
        if (!vis(inl)) { res.problems.push('commande #nc-inline absente'); return res; }
        const q = inl.getBoundingClientRect();
        res.top = Math.round(q.top);
        if (q.right > W + 1 || q.left < -1 || q.bottom > H + 1 || q.top < -1) res.problems.push('dépasse de l\'écran');
        if (document.body.classList.contains('phone-ui')) {
          if (q.top > 90) res.problems.push(`trop bas (haut = ${Math.round(q.top)} px)`);
          if (q.right < W * 0.5) res.problems.push(`pas à droite (droite = ${Math.round(q.right)} / ${W})`);
          if (!inl.closest('#side-nav')) res.problems.push('pas dans la barre d\'application');
        } else if (!inl.closest('#nav-tools')) res.problems.push('pas dans le bloc d\'outils du menu de gauche');
        for (const s of ['#xp-right', '#proc .proc-panel', '#quiz .modal']) {
          const e = document.querySelector(s);
          if (!vis(e) || e.offsetParent === null && getComputedStyle(e).position !== 'fixed') continue;
          const o = e.getBoundingClientRect();
          if (q.left < o.right && o.left < q.right && q.top < o.bottom && o.top < q.bottom) res.problems.push(`chevauche ${s}`);
        }
        return res;
      });
      if (r.top != null) tops.push([k, r.top]);
      if (r.problems.length) { fail++; out.push(`${name} ${k} : ${r.problems.join(' ; ')}`); }
    }
    const ys = tops.map((t) => t[1]);
    if (ys.length > 1 && Math.max(...ys) - Math.min(...ys) > 12) { fail++; out.push(`${name} : position verticale différente selon la page (${tops.map((t) => t.join(' ')).join(', ')})`); }
    if (errs.length) { fail++; out.push(`${name} erreurs JavaScript : ${errs.slice(0, 2).join(' | ')}`); }
    await ctx.close();
  }
  console.log(out.length ? out.join('\n') : 'Commande de la narration : même place sur toutes les pages.');
  await b.close();
  process.exit(fail ? 1 : 0);
})();
