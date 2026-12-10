// Sons synthétisés (Web Audio) : moteur, klaxon, alarme de recul, hydraulique, chocs

export class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.engineVol = 0.6; // volume du moteur (réglable), 0 = coupé
  }

  // Le son ne doit jamais bloquer la formation : sans carte de son (ou si le navigateur refuse), on continue sans son.
  init() {
    if (this.ctx) { try { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); } catch (e) { /* sans son */ } return; }
    if (this.failed) return;
    try { this.build(); } catch (e) { console.warn('Son indisponible :', e); this.failed = true; this.ctx = null; }
  }

  build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    // tampon audio « équilibré » (≈ 20 à 40 ms) plutôt que le plus court possible : moins de craquements
    // quand l'ordinateur est très occupé par la 3D (le délai reste imperceptible pour le klaxon)
    let c;
    try { c = new AC({ latencyHint: 'balanced' }); } catch (e) { c = new AC(); }
    this.ctx = c;
    this.master = c.createGain();
    this.master.gain.value = this.muted ? 0 : 0.6;
    this.master.connect(c.destination);
    // Moteur : son grave et doux (triangle + sinus une octave plus bas, filtré), grondement de bruit filtré,
    // légère pulsation des cylindres et petites dérives lentes de hauteur : il ne reste jamais parfaitement
    // identique, donc moins lassant qu'une note fixe. Le régime suit la vitesse et surtout l'accélération.
    this.engOsc = c.createOscillator();
    this.engOsc.type = 'triangle';
    this.engOsc2 = c.createOscillator();
    this.engOsc2.type = 'sine';
    this.engFilter = c.createBiquadFilter();
    this.engFilter.type = 'lowpass';
    this.engFilter.frequency.value = 260;
    this.engFilter.Q.value = 0.6;
    this.engPulse = c.createGain();          // pulsation des cylindres (trémolo)
    this.engPulse.gain.value = 1;
    this.engGain = c.createGain();
    this.engGain.gain.value = 0;
    this.engOsc.connect(this.engFilter);
    this.engOsc2.connect(this.engFilter);
    this.engFilter.connect(this.engPulse);
    // grondement : bruit blanc en boucle, filtré très bas
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.engNoise = c.createBufferSource();
    this.engNoise.buffer = buf; this.engNoise.loop = true;
    this.engNoiseF = c.createBiquadFilter();
    this.engNoiseF.type = 'lowpass'; this.engNoiseF.frequency.value = 110;
    this.engNoiseG = c.createGain(); this.engNoiseG.gain.value = 0.35;
    this.engNoise.connect(this.engNoiseF); this.engNoiseF.connect(this.engNoiseG); this.engNoiseG.connect(this.engPulse);
    this.engPulse.connect(this.engGain);
    this.engGain.connect(this.master);
    // pulsation : oscillateur lent qui module le volume (profondeur faible)
    this.pulseLfo = c.createOscillator(); this.pulseLfo.type = 'sine'; this.pulseLfo.frequency.value = 9;
    this.pulseDepth = c.createGain(); this.pulseDepth.gain.value = 0.12;
    this.pulseLfo.connect(this.pulseDepth); this.pulseDepth.connect(this.engPulse.gain);
    // dérives lentes de hauteur (deux vitesses différentes : jamais périodique à l'oreille)
    for (const [f, cents] of [[0.23, 9], [0.61, 5]]) {
      const l = c.createOscillator(); l.frequency.value = f;
      const g = c.createGain(); g.gain.value = cents;
      l.connect(g); g.connect(this.engOsc.detune); g.connect(this.engOsc2.detune);
      l.start();
    }
    this.engOsc.start(); this.engOsc2.start(); this.engNoise.start(); this.pulseLfo.start();
    this.rpm = 0.2; this.lastV = 0; this.lastT = 0; this.idleT = 0;
    // Klaxon
    this.hornGain = c.createGain();
    this.hornGain.gain.value = 0;
    for (const f of [415, 520]) {
      const o = c.createOscillator();
      o.type = 'square';
      o.frequency.value = f;
      o.connect(this.hornGain);
      o.start();
    }
    const hf = c.createBiquadFilter();
    hf.type = 'lowpass'; hf.frequency.value = 2000;
    this.hornGain.connect(hf); hf.connect(this.master);
    // Hydraulique
    this.hydOsc = c.createOscillator();
    this.hydOsc.type = 'triangle';
    this.hydOsc.frequency.value = 160;
    this.hydGain = c.createGain();
    this.hydGain.gain.value = 0;
    this.hydOsc.connect(this.hydGain); this.hydGain.connect(this.master);
    this.hydOsc.start();
    // Bip de recul
    this.beepOsc = c.createOscillator();
    this.beepOsc.type = 'sine';
    this.beepOsc.frequency.value = 1100;
    this.beepGain = c.createGain();
    this.beepGain.gain.value = 0;
    this.beepOsc.connect(this.beepGain); this.beepGain.connect(this.master);
    this.beepOsc.start();
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.6;
  }

  update(state, t) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const on = state.engineOn;
    // régime : vitesse + accélération (on « monte dans les tours » en accélérant, on redescend en roulant
    // à vitesse constante) + pompe hydraulique quand on lève
    const dt = Math.min(0.1, Math.max(0.001, t - (this.lastT || t - 0.016)));
    const acc = (Math.abs(state.v) - Math.abs(this.lastV)) / dt;
    this.lastV = state.v; this.lastT = t;
    const target = 0.15 + Math.min(1, Math.abs(state.v) / 3.4) * 0.35 + Math.max(0, Math.min(1, acc / 1.2)) * 0.45 + (state.lifting ? 0.3 : 0);
    this.rpm += (Math.min(1.1, target) - this.rpm) * Math.min(1, dt * 3);
    const rpm = this.rpm;
    // au ralenti, immobile depuis un moment : le moteur se fait oublier
    this.idleT = Math.abs(state.v) < 0.05 && !state.lifting ? this.idleT + dt : 0;
    const settle = this.idleT > 4 ? Math.max(0.55, 1 - (this.idleT - 4) * 0.1) : 1;
    // démonstrations : plus discret ; et la voix passe toujours devant (le moteur baisse quand elle parle)
    const mix = (state.demo ? 0.7 : 1) * (state.speaking ? 0.45 : 1) * settle * (this.engineVol / 0.6);
    this.engOsc.frequency.setTargetAtTime(on ? 32 + rpm * 46 : 0.01, now, 0.12);
    this.engOsc2.frequency.setTargetAtTime(on ? 16 + rpm * 23 : 0.01, now, 0.12);
    this.engFilter.frequency.setTargetAtTime(200 + rpm * 380, now, 0.12);
    this.pulseLfo.frequency.setTargetAtTime(7 + rpm * 14, now, 0.15);
    this.engGain.gain.setTargetAtTime(on ? (0.075 + rpm * 0.05) * mix : 0, now, 0.25);
    this.hornGain.gain.setTargetAtTime(state.horn ? 0.12 : 0, now, 0.01);
    this.hydGain.gain.setTargetAtTime(on && state.lifting ? 0.05 : 0, now, 0.05);
    this.hydOsc.frequency.setTargetAtTime(state.lifting > 0 ? 190 : 140, now, 0.1);
    const rev = on && state.v < -0.05;
    const beepOn = rev && (Math.floor(t * 2.2) % 2 === 0);
    this.beepGain.gain.setTargetAtTime(beepOn ? 0.08 : 0, now, 0.005);
  }

  tone(freq, dur, type = 'sine', vol = 0.15) {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g); g.connect(this.master);
    o.start(); o.stop(c.currentTime + dur);
  }

  ding() { this.tone(880, 0.25); setTimeout(() => this.tone(1320, 0.3), 120); }
  // clic d'arrivée à une destination (demande 100) : bref et net
  click() { this.tone(1800, 0.05, 'square', 0.09); setTimeout(() => this.tone(2400, 0.06, 'square', 0.07), 60); }
  buzz() { this.tone(140, 0.35, 'square', 0.12); }
  alarm() { this.tone(1500, 0.12, 'square', 0.06); }

  thud(strength = 0.5) {
    if (!this.ctx) return;
    const c = this.ctx;
    const len = 0.35;
    const buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 500;
    const g = c.createGain();
    g.gain.value = 0.5 * strength;
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start();
  }
}
