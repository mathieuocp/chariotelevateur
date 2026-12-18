#!/usr/bin/env node
// Plein écran et application web (demande 284, les quatre formations ; module commun app/plein-ecran.js).
// 1. Manifeste : JSON valide, chemins relatifs, icônes présentes à la bonne taille ; balises du <head>.
// 2. iPhone émulé (sans API plein écran, comme Safari sur iPhone) : le bouton plein écran ouvre l'aide en images,
//    qui tient à l'écran (portrait et paysage), puis se ferme (bouton, Échap). Captures : --captures <dossier>.
// 3. Ordinateur : l'API reste utilisée (aucune aide). 4. Ouverte depuis l'écran d'accueil : bouton caché.
const path = require('path');
const fs = require('fs');
const { chromium, devices } = require('playwright');

const ROOT = path.join(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const i = process.argv.indexOf('--captures');
const OUT = i > 0 ? process.argv[i + 1] : path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });
let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

const pngSize = (f) => { const b = fs.readFileSync(f); return b.toString('ascii', 1, 4) === 'PNG' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null; };

// ---------- 1. manifeste ----------
let man = null;
try { man = JSON.parse(fs.readFileSync(path.join(ROOT, 'app.webmanifest'), 'utf8')); } catch (e) { fail('app.webmanifest : ' + e.message); }
if (man) {
  for (const k of ['name', 'short_name', 'start_url', 'scope', 'display', 'background_color', 'theme_color']) if (!man[k]) fail(`manifeste : « ${k} » manque`);
  if (/^(\/|https?:)/.test(man.start_url) || /^(\/|https?:)/.test(man.scope)) fail('manifeste : start_url et scope doivent être relatifs (site servi sous /<dépôt>/)');
  if (man.display !== 'fullscreen') fail('manifeste : display doit être « fullscreen »');
  const icons = man.icons || [];
  for (const s of [192, 512]) for (const pur of ['any', 'maskable']) if (!icons.some((c) => c.sizes === `${s}x${s}` && (c.purpose || 'any').split(' ').includes(pur))) fail(`manifeste : icône ${s} px « ${pur} » manque`);
  for (const c of icons) {
    if (/^(\/|https?:)/.test(c.src)) fail(`manifeste : chemin absolu ${c.src}`);
    const f = path.join(ROOT, c.src);
    if (!fs.existsSync(f)) { fail(`icône absente : ${c.src}`); continue; }
    const sz = pngSize(f);
    if (!sz || `${sz[0]}x${sz[1]}` !== c.sizes) fail(`icône ${c.src} : taille ${sz} ≠ ${c.sizes}`);
  }
  ok(`manifeste valide (${icons.length} icônes)`);
}
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const re of [/<link rel="manifest" href="app\.webmanifest">/, /<link rel="apple-touch-icon" href="([^"]+)">/, /name="apple-mobile-web-app-capable" content="yes"/,
  /name="mobile-web-app-capable" content="yes"/, /name="apple-mobile-web-app-status-bar-style"/, /name="apple-mobile-web-app-title" content="[^"]+"/,
  /name="theme-color" content="#[0-9a-f]{6}"/i, /<script src="app\/plein-ecran\.js" defer><\/script>/]) if (!re.test(html)) fail('index.html : balise absente ' + re);
const ati = /<link rel="apple-touch-icon" href="([^"]+)">/.exec(html);
if (ati) { const sz = fs.existsSync(path.join(ROOT, ati[1])) && pngSize(path.join(ROOT, ati[1])); if (!sz || sz[0] !== 180 || sz[1] !== 180) fail('apple-touch-icon : 180 × 180 px attendu'); }
ok('balises du <head>');

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const open = async (opt, init) => {
    const ctx = await b.newContext(opt);
    const p = await ctx.newPage();
    await p.addInitScript(() => localStorage.setItem('chariot.tourSeen', 'true'));
    if (init) await p.addInitScript(init);
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(URL);
    await p.waitForFunction(() => window.pleinEcran && document.querySelector('.fs-btn'), null, { timeout: 30000 });
    await p.waitForTimeout(600);
    return { ctx, p, errs };
  };
  // Safari sur iPhone : aucune API plein écran pour une page
  const sansApi = () => { for (const k of ['requestFullscreen', 'webkitRequestFullscreen']) { delete Element.prototype[k]; delete HTMLElement.prototype[k]; } };

  // ---------- 2. iPhone ----------
  for (const [tag, dev] of [['portrait', devices['iPhone 13']], ['paysage', devices['iPhone 13 landscape']]]) {
    const { ctx, p, errs } = await open(dev, sansApi);
    const st = await p.evaluate(() => ({ seul: pleinEcran.aideSeulement, poss: pleinEcran.possible, vis: !!document.querySelector('.fs-btn').offsetParent || getComputedStyle(document.querySelector('.fs-btn')).display !== 'none' }));
    if (!st.seul || !st.poss) fail(`iPhone ${tag} : l'aide devrait remplacer l'API (${JSON.stringify(st)})`);
    if (await p.$('#pe-aide')) fail(`iPhone ${tag} : l'aide s'est ouverte toute seule`);
    await p.evaluate(() => document.querySelector('.fs-btn').click());
    await p.waitForTimeout(300);
    const m = await p.evaluate(() => {
      const a = document.querySelector('#pe-aide'), bx = a && a.querySelector('.pe-box');
      if (!a || a.hidden || !bx) return null;
      const r = bx.getBoundingClientRect();
      return { r: [r.left, r.top, r.right, r.bottom], vw: innerWidth, vh: innerHeight, scroll: bx.scrollHeight - bx.clientHeight, imgs: a.querySelectorAll('li svg').length,
        icon: !!a.querySelector('image'), focus: document.activeElement && document.activeElement.hasAttribute('data-pe-fermer'),
        small: Math.min(...[...a.querySelectorAll('li p')].map((e) => parseFloat(getComputedStyle(e).fontSize))) };
    });
    if (!m) { fail(`iPhone ${tag} : le bouton plein écran n'ouvre pas l'aide`); await ctx.close(); continue; }
    await p.screenshot({ path: path.join(OUT, `plein-ecran-iphone-${tag}.png`) });
    if (m.r[0] < 0 || m.r[1] < 0 || m.r[2] > m.vw + 0.5 || m.r[3] > m.vh + 0.5) fail(`iPhone ${tag} : l'aide dépasse l'écran ${JSON.stringify(m)}`);
    if (m.scroll > 2) fail(`iPhone ${tag} : l'aide défile (${m.scroll} px de trop)`);
    if (m.imgs !== 3 || !m.icon) fail(`iPhone ${tag} : 3 dessins et l'icône de la formation attendus`);
    if (!m.focus) fail(`iPhone ${tag} : le bouton Fermer n'a pas le focus`);
    if (m.small < 13) fail(`iPhone ${tag} : texte trop petit (${m.small} px)`);
    await p.click('#pe-aide [data-pe-fermer]');
    if (!(await p.evaluate(() => document.querySelector('#pe-aide').hidden))) fail(`iPhone ${tag} : Fermer ne ferme pas l'aide`);
    await p.evaluate(() => document.querySelector('.fs-btn').click());
    await p.keyboard.press('Escape');
    if (!(await p.evaluate(() => document.querySelector('#pe-aide').hidden))) fail(`iPhone ${tag} : Échap ne ferme pas l'aide`);
    // feuille « Options » du téléphone : la ligne « Plein écran » ouvre l'aide (le bouton .fs-btn y est caché)
    await p.evaluate(() => { const t = document.querySelector('#m-tabbar [data-tb="more"]') || document.querySelector('#ab-more'); if (t) t.click(); });
    await p.waitForTimeout(400);
    const rw = await p.evaluate(() => { const r = document.querySelector('#m-sheet .pe-row'); if (!r) return null; const b = r.getBoundingClientRect(); return { w: b.width, h: b.height }; });
    if (!rw || rw.w < 100 || rw.h < 40) fail(`iPhone ${tag} : ligne « Plein écran » absente de la feuille Options ${JSON.stringify(rw)}`);
    else {
      await p.click('#m-sheet .pe-row');
      await p.waitForTimeout(300);
      const af = await p.evaluate(() => ({ aide: !document.querySelector('#pe-aide').hidden, sheet: document.body.classList.contains('sheet-open') }));
      if (!af.aide || af.sheet) fail(`iPhone ${tag} : la ligne « Plein écran » doit fermer Options et ouvrir l'aide ${JSON.stringify(af)}`);
      await p.click('#pe-aide [data-pe-fermer]');
      ok(`iPhone ${tag} : ligne « Plein écran » dans Options`);
    }
    if (errs.length) fail(`iPhone ${tag} : erreurs ${errs.join(' | ')}`);
    ok(`iPhone ${tag} : aide en images (${Math.round(m.r[2] - m.r[0])} × ${Math.round(m.r[3] - m.r[1])} px), fermeture`);
    await ctx.close();
  }

  // ---------- 3. ordinateur : API plein écran ----------
  {
    const { ctx, p, errs } = await open({ viewport: { width: 1366, height: 768 } });
    const st = await p.evaluate(async () => {
      let called = 0; const real = document.documentElement.requestFullscreen;
      document.documentElement.requestFullscreen = function () { called++; return Promise.resolve(); };
      document.querySelector('.fs-btn').click();
      await new Promise((r) => setTimeout(r, 200));
      document.documentElement.requestFullscreen = real;
      return { called, aide: !!document.querySelector('#pe-aide'), seul: pleinEcran.aideSeulement, poss: pleinEcran.possible };
    });
    if (st.called !== 1 || st.aide || st.seul || !st.poss) fail(`ordinateur : l'API plein écran devrait être appelée ${JSON.stringify(st)}`);
    if (errs.length) fail(`ordinateur : erreurs ${errs.join(' | ')}`);
    ok('ordinateur : bouton plein écran → API');
    await ctx.close();
  }

  // ---------- 4. ouverte depuis l'écran d'accueil ----------
  {
    const { ctx, p, errs } = await open(devices['iPhone 13 landscape'], () => { Object.defineProperty(navigator, 'standalone', { get: () => true }); for (const k of ['requestFullscreen', 'webkitRequestFullscreen']) { delete Element.prototype[k]; } });
    const st = await p.evaluate(() => ({ app: pleinEcran.app, actif: pleinEcran.actif, cls: document.documentElement.classList.contains('pe-app'),
      hidden: [...document.querySelectorAll('.fs-btn, .pe-row')].every((x) => getComputedStyle(x).display === 'none') }));
    if (!st.app || !st.actif || !st.cls || !st.hidden) fail(`mode application : bouton plein écran à cacher ${JSON.stringify(st)}`);
    await p.evaluate(() => pleinEcran.basculer());
    if (await p.$('#pe-aide')) fail('mode application : aucune aide attendue');
    if (errs.length) fail(`mode application : erreurs ${errs.join(' | ')}`);
    ok('écran d\'accueil : bouton plein écran caché');
    await ctx.close();
  }
  await b.close();
  if (fails) { console.error(`\n${fails} échec(s)`); process.exit(1); }
  console.log('\nPlein écran : tout est conforme.');
})().catch((e) => { console.error(e); process.exit(1); });
