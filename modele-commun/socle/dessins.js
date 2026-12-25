// Pictogrammes et dessins des commandes
const trait = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const ICONES = {
  retour: trait('<path d="M15 5l-7 7 7 7"/>'),
  son: trait('<path d="M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),
  muet: trait('<path d="M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l5 5M22 9.5l-5 5"/>'),
  lire: trait('<path d="M4 6h16M4 10.5h16M4 15h16M4 19.5h9"/>'),
  reglages: trait('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
  fermer: trait('<path d="M6 6l12 12M18 6L6 18"/>'),
  aide: trait('<path d="M8.2 9a3.9 3.9 0 1 1 5.6 3.5c-1.3.7-1.8 1.4-1.8 2.7M12 19v.3" stroke-width="2.8"/>'),
  pause: trait('<path d="M8 5v14M16 5v14" stroke-width="4"/>'),
  lecture: trait('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
  accueil: trait('<path d="M4 11.5L12 4l8 7.5M6.5 9.5V20h11V9.5M10 20v-5.5h4V20"/>'),
  tournerGauche: trait('<path d="M4 9h10a5.5 5.5 0 0 1 0 11h-3M8 4.5L3.5 9L8 13.5"/>'),
  tournerDroite: trait('<path d="M20 9H10a5.5 5.5 0 0 0 0 11h3M16 4.5L20.5 9L16 13.5"/>'),
  refaire: trait('<path d="M19 12a7 7 0 1 1-2.2-5.1M17.5 3v4.5H13"/>'),
  oui: trait('<path d="M4 12.5l5.5 5.5L20 6.5" stroke-width="3"/>'),
  non: trait('<path d="M6 6l12 12M18 6L6 18" stroke-width="3"/>'),
};
export const TOURNER_APPAREIL = `<svg viewBox="0 0 220 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<rect x="22" y="24" width="58" height="108" rx="9" opacity=".5"/><path d="M44 120h14" opacity=".5"/><rect x="104" y="74" width="104" height="58" rx="9"/><path d="M196 96v14"/>
<path d="M96 26c30-8 56 4 66 30" stroke="#78B9D9"/><path d="M148 46l15 11 9-16" stroke="#78B9D9"/></svg>`;

const COULEURS = { rouge: '#DA3A42', marine: '#1E516D' };
// Repères et trajets posés sur une image de 1200 × 900 (points projetés par outils/rendre.mjs)
export function calque(ecran, points) {
  const p = points[ecran.image];
  if (!p || !(ecran.trace?.length || ecran.lettres || ecran.reperes?.some((r) => p[r.point]))) return '';
  const lisse = (l, droit) => l.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    if (droit || l.length < 3) return `${d} L${x} ${y}`;
    // courbe de Catmull-Rom : le trajet passe par tous les points
    const a = l[Math.max(0, i - 2)], b = l[i - 1], c = l[Math.min(l.length - 1, i + 1)];
    return `${d} C${b[0] + (x - a[0]) / 6} ${b[1] + (y - a[1]) / 6} ${x - (c[0] - b[0]) / 6} ${y - (c[1] - b[1]) / 6} ${x} ${y}`;
  }, '');
  const traces = (ecran.trace || []).map((t, i) => {
    const c = COULEURS[t.ton], d = lisse(p[t.ligne], t.droit);
    const bout = t.fleche ? `<marker id="fl${i}" markerWidth="4" markerHeight="4" refX="1.4" refY="2" orient="auto" markerUnits="strokeWidth"><path d="M0 0L4 2L0 4z" fill="${c}"/></marker>` : '';
    return `${bout}<path d="${d}" stroke="#fff" stroke-width="26" stroke-linecap="round" fill="none" opacity=".75"/>
      <path d="${d}" stroke="${c}" stroke-width="17" stroke-linecap="${t.fleche ? 'butt' : 'round'}" fill="none"${t.fleche ? ` marker-end="url(#fl${i})"` : ''}/>`;
  }).join('');
  const rond = ([x, y], t, c = COULEURS.rouge) => `<circle cx="${x}" cy="${y}" r="36" fill="${c}" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y + 16}" text-anchor="middle">${t}</text>`;
  const reperes = (ecran.reperes || []).map((r, i) => (p[r.point] ? p[r.point].map((q) => rond(q, i + 1)).join('') : '')).join('') + (ecran.lettres || []).map((l) => rond(p[l][0], l, COULEURS.marine)).join('');
  return `<svg class="calque" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${traces}${reperes}</svg>`;
}
