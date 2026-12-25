// Clavier, volant, pédales et boutons à l'écran : une seule entrée pour la physique du chariot.
// Les noms des commandes, leurs touches et leurs dessins sont dans fr-CA/commandes.json et pictos.js.
export const TOUCHES = {
  ArrowUp: 'avancer', ArrowDown: 'reculer', ArrowLeft: 'gauche', ArrowRight: 'droite', ' ': 'freiner',
  r: 'lever', f: 'abaisser', t: 'inclinerArriere', g: 'inclinerAvant', k: 'klaxon',
  b: 'ceinture', m: 'moteur', p: 'frein', q: 'retenue', n: 'niveleur', a: 'regarder',
};
const APPUIS = new Set(['ceinture', 'moteur', 'frein', 'retenue', 'niveleur', 'regarder']);

export class Commandes {
  constructor() {
    this.touches = new Set();   // commandes tenues au clavier
    this.tenus = {};            // commandes tenues à l'écran
    this.volant = null;         // -1 à 1 (positif = gauche) quand le volant à l'écran est tenu
    this.actif = false;
    this.permises = null;       // seulement les commandes de la pratique
    this.surAppui = null;
    this.bas = (e) => {
      const c = this.nom(e);
      if (!this.actif || !c || e.ctrlKey || e.metaKey || e.altKey) return;
      // Espace ou Entrée sur un bouton : le bouton agit, pas le chariot
      if (c === 'freiner' && e.target.closest?.('button')) e.target.blur();
      e.preventDefault();
      if (!e.repeat) this.appuyer(c, true);
    };
    this.haut = (e) => { const c = this.nom(e); if (c) this.touches.delete(c); };
    this.vider = () => { this.touches.clear(); this.tenus = {}; this.volant = null; };
    addEventListener('keydown', this.bas);
    addEventListener('keyup', this.haut);
    addEventListener('blur', this.vider);
  }

  nom(e) {
    const c = TOUCHES[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    const p = c === 'gauche' || c === 'droite' ? 'tourner' : c;
    return !this.permises || this.permises.has(p) ? c : null;
  }

  appuyer(c, clavier) {
    if (!this.actif) return;
    if (APPUIS.has(c)) this.surAppui?.(c);
    else if (clavier) this.touches.add(c);
  }

  lire() {
    const oui = (c) => (this.touches.has(c) || this.tenus[c] ? 1 : 0);
    const clavier = oui('gauche') - oui('droite'), brake = oui('freiner');
    const commun = {
      throttle: brake ? 0 : oui('avancer') - oui('reculer'), brake,
      lift: oui('lever') - oui('abaisser'), tilt: oui('inclinerArriere') - oui('inclinerAvant'), klaxon: !!oui('klaxon'),
    };
    return this.volant === null || clavier
      ? { ...commun, steer: clavier, rateSteer: true, easy: true }
      : { ...commun, steer: this.volant, rateSteer: false, analogSteer: true };
  }
}

// Son du klaxon : deux notes, sans fichier
let audio = null;
export function klaxon(oui) {
  try {
    if (!audio) {
      if (!oui) return;
      const c = new AudioContext(), gain = c.createGain(), filtre = c.createBiquadFilter();
      gain.gain.value = 0; filtre.type = 'lowpass'; filtre.frequency.value = 2000;
      for (const f of [415, 520]) { const o = c.createOscillator(); o.type = 'square'; o.frequency.value = f; o.connect(gain); o.start(); }
      gain.connect(filtre); filtre.connect(c.destination);
      audio = { c, gain };
    }
    audio.c.resume();
    audio.gain.gain.setTargetAtTime(oui ? 0.08 : 0, audio.c.currentTime, 0.01);
  } catch { /* pas de son sur cet appareil */ }
}
