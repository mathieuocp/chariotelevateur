// Manette de jeu (Xbox ou PlayStation) : schéma, carte des commandes et consignes. Tout suit la disposition
// choisie dans les Réglages (src/padmap.js) et les marquages de la manette branchée (PAD_LABELS).
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).
import { padMap, PAD_BUTTONS, PAD_ACTIONS, actionOf, buttonOf, stickOf, padLabels, isPS, trigName } from './padmap.js';

// Pastille d'un bouton, dessinée comme sur la manette branchée (Xbox : A B X Y en couleur ;
// PlayStation : ✕ ○ □ △ de couleur sur fond foncé) ; nom français en info-bulle.
// id : bouton (a, b, x, y, lb, rb, lt, rt, view, menu, ls, rs, up, down), 'G' / 'D' (manche) ou 'dpad'.
const B = (id, name) => {
  const ps = isPS();
  const cls = /^[abxy]$/.test(id) ? `pb pb-face pb-${id}${ps ? ' pb-ps' : ''}` : /^[lr]t$/.test(id) ? 'pb pb-trig' : /^[lr]b$/.test(id) ? 'pb pb-bump'
    : /^[GD]$/.test(id) ? 'pb pb-stick' : ps && /^(view|menu)$/.test(id) ? 'pb pb-opt' : 'pb pb-misc';
  const mark = id === 'dpad' ? '✛' : /^[GD]$/.test(id) ? id : PAD_BUTTONS[id] ? PAD_BUTTONS[id].mark : padLabels()[id] || id;
  return `<span class="${cls}" title="${name}">${mark}</span>`;
};
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// manche du volant ou des fourches : pastille G / D, nom, identifiant sur le schéma
const stick = (role) => { const s = stickOf(role); return { mark: s === 'gauche' ? 'G' : 'D', name: `manche ${s}`, id: s === 'gauche' ? 'ls' : 'rs' }; };
// [bouton, nom français, fonction] d'une fonction déplaçable
const row = (a, label) => [padMap()[a], buttonOf(a).name, label || PAD_ACTIONS[a].label];

export function padCardHTML(big) {
  const st = stick('steer'), fk = stick('forks');
  const groups = [
    ['Démarrer', [row('belt'), row('engine', 'Moteur'), row('park', 'Frein P (serrer · desserrer)')]],
    ['Rouler', [['rt', trigName('rt'), 'Avancer'], ['lt', trigName('lt'), 'Freiner, puis reculer'], [st.mark, st.name, 'Diriger (volant)']]],
    ['Fourches', [[fk.mark, fk.name, 'Lever ↕ · incliner ↔'], ['dpad', 'pavé directionnel', 'Écarter ← · rapprocher →']]],
    ['Autres', [row('horn'), row('lookLeft', 'Cabine : tête à gauche'), row('lookRight', 'Cabine : tête à droite'), row('lookBack', 'Regarder derrière'), row('camera'), row('overview'), row('tour', 'Faire le tour'), row('pause')]],
  ];
  return `<div class="padcard${big ? ' big' : ''}">${groups.map(([t, rows]) => `<div class="pc-group"><div class="pc-t">${t}</div>${
    rows.map(([k, name, l]) => `<span class="pc-row">${B(k, name)}<span>${l}<small class="pc-name">${name}</small></span></span>`).join('')}</div>`).join('')}</div>`;
}

// Petite manette dessinée : chaque bouton porte l'icône de sa fonction (sans lignes ni étiquettes).
// Icônes dessinées sur une grille 24 × 24, centrées sur le bouton.
export const IC = {
  fwd: '<path d="M12 3l7 9h-4.5v9h-5v-9H5z" class="f"/>',
  rev: '<path d="M12 21l7-9h-4.5V3h-5v9H5z" class="f"/>',
  brake: '<circle cx="12" cy="12" r="5.5"/><path d="M5 5.5a9.5 9.5 0 0 0 0 13M19 5.5a9.5 9.5 0 0 1 0 13M12 9v3.2M12 14.6v.4"/>',
  // klaxon : un cornet (pas un haut-parleur, réservé au bouton Son)
  horn: '<path d="M2.5 10.2h4.5v3.6H2.5z" class="f"/><path d="M7 10.2c5 0 9.5-2.2 13.5-6v15.6c-4-3.8-8.5-6-13.5-6z" class="f"/>',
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
  // regarder à gauche / à droite : un œil dont la pupille va vers la flèche (demande 103)
  headL: '<path d="M7.5 12s2.8-5 8-5 8 5 8 5-2.8 5-8 5-8-5-8-5z"/><circle cx="12.6" cy="12" r="2.7" class="f"/><path d="M5 12H.8M3 9.6.8 12 3 14.4"/>',
  headR: '<path d="M16.5 12s-2.8-5-8-5-8 5-8 5 2.8 5 8 5 8-5 8-5z"/><circle cx="11.4" cy="12" r="2.7" class="f"/><path d="M19 12h4.2M21 9.6l2.2 2.4-2.2 2.4"/>',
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
  // niveleur de quai : le quai (à gauche), la plaque inclinée qui rejoint le plancher de la remorque (à droite)
  leveler: '<path d="M2 20v-7h6.5l8.5-3h5v10"/><circle cx="8.5" cy="13" r="1.5" class="f"/>',
};
// Icône seule d'une fonction (visite guidée : une image par commande)
export const fnIcon = (k) => `<svg class="fn-ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
const ic = (k, x, y, s, cls = '') => `<g class="pi ${cls}" transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})">${IC[k] || ''}</g>`;
// Chaque bouton porte l'icône de la fonction qui lui est attribuée (couleur de la fonction ; gris si libre).
// Dessin recadré sur le haut de la manette (gâchettes, boutons, manches) : les icônes sont plus grandes.
// Forme de la manette branchée : Xbox (manches décalés) ou PlayStation (pavé tactile, manches côte à côte en bas).
const PS_COL = { a: '#86aef0', b: '#f0727a', x: '#ea93cc', y: '#4cc9a8' };
const LAYOUT = {
  xbox: {
    body: 'M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z',
    ls: [330, 235], rs: [515, 300], dpad: [385, 307], view: [424, 224, 16, 1.0], menu: [476, 224, 16, 1.0], extra: '',
  },
  ps: {
    body: 'M300,166 Q450,150 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L604,378 Q450,394 296,378 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z',
    ls: [392, 318], rs: [508, 318], dpad: [322, 242], view: [398, 196, 15, 0.95], menu: [502, 196, 15, 0.95],
    // pavé tactile et bouton PS (sans fonction au simulateur)
    extra: '<rect x="417" y="174" width="66" height="80" rx="12" class="pd-touch"/><circle cx="450" cy="300" r="9" class="pd-home"/>',
  },
};
// croix du pavé directionnel, comme sur la manette : quatre bras égaux (w : demi-largeur, L : longueur)
const cross = (x, y, w, L) => `M${x - w},${y - L} h${2 * w} v${L - w} h${L - w} v${2 * w} h${w - L} v${L - w} h${-2 * w} v${w - L} h${w - L} v${-2 * w} h${L - w} Z`;
export function padIconsSVG() {
  const ps = isPS(), LY = LAYOUT[ps ? 'ps' : 'xbox'], [dx, dy] = LY.dpad;
  const fn = (id) => { const a = actionOf(id); return a ? PAD_ACTIONS[a] : null; };
  const tip = (id, extra) => { const a = fn(id), n = cap(PAD_BUTTONS[id].name); return a ? `${n} : ${a.label.charAt(0).toLowerCase() + a.label.slice(1)}${extra || ''}` : `${n} : libre${extra || ''}`; };
  const btn = (id, x, y, r, s) => { const a = fn(id); return `<g class="pbtn" data-b="${id}"><title>${tip(id, id === 'b' ? ' (retour dans les menus)' : '')}</title><circle cx="${x}" cy="${y}" r="${r + 7}" class="pd-halo"/><circle cx="${x}" cy="${y}" r="${r}" fill="${a ? a.color : ps ? '#1d2229' : '#5b6470'}" class="pd-face"/>${a ? ic(a.icon, x, y, s, a.dark ? 'dark' : '') : `<text x="${x}" y="${y + 7}" text-anchor="middle" class="pd-mark"${ps && PS_COL[id] ? ` style="fill:${PS_COL[id]}"` : PAD_BUTTONS[id].mark.length > 2 ? ' style="font-size:9px"' : ''}>${PAD_BUTTONS[id].mark}</text>`}</g>`; };
  const bump = (id, x) => { const a = fn(id); return `<g class="pbtn" data-b="${id}"><title>${tip(id)}</title><rect x="${x - 7}" y="131" width="152" height="48" rx="22" class="pd-halo"/><rect x="${x}" y="138" width="138" height="34" rx="15" class="pd-bump" style="fill:${a ? a.color : '#5b6470'}"/>${a ? ic(a.icon, x + 69, 155, 1.3, a.dark ? 'dark' : '') : ''}</g>`; };
  const trig = (id, x, fill, k, a, name) => `<g class="pbtn" data-b="${id}"><title>${name}</title><rect x="${x - 7}" y="73" width="108" height="70" rx="25" class="pd-halo"/><rect x="${x}" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:${fill}"/>${a ? ic(k, x + 33, 108, 1.5) + ic(a, x + 70, 108, 1.25) : ic(k, x + 47, 108, 1.75)}</g>`;
  // flèches ↑ ↓ de la croix : icône de la fonction attribuée, sur une pastille de sa couleur
  const arm = (id, x, y) => { const a = fn(id); return a ? `<g class="pbtn" data-b="${id}"><title>${tip(id)}</title><circle cx="${x}" cy="${y}" r="18" class="pd-halo"/><circle cx="${x}" cy="${y}" r="12" fill="${a.color}" class="pd-face"/>${ic(a.icon, x, y, 0.85, a.dark ? 'dark' : '')}</g>` : ''; };
  const stk = (id, x, y) => {
    const steer = stick('steer').id === id, k = steer ? 'wheel' : 'lift', ring = steer ? '#8a96a3' : '#d9342b';
    const a = fn(id), push = a ? ` ; enfoncé : ${a.label.charAt(0).toLowerCase() + a.label.slice(1)}` : '';
    return `<g class="pbtn" data-b="${id}"><title>${cap(PAD_BUTTONS[id].name.replace(/ enfoncé \(.*\)$/, ''))} : ${steer ? 'diriger (volant)' : 'lever, descendre (↕) et incliner (↔) les fourches'}${push}</title><circle cx="${x}" cy="${y}" r="47" class="pd-halo"/><circle cx="${x}" cy="${y}" r="40" class="pd-well" style="stroke:${ring};stroke-width:5"/><circle cx="${x}" cy="${y}" r="31" class="pd-stick"/>${ic(k, x, y, 2.0)}</g>`;
  };
  return `<svg class="pad-icons" viewBox="190 74 520 312" role="img" aria-label="Manette : chaque bouton montre la fonction du chariot qu'il commande">
    ${trig('lt', 288, '#da3a42', 'brake', 'rev', `${cap(trigName('lt'))} : freiner, puis reculer`)}
    ${trig('rt', 518, '#23824c', 'fwd', null, `${cap(trigName('rt'))} : avancer`)}
    <path class="pd-body" d="${LY.body}"/>${LY.extra}
    ${bump('lb', 262)}${bump('rb', 500)}
    ${stk('ls', ...LY.ls)}${stk('rs', ...LY.rs)}
    <g class="pbtn" data-b="dpad"><title>Pavé directionnel (la croix) : écarter (←) et rapprocher (→) les fourches ; au poste du quai : niveleur (↑) et retenue (↓)</title><circle cx="${dx}" cy="${dy}" r="56" class="pd-halo"/><circle cx="${dx}" cy="${dy}" r="49" class="pd-well"/><path class="pd-dpad" d="${cross(dx, dy, 15, 43)}"/><path d="M${dx - 43},${dy - 15} h28 v30 h-28 Z M${dx + 15},${dy - 15} h28 v30 h-28 Z" style="fill:#23824c"/>${ic('left', dx - 29, dy, 0.95)}${ic('right', dx + 29, dy, 0.95)}${fn('up') ? '' : `<path class="pd-tri" d="M${dx},${dy - 37} l7,10 h-14 Z"/>`}${fn('down') ? '' : `<path class="pd-tri" d="M${dx},${dy + 37} l7,-10 h-14 Z"/>`}</g>
    ${arm('up', dx, dy - 29)}${arm('down', dx, dy + 29)}
    ${btn('view', ...LY.view)}${btn('menu', ...LY.menu)}
    ${btn('y', 582, 196, 23, 1.45)}${btn('b', 626, 240, 23, 1.45)}${btn('x', 538, 240, 23, 1.45)}${btn('a', 582, 284, 23, 1.45)}
  </svg>`;
}

// Guidage selon le périphérique : chaque touche du clavier citée entre parenthèses dans une consigne
// (« Attachez votre ceinture (B) ») est remplacée par la commande du périphérique actif.
// pad : boutons à mettre en évidence sur le schéma, chip : pastille, say : nom français (Loi 101).
const KEY_ACTION = { B: 'belt', M: 'engine', K: 'horn', H: 'horn', P: 'park', V: 'lookBack', C: 'camera' };
const PUP = { B: 'boucle de ceinture', M: 'clé de contact', K: 'bouton du klaxon', H: 'bouton du klaxon', P: 'levier du frein de stationnement', V: 'bouton « Derrière »', C: 'bouton Caméra' };
function G(k) {
  const a = KEY_ACTION[k];
  if (a) {
    const id = padMap()[a], b = PAD_BUTTONS[id];
    return { pad: [id], chip: [id, b.short], say: b.name + (a === 'lookBack' ? ' maintenu' : ''), pup: PUP[k] };
  }
  const fk = stick('forks');
  const F = (say, pup) => ({ pad: [fk.id], chip: [fk.mark, cap(fk.name)], say: `${fk.name} ${say}`, pup });
  return {
    W: { pad: ['rt'], chip: ['rt', 'Gâchette droite'], say: trigName('rt'), pup: 'accélérateur' },
    R: F('tiré vers vous', 'levier rouge'), F: F('poussé', 'levier rouge'),
    T: F('vers la droite', 'levier bleu'), G: F('vers la gauche', 'levier bleu'),
    Y: { pad: ['dpad'], chip: ['dpad', 'Pavé directionnel'], say: 'pavé directionnel ←', pup: 'levier vert' },
    U: { pad: ['dpad'], chip: ['dpad', 'Pavé directionnel'], say: 'pavé directionnel →', pup: 'levier vert' },
    Q: { pad: ['dpad'], chip: ['dpad', 'Pavé directionnel'], say: 'pavé directionnel ↓', pup: null },
    N: { pad: ['dpad'], chip: ['dpad', 'Pavé directionnel'], say: 'pavé directionnel ↑', pup: null },
  }[k];
}

const escH = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Consigne d'étape adaptée au périphérique. dev : 'pad' | 'pupitre' | 'touch' | 'kb'.
// Retourne { html, pad: [boutons à mettre en évidence], keys: [touches du clavier] }.
export function guideStep(text, dev) {
  const keys = [], pad = [], items = [];
  const html = escH(text).replace(/\s*\(([A-Z])\)/g, (m, k) => {
    const g = G(k);
    keys.push(k);
    // commande de l'appareil actif, pour la ligne reprise du panneau Commandes (demande 53)
    items.push({ k, chip: g && g.chip ? B(g.chip[0], g.chip[1]).replace('class="pb', 'class="step-chip pb') : '', say: g ? g.say : '', pup: g ? g.pup : null, pad: g ? g.pad : [] });
    if (!g) return dev === 'kb' ? m : '';
    if (dev === 'kb') return ` <kbd class="step-key">${k}</kbd>`;
    if (dev === 'pad') { pad.push(...g.pad); return ` : ${B(g.chip[0], g.chip[1]).replace('class="pb', 'class="step-chip pb')}<span class="step-say">${escH(g.say)}</span>`; }
    if (dev === 'pupitre' && g.pup) return ` <span class="step-say">(${escH(g.pup)})</span>`;
    return '';
  });
  // consigne sans les touches : la ligne du panneau Commandes, dessous, montre la commande
  const bare = escH(text).replace(/\s*\(([A-Z])\)/g, '');
  return { html, bare, items, pad: [...new Set(pad)], keys };
}

// Boutons de la main droite et manches, en clair, sous le dessin de l'aide-mémoire (fonction de chaque bouton)
export function padFacesHTML() {
  const short = { lookLeft: 'Tête à gauche', lookRight: 'Tête à droite', belt: 'Ceinture', engine: 'Moteur', park: 'Frein P', horn: 'Klaxon', lookBack: 'Regarder derrière', camera: 'Caméra', pause: 'Pause', overview: 'Où suis-je ?', tour: 'Faire le tour' };
  const items = ['y', 'x', 'a', 'b', 'lb', 'rb', 'up', 'down', 'view'].map((id) => [id, actionOf(id)]).filter(([, a]) => a)
    .map(([id, a]) => [id, PAD_BUTTONS[id].short, short[a]]);
  const st = stick('steer'), fk = stick('forks');
  items.push([st.mark, cap(st.name), 'Volant'], [fk.mark, cap(fk.name), 'Fourches']);
  return `<div class="pad-faces">${items.map(([k, n, f]) => `<span>${B(k, n)} ${f}</span>`).join('')}</div>`;
}

// Séquence de démarrage à la manette (en haut de la carte des commandes)
export function padStartHTML() {
  const s = (a) => B(padMap()[a], buttonOf(a).short);
  const n = (a) => buttonOf(a).short.toLowerCase();
  return `<div class="ctrl-start">Pour démarrer : ${s('belt')} bouclez la ceinture (${n('belt')}), ${s('engine')} démarrez le moteur (${n('engine')}), ${s('horn')} klaxonnez (${n('horn')}), ${s('park')} desserrez le frein P (${n('park')}), puis ${B('rt', 'Gâchette droite')} avancez (gâchette droite).</div>`;
}

// Texte d'une consigne ou d'un briefing selon le périphérique, en texte simple : clavier = inchangé ;
// manette et pupitre = nom français de la commande ; tactile = sans nom de touche.
export function deviceText(text, dev) {
  if (dev === 'kb') return text;
  return String(text).replace(/\s*\(([A-Z])\)/g, (m, k) => {
    const g = G(k);
    if (!g || dev === 'touch') return '';
    if (dev === 'pad') return ` (${g.say})`;
    return g.pup ? ` (${g.pup})` : '';
  });
}
