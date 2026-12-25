// Mesure sur une connexion « 4G lente » (1,6 Mbit/s, 150 ms) et un processeur 4 fois plus lent : cibles du cahier des charges.
import { ADRESSE, ouvrirNavigateur, serveur } from './commun.mjs';
const nav = await ouvrirNavigateur();
const p = await (await nav.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage();
const c = await p.context().newCDPSession(p);
await c.send('Network.enable');
await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 });
await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await p.addInitScript(() => {
  window.m = { lcp: 0, cls: 0 };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.m.lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
});
await p.goto(ADRESSE, { waitUntil: 'load' });
await p.waitForTimeout(600);
const m = await p.evaluate(() => ({ ...window.m, ko: performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).filter((e) => e.startTime < window.m.lcp).reduce((s, e) => s + e.transferSize, 0) / 1024 }));
const t0 = Date.now();
await p.evaluate(() => { window.Socle.aller(1); });
await p.waitForFunction(() => window.Pratique, null, { timeout: 60000 });
const charge = (Date.now() - t0) / 1000;
const lignes = [['affichage principal (s)', m.lcp / 1000, 2.5], ['déplacements de mise en page', m.cls, 0.1], ['poids avant le premier écran (Ko)', m.ko, 300]];
for (const [n, v, max] of lignes) console.log(`${v <= max ? 'réussi' : 'ÉCHEC '}  ${n} : ${v.toFixed(2)} (cible ${max})`);
console.log(`        simulateur téléchargé ${charge.toFixed(1)} s après l'ouverture de la démonstration`);
await nav.close(); serveur.close();
process.exit(lignes.some(([, v, max]) => v > max) ? 1 : 0);
