// Disposition de la manette, modifiable dans les Réglages : chaque fonction est reliée à un bouton.
// Gâchettes (avancer, freiner / reculer) et pavé directionnel ← → (positionneur) restent fixes ;
// les deux manches peuvent être inversés (volant à droite, fourches à gauche).
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).
const store = {
  get(k, d) { try { const v = localStorage.getItem('chariot.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('chariot.' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
};

// Boutons qu'on peut attribuer (index de la manette « standard » du navigateur)
export const PAD_BUTTONS = {
  a: { idx: 0, mark: 'A', name: 'bouton du bas (A)', short: 'Bouton du bas' },
  b: { idx: 1, mark: 'B', name: 'bouton de droite (B)', short: 'Bouton de droite' },
  x: { idx: 2, mark: 'X', name: 'bouton de gauche (X)', short: 'Bouton de gauche' },
  y: { idx: 3, mark: 'Y', name: 'bouton du haut (Y)', short: 'Bouton du haut' },
  lb: { idx: 4, mark: 'LB', name: 'bouton supérieur gauche (LB)', short: 'Bouton supérieur gauche' },
  rb: { idx: 5, mark: 'RB', name: 'bouton supérieur droit (RB)', short: 'Bouton supérieur droit' },
  view: { idx: 8, mark: '⧉', name: 'bouton Affichage ⧉', short: 'Bouton Affichage' },
  menu: { idx: 9, mark: '☰', name: 'bouton Menu ☰', short: 'Bouton Menu' },
  up: { idx: 12, mark: '↑', name: 'pavé directionnel ↑', short: 'Pavé directionnel ↑' },
  down: { idx: 13, mark: '↓', name: 'pavé directionnel ↓', short: 'Pavé directionnel ↓' },
  ls: { idx: 10, mark: 'L3', name: 'manche gauche enfoncé (L3)', short: 'Manche gauche enfoncé' },
  rs: { idx: 11, mark: 'R3', name: 'manche droit enfoncé (R3)', short: 'Manche droit enfoncé' },
};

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

export const PAD_DEFAULT = { belt: 'up', engine: 'view', park: 'down', lookLeft: 'lb', lookRight: 'rb', horn: 'x', lookBack: 'a', camera: 'y', pause: 'menu', overview: 'ls', tour: 'rs', swapSticks: false };

let map = null;
export function padMap() {
  if (!map) {
    const saved = store.get('padMap2', {}) || {};
    map = Object.assign({}, PAD_DEFAULT);
    for (const k of Object.keys(PAD_ACTIONS)) if (PAD_BUTTONS[saved[k]]) map[k] = saved[k];
    map.swapSticks = !!saved.swapSticks;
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
// {pad:steer} / {pad:forks} → « manche gauche » / « manche droit »
export function padText(t) {
  return String(t).replace(/\{pad:(\w+)\}/g, (m, k) => {
    if (k === 'steer' || k === 'forks') return `manche ${stickOf(k)}`;
    const b = buttonOf(k);
    return b ? b.name.replace(/ \(([^)]+)\)$/, ', $1') : m;
  });
}
