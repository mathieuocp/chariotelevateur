// Icônes de l'interface : symboles <symbol id="i-…"> de index.html (contour, grille de 24, trait arrondi,
// couleur du texte). Une seule famille d'icônes pour tous les boutons (lecture, pause, suivant, fermer…).
export const icon = (n, c = '') => `<svg class="i${c ? ' ' + c : ''}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
