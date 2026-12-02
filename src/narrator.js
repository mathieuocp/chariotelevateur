// Narration de la formation, en français.
//   1. Voix préenregistrée (MP3 dans assets/voix/, voix neuronale fr-CA, vitesse 1,1) : générée par
//      GitHub Actions (tools/narration-texts.mjs + tools/gen-voices.py) à chaque changement de contenu.
//      La liste des enregistrements est dans assets/voix/index.js (window.VOIX : clé -> 1).
//   2. Sinon (texte nouveau pas encore enregistré, fichier introuvable) : voix de l'ordinateur.
// Une phrase à la fois ; si une nouvelle légende arrive pendant qu'on parle, elle attend la fin de la
// phrase en cours (seule la plus récente est gardée en attente).

import { clean, forVoice, voiceKey } from './voice-text.js';

export const VOICE_RATE = 1.1;
const DIR = 'assets/voix/';

// Note d'une voix du navigateur : français du Québec, puis voix neuronale / en ligne, puis voix locale
function score(v) {
  if (!/^fr/i.test(v.lang)) return -1;
  let s = 0;
  if (/natural|neural|online/i.test(v.name)) s += 20;
  else if (/google/i.test(v.name)) s += 10;
  if (/fr[-_]CA/i.test(v.lang)) s += 5;
  if (v.localService) s += 1;
  return s;
}

export class Narrator {
  constructor() {
    this.synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
    this.enabled = true;
    this.voice = null;
    this.current = null;
    this.pending = null;
    this.paused = false;
    this.onchange = null; // appelé quand la voix commence, s'arrête, est mise en pause ou reprend
    this.audio = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.audio) this.audio.preload = 'auto';
    if (this.synth) {
      const pick = () => {
        const vs = this.synth.getVoices().filter((v) => score(v) >= 0).sort((a, b) => score(b) - score(a));
        this.voice = vs[0] || null;
      };
      pick();
      this.synth.addEventListener?.('voiceschanged', pick);
    }
  }

  get recordings() { return (typeof window !== 'undefined' && window.VOIX) || {}; }
  get recordedCount() { return Object.keys(this.recordings).length; }
  hasRecording(t) { return !!this.recordings[voiceKey(t)]; }

  get available() { return !!this.audio || !!this.synth; }
  get speaking() { return !!(this.current || this.pending); }

  clean(t) { return clean(t); }

  // Précharge les enregistrements des phrases à venir (le navigateur les met en cache)
  prepare(texts = []) {
    if (!this.enabled || typeof Audio === 'undefined') return;
    for (const t of texts) {
      const k = voiceKey(t);
      if (this.recordings[k]) { const a = new Audio(); a.preload = 'auto'; a.src = DIR + k + '.mp3'; }
    }
  }

  // interrupt : coupe ce qui se dit (changement de scène) ; sinon la phrase attend la fin de la précédente
  say(text, interrupt = false) {
    if (!this.enabled) return;
    const t = clean(text);
    if (!t) return;
    if (interrupt) this.stop();
    if (this.current) { this.pending = t; return; }
    this.start(t);
  }

  changed() { if (this.onchange) this.onchange(); }

  start(t) {
    const token = {};
    this.current = token;
    this.paused = false;
    this.changed();
    const done = () => {
      if (this.current !== token) return;
      this.current = null;
      if (this.pending) { const n = this.pending; this.pending = null; this.start(n); } else this.changed();
    };
    const k = voiceKey(t);
    if (this.audio && this.recordings[k]) {
      const fallback = () => { if (this.current === token) this.speakWeb(t, done); };
      this.audio.onended = done;
      this.audio.onerror = fallback;
      this.audio.src = DIR + k + '.mp3';
      this.audio.play().catch(fallback);
      return;
    }
    this.speakWeb(t, done);
  }

  speakWeb(t, done) {
    if (!this.synth) { done(); return; }
    const u = new SpeechSynthesisUtterance(forVoice(t));
    u.lang = this.voice ? this.voice.lang : 'fr-CA';
    if (this.voice) u.voice = this.voice;
    u.rate = VOICE_RATE;
    u.onend = done;
    u.onerror = done;
    this.synth.speak(u);
  }

  stop() {
    const was = !!this.current;
    this.pending = null;
    this.current = null;
    this.paused = false;
    if (this.synth) this.synth.cancel();
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); }
    if (was) this.changed();
  }

  // Pause : la phrase en cours s'arrête là où elle est et reprend au même endroit
  pause() {
    if (!this.current || this.paused) return;
    this.paused = true;
    if (this.audio && !this.audio.paused) this.audio.pause();
    if (this.synth && this.synth.speaking) this.synth.pause();
    this.changed();
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.audio && this.audio.src && this.audio.paused && this.current) this.audio.play().catch(() => {});
    if (this.synth) this.synth.resume();
    this.changed();
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.stop();
  }
}
