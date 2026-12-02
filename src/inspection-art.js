// Dessins de l'inspection avant utilisation : un par point de vérification, en version conforme
// ou défectueuse. La défectuosité est dessinée sans être nommée : c'est à l'élève de la repérer.
// Repère : viewBox 200 × 130, sol à y = 118.

const Y = '#f5b800', DK = '#2b2f35', GR = '#7d848c', LT = '#c9d3dd', ST = '#9aa3ad', TI = '#1d1f22', OIL = '#141414', RD = '#e74c3c';

const svg = (body) => `<svg class="ic-svg" viewBox="0 0 200 130" aria-hidden="true">${body}</svg>`;
const floor = `<rect x="0" y="118" width="200" height="12" fill="#4a525c"/>`;

// silhouette de chariot vu de côté, avant vers la droite (x0 = arrière)
const truck = (x0 = 28) => `
  <rect x="${x0}" y="64" width="22" height="34" rx="3" fill="#3a3f45"/>
  <rect x="${x0 + 18}" y="70" width="70" height="30" rx="3" fill="${Y}"/>
  <path d="M${x0 + 30} 70 V28 M${x0 + 82} 70 L${x0 + 78} 28 M${x0 + 26} 28 H${x0 + 84}" stroke="${Y}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="${x0 + 20}" cy="106" r="12" fill="${TI}"/><circle cx="${x0 + 20}" cy="106" r="5" fill="${GR}"/>
  <circle cx="${x0 + 76}" cy="104" r="14" fill="${TI}"/><circle cx="${x0 + 76}" cy="104" r="6" fill="${GR}"/>
  <rect x="${x0 + 92}" y="18" width="7" height="98" fill="${GR}"/>
  <rect x="${x0 + 98}" y="80" width="5" height="34" fill="${DK}"/><rect x="${x0 + 98}" y="112" width="44" height="5" fill="${LT}"/>`;

const ART = {
  fuites: (bad) => svg(`${floor}${truck()}
    <path d="M128 40 q10 14 4 30 q-4 10 4 26" stroke="#5c636b" stroke-width="3.5" fill="none"/>
    ${bad ? `<ellipse cx="130" cy="121" rx="34" ry="5" fill="#2a1d0e" stroke="#6b4a1e" stroke-width="1.2"/><ellipse cx="122" cy="120" rx="10" ry="1.6" fill="#8a6a3a" opacity=".7"/>
      <circle cx="136" cy="72" r="3" fill="#6b4a1e"/><path class="ic-drip" d="M136 96 q-3 6 0 9 q3 -3 0 -9" fill="#6b4a1e"/>` : ''}`),

  fourches: (bad) => svg(`${floor}
    <path d="M58 14 H74 V96 Q74 102 80 102 H186 L190 112 H70 Q58 112 58 100 Z" fill="${LT}" stroke="${ST}" stroke-width="1.5"/>
    <rect x="52" y="20" width="28" height="12" rx="2" fill="${DK}"/><circle cx="66" cy="26" r="3" fill="${Y}"/>
    <text x="96" y="30" fill="${LT}" font-size="10">Fourche, vue de côté</text>
    <text x="88" y="70" fill="${LT}" font-size="9">talon</text><path d="M86 72 L77 96" stroke="${LT}" stroke-width="1" stroke-dasharray="2 2"/>
    ${bad ? `<path d="M74 88 L68 92 L73 96 L66 100 L71 104 L63 108" stroke="${OIL}" stroke-width="2.6" fill="none" stroke-linejoin="bevel"/>` : ''}`),

  chaines: (bad) => {
    const chain = (x, sag) => {
      let d = '', y = 14;
      for (let i = 0; i < 12; i++) {
        const dx = sag ? Math.sin((i / 11) * Math.PI) * 14 : 0;
        d += `<rect x="${x - 4 + dx}" y="${y}" width="8" height="8" rx="3" fill="none" stroke="${ST}" stroke-width="2.4"/>`;
        y += 7.5;
      }
      return d;
    };
    return svg(`${floor}
      <rect x="30" y="6" width="12" height="112" fill="${GR}"/><rect x="158" y="6" width="12" height="112" fill="${GR}"/>
      <rect x="30" y="6" width="140" height="8" fill="${GR}"/><rect x="38" y="100" width="124" height="14" rx="2" fill="${DK}"/>
      ${chain(70, false)}${chain(130, bad)}
      ${bad ? `<rect x="140" y="58" width="8" height="8" rx="3" fill="none" stroke="${RD}" stroke-width="2.6" transform="rotate(38 144 62)"/>` : ''}`);
  },

  pneus: (bad) => svg(`${floor}
    <circle cx="100" cy="66" r="50" fill="${TI}"/>
    ${[...Array(16)].map((_, i) => { const a = (i / 16) * Math.PI * 2; return `<rect x="96" y="14" width="8" height="10" rx="1" fill="#33373c" transform="rotate(${(a * 180) / Math.PI} 100 66)"/>`; }).join('')}
    <circle cx="100" cy="66" r="26" fill="${GR}"/><circle cx="100" cy="66" r="9" fill="${DK}"/>
    ${[0, 72, 144, 216, 288].map((a) => `<circle cx="100" cy="50" r="3" fill="${LT}" transform="rotate(${a} 100 66)"/>`).join('')}
    ${bad ? `<path d="M137 32 L126 46 L141 50 L146 40 Z" fill="#4a525c"/><path d="M128 46 L134 41 L141 49" stroke="#5c636b" stroke-width="1.5" fill="none"/>` : ''}`),

  protege: (bad) => svg(`${floor}
    <path d="M40 116 V30 H160 V116" stroke="${Y}" stroke-width="8" fill="none" stroke-linejoin="round"/>
    ${[56, 76, 96, 116, 136].map((x) => `<rect x="${x}" y="26" width="8" height="8" fill="${DK}"/>`).join('')}
    <rect x="84" y="76" width="36" height="12" rx="3" fill="${DK}"/><rect x="88" y="52" width="28" height="26" rx="4" fill="${DK}"/>
    <circle cx="40" cy="104" r="4" fill="${GR}"/><circle cx="160" cy="104" r="4" fill="${GR}"/>
    ${bad ? `<path d="M155 50 L162 55 L156 60 L163 65 L157 70" stroke="${OIL}" stroke-width="2.8" fill="none"/>` : ''}`),

  propane: (bad) => svg(`${floor}
    <!-- support, bouteille couchée (contour foncé pour ressortir sur fond clair), robinet et raccord, boyau -->
    <rect x="20" y="58" width="160" height="10" rx="3" fill="#3a3f45"/>
    <rect x="36" y="18" width="114" height="40" rx="20" fill="#c3c9d0" stroke="#3a3f45" stroke-width="2.5"/>
    <path d="M56 20 v36 M130 20 v36" stroke="#8a929b" stroke-width="2"/>
    <text x="102" y="43" fill="#2b2f35" font-size="10" font-weight="800" text-anchor="middle" letter-spacing="1">PROPANE</text>
    <rect x="148" y="30" width="14" height="16" rx="2" fill="#4a525c" stroke="#2b2f35" stroke-width="1.5"/>
    <circle cx="168" cy="38" r="6" fill="${Y}" stroke="#2b2f35" stroke-width="1.5"/>
    <text x="160" y="14" fill="#2b2f35" font-size="8" text-anchor="middle">raccord</text><path d="M162 16 L167 31" stroke="#2b2f35" stroke-width="1"/>
    <path d="M174 38 q8 0 10 14" stroke="#111" stroke-width="3" fill="none"/>
    ${bad ? `<path d="M64 10 v12 q0 14 -10 24" stroke="#e05a00" stroke-width="5" fill="none"/>
      <path class="ic-smell" d="M186 34 q4 -5 0 -10 q-4 -5 0 -10 M195 36 q4 -5 0 -10 q-4 -5 0 -10" stroke="#1c7c45" stroke-width="2.2" fill="none"/>`
    : `<path d="M64 10 v48" stroke="#e05a00" stroke-width="5"/><rect x="58" y="34" width="12" height="8" rx="2" fill="#4a525c"/>`}`),

  plaque: (bad) => svg(`
    <rect x="20" y="10" width="160" height="110" rx="6" fill="${Y}"/>
    ${bad ? `<path d="M46 26 L160 26 L160 100 L46 100 Z" fill="#c99700"/><circle cx="50" cy="30" r="3" fill="${DK}"/><circle cx="156" cy="30" r="3" fill="${DK}"/>
      <circle cx="50" cy="96" r="3" fill="${DK}"/><path d="M152 92 L160 100 L146 100 Z" fill="#ddd"/><path d="M146 100 L152 92" stroke="#999"/>`
    : `<rect x="46" y="26" width="114" height="74" rx="3" fill="#eef1f4" stroke="${GR}"/>
      <text x="103" y="42" fill="${DK}" font-size="9" font-weight="800" text-anchor="middle">PLAQUE DE CAPACITÉ</text>
      <text x="54" y="60" fill="${DK}" font-size="8">≤ 3,0 m : 2000 kg</text><text x="54" y="74" fill="${DK}" font-size="8">&gt; 3,0 m : 1200 kg</text>
      <text x="54" y="88" fill="${DK}" font-size="8">Centre de charge : 600 mm</text>`}`),

  ceinture: (bad) => svg(`
    <rect x="0" y="0" width="200" height="130" fill="#26313e"/>
    <rect x="10" y="56" width="70" height="16" rx="3" fill="#ff7a00"/>
    <rect x="128" y="56" width="62" height="16" rx="3" fill="#ff7a00"/>
    <rect x="106" y="48" width="30" height="32" rx="5" fill="${GR}" stroke="${LT}"/><rect x="113" y="58" width="16" height="10" rx="2" fill="${RD}"/>
    ${bad ? `<g transform="translate(-14 0)"><rect x="80" y="58" width="26" height="12" fill="${LT}"/></g>
      <path d="M86 46 l-8 -6 M86 82 l-8 6" stroke="${LT}" stroke-width="2"/><text x="40" y="104" fill="${LT}" font-size="9">la languette ressort</text>`
    : `<rect x="80" y="58" width="32" height="12" fill="${LT}"/><text x="76" y="104" fill="${LT}" font-size="9">clic !</text>`}`),

  klaxon: (bad) => svg(`
    <rect x="0" y="0" width="200" height="130" fill="#26313e"/>
    <circle cx="70" cy="70" r="44" fill="none" stroke="${TI}" stroke-width="12"/><circle cx="70" cy="70" r="18" fill="${DK}" stroke="${GR}" stroke-width="2"/>
    <path d="M62 66 h6 l8 -6 v20 l-8 -6 h-6 Z" fill="${Y}"/>
    <path d="M70 70 L32 58 M70 70 L108 58 M70 70 V114" stroke="${TI}" stroke-width="8"/>
    <path d="M56 30 l8 12" stroke="${LT}" stroke-width="3" stroke-linecap="round"/><text x="40" y="22" fill="${LT}" font-size="9">appui</text>
    ${bad ? `<text x="140" y="74" fill="${GR}" font-size="22" font-weight="800">…</text>`
    : `<path class="ic-wave" d="M128 52 q12 18 0 36 M142 42 q20 28 0 56 M156 32 q28 38 0 76" stroke="${Y}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}`),

  freins: (bad) => svg(`${floor}
    <rect x="0" y="0" width="200" height="118" fill="#26313e"/>
    <path d="M40 108 H172" stroke="${GR}" stroke-width="5"/><text x="140" y="102" fill="${LT}" font-size="8">plancher</text>
    <path d="M150 18 L60 ${bad ? 98 : 58}" stroke="${GR}" stroke-width="6" stroke-linecap="round"/>
    <rect x="44" y="${bad ? 90 : 48}" width="34" height="14" rx="3" fill="${DK}" stroke="${LT}" transform="rotate(${bad ? -6 : -24} 61 ${bad ? 97 : 55})"/>
    <path d="M30 ${bad ? 62 : 28} v${bad ? 26 : 14}" stroke="${Y}" stroke-width="3" marker-end="url(#ic-a)"/>
    <defs><marker id="ic-a" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${Y}"/></marker></defs>
    <text x="8" y="16" fill="${LT}" font-size="9">pédale de frein enfoncée</text>`),

  direction: (bad) => svg(`
    <rect x="0" y="0" width="200" height="130" fill="#26313e"/>
    <circle cx="80" cy="68" r="44" fill="none" stroke="${TI}" stroke-width="12"/><circle cx="80" cy="68" r="12" fill="${DK}"/>
    <path d="M80 68 L42 56 M80 68 L118 56 M80 68 V110" stroke="${TI}" stroke-width="8"/>
    <circle cx="80" cy="24" r="6" fill="${Y}"/>
    <path d="M${bad ? '44 30 A54 54 0 0 1 116 30' : '72 18 A50 50 0 0 1 88 18'}" stroke="${bad ? RD : '#2ecc71'}" stroke-width="4" fill="none"/>
    <text x="134" y="40" fill="${LT}" font-size="9">jeu du volant</text><text x="134" y="52" fill="${LT}" font-size="9">avant que les</text><text x="134" y="64" fill="${LT}" font-size="9">roues tournent</text>
    <g transform="translate(150 92)"><rect x="-10" y="-14" width="20" height="28" rx="4" fill="${TI}"/></g>`),

  hydraulique: (bad) => svg(`${floor}
    <rect x="30" y="6" width="10" height="112" fill="${GR}"/>
    <g ${bad ? 'class="ic-sink"' : ''}><rect x="40" y="44" width="6" height="30" fill="${DK}"/><rect x="40" y="70" width="70" height="5" fill="${LT}"/>
      <rect x="54" y="46" width="44" height="24" fill="#c49a63" stroke="#7a5630"/></g>
    <path d="M114 70 H128" stroke="${Y}" stroke-width="2" stroke-dasharray="3 2"/><text x="118" y="64" fill="${LT}" font-size="8">repère</text>
    <g transform="translate(150 56)"><rect x="-14" y="30" width="40" height="10" rx="2" fill="${DK}"/>
      <rect x="-2" y="-8" width="5" height="40" rx="2" fill="${GR}"/><circle cx="0.5" cy="-10" r="6" fill="${RD}"/>
      <text x="-18" y="56" fill="${LT}" font-size="8">levier au neutre</text></g>
    ${bad ? `<path d="M80 86 v14" stroke="${Y}" stroke-width="3" marker-end="url(#ic-d)"/>
      <defs><marker id="ic-d" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${Y}"/></marker></defs>` : ''}`),

  feux: (bad) => svg(`${floor}${truck(52)}
    <rect x="102" y="18" width="10" height="10" rx="3" fill="#ff8c00"/>
    <path class="ic-beam" d="M104 20 l-12 -10 M110 20 l12 -10" stroke="#ff8c00" stroke-width="2"/>
    <ellipse cx="34" cy="122" rx="14" ry="3" fill="#2e86ff" opacity=".9"/>
    <rect x="44" y="72" width="10" height="12" rx="2" fill="${DK}" stroke="${GR}"/>
    <text x="4" y="62" fill="${LT}" font-size="9">alarme de recul</text>
    ${bad ? `<text x="24" y="84" fill="${GR}" font-size="16" font-weight="800">…</text>`
    : `<path class="ic-wave" d="M38 72 q-6 6 0 12 M30 68 q-10 10 0 20 M22 64 q-14 14 0 28" stroke="${Y}" stroke-width="2.5" fill="none"/>`}
    <rect x="160" y="6" width="36" height="18" rx="3" fill="${DK}"/><text x="178" y="19" fill="${Y}" font-size="11" font-weight="800" text-anchor="middle">R</text>`),
};

export function inspectionArt(id, bad) {
  const f = ART[id];
  return f ? f(!!bad) : '';
}
