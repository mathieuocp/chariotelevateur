// Parité de l'expérience (demande 260) : complète tools/parite/parite.mjs, qui lit le code.
// Ici, un navigateur ouvre chaque formation et mesure ce que voit le participant, page par page,
// sur plusieurs écrans et tailles de texte : menu (ordre, libellés, largeur, taille du texte),
// titres et paragraphes (taille réelle), cartes (nombre, largeur, hauteur, par rangée), défilement,
// débordement horizontal, boutons visibles. Une capture par page.
// Usage : node tools/parite/experience.cjs <dossier des quatre dépôts> <dossier de sortie> [formation]
// Sortie : <sortie>/<formation>.json et <sortie>/img/<formation>-<écran>-<page>.jpg
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(process.argv[2] || '..');
const OUT = path.resolve(process.argv[3] || 'tests/captures/parite-experience');
const ONLY = process.argv[4];
const FORMATIONS = [
  { id: 'chariotelevateur', key: 'chariot.settings' },
  { id: 'pontsroulants', key: 'pont-settings' },
  { id: 'chargeursurroues', key: 'chargeur-settings' },
  { id: 'camiongrue', key: 'camiongrue-settings' },
].filter((f) => !ONLY || f.id === ONLY);
const SCREENS = [
  ['1920x1080-100', { viewport: { width: 1920, height: 1080 } }, 1],
  ['1920x1080-150', { viewport: { width: 1920, height: 1080 } }, 1.5],
  ['1366x768-100', { viewport: { width: 1366, height: 768 } }, 1],
  ['1366x768-150', { viewport: { width: 1366, height: 768 } }, 1.5],
  ['ipad-portrait', { ...devices['iPad (gen 7)'], deviceScaleFactor: 1 }, 1],
  ['iphone-portrait', { ...devices['iPhone 13'], deviceScaleFactor: 1 }, 1],
  ['iphone-paysage', { ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }, 1],
];
fs.mkdirSync(path.join(OUT, 'img'), { recursive: true });

// mesures dans la page (taille réelle = taille CSS × zoom CSS cumulé)
function measure() {
  const vis = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none' && r.bottom > 0 && r.right > 0 && r.left < innerWidth; };
  const px = (e) => e ? +(parseFloat(getComputedStyle(e).fontSize) * (e.currentCSSZoom || 1)).toFixed(1) : null;
  const panel = document.querySelector('section.tab.active') || document.body;
  const nav = document.querySelector('#side-nav');
  const navBtns = [...document.querySelectorAll('#side-nav [data-tab]')];
  const navVisible = vis(nav);
  const firstVis = (sel, root = panel) => [...root.querySelectorAll(sel)].find((e) => vis(e) && e.textContent.trim().length > 2 && !e.closest('.hidden'));
  const h = firstVis('h1, h2');
  const p = firstVis('p');
  // cartes : éléments dont la classe contient card, vignette, tile ou th-fig (hors cartes imbriquées)
  const CS = '[class*="card"], [class*="vignette"], [class*="tile"], .level-pick, .sec-thumb, .ex-item, .quiz-opt';
  let cards = [...panel.querySelectorAll(CS)].filter((e) => vis(e) && !e.parentElement.closest(CS));
  const byClass = {};
  for (const c of cards) { const k = String(c.className).split(' ')[0]; (byClass[k] = byClass[k] || []).push(c.getBoundingClientRect()); }
  const cardGroups = Object.entries(byClass).map(([k, rs]) => {
    const tops = [...new Set(rs.map((r) => Math.round(r.top / 8)))];
    const w = rs.map((r) => r.width).sort((a, b) => a - b), hh = rs.map((r) => r.height).sort((a, b) => a - b);
    return { cls: k, n: rs.length, w: Math.round(w[w.length >> 1]), h: Math.round(hh[hh.length >> 1]), parRangee: Math.max(...tops.map((t) => rs.filter((r) => Math.round(r.top / 8) === t).length)) };
  }).sort((a, b) => b.n - a.n).slice(0, 4);
  // conteneur qui défile
  const anc = []; for (let e = panel; e; e = e.parentElement) anc.push(e);
  const sc = [...anc, ...panel.querySelectorAll('*')].find((e) => e && e.clientHeight > 100 && e.scrollHeight > e.clientHeight + 4 && (/(auto|scroll)/.test(getComputedStyle(e).overflowY) || e === document.scrollingElement));
  const btns = [...panel.querySelectorAll('button, a.btn, .primary')].filter(vis).map((b) => (b.getAttribute('aria-label') || b.textContent).trim().replace(/\s+/g, ' ').slice(0, 40)).filter(Boolean);
  const bottomBar = [...document.querySelectorAll('.m-tabbar, #phone-nav, .phone-nav, #bottom-nav, nav.bottom')].find(vis);
  const pr = panel.getBoundingClientRect();
  return {
    menu: navVisible ? { largeur: Math.round(nav.getBoundingClientRect().width), texte: px(navBtns.find(vis)), libelles: navBtns.map((b) => b.textContent.replace(/\s+/g, ' ').replace(/^\s*\d+\s*/, '').trim()) } : null,
    barreBas: bottomBar ? [...bottomBar.querySelectorAll('button, a')].filter(vis).map((b) => b.textContent.trim()) : null,
    titre: h ? { texte: h.textContent.trim().slice(0, 60), px: px(h), haut: Math.round(h.getBoundingClientRect().top), gauche: Math.round(h.getBoundingClientRect().left) } : null,
    // objectif sous le titre (ligne « Objectif : … » visible)
    objectif: (() => { const o = firstVis('p, .lead, .sec-obj'); const t = [...panel.querySelectorAll('p, .lead, div')].find((e) => vis(e) && /^\s*Objectif\s*:/.test(e.textContent)); return t ? t.textContent.trim().replace(/\s+/g, ' ').slice(0, 120) : null; })(),
    // marges du contenu : premier élément visible de la page (haut, gauche)
    marge: (() => { const e = [...panel.querySelectorAll('*')].find(vis); if (!e) return null; const r = e.getBoundingClientRect(); return { haut: Math.round(r.top), gauche: Math.round(r.left) }; })(),
    paragraphe: p ? px(p) : null,
    cartes: cardGroups,
    contenu: { gauche: Math.round(pr.left), largeur: Math.round(pr.width) },
    defile: sc ? +(sc.scrollHeight / sc.clientHeight).toFixed(2) : 1,
    debordeX: document.scrollingElement.scrollWidth > innerWidth + 2,
    boutons: [...new Set(btns)].slice(0, 14),
  };
}

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  for (const F of FORMATIONS) {
    const res = { id: F.id, version: JSON.parse(fs.readFileSync(path.join(ROOT, F.id, 'package.json'), 'utf8')).version, ecrans: {} };
    const url = 'file://' + path.join(ROOT, F.id, 'index.html');
    for (const [name, ctx, scale] of SCREENS) {
      const c = await b.newContext(ctx);
      await c.addInitScript(([key, scale]) => {
        const s = { look: 'nuit', lookChosen: true, narrSlides: false, narration: false, voixChosen: true };
        if (scale !== 1) s.scale = scale;
        localStorage.setItem(key, JSON.stringify(s));
      }, [F.key, scale]);
      const p = await c.newPage();
      const errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(url);
      await p.waitForFunction(() => window.app && window.app.selectTab, null, { timeout: 60000 });
      await p.waitForTimeout(1500);
      const tabs = await p.evaluate(() => [...document.querySelectorAll('#side-nav [data-tab]')].map((b) => [b.dataset.tab, b.textContent.replace(/\s+/g, ' ').replace(/^\s*\d+\s*/, '').trim()]));
      const pages = [];
      for (const [t, label] of tabs) {
        await p.evaluate((t) => { try { app.selectTab(t); } catch (e) { /* page indisponible */ } window.scrollTo(0, 0); }, t);
        await p.waitForTimeout(t === 'discover' ? 2500 : 900);
        const m = await p.evaluate(measure);
        const img = `${F.id}-${name}-${t}.jpg`;
        await p.screenshot({ path: path.join(OUT, 'img', img), type: 'jpeg', quality: 60 });
        pages.push({ tab: t, label, img, ...m });
      }
      res.ecrans[name] = { pages, erreurs: errs.slice(0, 3) };
      await c.close();
      console.log(F.id, name, pages.length, 'pages');
    }
    fs.writeFileSync(path.join(OUT, F.id + '.json'), JSON.stringify(res, null, 1));
  }
  await b.close();
})();
