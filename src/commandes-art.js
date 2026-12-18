// Commandes dessinées de la fiche de départ d'un défi (demande 290, édition 1.0 bêta : un seul modèle dans les quatre
// formations, comme controlsArt() du pont roulant, du chargeur sur roues et du camion-grue) : l'appareil utilisé est
// dessiné, et chaque touche porte le dessin de sa fonction. Seulement les touches de l'exercice (positionneur, poste
// du quai : exUses() de src/main.js) ; les autres touches restent grises, le clavier reste reconnaissable.
// Couleurs des tâches = celles du panneau Commandes de la conduite (renderControls, #ctrl-body .crow.g-*).
// Clavier : touches de src/input.js ; manette : schéma de src/manette.js ; écran tactile et pupitre : rien
// (les commandes à l'écran et le pupitre portent déjà leurs dessins).
import { IC, padIconsSVG } from './manette.js';

export const GROUP_COL = { start: '#d9822b', roll: '#1f9d55', forks: '#2a7bbf', look: '#7d5ba6', dock: '#0f8b8d' };

// pictogramme (grille 24) centré en cx, cy, taille s (px)
const pic = (k, cx, cy, s = 24) => `<g class="ka-ic" transform="translate(${cx - s / 2} ${cy - s / 2}) scale(${s / 24})">${IC[k] || ''}</g>`;
// touche : x, y, largeur, nom imprimé, [pictogramme, flèche du sens, fonction (au survol)], tâche (couleur) ;
// sans tâche = touche inutilisée
function key(x, y, w, name, fn, g) {
  const h = 42, cx = x + w / 2, cy = y + 26;
  if (!g) return `<g class="ka-key ka-off"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/><text class="ka-kn" x="${x + 5}" y="${y + 13}">${name}</text></g>`;
  const [k, d, l] = fn;
  return `<g class="ka-key"><title>${name} : ${l}</title><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${GROUP_COL[g]}"/><text class="ka-kn" x="${x + 5}" y="${y + 13}">${name}</text>`
    + (d ? `${pic(k, cx - 6, cy, 22)}<text class="ka-ar" x="${x + w - 9}" y="${cy + 6}">${d}</text>` : pic(k, cx + (w > 50 ? 0 : 3), cy, 22)) + '</g>';
}

function keyboard(uses) {
  const S = uses.spread, D = uses.dock;
  const R1 = 58, R2 = 106, R3 = 154, R4 = 202;
  const k = [
    key(8, 8, 56, 'Échap', ['pause', '', 'pause'], 'look'),
    key(40, R1, 44, 'Q', ['dock', '', 'retenue de remorque'], D && 'dock'), key(88, R1, 44, 'W'), key(136, R1, 44, 'E'),
    key(184, R1, 44, 'R', ['lift', '↑', 'lever les fourches'], 'forks'), key(232, R1, 44, 'T', ['tilt', '↶', 'incliner le mât vers l\'arrière'], 'forks'),
    key(280, R1, 44, 'Y', ['palOut', '', 'écarter les fourches'], S && 'forks'), key(328, R1, 44, 'U', ['palIn', '', 'rapprocher les fourches'], S && 'forks'),
    key(376, R1, 44, 'I'), key(424, R1, 44, 'O'), key(472, R1, 44, 'P', ['park', '', 'frein de stationnement'], 'start'),
    key(52, R2, 44, 'A'), key(100, R2, 44, 'S'), key(148, R2, 44, 'D'),
    key(196, R2, 44, 'F', ['lift', '↓', 'descendre les fourches'], 'forks'), key(244, R2, 44, 'G', ['tilt', '↷', 'incliner le mât vers l\'avant'], 'forks'),
    key(292, R2, 44, 'H'), key(340, R2, 44, 'J'), key(388, R2, 44, 'K', ['horn', '', 'klaxon'], 'look'), key(436, R2, 44, 'L'),
    key(76, R3, 44, 'Z', ['headL', '', 'tourner la tête à gauche'], 'look'), key(124, R3, 44, 'X', ['headR', '', 'tourner la tête à droite'], 'look'), key(172, R3, 44, 'C', ['cam', '', 'changer de vue'], 'look'),
    key(220, R3, 44, 'V', ['eye', '', 'regarder derrière'], 'look'), key(268, R3, 44, 'B', ['belt', '', 'ceinture'], 'start'),
    key(316, R3, 44, 'N', ['leveler', '', 'niveleur de quai'], D && 'dock'), key(364, R3, 44, 'M', ['key', '', 'moteur'], 'start'),
    key(148, R4, 230, 'Espace', ['brake', '', 'freiner'], 'roll'),
    key(600, R3, 44, '↑', ['fwd', '', 'avancer'], 'roll'),
    key(552, R4, 44, '←', ['wheel', '◀', 'diriger à gauche'], 'roll'), key(600, R4, 44, '↓', ['rev', '', 'ralentir, reculer'], 'roll'), key(648, R4, 44, '→', ['wheel', '▶', 'diriger à droite'], 'roll'),
  ];
  return `<svg class="ka-svg" viewBox="0 0 700 252" role="img" aria-label="Clavier : chaque touche porte le dessin de sa fonction">
    <rect class="ka-body" x="0" y="0" width="528" height="252" rx="12"/><rect class="ka-body" x="544" y="146" width="156" height="106" rx="12"/>${k.join('')}</svg>`;
}

// légende des dessins, par tâche (nom de la fonction, jamais de touche)
function legend(uses) {
  const L = [
    ['start', 'belt', 'Ceinture'], ['start', 'key', 'Moteur'], ['start', 'park', 'Frein de stationnement'],
    ['roll', 'fwd', 'Avancer'], ['roll', 'rev', 'Ralentir, reculer'], ['roll', 'wheel', 'Diriger'], ['roll', 'brake', 'Freiner'],
    ['forks', 'lift', 'Lever · descendre'], ['forks', 'tilt', 'Incliner le mât'],
    ...(uses.spread ? [['forks', 'palOut', 'Écarter · rapprocher']] : []),
    ['look', 'horn', 'Klaxon'], ['look', 'eye', 'Regarder derrière'], ['look', 'headL', 'Tourner la tête'], ['look', 'cam', 'Vue'], ['look', 'pause', 'Pause'],
    ...(uses.dock ? [['dock', 'dock', 'Retenue de remorque'], ['dock', 'leveler', 'Niveleur de quai']] : []),
  ];
  return `<ul class="ka-leg">${L.map(([g, k, l]) => `<li><svg viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="6" fill="${GROUP_COL[g]}"/>${pic(k, 14, 14, 20)}</svg>${l}</li>`).join('')}</ul>`;
}

// légende courte (fiche trop haute) : la couleur de chaque tâche, sur une ligne ; le nom de la fonction reste au survol
const groups = (uses) => `<ul class="ka-grp">${[['start', 'Démarrer'], ['roll', 'Rouler'], ['forks', 'Fourches'], ['look', 'Regarder'], ...(uses.dock ? [['dock', 'Quai']] : [])]
  .map(([g, l]) => `<li><i style="background:${GROUP_COL[g]}"></i>${l}</li>`).join('')}</ul>`;

// commandes de l'appareil utilisé : 'kb' (clavier), 'pad' (manette) ; 'touch' et 'pupitre' : rien
// uses : { spread, dock } (commandes propres à l'exercice). Rend { art, leg } : le dessin et sa légende (la fiche
// de départ place la légende sous les objectifs, à droite du clavier)
export function controlsArt(dev, uses = {}) {
  if (dev === 'pad') return { art: `<figure class="ka-card ka-pad">${padIconsSVG()}</figure>`, leg: '' };
  if (dev !== 'kb') return { art: '', leg: '' };
  return { art: `<figure class="ka-card ka-kb">${keyboard(uses)}${groups(uses)}</figure>`, leg: legend(uses) };
}
