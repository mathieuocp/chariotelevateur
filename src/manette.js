// Manette de jeu (disposition Xbox) : schéma, carte des commandes et consignes. Tout suit la disposition
// choisie dans les Réglages (src/padmap.js). Noms des boutons en français ; le marquage imprimé sur la
// manette entre parenthèses (Loi 101).
import { padMap, PAD_BUTTONS, PAD_ACTIONS, actionOf, buttonOf, stickOf } from './padmap.js';

// Pastille d'un bouton (couleur et marquage de la manette Xbox ; nom français en info-bulle)
const B = (k, name) => {
  const face = { A: 'pb-a', B: 'pb-b', X: 'pb-x', Y: 'pb-y' }[k];
  const cls = face ? `pb pb-face ${face}` : /^[LR]T$/.test(k) ? 'pb pb-trig' : /^[LR]B$/.test(k) ? 'pb pb-bump' : /^[GD]$/.test(k) ? 'pb pb-stick' : 'pb pb-misc';
  return `<span class="${cls}" title="${name}">${k}</span>`;
};
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// manche du volant ou des fourches : pastille G / D, nom, identifiant sur le schéma
const stick = (role) => { const s = stickOf(role); return { mark: s === 'gauche' ? 'G' : 'D', name: `manche ${s}`, id: s === 'gauche' ? 'ls' : 'rs' }; };
// [marquage, nom français, fonction] d'une fonction déplaçable
const row = (a, label) => { const b = buttonOf(a); return [b.mark, b.name, label || PAD_ACTIONS[a].label]; };

export function padCardHTML(big) {
  const st = stick('steer'), fk = stick('forks');
  const groups = [
    ['Démarrer', [row('belt'), row('engine', 'Moteur'), row('park', 'Frein P (serrer · desserrer)')]],
    ['Rouler', [['RT', 'gâchette droite (RT)', 'Avancer'], ['LT', 'gâchette gauche (LT)', 'Freiner, puis reculer'], [st.mark, st.name, 'Diriger (volant)']]],
    ['Fourches', [[fk.mark, fk.name, 'Lever ↕ · incliner ↔'], ['✛', 'pavé directionnel', 'Écarter ← · rapprocher →']]],
    ['Autres', [row('horn'), row('lookLeft', 'Cabine : tête à gauche'), row('lookRight', 'Cabine : tête à droite'), row('lookBack', 'Regarder derrière'), row('camera'), row('overview'), row('tour', 'Faire le tour'), row('pause')]],
  ];
  return `<div class="padcard${big ? ' big' : ''}">${groups.map(([t, rows]) => `<div class="pc-group"><div class="pc-t">${t}</div>${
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
  pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  orbit: '<ellipse cx="12" cy="13" rx="9.5" ry="4.5"/><path d="M18.5 6.5l2.5 2.6-3.4.9"/><rect x="9" y="6" width="6" height="6" rx="1"/>',
  headL: '<circle cx="13" cy="12" r="6"/><path d="M7 12H2.5M5 9.5 2.5 12 5 14.5"/>',
  headR: '<circle cx="11" cy="12" r="6"/><path d="M17 12h4.5M19 9.5l2.5 2.5-2.5 2.5"/>',
  spread: '<path d="M6 5v12H3M18 5v12h3"/><path d="M9 11h6M10.7 9.3 9 11l1.7 1.7M13.3 9.3 15 11l-1.3 1.7"/>',
  // palette vue de face (plancher et blocs) ; flèches vers l'extérieur = écarter, vers l'intérieur = rapprocher
  palOut: '<path d="M2 12.5h20v2.5H2zM3 15h4v3H3zM10 15h4v3h-4zM17 15h4v3h-4zM2 18h20v2H2z" class="f"/><path d="M10 7H2.5M5 4.5 2.5 7 5 9.5M14 7h7.5M19 4.5 21.5 7 19 9.5"/>',
  palIn: '<path d="M2 12.5h20v2.5H2zM3 15h4v3H3zM10 15h4v3h-4zM17 15h4v3h-4zM2 18h20v2H2z" class="f"/><path d="M2 7h7.5M7 4.5 9.5 7 7 9.5M22 7h-7.5M17 4.5 14.5 7 17 9.5"/>',
  // chariot vu de côté (fourches à droite) : avancer = vers les fourches
  truck: '<path d="M2.5 17.5V10h3l2-5h5l1 5h1.5v7.5z" class="f"/><path d="M17 3v15.5M17 18.5h5.5"/><circle cx="6" cy="19" r="2.2" class="f"/><circle cx="13" cy="19" r="2.2" class="f"/>',
  right: '<path d="M3 12h15M13 6.5l6 5.5-6 5.5"/>',
  // mât incliné (flèche courbe) ; pastille neutre
  tilt: '<path d="M6 21 11 3M6 21h12"/><path d="M15 6a8 8 0 0 1 3 7M18 13l-2.6-.6M18 13l1.2-2.4"/>',
  neutral: '<circle cx="12" cy="12" r="8"/><path d="M9 16V8l6 8V8"/>',
  left: '<path d="M21 12H6M11 6.5 5 12l6 5.5"/>',
  // remorque à quai et cadenas de la retenue
  dock: '<path d="M2.5 18.5h19M4 18.5V7h11v11.5"/><rect x="14.5" y="11" width="7" height="6" rx="1"/><path d="M16.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/>',
};
// Icône seule d'une fonction (visite guidée : une image par commande)
export const fnIcon = (k) => `<svg class="fn-ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
const ic = (k, x, y, s, cls = '') => `<g class="pi ${cls}" transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})">${IC[k] || ''}</g>`;
// Chaque bouton porte l'icône de la fonction qui lui est attribuée (couleur de la fonction ; gris si libre).
// Dessin recadré sur le haut de la manette (gâchettes, boutons, manches) : les icônes sont plus grandes.
export function padIconsSVG() {
  const fn = (id) => { const a = actionOf(id); return a ? PAD_ACTIONS[a] : null; };
  const tip = (id, extra) => { const a = fn(id), n = cap(PAD_BUTTONS[id].name); return a ? `${n} : ${a.label.charAt(0).toLowerCase() + a.label.slice(1)}${extra || ''}` : `${n} : libre${extra || ''}`; };
  const btn = (id, x, y, r, s) => { const a = fn(id); return `<g class="pbtn" data-b="${id}"><title>${tip(id, id === 'b' ? ' (retour dans les menus)' : '')}</title><circle cx="${x}" cy="${y}" r="${r + 7}" class="pd-halo"/><circle cx="${x}" cy="${y}" r="${r}" fill="${a ? a.color : '#5b6470'}" class="pd-face"/>${a ? ic(a.icon, x, y, s, a.dark ? 'dark' : '') : `<text x="${x}" y="${y + 7}" text-anchor="middle" class="pd-mark">${PAD_BUTTONS[id].mark}</text>`}</g>`; };
  const bump = (id, x) => { const a = fn(id); return `<g class="pbtn" data-b="${id}"><title>${tip(id)}</title><rect x="${x - 7}" y="131" width="152" height="48" rx="22" class="pd-halo"/><rect x="${x}" y="138" width="138" height="34" rx="15" class="pd-bump" style="fill:${a ? a.color : '#5b6470'}"/>${a ? ic(a.icon, x + 69, 155, 1.3, a.dark ? 'dark' : '') : ''}</g>`; };
  const trig = (id, x, fill, k, a, name) => `<g class="pbtn" data-b="${id}"><title>${name}</title><rect x="${x - 7}" y="73" width="108" height="70" rx="25" class="pd-halo"/><rect x="${x}" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:${fill}"/>${ic(k, x + 37, 108, 1.55)}${ic(a, x + 75, 108, 0.95)}</g>`;
  // flèches ↑ ↓ de la croix : icône de la fonction attribuée, sur une pastille de sa couleur
  const arm = (id, x, y) => { const a = fn(id); return a ? `<g class="pbtn" data-b="${id}"><title>${tip(id)}</title><circle cx="${x}" cy="${y}" r="19" class="pd-halo"/><circle cx="${x}" cy="${y}" r="13" fill="${a.color}" class="pd-face"/>${ic(a.icon, x, y, 0.85, a.dark ? 'dark' : '')}</g>` : ''; };
  const stk = (id, x, y) => {
    const steer = stick('steer').id === id, k = steer ? 'wheel' : 'lift', ring = steer ? '#8a96a3' : '#d9342b';
    const a = fn(id), push = a ? ` ; enfoncé : ${a.label.charAt(0).toLowerCase() + a.label.slice(1)}` : '';
    return `<g class="pbtn" data-b="${id}"><title>${cap(PAD_BUTTONS[id].name.replace(' enfoncé (L3)', '').replace(' enfoncé (R3)', ''))} : ${steer ? 'diriger (volant)' : 'lever, descendre (↕) et incliner (↔) les fourches'}${push}</title><circle cx="${x}" cy="${y}" r="47" class="pd-halo"/><circle cx="${x}" cy="${y}" r="40" class="pd-well" style="stroke:${ring};stroke-width:5"/><circle cx="${x}" cy="${y}" r="31" class="pd-stick"/>${ic(k, x, y, 2.0)}</g>`;
  };
  return `<svg class="pad-icons" viewBox="190 74 520 312" role="img" aria-label="Manette : chaque bouton montre la fonction du chariot qu'il commande">
    ${trig('lt', 288, '#c4313a', 'brake', 'left', 'Gâchette gauche (LT) : freiner, puis reculer')}
    ${trig('rt', 518, '#23824c', 'truck', 'right', 'Gâchette droite (RT) : avancer')}
    <path class="pd-body" d="M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z"/>
    ${bump('lb', 262)}${bump('rb', 500)}
    ${stk('ls', 330, 235)}${stk('rs', 515, 300)}
    <g class="pbtn" data-b="dpad"><title>Pavé directionnel : écarter (←) et rapprocher (→) les fourches ; au poste du quai : niveleur (↑) et retenue (↓)</title><path class="pd-halo" d="M361,257 h48 v23 h50 v54 h-50 v23 h-48 v-23 h-50 v-54 h50 Z"/><path class="pd-dpad" style="fill:#23824c" d="M368,264 h34 v23 h50 v40 h-50 v23 h-34 v-23 h-50 v-40 h50 Z"/>${ic('palOut', 340, 307, 1.35)}${ic('palIn', 430, 307, 1.35)}</g>
    ${arm('up', 385, 276)}${arm('down', 385, 338)}
    ${btn('view', 424, 224, 16, 1.0)}${btn('menu', 476, 224, 16, 1.0)}
    ${btn('y', 582, 196, 23, 1.45)}${btn('b', 626, 240, 23, 1.45)}${btn('x', 538, 240, 23, 1.45)}${btn('a', 582, 284, 23, 1.45)}
  </svg>`;
}

// Guidage selon le périphérique : chaque touche du clavier citée entre parenthèses dans une consigne
// (« Attachez votre ceinture (B) ») est remplacée par la commande du périphérique actif.
// pad : boutons à mettre en évidence sur le schéma, chip : pastille, say : nom français (Loi 101).
const KEY_ACTION = { B: 'belt', E: 'engine', H: 'horn', P: 'park', V: 'lookBack', C: 'camera' };
const PUP = { B: 'boucle de ceinture', E: 'clé de contact', H: 'bouton du klaxon', P: 'levier du frein de stationnement', V: 'bouton « Arrière »', C: 'bouton Caméra' };
function G(k) {
  const a = KEY_ACTION[k];
  if (a) {
    const id = padMap()[a], b = PAD_BUTTONS[id];
    return { pad: [id], chip: [b.mark, b.short], say: b.name + (a === 'lookBack' ? ' maintenu' : ''), pup: PUP[k] };
  }
  const fk = stick('forks');
  const F = (say, pup) => ({ pad: [fk.id], chip: [fk.mark, cap(fk.name)], say: `${fk.name} ${say}`, pup });
  return {
    W: { pad: ['rt'], chip: ['RT', 'Gâchette droite'], say: 'gâchette droite (RT)', pup: 'accélérateur' },
    R: F('tiré vers vous', 'levier rouge'), F: F('poussé', 'levier rouge'),
    T: F('vers la droite', 'levier bleu'), G: F('vers la gauche', 'levier bleu'),
    Y: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel ←', pup: 'levier vert' },
    U: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel →', pup: 'levier vert' },
    Q: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel ↓', pup: null },
    N: { pad: ['dpad'], chip: ['✛', 'Pavé directionnel'], say: 'pavé directionnel ↑', pup: null },
  }[k];
}

const escH = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Consigne d'étape adaptée au périphérique. dev : 'pad' | 'pupitre' | 'touch' | 'kb'.
// Retourne { html, pad: [boutons à mettre en évidence], keys: [touches du clavier] }.
export function guideStep(text, dev) {
  const keys = [], pad = [];
  const html = escH(text).replace(/\s*\(([A-Z])\)/g, (m, k) => {
    const g = G(k);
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
  const short = { lookLeft: 'Tête à gauche', lookRight: 'Tête à droite', belt: 'Ceinture', engine: 'Moteur', park: 'Frein P', horn: 'Klaxon', lookBack: 'Regarder derrière', camera: 'Caméra', pause: 'Pause', overview: 'Où suis-je ?', tour: 'Faire le tour' };
  const items = ['y', 'x', 'a', 'b', 'lb', 'rb', 'up', 'down'].map((id) => [id, actionOf(id)]).filter(([, a]) => a)
    .map(([id, a]) => [PAD_BUTTONS[id].mark, PAD_BUTTONS[id].short, short[a]]);
  const st = stick('steer'), fk = stick('forks');
  items.push([st.mark, cap(st.name), 'Volant'], [fk.mark, cap(fk.name), 'Fourches']);
  return `<div class="pad-faces">${items.map(([k, n, f]) => `<span>${B(k, n)} ${f}</span>`).join('')}</div>`;
}

// Séquence de démarrage à la manette (en haut de la carte des commandes)
export function padStartHTML() {
  const s = (a) => { const b = buttonOf(a); return `${B(b.mark, b.short)}`; };
  const n = (a) => buttonOf(a).short.toLowerCase();
  return `<div class="ctrl-start">Pour démarrer : ${s('belt')} ceinture (${n('belt')}) → ${s('engine')} moteur (${n('engine')}) → ${s('horn')} klaxon (${n('horn')}) → ${s('park')} desserrer le frein P (${n('park')}) → ${B('RT', 'Gâchette droite')} avancer (gâchette droite)</div>`;
}

// Texte d'une consigne ou d'un briefing selon le périphérique, en texte simple : clavier = inchangé ;
// manette et pupitre = nom français de la commande ; tactile = sans nom de touche.
// main qui conduit au clavier : droite = flèches (par défaut), gauche = W A S D
let kbHand = 'droite';
export const setKbHand = (h) => { kbHand = h === 'gauche' ? 'gauche' : 'droite'; };
export const getKbHand = () => kbHand;
const WASD = { '↑': 'W', '↓': 'S', '←': 'A', '→': 'D' };
export function deviceText(text, dev) {
  if (dev === 'kb') return kbHand === 'gauche' ? String(text).replace(/\(([^()]*)\)/g, (m, inner) => `(${inner.replace(/[↑↓←→]/g, (a) => WASD[a])})`) : text;
  return String(text).replace(/\s*\(([A-Z])\)/g, (m, k) => {
    const g = G(k);
    if (!g || dev === 'touch') return '';
    if (dev === 'pad') return ` (${g.say})`;
    return g.pup ? ` (${g.pup})` : '';
  });
}
