// Typographie française (usage de l'OQLF), appliquée automatiquement à tout le texte affiché :
//   - espace insécable avant le deux-points et à l'intérieur des guillemets « » ;
//   - espace insécable entre un nombre et son unité (2 m, 800 kg, 8 km/h, 15 %, 6°…) ;
//   - séparateur des milliers devant une unité (2000 kg -> 2 000 kg), toujours insécable.
// Ainsi, un « : » ou une unité ne se retrouve jamais seul en début de ligne sur le téléviseur.
// Au Québec, pas d'espace avant ; ! ? : on n'y touche pas.

const NB = ' ';
const UNIT = '(?:km\\/h|m\\/s²|m\\/s|kg|km|cm|mm|m|t|%|°|ans|points?|h|min|s|L|V|Mo|po|pi)';
const RULES = [
  [/(\S) :(?=\s|$)/g, `$1${NB}:`], // deux-points
  [/« /g, `«${NB}`], [/ »/g, `${NB}»`], // guillemets
  [new RegExp(`(\\d) (?=${UNIT}(?![\\wÀ-ÿ]))`, 'g'), `$1${NB}`], // nombre + unité
  [new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${NB}${UNIT}(?![\\wÀ-ÿ]))`, 'g'), `$1${NB}$2`], // 2000 kg -> 2 000 kg
  [new RegExp(`(?<![\\d,.])(\\d{1,3}) (\\d{3})(?=${NB}${UNIT}(?![\\wÀ-ÿ]))`, 'g'), `$1${NB}$2`], // « 2 000 kg » écrit avec une espace ordinaire : insécable (le nombre ne se coupe plus en fin de ligne)
];

export function typo(t) {
  let out = t;
  for (const [re, rep] of RULES) out = out.replace(re, rep);
  return out;
}

const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'CODE', 'KBD']);

function fixNode(node) {
  if (node.nodeType === 3) {
    const p = node.parentNode;
    if (!p || SKIP.has(p.nodeName)) return;
    const v = node.nodeValue;
    if (!/[:«»\d]/.test(v)) return;
    const f = typo(v);
    if (f !== v) node.nodeValue = f;
    return;
  }
  if (node.nodeType !== 1 || SKIP.has(node.nodeName)) return;
  const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) fixNode(n);
}

// Corrige la page entière puis tout texte ajouté ou modifié ensuite
export function startTypo(root = document.body) {
  fixNode(root);
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') fixNode(m.target);
      else m.addedNodes.forEach(fixNode);
    }
  });
  obs.observe(root, { childList: true, subtree: true, characterData: true });
}
