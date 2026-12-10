// Visite guidée de l'écran de conduite (scénario validé : chariot-guide/docs/scenario-visite.md).
// Au premier lancement d'une activité de conduite (ou par la carte « Découverte du simulateur ») : chaque panneau
// s'éclaire à tour de rôle et la voix d'un formateur le présente. Chaque élément nommé par la voix s'éclaire à son
// tour dans le panneau (repère secondaire), au début de la phrase qui le nomme, et le reste jusqu'au repère suivant.
// La carte montre une image et une phrase courte, avec d'autres mots que la voix. La conduite est en pause.
// La visite parle toujours, quel que soit le réglage de la narration des pages (demande 78). Le bouton Son de la carte
// est le bouton Son de la conduite (même réglage, touche J) : il coupe ou remet le son et la voix. Suivant : bouton, Entrée, flèche droite ou bouton du bas de la manette.
// Passer : Échap ou bouton (B). Case « Ne plus afficher » : mémorisée (store 'tourOff'). Elle se revoit depuis l'écran Pause.

import { padMap, stickOf, padLabels } from './padmap.js';
import { fnIcon, padIconsSVG, getKbHand, setKbHand } from './manette.js';
import { clean } from './voice-text.js';

// ------------------------------------------------------------------ étapes
// Étape : { title, text (phrase de la carte), img (image de la carte), sel (panneau éclairé ; tableau = plusieurs
// zones ; null = carte au centre), wide, segs }. Segment : { hl, say, need, when, lit } :
//   hl : ce qui s'éclaire pendant la phrase : sélecteur (tous les éléments visibles), tableau de sélecteurs,
//        fonction (app) → zones, null = le panneau seul, '=' = le repère précédent reste ;
//   need : la phrase n'est dite que si l'élément est à l'écran ; when : condition (exercices du quai, conduite libre) ;
//   lit : panneaux éclairés pendant la phrase (sélecteur, tableau ; [] = aucun) ; absent = les panneaux de l'étape.
//   La carte garde sa place pendant toute l'étape, à côté des panneaux de l'étape, sans en cacher un.
// Le texte dit est pur (sans DOM) : tourTexts() le donne à l'enregistrement des voix (tools/narration-texts.mjs).
const S = (hl, say, o) => ({ hl, say, ...o });
const PAD_GROUPS = () => {
  const m = padMap(), sid = (s) => (s === 'gauche' ? 'ls' : 'rs');
  return { start: [m.belt, m.engine, m.park], roll: ['rt', 'lt', sid(stickOf('steer'))], forks: [sid(stickOf('forks')), 'dpad'],
    look: [m.horn, m.lookBack, m.lookLeft, m.lookRight, m.camera] };
};
const padHl = (g) => () => PAD_GROUPS()[g].map((b) => `#ctrl-card .pad-icons .pbtn[data-b="${b}"]`);
const BLINK = { kb: '#ctrl-card .crow.hl', pad: '#ctrl-card .pad-icons .pbtn.hl', touch: '#ctx-acts [data-a="ready"]', pupitre: '#ctrl-card' };

export function tourSteps(dev, ctx = { dock: false, free: true }) {
  const kb = dev === 'kb', pad = dev === 'pad', touch = dev === 'touch';
  // demande 70 : au clavier, la voix nomme la touche (repère pour la mémoriser)
  const key = (k) => (kb ? `, touche ${k}` : '');
  const keys = (k) => (kb ? ` : touches ${k}` : '');
  const steps = [];
  // 1. Présentation
  steps.push({ id: 'intro', title: "Visite de l'écran", text: "Aides de formation : absentes d'un vrai chariot.", img: 'plan', sel: null, segs: [
    S(null, "Bienvenue dans le simulateur. Cette visite présente l'écran, un panneau à la fois. Certaines aides de l'écran n'existent pas sur un vrai chariot. Elles facilitent la compréhension pendant la formation. Sur un vrai chariot, votre observation les remplace. Pour continuer, choisissez Suivant."),
  ] });
  // 2. À faire maintenant
  steps.push({ id: 'steps', title: 'À faire maintenant', text: 'Une action à la fois.', img: 'cons', sel: '#hud-steps', segs: [
    S(null, 'Ce panneau est votre point de départ.'),
    S('#step-text', "Il affiche l'action à faire maintenant."),
    S(['#step-text .step-rows', '#step-hint'], 'Le dessin montre la commande à utiliser.'),
    S('=', "Ensuite, l'action suivante s'affiche au même endroit."),
    // demande 74 : la liste se remonte (objectif, actions faites, messages)
    S('#comm-log', touch ? 'Pour revoir les actions faites, faites glisser la liste.' : 'Pour revoir les actions faites, remontez la liste avec la molette.', { need: true }),
    S(null, 'Avant chaque action, regardez ce panneau.'),
  ] });
  // 3. Tableau de bord : les commandes du poste (tactile : le bouton Prêt à rouler et le klaxon)
  if (touch) {
    steps.push({ id: 'dash', title: 'Commandes du poste', text: 'Allumé : fonction active.', img: 'onoff', sel: ['#ctx-acts', '#touch [data-hold="horn"]'], segs: [
      S('#ctx-acts [data-a="ready"]', 'Sur écran tactile, ce bouton attache la ceinture, démarre le moteur et desserre le frein de stationnement.'),
      S('#touch [data-hold="horn"]', 'Le klaxon est au-dessus des pédales.'),
      S(null, 'Un bouton allumé indique une fonction active.'),
      S('=', 'Pour agir, touchez le bouton.'),
    ] });
  } else {
    steps.push({ id: 'dash', title: 'Commandes du poste', text: 'Allumé : fonction active.', img: 'onoff', sel: '#hud-dash', segs: [
      S(null, "C'est le même tableau de bord que dans les démonstrations de Prévention."),
      S('#dv-belt', `La ceinture${key('B')}.`),
      S('#dv-engine', `Le moteur${key('M')}.`),
      S('#dv-park', `Le frein de stationnement${key('P')}.`),
      S('#dv-horn', `Le klaxon${key('K')}, pour signaler votre présence.`),
      S('#dv-lock', `La retenue de remorque${key('Q')}, immobilise la remorque au quai.`, { need: true, when: 'dock' }),
      S('#dv-level', `Le niveleur de quai${key('N')}, fait le pont entre le quai et la remorque.`, { need: true, when: 'dock' }),
      S('=', 'Un bouton allumé indique une fonction active.'),
      S('=', 'Pour agir, cliquez sur le bouton ou utilisez la commande qui clignote.'),
    ] });
  }
  // 4. Tableau de bord : les instruments (tactile : dans le panneau Stabilité)
  const tail = [S('=', 'Surveillez la vitesse et les fourches.')];
  if (touch) {
    steps.push({ id: 'inst', title: 'Instruments', text: 'Sens de marche, vitesse, fourches.', img: 'dir', sel: '#hud-bl', segs: [
      S('#hud-bl .gauge-big .spd-read', "La vitesse s'affiche ici, en kilomètres à l'heure."),
      S('#g-dir', "L'inverseur montre le sens de marche : avant, neutre ou arrière."),
      S('#hud-bl .gauges > div:nth-child(1)', 'La hauteur des fourches est en mètres.'),
      S('#hud-bl .gauges > div:nth-child(2)', "L'inclinaison du mât est en degrés."),
      ...tail,
    ] });
  } else {
    // la hauteur des fourches et l'inclinaison du mât sont dans la vue de côté de la Stabilité (carte « Roues, mât et plaque »)
    steps.push({ id: 'inst', title: 'Instruments', text: 'Sens de marche et vitesse.', img: 'dir', sel: '#hud-dash .dd-inst', segs: [
      S('#hud-dash .dd-v', "La vitesse s'affiche ici, en kilomètres à l'heure."),
      ...(kb ? [S('#hud-dash .dd-thr', "La barre dessous montre l'accélérateur.", { need: true })] : []),
      S('#dd-dir', "L'inverseur montre le sens de marche : avant, neutre ou arrière."),
      S('=', 'Surveillez la vitesse.'),
    ] });
  }
  // 5. Stabilité : le triangle
  steps.push({ id: 'tri', title: 'Triangle de stabilité', text: 'Point dans le triangle : chariot stable.', img: 'tri', sel: '#hud-bl', segs: [
    S(null, 'Ce panneau est une aide de formation.'),
    S(gm('tri'), "Le triangle de stabilité relie les roues avant et le pivot de l'essieu arrière."),
    S(gm('pt'), 'Le point est le centre de gravité du chariot et de sa charge.'),
    S('=', 'Freiner, tourner ou lever haut déplace ce point.'),
    S('=', "Gardez le point à l'intérieur du triangle."),
  ] });
  // 6. Stabilité : les roues, le mât et la plaque
  steps.push({ id: 'plate', title: 'Roues, mât et plaque', text: 'Plus haut, moins lourd.', img: 'plate', sel: '#hud-bl', segs: [
    S(gm('pcts'), 'Les pourcentages donnent la part du poids sur chaque roue.'),
    S('#mast-view', 'À droite, la vue de côté montre le mât et les fourches.', { need: true }),
    S('#hud-bl .st-plate', 'La plaque de capacité donne la charge permise.', { need: true }),
    S('=', 'Jusqu\'à 3 mètres de hauteur, 2 000 kilogrammes.', { need: '#hud-bl .st-plate' }),
    S('=', 'Au-dessus, 1 200 kilogrammes.', { need: '#hud-bl .st-plate' }),
    S('=', 'Avant de lever, comparez la charge à la plaque.'),
  ] });
  // 7. Plan (le chariot y est dessiné en jaune, vu de dessus : pas un triangle)
  steps.push({ id: 'map', title: 'Plan', text: 'Priorité au piéton, toujours.', img: 'ped', sel: '#map-panel', segs: [
    S(null, "Le plan montre l'entrepôt vu de haut."),
    S(mp('cart'), "Le dessin jaune, c'est votre chariot."),
    S(mp('line'), 'Pendant un défi, une ligne trace le chemin jusqu\'au prochain objectif.'),
    S(mp('ped'), 'Les points orange sont des piétons.'),
    S(mp('walk'), 'Les bandes vertes sont les allées piétonnes.'),
    S('=', 'Le piéton a toujours la priorité.'),
    S('=', 'Avant de rouler, repérez les piétons.'),
  ] });
  // 8. Évaluation
  steps.push({ id: 'score', title: 'Évaluation', text: '100 points au départ, à titre indicatif.', img: 'score', sel: '#hud-tr', segs: [
    S('#hud-tr .score-line', 'Chaque situation commence avec 100 points.'),
    S('=', 'Chaque manœuvre qui ne respecte pas les règles de sécurité retire des points.'),
    S('=', 'Ces points sont indicatifs : ils attirent votre attention sur les gestes à améliorer.'),
    S('#mute-btn', `Ce bouton${key('J')}${kb ? ',' : ''} coupe ou remet le son et la voix.`),
    S('#hud-tr [data-act="pause"]', `Pause${key('Échap')}${kb ? ',' : ''} arrête la conduite.`),
    S('#hud-tr .free-end', 'En conduite libre, Terminer affiche le bilan.', { need: true, when: 'free' }),
    S(null, 'Aucune limite de temps : prenez le vôtre.'),
  ] });
  // 9. Trois vues
  steps.push({ id: 'views', title: 'Trois vues', text: 'Changez de vue au besoin.', img: 'views', sel: '#hud-tr', segs: [
    S('#hud-tr [data-act="camera"]', `Ce bouton${key('C')}${kb ? ',' : ''} passe à la vue suivante : Vue extérieure, Vue cabine, Vue fourches.`),
    S('=', 'La Vue fourches aide à aligner les fourches.'),
    S('#hud-tr [data-act="overview"]', `Où suis-je ?${key('O')}${kb ? ',' : ''} montre le chariot et sa cible.`, { need: true }),
    S('#hud-tr [data-act="tour"]', `Tour${key('L')}${kb ? ',' : ''} fait le tour du chariot.`, { need: true }),
    S(['#hud-tr [data-act="overview"]', '#hud-tr [data-act="tour"]'], 'Ces deux aides sont propres au simulateur.', { need: '#hud-tr [data-act="tour"]' }),
    S('=', 'Sur le terrain, regardez autour de vous.'),
  ] });
  // 10. Commandes
  if (touch) {
    steps.push({ id: 'ctrl', title: 'Commandes', text: 'Commandes à l\'écran.', img: null, sel: ['#touch .tw', '#touch .tc'], segs: [
      S('#tw', 'Le volant se tourne avec le doigt.'),
      S('#tg', "L'inverseur choisit le sens : avant, neutre ou arrière."),
      S('#tc .tk-pp', "L'accélérateur est à droite, le frein à gauche."),
      S('#tc .tk-levers', 'Les leviers lèvent, inclinent et écartent les fourches.'),
      S('=', 'Gardez un doigt près du frein.'),
    ] });
  } else if (dev === 'pupitre') {
    steps.push({ id: 'ctrl', title: 'Commandes', text: 'Comme un vrai chariot.', img: null, sel: '#ctrl-card', segs: [
      S(null, 'Le pupitre fonctionne comme un vrai chariot.'),
      S('=', "La commande à utiliser maintenant clignote à l'écran."),
    ] });
  } else {
    const g = (k) => (pad ? padHl(k) : `#ctrl-card .crow.g-${k}`);
    steps.push({ id: 'ctrl', title: 'Commandes', text: 'Une couleur par tâche.', img: 'rows', sel: '#ctrl-card', segs: [
      S(null, "Le panneau Commandes montre seulement les commandes de l'activité."),
      S('=', 'Chaque tâche a sa couleur.'),
      S(g('start'), `Orange pour démarrer${keys('B, M et P')}.`),
      S(g('roll'), `Vert pour rouler${kb ? (ctx.hand === 'gauche' ? ' : touches W, A, S et D, et Espace pour freiner' : ' : les flèches, et Espace pour freiner') : ''}.`),
      S(g('forks'), `Bleu pour les fourches${keys('R, F, T et G')}.`),
      S(g('look'), `Violet pour regarder et klaxonner${keys('K, V, C, Z et X')}.`),
      ...(kb ? [S('#ctrl-card .crow.g-dock', `Turquoise pour le quai${keys('Q et N')}.`, { need: true, when: 'dock' })] : []),
      S(BLINK[dev], 'La commande à utiliser maintenant clignote.'),
    ] });
  }
  // 11. Le clavier, ou la manette (carte large, l'image seule)
  if (kb) steps.push({ id: 'kb', title: 'Le clavier', text: '', img: 'kb', sel: null, wide: true, segs: [
    S(null, 'Cette image montre le clavier en entier.'),
    S('=', 'Chaque touche utilisée a la couleur de sa tâche.'),
    S('=', 'Si vous roulez de la main gauche, choisissez Gauche.'),
  ] });
  if (pad) steps.push({ id: 'pad', title: 'La manette', text: '', img: 'pad', sel: null, wide: true, segs: [
    S(null, 'Ce dessin montre la manette en entier.'),
    S('=', 'Chaque bouton porte le dessin de sa fonction.'),
  ] });
  // 12. À vous
  steps.push({ id: 'go', title: 'À vous', text: 'Consigne ici, commande là.', img: 'arrow', sel: ['#hud-steps', touch ? '#ctx-acts' : '#ctrl-card'], segs: [
    S('#step-text', "Votre première action s'affiche ici.", { lit: '#hud-steps' }),
    touch ? S(BLINK.touch, "Sa commande s'affiche à l'écran.", { lit: '#ctx-acts' }) : S(BLINK[dev], 'Sa commande clignote dans le panneau Commandes.', { lit: '#ctrl-card' }),
    S(null, "À la fin d'une manœuvre, posez les fourches au sol, à plat ou légèrement inclinées vers l'avant.", { lit: [] }),
    S('=', 'Choisissez Commencer.', { lit: [] }),
  ] });
  // phrases propres au quai ou à la conduite libre
  for (const st of steps) st.segs = st.segs.filter((s) => !s.when || ctx[s.when]);
  return steps;
}

// Repères dessinés dans les toiles (canvas) : panneau Stabilité (app.gmMarks) et plan (app.mapMarks), en pixels du dessin
function toCss(cv, W, H, boxes, round) {
  if (!cv || cv.offsetParent === null) return [];
  const b = cv.getBoundingClientRect(), kx = b.width / W, ky = b.height / H;
  return boxes.filter(Boolean).map(([x0, y0, x1, y1]) => {
    const l = Math.max(0, x0), t = Math.max(0, y0), r = Math.min(W, x1), btm = Math.min(H, y1);
    return r - l > 4 && btm - t > 4 ? { left: b.left + l * kx, top: b.top + t * ky, width: (r - l) * kx, height: (btm - t) * ky, round } : null;
  }).filter(Boolean);
}
function gm(what) {
  return (app) => {
    const m = app.gmMarks, cv = document.querySelector('#g-meter');
    if (!m) return [cv];
    if (what === 'tri') { const xs = m.tri.map((p) => p[0]), ys = m.tri.map((p) => p[1]); return toCss(cv, m.W, m.H, [[Math.min(...xs) - 16, Math.min(...ys) - 16, Math.max(...xs) + 16, Math.max(...ys) + 16]]); }
    if (what === 'pt' && m.pt) { const [x, y, r] = m.pt; return toCss(cv, m.W, m.H, [[x - r, y - r, x + r, y + r]], true); }
    if (what === 'pcts') return toCss(cv, m.W, m.H, m.pcts.map(([x0, y0, x1, y1]) => [x0 - 6, y0, x1 + 6, y1]));
    return [cv];
  };
}
function mp(what) {
  return (app) => {
    const m = app.mapMarks, cv = document.querySelector('#minimap');
    if (!m) return [];
    const inside = ([x, y]) => x > 0 && y > 0 && x < m.W && y < m.H;
    const circ = ([x, y, r]) => [x - r, y - r, x + r, y + r];
    if (what === 'cart') return toCss(cv, m.W, m.H, [circ(m.cart)], true);
    if (what === 'ped') {
      const p = m.peds.filter(inside).sort((a, b) => Math.hypot(a[0] - m.cart[0], a[1] - m.cart[1]) - Math.hypot(b[0] - m.cart[0], b[1] - m.cart[1]))[0];
      return p ? toCss(cv, m.W, m.H, [circ(p)], true) : [];
    }
    if (what === 'walk' && m.walk) return toCss(cv, m.W, m.H, [[m.walk[0] - 4, m.walk[1] - 4, m.walk[2] + 4, m.walk[3] + 4]]);
    if (what === 'line' && m.line) { const [[a, b], [c, d]] = m.line; return toCss(cv, m.W, m.H, [[Math.min(a, c) - 10, Math.min(b, d) - 10, Math.max(a, c) + 10, Math.max(b, d) + 10]]); }
    return [];
  };
}

// ------------------------------------------------------------------ images des cartes
const svgI = (d, cls = '') => `<svg class="ti-i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
// plan miniature de l'écran : les panneaux numérotés dans l'ordre de la visite
// panneaux de l'écran de conduite (la carte de la visite n'en couvre aucun)
const PANELS = ['#hud-steps', '#hud-bl', '#hud-tr', '#map-panel', '#ctrl-card', '#hud-dash', '#approach', '#ctx-acts', '#fork-big', '#touch .tw', '#touch .tc', '#touch .tb', '#touch .tg', '#touch .tl', '#touch .tp'];
const PLAN = [['#hud-steps'], ['#hud-dash', '#ctx-acts'], ['#hud-bl'], ['#map-panel'], ['#hud-tr'], ['#ctrl-card', '#touch .tw', '#touch .tc']];
function imgPlan(tour) {
  const W = innerWidth, H = innerHeight;
  let n = 0;
  const boxes = PLAN.map((sels) => {
    const rs = sels.flatMap((s) => tour.rectsOf(s));
    return rs.length ? { rs, n: ++n } : null;
  }).filter(Boolean);
  const r = boxes.map(({ rs, n: k }) => rs.map((b, j) => `<rect x="${b.left}" y="${b.top}" width="${b.width}" height="${b.height}" rx="${W / 160}"/>${j ? '' : `<circle cx="${b.left + b.width / 2}" cy="${b.top + b.height / 2}" r="${W / 46}"/><text x="${b.left + b.width / 2}" y="${b.top + b.height / 2}" font-size="${W / 30}" dy=".35em">${k}</text>`}`).join('')).join('');
  return `<svg class="ti-plan" viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan de l'écran : les panneaux, dans l'ordre de la visite">${r}</svg>`;
}
const IMG = {
  plan: (t) => imgPlan(t),
  cons: () => `<div class="ti-cons">${fnIcon('belt')}<b>Attachez votre ceinture</b></div>`,
  onoff: () => `<div class="ti-onoff"><span class="ti-dv">${fnIcon('key')}<small>Moteur</small></span><span class="ti-to">${svgI('<path d="M4 12h14M13 6l6 6-6 6"/>')}</span><span class="ti-dv on">${fnIcon('key')}<small>Moteur</small></span></div>`,
  dir: () => '<div class="ti-dir" role="img" aria-label="Inverseur : avant"><i class="on">Avant</i><i>Neutre</i><i>Arrière</i></div>',
  tri: () => {
    const one = (x, px, py, c) => `<g transform="translate(${x} 0)"><path d="M10 12H90L50 92Z" fill="${c}22" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><circle cx="${px}" cy="${py}" r="9" fill="${c}" stroke="#16181b" stroke-width="2.5"/></g>`;
    return `<svg class="ti-tri" viewBox="0 0 330 104" role="img" aria-label="Point dans le triangle, près du bord, puis dehors">${one(0, 50, 40, '#1f9d55')}${one(115, 70, 50, '#d9a400')}${one(230, 94, 66, '#da3a42')}</svg>`;
  },
  plate: () => '<div class="ti-plate"><b>Plaque de capacité</b><span>≤ 3,0 m : <b>2 000 kg</b></span><span>&gt; 3,0 m : <b>1 200 kg</b></span><span>Centre de charge : 600 mm</span></div>',
  ped: () => `<svg class="ti-ped" viewBox="0 0 300 120" role="img" aria-label="Plan : un piéton sur l'allée verte, le chariot arrêté devant">
    <rect width="300" height="120" rx="6" fill="#2a333d"/><rect y="22" width="300" height="30" fill="#2e9e4f"/>
    <circle cx="150" cy="37" r="9" fill="#ff7a00"/>
    <g transform="translate(150 92)"><rect x="-12" y="-12" width="24" height="26" fill="#f5b800" stroke="#111" stroke-width="1.5"/><rect x="-12" y="10" width="24" height="10" fill="#3a3f45"/><rect x="-10" y="-16" width="20" height="4" fill="#7d848c"/><rect x="-7" y="-30" width="3" height="15" fill="#d8dde2"/><rect x="4" y="-30" width="3" height="15" fill="#d8dde2"/></g>
    <path d="M128 58h44" stroke="#da3a42" stroke-width="4" stroke-linecap="round"/></svg>`,
  score: () => `<div class="ti-score"><span class="ti-sc"><small>Score</small><b>100</b></span><span class="ti-dv">${fnIcon('pause')}<small>Pause</small></span></div>`,
  views: (t) => t.viewThumbs(),
  rows: () => `<div class="ti-rows">${[['start', ['belt', 'key', 'park'], 'Démarrer', true], ['roll', ['fwd', 'wheel', 'brake'], 'Rouler'], ['forks', ['lift', 'tilt'], 'Fourches'], ['look', ['horn', 'eye', 'cam'], 'Regarder']]
    .map(([g, ics, l, on]) => `<div class="ti-row g-${g}${on ? ' blink' : ''}"><span>${ics.map(fnIcon).join('')}</span><b>${l}</b></div>`).join('')}</div>`,
  arrow: (t) => {
    const touch = t.app.inputDevice() === 'touch', [ic, l] = touch ? ['key', 'Prêt à rouler'] : ['belt', 'Ceinture'];
    return `<div class="ti-arrow"><span class="ti-cons sm">${fnIcon('belt')}<b>Attachez votre ceinture</b></span>${svgI('<path d="M4 12h14M13 6l6 6-6 6"/>', 'ti-go')}<span class="ti-row g-start blink"><span>${fnIcon(ic)}</span><b>${l}</b></span></div>`;
  },
  kb: () => keyboardHTML(),
  pad: () => `<div class="tour-pad-big all">${padIconsSVG()}</div>`,
};

// image du clavier : toutes les touches utilisées, une couleur par tâche (mêmes groupes que la carte Commandes).
// Rouler : flèches (main droite, par défaut) ou W A S D (main gauche) ; l'autre jeu reste gris (il fonctionne aussi).
const DRIVE = { droite: ['↑', '↓', '←', '→'], gauche: ['W', 'S', 'A', 'D'] };
const KB_GROUPS = (hand) => [
  ['start', 'Démarrer', ['B', 'M', 'P']],
  ['roll', 'Rouler', [...DRIVE[hand], 'Espace']],
  ['forks', 'Fourches', ['R', 'F', 'T', 'G', 'Y', 'U']],
  ['look', 'Regarder, klaxon', ['K', 'V', 'C', 'Z', 'X', 'Échap']],
  ['dock', 'Quai', ['Q', 'N']],
];
// dessin de la fonction, en alternance avec la lettre sur chaque touche utilisée (pour la mémoriser)
const KEY_IC = { B: 'belt', M: 'key', P: 'park', K: 'horn', '↑': 'fwd', '↓': 'rev', '←': 'left', '→': 'right', W: 'fwd', S: 'rev', A: 'left', D: 'right',
  Espace: 'brake', R: 'lift', F: 'lift', T: 'tilt', G: 'tilt', Y: 'spread', U: 'spread', V: 'eye', C: 'cam', Z: 'headL', X: 'headR', 'Échap': 'pause', Q: 'dock', N: 'dock' };
export function keyboardHTML(hand = getKbHand()) {
  const groups = KB_GROUPS(hand);
  const grp = (k) => { const g = groups.find((x) => x[2].includes(k)); return g ? g[0] : ''; };
  // clavier complet (disposition canadienne-française / QWERTY) : les touches inutilisées restent grises, avec
  // leur nom, pour qu'on repère où sont les touches utilisées
  const key = (k, w = 1) => {
    const g = grp(k), ic = g && KEY_IC[k];
    const face = ic ? `<b class="kf kl-t">${k}</b><b class="kf kl-i">${fnIcon(ic)}</b>` : k;
    return `<span class="kk ${g ? 'g-' + g + (ic ? ' alt' : '') : 'off'}${k.length > 2 ? ' wide' : ''}" style="--w:${w}">${face}</span>`;
  };
  const gap = (w) => `<span class="kk gap" style="--w:${w}"></span>`;
  const row = (keys) => `<div class="kr">${keys.map((k) => (k === null ? gap(0.5) : Array.isArray(k) ? (k[0] === null ? gap(k[1]) : key(...k)) : key(k))).join('')}</div>`;
  const main = [
    row([['Échap', 1.5], [null, 13.5]]),
    row(['#', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', ['Retour', 2]]),
    row([['Tab', 1.5], 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '^', '¸', ['<', 1.5]]),
    row([['Verr. maj', 1.75], 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', 'È', ['Entrée', 2.25]]),
    row([['Maj', 2.25], 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', 'É', ['Maj', 2.75]]),
    row([['Ctrl', 1.5], ['Alt', 1.5], ['Espace', 9], ['Alt', 1.5], ['Ctrl', 1.5]]),
  ].join('');
  const arrows = `<div class="kb-arrows">${row([[null, 1], '↑', [null, 1]])}${row(['←', '↓', '→'])}</div>`;
  const legend = groups.map(([id, l]) => `<span class="kl"><i class="g-${id}"></i>${l}</span>`).join('');
  const hb = (h, l) => `<button type="button" data-hand="${h}" aria-pressed="${hand === h}">${l}</button>`;
  const sw = `<div class="kb-hand"><span>Configuration optionnelle : main pour rouler</span>${hb('droite', 'Droite · flèches')}${hb('gauche', 'Gauche · W A S D')}</div>`;
  return `<div class="kb-map"><div class="kb-keys" role="img" aria-label="Clavier : ${groups.map(([, l, k]) => `${l} : ${k.join(', ')}`).join('. ')}"><div class="kb-main">${main}</div>${arrows}</div><div class="kb-legend">${legend}</div>${sw}</div>`;
}

const ICO_ON = '<path d="M3 9.5h4l6-5v15l-6-5H3z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>';
const ICO_OFF = '<path d="M3 9.5h4l6-5v15l-6-5H3z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>';
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export class GuidedTour {
  constructor(app, store) {
    this.app = app; this.store = store; this.i = 0; this.on = false;
    this.holes = [];
    const el = this.el = document.createElement('div');
    el.id = 'tour'; el.className = 'screen hidden'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tour-t');
    el.innerHTML = `<svg class="tour-dim" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tour-rings" aria-hidden="true"></div><div class="tour-hls" aria-hidden="true"></div>
      <div class="tour-card">
        <div class="tour-top"><span class="tour-n" id="tour-n"></span>
          <button type="button" id="tour-voice" class="tour-voice" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"></svg><span>Son</span></button></div>
        <h3 id="tour-t"></h3>
        <div id="tour-img" class="tour-img"></div>
        <p id="tour-p"></p>
        <div class="tour-acts">
          <button type="button" id="tour-prev">Précédent</button>
          <button type="button" id="tour-next" class="primary">Suivant</button>
        </div>
        <div class="tour-foot">
          <label class="tour-off"><input type="checkbox" id="tour-off"> Ne plus afficher</label>
          <button type="button" id="tour-skip" class="tour-skip">Passer la visite</button>
        </div>
        <p class="tour-pad"></p>
      </div>`;
    document.body.appendChild(el);
    el.querySelector('#tour-next').addEventListener('click', () => this.go(1));
    el.querySelector('#tour-prev').addEventListener('click', () => this.go(-1));
    el.querySelector('#tour-skip').addEventListener('click', () => this.close());
    el.querySelector('#tour-voice').addEventListener('click', () => this.toggleSound());
    el.querySelector('#tour-off').addEventListener('change', (e) => this.store.set('tourOff', e.target.checked));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); this.go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); this.go(-1); }
      else if (e.code === 'KeyJ') { e.preventDefault(); e.stopPropagation(); this.toggleSound(); }
    });
    window.addEventListener('resize', () => { if (this.on) { this.place(); this.mark(this.seg || 0, true); } });
    this.syncVoice();
  }

  // zones visibles d'un repère : sélecteur (tous les éléments qui correspondent), tableau, fonction, élément ou zone
  rectsOf(spec) {
    if (!spec || spec === '=') return [];
    if (typeof spec === 'function') return this.rectsOf(spec(this.app));
    if (Array.isArray(spec)) return spec.flatMap((s) => this.rectsOf(s));
    if (spec instanceof Element) return this.visRect(spec);
    if (spec.left !== undefined) return [spec];
    let els = [];
    try { els = [...document.querySelectorAll(spec)]; } catch { return []; }   // :has() absent (ancien navigateur)
    return els.flatMap((t) => this.visRect(t));
  }

  visRect(t) {
    if (!t || (t.offsetParent === null && !(t instanceof SVGElement) && getComputedStyle(t).position !== 'fixed')) return [];
    if (t.closest('[hidden], .hidden')) return [];
    const b = t.getBoundingClientRect();
    return b.width >= 6 && b.height >= 6 ? [{ left: b.left, top: b.top, width: b.width, height: b.height }] : [];
  }

  // zone englobante
  union(rs) {
    if (!rs.length) return null;
    const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
    const r = Math.max(...rs.map((x) => x.left + x.width)), b = Math.max(...rs.map((x) => x.top + x.height));
    return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
  }

  // étapes dont le panneau est à l'écran ; phrases liées à un élément absent retirées
  steps() {
    const app = this.app, dev = app.inputDevice();
    const ctx = { dock: !!this.rectsOf('#dv-lock').length || !!this.rectsOf('#ctrl-card .crow.g-dock').length, free: !!(app.ex && app.ex.free), hand: app.settings && app.settings.hand };
    return tourSteps(dev, ctx).filter((st) => !st.sel || this.rectsOf(st.sel).length)
      .map((st) => ({ ...st, segs: st.segs.filter((s) => !s.need || this.rectsOf(s.need === true ? s.hl : s.need).length) }));
  }

  // au début d'une activité de conduite : seulement si la personne ne l'a pas désactivée
  // force : carte « Découverte du simulateur »
  maybeStart(force) {
    if (this.app.vr && this.app.vr.active) return;
    if (!force && (this.store.get('tourOff', false) || navigator.webdriver)) return;
    // la présentation d'entrée (≈ 3 s) cache le HUD : la visite commence quand elle est finie
    if (this.app.intro) { requestAnimationFrame(() => this.maybeStart(force)); return; }
    this.start();
  }

  start() {
    const app = this.app;
    if (app.mode !== 'play' && app.mode !== 'pause') return;
    app.input.resetThrottle();
    // la présentation d'entrée cache le HUD et se fige pendant la pause : on la termine pour que la visite montre les panneaux
    if (app.intro) { app.intro = null; document.body.classList.remove('intro'); app.camSnap = true; }
    // panneau Stabilité et plan dessinés même si le chariot n'a pas encore roulé (après la présentation d'entrée)
    if (app.fl && !app.fl.mp && app.fl.updateStability) { try { app.fl.updateStability(0, app.world); } catch { /* le prochain pas le dessinera */ } }
    try { if (app.updateHud) app.updateHud(); } catch { /* panneaux dessinés au prochain pas */ }
    app.mode = 'pause';
    // carte des commandes repliée : ouverte pendant la visite, puis repliée de nouveau
    this.refold = !app.ctrlVisible && app.inputDevice() !== 'touch';
    if (this.refold) app.toggleControls();
    this.thumbs = null;
    this.list = this.steps();
    this.fromDiscovery = !!app.discovery;
    this.i = 0; this.on = true;
    document.body.classList.add('tour-on');   // un seul bouton Son à l'écran : celui de la carte (sauf à l'étape du score)
    app.showScreen('#tour');
    this.el.querySelector('#tour-off').checked = !!this.store.get('tourOff', false);
    if (app.narrator) app.narrator.prepare(this.list.flatMap((st) => st.segs.map((s) => s.say)));
    this.show();
  }

  go(d) {
    const n = this.i + d;
    if (n < 0) return;
    if (n >= this.list.length) { this.seen(); if (this.fromDiscovery) this.firstChallenge(); else this.close(); return; }
    this.i = n; this.show();
  }

  show() {
    const st = this.list[this.i], last = this.i === this.list.length - 1, el = this.el;
    el.querySelector('#tour-n').textContent = `${this.i + 1} / ${this.list.length}`;
    // ligne de la manette : seulement si une manette est branchée
    const tp = el.querySelector('.tour-pad');
    tp.textContent = `Manette : ${padLabels().next} = Suivant`;
    tp.style.display = this.app.padConnected && this.app.padConnected() ? '' : 'none';
    el.querySelector('#tour-t').textContent = st.title;
    // étape du score : la voix présente le bouton Son du score ; celui de la carte se retire (demande 77)
    document.body.classList.toggle('tour-score', st.id === 'score');
    el.querySelector('#tour-p').textContent = st.text;
    el.querySelector('#tour-p').hidden = !st.text;
    const box = el.querySelector('#tour-img');
    box.innerHTML = st.img && IMG[st.img] ? IMG[st.img](this) : '';
    box.hidden = !box.innerHTML;
    box.className = `tour-img tim-${st.img || 'none'}`;
    // choix de la main qui conduit : enregistré ; la carte Commandes et les consignes suivent
    box.onclick = st.img === 'kb' ? (e) => {
      const b = e.target.closest('[data-hand]'); if (!b) return;
      const app = this.app; app.settings.hand = b.dataset.hand; setKbHand(app.settings.hand);
      if (app.saveSettings) app.saveSettings();
      box.innerHTML = keyboardHTML(); if (app.renderControls) app.renderControls();
      el.querySelector('#tour-next').focus();   // Entrée continue la visite
    } : null;
    el.classList.toggle('wide', !!st.wide);
    el.querySelector('#tour-prev').disabled = this.i === 0;
    el.querySelector('#tour-next').textContent = last ? (this.fromDiscovery ? 'Commencer le défi' : 'Commencer') : 'Suivant';
    this.place();
    // la carte change parfois de taille juste après (police, image) : nouvelle place si sa taille a changé
    requestAnimationFrame(() => setTimeout(() => {
      const c = el.querySelector('.tour-card');
      if (this.on && this.placed && (Math.abs(c.offsetWidth - this.placed.w) > 2 || Math.abs(c.offsetHeight - this.placed.h) > 2)) this.place();
    }, 60));
    const next = el.querySelector('#tour-next');
    next.focus({ preventScroll: true });
    const pn = this.app.padnav;
    if (pn && pn.active) pn.setFocus(next);
    this.play(0);
  }

  // ---------------------------------------------------------------- narration et repères
  segs() { return this.list && this.list[this.i] ? this.list[this.i].segs : []; }

  // repère du segment k : le dernier repère défini jusqu'à k (« = » garde le précédent)
  hlOf(k) {
    const sg = this.segs();
    for (let j = Math.min(k, sg.length - 1); j >= 0; j--) if (sg[j].hl !== '=') return sg[j].hl;
    return null;
  }

  // éclaire l'élément nommé par la phrase k (repère secondaire, dans le panneau éclairé)
  mark(k, now) {
    this.seg = k;
    this.lit(k);
    const box = this.el.querySelector('.tour-hls');
    const rs = this.rectsOf(this.hlOf(k));
    while (box.children.length < rs.length) box.appendChild(document.createElement('i'));
    [...box.children].forEach((e, j) => {
      const r = rs[j];
      e.classList.toggle('on', !!r);
      if (!r) return;
      const m = r.round ? 2 : 4;
      e.classList.toggle('round', !!r.round);
      if (now) e.style.transition = 'none';
      Object.assign(e.style, { left: `${r.left - m}px`, top: `${r.top - m}px`, width: `${r.width + 2 * m}px`, height: `${r.height + 2 * m}px` });
      if (now) { void e.offsetWidth; e.style.transition = ''; }
    });
  }

  // lit les phrases de l'étape, une à la fois ; chaque phrase éclaire son élément. Voix coupée : même rythme, sans voix.
  // Une pause d'environ 0,6 s entre deux repères. Rien ne passe à l'étape suivante tout seul.
  async play(from) {
    const tok = this.tok = {};
    const N = this.app.narrator, segs = this.segs();
    if (N) N.stop();
    const alive = () => this.tok === tok && this.on;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    // la première phrase part tout de suite, dans le geste (clic sur Suivant) : l'iPhone n'accepte un son lancé
    // par la page que pendant le geste de la personne
    this.mark(from, from === 0);
    for (let k = from; k < segs.length && alive(); k++) {
      this.mark(k);
      const say = segs[k].say, t0 = performance.now();
      const est = Math.max(1200, (clean(say).length / 14) * 1000 / ((N && N.rate) || 1));
      const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
      if (this.voice && N && N.available && active) {
        N.sayAll([say]);
        while (alive() && (N.current || N.paused)) await wait(100);
        // aucune voix disponible (la phrase s'est terminée aussitôt) : le même rythme qu'à voix haute
        if (alive() && performance.now() - t0 < 400) await wait(est);
      } else await wait(est);
      if (k + 1 < segs.length && alive()) await wait(segs[k + 1].hl === '=' ? 200 : 600);
    }
  }

  // voix de la visite = son de la conduite (bouton Son, touche J)
  get voice() { return !this.app.settings || this.app.settings.sound !== false; }

  toggleSound() {
    if (this.app.setSound) this.app.setSound(!this.voice);
    else this.soundChanged();
  }

  // le son vient d'être coupé ou remis (bouton de la carte, touche J, réglages)
  soundChanged() {
    this.syncVoice();
    if (!this.on) return;
    if (this.voice) this.play(this.seg || 0);
    else this.play(Math.min((this.seg || 0) + 1, Math.max(0, this.segs().length - 1)));
  }

  syncVoice() {
    const b = this.el.querySelector('#tour-voice');
    b.setAttribute('aria-pressed', String(this.voice));
    b.classList.toggle('off', !this.voice);
    b.title = this.voice ? 'Couper le son et la voix (J)' : 'Remettre le son et la voix (J)';
    b.querySelector('svg').innerHTML = this.voice ? ICO_ON : ICO_OFF;
  }

  // ---------------------------------------------------------------- projecteur et carte
  // zones éclairées : un trou par panneau dans le voile sombre, avec un contour ; la carte se place à côté
  // zones (trous du voile) d'une liste de panneaux
  holesOf(sel) {
    const m = 8, sels = sel ? (Array.isArray(sel) ? sel : [sel]) : [];
    return sels.map((s) => this.union(this.rectsOf(s))).filter(Boolean)
      .map((r) => ({ x: r.left - m, y: r.top - m, w: r.width + 2 * m, h: r.height + 2 * m }));
  }

  // panneaux éclairés pendant la phrase k (demande 73) : ceux de la phrase (lit), sinon ceux de l'étape
  lit(k) {
    const st = this.list && this.list[this.i];
    if (!st) return;
    const sg = st.segs[k];
    const sel = sg && sg.lit !== undefined ? sg.lit : st.sel;
    const key = `${this.i}|${JSON.stringify(sel)}`;
    if (key === this.litKey && this.holes && this.holes.length) return;
    this.litKey = key;
    this.setHoles(this.holesOf(sel));
  }

  place() {
    const st = this.list[this.i], card = this.el.querySelector('.tour-card');
    const W = innerWidth, H = innerHeight, m = 8, gap = 14;
    card.style.left = card.style.top = card.style.width = '';
    this.unhide();
    const holes = this.holesOf(st.sel);
    this.litKey = null;   // les panneaux éclairés suivent la phrase (mark)
    const r = this.union(holes.map((h) => ({ left: h.x + m, top: h.y + m, width: h.w - 2 * m, height: h.h - 2 * m })));
    this.el.classList.toggle('center', !r);
    if (!r) { this.hideUnder([]); this.placed = { w: card.offsetWidth, h: card.offsetHeight }; return; }
    // panneaux de l'écran (éclairés ou non) : la carte n'en couvre aucun s'il existe une place libre (correction 1.99.7)
    const lit = holes.map((h) => ({ l: h.x, t: h.y, r: h.x + h.w, b: h.y + h.h }));
    const others = PANELS.flatMap((sel) => this.rectsOf(sel)).map((b) => ({ l: b.left - 6, t: b.top - 6, r: b.left + b.width + 6, b: b.top + b.height + 6 }))
      .filter((o) => !lit.some((h) => o.l >= h.l - 8 && o.r <= h.r + 8 && o.t >= h.t - 8 && o.b <= h.b + 8));
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hit = (a, x, y, w, h) => x < a.r && x + w > a.l && y < a.b && y + h > a.t;
    const inside = (a, x, y, w, h) => a.l >= x && a.r <= x + w && a.t >= y && a.b <= y + h;
    // balayage de l'écran : place la plus proche de la zone éclairée ; mode 0 = ne touche rien ; mode 1 = ne couvre
    // que des panneaux non éclairés, chacun en entier (jamais un bout coupé) ; mode 2 = le moins de surface couverte
    const scan = (w, h, mode) => {
      let best = null;
      const stepX = Math.max(6, W / 90), stepY = Math.max(6, H / 70);
      for (let y = 8; y + h <= H - 8 + 0.5; y += stepY) {
        for (let x = 8; x + w <= W - 8 + 0.5; x += stepX) {
          if (lit.some((a) => hit(a, x, y, w, h))) continue;
          if (mode < 2 && others.some((a) => hit(a, x, y, w, h) && (mode === 0 || !inside(a, x, y, w, h)))) continue;
          const area = (a) => Math.max(0, Math.min(a.r, x + w) - Math.max(a.l, x)) * Math.max(0, Math.min(a.b, y + h) - Math.max(a.t, y));
          const d = Math.hypot(x + w / 2 - cx, y + h / 2 - cy) + (mode === 1 ? others.filter((a) => hit(a, x, y, w, h)).length * 4000 : 0)
            + (mode === 2 ? others.reduce((n, a) => n + (inside(a, x, y, w, h) ? 0 : area(a)), 0) : 0);
          if (!best || d < best.d) best = { x, y, d, mode };
        }
      }
      return best;
    };
    card.classList.remove('tight');
    let cw = card.offsetWidth, ch = card.offsetHeight;
    const w0 = cw;
    // pas de place : la carte se réduit (de 10 px en 10 px, jusqu'à 260 px de large), puis devient plus compacte
    // (image et marges plus petites) ; ensuite seulement, elle couvre des panneaux non éclairés en entier
    const fit = (mode, min = 260) => {
      for (let w = w0; w >= min; w -= 10) {
        card.style.width = w === w0 ? '' : `${w}px`; cw = card.offsetWidth; ch = card.offsetHeight;
        if (w < w0 && (card.scrollHeight > card.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1)) break;   // trop étroite : le contenu ne tient plus
        const sp = scan(cw, ch, mode);
        if (sp) return sp;
      }
      return null;
    };
    let spot = fit(0);
    if (!spot) { card.classList.add('tight'); spot = fit(0) || fit(1); }
    if (!spot) { spot = fit(2, 230); }   // téléphone : le moins possible sur les commandes, jamais sur la zone éclairée
    let x, y;
    if (spot) ({ x, y } = spot);
    else { x = r.right + gap; y = r.top; }   // dernier recours (ne devrait pas arriver)
    x = Math.max(8, Math.min(W - cw - 8, x)); y = Math.max(8, Math.min(H - ch - 8, y));
    card.style.left = `${Math.round(x)}px`; card.style.top = `${Math.round(y)}px`;
    this.placed = { w: cw, h: ch };
    if (spot && spot.mode === 2) this.hideUnder(lit);
  }

  // petit écran : un panneau non éclairé que la carte couvre en partie s'efface pendant l'étape (jamais un bout coupé)
  hideUnder(lit) {
    const c = this.el.querySelector('.tour-card').getBoundingClientRect();
    PANELS.forEach((sel) => document.querySelectorAll(sel).forEach((e) => {
      const b = e.getBoundingClientRect();
      if (b.width < 2 || !(b.left < c.right && b.right > c.left && b.top < c.bottom && b.bottom > c.top)) return;
      if (lit.some((h) => b.left >= h.l - 8 && b.right <= h.r + 8 && b.top >= h.t - 8 && b.bottom <= h.b + 8)) return;
      if (b.left >= c.left && b.right <= c.right && b.top >= c.top && b.bottom <= c.bottom) return;
      e.classList.add('tour-hid');
    }));
  }

  unhide() { document.querySelectorAll('.tour-hid').forEach((e) => e.classList.remove('tour-hid')); }

  // voile sombre percé (un trou par zone) ; passage en douceur d'une étape à l'autre
  setHoles(to) {
    const path = this.el.querySelector('.tour-dim path'), rings = this.el.querySelector('.tour-rings');
    const W = innerWidth, H = innerHeight;
    const draw = (hs) => {
      path.setAttribute('d', `M0 0H${W}V${H}H0Z` + hs.map(({ x, y, w, h }) => {
        const k = Math.max(0, Math.min(14, w / 2, h / 2));
        return `M${x + k} ${y}H${x + w - k}A${k} ${k} 0 0 1 ${x + w} ${y + k}V${y + h - k}A${k} ${k} 0 0 1 ${x + w - k} ${y + h}H${x + k}A${k} ${k} 0 0 1 ${x} ${y + h - k}V${y + k}A${k} ${k} 0 0 1 ${x + k} ${y}Z`;
      }).join(''));
      while (rings.children.length < hs.length) rings.appendChild(document.createElement('i'));
      [...rings.children].forEach((e, j) => {
        const h = hs[j]; e.hidden = !h;
        if (h) Object.assign(e.style, { left: `${h.x}px`, top: `${h.y}px`, width: `${h.w}px`, height: `${h.h}px` });
      });
    };
    const from = this.holes || [];
    this.holes = to;
    cancelAnimationFrame(this.holeRaf);
    // même nombre de zones : glissement d'une zone à l'autre (≈ 0,35 s) ; sinon changement direct
    if (reduced() || !from.length || from.length !== to.length) { draw(to); return; }
    const t0 = performance.now(), D = 350;
    const step = () => {
      const u = Math.min(1, (performance.now() - t0) / D), e = 1 - (1 - u) ** 3;
      draw(to.map((h, j) => { const f = from[j]; return { x: f.x + (h.x - f.x) * e, y: f.y + (h.y - f.y) * e, w: f.w + (h.w - f.w) * e, h: f.h + (h.h - f.h) * e }; }));
      if (u < 1) this.holeRaf = requestAnimationFrame(step);
    };
    step();
  }

  // trois vues en vignettes, prises dans la scène au moment de la visite (Vue extérieure, Vue cabine, Vue fourches)
  viewThumbs() {
    const app = this.app, labels = ['Vue extérieure', 'Vue cabine', 'Vue fourches'];
    if (!this.thumbs) {
      this.thumbs = [];
      const r = app.renderer, cam = app.camera, keep = app.camIdx, asp = cam && cam.aspect;
      try {
        const w = 320, h = 180;
        for (let k = 0; k < 3; k++) {
          app.setCam(k);
          for (let n = 0; n < 4; n++) app.updateCamera(0.5, false);
          cam.aspect = r.domElement.width / r.domElement.height; cam.clearViewOffset(); cam.updateProjectionMatrix();
          r.render(app.scene, cam);
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const src = r.domElement, sw = src.width, sh = src.height, sa = w / h;
          // recadrage au centre de l'image (mêmes proportions que la vignette)
          const cw = Math.min(sw, sh * sa), chh = cw / sa;
          c.getContext('2d').drawImage(src, (sw - cw) / 2, (sh - chh) / 2, cw, chh, 0, 0, w, h);
          this.thumbs.push(c.toDataURL('image/jpeg', 0.82));
        }
      } catch { this.thumbs = []; }
      try {
        cam.aspect = asp; cam.updateProjectionMatrix();
        app.setCam(keep); app.camSnap = true;
        for (let n = 0; n < 4; n++) app.updateCamera(0.5, false);
        app.frozenKey = null;   // l'image figée de la pause est redessinée avec la vue choisie
      } catch { /* la vue reprend au prochain pas */ }
    }
    const fig = (inner, k) => `<figure>${inner}<figcaption>${labels[k]}</figcaption></figure>`;
    if (this.thumbs.length !== 3) return `<div class="ti-views">${labels.map((l, k) => fig('<span class="ti-noimg"></span>', k)).join('')}</div>`;
    return `<div class="ti-views">${this.thumbs.map((u, k) => fig(`<img src="${u}" alt="">`, k)).join('')}</div>`;
  }

  // visite écoutée jusqu'au bout : crochet vert sur la carte Découverte
  seen() {
    this.store.set('tourSeen', true);
    document.querySelectorAll('.discover-card').forEach((c) => c.classList.add('seen'));
  }

  // Visite lancée par la carte « Découverte du simulateur » (demande 58) : à la fin, le premier défi
  // (Première palette) s'ouvre avec ses consignes, au lieu de rester dans la scène de la découverte.
  firstChallenge() {
    if (!this.on) return;
    this.on = false; this.tok = null;
    document.body.classList.remove('tour-on', 'tour-score');
    this.unhide();
    this.setHoles([]);
    if (this.refold && this.app.ctrlVisible) this.app.toggleControls();
    this.app.narrator && this.app.narrator.stop && this.app.narrator.stop();
    this.app.openFirstChallenge();
  }

  close() {
    if (!this.on) return;
    this.on = false; this.tok = null;
    document.body.classList.remove('tour-on', 'tour-score');
    this.unhide();
    this.setHoles([]);
    if (this.refold && this.app.ctrlVisible) this.app.toggleControls();
    this.app.narrator && this.app.narrator.stop && this.app.narrator.stop();
    this.app.resume();
  }
}

// toutes les phrases dites par la visite, tous appareils et toutes variantes (enregistrement des voix, relecture)
export const tourTexts = () => [...new Set(['kb', 'kb-gauche', 'pad', 'touch', 'pupitre'].flatMap((d) => tourSteps(d.slice(0, 2) === 'kb' ? 'kb' : d, { dock: true, free: true, hand: d === 'kb-gauche' ? 'gauche' : 'droite' }).flatMap((st) => st.segs.map((s) => s.say))))];
