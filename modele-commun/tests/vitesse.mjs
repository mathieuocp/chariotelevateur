// Vitesse, au téléphone, sur une « 4G lente » (1,6 Mbit/s, 150 ms) et un processeur 4 fois plus lent.
import { ADRESSE, FORMATS, ouvrirNavigateur, rapport } from './commun.mjs';

const r = rapport(), nav = await ouvrirNavigateur(), [, l, h] = FORMATS[0];
const p = await (await nav.newContext({ viewport: { width: l, height: h }, hasTouch: true, isMobile: true, serviceWorkers: 'block' })).newPage();
const c = await p.context().newCDPSession(p);
await c.send('Network.enable');
await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 });
await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await p.addInitScript(() => {
  window.m = { lcp: 0, cls: 0, reaction: 0 };
  new PerformanceObserver((o) => o.getEntries().forEach((e) => { window.m.lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((o) => o.getEntries().forEach((e) => { if (!e.hadRecentInput) window.m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((o) => o.getEntries().forEach((e) => { window.m.bloque = Math.max(window.m.bloque || 0, e.duration); })).observe({ type: 'longtask' });
  new PerformanceObserver((o) => o.getEntries().forEach((e) => { window.m.reaction = Math.max(window.m.reaction, e.duration); })).observe({ type: 'event', durationThreshold: 16 });
});
await p.goto(ADRESSE, { waitUntil: 'load' });
await p.waitForTimeout(600);
const m = await p.evaluate(() => ({ ...window.m, ko: performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).filter((e) => e.responseEnd && e.responseEnd < window.m.lcp).reduce((s, e) => s + e.transferSize, 0) / 1024 }));
const cible = (v, max, quoi, u) => r.attendre(v <= max, `${quoi} : ${v.toFixed(u === 'ms' || u === 'Ko' ? 0 : 2).replace('.', ',')} ${u} (cible ${String(max).replace('.', ',')})`);
cible(m.lcp / 1000, 2.5, 'affichage principal', 's');
cible(m.ko, 300, 'poids avant le premier écran', 'Ko');
// premier module : le simulateur se télécharge pendant la lecture ; on mesure le temps jusqu'à ce qu'il soit prêt
const t0 = Date.now();
await p.tap('[data-suite]');
await p.waitForFunction(() => window.Pratique, null, { timeout: 60000 });
cible((Date.now() - t0) / 1000, 12, 'simulateur téléchargé après l\'entrée dans le module', 's');
await p.waitForTimeout(3000);
const bloque = await p.evaluate(() => { const b = window.m.bloque; window.m.reaction = 0; return b; });
console.log(`info    préparation du simulateur : la page est occupée ${(bloque / 1000).toFixed(1)} s, pendant la première fiche (sans carte graphique ici)`);
for (let i = 0; i < 3; i++) { await p.tap('[data-suite]'); await p.waitForTimeout(900); }
const f = await p.evaluate(() => window.m);
cible(f.reaction, 200, 'réaction au toucher la plus lente, simulateur prêt', 'ms');
cible(f.cls, 0.1, 'déplacements de la mise en page', '');
await r.finir(nav);
