// Démonstrations et narration (demande 282, les quatre formations).
// (a) Démonstration d'une mission (pilote automatique) avec une voix lente simulée : la fenêtre « Démonstration terminée »
//     ne s'ouvre pas tant que la dernière phrase n'est pas finie ; aucune phrase n'est coupée.
// (b) Aucun arrêt de la voix (stop) pendant qu'elle parle sans action du participant (Continuer, Arrêter).
// (c) Téléphone, tablette, ordinateur : aucune carte sur la scène ; la phrase dite s'écrit dans « À faire maintenant »
//     (#hud-steps, titre « Démonstration », petit bouton Arrêter), panneau entièrement dans l'écran, hors du centre de la scène.
//     Captures : CAPTURES (variable d'environnement) ou tests/captures/demo-voix/.
// (d) Continuer ne fait pas reculer le temps de la démonstration (ni le plan du pilote).
// (e) Film de la section Prévention, même voix lente : la fin (écran « À retenir ») attend la fin de la phrase, aucune coupure.
// (f) Gros plans des films (demande 283) : chaque élément à observer (arrêt sur image, bon geste) a son plan, en place à la
//     lecture ; aucune phrase coupée dans les six films ; reprise courte, arrêts sans temps mort.
// Temps virtuel : performance.now et l'horloge de la 3D sont remplacés ; la boucle d'images est arrêtée et chaque image
// est calculée par le test (rendu 3D retiré pour aller vite). La voix simulée dit 10 caractères par seconde (lente).
// Usage : npm run build, puis node tests/demo-narration.js (Playwright et Chromium).
const path = require('path');
const { chromium, devices } = require('playwright');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

// installé dans la page : temps virtuel, voix lente, journal des arrêts de la voix
const SETUP = () => {
  const a = window.app;
  a.ensure3D();
  // arrêter la boucle d'images (elle s'arrête d'elle-même en RV), puis remettre l'objet RV
  const vr = a.vr; a.vr = { active: true };
  return new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(() => {
    a.vr = vr;
    let vt = 1000;
    const T = window.__T = { log: [], cut: [], user: false, step: 1 / 30 };
    performance.now = () => vt;
    a.clock.getDelta = () => T.step;
    a.renderer.render = () => {};
    const N = a.narrator;
    N.enabled = true;
    N.prepare = () => {};
    N.start = function (t) {
      const token = {};
      this.current = token; this.paused = false;
      this.fakeEnd = vt + t.length * 100;   // 10 caractères par seconde
      T.log.push({ t, at: vt, end: this.fakeEnd });
      this.changed();
    };
    const stop0 = N.stop.bind(N);
    N.stop = function () {
      if (this.current) {
        const cur = T.log[T.log.length - 1];
        if (!T.user) T.cut.push({ t: cur && cur.t, at: vt, mode: a.mode, stack: new Error().stack.split('\n').slice(2, 5).join(' | ') });
        if (cur) cur.cutAt = vt;
      }
      stop0();
    };
    N.pause = function () { this.paused = true; };
    N.resume = function () { this.paused = false; };
    // une image : la voix simulée avance (fin de phrase → suite de la file), puis l'application
    T.tick = () => {
      vt += T.step * 1000;
      if (N.current && !N.paused && vt >= N.fakeEnd) {
        const cur = T.log[T.log.length - 1];
        if (cur) cur.doneAt = vt;
        N.current = null;
        if (N.pending.length) { const n = N.pending.shift(); N.list = [n]; N.idx = 0; N.start(n); } else if (N.idx >= 0 && N.idx < N.list.length - 1) { N.idx++; N.start(N.list[N.idx]); } else N.changed();
      }
      a.frame();
    };
    T.now = () => vt;
    res();
  })));
};

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const fails = [];
  const notes = [];

  // ---------------------------------------------------------------- (a), (b), (d) : démonstration d'une mission
  {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url, { timeout: 180000 });
    await p.waitForFunction(() => window.app, null, { timeout: 120000 });
    await p.evaluate(SETUP);
    const r = await p.evaluate(() => {
      const a = window.app, T = window.__T;
      a.settings.sound = true;
      a.startMissionDemo();
      const out = { back: [], planBack: [], endOpenWhileSpeaking: false, frames: 0, ended: false, continued: 0 };
      let lastT = a.fl.time, lastI = a.auto ? a.auto.i : -1, caps = 0;
      const endEl = () => document.querySelector('#auto-end');
      for (let f = 0; f < 60 * 30 * 6; f++) {   // au plus 6 min de temps virtuel
        // (d) Continuer à la 3e légende, pendant que la voix parle
        const shown = !!a.autoSayOn;
        if (shown && a.auto && a.auto.shown && a.auto.a && a.auto.a.cap && a.auto.capSeen !== a.auto.i) {
          a.auto.capSeen = a.auto.i; caps++;
          if (caps === 3 && a.narrator.current) {
            const t0 = a.fl.time, i0 = a.auto.i;
            T.user = true; document.querySelector('#auto-go').click(); T.user = false;
            out.continued++;
            for (let k = 0; k < 10; k++) { T.tick(); if (a.fl.time < t0 - 1e-9) out.back.push('après Continuer'); }
            if (a.auto && a.auto.i < i0) out.planBack.push(`plan ${i0} → ${a.auto.i}`);
          }
        }
        T.tick();
        out.frames++;
        if (a.fl.time < lastT - 1e-9) out.back.push(`t ${lastT.toFixed(2)} → ${a.fl.time.toFixed(2)}`);
        lastT = a.fl.time;
        if (a.auto) { if (a.auto.i < lastI) out.planBack.push(`plan ${lastI} → ${a.auto.i}`); lastI = a.auto.i; }
        const e = endEl();
        if (e && !e.classList.contains('hidden')) {
          out.ended = true;
          // la dernière phrase de la démonstration (avant « Démonstration terminée. ») est-elle finie ?
          const said = T.log.filter((x) => !/^Démonstration terminée/.test(x.t));
          const last = said[said.length - 1];
          out.last = last && { t: last.t.slice(0, 60), done: !!last.doneAt, cut: !!last.cutAt };
          out.endOpenWhileSpeaking = !!(last && !last.doneAt);
          break;
        }
      }
      out.sentences = T.log.length;
      out.cut = T.cut;
      return out;
    });
    if (!r.ended) fails.push(`mission : la fenêtre « Démonstration terminée » ne s'ouvre pas (${r.frames} images)`);
    if (r.endOpenWhileSpeaking) fails.push(`mission : fenêtre de fin ouverte pendant la dernière phrase (${JSON.stringify(r.last)})`);
    if (r.cut.length) fails.push(`mission : voix coupée sans action du participant : ${r.cut.map((c) => `« ${(c.t || '').slice(0, 50)} » (${c.stack})`).join(' ; ')}`);
    if (r.back.length) fails.push(`mission : le temps recule (${r.back.slice(0, 3).join(', ')})`);
    if (r.planBack.length) fails.push(`mission : le plan du pilote recule (${r.planBack.slice(0, 3).join(', ')})`);
    if (!r.continued) fails.push('mission : Continuer n\'a pas pu être essayé (aucune 3e légende avec voix)');
    if (errs.length) fails.push(`mission : erreurs JavaScript : ${errs.slice(0, 2).join(' | ')}`);
    notes.push(`mission : ${r.sentences} phrases, ${r.frames} images, Continuer essayé ${r.continued} fois`);
    await ctx.close();
  }

  // ---------------------------------------------------------------- (e) : film de la section Prévention
  {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url, { timeout: 180000 });
    await p.waitForFunction(() => window.app, null, { timeout: 120000 });
    await p.evaluate(SETUP);
    const r = await p.evaluate(() => {
      const a = window.app, T = window.__T;
      a.settings.narration = true; a.settings.narrSlides = true;
      a.openDemoPage();
      T.user = true; a.setDemoPaused(false); T.user = false;   // « Lancer » : action du participant
      const out = { frames: 0, ended: false };
      for (let f = 0; f < 60 * 30 * 6; f++) {
        T.tick(); out.frames++;
        if (a.mode === 'demo-end') {
          out.ended = true;
          const last = T.log[T.log.length - 1];
          out.last = last && { t: last.t.slice(0, 60), done: !!last.doneAt };
          out.endWhileSpeaking = !!(last && !last.doneAt);
          break;
        }
      }
      out.sentences = T.log.length;
      out.cut = T.cut;
      return out;
    });
    if (!r.ended) fails.push(`film : l'écran de fin ne s'ouvre pas (${r.frames} images)`);
    if (r.endWhileSpeaking) fails.push(`film : écran de fin ouvert pendant la dernière phrase (${JSON.stringify(r.last)})`);
    if (r.cut.length) fails.push(`film : voix coupée sans action du participant : ${r.cut.map((c) => `« ${(c.t || '').slice(0, 50)} » (${c.stack})`).join(' ; ')}`);
    if (errs.length) fails.push(`film : erreurs JavaScript : ${errs.slice(0, 2).join(' | ')}`);
    notes.push(`film : ${r.sentences} phrases, ${r.frames} images`);
    await ctx.close();
  }

  // ---------------------------------------------------------------- (f) : gros plans des films (demande 283)
  // Pour chaque film : chaque arrêt sur image (sauf la conséquence) a son plan (stop.shot : gros plan ou 'large') ou un
  // instrument (vitesse, plaque, Équilibre) ; chaque légende de la bonne version a son plan (seg.shot). En lecture (voix
  // lente) : chaque gros plan est vraiment en place pendant son arrêt ou son segment ; aucune phrase coupée ; reprise
  // courte (fenêtre de 5 s au plus, sans ralenti) ; un arrêt ne dure pas plus de 1,2 s après la fin de sa phrase.
  {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url, { timeout: 180000 });
    await p.waitForFunction(() => window.app, null, { timeout: 120000 });
    await p.evaluate(SETUP);
    const r = await p.evaluate(() => {
      const a = window.app, T = window.__T, UI = new Set(['speed', 'plate', 'equilibre']);
      a.settings.narration = true; a.settings.narrSlides = true;
      const out = { fails: [], films: [] };
      for (const d of a.DEMOS) {
        const F = (m) => out.fails.push(`${d.id} : ${m}`);
        // plans prévus (données)
        for (const s of d.stops || []) if (s.kind !== 'consequence' && !s.shot && !UI.has(s.target)) F(`arrêt sans plan : « ${s.say} »`);
        const good = d.phases.find((ph) => ph.kind === 'good');
        for (const sg of good.segments) if (sg.cap && !sg.intro && !sg.shot) F(`bon geste sans plan : « ${sg.cap} »`);
        if (d.reprise && (d.reprise.a - d.reprise.de > 5 || (d.reprise.vitesse && d.reprise.vitesse < 1))) F(`reprise trop longue ou ralentie (${d.reprise.de} → ${d.reprise.a} s)`);
        // lecture
        const want = new Map();   // plan attendu → vu en place
        for (const s of d.stops || []) if (s.shot && typeof s.shot === 'object') want.set(s.shot, false);
        for (const ph of d.phases) for (const sg of ph.segments) if (sg.shot && typeof sg.shot === 'object') want.set(sg.shot, false);
        T.log.length = 0; T.cut.length = 0;
        a.startDemo(d);
        let ended = false, lastHold = null, longHold = [];
        for (let f = 0; f < 60 * 30 * 4; f++) {
          T.tick();
          if (a.mode === 'demo-end') { ended = true; break; }
          if (a.demoShotOn) {
            const h = a.demoHold, sg = a.demoPhase.segments[a.segIdx];
            const pl = h && h.stop ? h.stop.shot : sg && sg.shot;
            if (pl && want.has(pl)) want.set(pl, true);
          }
          const h = a.demoHold;
          if (lastHold && lastHold !== h && lastHold.stop && lastHold.quiet > 1.25) longHold.push(`« ${lastHold.stop.say.slice(0, 40)} » ${lastHold.quiet.toFixed(1)} s`);
          lastHold = h;
        }
        if (!ended) F('l\'écran de fin ne s\'ouvre pas');
        const last = T.log[T.log.length - 1];
        if (ended && last && !last.doneAt) F('écran de fin ouvert pendant la dernière phrase');
        if (T.cut.length) F(`voix coupée : ${T.cut.map((c) => `« ${(c.t || '').slice(0, 40)} »`).join(' ; ')}`);
        for (const [pl, ok] of want) if (!ok) F(`gros plan jamais en place (${[...(d.stops || []).filter((s) => s.shot === pl).map((s) => s.say), ...d.phases.flatMap((ph) => ph.segments.filter((sg) => sg.shot === pl).map((sg) => sg.cap))].join(' / ').slice(0, 70)})`);
        if (longHold.length) F(`arrêt sur image trop long après la phrase : ${longHold.join(' ; ')}`);
        out.films.push(`${d.id} : ${want.size} gros plans, ${T.log.length} phrases`);
        a.quitDemo();
      }
      return out;
    });
    fails.push(...r.fails.map((m) => 'film ' + m));
    if (errs.length) fails.push(`films : erreurs JavaScript : ${errs.slice(0, 2).join(' | ')}`);
    notes.push(...r.films);
    await ctx.close();
  }

  // ---------------------------------------------------------------- (c) : légende sur téléphone, tablette et ordinateur
  const fs = require('fs');
  const capDir = process.env.CAPTURES || path.resolve(__dirname, 'captures', 'demo-voix');
  fs.mkdirSync(capDir, { recursive: true });
  for (const [name, dev] of [['iPhone paysage 844×390', { ...devices['iPhone 13 landscape'], viewport: { width: 844, height: 390 } }], ['iPhone 13 paysage', devices['iPhone 13 landscape']], ['iPad paysage', devices['iPad (gen 7) landscape']], ['1366×768', { viewport: { width: 1366, height: 768 } }]]) {
    const ctx = await b.newContext({ ...dev, deviceScaleFactor: 1 });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p = await ctx.newPage();
    await p.goto(url, { timeout: 180000 });
    await p.waitForFunction(() => window.app, null, { timeout: 120000 });
    await p.evaluate(() => window.app.startMissionDemo());
    await p.waitForFunction(() => window.app.autoSayOn && window.app.auto, null, { timeout: 60000 });
    await p.waitForTimeout(300);
    const q = await p.evaluate(() => {
      const a = window.app, st = document.querySelector('#hud-steps'), e = st.getBoundingClientRect();
      const vis = (el) => { if (!el) return false; const c = getComputedStyle(el); const r = el.getBoundingClientRect(); return c.display !== 'none' && c.visibility !== 'hidden' && r.width > 2 && r.height > 2; };
      // carte sur la scène : ancien bandeau, ou tout élément du HUD qui affiche la phrase ailleurs que dans #hud-steps
      const cards = [...document.querySelectorAll('#auto-cap, .auto-cap')].filter(vis).length
        + [...document.querySelectorAll('#hud *')].filter((el) => !st.contains(el) && el.children.length === 0 && a.autoSay && el.textContent.trim() === a.autoSay && vis(el)).length;
      const ttl = st.querySelector('.steps-title > span:first-child');
      return { l: e.left, t: e.top, r: e.right, b: e.bottom, h: e.height, W: innerWidth, H: innerHeight, cards,
        title: ttl && vis(ttl) ? ttl.textContent : '', said: a.autoSay, text: document.querySelector('#step-text').textContent,
        textVis: vis(document.querySelector('#step-text')), stop: vis(document.querySelector('#auto-stop')),
        stopTitle: (document.querySelector('#auto-stop') || {}).title || '' };
    });
    // centre de la scène : le point central de l'écran reste dégagé (le panneau occupe un bord)
    const center = q.l < q.W / 2 && q.r > q.W / 2 && q.t < q.H / 2 && q.b > q.H / 2;
    if (q.cards) fails.push(`${name} : une carte couvre la scène (${q.cards})`);
    if (!q.said || q.text !== q.said || !q.textVis) fails.push(`${name} : la phrase dite n'est pas dans « À faire maintenant » (« ${q.text.slice(0, 50)} »)`);
    if (!q.stop || !q.stopTitle) fails.push(`${name} : pas de bouton Arrêter visible (avec infobulle) dans le panneau`);
    if (q.title && q.title !== 'Démonstration') fails.push(`${name} : titre du panneau « ${q.title} » (attendu : Démonstration)`);
    if (center) fails.push(`${name} : le panneau couvre le centre de la scène (${Math.round(q.l)}, ${Math.round(q.t)}, ${Math.round(q.r - q.l)} × ${Math.round(q.h)} sur ${q.W} × ${q.H})`);
    if (q.b > q.H + 1 || q.t < -1 || q.l < -1 || q.r > q.W + 1) fails.push(`${name} : le panneau dépasse de l'écran`);
    notes.push(`${name} : phrase dans « À faire maintenant » (${q.title || 'titre caché'}), panneau ${Math.round(q.r - q.l)} × ${Math.round(q.h)} à (${Math.round(q.l)}, ${Math.round(q.t)})`);
    await p.screenshot({ path: path.join(capDir, `demo-${name.replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '')}.png`) });
    await ctx.close();
  }

  await b.close();
  console.log(notes.join('\n'));
  console.log(fails.length ? 'ÉCHEC :\n' + fails.join('\n') : 'Démonstrations : la narration se termine toujours ; la phrase dite s\'écrit dans « À faire maintenant », aucune carte sur la scène.');
  process.exit(fails.length ? 1 : 0);
})();
