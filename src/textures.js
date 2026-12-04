import * as THREE from 'three';

// Textures générées par canvas (aucun fichier image externe requis)

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

export function concreteTexture() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#8d9096';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const v = 120 + Math.random() * 40;
      g.fillStyle = `rgba(${v},${v},${v + 4},${Math.random() * 0.25})`;
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    // joints de dalle
    g.strokeStyle = 'rgba(60,60,60,0.35)';
    g.lineWidth = 2;
    g.strokeRect(0, 0, w, h);
  }, [12, 8]);
}

export function textTexture(text, opts = {}) {
  const {
    w = 512, h = 256, bg = 'rgba(0,0,0,0)', color = '#ffffff', font = 'bold 120px sans-serif',
    border = null, sub = null, subFont = 'bold 56px sans-serif',
  } = opts;
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    if (border) {
      g.strokeStyle = border;
      g.lineWidth = 16;
      g.strokeRect(8, 8, w - 16, h - 16);
    }
    g.fillStyle = color;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = font;
    const maxW = w - (border ? 56 : 24);   // le texte se resserre pour rester dans le cadre
    g.fillText(text, w / 2, sub ? h * 0.4 : h / 2, maxW);
    if (sub) {
      g.font = subFont;
      g.fillText(sub, w / 2, h * 0.76, maxW);
    }
  });
}

export function hatchTexture(color1 = '#f2c200', color2 = 'rgba(0,0,0,0)', label = null) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = color2;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = color1;
    g.lineWidth = 34;
    for (let i = -w; i < w * 2; i += 96) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + h, h);
      g.stroke();
    }
    g.lineWidth = 24;
    g.strokeRect(12, 12, w - 24, h - 24);
    if (label) {
      g.fillStyle = '#111';
      g.fillRect(56, h / 2 - 70, w - 112, 140);
      g.fillStyle = color1;
      g.font = 'bold 92px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(label, w / 2, h / 2 + 4);
    }
  });
}

export function cardboardTexture(label) {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#b8874f';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) {
      g.fillStyle = `rgba(90,60,30,${Math.random() * 0.12})`;
      g.fillRect(Math.random() * w, Math.random() * h, 3, 1);
    }
    g.fillStyle = 'rgba(210,190,150,0.8)';
    g.fillRect(w / 2 - 14, 0, 28, h);
    if (label) {
      g.fillStyle = '#222';
      g.font = 'bold 40px sans-serif';
      g.textAlign = 'center';
      g.fillText(label, w / 2, h * 0.7);
      g.font = '28px sans-serif';
      g.fillText('↑ ↑', w / 2, h * 0.3);
    }
  });
}

export function woodTexture() {
  return canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = '#c49a63';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = `rgba(110,75,35,${0.1 + Math.random() * 0.2})`;
      g.lineWidth = 1 + Math.random() * 2;
      g.beginPath();
      const y = Math.random() * h;
      g.moveTo(0, y);
      g.bezierCurveTo(w / 3, y + Math.random() * 8 - 4, (2 * w) / 3, y + Math.random() * 8 - 4, w, y);
      g.stroke();
    }
  });
}

export function capacityPlateTexture() {
  return canvasTex(512, 320, (g, w, h) => {
    g.fillStyle = '#d9d9d9';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#111';
    g.font = 'bold 34px sans-serif';
    g.fillText('PLAQUE DE CAPACITÉ', 24, 48);
    g.font = '28px sans-serif';
    g.fillText('Centre de charge : 600 mm', 24, 100);
    g.fillText('Hauteur ≤ 3,0 m : 2000 kg', 24, 150);
    g.fillText('Hauteur > 3,0 m : 1200 kg', 24, 200);
    g.fillText('Levée maximale : 4,5 m', 24, 250);
    g.fillText('Mât : triplex  ·  Propane', 24, 298);
  });
}

// Époxy lustré : teinte uniforme gris-vert, quelques reflets et traces de poussière (période 4 m)
export function epoxyTexture(repeat = [15, 8.5]) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#7f9188';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 20 + Math.random() * 70;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(255,255,255,${0.05 + Math.random() * 0.06})`);
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (let i = 0; i < 2500; i++) {
      g.fillStyle = `rgba(210,200,180,${Math.random() * 0.12})`;
      g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
  }, repeat);
}

// Carrelage : carreaux de 60 cm, joints de coulis plus sombres (4 × 4 carreaux = 2,4 m par motif)
export function tileTexture(repeat = [25, 14.2]) {
  return canvasTex(512, 512, (g, w, h) => {
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = 172 + Math.random() * 16;
      g.fillStyle = `rgb(${v},${v - 6},${v - 16})`;
      g.fillRect(i * s, j * s, s, s);
      for (let k = 0; k < 300; k++) {
        const c = v - 30 + Math.random() * 40;
        g.fillStyle = `rgba(${c},${c - 6},${c - 14},0.25)`;
        g.fillRect(i * s + Math.random() * s, j * s + Math.random() * s, 2, 2);
      }
    }
    g.strokeStyle = '#5d5750';
    g.lineWidth = 6;
    for (let i = 0; i <= n; i++) {
      g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke();
      g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke();
    }
  }, repeat);
}

// Béton usé : taches, réparations plus sombres, fissures (période 5 m)
export function wornConcreteTexture(repeat = [12, 6.8]) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#86888b';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const v = 100 + Math.random() * 60;
      g.fillStyle = `rgba(${v},${v},${v},${Math.random() * 0.3})`;
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    for (let i = 0; i < 7; i++) {
      const v = 55 + Math.random() * 35;
      g.fillStyle = `rgba(${v + 6},${v + 3},${v},0.35)`;
      const x = Math.random() * w, y = Math.random() * h;
      g.fillRect(x, y, 40 + Math.random() * 120, 30 + Math.random() * 90);
    }
    g.strokeStyle = 'rgba(35,35,38,0.6)';
    for (let i = 0; i < 9; i++) {
      g.lineWidth = 1 + Math.random() * 2;
      let x = Math.random() * w, y = Math.random() * h;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 8; k++) { x += (Math.random() - 0.5) * 60; y += (Math.random() - 0.5) * 60; g.lineTo(x, y); }
      g.stroke();
    }
  }, repeat);
}
