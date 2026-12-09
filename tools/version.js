// Change le numéro de version partout où il apparaît :
//   package.json, src/version.js (affiché dans l'application) et index.html (?v=… : force le navigateur
//   à recharger le CSS et le JavaScript au lieu de garder l'ancienne version en cache).
// Usage : npm run version:bump            (1.57.6 → 1.57.7)
//         npm run version:bump -- minor   (1.57.6 → 1.58.0)
//         npm run version:bump -- 2.0.0   (version précise)
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const f = (p) => path.join(root, p);

const pkg = JSON.parse(fs.readFileSync(f('package.json'), 'utf8'));
const old = pkg.version;
const arg = process.argv[2] || 'patch';
let [ma, mi, pa] = old.split('.').map(Number);
let next;
if (/^\d+\.\d+\.\d+$/.test(arg)) next = arg;
else if (arg === 'major') next = `${ma + 1}.0.0`;
else if (arg === 'minor') next = `${ma}.${mi + 1}.0`;
else if (arg === 'patch') next = `${ma}.${mi}.${pa + 1}`;
else { console.error(`Argument inconnu : ${arg} (patch, minor, major ou x.y.z)`); process.exit(1); }

pkg.version = next;
fs.writeFileSync(f('package.json'), JSON.stringify(pkg, null, 2) + '\n');

const rep = (file, re, by, expect) => {
  const s = fs.readFileSync(f(file), 'utf8');
  const n = (s.match(re) || []).length;
  if (n !== expect) { console.error(`${file} : ${n} occurrence(s) de la version au lieu de ${expect}`); process.exit(1); }
  fs.writeFileSync(f(file), s.replace(re, by));
};
const esc = old.replace(/\./g, '\\.');
rep('src/version.js', new RegExp(`'${esc}'`, 'g'), `'${next}'`, 1);
rep('index.html', new RegExp(`\\?v=${esc}`, 'g'), `?v=${next}`, 3);
rep('telecommande.html', new RegExp(`\\?v=${esc}`, 'g'), `?v=${next}`, 2);
console.log(`Version ${old} → ${next}`);
