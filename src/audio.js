// Sons synthétisés (Web Audio) : moteur, klaxon, alarme de recul, hydraulique, chocs

export class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain();
    this.master.gain.value = this.muted ? 0 : 0.6;
    this.master.connect(c.destination);
    // Moteur
    this.engOsc = c.createOscillator();
    this.engOsc.type = 'sawtooth';
    this.engOsc2 = c.createOscillator();
    this.engOsc2.type = 'square';
    this.engFilter = c.createBiquadFilter();
    this.engFilter.type = 'lowpass';
    this.engFilter.frequency.value = 400;
    this.engGain = c.createGain();
    this.engGain.gain.value = 0;
    this.engOsc.connect(this.engFilter);
    this.engOsc2.connect(this.engFilter);
    this.engFilter.connect(this.engGain);
    this.engGain.connect(this.master);
    this.engOsc.start(); this.engOsc2.start();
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
    const rpm = 0.25 + Math.min(1, Math.abs(state.v) / 3.4) * 0.6 + (state.lifting ? 0.35 : 0);
    this.engOsc.frequency.setTargetAtTime(on ? 38 + rpm * 60 : 0.01, now, 0.1);
    this.engOsc2.frequency.setTargetAtTime(on ? 19 + rpm * 30 : 0.01, now, 0.1);
    this.engFilter.frequency.setTargetAtTime(250 + rpm * 500, now, 0.1);
    this.engGain.gain.setTargetAtTime(on ? 0.12 + rpm * 0.06 : 0, now, 0.15);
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
