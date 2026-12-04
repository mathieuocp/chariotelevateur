// Schéma de la manette de jeu (disposition Xbox) : chaque fonction du simulateur reliée à son bouton.
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).

// [x, y] du bouton sur le dessin, côté de l'étiquette, hauteur de l'étiquette, fonction, nom du bouton
const LABELS = [
  // côté gauche
  { at: [335, 118], side: 'L', y: 70, fn: 'Reculer', btn: 'Gâchette gauche (LT)' },
  { at: [320, 158], side: 'L', y: 150, fn: 'Regarder derrière', btn: 'Bouton supérieur gauche (LB)' },
  { at: [330, 235], side: 'L', y: 228, fn: 'Diriger', btn: 'Manche gauche' },
  { at: [424, 232], side: 'L', y: 300, fn: 'Moteur (marche · arrêt)', btn: 'Bouton Affichage ⧉' },
  { at: [476, 232], side: 'L', y: 370, fn: 'Pause', btn: 'Bouton Menu ☰' },
  { at: [409, 300], side: 'L', y: 440, fn: 'Fourches : écarter → · rapprocher ←', btn: 'Pavé directionnel' },
  { at: [385, 276], side: 'L', y: 510, fn: 'Quai : niveleur ↑ · retenue ↓', btn: 'Pavé directionnel' },
  // côté droit
  { at: [565, 118], side: 'R', y: 70, fn: 'Avancer', btn: 'Gâchette droite (RT)' },
  { at: [580, 158], side: 'R', y: 150, fn: 'Frein de stationnement', btn: 'Bouton supérieur droit (RB)' },
  { at: [580, 206], side: 'R', y: 228, fn: 'Caméra', btn: 'Bouton Y' },
  { at: [614, 240], side: 'R', y: 300, fn: 'Frein', btn: 'Bouton B' },
  { at: [546, 240], side: 'R', y: 370, fn: 'Ceinture', btn: 'Bouton X' },
  { at: [580, 274], side: 'R', y: 440, fn: 'Klaxon', btn: 'Bouton A' },
  { at: [515, 300], side: 'R', y: 510, fn: 'Lever ↕ · Incliner ↔', btn: 'Manche droit' },
];
// le dessin de la manette (coordonnées 0–900) est réduit et centré dans un cadre plus large pour les étiquettes
const K = 0.85, T = (x, y) => [650 + (x - 450) * K, 300 + (y - 290) * K];

export function padDiagramSVG() {
  const lines = LABELS.map((l) => {
    const [ax, ay] = T(...l.at);
    const x = l.side === 'L' ? 375 : 925;
    const ex = l.side === 'L' ? x + 14 : x - 14;
    const anchor = l.side === 'L' ? 'end' : 'start';
    return `<polyline points="${x},${l.y} ${ex},${l.y} ${ax},${ay}" class="pd-lead"/>
      <circle cx="${ax}" cy="${ay}" r="4.5" class="pd-dot"/>
      <text x="${x + (l.side === 'L' ? -6 : 6)}" y="${l.y - 3}" text-anchor="${anchor}" class="pd-fn">${l.fn}</text>
      <text x="${x + (l.side === 'L' ? -6 : 6)}" y="${l.y + 19}" text-anchor="${anchor}" class="pd-btn">${l.btn}</text>`;
  }).join('');
  const face = (cx, cy, col, t) => `<circle cx="${cx}" cy="${cy}" r="15" fill="${col}" stroke="#111" stroke-width="2"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" class="pd-key">${t}</text>`;
  return `<svg class="pad-diagram" viewBox="0 0 1300 550" role="img" aria-label="Schéma de la manette : fonction de chaque bouton">
    <g transform="translate(650 300) scale(${K}) translate(-450 -290)">
    <!-- gâchettes et boutons supérieurs -->
    <rect x="296" y="104" width="78" height="40" rx="14" class="pd-trig"/><text x="335" y="130" text-anchor="middle" class="pd-mark">LT</text>
    <rect x="526" y="104" width="78" height="40" rx="14" class="pd-trig"/><text x="565" y="130" text-anchor="middle" class="pd-mark">RT</text>
    <rect x="270" y="146" width="122" height="24" rx="11" class="pd-bump"/><text x="331" y="163" text-anchor="middle" class="pd-mark">LB</text>
    <rect x="508" y="146" width="122" height="24" rx="11" class="pd-bump"/><text x="569" y="163" text-anchor="middle" class="pd-mark">RB</text>
    <!-- corps -->
    <path class="pd-body" d="M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z"/>
    <!-- manches -->
    <circle cx="330" cy="235" r="34" class="pd-well"/><circle cx="330" cy="235" r="23" class="pd-stick"/>
    <circle cx="515" cy="300" r="34" class="pd-well"/><circle cx="515" cy="300" r="23" class="pd-stick"/>
    <!-- pavé directionnel -->
    <path class="pd-dpad" d="M374,268 h22 v21 h21 v22 h-21 v21 h-22 v-21 h-21 v-22 h21 Z"/>
    <!-- Affichage et Menu -->
    <circle cx="424" cy="232" r="11" class="pd-small"/><text x="424" y="237" text-anchor="middle" class="pd-sym">⧉</text>
    <circle cx="476" cy="232" r="11" class="pd-small"/><text x="476" y="237" text-anchor="middle" class="pd-sym">☰</text>
    <!-- boutons A B X Y -->
    ${face(580, 206, '#f2c200', 'Y')}${face(614, 240, '#d9342b', 'B')}${face(546, 240, '#2f6fd6', 'X')}${face(580, 274, '#2e9e4f', 'A')}
    </g>
    ${lines}
  </svg>`;
}

// Carte simple des commandes de la manette : fonctions regroupées par tâche, chaque bouton dessiné
// comme une pastille (couleur et marquage de la manette Xbox ; nom français en info-bulle et en clair).
const B = (k, name) => {
  const face = { A: 'pb-a', B: 'pb-b', X: 'pb-x', Y: 'pb-y' }[k];
  const cls = face ? `pb pb-face ${face}` : /^[LR]T$/.test(k) ? 'pb pb-trig' : /^[LR]B$/.test(k) ? 'pb pb-bump' : /^[GD]$/.test(k) ? 'pb pb-stick' : 'pb pb-misc';
  return `<span class="${cls}" title="${name}">${k}</span>`;
};
const PAD_GROUPS = [
  ['Démarrer', [
    [B('X', 'Bouton X'), 'Ceinture'], [B('⧉', 'Bouton Affichage'), 'Moteur'], [B('RB', 'Bouton supérieur droit'), 'Frein P'],
  ]],
  ['Rouler', [
    [B('RT', 'Gâchette droite'), 'Avancer'], [B('LT', 'Gâchette gauche'), 'Reculer'], [B('B', 'Bouton B'), 'Freiner'],
    [B('G', 'Manche gauche'), 'Diriger (manche gauche)'],
  ]],
  ['Fourches', [
    [B('D', 'Manche droit'), 'Lever ↕ · incliner ↔ (manche droit)'], [B('✛', 'Pavé directionnel'), 'Écarter → ←'],
  ]],
  ['Autres', [
    [B('A', 'Bouton A'), 'Klaxon'], [B('LB', 'Bouton supérieur gauche'), 'Regarder derr.'], [B('Y', 'Bouton Y'), 'Caméra'], [B('☰', 'Bouton Menu'), 'Pause'],
  ]],
];
export function padCardHTML(big) {
  return `<div class="padcard${big ? ' big' : ''}">${PAD_GROUPS.map(([t, rows]) => `<div class="pc-group"><div class="pc-t">${t}</div>${
    rows.map(([b, l]) => `<span class="pc-row">${b}<span>${l}</span></span>`).join('')}</div>`).join('')}</div>`;
}
