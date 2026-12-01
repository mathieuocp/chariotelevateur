// Convertit le HTML en PDF avec Playwright (Chromium). Usage : node html_vers_pdf.js /chemin/absolu/cahier.html ../cahier-des-charges-pupitre.pdf
const { chromium } = require('playwright');
(async () => {
  const [src, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + src, { waitUntil: 'networkidle' });
  await p.pdf({
    path: out,
    format: 'Letter',
    printBackground: true,
    displayHeaderFooter: true,
    margin: { top: '20mm', bottom: '20mm', left: '17mm', right: '17mm' },
    headerTemplate: '<div style="font-size:7.5pt;color:#7a8591;width:100%;padding:0 17mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>Cahier des charges — Pupitre de commande physique</span><span>Simulateur de chariot élévateur</span></div>',
    footerTemplate: '<div style="font-size:7.5pt;color:#7a8591;width:100%;padding:0 17mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>Document de départ — à valider par un prototype</span><span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
  });
  await b.close();
  console.log('pdf ok');
})();
