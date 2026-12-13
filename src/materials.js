import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// ---------------------------------------------------------------------------
// Rendu industriel : reflets d'environnement, peinture émaillée légèrement usée, acier brossé,
// caoutchouc mat, tôle larmée. Toutes les textures sont générées (aucun fichier externe).
// ---------------------------------------------------------------------------

function canvas(w, h, draw, repeat = [1, 1], color = false) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  return t;
}

// Reflets : un intérieur de bâtiment éclairé, flouté (PMREM). Rend la peinture et l'acier crédibles.
export function addEnvironment(renderer, scene, intensity = 0.55) {
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  scene.environment = env;
  if ('environmentIntensity' in scene) scene.environmentIntensity = intensity;
  return env;
}

let cache = null;
function textures() {
  if (cache) return cache;
  // peinture : rugosité variable (zones plus mates, traces de mains, éraflures plus claires)
  const paintRough = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#6e6e6e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 10 + Math.random() * 40;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const v = 90 + Math.random() * 80;
      gr.addColorStop(0, `rgba(${v},${v},${v},0.35)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    g.strokeStyle = 'rgba(220,220,220,0.5)';
    for (let i = 0; i < 25; i++) {
      g.lineWidth = 0.5 + Math.random();
      const x = Math.random() * w, y = Math.random() * h, a = Math.random() * Math.PI, l = 5 + Math.random() * 25;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
  }, [2, 2]);
  // relief fin de la peinture (« peau d'orange ») et petits éclats
  const paintBump = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      const v = 110 + Math.random() * 40;
      g.fillStyle = `rgba(${v},${v},${v},0.5)`;
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    for (let i = 0; i < 18; i++) {
      g.fillStyle = 'rgba(40,40,40,0.8)';
      g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 0.8 + Math.random() * 1.8, 0, Math.PI * 2); g.fill();
    }
  }, [3, 3]);
  // acier brossé : stries fines dans un sens
  const brushed = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#5a5a5a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const v = 60 + Math.random() * 90, y = Math.random() * h;
      g.strokeStyle = `rgba(${v},${v},${v},0.35)`;
      g.lineWidth = 0.5 + Math.random();
      const x = Math.random() * w, l = 30 + Math.random() * 160;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke();
    }
  }, [2, 2]);
  // caoutchouc et plastique : grain irrégulier
  const grain = canvas(128, 128, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) {
      const v = 90 + Math.random() * 80;
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
  }, [4, 4]);
  // tôle larmée (plancher de la cabine, marchepied) : losanges en relief
  const tread = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#606060'; g.fillRect(0, 0, w, h);
    const s = 32;
    for (let j = 0; j < h / s + 1; j++) for (let i = 0; i < w / s + 1; i++) {
      const x = i * s + (j % 2 ? s / 2 : 0), y = j * s;
      g.save(); g.translate(x, y); g.rotate((j + i) % 2 ? Math.PI / 4 : -Math.PI / 4);
      const gr = g.createLinearGradient(-12, 0, 12, 0);
      gr.addColorStop(0, '#9a9a9a'); gr.addColorStop(0.5, '#e8e8e8'); gr.addColorStop(1, '#9a9a9a');
      g.fillStyle = gr;
      g.beginPath(); g.ellipse(0, 0, 12, 3.2, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
  }, [3, 2]);
  cache = { paintRough, paintBump, brushed, grain, tread };
  return cache;
}

export function treadPlateMaterial() {
  const T = textures();
  return new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.85, roughness: 0.42, bumpMap: T.tread, bumpScale: 2.5, roughnessMap: T.paintRough });
}

// Habille les matériaux unis d'un modèle selon leur nature : peinture (jaune, rouge, gris foncé du
// contrepoids…), acier (mât, fourches, chaînes), caoutchouc (pneus, sellerie). Les matériaux texturés,
// transparents ou lumineux (voyants, écran, décalques) ne sont pas modifiés.
export function industrialize(root) {
  const T = textures();
  const done = new Map();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    const out = list.map((mat) => {
      if (!mat || !mat.isMeshStandardMaterial || mat.map || mat.transparent) return mat;
      if (mat.userData.perso) return mat;   // matériaux du personnage commun (partagés) : inchangés
      if (mat.emissive && mat.emissiveIntensity > 0.3 && mat.emissive.getHex() > 0x202020) return mat;
      if (done.has(mat)) return done.get(mat);
      const m = mat;
      const hsl = {}; m.color.getHSL(hsl);
      if (m.metalness >= 0.6) {
        // acier usiné ou brossé
        m.roughnessMap = T.brushed; m.bumpMap = T.brushed; m.bumpScale = 0.25;
        m.roughness = Math.max(0.3, m.roughness);
      } else if (hsl.l < 0.12) {
        // caoutchouc, plastique noir : mat et granuleux
        m.roughnessMap = T.grain; m.bumpMap = T.grain; m.bumpScale = 0.4;
        m.roughness = Math.max(0.75, m.roughness); m.metalness = 0;
      } else {
        // tôle peinte (émail industriel) : satinée, légèrement marquée par l'usage
        m.roughnessMap = T.paintRough; m.bumpMap = T.paintBump; m.bumpScale = 0.35;
        m.roughness = Math.min(0.55, Math.max(0.38, m.roughness));
        m.metalness = Math.max(m.metalness, 0.25);
      }
      m.needsUpdate = true;
      done.set(mat, m);
      return m;
    });
    o.material = Array.isArray(o.material) ? out : out[0];
  });
}
