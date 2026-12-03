// Manettes de jeu (Xbox, PlayStation, Switch, 8BitDo…) : reconnaissance et disposition commune.
// Chrome, Edge et Safari présentent ces manettes avec la disposition « standard » du W3C.
// Firefox (surtout sous Linux / macOS) et certaines liaisons Bluetooth les présentent en disposition
// « non standard » : boutons et axes dans un autre ordre, gâchettes sous forme d'axes.
// standardPad() les ramène à la disposition standard, pour que tout le simulateur (conduite et menus)
// lise une seule disposition.

// Noms (ou identifiants USB fabricant) des manettes de jeu courantes
const KNOWN = /xbox|xinput|x-box|microsoft|045e|playstation|dualshock|dualsense|054c|sony|wireless controller|nintendo|057e|pro controller|joy-con|8bitdo|2dc8|logitech|046d|steam|28de|gamepad|game controller|controller/i;

// Manette de jeu (par opposition au pupitre physique fabriqué à l'école, « Pupitre chariot CFP »)
export function isGameController(gp) {
  if (!gp) return false;
  if (/pupitre/i.test(gp.id)) return false;
  return gp.mapping === 'standard' || KNOWN.test(gp.id);
}

// gâchettes vues comme des axes : Firefox renvoie 0 tant qu'on n'y a pas touché, puis −1 au repos
const touched = new Map();

const btn = (on, v) => ({ pressed: !!on, value: v == null ? (on ? 1 : 0) : v, touched: !!on });

export function standardPad(gp) {
  if (!gp || gp.mapping === 'standard') return gp;
  const B = (i) => gp.buttons[i] || btn(false);
  const A = (i) => gp.axes[i] || 0;
  let buttons, axes;
  if (gp.axes.length >= 6) {
    // disposition du pilote « xpad » (manette Xbox dans Firefox) :
    // axes 0-1 manche gauche, 2 gâchette G, 3-4 manche droit, 5 gâchette D, 6-7 croix ;
    // boutons A B X Y LB RB Back Start Xbox L3 R3
    const key = gp.index + '|' + gp.id;
    const seen = touched.get(key) || {};
    touched.set(key, seen);
    const trig = (i) => { const v = A(i); if (v !== 0) seen[i] = true; return seen[i] ? Math.min(1, Math.max(0, (v + 1) / 2)) : 0; };
    const lt = trig(2), rt = trig(5), dx = A(6), dy = A(7);
    buttons = [B(0), B(1), B(2), B(3), B(4), B(5), btn(lt > 0.1, lt), btn(rt > 0.1, rt), B(6), B(7), B(9), B(10),
      btn(dy < -0.5 || B(11).pressed), btn(dy > 0.5 || B(12).pressed), btn(dx < -0.5 || B(13).pressed), btn(dx > 0.5 || B(14).pressed), B(8)];
    axes = [A(0), A(1), A(3), A(4)];
  } else {
    // disposition inconnue : on suppose l'ordre standard (la plupart des manettes génériques)
    buttons = Array.from({ length: 17 }, (_, i) => B(i));
    axes = [A(0), A(1), A(2), A(3)];
  }
  return { id: gp.id, index: gp.index, connected: gp.connected, mapping: 'standard', buttons, axes, original: gp };
}

// Manette de jeu à utiliser : disposition standard d'abord, puis manette reconnue, puis toute autre
// manette (sauf le pupitre, lu à part). Renvoyée dans la disposition standard.
export function findGamePad(skip) {
  const pads = [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter((g) => g && g.connected && g !== skip && !/pupitre/i.test(g.id));
  const gp = pads.find((g) => g.mapping === 'standard') || pads.find((g) => isGameController(g)) || pads[0];
  return gp ? standardPad(gp) : null;
}
