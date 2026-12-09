// Manettes de jeu (Xbox, PlayStation, Switch, 8BitDo…) : reconnaissance et disposition commune.
// Chrome, Edge et Safari présentent ces manettes avec la disposition « standard » du W3C.
// Firefox (surtout sous Linux / macOS) et certaines liaisons Bluetooth les présentent en disposition
// « non standard » : boutons et axes dans un autre ordre, gâchettes sous forme d'axes.
// standardPad() les ramène à la disposition standard, pour que tout le simulateur (conduite et menus)
// lise une seule disposition.
// padFamily() : Xbox ou PlayStation, pour afficher les bons marquages (✕ ○ □ △, L1 R1…).
import { setPadFamily } from './padmap.js';

// Noms (ou identifiants USB fabricant) des manettes de jeu courantes
const KNOWN = /xbox|xinput|x-box|microsoft|045e|playstation|dualshock|dualsense|054c|sony|wireless controller|nintendo|057e|pro controller|joy-con|8bitdo|2dc8|logitech|046d|steam|28de|gamepad|game controller|controller/i;

// Manette de jeu (par opposition au pupitre physique fabriqué à l'école, « Pupitre chariot CFP »)
export function isGameController(gp) {
  if (!gp) return false;
  if (/pupitre/i.test(gp.id)) return false;
  return gp.mapping === 'standard' || KNOWN.test(gp.id);
}

// Famille d'une manette : 'ps5' (DualSense), 'ps' (DualShock 4 et autres manettes Sony) ou 'xbox'
// (Xbox et toutes les autres). « Xbox Wireless Controller » contient aussi « wireless controller ».
const SONY = /054c|sony|playstation|dualshock|dualsense|wireless controller/i;
export function padFamily(gp) {
  const id = (gp && gp.id) || '';
  if (/xbox|xinput|x-box|microsoft|045e/i.test(id) || !SONY.test(id)) return 'xbox';
  return /dualsense|product: 0ce6|product: 0df2|054c-0ce6|054c-0df2/i.test(id) ? 'ps5' : 'ps';
}

// gâchettes vues comme des axes : Firefox renvoie 0 tant qu'on n'y a pas touché, puis −1 au repos
const touched = new Map();

const btn = (on, v) => ({ pressed: !!on, value: v == null ? (on ? 1 : 0) : v, touched: !!on });

export function standardPad(gp) {
  if (!gp || gp.mapping === 'standard') return gp;
  const B = (i) => gp.buttons[i] || btn(false);
  const A = (i) => gp.axes[i] || 0;
  let buttons, axes;
  const sony = padFamily(gp) !== 'xbox';
  if (sony && gp.axes.length >= 10) {
    // manette Sony vue comme manette HID brute (Firefox sous Windows / macOS sans correction) :
    // boutons □ ✕ ○ △ L1 R1 L2 R2 Share Options L3 R3 PS pavé tactile ;
    // axes 0-1 manche gauche, 2 manche droit X, 3 gâchette G, 4 gâchette D, 5 manche droit Y, 9 croix (chapeau)
    const key = gp.index + '|' + gp.id;
    const seen = touched.get(key) || {};
    touched.set(key, seen);
    const trig = (i, b) => { const v = A(i); if (v !== 0) seen[i] = true; const t = seen[i] ? Math.min(1, Math.max(0, (v + 1) / 2)) : 0; return Math.max(t, B(b).value || 0); };
    const lt = trig(3, 6), rt = trig(4, 7);
    // chapeau : −1 = haut, puis par pas de 2/7 dans le sens horaire ; au repos > 1
    const h = A(9), dir = h >= -1.05 && h <= 1.05 ? Math.round((h + 1) * 3.5) % 8 : -1;
    const hat = (d) => dir >= 0 && [d, (d + 1) % 8, (d + 7) % 8].includes(dir);
    buttons = [B(1), B(2), B(0), B(3), B(4), B(5), btn(lt > 0.1, lt), btn(rt > 0.1, rt), B(8), B(9), B(10), B(11),
      btn(hat(0)), btn(hat(4)), btn(hat(6)), btn(hat(2)), B(12), B(13)];
    axes = [A(0), A(1), A(2), A(5)];
  } else if (sony && gp.axes.length >= 6) {
    // pilote Linux « hid-playstation » / « hid-sony » (Firefox sous Linux) : mêmes axes que xpad ;
    // boutons ✕ ○ △ □ L1 R1 L2 R2 Share Options PS L3 R3 (△ et □ inversés par rapport au standard)
    const key = gp.index + '|' + gp.id;
    const seen = touched.get(key) || {};
    touched.set(key, seen);
    const trig = (i) => { const v = A(i); if (v !== 0) seen[i] = true; return seen[i] ? Math.min(1, Math.max(0, (v + 1) / 2)) : 0; };
    const lt = trig(2), rt = trig(5), dx = A(6), dy = A(7);
    buttons = [B(0), B(1), B(3), B(2), B(4), B(5), btn(lt > 0.1 || B(6).pressed, lt), btn(rt > 0.1 || B(7).pressed, rt), B(8), B(9), B(11), B(12),
      btn(dy < -0.5), btn(dy > 0.5), btn(dx < -0.5), btn(dx > 0.5), B(10)];
    axes = [A(0), A(1), A(3), A(4)];
  } else if (gp.axes.length >= 6) {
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
  if (gp) setPadFamily(padFamily(gp));
  return gp ? standardPad(gp) : null;
}
