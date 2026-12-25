// Pièces présentées en 3D : même vue pour l'image d'attente et pour la vue 3D qui la remplace.
// tour : angle autour du chariot en degrés (0 = devant, 90 = à la gauche du cariste) ; haut : angle vertical ; dist : distance (m).
import * as THREE from 'three';

export const PIECES = {
  contrepoids: { tour: 215, haut: 14, dist: 4.6 },
  chaines: { tour: 20, haut: 8, dist: 2.7 },
  fourches: { tour: 42, haut: 20, dist: 4.6, monter: 0.65 },
  dosseret: { tour: 28, haut: 14, dist: 3.4 },
  plaque: { tour: 172, haut: 48, dist: 0.75 },
  ceinture: { tour: 112, haut: 40, dist: 1.7 },
  klaxon: { tour: 168, haut: 36, dist: 0.85 },
  'frein-park': { tour: 118, haut: 34, dist: 1.5 },
  protege: { tour: 40, haut: 14, dist: 4.4 },
  volant: { tour: 168, haut: 30, dist: 1.5 },
  pedales: { objets: ['pedale-acc', 'pedale-frein', 'pedale-approche'], tour: 170, haut: 50, dist: 1.1 },
  inverseur: { tour: 160, haut: 30, dist: 1.0 },
  leviers: { objets: ['levier-levee', 'levier-incl', 'levier-aux'], tour: 190, haut: 34, dist: 1.1 },
};
export const POSE_PIECE = { x: -4, z: -11, h: 0.5 };
const rad = Math.PI / 180;

const objets = (chariot, id) => (PIECES[id].objets || [id]).flatMap((x) => chariot.partObjs[x] || []);
export function centre(chariot, id) {
  chariot.root.updateMatrixWorld(true);
  const b = new THREE.Box3();
  for (const o of objets(chariot, id)) {
    o.traverse((m) => {
      let v = m;
      while (v && v.visible) v = v.parent;
      if (m.isMesh && !v) b.union(new THREE.Box3().setFromObject(m));
    });
  }
  return b.getCenter(new THREE.Vector3());
}
export function vuePiece(chariot, id, { tour = 0, haut = 0, zoom = 1 } = {}) {
  const p = PIECES[id], c = centre(chariot, id);
  c.y += p.monter || 0;   // la pièce est au sol : le reste du chariot tient aussi dans l'image
  const a = chariot.h + (p.tour + tour) * rad, e = Math.max(-4, Math.min(80, p.haut + haut)) * rad, d = p.dist * zoom;
  return { pos: [c.x + Math.sin(a) * Math.cos(e) * d, Math.max(0.15, c.y + Math.sin(e) * d), c.z + Math.cos(a) * Math.cos(e) * d], vers: c.toArray(), angle: 46 };
}
// La pièce présentée s'éclaire ; rend une fonction qui remet les couleurs.
export function eclairer(chariot, id) {
  const faits = [];
  for (const o of objets(chariot, id)) {
    o.traverse((m) => {
      if (!m.isMesh || !m.material?.emissive) return;
      const avant = m.material;
      m.material = avant.clone();
      // une pièce blanche ou imprimée se teinte, une pièce foncée s'éclaire
      const clair = avant.map || avant.color.getHSL({}).l > 0.6;
      m.material.emissive.set(0x2b7399); m.material.emissiveIntensity = clair ? 0.15 : 0.6;
      if (clair) m.material.color.set(0x5fb0dd); else m.material.color.lerp(new THREE.Color(0x4fa6d6), 0.85);
      faits.push([m, avant]);
    });
  }
  return () => { for (const [m, avant] of faits) { m.material.dispose(); m.material = avant; } };
}
