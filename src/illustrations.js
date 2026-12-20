// Illustrations (SVG intégré, animé en CSS) des rubriques de la section Sécurité.
// Une illustration par rubrique de THEORY, dans le même ordre (clé = titre de la rubrique).
// Style : dessin technique (manuel d'utilisation, fiche CNESST / CSA) : traits noirs, angles vifs,
// aplats rares, sol hachuré, cotes, lignes d'axe en trait mixte, signalisation normalisée.
// Les pointes de flèche et les hachures sont tracées en clair (pas de <marker> ni de <pattern>) :
// le même dessin paraît plusieurs fois dans la page (vignette + diapositive) et un identifiant
// dupliqué pourrait renvoyer vers un exemplaire masqué.

const INK = '#23272b', GRY = '#4a4f55', YEL = '#f5b800', STEEL = '#d6d6d0', WHT = '#fbfaf7', TYRE = '#3a3d40',
  KRAFT = '#e2cfa8', CONC = '#e4dfd5', RED = '#c62828', GRN = '#2e7d32', BLU = '#1f4e79', CLOTH = '#b9bec3';

const r2 = (n) => Math.round(n * 100) / 100;
const AXIS = 'stroke-dasharray="6 2 1 2"';

// Texte : petites capitales techniques par défaut ; upper:false pour les phrases.
// Lisibilité au téléphone (demande du propriétaire, les quatre formations) : 7,5 au moins, lettres peu espacées (0,02 em au plus).
function txt(x, y, t, { size = 7.5, fill = INK, anchor = 'start', weight = 600, upper = true, cls = '', ls = 0 } = {}) {
  const fs = Math.max(size, 7.5), sp = Math.min(ls, 0.02);
  return `<text${cls ? ` class="${cls}"` : ''} x="${x}" y="${y}" fill="${fill}" font-size="${fs}" font-weight="${weight}" letter-spacing="${sp}em" text-anchor="${anchor}">${upper ? t.toUpperCase() : t}</text>`;
}
const lines = (x, y, arr, o = {}, lh = 9) => arr.map((t, i) => txt(x, y + i * lh, t, o)).join('');

// Pointe de flèche triangulaire, pointe en (x, y), dirigée selon (dx, dy).
function head(x, y, dx, dy, c = INK, s = 4.5) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bx = x - ux * s, by = y - uy * s, px = -uy * s * 0.36, py = ux * s * 0.36;
  return `<path d="M${r2(x)} ${r2(y)} L${r2(bx + px)} ${r2(by + py)} L${r2(bx - px)} ${r2(by - py)} Z" fill="${c}"/>`;
}
// Flèche droite (mouvement) ; both : flèche de cote à deux pointes.
function arrow(x1, y1, x2, y2, { c = BLU, w = 1.2, s = 4.5, both = false } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = s * 0.8;
  const ax = both ? x1 + ux * k : x1, ay = both ? y1 + uy * k : y1;
  return `<path d="M${r2(ax)} ${r2(ay)} L${r2(x2 - ux * k)} ${r2(y2 - uy * k)}" stroke="${c}" stroke-width="${w}"/>`
    + head(x2, y2, x2 - x1, y2 - y1, c, s) + (both ? head(x1, y1, x1 - x2, y1 - y2, c, s) : '');
}
const dim = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { c: INK, w: 0.7, s: 3.6, both: true });
// Ligne de rappel : point plein sur la pièce, trait fin vers l'étiquette.
const leader = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".7"/><circle cx="${x1}" cy="${y1}" r="1.3" fill="${INK}"/>`;
// Repère numéroté dans un carré.
const num = (x, y, n) => `<rect x="${x}" y="${y}" width="9" height="9" fill="${WHT}" stroke="${INK}" stroke-width=".8"/>${txt(x + 4.5, y + 7, String(n), { size: 7, anchor: 'middle', weight: 700, ls: 0 })}`;

// Sol : trait plein et hachures à 45° dessous (dessin technique).
function ground(x1, x2, y, { d = 5, step = 4 } = {}) {
  let h = '';
  for (let x = x1 + d; x <= x2; x += step) h += `M${r2(x)} ${y} l${-d} ${d}`;
  return `<path d="${h}" stroke="${INK}" stroke-width=".55"/><path d="M${x1} ${y} H${x2}" stroke="${INK}" stroke-width="1.5"/>`;
}
// Hachures sous une ligne inclinée (rampe).
function hatchUnder(x1, y1, x2, y2, { d = 5, step = 4 } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(L / step);
  let h = '';
  for (let i = 1; i <= n; i++) {
    const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n;
    h += `M${r2(x)} ${r2(y)} l${-d} ${d}`;
  }
  return `<path d="${h}" stroke="${INK}" stroke-width=".55"/>`;
}
// Hachures dans un rectangle (mur coupé, vue en plan).
function hatchRect(x, y, w, h, step = 3.5) {
  let p = '';
  for (let k = step; k < w + h; k += step) {
    const xa = x + Math.min(k, w), ya = y + Math.max(0, k - w), xb = x + Math.max(0, k - h), yb = y + Math.min(k, h);
    p += `M${r2(xa)} ${r2(ya)} L${r2(xb)} ${r2(yb)}`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/><path d="${p}" stroke="${INK}" stroke-width=".55"/>`;
}
// Symbole normalisé du centre de gravité, centré en (0, 0) : cercle en 4 quadrants, 2 opposés pleins.
const cgSym = (r, fill = WHT) => `<circle cx="0" cy="0" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`
  + `<path d="M0 0 H${r} A${r} ${r} 0 0 0 0 ${-r} Z M0 0 H${-r} A${r} ${r} 0 0 0 0 ${r} Z" fill="${INK}"/>`;
// Pictogrammes de conformité : ✓ dans un carré (correct), ✕ dans un carré (incorrect), triangle d'avertissement.
const okBox = (x, y, s = 10, cls = '') => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${WHT}" stroke="${GRN}" stroke-width="1.2"/>`
  + `<path${cls ? ` class="${cls}"` : ''} d="M${r2(x + s * 0.2)} ${r2(y + s * 0.52)} L${r2(x + s * 0.42)} ${r2(y + s * 0.74)} L${r2(x + s * 0.82)} ${r2(y + s * 0.26)}" stroke="${GRN}" stroke-width="${r2(Math.max(1.4, s * 0.13))}" fill="none"/>`;
const noBox = (x, y, s = 10) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${WHT}" stroke="${RED}" stroke-width="1.2"/>`
  + `<path d="M${r2(x + s * 0.25)} ${r2(y + s * 0.25)} L${r2(x + s * 0.75)} ${r2(y + s * 0.75)} M${r2(x + s * 0.75)} ${r2(y + s * 0.25)} L${r2(x + s * 0.25)} ${r2(y + s * 0.75)}" stroke="${RED}" stroke-width="1.5"/>`;
const warnTri = (x, y, s = 11) => `<path d="M${x} ${y + s} L${r2(x + s / 2)} ${y} L${x + s} ${y + s} Z" fill="${YEL}" stroke="${INK}" stroke-width="1"/>`
  + `<path d="M${r2(x + s / 2)} ${r2(y + s * 0.34)} V${r2(y + s * 0.72)}" stroke="${INK}" stroke-width="1.3"/><rect x="${r2(x + s / 2 - 0.65)}" y="${r2(y + s * 0.8)}" width="1.3" height="1.3" fill="${INK}"/>`;
// Pièce tubulaire (deux traits parallèles) : trait noir épais, puis trait clair plus fin dessus.
const tube = (d, w = 3.4, fill = STEEL) => `<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linejoin="miter" stroke-linecap="square"/><path d="${d}" stroke="${fill}" stroke-width="${r2(w - 1.6)}" fill="none" stroke-linejoin="miter" stroke-linecap="square"/>`;
const wheel = (cx, cy, r, hub) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${TYRE}" stroke="${INK}" stroke-width="1.2"/>`
  + `<circle cx="${cx}" cy="${cy}" r="${hub}" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/><circle cx="${cx}" cy="${cy}" r="1" fill="${INK}"/>`;

// Chariot vu de côté, tourné vers la droite ; origine = sol, arrière du chariot (x ≈ 0..130, y ≈ -100..0).
// forkY : hauteur des fourches (px) ; load : charge sur palette ; forkCls : classe du groupe des fourches.
function forklift({ forkY = 4, load = true, loadH = 22, tilt = 0, forkCls = '', loadColor = KRAFT } = {}) {
  const pallet = `<path d="M96 -8.5 H127 V-6 H96 Z M96 -2 H127 V-0.5 H96 Z" fill="${KRAFT}" stroke="${INK}" stroke-width=".8"/>
      <path d="M96 -6 H100 V-2 H96 Z M109.5 -6 H113.5 V-2 H109.5 Z M123 -6 H127 V-2 H123 Z" fill="${KRAFT}" stroke="${INK}" stroke-width=".8"/>
      <rect x="97" y="${-8.5 - loadH}" width="29" height="${loadH}" fill="${loadColor}" stroke="${INK}" stroke-width="1.1"/>
      <path d="M97 ${r2(-8.5 - loadH / 2)} H126 M111.5 ${-8.5 - loadH} V${r2(-8.5 - loadH / 2)}" stroke="${INK}" stroke-width=".6"/>`;
  return `
    <path d="M0 -16 V-38 L7 -46 H26 V-42 H84 V-23.6 A17 17 0 0 0 53 -16 H29 A12.5 12.5 0 0 0 7 -16 Z" fill="${YEL}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="miter"/>
    <path d="M26 -42 V-22 M3 -37 L9 -43 H23" stroke="${INK}" stroke-width=".7" fill="none"/>
    <path d="M34 -42 V-60 L37 -63 H41 V-48 H51 V-42 Z" fill="${GRY}" stroke="${INK}" stroke-width="1"/>
    <path d="M66 -42 L60 -55" stroke="${INK}" stroke-width="2"/><path d="M55.5 -52.9 L64.5 -57.1" stroke="${INK}" stroke-width="2.2"/>
    ${tube('M28 -42 V-88 H75 L79 -42')}
    ${tube('M77 -30 L85 -38', 3)}
    <path d="M84 -96 H91 V-4 H84 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M87.5 -94 V-6" stroke="${INK}" stroke-width=".6"/><path d="M83 -98.5 H92 V-96 H83 Z" fill="${STEEL}" stroke="${INK}" stroke-width=".9"/>
    ${wheel(18, -10, 10, 3.5)}${wheel(70, -14, 14, 5)}
    <g class="${forkCls}"><g transform="translate(0 ${-forkY}) rotate(${-tilt} 91 -4)">
      <path d="M91 -50 V-34 M94 -50 V-34 M90.5 -50 H94.5 M90.5 -42 H94.5" stroke="${INK}" stroke-width=".8"/>
      <path d="M90 -34 H95 V-4 H90 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <path d="M92 -30 H95 V-6 H126 L129.5 -3.4 V-2 H92 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1" stroke-linejoin="miter"/>
      ${load ? pallet : ''}
    </g></g>`;
}

const svg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 160" role="img" aria-label="${label}">${body}</svg>`;

// Panneau technique à coins vifs, avec repère numéroté, désignation et référence dessous.
const panel = (x, n, name, ref, inner) => `<g transform="translate(${x} 24)">
      <rect x="0" y="0" width="70" height="94" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>
      ${num(0, 0, n)}${inner}
      ${txt(35, 108, name, { size: 8.5, anchor: 'middle', weight: 700 })}
      ${txt(35, 119, ref, { size: 7.5, anchor: 'middle', fill: GRY })}
    </g>`;

export const THEORY_ILLUS = {
  'Cadre légal (Québec)': svg(`
    ${txt(120, 13, 'Ce que la loi exige', { size: 9, anchor: 'middle', weight: 700, ls: 0.08 })}
    <path d="M40 17.5 H200" stroke="${INK}" stroke-width=".7"/>
    ${panel(6, 1, 'Formation', 'RSST 256.3', `
      <rect x="9" y="16" width="52" height="34" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>
      <path d="M9 22 H61" stroke="${INK}" stroke-width=".7"/>
      <rect x="13" y="26" width="14" height="19" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/>
      <path d="M17.5 31 H22.5 V36 H17.5 Z M15 45 V41 L17.5 38 H22.5 L25 41 V45" fill="${WHT}" stroke="${INK}" stroke-width=".7"/>
      <path d="M31 28 H56 M31 33 H56 M31 38 H50 M31 43 H45" stroke="${INK}" stroke-width=".8"/>
      ${okBox(26, 60, 18, 'th-draw')}`)}
    ${panel(85, 2, 'Ceinture', 'RSST 256.1', `
      <path d="M44 38 H58 V56 H44 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
      <path d="M47 43 H55 V51 H47 Z" fill="${RED}" stroke="${INK}" stroke-width=".8"/>
      <path d="M58 41 H66 V53 H58 Z" fill="${GRY}" stroke="${INK}" stroke-width="1"/>
      <path d="M60 44 H66 M60 50 H66" stroke="${STEEL}" stroke-width=".6" stroke-dasharray="1.5 1.5"/>
      <g class="th-buckle">
        <path d="M16 41 L14 43.5 L17 46 L14 48.5 L16 51 H30 V41 Z" fill="${GRY}" stroke="${INK}" stroke-width="1"/>
        <path d="M30 39 H36 L38 42 H46 V50 H38 L36 53 H30 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
        <path d="M32 43 H35 V49 H32 Z" fill="${WHT}" stroke="${INK}" stroke-width=".7"/>
      </g>
      ${txt(35, 74, 'Toujours', { size: 7, anchor: 'middle', fill: GRY })}
      ${txt(35, 83, 'bouclée', { size: 7, anchor: 'middle', fill: GRY })}`)}
    ${panel(164, 3, 'Norme', 'CSA B335', `
      <path d="M15 13 H45 L55 23 V84 H15 Z" fill="${WHT}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="miter"/>
      <path d="M45 13 V23 H55" fill="none" stroke="${INK}" stroke-width=".8"/>
      ${txt(18, 31, 'CSA B335', { size: 7, weight: 700, ls: 0 })}
      <path d="M19 35 H51 M19 40 H51 M19 45 H51 M19 50 H44 M19 55 H51 M19 60 H40" stroke="${INK}" stroke-width=".6"/>
      <path d="M15 66 H55 M15 75 H55 M35 66 V84 M45 75 V84" stroke="${INK}" stroke-width=".7"/>
      <path d="M18 70.5 H31 M38 70.5 H52 M18 79.5 H31 M38 79.5 H42 M48 79.5 H52" stroke="${GRY}" stroke-width=".6"/>`)}`, 'Les trois exigences : formation du cariste, ceinture bouclée, norme CSA B335'),

  'Stabilité': svg(`<g class="th-stab">
    ${txt(4, 12, 'Vue de dessus', { size: 7, fill: GRY })}
    ${lines(4, 25, ['Triangle de', 'stabilité'], { size: 8.5, weight: 700 }, 10)}
    <path d="M120 2 V146" stroke="${GRY}" stroke-width=".6" ${AXIS}/>
    <path d="M101 6 H109 V30 H101 Z M131 6 H139 V30 H131 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    <path d="M92 28 H148 V34 H92 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    ${arrow(160, 28, 160, 6, { c: INK, w: 0.9, s: 4 })}${txt(165, 16, 'Avant', { size: 7 })}
    <path d="M70 34 H170 V128 L160 138 H80 L70 128 Z" fill="${YEL}" fill-opacity=".28" stroke="${INK}" stroke-width="1.3" stroke-linejoin="miter"/>
    <path d="M70 116 H170" stroke="${INK}" stroke-width=".7"/>
    <path d="M60 38 H74 V62 H60 Z M166 38 H180 V62 H166 Z" fill="${TYRE}" stroke="${INK}" stroke-width="1.1"/>
    <path class="th-tread" d="M67 40 V60 M173 40 V60" stroke="#80868c" stroke-width="9" stroke-dasharray="1.5 3.5"/>
    <path d="M98 124 H142 V129 H98 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    <g class="th-steer"><path d="M88 116 H100 V136 H88 Z" fill="${TYRE}" stroke="${INK}" stroke-width="1.1"/>
      <path class="th-tread" d="M94 118 V134" stroke="#80868c" stroke-width="7" stroke-dasharray="1.5 3.5"/></g>
    <g class="th-steer"><path d="M140 116 H152 V136 H140 Z" fill="${TYRE}" stroke="${INK}" stroke-width="1.1"/>
      <path class="th-tread" d="M146 118 V134" stroke="#80868c" stroke-width="7" stroke-dasharray="1.5 3.5"/></g>
    <g class="th-turn">
      <path d="M44 134 Q42 108 26.5 97.7" stroke="${BLU}" stroke-width="1.3" fill="none"/>${head(24, 96, -18, -12, BLU, 5)}
      ${lines(4, 145, ['Virage à', 'gauche'], { size: 7.5, fill: BLU, weight: 700, upper: false }, 9)}
    </g>
    <g class="th-hl"><path class="th-hl-fw" d="M56 34 H78 V66 H56 Z M162 34 H184 V66 H162 Z" fill="none" stroke="${BLU}" stroke-width="2.4"/>
      <circle class="th-hl-pv" cx="120" cy="126.5" r="8" fill="none" stroke="${BLU}" stroke-width="2.4"/></g>
    <g class="th-turn-r">${arrow(10, 112, 44, 112, { c: BLU, w: 1.3, s: 5 })}
      ${lines(4, 145, ['Virage à', 'droite'], { size: 7.5, fill: BLU, weight: 700, upper: false }, 9)}</g>
    <g class="th-tri"><path class="th-tri-line" pathLength="100" d="M67 50 L173 50 L120 126.5 Z" fill="${GRN}" fill-opacity=".1" stroke="${INK}" stroke-width="1.4" stroke-linejoin="miter"/>
    <path class="th-tri-pts" d="M65.5 48.5 h3 v3 h-3 Z M171.5 48.5 h3 v3 h-3 Z" fill="${INK}"/></g>
    ${leader(60, 57, 50, 66)}${txt(8, 72, 'Roue avant', { size: 7 })}
    <circle cx="120" cy="126.5" r="3.6" fill="${WHT}" stroke="${INK}" stroke-width="1.1"/><path d="M115 126.5 H125 M120 121.5 V131.5" stroke="${INK}" stroke-width=".7"/>
    ${txt(120, 148, 'Pivot de l\'essieu arrière', { size: 7, anchor: 'middle' })}
    ${txt(120, 157, '(1 seul appui)', { size: 7, anchor: 'middle', fill: GRY })}
    <g class="th-cgin"><g class="th-cg" transform="translate(120 72)">${cgSym(6, YEL)}</g>
    <g transform="translate(185 83)">${cgSym(4)}</g>
    ${lines(192, 82, ['Centre de', 'gravité'], { size: 7 }, 8)}</g>
    <g transform="translate(214 36)"><g class="th-wheel">
      <circle r="13" fill="none" stroke="${INK}" stroke-width="2.6"/><circle r="3" fill="${INK}"/>
      <path d="M0 -3 V-12 M-2.6 1.5 L-10.4 6 M2.6 1.5 L10.4 6" stroke="${INK}" stroke-width="2"/>
      <circle cx="0" cy="-13" r="2" fill="${RED}"/></g></g>
    ${txt(214, 60, 'Volant', { size: 7, anchor: 'middle' })}
    <g class="th-soft">${okBox(180, 101, 9)}${lines(180, 120, ['Conduite', 'douce en S :', 'stable'], { size: 7.5, fill: GRN, weight: 700, upper: false }, 9)}</g>
    <g class="th-hard">${noBox(180, 101, 9)}${lines(180, 120, ['Virage', 'brusque :', 'il bascule'], { size: 7.5, fill: RED, weight: 700, upper: false }, 9)}</g></g>`, 'Triangle de stabilité et centre de gravité : petits mouvements en S, puis virage brusque'),

  'Centre de gravité': svg(`
    ${ground(0, 240, 140)}
    <!-- demande 168 : la scène suit le point lu.
         1 : vitesse 2 fois plus grande, poussée 4 fois plus grande (th-cgt2) ; 2 et 3 : la charge monte, le centre de gravité
         monte ; 4 : freinage brusque, l'arrière se soulève autour de l'essieu avant (th-cgt3) ; 5 : mât incliné vers l'arrière
         (th-cgt4) ; 6 : charge levée, une personne entre sous la charge (croix rouge), puis s'en va (th-cgt5). -->
    <g class="th-cg-tip">
    <g transform="translate(40 140)">${forklift({ forkY: 6, forkCls: 'th-lift' })}
      <!-- position de départ du centre de gravité (tiretée) et son déplacement vers le haut (mât vertical) -->
      <circle cx="60" cy="-50" r="5" fill="none" stroke="${INK}" stroke-width=".8" stroke-dasharray="2 1.5"/>
      ${arrow(60, -57, 60, -70, { c: BLU, w: 1.2, s: 4.5 })}
      <g class="th-cgup"><g transform="translate(60 -50)">${cgSym(5)}</g></g>
    </g>
    </g>
    <!-- personne sous la charge (point 6) -->
    <g class="th-cg-man">
      <circle cx="152" cy="103" r="4.5" fill="${WHT}" stroke="${INK}" stroke-width="1"/>
      ${tube('M152 108 V124', 5, CLOTH)}${tube('M152 124 L148 139 M152 124 L156 139', 3.2, CLOTH)}${tube('M152 111 L146 120 M152 111 L158 120', 2.6, CLOTH)}
      <path class="th-cg-x" d="M140 96 L164 136 M164 96 L140 136" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <!-- cote h : hauteur du centre de gravité au-dessus du sol -->
    <path d="M18 90 H95" stroke="${INK}" stroke-width=".5" stroke-dasharray="2 1.5"/>
    ${dim(22, 140, 22, 90)}${txt(26, 119, 'h', { size: 9, weight: 700, upper: false, ls: 0 })}
    <!-- essieu avant : axe de basculement vers l'avant -->
    <path d="M110 150 V52" stroke="${RED}" stroke-width=".9" ${AXIS}/>
    ${txt(110, 157, 'Essieu avant = axe de basculement', { size: 7, anchor: 'middle', fill: RED })}
    <g class="th-cgt th-cgt0">
      ${lines(150, 14, ['Lever la charge :', 'le centre de gravité', 'monte :'], { size: 8, weight: 500, upper: false, ls: 0 }, 10.5)}
      ${warnTri(150, 39, 10)}${txt(163, 48, 'moins stable', { size: 8, fill: RED, weight: 700, upper: false, ls: 0 })}
    </g>
    <g class="th-cgt th-cgt2">
      ${txt(150, 12, 'Vitesse', { size: 7.5, weight: 700 })}${txt(196, 12, 'Poussée', { size: 7.5, weight: 700 })}
      ${arrow(150, 22, 166, 22, { c: BLU, w: 1.6, s: 4.5 })}${txt(170, 25, '1', { size: 8, weight: 700, upper: false, ls: 0 })}
      <rect x="196" y="18" width="10" height="7" fill="${RED}" stroke="${INK}" stroke-width=".7"/>
      <g class="th-cgv2">
        ${arrow(150, 38, 182, 38, { c: BLU, w: 1.6, s: 4.5 })}${txt(185, 41, '2', { size: 8, weight: 700, upper: false, ls: 0 })}
        <rect x="196" y="34" width="40" height="7" fill="${RED}" stroke="${INK}" stroke-width=".7"/>
        <path d="M206 34 V41 M216 34 V41 M226 34 V41" stroke="${INK}" stroke-width=".6"/>
        ${txt(216, 52, '4 fois plus', { size: 7.5, anchor: 'middle', fill: RED, weight: 700, upper: false, ls: 0 })}
      </g>
    </g>
    <g class="th-cgt th-cgt3">
      ${lines(150, 14, ['Freinage brusque :', 'l\'arrière se soulève'], { size: 8, weight: 500, upper: false, ls: 0 }, 10.5)}
    </g>
    <g class="th-cgt th-cgt4">
      ${lines(150, 14, ['Pour circuler :', 'mât incliné', 'vers l\'arrière'], { size: 8, weight: 500, upper: false, ls: 0 }, 10.5)}
    </g>
    <g class="th-cgt th-cgt5">
      ${lines(150, 14, ['Personne sous', 'la charge'], { size: 8, weight: 500, upper: false, ls: 0 }, 10.5)}
    </g>`, 'Centre de gravité qui monte quand on lève la charge'),

  'Quai et remorque': svg(`
    ${lines(4, 13, ['Retenue engagée + voyant VERT,', 'niveleur appuyé, puis entrer'], { size: 8.5, weight: 500, upper: false, ls: 0 }, 11)}
    <!-- demande 168 : la scène suit le point lu.
         1 : la retenue monte et accroche le pare-chocs, la cale glisse sous la roue, puis le voyant passe au vert ;
         2 : remorque dételée, la chandelle se place à l'avant ; 3 : la remorque part, le bord du quai reste à découvert ;
         4 : le niveleur descend et se pose sur le plancher ; 5 : un chariot entre lentement et s'arrête en douceur. -->
    <path d="M0 96 H92 V132 H0" fill="${CONC}" stroke="${INK}" stroke-width="1.3"/>
    ${txt(6, 126, 'Quai', { size: 7.5, weight: 700 })}
    ${ground(0, 240, 132)}
    <g class="th-q-trl">
      <!-- remorque : caisse, plancher, essieux tandem près de l'arrière, cale du côté opposé au quai -->
      <path d="M128 52 H240 V99 H128 Z" fill="${WHT}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M150 52 V99 M172 52 V99 M194 52 V99 M216 52 V99" stroke="${INK}" stroke-width=".5"/>
      <path d="M128 99 H240 V106 H128 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
      ${txt(184, 70, 'Remorque', { size: 8, weight: 700, anchor: 'middle' })}
      <path d="M146 106 H196 V112 H146 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      ${wheel(159, 120, 11.5, 4.5)}${wheel(184, 120, 11.5, 4.5)}
      <g class="th-q-cale"><path d="M196 131 H208 L196 120 Z" fill="${YEL}" stroke="${INK}" stroke-width="1"/></g>
      ${leader(203, 128, 214, 145)}${txt(206, 152, 'Cale', { size: 7 })}
      <!-- pare-chocs arrière de la remorque -->
      <path d="M130 106 H135 V125 H130 Z M126 121 H139 V125 H126 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <!-- chandelle de soutien à l'avant (remorque dételée) -->
      <g class="th-q-jack"><path d="M226 106 H231 V127 H226 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
        <path d="M222 127 H235 V131 H222 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
        ${txt(238, 47, 'Chandelle', { size: 7, anchor: 'end', weight: 700 })}${leader(230, 49, 229, 108)}</g>
    </g>
    <!-- retenue du quai, qui monte accrocher le pare-chocs -->
    <g class="th-q-ret"><path d="M92 114 H124 V127 H119 V119 H92 Z" fill="${YEL}" stroke="${INK}" stroke-width="1"/></g>
    ${leader(105, 116.5, 100, 145)}${num(84, 144, 1)}${txt(96, 152, 'Retenue', { size: 7 })}
    <!-- niveleur : charnière au bord du quai, lèvre en biseau posée sur le plancher de la remorque (passage en douceur) -->
    <g class="th-leveler"><path d="M88 94 H121 L135 99 H88 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/></g>
    <circle cx="90" cy="96.5" r="1.4" fill="${INK}"/>
    ${leader(97, 96.5, 58, 107)}${num(4, 102, 3)}${txt(16, 110, 'Niveleur', { size: 7 })}
    <!-- chariot qui entre dans la remorque (point 5) -->
    <g class="th-q-fl"><g transform="translate(40 96) scale(.3)">${forklift({ forkY: 6 })}</g></g>
    <!-- bord du quai à découvert (point 3) -->
    <g class="th-q-edge"><path d="M84 82 V95" stroke="${RED}" stroke-width="1.6" stroke-dasharray="2 1.5"/>${warnTri(98, 76, 12)}</g>
    <!-- feu de quai -->
    <path d="M67 80 V96" stroke="${INK}" stroke-width="1.6"/>
    <path d="M55 40 H79 V80 H55 Z" fill="${WHT}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M55 60 H79" stroke="${INK}" stroke-width=".6"/>
    <circle class="th-dock-red" cx="67" cy="50" r="6" fill="${RED}" stroke="${INK}" stroke-width="1"/>
    <circle class="th-dock-green" cx="67" cy="70" r="6" fill="${GRN}" stroke="${INK}" stroke-width="1"/>
    ${leader(55, 70, 46, 70)}${num(3, 66, 2)}${txt(14, 73, 'Voyant', { size: 7 })}`, 'Remorque retenue au quai, voyant vert et niveleur'),

  'Pentes et rampes': svg(`
    <path d="M0 150 L240 74 V150 Z" fill="${CONC}"/>
    ${hatchUnder(0, 150, 240, 74, { d: 5, step: 4.2 })}
    <path d="M0 150 L240 74" stroke="${INK}" stroke-width="1.5"/>
    ${ground(0, 240, 150, { d: 4, step: 4 })}
    <!-- demande 168 : la scène suit le point lu.
         Point 2 (chargé) : le chariot, charge du côté du haut, monte en avançant puis redescend en reculant.
         Point 3 (à vide) : le chariot, contrepoids du côté du haut, monte en reculant puis redescend en avançant.
         Point 4 (stationner) : les fourches descendent au sol, puis une cale bloque la roue arrière. -->
    <g class="th-sl-load">
      <g class="th-climb">
        <g transform="translate(46 141) rotate(-17.6) scale(.72)">${forklift({ forkY: 4, forkCls: 'th-sl-fork' })}
          <path class="th-sl-chock" d="M-3 0 H9 L6 -7 Z" fill="${YEL}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></g>
        <g class="th-up">${arrow(4, 141, 26, 134, { c: BLU, w: 1.6, s: 6 })}</g>
        <g class="th-down">${arrow(180, 79, 158, 86, { c: BLU, w: 1.6, s: 6 })}</g>
      </g>
      ${txt(4, 15, 'Charge du côté du haut', { size: 8.5, weight: 700, ls: 0.06 })}
      ${txt(4, 31, '▲ Montée : marche avant', { size: 8.5, fill: BLU, weight: 700, upper: false, ls: 0, cls: 'th-up' })}
      ${txt(4, 42, '▼ Descente : marche arrière', { size: 8.5, fill: BLU, weight: 700, upper: false, ls: 0, cls: 'th-down' })}
    </g>
    <g class="th-sl-empty">
      <g class="th-climb-e">
        <g transform="translate(120 123.5) rotate(-17.6) scale(-.72 .72)">${forklift({ forkY: 4, load: false })}</g>
        <g class="th-eup">${arrow(126, 103, 148, 96, { c: BLU, w: 1.6, s: 6 })}</g>
        <g class="th-edown">${arrow(26, 133, 4, 140, { c: BLU, w: 1.6, s: 6 })}</g>
      </g>
      ${txt(4, 15, 'À vide : contrepoids du côté du haut', { size: 8.5, weight: 700, ls: 0.06 })}
      ${txt(4, 31, '▲ Montée : marche arrière', { size: 8.5, fill: BLU, weight: 700, upper: false, ls: 0, cls: 'th-eup' })}
      ${txt(4, 42, '▼ Descente : marche avant', { size: 8.5, fill: BLU, weight: 700, upper: false, ls: 0, cls: 'th-edown' })}
    </g>
    <path d="M4 19 H140" stroke="${INK}" stroke-width=".7"/>`, 'Chariot dans une rampe : chargé, la charge reste du côté du haut ; à vide, le contrepoids reste du côté du haut'),

  'Charges spéciales': svg(`
    ${txt(4, 12, 'Charge longue', { size: 8, weight: 700 })}
    ${txt(4, 21, 'Vue de dessus', { size: 7, fill: GRY })}
    ${hatchRect(112, 24, 10, 30)}${hatchRect(112, 112, 10, 30)}
    <path d="M117 56 V110" stroke="${GRY}" stroke-width=".6" ${AXIS}/>
    ${txt(117, 152, 'Porte', { size: 7, anchor: 'middle' })}
    <g class="th-swing">
      <path d="M20 66 H58 V100 H20 Z" fill="${YEL}" stroke="${INK}" stroke-width="1.2"/>
      <path d="M24 70 H52 V96 H24 Z" fill="none" stroke="${INK}" stroke-width=".6"/>
      <path d="M58 64 H64 V102 H58 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <path class="th-cs-t1" d="M64 70 H86 V75 H64 Z" fill="${STEEL}" stroke="${INK}" stroke-width=".9"/>
      <path class="th-cs-t2" d="M64 91 H86 V96 H64 Z" fill="${STEEL}" stroke="${INK}" stroke-width=".9"/>
      <path d="M78 32 H88 V134 H78 Z" fill="${KRAFT}" stroke="${INK}" stroke-width="1.1"/>
      <path d="M81 36 V130 M85 34 V132" stroke="${INK}" stroke-width=".45"/>
    </g>
    <!-- choc : les deux bouts de la poutre frappent les montants -->
    <g class="th-hit">
      <path d="M110 36 l-6 -5 M110 42 h-8 M110 48 l-6 5 M110 118 l-6 -5 M110 124 h-8 M110 130 l-6 5" stroke="${RED}" stroke-width="1.4"/>
      ${txt(110, 18, 'Choc', { size: 8.5, fill: RED, weight: 800, anchor: 'end' })}
    </g>
    <path d="M130 4 V156" stroke="${INK}" stroke-width=".6"/>
    ${txt(138, 12, 'Charge instable', { size: 8, weight: 700 })}
    <g class="th-cs-bad">${noBox(138, 22, 10)}${lines(152, 29, ['Pas emballée :', 'à refaire'], { size: 7.5, fill: RED, weight: 700, upper: false }, 9)}</g>
    <g class="th-cs-good">${okBox(138, 22, 10)}${txt(152, 31, 'Emballée', { size: 7.5, fill: GRN, weight: 700, upper: false })}</g>
    ${ground(132, 240, 140)}
    <path d="M150 133 H220 V135 H150 Z M150 138.5 H220 V140 H150 Z" fill="${KRAFT}" stroke="${INK}" stroke-width=".8"/>
    <path d="M150 135 H156 V138.5 H150 Z M182 135 H188 V138.5 H182 Z M214 135 H220 V138.5 H214 Z" fill="${KRAFT}" stroke="${INK}" stroke-width=".8"/>
    <g class="th-wobble">
      <path d="M154 111 H182 V133 H154 Z M184 111 H212 V133 H184 Z M160 89 H188 V111 H160 Z M186 89 H212 V111 H186 Z M168 67 H198 V89 H168 Z" fill="${KRAFT}" stroke="${INK}" stroke-width="1"/>
      <path d="M154 122 H182 M184 122 H212 M160 100 H188 M186 100 H212 M168 78 H198" stroke="${INK}" stroke-width=".45"/>
    </g>
    <!-- demande 168 : point 3, la charge longue frappe les montants ; point 2, la pile oscille, puis la pellicule l'enveloppe ;
         point 4, le positionneur écarte les fourches -->
    <g class="th-cs-film">
      <path d="M152 66 H214 V134 H152 Z" fill="#78b9d9" fill-opacity=".35" stroke="#2b7399" stroke-width="1"/>
      <path d="M152 80 L214 70 M152 98 L214 88 M152 116 L214 106 M152 132 L214 124" stroke="#2b7399" stroke-width=".6"/>
    </g>`, 'Charge longue qui frappe les montants d\'une porte, et charge instable qui oscille'),

  'Propane et batteries': svg(`
    <path d="M120 4 V156" stroke="${INK}" stroke-width=".6"/>
    ${ground(0, 118, 120)}${ground(122, 240, 120)}
    <!-- demande 168 : la scène suit le point lu ; la moitié dont la voix ne parle pas s'estompe.
         3 : le robinet de la bouteille se ferme ; 4 : l'hydrogène monte de la batterie ;
         5 : une étincelle à la prise ; le chargeur s'éteint, puis la prise se débranche sans étincelle. -->
    <g class="th-pb-l">
    <!-- bouteille de propane : collet de protection, robinet, corps, pied -->
    <g transform="translate(38 0)">
      <path d="M6 116 V112 H40 V116 H46 V120 H0 V116 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <path d="M2 40 A21 9 0 0 1 44 40 V104 A21 9 0 0 1 2 104 Z" fill="${WHT}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M2 52 H44 M2 92 H44" stroke="${INK}" stroke-width=".6"/>
      <path d="M8 34 V18 H16 V24 H30 V18 H38 V34" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <path d="M20 31 V25 H26 V31 Z" fill="${STEEL}" stroke="${INK}" stroke-width=".9"/><path class="th-pb-valve" d="M17 23 H29" stroke="${INK}" stroke-width="1.8"/>
      ${warnTri(16, 62, 14)}
      ${leader(23, 23, 0, 14)}${txt(-34, 17, 'Robinet', { size: 7 })}
    </g>
    ${txt(61, 134, 'Propane :', { size: 8, weight: 700, anchor: 'middle' })}
    ${txt(61, 144, 'aire désignée, gants', { size: 7.5, weight: 500, anchor: 'middle', upper: false, ls: 0 })}
    </g>
    <g class="th-pb-r">
    <!-- batterie de traction : bac, éléments, bornes ; bulles d'hydrogène qui montent -->
    <g transform="translate(150 60)">
      <path d="M0 16 H64 V60 H0 Z" fill="${WHT}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M0 22 H64 M16 22 V60 M32 22 V60 M48 22 V60" stroke="${INK}" stroke-width=".6"/>
      <path d="M10 8 H20 V16 H10 Z M44 8 H54 V16 H44 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <path d="M12 42 H20 M16 38 V46 M44 42 H52" stroke="${INK}" stroke-width="1.4"/>
      <circle class="th-bubble" cx="22" cy="0" r="3.5" fill="${WHT}" stroke="${BLU}" stroke-width="1"/><circle class="th-bubble b2" cx="44" cy="0" r="2.8" fill="${WHT}" stroke="${BLU}" stroke-width="1"/>
      ${txt(66, -8, 'H₂', { size: 8, fill: BLU, weight: 700, upper: false })}
    </g>
    <!-- chargeur et prise (point 5) -->
    <g class="th-pb-chg">
      <path d="M222 22 H238 V50 H222 Z" fill="${WHT}" stroke="${INK}" stroke-width="1.1"/>
      <circle class="th-pb-on" cx="230" cy="30" r="3" fill="${GRN}" stroke="${INK}" stroke-width=".7"/>
      <g class="th-pb-plug"><path d="M230 50 V54 Q230 58 222 58 H200 V62" fill="none" stroke="${INK}" stroke-width="1.6"/>
        <path d="M196 62 H204 V68 H196 Z" fill="${GRY}" stroke="${INK}" stroke-width=".8"/></g>
      <path class="th-pb-spark" d="M199 62 l2 -5 l1 4 l4 -3 l-2 5 l5 1 l-5 2 l2 4 l-4 -2 l-2 4 l-1 -4 l-4 1 l3 -3 l-4 -2 Z" fill="${YEL}" stroke="${RED}" stroke-width=".8"/>
    </g>
    ${txt(182, 134, 'Batterie :', { size: 8, weight: 700, anchor: 'middle' })}
    ${txt(182, 144, 'poste ventilé (hydrogène)', { size: 7.5, weight: 500, anchor: 'middle', upper: false, ls: 0 })}
    </g>`, 'Bouteille de propane dans l\'aire prévue et batterie qui dégage de l\'hydrogène'),

  'Circulation et piétons': svg(`
    <!-- demande 168 : la scène suit le point lu. 1 : il klaxonne ;
         2 : un piéton entre dans la zone, le chariot s'immobilise ; 3 : le chariot roule, charge basse ; 6 : le chariot stationné, à droite. -->
    <g class="th-cp-l">
    <path d="M0 140 H158" stroke="${INK}" stroke-width="1.5"/><path d="M0 149 H158" stroke="${INK}" stroke-width=".7"/>
    <path class="th-road" d="M0 144.5 H158" stroke="${YEL}" stroke-width="3" stroke-dasharray="14 10"/>
    <g transform="translate(6 140) scale(.85)">${forklift({ forkY: 8, tilt: 6 })}
      <g class="th-horn"><path d="M97 -86 l9 -5 M98 -80 h11 M97 -74 l9 5" stroke="${BLU}" stroke-width="1.6"/></g>
    </g>
    <!-- cote : hauteur des fourches au-dessus du sol -->
    <path d="M117 128.5 H127" stroke="${INK}" stroke-width=".5"/>
    ${dim(124, 140, 124, 128.5)}${txt(126, 125, '10–15 cm', { size: 7, weight: 700, upper: false, ls: 0, cls: 'th-cp-dim' })}
    ${lines(4, 14, ['Charge basse, inclinée', 'vers l\'arrière ; klaxon', 'aux intersections'], { size: 8.5, weight: 500, upper: false, ls: 0 }, 11)}
    <g class="th-cp-man">
      <circle cx="148" cy="99" r="4.5" fill="${WHT}" stroke="${INK}" stroke-width="1"/>
      ${tube('M148 104 V120', 5, CLOTH)}${tube('M148 120 L144 138 M148 120 L152 138', 3.2, CLOTH)}${tube('M148 107 L142 116 M148 107 L154 116', 2.6, CLOTH)}
    </g>
    </g>
    <path d="M160 4 V156" stroke="${INK}" stroke-width=".6"/>
    <g class="th-cp-r">
    <!-- chariot stationné hors du passage : fourches au sol, frein serré, clé retirée ; extincteur dégagé -->
    ${ground(162, 240, 118)}
    <g transform="translate(163 118) scale(.45)">${forklift({ forkY: 1, load: false, tilt: -2 })}</g>
    <rect x="166" y="22" width="13" height="13" fill="${BLU}" stroke="${INK}" stroke-width=".8"/>${txt(172.5, 32, 'P', { size: 10, fill: WHT, anchor: 'middle', weight: 800, ls: 0 })}
    <path d="M238 60 V118" stroke="${INK}" stroke-width="1.2"/>
    <path d="M228 92 H235 V114 H228 Z" fill="${RED}" stroke="${INK}" stroke-width=".9"/><path d="M230 92 V88 H233 V92 M233 89 H237" stroke="${INK}" stroke-width="1"/>
    ${txt(200, 132, 'Stationnement', { size: 7.5, anchor: 'middle', weight: 700 })}
    ${txt(200, 142, 'fourches au sol, frein', { size: 7.5, anchor: 'middle', weight: 500, upper: false, ls: 0 })}
    ${txt(200, 151, 'serré, clé retirée', { size: 7.5, anchor: 'middle', weight: 500, upper: false, ls: 0 })}
    </g>`, 'Chariot qui circule charge basse en klaxonnant, et chariot stationné fourches au sol, hors du passage'),

  'Levage de personnes': svg(`
    ${txt(120, 11, 'Plateforme de travail approuvée', { size: 8.5, anchor: 'middle', weight: 700, ls: 0.06 })}
    <g transform="translate(100 18)">
      <path d="M0 0 H5 V106 H0 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
      <path d="M5 101 H67 V104 H5 Z" fill="${STEEL}" stroke="${INK}" stroke-width=".9"/>
      <path class="th-lp-lock" d="M5 84 H9 V90 H5 Z" fill="${RED}" stroke="${INK}" stroke-width=".8"/>
      <!-- personne : jambes, bottes, tronc avec harnais, bras au garde-corps, tête et casque -->
      <path d="M31 52 H36 V91 H31 Z M37 52 H42 V91 H37 Z" fill="${CLOTH}" stroke="${INK}" stroke-width=".9"/>
      <path d="M30 90 H37 V94 H30 Z M36 90 H44 V94 H36 Z" fill="${TYRE}" stroke="${INK}" stroke-width=".8"/>
      ${tube('M31 32 L23 42', 4.2, CLOTH)}${tube('M42 32 L50 42', 4.2, CLOTH)}
      <path d="M30 28 H43 V53 H30 Z" fill="${CLOTH}" stroke="${INK}" stroke-width="1"/>
      <path d="M31 29 L42 50 M42 29 L31 50 M30 50 H43 M31 53 L33 58 M42 53 L40 58" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="36.5" cy="21" r="5.5" fill="${WHT}" stroke="${INK}" stroke-width="1"/>
      <path d="M30 18 L31.5 12.5 L36.5 10.5 L41.5 12.5 L43 18 Z" fill="${YEL}" stroke="${INK}" stroke-width=".9"/><path d="M28.5 18 H44.5" stroke="${INK}" stroke-width="1.3"/>
      <!-- longe : du dos du harnais au point d'ancrage de la plateforme -->
      <g class="th-lp-longe"><path d="M42 30 L52 28 L60 37" stroke="${INK}" stroke-width="1.3" fill="none" stroke-dasharray="3 1"/>
      <circle cx="60" cy="40" r="2.6" fill="${WHT}" stroke="${INK}" stroke-width="1.3"/></g>
      <!-- plateforme : plancher, plinthe, montants, garde-corps et lisse intermédiaire -->
      <path d="M8 94 H66 V101 H8 Z" fill="${YEL}" stroke="${INK}" stroke-width="1"/>
      <path d="M8 87 H66 V94 H8 Z" fill="none" stroke="${INK}" stroke-width="1"/>
      ${tube('M9.5 94 V41.5 H64.5 V94', 3.2, YEL)}${tube('M9.5 64.5 H64.5', 2.8, YEL)}
    </g>
    ${leader(128, 59.5, 66, 44)}${txt(4, 46, 'Garde-corps', { size: 7.5, weight: 700 })}
    ${leader(107, 105, 66, 96)}${txt(4, 94, 'Verrouillée', { size: 7.5, weight: 700 })}${txt(4, 103, 'au tablier', { size: 7.5, weight: 700 })}
    ${leader(160, 58, 176, 46)}${txt(178, 44, 'Harnais', { size: 7.5, weight: 700, fill: RED, upper: false, ls: 0 })}${txt(178, 53, 'à l\'ancrage', { size: 7.5, weight: 700, fill: RED, upper: false, ls: 0 })}
    <!-- demande 168 : 1, l'interdiction clignote ; 2, le verrou au tablier s'allume ; 3, la longe s'attache à l'ancrage -->
    <g class="th-lp-no">${noBox(26, 136, 10)}${txt(40, 144, 'Jamais sur les fourches ni sur une palette', { size: 7.5, weight: 600, upper: false, ls: 0 })}</g>`, 'Personne levée dans une plateforme de travail verrouillée, avec garde-corps et harnais attaché au point d\'ancrage'),
};

// Dessins des catégories de la page « Le chariot » : même style que les vignettes de la section Sécurité
// (trait noir, chariot jaune, repères et étiquettes techniques). Cadre 240 × 120 (tuile plus basse).
const csvg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 120" role="img" aria-label="${label}">${body}</svg>`;
// même ordre que PART_CATS (parts.js)
export const CAT_ILLUS = [
  // Vue d'ensemble : le chariot de profil et ses grandes parties
  csvg(`${ground(8, 232, 112)}<g transform="translate(66 112)">${forklift({ forkY: 4, load: false })}</g>
    ${leader(100, 26, 70, 14)}${txt(8, 12, 'Toit protecteur', { size: 9 })}
    ${leader(154, 40, 128, 26)}${txt(106, 28, 'Mât', { size: 9 })}
    ${leader(70, 82, 40, 90)}${txt(8, 100, 'Contrepoids', { size: 9 })}
    ${leader(184, 107, 200, 96)}${txt(186, 92, 'Fourches', { size: 9 })}`, 'Vue d\'ensemble du chariot'),
  // Poste de conduite : siège, ceinture bouclée, volant
  csvg(`${ground(8, 232, 112)}
    <path d="M60 104 V70 H112 L118 104 Z" fill="${GRY}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M60 70 V26 L66 20 H80 L86 70 Z" fill="${GRY}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M64 44 L108 78" stroke="${RED}" stroke-width="4"/><rect x="100" y="72" width="12" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1" transform="rotate(37 106 76)"/>
    <ellipse cx="166" cy="46" rx="26" ry="9" fill="none" stroke="${INK}" stroke-width="3.4" transform="rotate(-24 166 46)"/>
    <path d="M166 46 L180 104" stroke="${INK}" stroke-width="3"/><circle cx="166" cy="46" r="3.4" fill="${INK}"/>
    ${leader(74, 30, 40, 14)}${txt(8, 12, 'Siège', { size: 9 })}
    ${leader(90, 63, 40, 88)}${txt(8, 98, 'Ceinture', { size: 9 })}
    ${leader(188, 38, 206, 18)}${txt(196, 14, 'Volant', { size: 9 })}`, 'Poste de conduite'),
  // Pédales et commandes : leviers hydrauliques (rouge levée, bleu inclinaison, vert positionneur) et pédales
  csvg(`${ground(8, 232, 112)}
    <rect x="40" y="70" width="88" height="10" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    ${[[58, RED], [84, BLU], [110, GRN]].map(([x, c]) => `<path d="M${x} 70 L${x - 4} 34" stroke="${INK}" stroke-width="3"/><circle cx="${x - 4}" cy="30" r="7" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`).join('')}
    <path d="M156 104 L188 84 L194 90 L164 108 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M196 104 L222 88 L228 94 L204 108 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    ${txt(84, 96, 'Leviers', { size: 9, anchor: 'middle' })}${txt(192, 72, 'Pédales', { size: 9, anchor: 'middle' })}`, 'Pédales et commandes'),
  // Mât et levage : charge levée, cote de la hauteur, flèche de la levée
  csvg(`${ground(8, 232, 112)}<g transform="translate(40 112)">${forklift({ forkY: 52, load: true, loadH: 20 })}</g>
    ${arrow(196, 100, 196, 44, { c: BLU, w: 1.6, s: 6 })}${txt(202, 76, 'Levée', { size: 9 })}
    ${dim(178, 110, 178, 60)}${txt(8, 18, 'Mât, chaînes', { size: 9 })}${txt(8, 30, 'et tablier', { size: 9 })}`, 'Mât et levage'),
  // Signalisation et sécurité : gyrophare, klaxon, alarme de recul, extincteur
  csvg(`${ground(8, 232, 112)}
    <rect x="30" y="84" width="46" height="10" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M36 84 C36 60 70 60 70 84 Z" fill="${YEL}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M53 40 V52 M24 56 L33 63 M82 56 L73 63" stroke="${INK}" stroke-width="2"/>
    <path d="M108 70 H122 L140 58 V94 L122 82 H108 Z" fill="${GRY}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M150 64 C158 72 158 80 150 88 M158 56 C170 68 170 84 158 96" stroke="${BLU}" stroke-width="2.2" fill="none"/>
    <rect x="190" y="48" width="20" height="46" rx="6" fill="${RED}" stroke="${INK}" stroke-width="1.2"/><path d="M194 48 V40 H208 L214 44" stroke="${INK}" stroke-width="2" fill="none"/>
    ${txt(53, 108, 'Gyrophare', { size: 8.5, anchor: 'middle' })}${txt(126, 108, 'Klaxon', { size: 8.5, anchor: 'middle' })}${txt(200, 106, 'Extincteur', { size: 8.5, anchor: 'middle' })}`, 'Signalisation et sécurité'),
];
