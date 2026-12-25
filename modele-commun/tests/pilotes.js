// Conducteurs automatiques : un essai bien conduit, puis des erreurs voulues. Prouvent que chaque pratique est faisable
// et que chaque erreur donne le bon geste à améliorer. Injecté dans la page par tests/pratiques.mjs, jamais publié.
import { viser, droite, arret, borner } from '../formations/chariot/machine/conduite.js';
import { suivre } from '../formations/chariot/machine/trajet.js';
import { CHARGE, INTERSECTION, QUAI_X, RAMPE_Z } from '../formations/chariot/machine/pratiques.js';

const PI = Math.PI;
const rouler = (e) => ({ ...e, brake: e.throttle < -0.4 ? 0.5 : 0, throttle: Math.max(0, e.throttle) });
const appui = (a, nom, vrai) => { if (!a.actives()[nom] === vrai) a.commandes.surAppui(nom); };
const lever = (f, y) => ({ lift: f.forkY < y - 0.01 ? 1 : f.forkY > y + 0.01 ? -1 : 0 });

export const PILOTES = {
  depart: {
    bien: (a, f, c) => { if (c.etape !== 'avancer') { appui(a, c.etape, c.etape !== 'frein'); return arret(); } return droite(f, 0, -1, PI / 2, 1.8); },
    'sans ceinture': [(a, f) => { appui(a, 'moteur', true); appui(a, 'frein', false); return droite(f, 0, -1, PI / 2, 1.8); }, 'ceinture'],
    'sans regarder': [(a, f) => { appui(a, 'ceinture', true); appui(a, 'moteur', true); appui(a, 'frein', false); return droite(f, 0, -1, PI / 2, 1.8); }, 'regarder'],
  },
  virage: {
    bien: (a, f) => rouler(suivre(f, f.x < -19.5 ? 2.5 : 1.1)),
    vite: [(a, f) => rouler(suivre(f, 2.75)), 'ralentir'],
  },
  charge: {
    bien: charge(0.18, 1),
    'charge haute': [charge(1.2, 1), 'basse'],
    'hors de la zone': [charge(0.18, 1, -12), 'depot'],
    // la charge posée avant ou après la zone se reprend : l'aide mène à la réussite
    'posée trop tôt, reprise': [reprendre(-12), null],
    'posée trop loin, reprise': [reprendre(-17), null],
  },
  pietons: {
    bien: pietons(true, true),
    'sans klaxon': [pietons(false, true), 'klaxonner'],
    'pleine vitesse': [(a, f) => ({ ...droite(f, 0, INTERSECTION.z, -PI / 2, 9), throttle: 1, brake: 0 }), 'ceder'],
    'sans céder': [pietons(true, false), 'ceder'],
  },
  pente: {
    bien: pente(1.2, 1.6),
    'descente rapide': [pente(2.4, 1.6), 'lentement'],
  },
  quai: {
    bien: (a, f, c) => { appui(a, 'retenue', true); appui(a, 'niveleur', true); return c.monde.dock.leveler > 0.95 ? droite(f, QUAI_X, 0, PI, 0.9) : arret(); },
    'sans retenue': [(a, f) => droite(f, QUAI_X, 0, PI, 0.9), 'retenue'],
    'sans niveleur': [(a, f) => { appui(a, 'retenue', true); return droite(f, QUAI_X, 0, PI, 0.9); }, 'niveleur'],
    vite: [(a, f, c) => { appui(a, 'retenue', true); appui(a, 'niveleur', true); return c.monde.dock.leveler > 0.95 ? droite(f, QUAI_X, 0, PI, 2.4) : arret(); }, 'lentement'],
  },
  stationnement: {
    bien: stationner(true, true, -10.4),
    'fourches levées': [stationner(false, true, -10.4), 'fourches'],
    'sans frein': [stationner(true, false, -10.4), 'frein'],
    'hors de la zone': [stationner(true, true, -7.5), 'place'],
  },
};
function charge(hauteur, v, zDepot = (CHARGE.zone.z0 + CHARGE.zone.z1) / 2) {
  return (a, f, c) => {
    const p = c.palette;
    if (c.x_pose) return droite(f, CHARGE.x, 0, PI, -0.8);
    if (!f.carried && c.x_porte) { c.x_pose = true; return arret(); }
    c.x_porte = !!f.carried;
    if (!f.carried) return c.m.ins < 0.98 ? droite(f, CHARGE.x, 0, PI, 0.7) : { ...arret(), lift: 1 };
    if (p.z > zDepot + 0.05 && f.forkY >= hauteur - 0.02 && f.tilt < 0.05) return { ...arret(), tilt: 1 };
    if (p.z > zDepot + 0.05) return f.forkY < hauteur - 0.02 ? { ...arret(), lift: 1 } : droite(f, CHARGE.x, 0, PI, borner((p.z - zDepot) * 1.2, 0.25, v));
    if (Math.abs(f.v) > 0.03) return arret();
    return { ...arret(), ...(f.tilt > 0.005 ? { tilt: -0.5 } : { lift: -0.6 }) };
  };
}
function reprendre(z) {
  const d = charge(0.18, 1, z);
  return (a, f, c) => (c.x_pose ? obeir('charge')(a, f, c) : d(a, f, c));
}
function pietons(klaxon, cede) {
  return (a, f, c) => {
    const e = cede && !c.m.passe && f.x < -4 ? arret() : rouler(droite(f, 0, INTERSECTION.z, -PI / 2, f.x > 3 ? 2 : 1.2));
    return { ...e, klaxon: klaxon && f.x < 1 && f.x > 0 };
  };
}
function pente(descente, montee) {
  return (a, f, c) => (!c.m.haut ? droite(f, 0, RAMPE_Z, PI / 2, montee) : !c.m.arrete ? arret() : droite(f, 0, RAMPE_Z, PI / 2, -descente));
}
function stationner(fourches, frein, z) {
  return (a, f, c) => {
    if (f.z > z && !c.x_la) return rouler(viser(f, -22, f.z - 2.4, borner((f.z - z) * 1.1, 0.3, 1.4)));
    c.x_la = true;
    if (Math.abs(f.v) > 0.03) return arret();
    if (fourches && f.forkY > 0.005) return arret({ lift: -0.7 });
    if (frein) appui(a, 'frein', true);
    appui(a, 'moteur', false);
    return arret();
  };
}
// Personne qui suit seulement l'aide : elle fait l'action mise en évidence, rien d'autre, jusqu'à la réussite.
const ROUTE = {
  depart: (f, v) => droite(f, 0, -1, PI / 2, v), virage: (f, v) => suivre(f, v), charge: (f, v) => droite(f, CHARGE.x, 0, PI, v), pietons: (f, v) => droite(f, 0, INTERSECTION.z, -PI / 2, v),
  pente: (f, v) => droite(f, 0, RAMPE_Z, PI / 2, v), quai: (f, v) => droite(f, QUAI_X, 0, PI, v), stationnement: (f, v) => droite(f, -22, 0, PI, v),
};
const obeir = (id) => (a, f, c) => {
  const x = c.x_action, r = ROUTE[id];
  if (c.x_faite !== x) { c.x_faite = x; c.x_t = 0; c.x_appui = false; }
  c.x_t += 1 / 120;
  if (x === 'freiner') return arret();
  if (x === 'avancer' || x === 'tourner') return rouler(r(f, id === 'charge' ? 0.8 : 1.2));
  if (x === 'reculer') return r(f, -1);
  if (x === 'lever' || x === 'abaisser') return { ...arret(), lift: x === 'lever' ? 0.6 : -0.6 };
  if (x === 'inclinerArriere' || x === 'inclinerAvant') return { ...arret(), tilt: x === 'inclinerArriere' ? 0.6 : -0.6 };
  if (x === 'klaxon') return { ...arret(), klaxon: true };
  if (c.x_t > 0.3 && !c.x_appui) { c.x_appui = true; a.commandes.surAppui(x); }   // un seul appui, puis attendre
  return arret();
};
for (const id of Object.keys(ROUTE)) PILOTES[id]["suit l'aide"] = obeir(id);
window.Pilotes = PILOTES;
