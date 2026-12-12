// Commandes à la souris dans la cabine (mode conduite) : on clique directement sur les pièces du chariot.
//   - clé de contact, ceinture, frein de stationnement : un clic ;
//   - klaxon : maintenir le clic ;
//   - leviers de levée, d'inclinaison et du positionneur de fourches : glisser (vers soi = tirer le levier)
//     ou molette par-dessus ; positionneur : pousser = écarter les fourches, tirer = les rapprocher.
//     Comme sur un vrai chariot : tirer le levier vers soi lève les fourches / incline le mât vers l'arrière,
//     le pousser vers l'avant les descend / incline le mât vers l'avant.
// Une infobulle nomme la pièce survolée et indique quoi faire.
import * as THREE from 'three';

const PARTS = {
  cle: { tip: 'Clé de contact : cliquez pour démarrer ou arrêter le moteur', tap: 'engine' },
  ceinture: { tip: 'Ceinture : cliquez pour l\'attacher ou la détacher', tap: 'belt' },
  'frein-park': { tip: 'Frein de stationnement : cliquez pour le serrer ou le desserrer', tap: 'park' },
  klaxon: { tip: 'Klaxon : maintenez le clic', hold: 'horn' },
  'pedale-approche': { tip: 'Pédale d\'approche lente : maintenez le clic pour avancer très lentement. L\'accélérateur garde le régime du moteur élevé.', hold: 'inch' },
  'pedale-frein': { tip: 'Pédale de frein : maintenez le clic pour freiner', hold: 'brake' },
  'levier-levee': { tip: 'Levier de levée : glissez vers vous pour lever, vers l\'avant pour descendre (ou utilisez la molette)', axis: 'lift' },
  'levier-aux': { tip: 'Levier du positionneur : glissez vers l\'avant pour écarter les fourches, vers vous pour les rapprocher (ou utilisez la molette)', axis: 'spread' },
  'levier-incl': { tip: 'Levier d\'inclinaison : glissez vers vous pour incliner le mât vers l\'arrière, vers l\'avant pour l\'incliner vers l\'avant. La molette fait aussi ce geste.', axis: 'tilt' },
};

// Levier tenu à la souris : point mort large (petits mouvements sans effet), puis réponse progressive
// jusqu'à pleine course ; on dose la vitesse sans devoir viser au pixel près.
const LEVER_DEAD = 18;   // px sans effet autour du point de départ
const LEVER_FULL = 170;  // px pour la pleine vitesse
function leverValue(dy) {
  const a = Math.abs(dy);
  if (a <= LEVER_DEAD) return 0;
  const t = Math.min(1, (a - LEVER_DEAD) / (LEVER_FULL - LEVER_DEAD));
  return Math.sign(dy) * (0.15 + 0.85 * t * t);
}
function leverTip(axis, v) {
  if (!v) return axis === 'lift' ? 'Levier de levée au neutre : glissez vers vous pour lever, vers l\'avant pour descendre'
    : axis === 'spread' ? 'Positionneur de fourches au neutre : glissez vers l\'avant pour écarter, vers vous pour rapprocher'
    : 'Levier d\'inclinaison au neutre : glissez vers vous pour incliner vers l\'arrière, vers l\'avant pour incliner vers l\'avant';
  const pct = `${Math.round(Math.abs(v) * 100)} %`;
  if (axis === 'lift') return v > 0 ? `▲ Lever les fourches · ${pct}` : `▼ Descendre les fourches · ${pct}`;
  if (axis === 'spread') return v > 0 ? `→← Rapprocher les fourches · ${pct}` : `←→ Écarter les fourches · ${pct}`;
  return v > 0 ? `↶ Mât vers l'arrière · ${pct}` : `↷ Mât vers l'avant · ${pct}`;
}

export class CabMouse {
  constructor(app) {
    this.app = app;
    this.ray = new THREE.Raycaster();
    this.v = new THREE.Vector2();
    this.grab = null; // { id, y0 } pendant qu'on tient une pièce
    this.wheelUntil = { lift: 0, tilt: 0, spread: 0 };
    this.wheelDir = { lift: 0, tilt: 0, spread: 0 };
    this.lastHover = 0;
    this.tipEl = document.createElement('div');
    this.tipEl.id = 'cab-tip';
    this.tipEl.className = 'hidden';
    document.body.appendChild(this.tipEl);
  }

  active() { return this.app.mode === 'play' && !this.app.auto && !document.body.classList.contains('touch'); }

  // pièce interactive sous le pointeur (la plus proche), ou null
  pick(x, y) {
    if (!this.active() || !this.app.fl || !this.app.fl.root) return null;
    this.v.set((x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1);
    this.ray.setFromCamera(this.v, this.app.camera);
    for (const h of this.ray.intersectObject(this.app.fl.root, true)) {
      if (!h.object.visible) continue;
      const id = h.object.userData.part;
      if (id && PARTS[id]) return id;
      // le cariste (mains sur les leviers) et les objets sans nom ne bloquent pas le clic ;
      // une autre pièce du chariot, elle, cache ce qui est derrière
      if (id && h.distance > 0.2) return null;
    }
    return null;
  }

  // pointerdown sur le canevas : true si une commande est prise (pas de regard à la souris)
  down(e) {
    const id = this.pick(e.clientX, e.clientY);
    if (!id) return false;
    const p = PARTS[id];
    this.grab = { id, y0: e.clientY };
    if (p.hold) this.app.input.hold[p.hold] = true;
    if (p.tap) this.app.input.fire(p.tap);
    this.showTip(p.tip, e.clientX, e.clientY);
    return true;
  }

  move(e) {
    if (this.grab) {
      const p = PARTS[this.grab.id];
      // glisser vers le bas de l'écran = tirer le levier vers soi
      if (p.axis) {
        const v = leverValue(e.clientY - this.grab.y0);
        this.app.input.mouseAxis[p.axis] = v;
        this.showTip(leverTip(p.axis, v), e.clientX, e.clientY);
      } else this.showTip(p.tip, e.clientX, e.clientY);
      return;
    }
    const now = performance.now();
    if (now - this.lastHover < 60) return;
    this.lastHover = now;
    const id = this.pick(e.clientX, e.clientY);
    this.app.renderer.domElement.style.cursor = id ? (PARTS[id].axis ? 'ns-resize' : 'pointer') : '';
    if (id) this.showTip(PARTS[id].tip, e.clientX, e.clientY); else this.hideTip();
  }

  up() {
    if (!this.grab) return;
    const p = PARTS[this.grab.id];
    if (p.hold) this.app.input.hold[p.hold] = false;
    if (p.axis) this.app.input.mouseAxis[p.axis] = 0;
    this.grab = null;
  }

  // molette sur un levier : le levier reste actionné un court instant à chaque cran
  wheel(e) {
    const id = this.pick(e.clientX, e.clientY);
    if (!id || !PARTS[id].axis) return false;
    const ax = PARTS[id].axis;
    this.wheelDir[ax] = e.deltaY > 0 ? 1 : -1; // molette vers soi = tirer le levier
    this.wheelUntil[ax] = performance.now() + 180;
    return true;
  }

  // appelé à chaque image : applique l'effet de la molette
  update() {
    const now = performance.now(), m = this.app.input.mouseAxis;
    for (const ax of ['lift', 'tilt', 'spread']) {
      if (this.grab && PARTS[this.grab.id].axis === ax) continue;
      m[ax] = now < this.wheelUntil[ax] ? this.wheelDir[ax] : 0;
    }
    if (!this.active()) { this.hideTip(); if (this.grab) this.up(); }
  }

  showTip(t, x, y) {
    const el = this.tipEl;
    if (el.textContent !== t) el.textContent = t;
    el.style.left = `${Math.min(x + 16, window.innerWidth - 300)}px`;
    el.style.top = `${y > window.innerHeight - 90 ? y - 62 : y + 18}px`;
    el.classList.remove('hidden');
  }

  hideTip() {
    if (!this.tipEl.classList.contains('hidden')) this.tipEl.classList.add('hidden');
    if (this.app.renderer && this.app.renderer.domElement.style.cursor) this.app.renderer.domElement.style.cursor = '';
  }
}
