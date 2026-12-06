// Schéma de la manette de jeu (disposition Xbox) : chaque fonction du simulateur reliée à son bouton.
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).

// [x, y] du bouton sur le dessin, côté de l'étiquette, hauteur de l'étiquette, fonction, nom du bouton
const LABELS = [
  // côté gauche
  { at: [335, 118], side: 'L', y: 70, fn: 'Freiner, puis reculer', btn: 'Gâchette gauche (LT)' },
  { at: [320, 158], side: 'L', y: 150, fn: 'Freiner · maintenu 1 s à l\'arrêt : frein de stationnement', btn: 'Bouton supérieur gauche (LB)' },
  { at: [330, 235], side: 'L', y: 228, fn: 'Diriger (volant) · enfoncé : Où suis-je ?', btn: 'Manche gauche' },
  { at: [424, 232], side: 'L', y: 300, fn: 'Moteur (marche · arrêt)', btn: 'Bouton Affichage ⧉' },
  { at: [476, 232], side: 'L', y: 370, fn: 'Pause', btn: 'Bouton Menu ☰' },
  { at: [409, 300], side: 'L', y: 440, fn: 'Fourches : écarter ← · rapprocher →', btn: 'Pavé directionnel' },
  { at: [385, 276], side: 'L', y: 510, fn: 'Caméra proche ↑ · loin ↓ (au quai : niveleur · retenue)', btn: 'Pavé directionnel' },
  // côté droit
  { at: [565, 118], side: 'R', y: 70, fn: 'Avancer', btn: 'Gâchette droite (RT)' },
  { at: [580, 158], side: 'R', y: 150, fn: 'Ceinture', btn: 'Bouton supérieur droit (RB)' },
  { at: [580, 206], side: 'R', y: 228, fn: 'Caméra', btn: 'Bouton du haut (Y)' },
  { at: [546, 240], side: 'R', y: 370, fn: 'Klaxon', btn: 'Bouton de gauche (X)' },
  { at: [580, 274], side: 'R', y: 440, fn: 'Regarder derrière (maintenir)', btn: 'Bouton du bas (A)' },
  { at: [515, 300], side: 'R', y: 510, fn: 'Lever ↕ · Incliner ↔ · enfoncé : faire le tour', btn: 'Manche droit' },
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
// [marquage, nom français (Loi 101 : le nom d'abord), fonction]
const PAD_GROUPS = [
  ['Démarrer', [
    ['RB', 'bouton supérieur droit (RB)', 'Ceinture'], ['⧉', 'bouton Affichage ⧉', 'Moteur'], ['LB', 'bouton supérieur gauche (LB) maintenu 1 s, à l\'arrêt', 'Frein P (serrer · desserrer)'],
  ]],
  ['Rouler', [
    ['RT', 'gâchette droite (RT)', 'Avancer'], ['LT', 'gâchette gauche (LT)', 'Freiner, puis reculer'], ['LB', 'bouton supérieur gauche (LB)', 'Freiner (frein de service)'],
    ['G', 'manche gauche', 'Diriger (volant)'],
  ]],
  ['Fourches', [
    ['D', 'manche droit', 'Lever ↕ · incliner ↔'], ['✛', 'pavé directionnel', 'Écarter ← · rapprocher →'],
  ]],
  ['Autres', [
    ['X', 'bouton de gauche (X)', 'Klaxon'], ['A', 'bouton du bas (A)', 'Regarder derrière'], ['Y', 'bouton du haut (Y)', 'Caméra'],
    ['L3', 'manche gauche enfoncé', 'Où suis-je ?'], ['R3', 'manche droit enfoncé', 'Faire le tour'], ['☰', 'bouton Menu ☰', 'Pause'],
  ]],
];
export function padCardHTML(big) {
  return `<div class="padcard${big ? ' big' : ''}">${PAD_GROUPS.map(([t, rows]) => `<div class="pc-group"><div class="pc-t">${t}</div>${
    rows.map(([k, name, l]) => `<span class="pc-row">${B(k, name)}<span>${l}<small class="pc-name">${name}</small></span></span>`).join('')}</div>`).join('')}</div>`;
}

// Petite manette dessinée : chaque bouton porte l'icône de sa fonction (sans lignes ni étiquettes).
// Icônes dessinées sur une grille 24 × 24, centrées sur le bouton.
const IC = {
  fwd: '<path d="M12 3l7 9h-4.5v9h-5v-9H5z" class="f"/>',
  rev: '<path d="M12 21l7-9h-4.5V3h-5v9H5z" class="f"/>',
  brake: '<circle cx="12" cy="12" r="5.5"/><path d="M5 5.5a9.5 9.5 0 0 0 0 13M19 5.5a9.5 9.5 0 0 1 0 13M12 9v3.2M12 14.6v.4"/>',
  horn: '<path d="M3 9.5h4l6-5v15l-6-5H3z" class="f"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  belt: '<circle cx="12" cy="5" r="2.6"/><path d="M7.5 21v-6.5a4.5 4.5 0 0 1 9 0V21M8 10.5 16.5 19"/>',
  cam: '<rect x="2.5" y="7" width="13.5" height="10" rx="2"/><path d="M16 10.5l5.5-3v9l-5.5-3z"/>',
  eye: '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
  park: '<circle cx="12" cy="12" r="9"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
  key: '<circle cx="7.5" cy="12" r="4"/><path d="M11.5 12H21M18 12v3M21 12v2.5"/>',
  pause: '<path d="M8.5 6v12M15.5 6v12"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M12 14.4V21M9.9 13.1 3.6 16M14.1 13.1 20.4 16M3.5 11h6M14.5 11h6"/>',
  lift: '<path d="M6 2.5v19M6 19h13"/><path d="M15 3.5v9M12.5 6 15 3.5 17.5 6M12.5 10 15 12.5 17.5 10"/><path d="M2.5 9a6 6 0 0 0 0 7" />',
  spread: '<path d="M6 5v12H3M18 5v12h3"/><path d="M9 11h6M10.7 9.3 9 11l1.7 1.7M13.3 9.3 15 11l-1.3 1.7"/>',
};
const ic = (k, x, y, s, cls = '') => `<g class="pi ${cls}" transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})">${IC[k] || ''}</g>`;
// Couleurs de fonction (mêmes repères que dans la cabine) : vert = avancer, orange = reculer,
// ambre = frein de stationnement, rouge = levée (manche gauche), vert = positionneur (pavé directionnel).
export function padIconsSVG() {
  const btn = (id, x, y, r, fill, k, s, name, cls = '') => `<g class="pbtn" data-b="${id}"><title>${name}</title><circle cx="${x}" cy="${y}" r="${r + 7}" class="pd-halo"/><circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" class="pd-face"/>${ic(k, x, y, s, cls)}</g>`;
  const rect = (id, x, y, w, h, rx, fill, cls, name, icon) => `<g class="pbtn" data-b="${id}"><title>${name}</title><rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 14}" rx="${rx + 7}" class="pd-halo"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}" style="fill:${fill}"/>${icon}</g>`;
  const stick = (id, x, y, ring, k, s, name) => `<g class="pbtn" data-b="${id}"><title>${name}</title><circle cx="${x}" cy="${y}" r="47" class="pd-halo"/><circle cx="${x}" cy="${y}" r="40" class="pd-well" style="stroke:${ring};stroke-width:5"/><circle cx="${x}" cy="${y}" r="31" class="pd-stick"/>${ic(k, x, y, s)}</g>`;
  return `<svg class="pad-icons" viewBox="160 72 580 330" role="img" aria-label="Manette : chaque bouton montre la fonction du chariot qu'il commande">
    ${rect('lt', 288, 80, 94, 56, 18, '#c2571a', 'pd-trig', 'Gâchette gauche (LT) : freiner, puis reculer', ic('rev', 335, 108, 1.5))}
    ${rect('rt', 518, 80, 94, 56, 18, '#23824c', 'pd-trig', 'Gâchette droite (RT) : avancer', ic('fwd', 565, 108, 1.5))}
    <path class="pd-body" d="M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z"/>
    ${rect('lb', 262, 138, 138, 34, 15, '#1f6f8b', 'pd-bump', 'Bouton supérieur gauche (LB) : freiner (frein de service) ; maintenu 1 s à l\'arrêt : frein de stationnement', ic('brake', 331, 155, 1.15))}
    ${rect('rb', 500, 138, 138, 34, 15, '#f5a300', 'pd-bump', 'Bouton supérieur droit (RB) : ceinture', ic('belt', 569, 155, 1.15, 'dark'))}
    ${stick('ls', 330, 235, '#8a96a3', 'wheel', 1.9, 'Manche gauche : diriger (volant)')}
    ${stick('rs', 515, 300, '#d9342b', 'lift', 1.8, 'Manche droit : lever, descendre (↕) et incliner (↔) les fourches')}
    <g class="pbtn" data-b="dpad"><title>Pavé directionnel : écarter (←) et rapprocher (→) les fourches ; caméra plus proche (↑) ou plus loin (↓) ; au poste du quai : niveleur (↑) et retenue (↓)</title><path class="pd-halo" d="M361,257 h48 v26 h26 v48 h-26 v26 h-48 v-26 h-26 v-48 h26 Z"/><path class="pd-dpad" style="fill:#23824c" d="M368,264 h34 v26 h26 v34 h-26 v26 h-34 v-26 h-26 v-34 h26 Z"/>${ic('spread', 385, 307, 1.5)}</g>
    ${btn('view', 424, 226, 14, '#7b4fd0', 'key', 0.85, 'Bouton Affichage ⧉ : moteur (marche · arrêt)')}
    ${btn('menu', 476, 226, 14, '#2a3039', 'pause', 0.85, 'Bouton Menu ☰ : pause')}
    ${btn('y', 582, 198, 21, '#f2c200', 'cam', 1.25, 'Bouton du haut (Y) : caméra', 'dark')}
    ${btn('b', 624, 240, 21, '#5b6470', null, 1.25, 'Bouton de droite (B) : retour dans les menus')}
    ${btn('x', 540, 240, 21, '#2f6fd6', 'horn', 1.25, 'Bouton de gauche (X) : klaxon')}
    ${btn('a', 582, 282, 21, '#2e9e4f', 'eye', 1.25, 'Bouton du bas (A) maintenu : regarder derrière')}
  </svg>`;
}

// Guidage selon le périphérique : chaque touche du clavier citée entre parenthèses dans une consigne
// (« Attachez votre ceinture (B) ») est remplacée par la commande du périphérique actif.
// pad : boutons à mettre en évidence sur le schéma, chip : pastille, say : nom français (Loi 101).
const G = {
  B: { pad: ['rb'], chip: ['RB', 'Bouton supérieur droit'], say: 'bouton supérieur droit (RB)', pup: 'boucle de ceinture' },
  E: { pad: ['view'], chip: ['⧉', 'Bouton Affichage'], say: 'bouton Affichage ⧉', pup: 'clé de contact' },
  H: { pad: ['x'], chip: ['X', 'Bouton de gauche'], say: 'bouton de gauche (X)', pup: 'bouton du klaxon' },
  P: { pad: ['lb'], chip: ['LB', 'Bouton supérieur gauche maintenu'], say: 'bouton supérieur gauche (LB) maintenu 1 s', pup: 'levier du frein de stationnement' },
  W: { pad: ['rt'], chip: ['RT', 'Gâchette droite'], say: 'gâchette droite (RT)', pup: 'accélérateur' },
  R: { pad: ['rs'], chip: ['D', 'Manche droit'], say: 'manche droit tiré vers vous', pup: 'levier rouge' },
  F: { pad: ['rs'], chip: ['D', 'Manche droit'], say: 'manche droit poussé', pup: 'levier rouge' },
  T: { pad: ['rs'], chip: ['D', 'Manche droit'], say: 'manche droit vers la droite', pup: 'levier bleu' },
  G: { pad: ['rs'], chip: ['D', 'Manche droit'], say: 'manche droit vers la gauche', pup: 'levier bleu' },
  Y: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel ←', pup: 'levier vert' },
  U: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel →', pup: 'levier vert' },
  Q: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel ↓', pup: null },
  N: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel ↑', pup: null },
  V: { pad: ['a'], chip: ['A', 'Bouton du bas'], say: 'bouton du bas (A) maintenu', pup: 'bouton « Arrière »' },
  C: { pad: ['y'], chip: ['Y', 'Bouton du haut'], say: 'bouton du haut (Y)', pup: 'bouton Caméra' },
};
const escH = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Consigne d'étape adaptée au périphérique. dev : 'pad' | 'pupitre' | 'touch' | 'kb'.
// Retourne { html, pad: [boutons à mettre en évidence], keys: [touches du clavier] }.
export function guideStep(text, dev) {
  const keys = [], pad = [];
  const html = escH(text).replace(/\s*\(([A-Z])\)/g, (m, k) => {
    const g = G[k];
    keys.push(k);
    if (!g) return dev === 'kb' ? m : '';
    if (dev === 'kb') return ` <kbd class="step-key">${k}</kbd>`;
    if (dev === 'pad') { pad.push(...g.pad); return ` : ${B(g.chip[0], g.chip[1]).replace('class="pb', 'class="step-chip pb')}<span class="step-say">${escH(g.say)}</span>`; }
    if (dev === 'pupitre' && g.pup) return ` <span class="step-say">(${escH(g.pup)})</span>`;
    return '';
  });
  return { html, pad: [...new Set(pad)], keys };
}

// Boutons de la main droite et manches, en clair, sous le dessin de l'aide-mémoire (fonction de chaque bouton)
export function padFacesHTML() {
  return `<div class="pad-faces">${[['Y', 'Bouton du haut', 'Caméra'], ['X', 'Bouton de gauche', 'Klaxon'], ['A', 'Bouton du bas', 'Regarder derrière'], ['LB', 'Bouton supérieur gauche', 'Frein · maintenu 1 s : frein P'],
    ['G', 'Manche gauche', 'Volant'], ['D', 'Manche droit', 'Fourches']].map(([k, n, f]) => `<span>${B(k, n)} ${f}</span>`).join('')}</div>`;
}

// Séquence de démarrage à la manette (en haut de la carte des commandes)
export function padStartHTML() {
  return `<div class="ctrl-start">Pour démarrer : ${B('RB', 'Bouton supérieur droit')} ceinture (bouton supérieur droit) → ${B('⧉', 'Bouton Affichage')} moteur (bouton Affichage) → ${B('X', 'Bouton de gauche')} klaxon (bouton de gauche) → ${B('LB', 'Bouton supérieur gauche')} desserrer le frein P (bouton supérieur gauche maintenu 1 s) → ${B('RT', 'Gâchette droite')} avancer (gâchette droite)</div>`;
}

// Texte d'une consigne ou d'un briefing selon le périphérique, en texte simple : clavier = inchangé ;
// manette et pupitre = nom français de la commande ; tactile = sans nom de touche.
export function deviceText(text, dev) {
  if (dev === 'kb') return text;
  return String(text).replace(/\s*\(([A-Z])\)/g, (m, k) => {
    const g = G[k];
    if (!g || dev === 'touch') return '';
    if (dev === 'pad') return ` (${g.say})`;
    return g.pup ? ` (${g.pup})` : '';
  });
}
