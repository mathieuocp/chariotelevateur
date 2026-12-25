// Dessins des commandes, 24 × 24, au trait : ce que la commande fait sur la machine.
const t = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const fourche = '<path d="M7 4v13M7 17h13"/>', mat = '<path d="M7 21l0-17"/>';
export const PICTOS = {
  ceinture: t('<circle cx="12" cy="4.4" r="2.4"/><path d="M7.5 20v-7a4.5 4.5 0 0 1 9 0v7M8 9.5l8.5 8M7.5 20h9"/>'),
  moteur: t('<path d="M12 3.5v8M6.6 6.6a7.8 7.8 0 1 0 10.8 0"/>'),
  frein: t('<circle cx="12" cy="12" r="6.4"/><path d="M10.4 15.4V8.8h2.2a1.9 1.9 0 0 1 0 3.9h-2.2M3.6 6.4a10.4 10.4 0 0 0 0 11.2M20.4 6.4a10.4 10.4 0 0 1 0 11.2"/>'),
  regarder: t('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
  klaxon: t('<path d="M4 10v4h3l8 4.5v-13L7 10zM18.5 8.5a5 5 0 0 1 0 7"/>'),
  lever: t(`${fourche}<path d="M14.5 13.5v-9M11 8l3.5-3.5L18 8"/>`),
  abaisser: t(`${fourche}<path d="M14.5 4v9M11 9.5l3.5 3.5L18 9.5"/>`),
  inclinerArriere: t('<path d="M8 20l-3-15M8 20l12-2.4M17 11a9 9 0 0 0-6-5.5M14.5 4.6L10.8 5.4l1.4 3.5"/>'),
  inclinerAvant: t('<path d="M6 20l3-15M6 20l13 1M13 6a9 9 0 0 1 5.5 5M15.2 10.8l3.5.6.6-3.6"/>'),
  retenue: t('<path d="M3 5h10v10H3zM13 12h4v6"/><circle cx="6.5" cy="17.5" r="2"/><path d="M21 9v9h-6.5"/>'),
  niveleur: t('<path d="M2 17h6l9-5h5M8 17v3M17 12v8M11 8.5l3-3 3 3"/>'),
};
export const VOLANT = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="rgba(18,22,28,.55)" stroke="#e3e8ee" stroke-width="9"/>
<circle cx="60" cy="60" r="13" fill="#e3e8ee"/><path d="M12 56l38 4M108 56l-38 4M60 72v36" stroke="#e3e8ee" stroke-width="8"/><path d="M60 5v12" stroke="#78B9D9" stroke-width="7"/></svg>`;
