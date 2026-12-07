// Signalisation de chantier utilisée au Québec (module commun : copié tel quel dans les autres formations).
//  - coneQC()   : cône orange d'environ 70 cm, bout arrondi, deux bandes blanches réfléchissantes
//                 posées à même le cône (pas de collet en saillie), base carrée noire.
//  - baliseQC() : balise tubulaire (type T-RV-7 du ministère des Transports) : tube orange d'environ
//                 1,2 m, sommet arrondi, bandes blanches réfléchissantes, base de caoutchouc noire.
// L'origine est au sol, au centre de la base.
import * as THREE from 'three';

let MAT = null;
function mats() {
  if (!MAT) MAT = {
    orange: new THREE.MeshStandardMaterial({ color: 0xff5f00, roughness: 0.55 }),
    blanc: new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.35, emissive: 0x2a2a2a }),
    noir: new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.9 }),
  };
  return MAT;
}
const GEO = {};

// tronçon de révolution entre y0 et y1 ; r(y) donne le rayon ; cap : ferme le haut par un dôme
function troncon(r, y0, y1, cap) {
  const pts = [];
  const n = Math.max(2, Math.ceil((y1 - y0) / 0.04));
  for (let i = 0; i <= n; i++) { const y = y0 + (y1 - y0) * i / n; pts.push(new THREE.Vector2(r(y), y)); }
  if (cap) {
    const rt = r(y1);
    for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(0.0005, rt * Math.cos(a)), y1 + rt * Math.sin(a))); }
  }
  return new THREE.LatheGeometry(pts, 24);
}

// sépare le corps en bandes orange et blanches (bandes : [[y0, y1], …]) ; le dernier tronçon porte le dôme
function corps(key, r, yBas, yHaut, bandes) {
  if (GEO[key]) return GEO[key];
  const cuts = [yBas];
  for (const [a, b] of bandes) cuts.push(a, b);
  cuts.push(yHaut);
  const parts = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    parts.push({ geo: troncon(r, cuts[i], cuts[i + 1], i === cuts.length - 2), blanc: i % 2 === 1 });
  }
  return (GEO[key] = parts);
}

function assemble(parts, base) {
  const M = mats(), g = new THREE.Group();
  for (const p of parts) {
    const m = new THREE.Mesh(p.geo, p.blanc ? M.blanc : M.orange);
    m.castShadow = true; g.add(m);
  }
  const b = new THREE.Mesh(base, M.noir); b.castShadow = true; b.receiveShadow = true; g.add(b);
  return g;
}

// cône de 71 cm : rayon 15 cm à la base, 3,5 cm au sommet arrondi
export function coneQC() {
  const H = 0.68, r = (y) => 0.15 + (0.035 - 0.15) * (y - 0.035) / (H - 0.035);
  const parts = corps('cone', r, 0.035, H, [[0.38, 0.46], [0.51, 0.62]]);
  if (!GEO.coneBase) { GEO.coneBase = new THREE.BoxGeometry(0.38, 0.035, 0.38); GEO.coneBase.translate(0, 0.0175, 0); }
  return assemble(parts, GEO.coneBase);
}

// balise tubulaire de 1,2 m : tube légèrement conique (rayon 9 cm à 6 cm), base ronde de 50 cm
export function baliseQC() {
  const H = 1.14, r = (y) => 0.09 + (0.06 - 0.09) * (y - 0.07) / (H - 0.07);
  const parts = corps('balise', r, 0.07, H, [[0.62, 0.72], [0.82, 0.92], [1.0, 1.1]]);
  if (!GEO.baliseBase) {
    GEO.baliseBase = new THREE.CylinderGeometry(0.2, 0.25, 0.07, 12);
    GEO.baliseBase.translate(0, 0.035, 0);
  }
  return assemble(parts, GEO.baliseBase);
}
