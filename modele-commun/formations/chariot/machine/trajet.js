// Trajet du module « Ralentissez avant le virage » : la voie vers l'est, le virage à droite, l'allée vers le nord.
// Le film, les images et la pratique utilisent le même endroit de l'entrepôt.
// Repère : le chariot avance vers +z quand h = 0 ; h qui augmente = virage à gauche ; braquage positif = à gauche.
export const VOIE_Z = -1.0;
export const ALLEE_X = -10.2;
export const RAYON = 2.5;
export const DEBUT_VIRAGE_X = ALLEE_X - RAYON;
export const FIN_VIRAGE_Z = VOIE_Z + RAYON;
export const ARRIVEE_Z = 5;
export const DEPART = { x: -24, z: VOIE_Z, h: Math.PI / 2 };
export const ZONE_FREINAGE = { x0: -19, x1: -14.6 };
// portes de cônes : milieu, puis direction de la porte (x ou z)
export const PORTES = [
  { x: -14, z: VOIE_Z, axe: 'z' },
  { x: ALLEE_X, z: 3.4, axe: 'x' },
];
export const DEMI_PORTE = 1.45;

const arc = Array.from({ length: 13 }, (_, i) => {
  const a = (Math.PI / 2) * i / 12;
  return [DEBUT_VIRAGE_X + RAYON * Math.sin(a), FIN_VIRAGE_Z - RAYON * Math.cos(a)];
});
export const TRAJET = [[DEPART.x - 1, VOIE_Z], ...arc, [ALLEE_X, 12]];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Conduite automatique du film : vise un point du trajet, 1,6 m devant le point le plus proche.
export function suivre(fl, vitesse, avance = 1.6) {
  let mieux = Infinity, i = 0, t = 0;
  for (let k = 0; k < TRAJET.length - 1; k++) {
    const [ax, az] = TRAJET[k], [bx, bz] = TRAJET[k + 1], dx = bx - ax, dz = bz - az;
    const u = clamp(((fl.x - ax) * dx + (fl.z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    const d = Math.hypot(ax + dx * u - fl.x, az + dz * u - fl.z);
    if (d < mieux) { mieux = d; i = k; t = u; }
  }
  let x = TRAJET[i][0] + (TRAJET[i + 1][0] - TRAJET[i][0]) * t;
  let z = TRAJET[i][1] + (TRAJET[i + 1][1] - TRAJET[i][1]) * t;
  for (let reste = avance; i < TRAJET.length - 1; i++) {
    const [bx, bz] = TRAJET[i + 1], d = Math.hypot(bx - x, bz - z);
    if (d >= reste) { x += (bx - x) * reste / d; z += (bz - z) * reste / d; break; }
    reste -= d; x = bx; z = bz;
  }
  const dx = x - fl.x, dz = z - fl.z, dist = Math.max(1.2, Math.hypot(dx, dz));
  const e = Math.atan2(dx, dz) - fl.h, ecart = Math.atan2(Math.sin(e), Math.cos(e));
  return {
    throttle: clamp((vitesse - fl.v) * 1.5, -1, 1), brake: 0, lift: 0, tilt: 0, analogLift: true,
    rateSteer: false, analogSteer: true,   // le volant ne tourne jamais plus vite que la main d'un cariste
    steer: clamp(Math.atan(2 * 1.6 * Math.sin(ecart) / dist) / 1.25, -1, 1),
  };
}
