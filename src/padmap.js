// Disposition de la manette, modifiable dans les Réglages : chaque fonction est reliée à un bouton.
// Gâchettes (avancer, freiner / reculer) et pavé directionnel ← → (positionneur) restent fixes ;
// les deux manches peuvent être inversés (volant à droite, fourches à gauche).
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).
const store = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
};

// Marquages imprimés sur la manette, par famille (seule source des libellés de boutons).
// Même disposition « standard » pour les deux : bouton du bas = A (Xbox) = ✕ (PlayStation), etc.
// next : bouton Suivant de la visite guidée.
export const PAD_LABELS = {
  xbox: {
    a: 'A', b: 'B', x: 'X', y: 'Y', lb: 'LB', rb: 'RB', lt: 'LT', rt: 'RT', ls: 'L3', rs: 'R3', home: 'Xbox',
    view: '⧉', menu: '☰', viewName: 'bouton Affichage ⧉', menuName: 'bouton Menu ☰', viewShort: 'Bouton Affichage', menuShort: 'Bouton Menu',
    next: 'bouton vert du bas',
  },
  ps: {
    a: '✕', b: '○', x: '□', y: '△', lb: 'L1', rb: 'R1', lt: 'L2', rt: 'R2', ls: 'L3', rs: 'R3', home: 'PS',
    view: 'Partage', menu: 'Options', viewName: 'bouton Partage (Share)', menuName: 'bouton Options', viewShort: 'Bouton Partage', menuShort: 'Bouton Options',
    next: 'bouton ✕',
  },
};
// DualSense (PS5) : le bouton Partage s'appelle Créer (Create)
// Sur le schéma, le nom français remplace le marquage anglais imprimé (Loi 101) ; le marquage reste entre parenthèses dans viewName.
PAD_LABELS.ps5 = Object.assign({}, PAD_LABELS.ps, { view: 'Créer', viewName: 'bouton Créer (Create)', viewShort: 'Bouton Créer' });

// Famille de la manette branchée (src/gamepad.js : padFamily) ; Xbox par défaut
let family = 'xbox';
const famListeners = [];
export const padFamily = () => family;
export const padLabels = () => PAD_LABELS[family];
export const isPS = () => family !== 'xbox';
export function setPadFamily(f) {
  if (!PAD_LABELS[f] || f === family) return false;
  family = f;
  for (const fn of famListeners) fn(f);
  return true;
}
export function onPadFamily(fn) { famListeners.push(fn); }

// Boutons qu'on peut attribuer (index de la manette « standard » du navigateur) ; marquage selon la famille
const L = (k) => padLabels()[k];
const BTN = (idx, where, mk) => ({ idx, get mark() { return L(mk); }, get name() { return `${where} (${L(mk)})`; }, short: cap(where) });
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export const PAD_BUTTONS = {
  a: BTN(0, 'bouton du bas', 'a'),
  b: BTN(1, 'bouton de droite', 'b'),
  x: BTN(2, 'bouton de gauche', 'x'),
  y: BTN(3, 'bouton du haut', 'y'),
  lb: BTN(4, 'bouton supérieur gauche', 'lb'),
  rb: BTN(5, 'bouton supérieur droit', 'rb'),
  view: { idx: 8, get mark() { return L('view'); }, get name() { return L('viewName'); }, get short() { return L('viewShort'); } },
  menu: { idx: 9, get mark() { return L('menu'); }, get name() { return L('menuName'); }, get short() { return L('menuShort'); } },
  up: { idx: 12, mark: '↑', name: 'pavé directionnel ↑', short: 'Pavé directionnel ↑' },
  down: { idx: 13, mark: '↓', name: 'pavé directionnel ↓', short: 'Pavé directionnel ↓' },
  ls: BTN(10, 'manche gauche enfoncé', 'ls'),
  rs: BTN(11, 'manche droit enfoncé', 'rs'),
};
// Gâchettes (fixes) : « gâchette droite (RT) » ou « gâchette droite (R2) »
export const trigName = (side) => `gâchette ${side === 'rt' ? 'droite' : 'gauche'} (${L(side)})`;

// Fonctions qu'on peut déplacer : nom, icône du schéma, couleur de la pastille, groupe de la carte
export const PAD_ACTIONS = {
  belt: { label: 'Ceinture', icon: 'belt', color: '#f5a300', dark: true, group: 'Démarrer' },
  engine: { label: 'Moteur (marche · arrêt)', icon: 'key', color: '#7b4fd0', group: 'Démarrer' },
  park: { label: 'Frein de stationnement (serrer · desserrer)', icon: 'park', color: '#d9342b', group: 'Démarrer' },
  horn: { label: 'Klaxon', icon: 'horn', color: '#2f6fd6', group: 'Autres', hold: true },
  lookLeft: { label: 'Cabine : tourner la tête à gauche (maintenir)', icon: 'headL', color: '#1f6f8b', group: 'Autres', hold: true },
  lookRight: { label: 'Cabine : tourner la tête à droite (maintenir)', icon: 'headR', color: '#1f6f8b', group: 'Autres', hold: true },
  lookBack: { label: 'Regarder derrière (maintenir)', icon: 'eye', color: '#2e9e4f', group: 'Autres', hold: true },
  camera: { label: 'Caméra', icon: 'cam', color: '#f2c200', dark: true, group: 'Autres' },
  pause: { label: 'Pause', icon: 'pause', color: '#2a3039', group: 'Autres' },
  overview: { label: 'Où suis-je ?', icon: 'pin', color: '#2a3039', group: 'Autres' },
  tour: { label: 'Faire le tour du chariot', icon: 'orbit', color: '#2a3039', group: 'Autres' },
};

// Démarrage (demande du propriétaire) : moteur en haut de la croix (↑), frein de stationnement en bas (↓),
// ceinture au bouton du centre de la manette, juste au-dessus de la croix (Affichage ⧉ / Partage / Créer) :
// la croix n'a pas de bouton en son centre.
export const PAD_DEFAULT = { belt: 'view', engine: 'up', park: 'down', lookLeft: 'lb', lookRight: 'rb', horn: 'x', lookBack: 'a', camera: 'y', pause: 'menu', overview: 'ls', tour: 'rs', swapSticks: false };

let map = null;
export function padMap() {
  if (!map) {
    const saved = store.get('padMap2', {}) || {};
    map = Object.assign({}, PAD_DEFAULT);
    for (const k of Object.keys(PAD_ACTIONS)) if (PAD_BUTTONS[saved[k]]) map[k] = saved[k];
    map.swapSticks = !!saved.swapSticks;
    // ancienne disposition par défaut (ceinture ↑, moteur au bouton Affichage) : passage unique à la nouvelle
    if (!store.get('padMapV', 0)) {
      if (saved.belt === 'up' && saved.engine === 'view') { map.belt = 'view'; map.engine = 'up'; store.set('padMap2', map); }
      store.set('padMapV', 2);
    }
    // une fonction par bouton : en cas de doublon (sauvegarde abîmée), on revient à la disposition par défaut
    const used = Object.keys(PAD_ACTIONS).map((k) => map[k]);
    if (new Set(used).size !== used.length) map = Object.assign({}, PAD_DEFAULT, { swapSticks: map.swapSticks });
  }
  return map;
}

// Attribue un bouton à une fonction ; la fonction qui avait ce bouton prend l'ancien bouton (échange)
export function setPadButton(action, btn) {
  const m = padMap();
  if (!PAD_ACTIONS[action] || !PAD_BUTTONS[btn] || m[action] === btn) return;
  const other = Object.keys(PAD_ACTIONS).find((k) => m[k] === btn);
  if (other) m[other] = m[action];
  m[action] = btn;
  store.set('padMap2', m);
}
export function setSwapSticks(on) { padMap().swapSticks = !!on; store.set('padMap2', padMap()); }
export function resetPadMap() { map = Object.assign({}, PAD_DEFAULT); store.set('padMap2', map); }

// Fonction attribuée à un bouton (ou null)
export function actionOf(btn) { const m = padMap(); return Object.keys(PAD_ACTIONS).find((k) => m[k] === btn) || null; }
export function buttonOf(action) { return PAD_BUTTONS[padMap()[action]]; }
// Manches : 'steer' (volant) et 'forks' (levée, inclinaison)
export function stickOf(role) { const sw = padMap().swapSticks; return (role === 'steer') !== sw ? 'gauche' : 'droit'; }

// Jetons des textes (fiches des pièces) : {pad:belt} → « bouton supérieur gauche, LB » ;
// {pad:steer} / {pad:forks} → « manche gauche » / « manche droit » ; {pad:lt} → « gâchette gauche, LT »
export function padText(t) {
  return String(t).replace(/\{pad:(\w+)\}/g, (m, k) => {
    if (k === 'steer' || k === 'forks') return `manche ${stickOf(k)}`;
    if (k === 'lt' || k === 'rt') return trigName(k).replace(/ \(([^)]+)\)$/, ', $1');
    const b = buttonOf(k);
    return b ? b.name.replace(/ \(([^)]+)\)$/, ', $1') : m;
  });
}
